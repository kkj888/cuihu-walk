(()=>{var ko=r=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+r+'"/></svg>',zc=ko("M9 4 5 7q-2 8 8 16 7 6 12 4l3-5-7-4-3 3q-6-4-7-7l3-3z"),Au=ko("M24 10q5 1 4 7c0 8-7 11-12 11S4 24 4 17 9 7 13 7q2-5 6-3l-2 3q5 0 7 3z M11 16v2m10-2v2m-8 3q3 3 6 0"),Ru=ko("M2 12 16 5l14 7-14 7z M8 15v8q8 6 16 0v-8 M29 13v10");function Vc(r,{show:t,paper:e,close:n,schedule:i}){let s=r.clock.date(),o="",a="home";t("phone","手机","",'<div class="device"><div class="island"></div><div id="screen"></div><button id="phoneHome" aria-label="返回手机桌面"></button></div>');let l=e.querySelector("#screen"),c=()=>{a="home",l.innerHTML='<div class="phoneTime">'+s.time+"</div><div>"+s.month+"月"+s.day+"日　"+s.weekday+'</div><div class="apps"><div aria-label="豆包装饰"><i>'+Au+'</i>豆包</div><button id="dial"><i>'+zc+'</i>电话</button><button id="today"><i>'+Ru+"</i>今日校园</button></div>",l.querySelector("#today").onclick=()=>i(!0),l.querySelector("#dial").onclick=()=>{a="dial",o="",l.innerHTML='<h3>电话</h3><output id="digits">输入号码</output><div class="keypad">'+"123456789*0#".split("").map(h=>"<button>"+h+"</button>").join("")+'</div><div class="callbar"><button id="dialBack">返回</button><button id="call" aria-label="拨打">'+zc+'</button><button id="erase">删除</button></div>',l.querySelectorAll(".keypad button").forEach(h=>h.onclick=()=>u(h.textContent)),l.querySelector("#call").onclick=()=>u("Enter"),l.querySelector("#erase").onclick=()=>u("Backspace"),l.querySelector("#dialBack").onclick=c}};function u(h){if(a!=="dial")return;let d=l.querySelector("#digits");if(h==="Enter"){r.dial(o)?n():(o="",d.textContent="未接通");return}h==="Backspace"?o=o.slice(0,-1):/^[0-9*#]$/.test(h)&&o.length<12&&(o+=h),d.textContent=o||"输入号码"}return e.querySelector("#phoneHome").onclick=()=>a==="home"?n():c(),c(),u}var Hc=r=>Math.max(-1,Math.min(1,r));function Gc(r,t,e,n,i,s){let o=document.createElement("div");o.id="touch";let a=(m,y)=>'<button data-code="'+m+'">'+y+"</button>";o.innerHTML='<div id="tools">'+a("KeyH","菜单")+a("KeyP","手机")+a("KeyV","俯视")+a("Form","变身")+a("KeyB","召车")+'</div><div id="stick"><div></div></div><div id="taps">'+a("KeyG","上车")+a("KeyK","防")+a("KeyJ","拳")+a("KeyI","重")+a("Space","跳")+a("Dash","跃")+a("KeyY","换弹")+a("KeyF","互动")+"</div>",t.append(o);let l=m=>o.querySelector('[data-code="'+m+'"]'),c=o.querySelector("#stick"),u=new Map,h=new Map,d=null,f={forward:0,left:0,run:!1,look:!1},p=()=>{d=null,f.forward=f.left=0,f.run=!1,c.firstChild.style.transform=""};function g(m){let y=c.getBoundingClientRect(),b=y.width*.42,R=(m.clientX-y.left-y.width/2)/b,E=(m.clientY-y.top-y.height/2)/b,M=Math.hypot(R,E);M>1&&(R/=M,E/=M),f.left=-Hc(R),f.forward=-Hc(E),f.run=M>.92,c.firstChild.style.transform="translate("+R*b+"px,"+E*b+"px)"}c.onpointerdown=m=>{d===null&&(m.preventDefault(),d=m.pointerId,c.setPointerCapture(d),g(m))},c.onpointermove=m=>{m.pointerId===d&&g(m)},o.querySelectorAll("button").forEach(m=>{m.onpointerdown=y=>{y.preventDefault(),m.setPointerCapture(y.pointerId),u.set(y.pointerId,m.dataset.code),m.classList.add("down"),e(m.dataset.code)}});let x=()=>{let[m,y]=h.values();return y?Math.hypot(m.x-y.x,m.y-y.y):0};r.addEventListener("pointerdown",m=>{m.pointerType==="touch"&&(m.preventDefault(),r.setPointerCapture(m.pointerId),h.set(m.pointerId,{x:m.clientX,y:m.clientY}),f.look=!0)}),r.addEventListener("pointermove",m=>{let y=h.get(m.pointerId);if(!y)return;let b=x();h.set(m.pointerId,{x:m.clientX,y:m.clientY}),h.size===1?i(m.clientX-y.x,m.clientY-y.y):s((b-x())*2)});function _(m){d===m.pointerId&&p(),h.delete(m.pointerId),f.look=h.size>0;let y=u.get(m.pointerId);y&&(n(y),l(y).classList.remove("down"),u.delete(m.pointerId))}for(let m of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(m,_,!0);let v=()=>navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches;return document.body.classList.toggle("touch",v()),addEventListener("pointerdown",m=>{m.pointerType==="touch"&&document.body.classList.add("touch")},!0),{state:f,reset(){u.clear(),h.clear(),f.look=!1,p(),o.querySelectorAll(".down").forEach(m=>m.classList.remove("down"))},update(m,y){if(!document.body.classList.contains("touch"))return;let b=m.traffic?.ride,R=m.arsenal?.active,E=m.rooms.active,M=(T,S,w)=>{let P=l(T);P.hidden=!S,w&&w!==P.textContent&&(P.textContent=w)};M("Form",m.mode===1&&!E),M("KeyB",m.mode===1&&!b&&!E),M("KeyG",!E,b?"下车":"上车"),M("KeyF",!b,"互动"),M("KeyK",!E&&!b),M("KeyI",!E&&!b),M("KeyJ",!E&&(!b||R),R?"开火":"拳"),M("Space",!0,b?"刹车":"跳"),M("Dash",!E&&!b,"跃"),M("KeyY",R&&!E),M("KeyV",!E,y?"越肩":"俯视")}}}var Ys={flux:[25,30,65],ember:[20,50,0]},Cu=(r,t)=>r.energy>=Ys[r.type][t],Je=Math.random,$i=Math.PI,ui=(r,t,e)=>Math.hypot(e.x-r,e.y-t);function Xc(r,t,e,n,i){let s=n-t,o=i-e,a=Math.min(1,Math.max(0,((r.x-t)*s+(r.y-e)*o)/(s*s+o*o||1)));return ui(t+a*s,e+a*o,r)}function ut(r,t,e,n,i,s=0){let o={kind:t,x:e.x,y:e.y,z:e.z??.14,yaw:s,radius:n,life:i,age:0,seed:Math.floor(Je()*99999)};return r.fx.push(o),o}var Iu=[10126715,12825504,8226957,11888711,8945272],Pu=[5392451,8877407,7172716,5525320,3488068],Lu=[6320256,13516334,14802642,1983304,3163761];function ji(r,t,e,n,i,s=1,o=null,a=null){let l=r.damage.building?.(t,e),c=a?.kind==="car",u=r.damage.floor?.(t,e)||0,h=a?Math.cos(a.yaw)*a.speed*.66:0,d=a?Math.sin(a.yaw)*a.speed*.66:0;for(let f=0;f<i;f++){let p=Je()*$i*2,g=(Je()*8+2)*s,x=Je()*s*3,_=a?f<(c?4:2)?"wheel":f%3?"metal":"glass":l?f%4?"block":"glass":f%3?"stone":"block",v=_==="wheel"?2106155:_==="glass"?9621208:a?f%2?6977666:Lu[a.variant%5]:(l?Iu:Pu)[f%5];r.debris.push({kind:_,color:v,x:t+x*Math.cos(p),y:e+x*Math.sin(p),z:u+n+Je()*s*(a?.75:3),vx:h+Math.cos(p)*g,vy:d+Math.sin(p)*g,vz:Je()*10+2,magnet:o,size:_==="wheel"?c?.63:.47:(.105+Je()*.39)*s,life:a?4+Je()*2:1.5+Je()*1.7,rot:Je()*$i})}r.debris.length>440&&r.debris.splice(0,r.debris.length-440)}function qc(r,t){ui(t.x,t.y,r.player)>112||(ji(r,t.x,t.y,.55,t.kind==="car"?19:10,.78,null,t),ut(r,"hit",{x:t.x,y:t.y,z:.86},2.2,.42))}function Ee(r,t,e,n,i,s=e,o=n,a=t.type==="ember"?2:1,l=null){let c=r.damage.strike(e,n,i,s,o,t===r.player,a,l);if(r.traffic?.damage(t,d=>Xc(d,e,n,s,o)<=i+(d.kind==="car"?1:.35)),!c)return;i>3&&r.alert({x:e,y:n},Math.min(60,i+6)),t===r.player&&r.crime();let u=Math.max(1,Math.min(3,i*.32)),h=Math.min(12,1+Math.floor(Math.hypot(e-s,n-o)/8));for(let d=1;d<=h;d++){let f=d/h;ji(r,e+f*(s-e),n+f*(o-n),.25,Math.min(32,Math.ceil(Math.sqrt(c)/h)+3),u)}i>4&&(r.shake=Math.max(r.shake,Math.min(.44,.05+i*.013)))}function Oo(r,t,e){let n=e.master||e;return!(t===n||t.master===n||t===e||t.hp<=0||(e.type==="guard"||e.type==="npc")&&t!==r.player)}function Du(r,t){t.awake=!0,ut(r,"lava",t,50,2.6,t.yaw),Ee(r,t,t.x,t.y,50);let e=r.beastFor(t);e.life=18,e.master=t,e.yaw=t.yaw+Math.PI;for(let n=0;n<18;n++){let i=n*2*$i/18;ji(r,t.x+25*Math.cos(i),t.y+25*Math.sin(i),.2,8,2)}r.flash=.34,r.notify((t===r.player?"":"强敌  /  ")+"灶开  //  巨像降临"),fi(r,t,t.x,t.y,50,310)}function Ne(r,t,e,n){if(!Oo(r,t,n)||t.inv>0)return;let i=r.player;if((n.master||n)===i&&r.crime(),t===i&&(t.inv=.4,r.red=.36,r.shake=Math.max(.15,r.shake)),t.hp=Math.max(0,t.hp-e),t.hit=1,ut(r,"hit",{x:t.x,y:t.y,z:t.z+1.24},1.15,.28),t.hp<=0){if(t!==i&&t.type!=="beast"){let o=Math.atan2(t.y-n.y,t.x-n.x),a=Math.min(16,3+e*.082);r.ragdolls?.add(t,Math.cos(o)*a,Math.sin(o)*a,Math.min(8,a*.6))}t===i?(i.hp=i.max,i.revived=i.type==="flux",i.inv=3,i.awake=!1,i.energy=100,i.streak=i.chainTime=0,r.revivals++,r.notify(i.revived?"反转术士":i.type==="ember"?"一笔贷款":"原地复活　·　无敌 3 秒"),ut(r,"burst",i,6,.86)):t===r.rival?(r.rival=null,r.won=!0,r.notify("决战胜利  //  强敌已击败","won"),ut(r,"burst",t,12,1.1)):t.type==="guard"&&r.kills++;return}t.type==="ember"&&t.hp<t.max*.4&&!t.awake&&Du(r,t)}function fi(r,t,e,n,i,s,o=e,a=n,l=null){for(let c of r.entities)!Oo(r,c,t)||l?.has(c)||Xc(c,e,n,o,a)>i||(l?.add(c),Ne(r,c,t.boss&&c===r.player?Math.round(s*.32):s,t))}function Wc(r,t,e,n,i,s,o){let a=ut(r,e,{x:t.x+Math.cos(o)*1.3,y:t.y+Math.sin(o)*1.3,z:t.z+1.42},s,n/i,o);return a.src=t,a.speed=i,a.seen=new Set,a}function di(r,t,e=r.player){let n=e===r.player,i=e.type==="flux";if(r.rooms?.active||!(i||e.type==="ember")||e.hp<=0||!Number.isInteger(t)||t<0||t>2)return!1;if(t===2&&(!i||e.hp>=e.max*.5))return n&&r.notify(i?"生命低于 50% 后可释放":"生命低于 40% 时自动觉醒"),!1;if(!Cu(e,t))return n&&r.notify("能量不足　·　体术命中恢复 15%"),!1;e.energy-=Ys[e.type][t],e.regenDelay=1.1;let s=n?r.yaw:e.yaw,o=Math.cos(s),a=Math.sin(s);if(e.cast=1,e.yaw=s,n&&(r.shake=.1),i&&t===0){let l=e.boss?Math.min(35,ui(e.x,e.y,r.player)):Math.max(6,Math.min(44,2.05/Math.tan(Math.max(.04,-r.pitch))+1));for(let d=1;d<l;d+=.6)if(!r.nav.canStand([e.x+d*o,e.y+d*a])){l=d;break}let c=e.x+o*l,u=e.y+a*l,h=ut(r,"blue",{x:c,y:u,z:e.z+2.6},17,1.85,s);h.src=e,h.from=e.type;for(let d=0;d<20;d++){let f=d*$i/10;ji(r,c+Math.cos(f)*14,u+Math.sin(f)*14,1,3,.9,h)}n&&r.crime()}else if(i&&t===1)Wc(r,e,"red",160,65,2,s);else if(i){let l=130;for(let c=38;c<120;c+=2)if(!r.nav.canStand([e.x+o*c,e.y+a*c])){l=c+9;break}Wc(r,e,"purple",l,74,7,s),r.flash=.26,r.shake=.42,n&&r.notify("茈  //  贯穿")}else if(t===0){let l=n?r.aimRay?.():null,c=e.x,u=e.y,h=e.z+1.42,d=s,f=0;if(l){let[_,v,m]=l.eye,[y,b,R]=l.at;d=Math.atan2(b-v,y-_);let E=(c-_)*Math.cos(d)+(u-v)*Math.sin(d);f=(R-m)/Math.max(.01,Math.hypot(y-_,b-v)),c=_+Math.cos(d)*E,u=v+Math.sin(d)*E,h=m+f*E}let p=c+Math.cos(d)*120,g=u+Math.sin(d)*120,x=ut(r,"cut",{x:c,y:u,z:h},120,.86,d);x.slope=f,Ee(r,e,c,u,5.4,p,g,3,{z:h,slope:f}),fi(r,e,c,u,5.4,88,p,g),n&&(r.shake=.183)}else ut(r,"domain",e,40,2.1,s),Ee(r,e,e.x,e.y,40,e.x,e.y,4),fi(r,e,e.x,e.y,40,135),r.flash=.16,n&&r.notify("伏魔御厨子  //  半径 40 m");return!0}function Yc(r,t){for(let e of[...r.fx]){let n=Math.min(e.life-e.age,t);if(e.age+=t,e.speed){let i=e.x,s=e.y,o=e.kind==="purple",a=o?15:5.8;if(e.x+=Math.cos(e.yaw)*e.speed*n,e.y+=Math.sin(e.yaw)*e.speed*n,Ee(r,e.src,i,s,a,e.x,e.y),fi(r,e.src,i,s,a,o?180:85,e.x,e.y,e.seen),o&&e.age>=e.life){ut(r,"nova",e,52,2.64),ut(r,"burst",e,52,1.84),Ee(r,e.src,e.x,e.y,52),fi(r,e.src,e.x,e.y,52,225),r.flash=.39,r.shake=.52,r.impact?.(3.2);for(let l=0;l<14;l++){let c=l*2*$i/14;ji(r,e.x+Math.cos(c)*17,e.y+Math.sin(c)*17,4,9,3.6)}}}else if(e.kind==="blue"){for(let i of r.entities){if(!Oo(r,i,e.src)||ui(e.x,e.y,i)>e.radius)continue;let s=1-Math.exp(-2.8*t);r.move(i,(e.x-i.x)*s,(e.y-i.y)*s)}if(r.traffic)for(let i of r.traffic.cars)i===r.traffic.ride||ui(e.x,e.y,i)>e.radius||(i.driver=!1,i.speed=0,i.life=2,i.lane=null,i.x+=(e.x-i.x)*Math.min(1,t*2.2),i.y+=(e.y-i.y)*Math.min(1,t*2.2),i.fly=Math.min(2,(i.fly||0)+t*2.6));e.age>=e.life&&(Ee(r,e.src,e.x,e.y,e.radius),fi(r,e.src,e.x,e.y,e.radius,98),ut(r,"burst",e,14,.6))}}r.fx=r.fx.filter(e=>e.age<e.life);for(let e of r.debris)if(e.life-=t,!e.asleep)if(e.rot+=t*(e.kind==="wheel"?Math.hypot(e.vx,e.vy)/e.size*2:4),e.magnet){let n=e.magnet,i=1-Math.exp(-2.7*t);e.x+=(n.x-e.x)*i,e.y+=(n.y-e.y)*i,e.z+=(n.z-e.z)*i,ui(n.x,n.y,e)<.48&&(e.life=0)}else{let n=e.kind==="wheel",i=e.kind==="metal"||e.kind==="glass",s=e.x+t*e.vx,o=e.y+t*e.vy;n&&r.damage.building(s,o)&&!r.damage.open(s,o)&&!r.damage.building(e.x,e.y)?(e.vx*=-.51,e.vy*=-.51):(e.x=s,e.y=o),e.vz-=26*t,e.z+=t*e.vz;let a=(r.damage.floor?.(e.x,e.y)||0)+e.size*(n?.5:i?.1:.29);if(e.z<a){let l=n?.93:i?.42:.63;e.z=a,e.vz=Math.abs(e.vz)*(n?.56:i?.22:.37),e.vx*=l,e.vy*=l,e.vz<.68&&Math.abs(e.vx)+Math.abs(e.vy)<.6&&(e.asleep=!0,i&&(e.rot=0))}}r.debris=r.debris.filter(e=>e.life>0)}var Bo=r=>Math.atan2(Math.sin(r),Math.cos(r));function Bn(r){Object.assign(r,{dx:0,dy:0,dash:0,charge:0,charging:!1,peak:0,crouch:0,land:0,step:0,air:!1,poseYaw:r.yaw,lean:0,side:0,lift:0,vz:0})}function Zs(r,t=!1){let e=r.player;r.traffic?.ride||e.lift>.01||e.charging||e.ragTime>0||(t&&!r.rooms.active?(e.dash=.64,e.dashX=Math.cos(r.yaw),e.dashY=Math.sin(r.yaw),e.vz=9.8,e.yaw=r.yaw,e.peak=0,e.lift=.012,ut(r,"launch",e,2.4,.4,r.yaw),r.impact?.(.61)):(e.charging=!0,e.charge=0))}function zo(r){let t=r.player;t.charging&&(t.charging=!1,!r.traffic?.ride&&t.lift<.05&&(t.vz=r.rooms.active?4:6.65+7.5*t.charge,t.lift=.015,t.peak=0,t.charge>.5&&ut(r,"launch",t,1.8,.28,r.yaw)),t.charge=0)}function Zc(r,t,e){let n=r.player,i=e.forward||0,s=e.left||0,o=Math.cos(r.yaw),a=Math.sin(r.yaw);e.jump&&!n.lift&&!n.charging&&(Zs(r,e.run),zo(r)),n.charging&&(n.charge=Math.min(1,n.charge+t/.86)),n.crouch+=(n.charge-n.crouch)*(1-Math.exp(-22*t)),n.land=Math.max(0,n.land-t*4.6),n.running=!!e.run,n.dash=Math.max(0,n.dash-t);let l=(n.guard?2.68:n.charging?2.42:r.rooms.active?4.4:e.run?11.8:5.52)/Math.max(1,Math.hypot(i,s)),c=(i*o-s*a)*l,u=(i*a+s*o)*l,h=r.arsenal?.active&&n.weaponPose!=="knife",d=n.guard||h||e.aim;if(n.dash>0){let g=10+16*n.dash/.64;c=g*n.dashX+c*.27,u=g*n.dashY+u*.27}let f=1-Math.exp(-t*(n.dash>0?30:n.lift>.1?5.8:i||s?16:24));if(n.dx+=(c-n.dx)*f,n.dy+=(u-n.dy)*f,Math.abs(n.dx)+Math.abs(n.dy)>.03){let g=Math.hypot(n.dx,n.dy)*t,x=Math.max(1,Math.ceil(g/.25));for(let _=0;_<x;_++)r.move(n,n.dx*t/x,n.dy*t/x)}if(!n.punch&&(i||s||d||n.dash)){let g=d?r.yaw:Math.atan2(u,c);n.yaw+=Bo(g-n.yaw)*(1-Math.exp(-t*(d?24:15)))}let p=Math.atan2(n.dy,n.dx)-n.yaw;n.side+=(Math.sin(p)*n.speed-n.side)*(1-Math.exp(-t*12)),n.reverse=Math.cos(p)<-.5&&d,n.lean+=(Math.max(-1,Math.min(1,Bo(r.yaw-n.yaw)))*n.speed-n.lean)*(1-Math.exp(-t*8)),n.vz-=t*21,n.lift=Math.max(0,n.lift+n.vz*t),n.peak=Math.max(n.lift,n.peak),n.lift||(n.peak>2.75&&!r.rooms.active&&(Ee(r,n,n.x,n.y,2.7+(n.peak-2.75)*.51),ut(r,"land",{x:n.x,y:n.y,z:n.base+.15},4.7,.48),r.shake=.29,r.impact?.(1.7)),n.peak>.32&&(n.land=1),n.peak=n.vz=n.dash=0)}function Kc(r,t){r.poseYaw=(r.poseYaw??r.yaw)+Bo(r.yaw-(r.poseYaw??r.yaw))*(1-Math.exp(-t*(r.punch?29:19))),r.step=(r.step||0)+(r.speed-(r.step||0))*(1-Math.exp(-t*15))}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yr=0,ml=1;var fa=1;var da=100;var pa=204,ma=205;var La=0,Da=1,Ua=2,cs=3,Fa=4,Na=5,ka=6,Oa=7,gl=0;var Ba=300;var ga=1e3,ss=1001,xa=1002;var xl=1006;var yl=1008;var vl=1009;var _l=1015;var Ml=1023;var ls=2300,vr=2301,gr=2302,ya=2400,va=2401,_a=2402;var za="",Ce="srgb",Ma="srgb-linear",ba="linear",xr="srgb";var Wn=7680;var Sa=519;var wa=35044;var Xn=2e3,_r=2001;var Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var W1=Math.PI/180,Uu=180/Math.PI;function Li(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(te[r&255]+te[r>>8&255]+te[r>>16&255]+te[r>>24&255]+"-"+te[t&255]+te[t>>8&255]+"-"+te[t>>16&15|64]+te[t>>24&255]+"-"+te[e&63|128]+te[e>>8&255]+"-"+te[e>>16&255]+te[e>>24&255]+te[n&255]+te[n>>8&255]+te[n>>16&255]+te[n>>24&255]).toLowerCase()}function et(r,t,e){return Math.max(t,Math.min(e,r))}function Fu(r,t){return(r%t+t)%t}function Vo(r,t,e){return(1-e)*r+e*t}function Qi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function he(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var q=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=et(this.x,t.x,e.x),this.y=et(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=et(this.x,t,e),this.y=et(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(h!==g||l!==d||c!==f||u!==p){let x=1-a,_=l*d+c*f+u*p+h*g,v=_>=0?1:-1,m=1-_*_;if(m>Number.EPSILON){let b=Math.sqrt(m),R=Math.atan2(b,_*v);x=Math.sin(x*R)/b,a=Math.sin(a*R)/b}let y=a*v;if(l=l*x+d*y,c=c*x+f*y,u=u*x+p*y,h=h*x+g*y,x===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(et(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=et(this.x,t.x,e.x),this.y=et(this.y,t.y,e.y),this.z=et(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=et(this.x,t,e),this.y=et(this.y,t,e),this.z=et(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(et(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ho=new C,Jc=new ze,Q=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],g=i[0],x=i[3],_=i[6],v=i[1],m=i[4],y=i[7],b=i[2],R=i[5],E=i[8];return s[0]=o*g+a*v+l*b,s[3]=o*x+a*m+l*R,s[6]=o*_+a*y+l*E,s[1]=c*g+u*v+h*b,s[4]=c*x+u*m+h*R,s[7]=c*_+u*y+h*E,s[2]=d*g+f*v+p*b,s[5]=d*x+f*m+p*R,s[8]=d*_+f*y+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Go=new Q;function bl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ta(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var $c={};function Ea(r){r in $c||($c[r]=!0,console.warn(r))}var jc=new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nu(){let r={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xr&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xr&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===za?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ma]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),r}var Re=Nu();function un(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function wi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var pi,Mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pi===void 0&&(pi=Ta("canvas")),pi.width=t.width,pi.height=t.height;let i=pi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=un(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(un(e[n]/255)*255):e[n]=un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ku=0,br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wo(i[o].image)):s.push(Wo(i[o]))}else s=Wo(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Wo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Mr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ou=0,Xo=new C,Ti=class r extends Yn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ss,i=ss,s=xl,o=yl,a=Ml,l=vl,c=r.DEFAULT_ANISOTROPY,u=za){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Li(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ba)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ga:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ga:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=Ba;Ti.DEFAULT_ANISOTROPY=1;var Ei=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],g=l[2],x=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(c+1)/2,y=(f+1)/2,b=(_+1)/2,R=(u+d)/4,E=(h+g)/4,M=(p+x)/4;return m>y&&m>b?m<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(m),i=R/n,s=E/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=R/i,s=M/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=E/s,i=M/s),this.set(n,i,s,e),this}let v=Math.sqrt((x-p)*(x-p)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=et(this.x,t.x,e.x),this.y=et(this.y,t.y,e.y),this.z=et(this.z,t.z,e.z),this.w=et(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=et(this.x,t,e),this.y=et(this.y,t,e),this.z=et(this.z,t,e),this.w=et(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Tn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ke):ke.fromBufferAttribute(s,o),ke.applyMatrix4(t.matrixWorld),this.expandByPoint(ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ke),ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Js.subVectors(this.max,ts),mi.subVectors(t.a,ts),gi.subVectors(t.b,ts),xi.subVectors(t.c,ts),vn.subVectors(gi,mi),_n.subVectors(xi,gi),zn.subVectors(mi,xi);let e=[0,-vn.z,vn.y,0,-_n.z,_n.y,0,-zn.z,zn.y,vn.z,0,-vn.x,_n.z,0,-_n.x,zn.z,0,-zn.x,-vn.y,vn.x,0,-_n.y,_n.x,0,-zn.y,zn.x,0];return!qo(e,mi,gi,xi,Js)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,mi,gi,xi,Js))?!1:($s.crossVectors(vn,_n),e=[$s.x,$s.y,$s.z],qo(e,mi,gi,xi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new C,new C,new C,new C,new C,new C,new C,new C],ke=new C,Ks=new Tn,mi=new C,gi=new C,xi=new C,vn=new C,_n=new C,zn=new C,ts=new C,Js=new C,$s=new C,Vn=new C;function qo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Vn.fromArray(r,s);let a=i.x*Math.abs(Vn.x)+i.y*Math.abs(Vn.y)+i.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),u=n.dot(Vn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bu=new Tn,es=new C,Yo=new C,Ai=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);let e=es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(es,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(Yo)),this.expandByPoint(es.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},on=new C,Zo=new C,js=new C,Mn=new C,Ko=new C,Qs=new C,Jo=new C,Sr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zo.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(Zo);let s=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Mn.dot(this.direction),l=-Mn.dot(js),c=Mn.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zo).addScaledVector(js,d),f}intersectSphere(t,e){on.subVectors(t.center,this.origin);let n=on.dot(this.direction),i=on.dot(on)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,i,s){Ko.subVectors(e,t),Qs.subVectors(n,t),Jo.crossVectors(Ko,Qs);let o=this.direction.dot(Jo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);let l=a*this.direction.dot(Qs.crossVectors(Mn,Qs));if(l<0)return null;let c=a*this.direction.dot(Ko.cross(Mn));if(c<0||l+c>o)return null;let u=-a*Mn.dot(Jo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class r{constructor(t,e,n,i,s,o,a,l,c,u,h,d,f,p,g,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,d,f,p,g,x)}set(t,e,n,i,s,o,a,l,c,u,h,d,f,p,g,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=h,_[14]=d,_[3]=f,_[7]=p,_[11]=g,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/yi.setFromMatrixColumn(t,0).length(),s=1/yi.setFromMatrixColumn(t,1).length(),o=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,g=c*h;e[0]=d+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,g=c*h;e[0]=d-g*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,g=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*h,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=g-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-g*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+g,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Vu)}lookAt(t,e,n){let i=this.elements;return ye.subVectors(t,e),ye.lengthSq()===0&&(ye.z=1),ye.normalize(),bn.crossVectors(n,ye),bn.lengthSq()===0&&(Math.abs(n.z)===1?ye.x+=1e-4:ye.z+=1e-4,ye.normalize(),bn.crossVectors(n,ye)),bn.normalize(),tr.crossVectors(ye,bn),i[0]=bn.x,i[4]=tr.x,i[8]=ye.x,i[1]=bn.y,i[5]=tr.y,i[9]=ye.y,i[2]=bn.z,i[6]=tr.z,i[10]=ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],g=n[6],x=n[10],_=n[14],v=n[3],m=n[7],y=n[11],b=n[15],R=i[0],E=i[4],M=i[8],T=i[12],S=i[1],w=i[5],P=i[9],D=i[13],A=i[2],I=i[6],L=i[10],F=i[14],H=i[3],G=i[7],J=i[11],j=i[15];return s[0]=o*R+a*S+l*A+c*H,s[4]=o*E+a*w+l*I+c*G,s[8]=o*M+a*P+l*L+c*J,s[12]=o*T+a*D+l*F+c*j,s[1]=u*R+h*S+d*A+f*H,s[5]=u*E+h*w+d*I+f*G,s[9]=u*M+h*P+d*L+f*J,s[13]=u*T+h*D+d*F+f*j,s[2]=p*R+g*S+x*A+_*H,s[6]=p*E+g*w+x*I+_*G,s[10]=p*M+g*P+x*L+_*J,s[14]=p*T+g*D+x*F+_*j,s[3]=v*R+m*S+y*A+b*H,s[7]=v*E+m*w+y*I+b*G,s[11]=v*M+m*P+y*L+b*J,s[15]=v*T+m*D+y*F+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],_=t[15];return p*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+x*(+e*c*h-e*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+_*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],_=t[15],v=h*x*c-g*d*c+g*l*f-a*x*f-h*l*_+a*d*_,m=p*d*c-u*x*c-p*l*f+o*x*f+u*l*_-o*d*_,y=u*g*c-p*h*c+p*a*f-o*g*f-u*a*_+o*h*_,b=p*h*l-u*g*l-p*a*d+o*g*d+u*a*x-o*h*x,R=e*v+n*m+i*y+s*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return t[0]=v*E,t[1]=(g*d*s-h*x*s-g*i*f+n*x*f+h*i*_-n*d*_)*E,t[2]=(a*x*s-g*l*s+g*i*c-n*x*c-a*i*_+n*l*_)*E,t[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*E,t[4]=m*E,t[5]=(u*x*s-p*d*s+p*i*f-e*x*f-u*i*_+e*d*_)*E,t[6]=(p*l*s-o*x*s-p*i*c+e*x*c+o*i*_-e*l*_)*E,t[7]=(o*d*s-u*l*s+u*i*c-e*d*c-o*i*f+e*l*f)*E,t[8]=y*E,t[9]=(p*h*s-u*g*s-p*n*f+e*g*f+u*n*_-e*h*_)*E,t[10]=(o*g*s-p*a*s+p*n*c-e*g*c-o*n*_+e*a*_)*E,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*f-e*a*f)*E,t[12]=b*E,t[13]=(u*g*i-p*h*i+p*n*d-e*g*d-u*n*x+e*h*x)*E,t[14]=(p*a*i-o*g*i-p*n*l+e*g*l+o*n*x-e*a*x)*E,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,p=s*h,g=o*u,x=o*h,_=a*h,v=l*c,m=l*u,y=l*h,b=n.x,R=n.y,E=n.z;return i[0]=(1-(g+_))*b,i[1]=(f+y)*b,i[2]=(p-m)*b,i[3]=0,i[4]=(f-y)*R,i[5]=(1-(d+_))*R,i[6]=(x+v)*R,i[7]=0,i[8]=(p+m)*E,i[9]=(x-v)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=yi.set(i[0],i[1],i[2]).length(),o=yi.set(i[4],i[5],i[6]).length(),a=yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Oe.copy(this);let c=1/s,u=1/o,h=1/a;return Oe.elements[0]*=c,Oe.elements[1]*=c,Oe.elements[2]*=c,Oe.elements[4]*=u,Oe.elements[5]*=u,Oe.elements[6]*=u,Oe.elements[8]*=h,Oe.elements[9]*=h,Oe.elements[10]*=h,e.setFromRotationMatrix(Oe),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Xn,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Xn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===_r)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Xn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Xn)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===_r)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},yi=new C,Oe=new Ot,zu=new C(0,0,0),Vu=new C(1,1,1),bn=new C,tr=new C,ye=new C,tl=new Ot,el=new ze,Ri=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,nl=new C,vi=new ze,an=new Ot,er=new C,ns=new C,Gu=new C,Wu=new ze,il=new C(1,0,0),sl=new C(0,1,0),rl=new C(0,0,1),ol={type:"added"},Xu={type:"removed"},_i={type:"childadded",child:null},$o={type:"childremoved",child:null},dn=class r extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new C,e=new Ri,n=new ze,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Q}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(sl,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(sl,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(ns,er,this.up):an.lookAt(er,ns,this.up),this.quaternion.setFromRotationMatrix(an),i&&(an.extractRotation(i.matrixWorld),vi.setFromRotationMatrix(an),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ol),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xu),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),an.multiply(t.parent.matrixWorld)),t.applyMatrix4(an),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ol),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,Gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};dn.DEFAULT_UP=new C(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=new C,cn=new C,jo=new C,ln=new C,Mi=new C,bi=new C,al=new C,Qo=new C,ta=new C,ea=new C,na=new Ei,ia=new Ei,sa=new Ei,wn=class r{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Be.subVectors(t,e),i.cross(Be);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Be.subVectors(i,e),cn.subVectors(n,e),jo.subVectors(t,e);let o=Be.dot(Be),a=Be.dot(cn),l=Be.dot(jo),c=cn.dot(cn),u=cn.dot(jo),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ln.x),l.addScaledVector(o,ln.y),l.addScaledVector(a,ln.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(na,s.x),o.addScaledVector(ia,s.y),o.addScaledVector(sa,s.z),o}static isFrontFacing(t,e,n,i){return Be.subVectors(n,e),cn.subVectors(t,e),Be.cross(cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Be.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Be.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Mi.subVectors(i,n),bi.subVectors(s,n),Qo.subVectors(t,n);let l=Mi.dot(Qo),c=bi.dot(Qo);if(l<=0&&c<=0)return e.copy(n);ta.subVectors(t,i);let u=Mi.dot(ta),h=bi.dot(ta);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Mi,o);ea.subVectors(t,s);let f=Mi.dot(ea),p=bi.dot(ea);if(p>=0&&f<=p)return e.copy(s);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(bi,a);let x=u*p-f*h;if(x<=0&&h-u>=0&&f-p>=0)return al.subVectors(s,i),a=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(al,a);let _=1/(x+g+d);return o=g*_,a=d*_,e.copy(n).addScaledVector(Mi,o).addScaledVector(bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function ra(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=Fu(t,1),e=et(e,0,1),n=et(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ra(o,s,t+1/3),this.g=ra(o,s,t),this.b=ra(o,s,t-1/3)}return Re.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Re.workingToColorSpace(ee.copy(this),t),Math.round(et(ee.r*255,0,255))*65536+Math.round(et(ee.g*255,0,255))*256+Math.round(et(ee.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(ee.copy(this),e);let n=ee.r,i=ee.g,s=ee.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(ee.copy(this),e),t.r=ee.r,t.g=ee.g,t.b=ee.b,t}getStyle(t=Ce){Re.workingToColorSpace(ee.copy(this),t);let e=ee.r,n=ee.g,i=ee.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(nr);let n=Vo(Sn.h,nr.h,e),i=Vo(Sn.s,nr.s,e),s=Vo(Sn.l,nr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ee=new Ft;Ft.NAMES=Sl;var qu=0,Tr=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=fa,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=da,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fa&&(n.blending=this.blending),this.side!==yr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==da&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_e=class extends Tr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ut=new C,ir=new q,Yu=0,fn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=_l,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.applyMatrix3(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.applyMatrix4(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.applyNormalMatrix(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.transformDirection(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}};var Er=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mt=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zu=0,Ae=new Ot,oa=new dn,Si=new C,ve=new Tn,is=new Tn,Wt=new C,Ie=class r extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bl(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Q().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ae.makeRotationFromQuaternion(t),this.applyMatrix4(Ae),this}rotateX(t){return Ae.makeRotationX(t),this.applyMatrix4(Ae),this}rotateY(t){return Ae.makeRotationY(t),this.applyMatrix4(Ae),this}rotateZ(t){return Ae.makeRotationZ(t),this.applyMatrix4(Ae),this}translate(t,e,n){return Ae.makeTranslation(t,e,n),this.applyMatrix4(Ae),this}scale(t,e,n){return Ae.makeScale(t,e,n),this.applyMatrix4(Ae),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ve.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,ve.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,ve.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(ve.min),this.boundingBox.expandByPoint(ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(ve.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];is.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(ve.min,is.min),ve.expandByPoint(Wt),Wt.addVectors(ve.max,is.max),ve.expandByPoint(Wt)):(ve.expandByPoint(is.min),ve.expandByPoint(is.max))}ve.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Wt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Wt));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wt.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(t,c),Wt.add(Si)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new C,l[M]=new C;let c=new C,u=new C,h=new C,d=new q,f=new q,p=new q,g=new C,x=new C;function _(M,T,S){c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(s,M),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(g.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(w),x.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(w),a[M].add(g),a[T].add(g),a[S].add(g),l[M].add(x),l[T].add(x),l[S].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,T=v.length;M<T;++M){let S=v[M],w=S.start,P=S.count;for(let D=w,A=w+P;D<A;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let m=new C,y=new C,b=new C,R=new C;function E(M){b.fromBufferAttribute(i,M),R.copy(b);let T=a[M];m.copy(T),m.sub(b.multiplyScalar(b.dot(T))).normalize(),y.crossVectors(R,T);let w=y.dot(l[M])<0?-1:1;o.setXYZW(M,m.x,m.y,m.z,w)}for(let M=0,T=v.length;M<T;++M){let S=v[M],w=S.start,P=S.count;for(let D=w,A=w+P;D<A;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,s=new C,o=new C,a=new C,l=new C,c=new C,u=new C,h=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wt.fromBufferAttribute(t,e),Wt.normalize(),t.setXYZ(e,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let _=0;_<u;_++)d[p++]=c[f++]}return new fn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cl=new Ot,Hn=new Sr,sr=new Ai,ll=new C,rr=new C,or=new C,ar=new C,aa=new C,cr=new C,hl=new C,lr=new C,ue=class extends dn{constructor(t=new Ie,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){cr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(aa.fromBufferAttribute(h,t),o?cr.addScaledVector(aa,u):cr.addScaledVector(aa.sub(e),u))}e.add(cr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),Hn.copy(t.ray).recast(t.near),!(sr.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(sr,ll)===null||Hn.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(cl.copy(s).invert(),Hn.copy(t.ray).applyMatrix4(cl),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],v=Math.max(x.start,f.start),m=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=v,b=m;y<b;y+=3){let R=a.getX(y),E=a.getX(y+1),M=a.getX(y+2);i=hr(this,_,t,n,c,u,h,R,E,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=p,_=g;x<_;x+=3){let v=a.getX(x),m=a.getX(x+1),y=a.getX(x+2);i=hr(this,o,t,n,c,u,h,v,m,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],v=Math.max(x.start,f.start),m=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let y=v,b=m;y<b;y+=3){let R=y,E=y+1,M=y+2;i=hr(this,_,t,n,c,u,h,R,E,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let x=p,_=g;x<_;x+=3){let v=x,m=x+1,y=x+2;i=hr(this,o,t,n,c,u,h,v,m,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Ku(r,t,e,n,i,s,o,a){let l;if(t.side===ml?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===yr,a),l===null)return null;lr.copy(a),lr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:r}}function hr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,rr),r.getVertexPosition(l,or),r.getVertexPosition(c,ar);let u=Ku(r,t,e,n,rr,or,ar,hl);if(u){let h=new C;wn.getBarycoord(hl,rr,or,ar,h),i&&(u.uv=wn.getInterpolatedAttribute(i,a,l,c,h,new q)),s&&(u.uv1=wn.getInterpolatedAttribute(s,a,l,c,h,new q)),o&&(u.normal=wn.getInterpolatedAttribute(o,a,l,c,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};wn.getNormal(rr,or,ar,d.normal),u.face=d,u.barycoord=h}return u}var Ct=class r extends Ie{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function p(g,x,_,v,m,y,b,R,E,M,T){let S=y/E,w=b/M,P=y/2,D=b/2,A=R/2,I=E+1,L=M+1,F=0,H=0,G=new C;for(let J=0;J<L;J++){let j=J*w-D;for(let ht=0;ht<I;ht++){let it=ht*S-P;G[g]=it*v,G[x]=j*m,G[_]=A,c.push(G.x,G.y,G.z),G[g]=0,G[x]=0,G[_]=R>0?1:-1,u.push(G.x,G.y,G.z),h.push(ht/E),h.push(1-J/M),F+=1}}for(let J=0;J<M;J++)for(let j=0;j<E;j++){let ht=d+j+I*J,it=d+j+I*(J+1),X=d+(j+1)+I*(J+1),tt=d+(j+1)+I*J;l.push(ht,it,tt),l.push(it,X,tt),H+=6}a.addGroup(f,H,T),f+=H,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wl(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function oe(r){let t={};for(let e=0;e<r.length;e++){let n=wl(r[e]);for(let i in n)t[i]=n[i]}return t}var wt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ca=new C,Ju=new C,$u=new Q,hn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ca.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ca),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$u.getNormalMatrix(t),i=this.coplanarPoint(ca).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gn=new Ai,ju=new q(.5,.5),ur=new C,hs=class{constructor(t=new hn,e=new hn,n=new hn,i=new hn,s=new hn,o=new hn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],x=s[10],_=s[11],v=s[12],m=s[13],y=s[14],b=s[15];if(i[0].setComponents(c-o,f-u,_-p,b-v).normalize(),i[1].setComponents(c+o,f+u,_+p,b+v).normalize(),i[2].setComponents(c+a,f+h,_+g,b+m).normalize(),i[3].setComponents(c-a,f-h,_-g,b-m).normalize(),n)i[4].setComponents(l,d,x,y).normalize(),i[5].setComponents(c-l,f-d,_-x,b-y).normalize();else if(i[4].setComponents(c-l,f-d,_-x,b-y).normalize(),e===Xn)i[5].setComponents(c+l,f+d,_+x,b+y).normalize();else if(e===_r)i[5].setComponents(l,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){Gn.center.set(0,0,0);let e=ju.distanceTo(t.center);return Gn.radius=.7071067811865476+e,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bt=class r extends Ie{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,g=[],x=n/2,_=0;v(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(u),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function v(){let y=new C,b=new C,R=0,E=(e-t)/n;for(let M=0;M<=s;M++){let T=[],S=M/s,w=S*(e-t)+t;for(let P=0;P<=i;P++){let D=P/i,A=D*l+a,I=Math.sin(A),L=Math.cos(A);b.x=w*I,b.y=-S*n+x,b.z=w*L,h.push(b.x,b.y,b.z),y.set(I,E,L).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-S),T.push(p++)}g.push(T)}for(let M=0;M<i;M++)for(let T=0;T<s;T++){let S=g[T][M],w=g[T+1][M],P=g[T+1][M+1],D=g[T][M+1];(t>0||T!==0)&&(u.push(S,w,D),R+=3),(e>0||T!==s-1)&&(u.push(w,P,D),R+=3)}c.addGroup(_,R,0),_+=R}function m(y){let b=p,R=new q,E=new C,M=0,T=y===!0?t:e,S=y===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),p++;let w=p;for(let P=0;P<=i;P++){let A=P/i*l+a,I=Math.cos(A),L=Math.sin(A);E.x=T*L,E.y=x*S,E.z=T*I,h.push(E.x,E.y,E.z),d.push(0,S,0),R.x=I*.5+.5,R.y=L*.5*S+.5,f.push(R.x,R.y),p++}for(let P=0;P<i;P++){let D=b+P,A=w+P;y===!0?u.push(A,A+1,D):u.push(A+1,A,D),M+=3}c.addGroup(_,M,y===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zn=class r extends Bt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},us=class r extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let m=new C,y=new C,b=new C;for(let R=0;R<e.length;R+=3)f(e[R+0],m),f(e[R+1],y),f(e[R+2],b),l(m,y,b,v)}function l(v,m,y,b){let R=b+1,E=[];for(let M=0;M<=R;M++){E[M]=[];let T=v.clone().lerp(y,M/R),S=m.clone().lerp(y,M/R),w=R-M;for(let P=0;P<=w;P++)P===0&&M===R?E[M][P]=T:E[M][P]=T.clone().lerp(S,P/w)}for(let M=0;M<R;M++)for(let T=0;T<2*(R-M)-1;T++){let S=Math.floor(T/2);T%2===0?(d(E[M][S+1]),d(E[M+1][S]),d(E[M][S])):(d(E[M][S+1]),d(E[M+1][S+1]),d(E[M+1][S]))}}function c(v){let m=new C;for(let y=0;y<s.length;y+=3)m.x=s[y+0],m.y=s[y+1],m.z=s[y+2],m.normalize().multiplyScalar(v),s[y+0]=m.x,s[y+1]=m.y,s[y+2]=m.z}function u(){let v=new C;for(let m=0;m<s.length;m+=3){v.x=s[m+0],v.y=s[m+1],v.z=s[m+2];let y=x(v)/2/Math.PI+.5,b=_(v)/Math.PI+.5;o.push(y,1-b)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let m=o[v+0],y=o[v+2],b=o[v+4],R=Math.max(m,y,b),E=Math.min(m,y,b);R>.9&&E<.1&&(m<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,m){let y=v*3;m.x=t[y+0],m.y=t[y+1],m.z=t[y+2]}function p(){let v=new C,m=new C,y=new C,b=new C,R=new q,E=new q,M=new q;for(let T=0,S=0;T<s.length;T+=9,S+=6){v.set(s[T+0],s[T+1],s[T+2]),m.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),R.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),M.set(o[S+4],o[S+5]),b.copy(v).add(m).add(y).divideScalar(3);let w=x(b);g(R,S+0,v,w),g(E,S+2,m,w),g(M,S+4,y,w)}}function g(v,m,y,b){b<0&&v.x===1&&(o[m]=v.x-1),y.x===0&&y.z===0&&(o[m]=b/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Me=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new q:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],s=[],o=[],a=new C,l=new Ot;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new C)}s[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(et(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(et(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ci=class extends Me{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new q){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rr=class extends Ci{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Va(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var fr=new C,la=new Va,ha=new Va,ua=new Va,Cr=class extends Me{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(fr.subVectors(i[0],i[1]).add(i[0]),c=fr);let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(fr.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=fr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),la.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,g,x),ha.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,g,x),ua.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,g,x)}else this.curveType==="catmullrom"&&(la.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ha.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ua.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(la.calc(l),ha.calc(l),ua.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ul(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Qu(r,t){let e=1-r;return e*e*t}function tf(r,t){return 2*(1-r)*r*t}function ef(r,t){return r*r*t}function os(r,t,e,n){return Qu(r,t)+tf(r,e)+ef(r,n)}function nf(r,t){let e=1-r;return e*e*e*t}function sf(r,t){let e=1-r;return 3*e*e*r*t}function rf(r,t){return 3*(1-r)*r*r*t}function of(r,t){return r*r*r*t}function as(r,t,e,n,i){return nf(r,t)+sf(r,e)+rf(r,n)+of(r,i)}var fs=class extends Me{constructor(t=new q,e=new q,n=new q,i=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new q){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(as(t,i.x,s.x,o.x,a.x),as(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends Me{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(as(t,i.x,s.x,o.x,a.x),as(t,i.y,s.y,o.y,a.y),as(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ds=class extends Me{constructor(t=new q,e=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Me{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ps=class extends Me{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(os(t,i.x,s.x,o.x),os(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Me{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(os(t,i.x,s.x,o.x),os(t,i.y,s.y,o.y),os(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ms=class extends Me{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new q){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ul(a,l.x,c.x,u.x,h.x),ul(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:Rr,CatmullRomCurve3:Cr,CubicBezierCurve:fs,CubicBezierCurve3:Ir,EllipseCurve:Ci,LineCurve:ds,LineCurve3:Pr,QuadraticBezierCurve:ps,QuadraticBezierCurve3:Lr,SplineCurve:ms}),Dr=class extends Me{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Aa[i.type]().fromJSON(i))}return this}},gs=class extends Dr{constructor(t){super(),this.type="Path",this.currentPoint=new q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ds(this.currentPoint.clone(),new q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ps(this.currentPoint.clone(),new q(t,e),new q(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new fs(this.currentPoint.clone(),new q(t,e),new q(n,i),new q(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ms(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Ci(t,e,n,i,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends gs{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new gs().fromJSON(i))}return this}};function af(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Tl(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=ff(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<i;d+=e){let f=r[d],p=r[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return xs(s,o,e,a,l,c,0),o}function Tl(r,t,e,n,i){let s;if(i===Sf(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=fl(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=fl(o/n|0,r[o],r[o+1],s);return s&&Pi(s,s.next)&&(vs(s),s=s.next),s}function Kn(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Pi(e,e.next)||_t(e.prev,e,e.next)===0)){if(vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xs(r,t,e,n,i,s,o){if(!r)return;!o&&s&&xf(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?lf(r,n,i,s):cf(r)){t.push(l.i,r.i,c.i),vs(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=hf(Kn(r),t),xs(r,t,e,n,i,s,2)):o===2&&uf(r,t,e,n,i,s):xs(Kn(r),t,e,n,i,s,1);break}}}function cf(r){let t=r.prev,e=r,n=r.next;if(_t(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),h=Math.min(a,l,c),d=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&rs(i,a,s,l,o,c,p.x,p.y)&&_t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lf(r,t,e,n){let i=r.prev,s=r,o=r.next;if(_t(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),g=Math.max(a,l,c),x=Math.max(u,h,d),_=Ra(f,p,t,e,n),v=Ra(g,x,t,e,n),m=r.prevZ,y=r.nextZ;for(;m&&m.z>=_&&y&&y.z<=v;){if(m.x>=f&&m.x<=g&&m.y>=p&&m.y<=x&&m!==i&&m!==o&&rs(a,u,l,h,c,d,m.x,m.y)&&_t(m.prev,m,m.next)>=0||(m=m.prevZ,y.x>=f&&y.x<=g&&y.y>=p&&y.y<=x&&y!==i&&y!==o&&rs(a,u,l,h,c,d,y.x,y.y)&&_t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;m&&m.z>=_;){if(m.x>=f&&m.x<=g&&m.y>=p&&m.y<=x&&m!==i&&m!==o&&rs(a,u,l,h,c,d,m.x,m.y)&&_t(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=x&&y!==i&&y!==o&&rs(a,u,l,h,c,d,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hf(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Pi(n,i)&&Al(n,e,e.next,i)&&ys(n,i)&&ys(i,n)&&(t.push(n.i,e.i,i.i),vs(e),vs(e.next),e=r=i),e=e.next}while(e!==r);return Kn(e)}function uf(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_f(o,a)){let l=Rl(o,a);o=Kn(o,o.next),l=Kn(l,l.next),xs(o,t,e,n,i,s,0),xs(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function ff(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Tl(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(vf(c))}i.sort(df);for(let s=0;s<i.length;s++)e=pf(i[s],e);return e}function df(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function pf(r,t){let e=mf(r,t);if(!e)return t;let n=Rl(e,r);return Kn(n,n.next),Kn(e,e.next)}function mf(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(Pi(r,e))return e;do{if(Pi(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&El(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);ys(e,r)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&gf(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function gf(r,t){return _t(r.prev,r,t.prev)<0&&_t(t.next,r,r.next)<0}function xf(r,t,e,n){let i=r;do i.z===0&&(i.z=Ra(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,yf(i)}function yf(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function Ra(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function vf(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function El(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function rs(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&El(r,t,e,n,i,s,o,a)}function _f(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Mf(r,t)&&(ys(r,t)&&ys(t,r)&&bf(r,t)&&(_t(r.prev,r,t.prev)||_t(r,t.prev,t))||Pi(r,t)&&_t(r.prev,r,r.next)>0&&_t(t.prev,t,t.next)>0)}function _t(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Pi(r,t){return r.x===t.x&&r.y===t.y}function Al(r,t,e,n){let i=pr(_t(r,t,e)),s=pr(_t(r,t,n)),o=pr(_t(e,n,r)),a=pr(_t(e,n,t));return!!(i!==s&&o!==a||i===0&&dr(r,e,t)||s===0&&dr(r,n,t)||o===0&&dr(e,r,n)||a===0&&dr(e,t,n))}function dr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function pr(r){return r>0?1:r<0?-1:0}function Mf(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Al(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ys(r,t){return _t(r.prev,r,r.next)<0?_t(r,t,r.next)>=0&&_t(r,r.prev,t)>=0:_t(r,t,r.prev)<0||_t(r,r.next,t)<0}function bf(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Rl(r,t){let e=Ca(r.i,r.x,r.y),n=Ca(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function fl(r,t,e,n){let i=Ca(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function vs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ca(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sf(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Ia=class{static triangulate(t,e,n=2){return af(t,e,n)}},qn=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];dl(t),pl(n,t);let o=t.length;e.forEach(dl);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,pl(n,e[l]);let a=Ia.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function dl(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function pl(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var _s=class r extends Ie{constructor(t=new Ii([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Mt(i,3)),this.setAttribute("uv",new Mt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:wf,m,y=!1,b,R,E,M;_&&(m=_.getSpacedPoints(u),y=!0,d=!1,b=_.computeFrenetFrames(u,!1),R=new C,E=new C,M=new C),d||(x=0,f=0,p=0,g=0);let T=a.extractPoints(c),S=T.shape,w=T.holes;if(!qn.isClockWise(S)){S=S.reverse();for(let k=0,O=w.length;k<O;k++){let N=w[k];qn.isClockWise(N)&&(w[k]=N.reverse())}}function D(k){let N=10000000000000001e-36,B=k[0];for(let z=1;z<=k.length;z++){let $=z%k.length,K=k[$],dt=K.x-B.x,ct=K.y-B.y,pt=dt*dt+ct*ct,ge=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(B.x),Math.abs(B.y)),On=N*ge*ge;if(pt<=On){k.splice($,1),z--;continue}B=K}}D(S),w.forEach(D);let A=w.length,I=S;for(let k=0;k<A;k++){let O=w[k];S=S.concat(O)}function L(k,O,N){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(O,N)}let F=S.length;function H(k,O,N){let B,z,$,K=k.x-O.x,dt=k.y-O.y,ct=N.x-k.x,pt=N.y-k.y,ge=K*K+dt*dt,On=K*pt-dt*ct;if(Math.abs(On)>Number.EPSILON){let xe=Math.sqrt(ge),Fc=Math.sqrt(ct*ct+pt*pt),Nc=O.x-dt/xe,kc=O.y+K/xe,Tu=N.x-pt/Fc,Eu=N.y+ct/Fc,Oc=((Tu-Nc)*pt-(Eu-kc)*ct)/(K*pt-dt*ct);B=Nc+K*Oc-k.x,z=kc+dt*Oc-k.y;let Bc=B*B+z*z;if(Bc<=2)return new q(B,z);$=Math.sqrt(Bc/2)}else{let xe=!1;K>Number.EPSILON?ct>Number.EPSILON&&(xe=!0):K<-Number.EPSILON?ct<-Number.EPSILON&&(xe=!0):Math.sign(dt)===Math.sign(pt)&&(xe=!0),xe?(B=-dt,z=K,$=Math.sqrt(ge)):(B=K,z=dt,$=Math.sqrt(ge/2))}return new q(B/$,z/$)}let G=[];for(let k=0,O=I.length,N=O-1,B=k+1;k<O;k++,N++,B++)N===O&&(N=0),B===O&&(B=0),G[k]=H(I[k],I[N],I[B]);let J=[],j,ht=G.concat();for(let k=0,O=A;k<O;k++){let N=w[k];j=[];for(let B=0,z=N.length,$=z-1,K=B+1;B<z;B++,$++,K++)$===z&&($=0),K===z&&(K=0),j[B]=H(N[B],N[$],N[K]);J.push(j),ht=ht.concat(j)}let it;if(x===0)it=qn.triangulateShape(I,w);else{let k=[],O=[];for(let N=0;N<x;N++){let B=N/x,z=f*Math.cos(B*Math.PI/2),$=p*Math.sin(B*Math.PI/2)+g;for(let K=0,dt=I.length;K<dt;K++){let ct=L(I[K],G[K],$);Rt(ct.x,ct.y,-z),B===0&&k.push(ct)}for(let K=0,dt=A;K<dt;K++){let ct=w[K];j=J[K];let pt=[];for(let ge=0,On=ct.length;ge<On;ge++){let xe=L(ct[ge],j[ge],$);Rt(xe.x,xe.y,-z),B===0&&pt.push(xe)}B===0&&O.push(pt)}}it=qn.triangulateShape(k,O)}let X=it.length,tt=p+g;for(let k=0;k<F;k++){let O=d?L(S[k],ht[k],tt):S[k];y?(E.copy(b.normals[0]).multiplyScalar(O.x),R.copy(b.binormals[0]).multiplyScalar(O.y),M.copy(m[0]).add(E).add(R),Rt(M.x,M.y,M.z)):Rt(O.x,O.y,0)}for(let k=1;k<=u;k++)for(let O=0;O<F;O++){let N=d?L(S[O],ht[O],tt):S[O];y?(E.copy(b.normals[k]).multiplyScalar(N.x),R.copy(b.binormals[k]).multiplyScalar(N.y),M.copy(m[k]).add(E).add(R),Rt(M.x,M.y,M.z)):Rt(N.x,N.y,h/u*k)}for(let k=x-1;k>=0;k--){let O=k/x,N=f*Math.cos(O*Math.PI/2),B=p*Math.sin(O*Math.PI/2)+g;for(let z=0,$=I.length;z<$;z++){let K=L(I[z],G[z],B);Rt(K.x,K.y,h+N)}for(let z=0,$=w.length;z<$;z++){let K=w[z];j=J[z];for(let dt=0,ct=K.length;dt<ct;dt++){let pt=L(K[dt],j[dt],B);y?Rt(pt.x,pt.y+m[u-1].y,m[u-1].x+N):Rt(pt.x,pt.y,h+N)}}}rt(),At();function rt(){let k=i.length/3;if(d){let O=0,N=F*O;for(let B=0;B<X;B++){let z=it[B];le(z[2]+N,z[1]+N,z[0]+N)}O=u+x*2,N=F*O;for(let B=0;B<X;B++){let z=it[B];le(z[0]+N,z[1]+N,z[2]+N)}}else{for(let O=0;O<X;O++){let N=it[O];le(N[2],N[1],N[0])}for(let O=0;O<X;O++){let N=it[O];le(N[0]+F*u,N[1]+F*u,N[2]+F*u)}}n.addGroup(k,i.length/3-k,0)}function At(){let k=i.length/3,O=0;Jt(I,O),O+=I.length;for(let N=0,B=w.length;N<B;N++){let z=w[N];Jt(z,O),O+=z.length}n.addGroup(k,i.length/3-k,1)}function Jt(k,O){let N=k.length;for(;--N>=0;){let B=N,z=N-1;z<0&&(z=k.length-1);for(let $=0,K=u+x*2;$<K;$++){let dt=F*$,ct=F*($+1),pt=O+B+dt,ge=O+z+dt,On=O+z+ct,xe=O+B+ct;Qt(pt,ge,On,xe)}}}function Rt(k,O,N){l.push(k),l.push(O),l.push(N)}function le(k,O,N){vt(k),vt(O),vt(N);let B=i.length/3,z=v.generateTopUV(n,i,B-3,B-2,B-1);gt(z[0]),gt(z[1]),gt(z[2])}function Qt(k,O,N,B){vt(k),vt(O),vt(B),vt(O),vt(N),vt(B);let z=i.length/3,$=v.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);gt($[0]),gt($[1]),gt($[3]),gt($[1]),gt($[2]),gt($[3])}function vt(k){i.push(l[k*3+0]),i.push(l[k*3+1]),i.push(l[k*3+2])}function gt(k){s.push(k.x),s.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tf(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Aa[i.type]().fromJSON(i)),new r(n,t.options)}},wf={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new q(s,o),new q(a,l),new q(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],g=t[s*3],x=t[s*3+1],_=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new q(o,1-l),new q(c,1-h),new q(d,1-p),new q(g,1-_)]:[new q(a,1-l),new q(u,1-h),new q(f,1-p),new q(x,1-_)]}};function Tf(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var En=class r extends us{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ms=class r extends us{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Jn=class r extends Ie{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new C,d=new C,f=[],p=[],g=[],x=[];for(let _=0;_<=n;_++){let v=[],m=_/n,y=0;_===0&&o===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let R=b/e;h.x=-t*Math.cos(i+R*s)*Math.sin(o+m*a),h.y=t*Math.cos(o+m*a),h.z=t*Math.sin(i+R*s)*Math.sin(o+m*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),x.push(R+y,1-m),v.push(c++)}u.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let m=u[_][v+1],y=u[_][v],b=u[_+1][v],R=u[_+1][v+1];(_!==0||o>0)&&f.push(m,y,R),(_!==n-1||l<Math.PI)&&f.push(y,b,R)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(g,3)),this.setAttribute("uv",new Mt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fe=class r extends Ie{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new C,h=new C,d=new C;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let g=p/i*s,x=f/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(g),h.y=(t+e*Math.cos(x))*Math.sin(g),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let g=(i+1)*f+p-1,x=(i+1)*(f-1)+p-1,_=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(g,x,v),o.push(x,_,v)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function mr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ef(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var $n=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ur=class extends $n{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ya,endingEnd:ya}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case va:s=t,a=2*e-n;break;case _a:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case va:o=t,l=2*n-e;break;case _a:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),g=p*p,x=g*p,_=-d*x+2*d*g-d*p,v=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,m=(-1-f)*x+(1.5+f)*g+.5*p,y=f*x-f*g;for(let b=0;b!==a;++b)s[b]=_*o[u+b]+v*o[c+b]+m*o[l+b]+y*o[h+b];return s}},Fr=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Nr=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},be=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ur(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ls:e=this.InterpolantFactoryMethodDiscrete;break;case vr:e=this.InterpolantFactoryMethodLinear;break;case gr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return gr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ef(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gr,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};be.prototype.ValueTypeName="";be.prototype.TimeBufferType=Float32Array;be.prototype.ValueBufferType=Float32Array;be.prototype.DefaultInterpolation=vr;var An=class extends be{constructor(t,e,n){super(t,e,n)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=ls;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends be{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="color";var Or=class extends be{constructor(t,e,n,i){super(t,e,n,i)}};Or.prototype.ValueTypeName="number";var Br=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)ze.slerpFlat(s,0,o,c-a,o,c,l);return s}},bs=class extends be{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Br(this.times,this.values,this.getValueSize(),t)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends be{constructor(t,e,n){super(t,e,n)}};Rn.prototype.ValueTypeName="string";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=ls;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends be{constructor(t,e,n,i){super(t,e,n,i)}};zr.prototype.ValueTypeName="vector";var Vr=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cl=new Vr,Hr=class{constructor(t){this.manager=t!==void 0?t:Cl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha="\\[\\]\\.:\\/",Af=new RegExp("["+Ha+"]","g"),Ga="[^"+Ha+"]",Rf="[^"+Ha.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Ga),If=/(WCOD+)?/.source.replace("WCOD",Rf),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ga),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ga),Df=new RegExp("^"+Cf+If+Pf+Lf+"$"),Uf=["material","materials","bones","map"],Pa=class{constructor(t,e,n){let i=n||xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xt=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(t){let e=Df.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Uf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Pa;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sd=`#define PI 3.141592653589793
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
} // validated`,rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bd=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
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
#endif`,Dd=`struct PhysicalMaterial {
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
}`,Ud=`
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wd=`#if defined( USE_POINTS_UV )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`#ifdef USE_MORPHTARGETS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Hp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,a0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Ff,alphahash_pars_fragment:Nf,alphamap_fragment:kf,alphamap_pars_fragment:Of,alphatest_fragment:Bf,alphatest_pars_fragment:zf,aomap_fragment:Vf,aomap_pars_fragment:Hf,batching_pars_vertex:Gf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:td,color_pars_fragment:ed,color_pars_vertex:nd,color_vertex:id,common:sd,cube_uv_reflection_fragment:rd,defaultnormal_vertex:od,displacementmap_pars_vertex:ad,displacementmap_vertex:cd,emissivemap_fragment:ld,emissivemap_pars_fragment:hd,colorspace_fragment:ud,colorspace_pars_fragment:fd,envmap_fragment:dd,envmap_common_pars_fragment:pd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Ad,envmap_vertex:xd,fog_vertex:yd,fog_pars_vertex:vd,fog_fragment:_d,fog_pars_fragment:Md,gradientmap_pars_fragment:bd,lightmap_pars_fragment:Sd,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Td,lights_pars_begin:Ed,lights_toon_fragment:Rd,lights_toon_pars_fragment:Cd,lights_phong_fragment:Id,lights_phong_pars_fragment:Pd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Dd,lights_fragment_begin:Ud,lights_fragment_maps:Fd,lights_fragment_end:Nd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Od,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:zd,map_fragment:Vd,map_pars_fragment:Hd,map_particle_fragment:Gd,map_particle_pars_fragment:Wd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:qd,morphinstance_vertex:Yd,morphcolor_vertex:Zd,morphnormal_vertex:Kd,morphtarget_pars_vertex:Jd,morphtarget_vertex:$d,normal_fragment_begin:jd,normal_fragment_maps:Qd,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:op,iridescence_pars_fragment:ap,opaque_fragment:cp,packing:lp,premultiplied_alpha_fragment:hp,project_vertex:up,dithering_fragment:fp,dithering_pars_fragment:dp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:xp,shadowmap_vertex:yp,shadowmask_pars_fragment:vp,skinbase_vertex:_p,skinning_pars_vertex:Mp,skinning_vertex:bp,skinnormal_vertex:Sp,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Ap,transmission_fragment:Rp,transmission_pars_fragment:Cp,uv_pars_fragment:Ip,uv_pars_vertex:Pp,uv_vertex:Lp,worldpos_vertex:Dp,background_vert:Up,background_frag:Fp,backgroundCube_vert:Np,backgroundCube_frag:kp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:Vp,distanceRGBA_vert:Hp,distanceRGBA_frag:Gp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:Kp,meshlambert_vert:Jp,meshlambert_frag:$p,meshmatcap_vert:jp,meshmatcap_frag:Qp,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:c0,points_frag:l0,shadow_vert:h0,shadow_frag:u0,sprite_vert:f0,sprite_frag:d0},V={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q}},envmap:{envMap:{value:null},envMapRotation:{value:new Q},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0},uvTransform:{value:new Q}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}}},Il={basic:{uniforms:oe([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:oe([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new Ft(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:oe([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:oe([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:oe([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new Ft(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:oe([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:oe([V.points,V.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:oe([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:oe([V.common,V.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:oe([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:oe([V.sprite,V.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:oe([V.common,V.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:oe([V.lights,V.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Il.physical={uniforms:oe([Il.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var jn=(1+Math.sqrt(5))/2,Di=1/jn,D2=[new C(-jn,Di,0),new C(jn,Di,0),new C(-Di,0,jn),new C(Di,0,jn),new C(0,jn,-Di),new C(0,jn,Di),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];var U2=new Float32Array(16),F2=new Float32Array(9),N2=new Float32Array(4);var k2={[La]:Da,[Ua]:ka,[Fa]:Oa,[cs]:Na,[Da]:La,[ka]:Ua,[Oa]:Fa,[Na]:cs};function Ya(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Ll(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=y0(r,t,s,e)),r.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<i;d+=e){let f=r[d],p=r[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ws(s,o,e,a,l,c,0),o}function Ll(r,t,e,n,i){let s;if(i===C0(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=Pl(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Pl(o/n|0,r[o],r[o+1],s);return s&&Ui(s,s.next)&&(Es(s),s=s.next),s}function Qn(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Ui(e,e.next)||bt(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ws(r,t,e,n,i,s,o){if(!r)return;!o&&s&&S0(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?m0(r,n,i,s):p0(r)){t.push(l.i,r.i,c.i),Es(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=g0(Qn(r),t),ws(r,t,e,n,i,s,2)):o===2&&x0(r,t,e,n,i,s):ws(Qn(r),t,e,n,i,s,1);break}}}function p0(r){let t=r.prev,e=r,n=r.next;if(bt(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),h=Math.min(a,l,c),d=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Ss(i,a,s,l,o,c,p.x,p.y)&&bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m0(r,t,e,n){let i=r.prev,s=r,o=r.next;if(bt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),g=Math.max(a,l,c),x=Math.max(u,h,d),_=Xa(f,p,t,e,n),v=Xa(g,x,t,e,n),m=r.prevZ,y=r.nextZ;for(;m&&m.z>=_&&y&&y.z<=v;){if(m.x>=f&&m.x<=g&&m.y>=p&&m.y<=x&&m!==i&&m!==o&&Ss(a,u,l,h,c,d,m.x,m.y)&&bt(m.prev,m,m.next)>=0||(m=m.prevZ,y.x>=f&&y.x<=g&&y.y>=p&&y.y<=x&&y!==i&&y!==o&&Ss(a,u,l,h,c,d,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;m&&m.z>=_;){if(m.x>=f&&m.x<=g&&m.y>=p&&m.y<=x&&m!==i&&m!==o&&Ss(a,u,l,h,c,d,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=x&&y!==i&&y!==o&&Ss(a,u,l,h,c,d,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g0(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Ui(n,i)&&Ul(n,e,e.next,i)&&Ts(n,i)&&Ts(i,n)&&(t.push(n.i,e.i,i.i),Es(e),Es(e.next),e=r=i),e=e.next}while(e!==r);return Qn(e)}function x0(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let l=Fl(o,a);o=Qn(o,o.next),l=Qn(l,l.next),ws(o,t,e,n,i,s,0),ws(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function y0(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Ll(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(T0(c))}i.sort(v0);for(let s=0;s<i.length;s++)e=_0(i[s],e);return e}function v0(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function _0(r,t){let e=M0(r,t);if(!e)return t;let n=Fl(e,r);return Qn(n,n.next),Qn(e,e.next)}function M0(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(Ui(r,e))return e;do{if(Ui(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dl(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Ts(e,r)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&b0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function b0(r,t){return bt(r.prev,r,t.prev)<0&&bt(t.next,r,r.next)<0}function S0(r,t,e,n){let i=r;do i.z===0&&(i.z=Xa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,w0(i)}function w0(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function Xa(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function T0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Dl(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Ss(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&Dl(r,t,e,n,i,s,o,a)}function E0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!A0(r,t)&&(Ts(r,t)&&Ts(t,r)&&R0(r,t)&&(bt(r.prev,r,t.prev)||bt(r,t.prev,t))||Ui(r,t)&&bt(r.prev,r,r.next)>0&&bt(t.prev,t,t.next)>0)}function bt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ui(r,t){return r.x===t.x&&r.y===t.y}function Ul(r,t,e,n){let i=Wr(bt(r,t,e)),s=Wr(bt(r,t,n)),o=Wr(bt(e,n,r)),a=Wr(bt(e,n,t));return!!(i!==s&&o!==a||i===0&&Gr(r,e,t)||s===0&&Gr(r,n,t)||o===0&&Gr(e,r,n)||a===0&&Gr(e,t,n))}function Gr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Wr(r){return r>0?1:r<0?-1:0}function A0(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Ul(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ts(r,t){return bt(r.prev,r,r.next)<0?bt(r,t,r.next)>=0&&bt(r,r.prev,t)>=0:bt(r,t,r.prev)<0||bt(r,r.next,t)<0}function R0(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Fl(r,t){let e=qa(r.i,r.x,r.y),n=qa(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Pl(r,t,e,n){let i=qa(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Es(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function qa(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Nl=(r,t,e)=>Math.max(t,Math.min(e,r));function kl([[r,t,e],[n,i,s]],o){let a=o.r,l=0,c=1;for(let[u,h,d,f]of[[o.x,o.bx,r-a,n+a],[o.y,o.by,t-a,i+a]]){let p=h-u;if(Math.abs(p)<1e-6){if(u<d||u>f)return!1;continue}let g=(d-u)/p,x=(f-u)/p;l=Math.max(l,Math.min(g,x)),c=Math.min(c,Math.max(g,x))}return l<=c&&s>.8}function I0(r,t,e,n,i){let s=[],o=c=>Math.round(c[0]*1024)+","+Math.round(c[1]*1024),a=new Map;for(let c of r)for(let u of c){let h=o(u);a.has(h)||a.set(h,[]),a.get(h).push(c)}for(let c of r){if(c.used)continue;c.used=!0;let u=[c[0],c[1]],h=o(c[0]),d=o(c[1]);for(;d!==h&&u.length<4096;){let v=a.get(d)?.find(y=>!y.used);if(!v)break;v.used=!0;let m=v[o(v[0])===d?1:0];d=o(m),d!==h&&u.push(m)}if(u.length<3||d!==h)continue;let f=0,p=1/0,g=1/0,x=-1/0,_=-1/0;for(let v=0,m=u.length-1;v<u.length;m=v++){let[y,b]=u[v];f+=y*u[m][1]-b*u[m][0],p=Math.min(p,y),x=Math.max(x,y),g=Math.min(g,b),_=Math.max(_,b)}Math.abs(f)>1e-5&&s.push({ring:u,area:Math.abs(f),minX:p,maxX:x,minY:g,maxY:_,depth:0,holes:[]})}let l=(c,[u,h])=>{let d=!1;for(let f=0,p=c.length-1;f<c.length;p=f++){let[g,x]=c[f],[_,v]=c[p];x>h!=v>h&&u<g+(h-x)*(_-g)/(v-x)&&(d=!d)}return d};s.sort((c,u)=>u.area-c.area);for(let c=0;c<s.length;c++){let u=s[c];for(let h=c-1;h>=0;h--){let d=s[h];if(!(d.area<=u.area||d.minX>u.minX||d.maxX<u.maxX||d.minY>u.minY||d.maxY<u.maxY)&&l(d.ring,u.ring[0])){u.depth=d.depth+1,u.depth%2&&d.holes.push(u.ring);break}}}for(let c of s){if(c.depth%2)continue;let u=[],h=[];for(let f of[c.ring,...c.holes]){u.length&&h.push(u.length/2);for(let[p,g]of f)u.push(p,g)}let d=i(u,h,2);for(let f of[0,1]){let p=[];for(let g=0;g<u.length;g+=2)p.push([u[g],u[g+1],t,0,0,f?-1:1,u[g]*.22,u[g+1]*.22,.53,.47,.415,4]);for(let g=0;g<d.length;g+=3)n(p[d[g]],p[d[g+1+f]],p[d[g+2-f]],e+f)}}}function P0(r,t,e){let n=r.length/12,i=new Int32Array(n),s=new Map,o=c=>{for(;c!==i[c];)i[c]=i[i[c]],c=i[c];return c};for(let c=0;c<n;c++){let u=c*12,h=Math.round(r[u]*256)+","+Math.round(r[u+1]*256)+","+Math.round(r[u+2]*256);i[c]=s.get(h)??c,i[c]===c&&s.set(h,c)}for(let c=0;c<t.length;c+=3){let u=o(t[c]);i[o(t[c+1])]=u,i[o(t[c+2])]=u}let a=new Map;for(let c=0;c<n;c++){let u=o(c);i[c]=u,a.has(u)||a.set(u,[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]);let[h,d]=a.get(u);for(let f=0;f<3;f++){let p=r[c*12+f];h[f]=Math.min(h[f],p),d[f]=Math.max(d[f],p)}}let l=new Uint8Array(n);for(let[c,u]of a)kl(u,e)&&(l[c]=1);return c=>l[i[c]]}function L0(r,t,e,n,i,s){let[[o,a,l],[c,u,h]]=e,d=(o+c)/2,f=(a+u)/2,p=n.style===3,g=n.style===4,x=Nl((d-n.x)*Math.cos(n.yaw)+(f-n.y)*Math.sin(n.yaw),0,120),_=(n.z||1.45)+x*(n.slope||0);if(p&&_>h+.1)return null;let v=Nl(p?_:h*.36,Math.max(Math.min(2.25,h*.31),l+.13),h-.1),m=c-o>120||u-a>120?P0(r,t,n):null,y=g?[.18,.4,.64,.84].map(X=>l+(h-l)*X):[v];for(let X=0;X<y.length;X++)y[X]+=371e-6;let b=y.map(()=>[]),R=12,E=r.length/R,M=[],T=[],S=[],w=new Float32Array(E*4),P=p?n.yaw+1.2:Math.atan2(f-n.y,d-n.x),D=[[0,0,0,-2-i]];for(let X=0;X<y.length;X++){let tt=P+(g?X*2.57:0),rt=p?2.55:g?1.55+X*.9:Math.min(5,n.r*.36);D.push([Math.cos(tt)*rt,Math.sin(tt)*rt,p?.44:g?.28*(X+1):-v*.77,-2-i])}let A=X=>{let tt=0;for(;tt<y.length&&X>y[tt];)tt++;return tt},I=new Uint8Array(E);for(let X=0;X<E;X++){if(m&&!m(X))continue;let tt=I[X]=A(r[X*R+2]);w.set(D[tt],X*4)}let L=D.map(()=>new Map);function F(X,tt){let rt=L[tt].get(X);if(rt!==void 0)return rt;let At=E+M.length/R;for(let Jt=0;Jt<R;Jt++)M.push(X[Jt]);return S.push(...D[tt]),L[tt].set(X,At),At}let H=(X,tt,rt,At)=>T.push(F(X,At),F(tt,At),F(rt,At)),G=X=>r.subarray(X*R,X*R+R),J=(X,tt)=>{for(let rt=2;rt<X.length;rt++)H(X[0],X[rt-1],X[rt],tt)},j=0;for(let X=0;X<t.length;X+=3){let tt=t[X],rt=t[X+1],At=t[X+2],Jt=I[tt],Rt=I[rt],le=I[At];if(Jt===Rt&&Jt===le){T.push(tt,rt,At);continue}j++;let Qt=[G(tt),G(rt),G(At)],vt=Math.min(Jt,Rt,le);for(;vt<Math.max(Jt,Rt,le);vt++){let gt=y[vt],k=[],O=[],N=[];for(let B=0;B<Qt.length;B++){let z=Qt[B],$=Qt[(B+1)%Qt.length],K=z[2]<gt;if((K?k:O).push(z),K===$[2]<gt)continue;let dt=(gt-z[2])/($[2]-z[2]),ct=new Float32Array(R);for(let pt=0;pt<11;pt++)ct[pt]=z[pt]+dt*($[pt]-z[pt]);ct[2]=gt,ct[11]=z[11],k.push(ct),O.push(ct),N.push(ct)}N.length===2&&b[vt].push(N),J(k,vt),Qt=O}J(Qt,vt)}if(!j)return null;for(let X=0;X<b.length;X++)I0(b[X],y[X],X,H,s);let ht=new Float32Array(r.length+M.length),it=new Float32Array(w.length+S.length);return ht.set(r),ht.set(M,r.length),it.set(w),it.set(S,w.length),{vertices:ht,shift:it,indices:new Uint32Array(T),splitCount:j}}var Xr=class{constructor(t,e,n,i){this.earcut=n,this.workerCode=i,this.jobs=0,this.uploadBytes=0,this.lastError="",this.gl=t,this.list=e.filter(s=>s.src),this.pending=new Map,this.epoch=-1}openWorker(){if(this.worker||!this.workerCode)return;let t=URL.createObjectURL(new Blob([this.workerCode],{type:"text/javascript"}));try{this.worker=new Worker(t),this.worker.onmessage=({data:e})=>{if(e.error){this.lastError=e.error,this.recover();return}this.ready={...this.busy,result:e.result},this.busy=null},this.worker.onerror=e=>{this.lastError=e.message,this.recover()}}catch(e){this.workerCode=null,this.lastError=String(e)}finally{URL.revokeObjectURL(t)}}recover(){this.worker?.terminate(),this.worker=null,this.workerCode=null,this.busy?.epoch===this.epoch&&this.pending.set(this.busy.m,this.busy.e),this.busy=null}update(t,e){let n=this.gl;if(this.epoch!==t.epoch){this.epoch=t.epoch,this.pending.clear(),this.ready=null,this.jobs=this.uploadBytes=0,this.busy&&(this.worker.terminate(),this.worker=null,this.busy=null);for(let o of this.list)o.cut&&(this.upload(o,o.src,o.index,null),o.cut=0,o.nCuts=0)}for(let o of t.hits)if(!(o.r<2.9&&o.style<3))for(let a of this.list){if(a.nCuts>=4||!kl(a.bounds,o)||a.cut===o.style&&o.style!==3)continue;let l=this.pending.get(a);(!l||o.style>=3||l.style<3&&o.r>l.r)&&this.pending.set(a,o)}if(t.hits.length=0,this.ready){let{m:o,e:a,result:l,epoch:c}=this.ready;this.ready=null,c===this.epoch&&l&&this.commit(o,a,l,e)}if(!this.pending.size||this.busy)return;let[i,s]=this.pending.entries().next().value;if(this.pending.delete(i),this.openWorker(),this.worker)this.busy={m:i,e:s,epoch:this.epoch},this.worker.postMessage({src:i.src,index:i.index,bounds:i.bounds,e:s});else{let o=L0(i.src,i.index,i.bounds,s,0,this.earcut);o&&this.commit(i,s,o,e)}}commit(t,e,n,i){for(let s=3;s<n.shift.length;s+=4)n.shift[s]<0&&(n.shift[s]=-2-i);this.jobs++,this.uploadBytes+=n.vertices.byteLength+n.indices.byteLength+n.shift.byteLength,this.upload(t,n.vertices,n.indices,n.shift),t.cut=e.style,t.nCuts=(t.nCuts||0)+1}upload(t,e,n,i){let s=this.gl;s.bindVertexArray(t.vao),s.bindBuffer(s.ARRAY_BUFFER,t.vbo),s.bufferData(s.ARRAY_BUFFER,e,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.levels[0][0]),s.bufferData(s.ELEMENT_ARRAY_BUFFER,n,s.STATIC_DRAW),t.levels[0][1]=n.length,i?(t.shift||(t.shift=s.createBuffer()),s.bindBuffer(s.ARRAY_BUFFER,t.shift),s.bufferData(s.ARRAY_BUFFER,i,s.STATIC_DRAW),s.enableVertexAttribArray(7),s.vertexAttribPointer(7,4,s.FLOAT,!1,16,0)):(s.disableVertexAttribArray(7),s.deleteBuffer(t.shift),t.shift=null),s.bindVertexArray(null)}};var Za=`uniform vec3 uEye;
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

`;var Ol=`// Surface palette shared by all camera modes. Parameters depend on species, not global filters.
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

`;var Ka=`uniform mat4 uVP;
uniform mat4 uShadowVP;
uniform float uTime;
uniform vec3 uWell;
uniform float uPull;
in vec4 shift;
flat out float rigid;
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
    rigid=shift.w<0.?1.:0.;
    if(rigid>.5){
        float f=uTime==0.?1.:clamp((uTime+2.+shift.w)/.78,0.,1.);
        W.xy+=shift.xy*(1.-(1.-f)*(1.-f));
        W.z+=shift.z*f*f+min(1.,length(shift.xy))*3.7*f*(1.-f);
    }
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
`;var Bl=`in vec2 uv0;
in vec3 W;
flat in float rigid;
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
    if(damaged>.38 && W.z>.19 && (rigid<.5 || W.z<2.46))discard;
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
    if(damaged>.38 && M!=6 && W.z<.205){
        vec2 p=W.xy;
        float soot=noise12(floor(p*3.))*.62+.38*noise12(floor(p*20.));
        vec2 grid=fract(p*.42+sin(p.yx*2.8)*.09);
        float crack=1.-smoothstep(.008,.031,min(abs(grid.x-.5),abs(grid.y-.5)));
        vec3 slag=mix(vec3(.078,.064,.094),vec3(.32,.284,.28),soot)*(.7+.3*s);
        vec3 edge=damaged>.8?vec3(1.,.19,.024):vec3(.45,.28,.62);
        col=mix(col,slag+edge*crack*smoothstep(.28,.78,soot),.28+soot*.39);
    }
    frag=vec4(max(col,vec3(0.)),1.);
}
`;var zl=`uniform sampler2DArray uMat;
in vec2 uv0;
in vec3 W;
flat in float rigid;
flat in vec2 origin;
uniform sampler2D uDamage;
bool erased(vec2 p){return texture(uDamage,(p+vec2(16.,224.))/vec2(704.,640.)).r>.1;}
flat in int M;
uniform int uSeason;
void main(){
    if(M==6 || M==10 || M==14)discard;
    if(((rigid<.5 || W.z<2.46) && W.z>.19 && texture(uDamage,(W.xy+vec2(16.,224.))/vec2(704.,640.)).r>.38) || (dot(origin,origin)>.001 && erased(origin))) discard;
    if(uSeason==3 && (M==7 || M==18 || M==20 || M==22 || M==33 || M==28 || M==23 || M==26 || M==27 || M==34))discard;
    if((M==7||M==18||M==22||M==24||M==30)&&texture(uMat,vec3(uv0,M==18?18.:7.)).a<.43)discard;
}
`;var Vl=`in vec2 pos;
uniform mat4 uInvVP;
uniform vec3 uEye;
out vec3 ray;
void main(){
    vec4 a=uInvVP*vec4(pos,1.,1.);
    ray=(a.xyz-uEye*a.w);
    gl_Position=vec4(pos,1.,1.);
}

`;var Hl=`in vec3 ray;
out vec4 frag;
void main(){frag=vec4(sky(normalize(ray)),1.);}

`;var Ja=`in vec2 pos;
out vec2 uv;
void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}

`;var Gl=`uniform sampler2D uColor;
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

`;var Wl=`uniform sampler2D uBefore;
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
`;var Xl=`uniform mat4 uVP;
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
`;var ql=`in vec2 local;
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
`;var X0=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
`,q0=Math.PI,qr=q0/180,Y0=new C(0,0,1),Zr=r=>new C(...r);function Yl(r,t){let e=Zr(r);return new Ot().lookAt(e,Zr(t),Y0).setPosition(e).invert()}function Fi(r,t,e,n){let i=r.createProgram();for(let[o,a]of[[r.VERTEX_SHADER,t],[r.FRAGMENT_SHADER,e]]){let l=r.createShader(o);if(r.shaderSource(l,X0+a),r.compileShader(l),!r.getShaderParameter(l,r.COMPILE_STATUS))throw Error(n+" · "+r.getShaderInfoLog(l));r.attachShader(i,l),r.deleteShader(l)}if(["pos","norm","tex","albedo","kind","pose","shape","shift"].forEach((o,a)=>r.bindAttribLocation(i,a,o)),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(n+" · "+r.getProgramInfoLog(i));let s=[];for(let o=0;o<r.getProgramParameter(i,r.ACTIVE_UNIFORMS);o++){let{name:a,type:l}=r.getActiveUniform(i,o),c=r.getUniformLocation(i,a),u=l===r.FLOAT_MAT4?h=>r.uniformMatrix4fv(c,!1,h.elements):l===r.FLOAT_VEC3?h=>r.uniform3fv(c,h):l===r.FLOAT_VEC2?h=>r.uniform2fv(c,h):l===r.FLOAT?h=>r.uniform1f(c,h):h=>r.uniform1i(c,h);s.push([a,u])}return o=>{r.useProgram(i);for(let[a,l]of s)o[a]!==void 0&&l(o[a])}}function As(r,t,e,n,i,s=!1,o=!1){let a=r.createFramebuffer(),l=[];r.bindFramebuffer(r.FRAMEBUFFER,a);function c(d){let f=r.createTexture();l.push(f),r.bindTexture(r.TEXTURE_2D,f);let p=d&&!o?r.NEAREST:r.LINEAR;r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,s&&!d?r.LINEAR_MIPMAP_LINEAR:p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),o&&(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_COMPARE_FUNC,r.LEQUAL));let g=s&&!d?Math.min(8,Math.floor(Math.log2(Math.max(t,e)))+1):1;return r.texStorage2D(r.TEXTURE_2D,g,d?r.DEPTH_COMPONENT24:r.RGBA8,t,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAX_LEVEL,g-1),r.framebufferTexture2D(r.FRAMEBUFFER,d?r.DEPTH_ATTACHMENT:r.COLOR_ATTACHMENT0,r.TEXTURE_2D,f,0),f}let u=n?c(!1):null,h=i?c(!0):null;if(n||(r.drawBuffers([r.NONE]),r.readBuffer(r.NONE)),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw Error("当前设备无法分配渲染缓冲");return r.bindTexture(r.TEXTURE_2D,null),{rgb:u,depth:h,w:t,h:e,id:a,use(){r.bindFramebuffer(r.FRAMEBUFFER,a),r.viewport(0,0,t,e)},dispose(){r.deleteFramebuffer(a);for(let d of l)r.deleteTexture(d)}}}function Z0(r,t,e=!0,n=!1){let i=r.createTexture();r.bindTexture(r.TEXTURE_2D,i),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR);for(let s of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,s,e?r.CLAMP_TO_EDGE:r.REPEAT);return r.texImage2D(r.TEXTURE_2D,0,n?r.R8:r.RGBA8,n?r.RED:r.RGBA,r.UNSIGNED_BYTE,t),r.generateMipmap(r.TEXTURE_2D),i}function Yr(r,t,e=r.ARRAY_BUFFER,n=!1){let i=r.createBuffer();return r.bindBuffer(e,i),r.bufferData(e,t,n?r.DYNAMIC_DRAW:r.STATIC_DRAW),i}function Ni(r,t,e,n,i,s=0){r.enableVertexAttribArray(t),r.vertexAttribPointer(t,e,r.FLOAT,!1,n,i),r.vertexAttribDivisor(t,s)}function ki(r,t,e,n,i){for(let s=0;s<6;s++){let o=r[s],a=o.normal;if(a.x*t+a.y*e+a.z*n+o.constant<-i)return!1}return!0}var $a=class{constructor(t,e,n,i){this.gl=t,this.name=e.name,this.kind=e.type,this.max=e.maxdist;let s=(h,d)=>n.subarray(h,h+d);this.vao=t.createVertexArray(),t.bindVertexArray(this.vao);let o=i?28:48;this.indexType=i?t.UNSIGNED_SHORT:t.UNSIGNED_INT,this.vbo=Yr(t,s(e.offset,e.verts*o)),!i&&e.type==="static"&&e.poses.length===1&&e.bounds[1][2]>1.15&&(this.bounds=e.bounds,this.src=new Float32Array(s(e.offset,e.verts*o).slice().buffer),this.index=new Uint32Array(s(e.offset+e.verts*o,e.tris*12).slice().buffer));let a=[[e.offset+e.verts*o,e.tris*3],...e.lod||[]];if(this.levels=a.map(([h,d])=>[Yr(t,s(h,d*(i?2:4)),t.ELEMENT_ARRAY_BUFFER),d]),i){Ni(t,0,3,28,0),Ni(t,2,2,28,12);for(let[h,d,f,p,g]of[[1,3,t.BYTE,!0,20],[3,3,t.UNSIGNED_BYTE,!0,23],[4,1,t.UNSIGNED_BYTE,!1,26]])t.enableVertexAttribArray(h),t.vertexAttribPointer(h,d,f,p,28,g)}else for(let[h,d,f]of[[0,3,0],[1,3,12],[2,2,24],[3,3,32],[4,1,44]])Ni(t,h,d,48,f);let l=new Float32Array(7*e.poses.length);this.count=e.poses.length,this.master=l;for(let h=0;h<this.count;h++){let d=e.poses[h];l.set(d,h*7),l[7*h+3]=d[3]*qr}this.pose=Yr(t,l,t.ARRAY_BUFFER,this.count>1),Ni(t,5,4,28,0,1),Ni(t,6,3,28,16,1);let c=Zr(e.bounds[0]),u=Zr(e.bounds[1]);this.center=c.clone().lerp(u,.5),this.radius=u.distanceTo(c)*.5+.18,this.outer=this.center.length()+this.radius+(e.type==="people"?5.2:0),this.groups=a.map(()=>new Float32Array(l.length)),this.written=new Uint32Array(a.length),t.bindVertexArray(null)}draw(t,e,n,i,s){let o=this.gl,a=this.kind,l=i===0,c=s===2,u=s===1;if(c&&["skyline","paint","water","ground","filler","grass","litter","distant"].includes(a)||u&&["paint","grass","water","litter"].includes(a)||n&&["plants","litter"].includes(a)||l&&["filler","litter","grass"].includes(a))return;let h=this.master;if(this.count===1){let g=this.center,x=g.x+h[0],_=g.y+h[1],v=g.z+h[2];if(!ki(t,x,_,v,this.radius)||l&&a==="skyline"&&this.name.startsWith("孝感")&&(x-e[0])**2+(_-e[1])**2>1050**2)return;o.bindVertexArray(this.vao),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,this.levels[0][0]),o.drawElements(o.TRIANGLES,this.levels[0][1],this.indexType,0);return}let d=this.written;d.fill(0);let f=l?.31:i===2?1.4:.89,p=u?.52*f:f;for(let g=0;g<h.length;g+=7){let x=h[g],_=h[g+1],v=h[g+2],m=this.outer*Math.max(h[g+4],h[g+5]);if(!ki(t,x,_,v,m)||this.damage?.has(x,_))continue;let y=c?0:Math.sqrt((x-e[0])**2+(_-e[1])**2+(v-e[2])**2);if(a!=="tree"&&!c&&this.max&&y>(this.max+m)*Math.min(1.2,p)||!c&&a==="prop"&&y>485*p+m)continue;let b=0;if(a==="tree"){if(b=n?c?5:y<64*p?4:y<161*p?5:6:c?2:y<65*p?1:y<158*p?2:3,u&&y>Math.max(365,640*p)+m)continue}else if(a==="hedge"){if(b=c?3:y<26*p?0:y<69*p?1:y<134*p?2:3,!c&&y>Math.max(152,288*p))continue}else if(a==="plants"){if(y>Math.max(110,175*p))continue;b=c||y>32*p?1:0}let R=this.groups[b],E=d[b]++*7;for(let M=0;M<7;M++)R[E+M]=h[g+M]}o.bindVertexArray(this.vao),o.bindBuffer(o.ARRAY_BUFFER,this.pose);for(let g=0;g<d.length;g++)d[g]&&(o.bufferSubData(o.ARRAY_BUFFER,0,this.groups[g],0,d[g]*7),o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,this.levels[g][0]),o.drawElementsInstanced(o.TRIANGLES,this.levels[g][1],this.indexType,0,d[g]))}};function K0(r){return ki(r,34,55,0,49)||ki(r,349,26,0,67)||ki(r,355,-46,0,80)||ki(r,358,-112,0,96)}var J0=[[.006,.02,.025],[.056,.022,-.034],[.035,-.007,.015],[.033,.021,.008]],$0=[[1,.701,.845],[.72,1,.72],[1,.72,.24],[.8,.93,1]],Kr=class{constructor(t,{meta:e,payload:n,images:i},s="auto"){let o=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1,depth:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!o)throw Error("当前浏览器未启用 WebGL 2，请启用硬件加速或使用新版 Edge、Chrome。");this.gl=o,this.canvas=t;let a=o.getExtension("WEBGL_debug_renderer_info");this.card=a?o.getParameter(a.UNMASKED_RENDERER_WEBGL):"",this.cpu=/software|swiftshader|llvmpipe|WARP|Basic Render/i.test(this.card),this.mobile=matchMedia("(pointer: coarse)").matches||navigator.hardwareConcurrency<=4,this.lights=e.lights,this.skies=e.skies,this.main=Fi(o,Ka,[Za,Ol,Bl].join(`
`),"校园"),this.sky=Fi(o,Vl,Za+`
`+Hl,"天空"),this.depth=Fi(o,Ka,zl,"日影"),this.air=Fi(o,Xl,ql,"花叶"),this.post=Fi(o,Ja,Gl,"光晕"),this.wipe=Fi(o,Ja,Wl,"四季"),this.triangle=o.createVertexArray(),o.bindVertexArray(this.triangle),this.screen=Yr(o,new Float32Array([-1,-1,3,-1,-1,3])),Ni(o,0,2,8,0),o.bindVertexArray(null),this.list=e.meshes.filter(u=>u.type!=="people"&&!/^(停车场车辆|校园单车与停车架)/.test(u.name)).map(u=>new $a(o,u,n,e.compact===3)),this.fractures=new Xr(o,this.list,Ya,`(()=>{function ht(t,n,e=2){let i=n&&n.length,r=i?n[0]*e:t.length,l=gt(t,0,r,e,!0),o=[];if(!l||l.next===l.prev)return o;let u,a,s;if(i&&(l=Lt(t,n,l,e)),t.length>80*e){u=1/0,a=1/0;let f=-1/0,h=-1/0;for(let x=e;x<r;x+=e){let g=t[x],c=t[x+1];g<u&&(u=g),c<a&&(a=c),g>f&&(f=g),c>h&&(h=c)}s=Math.max(f-u,h-a),s=s!==0?32767/s:0}return _(l,o,e,u,a,s,0),o}function gt(t,n,e,i,r){let l;if(r===Ht(t,n,e,i)>0)for(let o=n;o<e;o+=i)l=pt(o/i|0,t[o],t[o+1],l);else for(let o=e-i;o>=n;o-=i)l=pt(o/i|0,t[o],t[o+1],l);return l&&T(l,l.next)&&(D(l),l=l.next),l}function C(t,n){if(!t)return t;n||(n=t);let e=t,i;do if(i=!1,!e.steiner&&(T(e,e.next)||w(e.prev,e,e.next)===0)){if(D(e),e=n=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==n);return n}function _(t,n,e,i,r,l,o){if(!t)return;!o&&l&&Ut(t,i,r,l);let u=t;for(;t.prev!==t.next;){let a=t.prev,s=t.next;if(l?Zt(t,i,r,l):kt(t)){n.push(a.i,t.i,s.i),D(t),t=s.next,u=s.next;continue}if(t=s,t===u){o?o===1?(t=Rt(C(t),n),_(t,n,e,i,r,l,2)):o===2&&Et(t,n,e,i,r,l):_(C(t),n,e,i,r,l,1);break}}}function kt(t){let n=t.prev,e=t,i=t.next;if(w(n,e,i)>=0)return!1;let r=n.x,l=e.x,o=i.x,u=n.y,a=e.y,s=i.y,f=Math.min(r,l,o),h=Math.min(u,a,s),x=Math.max(r,l,o),g=Math.max(u,a,s),c=i.next;for(;c!==n;){if(c.x>=f&&c.x<=x&&c.y>=h&&c.y<=g&&Y(r,u,l,a,o,s,c.x,c.y)&&w(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function Zt(t,n,e,i){let r=t.prev,l=t,o=t.next;if(w(r,l,o)>=0)return!1;let u=r.x,a=l.x,s=o.x,f=r.y,h=l.y,x=o.y,g=Math.min(u,a,s),c=Math.min(f,h,x),M=Math.max(u,a,s),m=Math.max(f,h,x),F=ft(g,c,n,e,i),d=ft(M,m,n,e,i),v=t.prevZ,p=t.nextZ;for(;v&&v.z>=F&&p&&p.z<=d;){if(v.x>=g&&v.x<=M&&v.y>=c&&v.y<=m&&v!==r&&v!==o&&Y(u,f,a,h,s,x,v.x,v.y)&&w(v.prev,v,v.next)>=0||(v=v.prevZ,p.x>=g&&p.x<=M&&p.y>=c&&p.y<=m&&p!==r&&p!==o&&Y(u,f,a,h,s,x,p.x,p.y)&&w(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;v&&v.z>=F;){if(v.x>=g&&v.x<=M&&v.y>=c&&v.y<=m&&v!==r&&v!==o&&Y(u,f,a,h,s,x,v.x,v.y)&&w(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;p&&p.z<=d;){if(p.x>=g&&p.x<=M&&p.y>=c&&p.y<=m&&p!==r&&p!==o&&Y(u,f,a,h,s,x,p.x,p.y)&&w(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function Rt(t,n){let e=t;do{let i=e.prev,r=e.next.next;!T(i,r)&&Mt(i,e,e.next,r)&&z(i,r)&&z(r,i)&&(n.push(i.i,e.i,r.i),D(e),D(e.next),e=t=r),e=e.next}while(e!==t);return C(e)}function Et(t,n,e,i,r,l){let o=t;do{let u=o.next.next;for(;u!==o.prev;){if(o.i!==u.i&&_t(o,u)){let a=wt(o,u);o=C(o,o.next),a=C(a,a.next),_(o,n,e,i,r,l,0),_(a,n,e,i,r,l,0);return}u=u.next}o=o.next}while(o!==t)}function Lt(t,n,e,i){let r=[];for(let l=0,o=n.length;l<o;l++){let u=n[l]*i,a=l<o-1?n[l+1]*i:t.length,s=gt(t,u,a,i,!1);s===s.next&&(s.steiner=!0),r.push(Yt(s))}r.sort(Ct);for(let l=0;l<r.length;l++)e=Bt(r[l],e);return e}function Ct(t,n){let e=t.x-n.x;if(e===0&&(e=t.y-n.y,e===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(n.next.y-n.y)/(n.next.x-n.x);e=i-r}return e}function Bt(t,n){let e=It(t,n);if(!e)return n;let i=wt(e,t);return C(i,i.next),C(e,e.next)}function It(t,n){let e=n,i=t.x,r=t.y,l=-1/0,o;if(T(t,e))return e;do{if(T(t,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>l&&(l=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==n);if(!o)return null;let u=o,a=o.x,s=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=a&&i!==e.x&&vt(r<s?i:l,r,a,s,r<s?l:i,r,e.x,e.y)){let h=Math.abs(r-e.y)/(i-e.x);z(e,t)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&jt(o,e)))&&(o=e,f=h)}e=e.next}while(e!==u);return o}function jt(t,n){return w(t.prev,t,n.prev)<0&&w(n.next,t,t.next)<0}function Ut(t,n,e,i){let r=t;do r.z===0&&(r.z=ft(r.x,r.y,n,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Tt(r)}function Tt(t){let n,e=1;do{let i=t,r;t=null;let l=null;for(n=0;i;){n++;let o=i,u=0;for(let s=0;s<e&&(u++,o=o.nextZ,!!o);s++);let a=e;for(;u>0||a>0&&o;)u!==0&&(a===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,u--):(r=o,o=o.nextZ,a--),l?l.nextZ=r:t=r,r.prevZ=l,l=r;i=o}l.nextZ=null,e*=2}while(n>1);return t}function ft(t,n,e,i,r){return t=(t-e)*r|0,n=(n-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function Yt(t){let n=t,e=t;do(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next;while(n!==t);return e}function vt(t,n,e,i,r,l,o,u){return(r-o)*(n-u)>=(t-o)*(l-u)&&(t-o)*(i-u)>=(e-o)*(n-u)&&(e-o)*(l-u)>=(r-o)*(i-u)}function Y(t,n,e,i,r,l,o,u){return!(t===o&&n===u)&&vt(t,n,e,i,r,l,o,u)}function _t(t,n){return t.next.i!==n.i&&t.prev.i!==n.i&&!zt(t,n)&&(z(t,n)&&z(n,t)&&Dt(t,n)&&(w(t.prev,t,n.prev)||w(t,n.prev,n))||T(t,n)&&w(t.prev,t,t.next)>0&&w(n.prev,n,n.next)>0)}function w(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function T(t,n){return t.x===n.x&&t.y===n.y}function Mt(t,n,e,i){let r=G(w(t,n,e)),l=G(w(t,n,i)),o=G(w(e,i,t)),u=G(w(e,i,n));return!!(r!==l&&o!==u||r===0&&N(t,e,n)||l===0&&N(t,i,n)||o===0&&N(e,t,i)||u===0&&N(e,n,i))}function N(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function G(t){return t>0?1:t<0?-1:0}function zt(t,n){let e=t;do{if(e.i!==t.i&&e.next.i!==t.i&&e.i!==n.i&&e.next.i!==n.i&&Mt(e,e.next,t,n))return!0;e=e.next}while(e!==t);return!1}function z(t,n){return w(t.prev,t,t.next)<0?w(t,n,t.next)>=0&&w(t,t.prev,n)>=0:w(t,n,t.prev)<0||w(t,t.next,n)<0}function Dt(t,n){let e=t,i=!1,r=(t.x+n.x)/2,l=(t.y+n.y)/2;do e.y>l!=e.next.y>l&&e.next.y!==e.y&&r<(e.next.x-e.x)*(l-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==t);return i}function wt(t,n){let e=ut(t.i,t.x,t.y),i=ut(n.i,n.x,n.y),r=t.next,l=n.prev;return t.next=n,n.prev=t,e.next=r,r.prev=e,i.next=e,e.prev=i,l.next=i,i.prev=l,i}function pt(t,n,e,i){let r=ut(t,n,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function D(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function ut(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ht(t,n,e,i){let r=0;for(let l=n,o=e-i;l<e;l+=i)r+=(t[o]-t[l])*(t[l+1]+t[o+1]),o=l;return r}var bt=(t,n,e)=>Math.max(n,Math.min(e,t));function Wt([[t,n,e],[i,r,l]],o){let u=o.r,a=0,s=1;for(let[f,h,x,g]of[[o.x,o.bx,t-u,i+u],[o.y,o.by,n-u,r+u]]){let c=h-f;if(Math.abs(c)<1e-6){if(f<x||f>g)return!1;continue}let M=(x-f)/c,m=(g-f)/c;a=Math.max(a,Math.min(M,m)),s=Math.min(s,Math.max(M,m))}return a<=s&&l>.8}function St(t,n,e,i,r){let l=[],o=s=>Math.round(s[0]*1024)+","+Math.round(s[1]*1024),u=new Map;for(let s of t)for(let f of s){let h=o(f);u.has(h)||u.set(h,[]),u.get(h).push(s)}for(let s of t){if(s.used)continue;s.used=!0;let f=[s[0],s[1]],h=o(s[0]),x=o(s[1]);for(;x!==h&&f.length<4096;){let d=u.get(x)?.find(p=>!p.used);if(!d)break;d.used=!0;let v=d[o(d[0])===x?1:0];x=o(v),x!==h&&f.push(v)}if(f.length<3||x!==h)continue;let g=0,c=1/0,M=1/0,m=-1/0,F=-1/0;for(let d=0,v=f.length-1;d<f.length;v=d++){let[p,E]=f[d];g+=p*f[v][1]-E*f[v][0],c=Math.min(c,p),m=Math.max(m,p),M=Math.min(M,E),F=Math.max(F,E)}Math.abs(g)>1e-5&&l.push({ring:f,area:Math.abs(g),minX:c,maxX:m,minY:M,maxY:F,depth:0,holes:[]})}let a=(s,[f,h])=>{let x=!1;for(let g=0,c=s.length-1;g<s.length;c=g++){let[M,m]=s[g],[F,d]=s[c];m>h!=d>h&&f<M+(h-m)*(F-M)/(d-m)&&(x=!x)}return x};l.sort((s,f)=>f.area-s.area);for(let s=0;s<l.length;s++){let f=l[s];for(let h=s-1;h>=0;h--){let x=l[h];if(!(x.area<=f.area||x.minX>f.minX||x.maxX<f.maxX||x.minY>f.minY||x.maxY<f.maxY)&&a(x.ring,f.ring[0])){f.depth=x.depth+1,f.depth%2&&x.holes.push(f.ring);break}}}for(let s of l){if(s.depth%2)continue;let f=[],h=[];for(let g of[s.ring,...s.holes]){f.length&&h.push(f.length/2);for(let[c,M]of g)f.push(c,M)}let x=r(f,h,2);for(let g of[0,1]){let c=[];for(let M=0;M<f.length;M+=2)c.push([f[M],f[M+1],n,0,0,g?-1:1,f[M]*.22,f[M+1]*.22,.53,.47,.415,4]);for(let M=0;M<x.length;M+=3)i(c[x[M]],c[x[M+1+g]],c[x[M+2-g]],e+g)}}}function Vt(t,n,e){let i=t.length/12,r=new Int32Array(i),l=new Map,o=s=>{for(;s!==r[s];)r[s]=r[r[s]],s=r[s];return s};for(let s=0;s<i;s++){let f=s*12,h=Math.round(t[f]*256)+","+Math.round(t[f+1]*256)+","+Math.round(t[f+2]*256);r[s]=l.get(h)??s,r[s]===s&&l.set(h,s)}for(let s=0;s<n.length;s+=3){let f=o(n[s]);r[o(n[s+1])]=f,r[o(n[s+2])]=f}let u=new Map;for(let s=0;s<i;s++){let f=o(s);r[s]=f,u.has(f)||u.set(f,[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]);let[h,x]=u.get(f);for(let g=0;g<3;g++){let c=t[s*12+g];h[g]=Math.min(h[g],c),x[g]=Math.max(x[g],c)}}let a=new Uint8Array(i);for(let[s,f]of u)Wt(f,e)&&(a[s]=1);return s=>a[r[s]]}function mt(t,n,e,i,r,l){let[[o,u,a],[s,f,h]]=e,x=(o+s)/2,g=(u+f)/2,c=i.style===3,M=i.style===4,m=bt((x-i.x)*Math.cos(i.yaw)+(g-i.y)*Math.sin(i.yaw),0,120),F=(i.z||1.45)+m*(i.slope||0);if(c&&F>h+.1)return null;let d=bt(c?F:h*.36,Math.max(Math.min(2.25,h*.31),a+.13),h-.1),v=s-o>120||f-u>120?Vt(t,n,i):null,p=M?[.18,.4,.64,.84].map(y=>a+(h-a)*y):[d];for(let y=0;y<p.length;y++)p[y]+=371e-6;let E=p.map(()=>[]),Z=12,H=t.length/Z,W=[],J=[],K=[],S=new Float32Array(H*4),dt=c?i.yaw+1.2:Math.atan2(g-i.y,x-i.x),V=[[0,0,0,-2-r]];for(let y=0;y<p.length;y++){let b=dt+(M?y*2.57:0),A=c?2.55:M?1.55+y*.9:Math.min(5,i.r*.36);V.push([Math.cos(b)*A,Math.sin(b)*A,c?.44:M?.28*(y+1):-d*.77,-2-r])}let At=y=>{let b=0;for(;b<p.length&&y>p[b];)b++;return b},X=new Uint8Array(H);for(let y=0;y<H;y++){if(v&&!v(y))continue;let b=X[y]=At(t[y*Z+2]);S.set(V[b],y*4)}let ct=V.map(()=>new Map);function Q(y,b){let A=ct[b].get(y);if(A!==void 0)return A;let k=H+W.length/Z;for(let R=0;R<Z;R++)W.push(y[R]);return K.push(...V[b]),ct[b].set(y,k),k}let xt=(y,b,A,k)=>J.push(Q(y,k),Q(b,k),Q(A,k)),$=y=>t.subarray(y*Z,y*Z+Z),yt=(y,b)=>{for(let A=2;A<y.length;A++)xt(y[0],y[A-1],y[A],b)},q=0;for(let y=0;y<n.length;y+=3){let b=n[y],A=n[y+1],k=n[y+2],R=X[b],nt=X[A],rt=X[k];if(R===nt&&R===rt){J.push(b,A,k);continue}q++;let B=[$(b),$(A),$(k)],I=Math.min(R,nt,rt);for(;I<Math.max(R,nt,rt);I++){let O=p[I],it=[],ot=[],st=[];for(let P=0;P<B.length;P++){let L=B[P],lt=B[(P+1)%B.length],at=L[2]<O;if((at?it:ot).push(L),at===lt[2]<O)continue;let Ft=(O-L[2])/(lt[2]-L[2]),j=new Float32Array(Z);for(let U=0;U<11;U++)j[U]=L[U]+Ft*(lt[U]-L[U]);j[2]=O,j[11]=L[11],it.push(j),ot.push(j),st.push(j)}st.length===2&&E[I].push(st),yt(it,I),B=ot}yt(B,I)}if(!q)return null;for(let y=0;y<E.length;y++)St(E[y],p[y],y,xt,l);let tt=new Float32Array(t.length+W.length),et=new Float32Array(S.length+K.length);return tt.set(t),tt.set(W,t.length),et.set(S),et.set(K,S.length),{vertices:tt,shift:et,indices:new Uint32Array(J),splitCount:q}}self.onmessage=({data:{src:t,index:n,bounds:e,e:i}})=>{try{let r=mt(t,n,e,i,0,ht);self.postMessage({result:r},r?[r.vertices.buffer,r.shift.buffer,r.indices.buffer]:[])}catch(r){self.postMessage({error:String(r)})}};})();
`),this.damageTexture=o.createTexture(),o.bindTexture(o.TEXTURE_2D,this.damageTexture),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,o.R8,704,640,0,o.RED,o.UNSIGNED_BYTE,null);let l=o.TEXTURE_2D_ARRAY;this.atlas=o.createTexture(),o.bindTexture(l,this.atlas),o.texStorage3D(l,10,o.RGBA8,512,512,20),o.texParameteri(l,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(l,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!0),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),this.images={};for(let[u,h]of Object.entries(i))isNaN(+u)?this.images[u]=Z0(o,h,!u.startsWith("sky"),u==="ao"):o.texSubImage3D(l,0,0,0,+u,512,512,1,o.RGBA,o.UNSIGNED_BYTE,h);o.generateMipmap(l);let c=o.getExtension("EXT_texture_filter_anisotropic");c&&!this.cpu&&o.texParameterf(l,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,o.getParameter(c.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),this.options={uMat:0,uLabels:1,uContact:2,uDepth:3,uSky:4,uMirror:5,uColor:6,uZ:7,uPaint:8,uBefore:9,uAfter:10},this.options.uReal=0,this.options.uDamage=11,this.options.uPull=0,this.options.uWell=[0,0,0],this.frustum=new hs,this.targets=[],this.light=-1,this.shadows=new Map,this.quality(s),o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),this.style(0),this.resize()}quality(t){this.mode=t,this.detail=t==="fine"?2:this.cpu||t==="fast"?0:this.mobile||/Intel.*(?:HD|UHD)/i.test(this.card)?1:2,this.dynamicScale=1;let e=this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);this.shadowSize=Math.min(e,this.mobile?[1024,1792,3072][this.detail]:[1536,2560,4096][this.detail]),this.options.uShadowPixel=1/this.shadowSize,this.resetShadows(),this.invalidate()}invalidate(){this.state=["",""]}resetShadows(){for(let t of this.shadows.values())t.dispose();this.shadows.clear()}resize(){let t=this.gl,e=this.canvas,n=Math.max(3,e.clientWidth),i=Math.max(3,e.clientHeight),s=this.cpu&&this.mode!=="fine"?418e3:[69e4,124e4,238e4][this.detail],o=Math.min(this.detail===2?2:1.5,devicePixelRatio,Math.sqrt(s/(n*i)))*this.dynamicScale,a=Math.max(2,Math.round(n*o)),l=Math.max(2,Math.round(i*o));if(!(this.targets.length&&a===e.width&&l===e.height)){e.width=a,e.height=l,this.aspect=n/i;for(let c of this.targets)c.dispose();this.color=As(t,a,l,!0,!0,!0),this.mirror=As(t,Math.max(1,Math.floor(a*.49)),Math.max(1,Math.floor(l*.49)),!0,!0),this.scenes=[As(t,a,l,!0,!1),As(t,a,l,!0,!1)],this.targets=[this.color,this.mirror,...this.scenes],this.invalidate()}}bind(t,e){let n=this.gl;n.activeTexture(n.TEXTURE0+t),n.bindTexture(n.TEXTURE_2D,e)}style(t){if(this.light===t)return;this.light=t;let[e,n,i,s,o,a,l]=this.lights[t],c=e*qr,u=n*qr,h=t===3?0:t,d=[Math.cos(c)*Math.cos(u),Math.sin(c)*Math.cos(u),Math.sin(u)],f=[297,75,8],p=d.map((x,_)=>x*900+f[_]),g=new Ot().makeOrthographic(-480,480,480,-480,0,1800).multiply(Yl(p,f));this.skyID="sky"+h,Object.assign(this.options,{uSun:d,uLight:t,uSkyShift:this.skies[h][1]-e/360,uHaze:i,uSunColor:s,uAmbient:o,uNight:a,uFar:l,uShadowVP:g,uAccent:J0[t]}),this.resetShadows(),this.invalidate()}shadow(t){let e=this.gl;if(!this.shadows.has(t)){let n=As(e,this.shadowSize,this.shadowSize,!1,!0,!1,!0),i=this.options;n.use(),e.clear(e.DEPTH_BUFFER_BIT),e.colorMask(!1,!1,!1,!1);let s=this.frustum.setFromProjectionMatrix(i.uShadowVP).planes;this.depth({...i,uVP:i.uShadowVP,uSeason:t?3:0,uTime:0});for(let o of this.list)o.draw(s,[297,75,8],t,this.detail,2);e.colorMask(!0,!0,!0,!0),this.shadows.set(t,n)}return this.shadows.get(t).depth}fullscreen(){let t=this.gl;t.bindVertexArray(this.triangle),t.drawArrays(t.TRIANGLES,0,3)}sceneCamera(t,e,n,i,s,o,a){let l=this.gl,c=a===1,u={...this.options,uPass:a,uSeason:i,uTime:s,uEye:t,uVP:e,uInvVP:e.clone().invert(),uMirrorVP:n,uReflections:o},h=this.frustum.setFromProjectionMatrix(e).planes;(c?this.mirror:this.color).use(),l.clear(l.COLOR_BUFFER_BIT|l.DEPTH_BUFFER_BIT),this.sky(u),this.fullscreen(),this.bind(5,c?this.images.sky0:this.mirror.rgb),this.main(u);for(let d of this.list)d.kind==="litter"&&i===1||d.draw(h,t,i===3,this.detail,a);!c&&t[2]<(i===3?75:24)&&(l.bindVertexArray(null),l.depthMask(!1),l.enable(l.BLEND),this.air({...u,uScreenScale:720/this.color.h}),l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,Math.round([4700,1700,1850,14500][i]*(this.detail===0?.53:1))),l.disable(l.BLEND),l.depthMask(!0))}layer(t,e,n,i){let s=this.gl,o=this.options,a=t.eye,l=Math.max(.105,Math.min(10,(a[2]-11)*.085));if(this.bind(11,this.damageTexture),this.damage&&this.damage.version!==this.stamp){this.stamp=this.damage.version,this.shadowDirty=!0;for(let T of this.list)T.count>1&&(T.damage=this.damage);let[b,R,E,M]=this.damage.gpuRect||[0,0,704,640];s.pixelStorei(s.UNPACK_ROW_LENGTH,704),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texSubImage2D(s.TEXTURE_2D,0,b,R,E-b,M-R,s.RED,s.UNSIGNED_BYTE,this.damage.cells,R*704+b),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_ALIGNMENT,4),this.damage.gpuRect=null,this.dirtyAt=n}let c=this.fractures.jobs;this.damage&&this.fractures.update(this.damage,n),this.fractures.jobs!==c&&(this.shadowDirty=!0,this.dirtyAt=n),this.shadowDirty&&!this.fractures.busy&&!this.fractures.ready&&!this.fractures.pending.size&&(n-this.dirtyAt>.42||n-this.dirtyAt<0)&&(this.shadowDirty=!1,this.resetShadows());let u=Math.tan(qr*t.fov*.5),h=l*u,d=h*this.aspect,f=new Ot().makePerspective(-d,d,h,-h,l,2300).multiply(Yl(a,t.at)),p=f.clone().multiply(new Ot().set(1,0,0,0,0,1,0,0,0,0,-1,-.56,0,0,0,1));if(s.enable(s.DEPTH_TEST),s.depthMask(!0),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,this.atlas),t.indoor)this.color.use(),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);else{this.bind(3,this.shadow(e===3)),this.bind(1,this.images.labels),this.bind(2,this.images.ao),this.bind(4,this.images[this.skyID]),this.bind(8,this.images.paint);let b=this.detail!==0&&K0(this.frustum.setFromProjectionMatrix(f).planes);b&&this.sceneCamera([a[0],a[1],-a[2]-.56],p,p,e,n,!0,1),this.sceneCamera(a,f,p,e,n,b,0)}this.vp=f,this.drawActors?.(f,a,o),s.disable(s.DEPTH_TEST),this.scenes[i].use(),this.bind(6,this.color.rgb),s.generateMipmap(s.TEXTURE_2D),this.bind(7,this.color.depth);let g=f.elements,[x,_,v]=o.uSun,m=g[3]*x+g[7]*_+g[11]*v,y=[(g[0]*x+g[4]*_+g[8]*v)*.5/Math.max(m,1e-4)+.5,(g[1]*x+g[5]*_+g[9]*v)*.5/Math.max(m,1e-4)+.5,m];this.post({...o,uNear:l,uPix:[1/this.canvas.width,1/this.canvas.height],uLens:y,uTanFov:u,uTone:1,uFrame:n*24}),this.fullscreen()}render(t,e,n,i,s,o=!1){let a=this.gl,l=e!==n,c=[...t.eye,...t.at,t.fov,this.light,this.options.uReal].join(","),u=(h,d)=>{let f=c+"_"+h;(!o||this.state[d]!==f)&&(this.layer(t,h,s,d),this.state[d]=f)};u(e,0),l&&u(n,1),a.disable(a.DEPTH_TEST),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,this.canvas.width,this.canvas.height),this.bind(9,this.scenes[0].rgb),this.bind(10,this.scenes[l?1:0].rgb),this.wipe({...this.options,uProgress:l?i:0,uAspect:this.aspect,uEdgeTint:$0[n]}),this.fullscreen()}};function Zl(r,t){let e=new Uint8Array;function n(i,s,o){let a=s*o;e.length<a&&(e=new Uint8Array(a));let l=t.subarray(i,i+a);if(l.length!==a)throw Error("场景数据不完整");for(let u=0;u<o;u++)for(let h=0,d=u;h<s;h++,d+=o)e[d]=l[s*u+h];let c=new DataView(e.buffer);if(o===28)for(let u=0;u<a;u+=28)for(let h=0;h<20;h+=4)c.setFloat32(u+h,c.getInt32(u+h,!0)/(h<12?4096:65536),!0);else{let u=0;for(let h=0;h<a;h+=2)u=u+c.getUint16(h,!0)&65535,c.setUint16(h,u,!0)}l.set(e.subarray(0,a))}for(let i of r.meshes){n(i.offset,i.verts,28),n(i.offset+i.verts*28,i.tris*3,2);for(let[s,o]of i.lod)n(s,o,2)}}var Se=Uint8Array,Oi=Uint16Array,j0=Int32Array,Kl=new Se([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jl=new Se([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Q0=new Se([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),$l=function(r,t){for(var e=new Oi(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new j0(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},jl=$l(Kl,2),Ql=jl.b,tm=jl.r;Ql[28]=258,tm[258]=28;var th=$l(Jl,0),em=th.b,gM=th.r,tc=new Oi(32768);for(at=0;at<32768;++at)pn=(at&43690)>>1|(at&21845)<<1,pn=(pn&52428)>>2|(pn&13107)<<2,pn=(pn&61680)>>4|(pn&3855)<<4,tc[at]=((pn&65280)>>8|(pn&255)<<8)>>1;var pn,at,Rs=(function(r,t,e){for(var n=r.length,i=0,s=new Oi(t);i<n;++i)r[i]&&++s[r[i]-1];var o=new Oi(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(e){a=new Oi(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],u=t-r[i],h=o[r[i]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)a[tc[h]>>l]=c}else for(a=new Oi(n),i=0;i<n;++i)r[i]&&(a[i]=tc[o[r[i]-1]++]>>15-r[i]);return a}),Cs=new Se(288);for(at=0;at<144;++at)Cs[at]=8;var at;for(at=144;at<256;++at)Cs[at]=9;var at;for(at=256;at<280;++at)Cs[at]=7;var at;for(at=280;at<288;++at)Cs[at]=8;var at,eh=new Se(32);for(at=0;at<32;++at)eh[at]=5;var at;var nm=Rs(Cs,9,1);var im=Rs(eh,5,1),ja=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Ve=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Qa=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},sm=function(r){return(r+7)/8|0},rm=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new Se(r.subarray(t,e))};var om=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],He=function(r,t,e){var n=new Error(t||om[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,He),!e)throw n;return n},am=function(r,t,e,n){var i=r.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new Se(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Se(i*3));var c=function(Qt){var vt=e.length;if(Qt>vt){var gt=new Se(Math.max(vt*2,Qt));gt.set(e),e=gt}},u=t.f||0,h=t.p||0,d=t.b||0,f=t.l,p=t.d,g=t.m,x=t.n,_=i*8;do{if(!f){u=Ve(r,h,1);var v=Ve(r,h+1,3);if(h+=3,v)if(v==1)f=nm,p=im,g=9,x=5;else if(v==2){var R=Ve(r,h,31)+257,E=Ve(r,h+10,15)+4,M=R+Ve(r,h+5,31)+1;h+=14;for(var T=new Se(M),S=new Se(19),w=0;w<E;++w)S[Q0[w]]=Ve(r,h+w*3,7);h+=E*3;for(var P=ja(S),D=(1<<P)-1,A=Rs(S,P,1),w=0;w<M;){var I=A[Ve(r,h,D)];h+=I&15;var m=I>>4;if(m<16)T[w++]=m;else{var L=0,F=0;for(m==16?(F=3+Ve(r,h,3),h+=2,L=T[w-1]):m==17?(F=3+Ve(r,h,7),h+=3):m==18&&(F=11+Ve(r,h,127),h+=7);F--;)T[w++]=L}}var H=T.subarray(0,R),G=T.subarray(R);g=ja(H),x=ja(G),f=Rs(H,g,1),p=Rs(G,x,1)}else He(1);else{var m=sm(h)+4,y=r[m-4]|r[m-3]<<8,b=m+y;if(b>i){l&&He(0);break}a&&c(d+y),e.set(r.subarray(m,b),d),t.b=d+=y,t.p=h=b*8,t.f=u;continue}if(h>_){l&&He(0);break}}a&&c(d+131072);for(var J=(1<<g)-1,j=(1<<x)-1,ht=h;;ht=h){var L=f[Qa(r,h)&J],it=L>>4;if(h+=L&15,h>_){l&&He(0);break}if(L||He(2),it<256)e[d++]=it;else if(it==256){ht=h,f=null;break}else{var X=it-254;if(it>264){var w=it-257,tt=Kl[w];X=Ve(r,h,(1<<tt)-1)+Ql[w],h+=tt}var rt=p[Qa(r,h)&j],At=rt>>4;rt||He(3),h+=rt&15;var G=em[At];if(At>3){var tt=Jl[At];G+=Qa(r,h)&(1<<tt)-1,h+=tt}if(h>_){l&&He(0);break}a&&c(d+131072);var Jt=d+X;if(d<G){var Rt=s-G,le=Math.min(G,Jt);for(Rt+d<0&&He(3);d<le;++d)e[d]=n[Rt+d]}for(;d<Jt;++d)e[d]=e[d-G]}}t.l=f,t.p=ht,t.b=d,t.f=u,f&&(u=1,t.m=g,t.d=p,t.n=x)}while(!u);return d!=e.length&&o?rm(e,0,d):e.subarray(0,d)};var cm=new Se(0);var lm=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&He(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},hm=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function nh(r,t){var e=lm(r);return e+8>r.length&&He(6,"invalid gzip data"),am(r.subarray(e,-8),{i:2},t&&t.out||new Se(hm(r)),t&&t.dictionary)}var um=typeof TextDecoder<"u"&&new TextDecoder,fm=0;try{um.decode(cm,{stream:!0}),fm=1}catch{}function ih(r){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(r);let t=atob(r),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}async function sh(r){if(typeof DecompressionStream<"u"){let t=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}return nh(r)}function dm(r){return new Promise((t,e)=>{let n=document.createElement("script");n.src=r,n.onload=t,n.onerror=()=>e(Error("未找到东校区地图数据")),document.head.appendChild(n)})}async function pm(r,t){let e=[],n=0,i=0,s=0,o=!1;for(;;)try{let a={};n&&!o&&(a.Range="bytes="+n+"-");let l=await fetch(r,{headers:a,cache:"force-cache"});if(o=!!l.headers.get("content-encoding"),l.status===206){let h=/\/(\d+)\s*$/.exec(l.headers.get("content-range")||"");h&&(i=+h[1])}else if(l.ok)n&&(e=[],n=0),i=+l.headers.get("content-length")||0;else throw Error("HTTP "+l.status);if(l.body){let h=l.body.getReader();for(;;){let d,f=new Promise((x,_)=>{d=setTimeout(()=>{try{h.cancel()}catch{}_(Error("下载停滞"))},2e4)}),p;try{p=await Promise.race([h.read(),f])}finally{clearTimeout(d)}if(p.done)break;e.push(p.value),n+=p.value.length;let g=i?Math.min(.999,n/i):0;t(g*.5,"正在下载校园数据　"+(i?Math.floor(Math.min(.99,n/i)*100)+"% · ":"")+(n/1048576).toFixed(1)+(i?" / "+(i/1048576).toFixed(1)+" MB":" MB"))}}else{let h=new Uint8Array(await l.arrayBuffer());e=[h],n=h.length}let c=new Uint8Array(n),u=0;for(let h of e)c.set(h,u),u+=h.length;return c}catch(a){if(s++,o&&(e=[],n=0),s>=4)throw Error("校园数据下载失败："+(a&&a.message||a)+"，请检查网络后刷新重试");await new Promise(l=>setTimeout(l,600*s))}}async function mm(r){if(window.CAMPUS_BYTES){let t=window.CAMPUS_BYTES;return delete window.CAMPUS_BYTES,{bytes:ih(t),layers:1}}if(location.protocol==="file:"){if(await dm("assets/east.js"),!window.CAMPUS_BYTES)throw Error("未找到东校区地图数据");let t=window.CAMPUS_BYTES;return delete window.CAMPUS_BYTES,{bytes:ih(t),layers:1}}return{bytes:await pm("assets/east.bin",r),layers:2}}async function rh(r=()=>{}){let t=await mm(r);r(.5,"正在解压校园数据");let e=await sh(t.bytes);t.layers===2&&(e=await sh(e)),r(.62,"正在展开三维场景");let n=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=4+n,s=JSON.parse(new TextDecoder().decode(e.subarray(4,i))),o=e.subarray(i);s.compact===3&&Zl(s,o),r(.68,"正在载入校园贴图");let a={},l=0,c=Object.entries(s.files);return await Promise.all(c.map(async([u,[h,d,f]])=>{let p=URL.createObjectURL(new Blob([o.subarray(h,h+d)],{type:f})),g=new Image;try{g.src=p,await g.decode(),a[u]=g,l++,r(.68+.32*l/c.length,"正在载入校园贴图　"+l+" / "+c.length)}finally{URL.revokeObjectURL(p)}})),r(1,"正在进入校园"),{meta:s,payload:o,images:a}}function oh(r,t){if(r>550&&t<-52){let a=6.67*Math.PI/180,l=Math.cos(a),c=Math.sin(a),u=(r-514.5)*l+(t+108.7)*c,h=-(r-514.5)*c+(t+108.7)*l;if(u>47.26&&u<=61.64&&h>=-8&&h<=40)return Math.min(7.64,(u-47.26)*.42/.68)}if(r>=285.4&&r<=292.6&&t>=154.45&&t<157.72)return Math.min(.47,(157.72-t)*.39);let e=Math.hypot(r-198.85,t);if(r<198.85&&r>187.2&&e<11.45)return .12+Math.min(1.5,Math.max(0,(11.45-e)*.32));if(r>183.3&&r<194.8){if(t>34.9&&t<41.99)return Math.min(1.16,(t-34.9)*.3);if(t<-36.1&&t>-41.99)return Math.min(.99,(-t-36.1)*.26)}let n=r-476.8,i=t-115.85,s=n*.99912286-i*.04187565,o=i*.99912286+n*.04187565;return Math.abs(s-8)<5.19&&o>=-30.88&&o<=-25.02?Math.min(2.1,(o+30.88)*.367):r>307.1&&r<322&&Math.abs(t+8.15)<8.6?.148:0}var yt=(r,t,e)=>Math.min(e,Math.max(t,r));var ti=Math.PI,gm=ti*2,Cn=1664105,Xt=16773582,St=1585471,Is=15973212,Pe=11825734,Jr=14313532,In=16184041,Pn=8558489,ec=8832204,xm=4233578,ah=(r,t)=>({attributes:{position:{array:Float32Array.from(r),count:r.length/3},normal:{array:Float32Array.from(t),count:t.length/3}}});function ch(r){let t=[],e=[];function n(o,a,l,c,u,h){t.push(...o,...a,...l);for(let d=0;d<3;d++)e.push(c,u,h)}let i=gm/r,s=r===4?Math.SQRT1_2:.5;for(let o=0;o<r;o++){let a=o*i+(r===4?ti/4:0),l=Math.cos(a+i/2),c=Math.sin(a+i/2),u=(g,x)=>[s*Math.cos(g),s*Math.sin(g),x],h=u(a,-.5),d=u(a+i,-.5),f=u(a+i,.5),p=u(a,.5);n(h,d,f,l,c,0),n(h,f,p,l,c,0),n([0,0,.5],p,f,0,0,1),n([0,0,-.5],d,h,0,0,-1)}return ah(t,e)}var ym=ch(4),vm=ch(14);function _m(r,t,e,n,i,s,o=0,a=0){let l=Math.cos(o),c=Math.sin(o),u=Math.cos(a),h=Math.sin(a);return{elements:[l*u*n,c*u*n,-h*n,0,-c*i,l*i,0,0,l*h*s,c*h*s,u*s,0,r,t,e,1]}}var nc=new Map;function Mm(r){if(nc.has(r))return nc.get(r);if(typeof document>"u")return;let t=document.createElement("canvas"),e=41;t.width=r.length*40+8,t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});n.font='bold 35px "Microsoft YaHei UI","PingFang SC",sans-serif',n.textBaseline="middle",n.fillText(r,2,e*.54);let i=Math.min(t.width,Math.ceil(n.measureText(r).width)+4),s=n.getImageData(0,0,i,e).data,o=[],a=[];for(let c=0;c<e;c++)for(let u=0;u<i;){if(s[(c*i+u)*4+3]<96){u++;continue}let h=u;for(;u<i&&s[(c*i+u)*4+3]>=96;)u++;let d=h/i-.5,f=u/i-.5,p=.5-c/e,g=p-1.04/e;o.push(d,0,g,f,0,g,f,0,p,d,0,g,f,0,p,d,0,p);for(let x=0;x<6;x++)a.push(0,-1,0)}if(!o.length)return;let l=ah(o,a);return nc.set(r,l),l}var ic=[{name:"牛肉米粉",stall:"楚味粉馆",cost:12,color:11817780,food:14255160},{name:"热干面",stall:"武汉热干面",cost:6,color:2319463,food:15185237},{name:"番茄鸡蛋饭",stall:"现炒盖饭",cost:10,color:12544313,food:15298115},{name:"桂花豆花",stall:"甜品小铺",cost:5,color:4351364,food:16771254}],sc={dining:[26,20,5.05],dorm:[8.6,9.8,3.65],classroom:[14,14.6,4.35]};function lh(r,t,e){let[n,i,s]=sc[r],o=n/2,a=[],l=[],c=[],u=[],h=[],d=(M,T,S,w,P,D,A,I,L=0,F=1,H=0)=>{let G=_m(t+T,e+S,w,P,D,A,L,H);return a.push([M,G,I,1,!1,F]),G.elements},f=(M,T,S,w,P,D,A,I=0,L=1,F=0)=>d(ym,M,T,S,w,P,D,A,I,L,F),p=(M,T,S,w,P,D,A,I=0,L=1,F=0)=>d(vm,M,T,S,w,P,D,A,I,L,F),g=(M,T,S,w,P,D,A=In,I=0)=>{let L=Mm(M);L&&d(L,T,S,w,P,1,D,A,I,0)},x=(M,T,S,w)=>l.push([M-S*.5-.29,T-w*.5-.29,M+S*.5+.29,T+w*.5+.29]),_=(M,T,S,w)=>f(M+.045,T+.02,.086,S,w,.008,10063742,0,0),v=(M,T,S,w,P="idle")=>{c.push({type:"npc",variant:S,x:t+M,y:e+T,z:0,base:0,yaw:w,speed:0,phase:0,hp:68,activity:P}),x(M,T,.42,.42)},m=(M,T)=>{x(M,T,.54,.54),_(M,T,.83,.8),p(M,T,.33,.5,.5,.5,14533275),p(M,T,.55,.58,.58,.13,Xt),p(M,T,.619,.49,.49,.018,5718585);for(let S=0;S<8;S++){let w=S*2.4;p(M+.17*Math.cos(w),T+.17*Math.sin(w),.89+S%3*.13,.19,.09,.78,[3631190,xm,7712850][S%3],w,1,.24+.13*(S%4))}},y=(M,T)=>{p(M,T,s-.32,.064,.064,.61,Pn),p(M,T,s-.66,.24,.24,.17,St);for(let S=0;S<2;S++){let w=s-.66,P=f(M,T,w,2.18,.18,.026,7821125);h.push(D=>{let A=D*3.3+ti*S/2;P[0]=Math.cos(A)*2.18,P[1]=Math.sin(A)*2.18,P[4]=-Math.sin(A)*.18,P[5]=Math.cos(A)*.18})}},b=r==="dorm"?15128260:14933969;f(0,i/2,.02,n+.3,i+.3,.12,r==="dorm"?13344114:12894381,0,0);let R=r==="dorm"?.46:1.33;for(let M=-o+R;M<o;M+=R)f(M,i/2,.081,.012,i,.002,9801342);for(let M=r==="dorm"?2:R;M<i;M+=r==="dorm"?2:R)f(0,M,.081,n,.012,.002,9801342);f(0,i/2,s+.08,n+.4,i+.4,.16,14932674,0,0);for(let M of[-1,1]){let T=M>0?i:0;f(0,T+M*.09,s/2,n,.18,s,b),f(0,T-M*.022,.65,n,.042,1.21,5865592),f(0,T-M*.047,1.29,n,.048,.08,Pe),f(0,T-M*.051,.18,n,.042,.18,St),f(M*(o+.09),i/2,s/2,.18,i+.36,s,b),f(M*(o-.02),i/2,.61,.04,i,1.14,5800575),f(M*(o-.05),i/2,.17,.04,i,.16,St);let S=Math.floor(i/3.2),w=i/S;for(let P=0;P<S;P++){let D=(P+.5)*w,A=(o-.06)*M,I=s*.5;f(A,D,1.2+I/2,.08,w-.44,I+.16,St),f(A-.05*M,D,1.2+I/2,.053,w-.61,I,9947616,0,0),f(A-.09*M,D,1.52,.028,w-.61,.64,6853e3,0,0);for(let L=0;L<4;L++){let F=.5+.38*(1+Math.sin(L*5+P));f(A-.11*M,D+(L-1.5)*(w-.6)/4,1.2+F/2,.024,(w-.65)/5,F,8430997,0,0)}f(A-.13*M,D,1.2+I/2,.055,.084,I,St),f(A-.13*M,D,1.2+I*.74,.061,w-.5,.068,St),f(A-.145*M,D,1.19,.33,w-.31,.12,Xt),f(A-.12*M,D,1.2+I,.18,w-.34,.185,5006434)}}let E=r==="dining"?4:r==="dorm"?1:2;for(let M=2;M<i;M+=3.85){f(0,M,s-.06,n,.16,.16,12957848);for(let T=0;T<E;T++){let S=n*((T+.5)/E-.5);f(S,M,s-.17,2.2,.44,.14,6845299),f(S,M,s-.253,2,.39,.046,16774596,0,0)}}f(0,.086,1.45,2.93,.16,2.84,St);for(let M of[-1,1])f(M*.69,.19,1.42,1.29,.08,2.57,3764853),f(M*.69,.239,1.69,1.05,.024,1.72,ec),f(M*.17,.29,1.19,.045,.1,.44,Xt);if(f(0,.16,3.11,1.86,.18,.43,1275237,0,0),g("出口  EXIT",0,.265,3.11,1.36,.32,In,ti),f(0,.82,.092,2.91,1.14,.018,Cn),u.push({x:0,y:.5,r:1.85,what:"exit"}),r==="dining"){x(0,18.25,25.8,3.8),f(0,18.25,3.91,n,3.5,1.56,3948864);for(let M=0;M<4;M++){let T=ic[M],S=(M-1.5)*6.03;u.push({x:S,y:16.4,r:3.24,what:"meal",i:M}),f(S,16.46,3.68,5.96,.42,1.2,T.color),f(S,16.23,3.12,5.9,.11,.06,Is,0,0),f(S-2.25,16.233,3.68,.86,.051,.81,Xt,0,0),g("0"+(M+1),S-2.25,16.194,3.68,.69,.54,T.color),g(T.stall,S+.42,16.23,3.81,2.86,.61,Xt),g(T.name+"   ¥"+T.cost,S+.42,16.23,3.36,2.05,.29,Xt),f(S,16.76,.59,5.95,.94,1.04,T.color),f(S,16.24,.59,5.79,.045,.81,Pe);for(let w=0;w<21;w++)f(S+(w-10)*.263,16.21,.6,.036,.037,.78,8408370);f(S,16.68,1.125,5.94,1.25,.13,Pn),f(S,16.03,1.13,5.96,.075,.093,Xt),f(S,19.42,1.16,5.84,1.1,2.16,Pn);for(let w=0;w<4;w++)f(S+(w-1.5)*1.31,18.827,1.1,1.22,.11,1.78,12239804),f(S+(w-1.5)*1.31+.4,18.754,1.14,.055,.11,.42,St);for(let w=0;w<4;w++){let P=S-.96+w*.73;f(P,16.57,1.255,.676,.721,.138,5661030),f(P,16.57,1.335,.607,.65,.068,[T.food,7644228,13527348,16043114][w]),p(P+.14,16.43,1.43,.041,.041,.39,Xt,.23,1,.87)}for(let w=0;w<7;w++)p(S+2.1,16.55,1.231+w*.042,.526,.526,.038,w%2?In:14338990);p(S-1.937,16.68,1.5,.7,.7,.61,10858414),p(S-1.937,16.68,1.825,.79,.79,.06,St);for(let w=0;w<3;w++){let P=p(S-1.94,16.68,2,.018,.032,.21,Xt);h.push(D=>{let A=(D*.79+w/3)%1;P[12]=t+S-1.94+.14*Math.sin(A*4.5+2*M),P[14]=1.9+.62*A,P[0]=P[5]=.055*(1-A)})}v(S+.08,17.57,M+5,-ti/2);for(let w of[-1,1])f(S+2.93*w,16.67,2.11,.115,.204,1.96,13355710),f(S+1.59*w,16.66,2.791,2.29,.33,.155,16770734,0,0)}for(let M of[-1,1]){for(let T of[4.1,8.8])for(let S of[3.76,7.69,11.62]){let w=M*T;x(w,S,2.92,2.44),_(w,S,3.08,2.58),f(w,S,.875,2.94,1.11,.115,Pe),f(w,S,.943,2.91,1.075,.027,14989430);for(let P of[-1,1]){f(w+P*.96,S,.475,.16,.8,.745,St),f(w+P*.96,S,.136,.51,1.93,.089,Pn),f(w,S+P*.986,.545,2.78,.446,.12,T>5?Cn:Jr);for(let D of[-1,1])f(w+D*.97,S+P*.986,.35,.135,.119,.45,St)}f(w,S,1.055,.27,.199,.201,15528156),f(w,S,1.19,.122,.026,.154,In),p(w+.235,S,1.061,.126,.126,.21,Jr),f(w-.71,S+.119,.982,.695,.51,.038,5470839),p(w-.742,S+.118,1.066,.357,.357,.166,In),p(w-.742,S+.118,1.15,.307,.307,.016,14984525),f(w-.466,S+.118,1.015,.026,.39,.025,Pe),u.push({x:w,y:S,r:2.14,what:"eat"})}m(M*11.91,1.14),m(M*11.91,14.73),y(M*4.46,5.73),y(M*4.46,12.5);for(let T of[1.5,14.62]){let S=M*(T>10?5.34:6.47);x(S,T,.55,.55),f(S,T,s*.5,.43,.43,s,15062458),f(S,T,.82,.6,.6,1.49,Cn),f(S,T,1.59,.61,.61,.07,Is);for(let w=0;w<4;w++)f(S,T,s-.36-w*.12,.91-w*.12,.91-w*.12,.116,Pe)}}v(-8.3,15.21,4,1.36),v(8.44,14.39,3,1.72,"phone"),v(6.22,6.4,1,-.2),v(7.31,5.85,7,2.34),v(-6.08,10.51,2,-.54,"phone")}else if(r==="classroom"){f(0,14.32,2.258,11.87,.219,2.46,Pe),f(0,14.17,2.24,11.65,.102,2.29,1331015),f(0,14.06,1.139,11.69,.275,.093,Xt),g("东校区   ·   第一课",-3.89,14.103,2.96,3.31,.403),g("九月一日     欢迎返校",-3.9,14.101,2.209,3.14,.286,15655578),g("y = sin x",3.78,14.102,2.94,2.05,.37,Xt);for(let M=0;M<18;M++)f(3.92+.17*(M-9),14.098,2.07+.34*Math.sin(M*.42),.22,.018,.035,15723196,0,0,-Math.atan(.84*Math.cos(M*.42)));f(0,13.91,2.48,4.08,.112,2.59,St),f(0,13.83,2.48,3.98,.055,2.48,14413290,0,0),f(0,13.79,3.249,3.95,.047,.73,Cn,0,0),g("今日课程",0,13.747,3.26,1.873,.42,In),g("课前签到   ·   课堂讨论",0,13.746,2.354,3.15,.31,St);for(let M of[-1,1])for(let T=0;T<5;T++){let S=M*3.115,w=2.325+1.83*T;x(S,w,3.93,1.13),_(S,w,4.01,1.25),f(S,w+.175,.856,3.92,.735,.111,13801562),f(S,w+.455,.604,3.89,.069,.454,11038280);for(let P=-1;P<=1;P++){let D=S+1.24*P;f(D,w-.39,.534,.79,.56,.083,4158585),f(D,w-.636,.79,.81,.096,.49,Cn,-.017),f(D,w-.39,.314,.13,.139,.44,Pn),f(D,w+.176,.931,.511,.368,.029,(T+P)%3?In:Is,.092),f(D+.28,w+.196,.94,.03,.26,.022,St)}for(let P of[-1,1])f(S+P*1.77,w+.185,.494,.107,.626,.77,Pn)}f(0,12.22,.155,12.4,2.99,.15,Pe),x(0,12.25,2.51,1.14),f(0,12.25,.765,2.35,1.016,1.078,9850418),f(0,12.25,1.333,2.52,1.182,.13,Pe),f(.26,12.25,1.69,.942,.086,.58,St),f(-.65,12.25,1.475,.534,.362,.14,Xt),g("讲    台",0,11.73,.896,1.06,.299,Xt),u.push({x:0,y:11.052,r:2.94,what:"study"});for(let M of[-1.12,1.12])for(let T of[2.4,6.1,9.7])u.push({x:M,y:T,r:1.91,what:"study"});y(-2.9,7.22),y(2.9,7.22),m(-6.28,13.51),m(6.28,13.51),v(2.14,12.333,2,-ti/2),v(-5.716,6.6,1,2.1,"phone"),v(5.816,3.3,5,ti-.2)}else{for(let M of[-1,1]){for(let T of[2.675,6.458]){let S=M*3.22,w=S-M*.866,P=M<0?T<4?Cn:12673344:T<4?5077150:11639926;x(S,T,1.927,2.778),_(S,T,2.053,2.82);for(let D of[-1,1])for(let A of[-1,1])f(S+.738*D,T+A*1.253,1.519,.091,.088,2.86,St);f(S,T,2.125,1.57,2.59,.149,St),f(S,T,2.27,1.493,2.507,.189,Xt),f(S,T-.352,2.399,1.5,1.785,.179,P),f(S,T-.138,2.493,1.523,.097,.028,Xt),f(S,T+.959,2.437,1.026,.44,.139,In),f(w,T+.411,2.742,.057,1.701,.056,Pn);for(let D=0;D<5;D++)f(w,T-.399+.392*D,2.46,.04,.05,.561,Pn);for(let D of[-1,1])f(w,T-.833+.25*D,1.289,.074,.074,2.439,St);for(let D=0;D<7;D++)f(w,T-.833,.36+D*.286,.123,.556,.054,Pe);f(S+M*.232,T+.21,.945,1.04,1.991,.106,Pe),f(S+M*.554,T+.27,1.712,.462,1.998,.056,Pe);for(let D=0;D<10;D++){let A=.18+D%3*.052;f(S+M*.46,T-.26+D*.123,1.743+A*.5,.27,.09,A,[Is,St,Jr,Cn,Xt][D%5])}f(S+M*.217,T+.164,1.312,.081,.924,.57,St),f(S+M*.165,T+.164,1.312,.032,.861,.5,ec,0,0),f(S-M*.094,T+.164,1.017,.36,.761,.049,3951189),f(S-M*.811,T+.346,.58,.64,.623,.124,P),f(S-M*.811,T+.346,.348,.126,.116,.467,St),u.push({x:S-M*1.432,y:T+.235,r:1.96,what:"bed"})}m(M*3.258,8.896)}f(0,9.57,1.714,4.583,.181,3.122,St);for(let M of[-1,1]){f(M*1.11,9.426,1.787,2.105,.071,2.77,ec,0,0),f(M*1.98,9.24,1.777,.758,.269,2.926,5668475);for(let T=-2;T<=2;T++)f(M*1.98+T*.132,9.09,1.777,.067,.117,2.908,3627868)}f(0,8.609,.54,2.132,.867,.938,Pe),f(0,8.609,1.033,2.193,.924,.089,Xt),x(0,8.609,2.2,.924);for(let M=0;M<4;M++)p(-.57+M*.382,8.589,1.194,.238,.238,.239,[Is,Cn,Jr,St][M]),p(-.57+M*.382,8.589,1.317,.179,.179,.02,Xt);u.push({x:0,y:7.884,r:1.642,what:"water"}),y(0,5.63)}return{parts:a,blocks:l,actors:c,spots:u,animated:h}}var bm=Date.UTC(2025,8,1),Sm=["周日","周一","周二","周三","周四","周五","周六"],wm=[{start:480,end:570},{start:600,end:690},{start:840,end:930},{start:960,end:1050},{start:1140,end:1230},{start:1260,end:1350}],Tm={lide:"A",lixin:"B",lexue:"C",deyi:"D",renhe:"E",court:"G",track:"T",hall:"H"},Em={lide:["高等数学","线性代数","概率论与数理统计","大学物理","大学化学","数学分析","运筹学","统计学"],lixin:["程序设计基础","数据结构","算法设计与分析","计算机组成原理","操作系统","计算机网络","数据库系统","软件工程","人工智能导论","数字逻辑","编译原理","信号与系统","自动控制原理","工程制图","电路原理","材料科学基础","流体力学"],lexue:["大学英语","英语视听说","翻译实践","学术写作","经济学原理","管理学","会计学基础","金融学导论","新闻传播学","中国近现代史纲要","思想道德与法治","法学导论","社会学概论","哲学导论","逻辑学","创新创业基础","职业生涯规划","交际礼仪"],deyi:["音乐鉴赏","美术鉴赏","设计思维","艺术概论","戏剧鉴赏","舞蹈鉴赏"],renhe:["心理学导论","医学导论","生物化学","环境科学导论","营养学基础","公共卫生导论","人体解剖生理学"]},Am={court:["篮球","排球","网球","羽毛球","乒乓球"],track:["田径","足球","体能训练","定向越野","飞盘"],hall:["健美操","瑜伽","武术","体育舞蹈","跆拳道","击剑","形体训练"]},dh=[];for(let[r,t]of Object.entries(Em))for(let e of t)dh.push({title:e,place:r});var ph=[];for(let[r,t]of Object.entries(Am))for(let e of t)ph.push({title:e,place:r});function Rm(r,t){let e=r>>>0^2654435769;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^t>>>0,3266489909),e^=e>>>16,e>>>0}function Cm(r){return function(){r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ps(r,t){let e=r.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function Im(r){let t=(Math.floor(r)%1440+1440)%1440;return t<360?"深夜":t<480?"清晨":t<720?"上午":t<840?"中午":t<1080?"下午":t<1200?"傍晚":"晚上"}function hh(r,t){let e=Cm(Rm(r,t)),n=2+Math.floor(e()*4),i=e()<.5,s;i?s=[0,...Ps([1,2,3,4,5],e).slice(0,n-1)]:s=Ps([1,2,3,4,5],e).slice(0,n),s.sort((u,h)=>u-h);let o=0;e()<.6&&(o=1,n>=4&&e()<.18&&(o=2));let a=Ps(ph,e).slice(0,o),l=Ps(dh,e).slice(0,n-o),c=Ps([...a,...l],e);return s.map((u,h)=>{let d=c[h],f=wm[u],p=Tm[d.place],g=1+Math.floor(e()*5),x=1+Math.floor(e()*30);return{start:f.start,end:f.end,title:d.title,place:d.place,room:`${p} ${g}${String(x).padStart(2,"0")}`,done:!1}})}var $r=class{constructor(t=Math.floor(Math.random()*2147483647)+1){let e=Number(t);this.seed=Number.isFinite(e)?Math.abs(Math.floor(e))>>>0||1:Math.floor(Math.random()*2147483647)+1>>>0,this.day=0,this.minute=430,this.lessons=hh(this.seed,0)}advance(t){let e=Number(t);if(!Number.isFinite(e)||e<0)throw new RangeError("advance(minutes) requires a non-negative finite number");let n=this.minute+e,i=Math.floor(n/1440);return this.minute=n-i*1440,this.minute>=1440?(this.minute-=1440,this.day+=i+1):this.day+=i,i>0&&(this.lessons=hh(this.seed,this.day)),i}date(){let t=new Date(bm+this.day*864e5),e=Math.floor(this.minute);return{year:"20XX",month:t.getUTCMonth()+1,day:t.getUTCDate(),weekday:Sm[t.getUTCDay()],time:Le(e),period:Im(e)}}};function Le(r){let t=Math.floor(Number(r));Number.isFinite(t)||(t=0),t=(t%1440+1440)%1440;let e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}var uh={清晨:"清晨好，",上午:"上午好，",中午:"中午好，",下午:"下午好，",傍晚:"傍晚好，",晚上:"晚上好，",深夜:"夜深了，"},fh={lide:["立德楼的电梯在上课前最爱装忙，楼梯间反而一路绿灯。","找立德楼别数门，数那排赶课的人流，准到。","立德楼的教室门牌偶尔玩捉迷藏，抬头看楼层牌比低头刷手机快。"],lixin:["立新楼的实验室灯一亮，走廊里就飘着一股“代码要跑通了”的味道。","立新楼拐角多，迷路时跟着抱电脑的人走，八成能到机房。","立新楼的插座比座位抢手，想续命得先下手为强。"],lexue:["乐学楼的靠窗座最抢手，想安静自习得比闹钟早起一步。","乐学楼里翻书声一密，连走廊都自动调成静音模式。","在乐学楼找空教室，别只看门，门缝里没光的那间多半没人。"],deyi:["德艺楼的琴声和颜料味轮流值班，路过记得把脚步放轻。","德艺楼的排练室常有人对着镜子较劲，别慌，那是在抠动作。","德艺楼的作品墙隔周就换新，想找灵感先来转一圈。"],renhe:["仁和楼的走廊最懂人情世故，拐个弯就能撞见小组讨论。","仁和楼的沙发看着软，坐下之前先想好还赶不赶下一节课。","仁和楼的告示栏比朋友圈更新还勤，路过扫一眼不亏。"],court:["球场的网子不认人，球技不够就先用喊声把气势拉满。","球场边总有人假装系鞋带，其实是在等下一局上场。","球场风大，发球前先把刘海和发型一起稳住。"],track:["田径场的跑道最诚实，跑两圈就让你知道昨晚熬夜的代价。","田径场傍晚最热闹，慢跑的人能把一天的烦恼甩在身后。","田径场别逆行，否则你会成为别人眼里的移动障碍物。"],hall:["礼堂的大灯一开，台下再困的人也得把腰板挺直。","礼堂的座位越靠后越像VIP，可惜离舞台的精彩也最远。","礼堂有活动时，后排先满，想看清台就得早点去占座。"],gate:["校门的闸机只认卡不认脸，忘带卡时只能跟保安大叔卖个笑。","校门口的外卖架是大型认领现场，下手慢了就只能闻味儿。","校门晚上查得勤，晚归记得把校园卡放在顺手的地方。"],dining:["食堂的窗口全凭眼力，哪队排得长不一定最好吃，但一定最热闹。","食堂阿姨的手偶尔抖一抖，多喊一声“谢谢”有时候能补回来。","食堂饭点像打仗，错峰吃饭的人才是隐藏高手。"],shops:["商店的冰柜最懂夏天，也最懂月底钱包的沉默。","商店里泡面和文具挨着放，赶作业的人看了会心一笑。","商店的关东煮一开锅，整条走廊都闻得到香味。"],clinic:["校医院的门进去前先深呼吸，其实医生比你想的温柔。","校医院的队不长，但别等烧糊涂了才想起来量体温。","校医院只治小毛病，真不舒服别硬扛，早点来排队。"],dorm:["宿舍的门一关是江湖，一开是食堂，钥匙和卡都别落屋里。","宿舍楼下的快递堆成小山，取件前先默念取件码三遍。","宿舍熄灯后最热闹，聊天声能穿过整条走廊。"],pavilion:["亭子是校园里的“暂停键”，坐一会儿，风会替你翻两页书。","亭子见证过太多晨读和夜聊，位置不抢，故事管够。","亭子里躲雨最划算，就是容易和陌生人一起沉默到雨停。"],station:["驿站到了。取件码还在吗？我把我的抄在了快递盒上。","纸箱留给美术社吧，他们这周要搭一个会动的城堡。","刚下课的队伍已经排到门外了，先去食堂吃一口吧。"],pond:["池塘的鸭子比学生悠闲，路过时别拿面包乱投喂。","池塘边风一吹，背书声都自带混响。","池塘的锦鲤被喂得太精，没点真零食它们根本不带理的。"]},Pm=["这地方我还没踩过点，跟着人流走准能摸到门。","线索暂时欠费，先抬头看看路牌，比原地转圈强。"];function mh(r,t=0,e){let n=Object.prototype.hasOwnProperty.call(fh,r)?fh[r]:Pm,i=Number(t),s=Number.isFinite(i)?Math.trunc(i):0,o=n[(s%n.length+n.length)%n.length];return(typeof e=="string"&&uh[e]?uh[e]:"")+o}var Lm={hall:[186.4,0,198.96,0],lide:[189,34.6,189,39],lixin:[189,-35.7,189,-40.04],lexue:[70,112.25,70,133.9],deyi:[483.45,84.3,483.75,90.4],renhe:[596,89,596.3,91.5],dining:[199.23,129.55,201.9,129.55],dorm:[287.8,232.6,287,235],station:[166.75,35.2,166.75,38],clinic:[289,158.8,289,154.9],charge:[105.5,85,105.5,87.3],stands:[558,-91,567,-91],track:[514.5,-108.7,559,-91],court:[495,23,526,20],shops:[185,176.8,185,180],food:[330.6,160.1,330.6,155.2]},rc={dining:"dining",dorm:"dorm",lide:"classroom",lixin:"classroom",lexue:"classroom",renhe:"classroom",deyi:"classroom",hall:"classroom"},gh={dining:"东苑餐厅",dorm:"乐学园 9 栋 · 306",classroom:"教室"},Dm=Math.PI,xh=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y),yh=(r,t,e)=>Math.min(e,Math.max(t,r)),jr=class{constructor(t){this.g=t;for(let[e,[n,i,s,o]]of Object.entries(Lm)){let a=t.place[e];!a||!t.nav.canStand([n,i])||Object.assign(a,{x:n,y:i,target:[s,o,1.65],eye:[n,i,1.73+t.damage.floor(n,i)],tag:[n,i]})}this.reset()}reset(){this.active="",this.kind="",this.actors=[],this.scene=null,this.card=50,this.cardDay=0,this.lastMeal=""}nearest(){return this.g.place[this.active]}projectAnchor(){return this.nearest()||this.g.player}enter(t){let e=this.g,n=e.place[t],i=rc[t];if(!i||!n)return!1;this.active&&this.exit(!0),e.traffic?.exit(!0),this.active=t,this.kind=i,this.ox=n.x,this.oy=n.y,this.scene=lh(i,n.x,n.y),this.actors=this.scene.actors,[this.width,this.depth,this.height]=sc[i];let s=i==="dorm"?3.15:i==="classroom"?3.56:4.12;return this.place(n.x,n.y+s,Dm/2),e.notify(i==="dining"?"前往窗口选餐　·　身后绿牌处离开":i==="dorm"?"乐学园 9 栋 306　·　靠近床位休息":"靠近课桌或讲台上课　·　身后绿牌处离开"),!0}place(t,e,n){let i=this.g,s=i.player,o=this.active?0:i.damage.floor(t,e);Object.assign(s,{x:t,y:e,yaw:n,z:o,base:o,speed:0,air:!1,vx:0,vy:0,vz:0,lift:0,punch:0,guard:!1}),Bn(s),i.yaw=n,i.pitch=-.13}exit(t=!1){if(!this.active)return!1;let e=this.nearest();return this.active=this.kind="",this.actors=[],this.scene=null,this.place(e.x,e.y,Math.atan2(e.y-e.target[1],e.x-e.target[0])),t||this.g.notify("已离开"+e.short),!0}free(t,e){if(Math.abs(t)>this.width/2-.45||e<.62||e>this.depth-.45)return!1;for(let[n,i,s,o]of this.scene.blocks)if(t>n&&t<s&&e>i&&e<o)return!1;return!0}move(t,e,n){if(!this.active||t!==this.g.player)return 0;let i=Math.max(1,Math.ceil(Math.hypot(e,n)/.13)),s=t.x-this.ox,o=t.y-this.oy;for(let l=0;l<i;l++)this.free(s+e/i,o)&&(s+=e/i),this.free(s,o+n/i)&&(o+=n/i);let a=Math.hypot(s+this.ox-t.x,o+this.oy-t.y);return t.x=this.ox+s,t.y=this.oy+o,t.phase+=a*3.54*(t.reverse?-1:1),a>.002&&(t.speed=1),a}camera(){let t=this.g,e=t.player,n=Math.cos(t.yaw),i=Math.sin(t.yaw),s=yh(t.pitch,-.72,.34),o=1.62+Math.min(.55,e.lift||0),a=this.kind==="dorm"?2.48:3.05,l=.58,c=(h,d)=>Math.abs(h-this.ox)<this.width/2-.37&&d-this.oy>.46&&d-this.oy<this.depth-.45;for(let h=.14;h<a;h+=.09){let d=e.x-n*h+i*l*h/a,f=e.y-i*h-n*l*h/a;if(!c(d,f)){a=Math.max(.08,h-.12),l*=a/3.05;break}}a<1.05&&(l=0);let u=yh(o-a*Math.tan(s),.54,this.height-.34);return{indoor:!0,fadePlayer:a<1.05,eye:[e.x-n*a+i*l,e.y-i*a-n*l,u],at:[e.x+n*10,e.y+i*10,o+10*Math.tan(s)],fov:this.kind==="dorm"?68:65}}draw(t){if(!this.active)return;let{animated:e,parts:n}=this.scene;for(let i of e)i(this.g.time);for(let i of n)t.add(...i)}lesson(t,e){let n=this.g,i=t?.id===e&&t.lesson||null,s=i?i.title:n.place[e].short+" · 自习室",o=i?i.room+"　"+Le(i.start)+" – "+Le(i.end)+`
`+(n.clock.minute>=i.end?"课程已经结束，可留下补课。":n.clock.minute<i.start?"提前到了。可以等到上课，完成签到和学习。":"课程正在进行，准备好上课了吗？"):"找个空位自习 20 分钟，回复 15 点能量。";return{label:i?"上课 · "+i.title:"自习",who:s,body:o,go:()=>{i?(i.done=!0,n.pin=null,n.shift(n.clock.minute>=i.end?10:i.end-n.clock.minute),n.notify("已修完  /  "+i.title)):(n.shift(20),n.player.energy=Math.min(100,n.player.energy+15),n.notify("自习结束　·　能量 +15"))}}}meal(t){let e=this.g,n=ic[t];this.cardDay!==e.clock.day&&(this.card=50,this.cardDay=e.clock.day);let i=this.card<n.cost;return{label:"购买"+n.name+" ¥"+n.cost,who:"0"+(t+1)+"　"+n.stall,body:n.name+"　¥"+n.cost+"　·　校园卡余额 ¥"+this.card+`
`+(i?"余额不足，可领取一份免费助学餐。":"刷卡后在食堂用餐 25 分钟，恢复全部生命。"),go:()=>{i||(this.card-=n.cost),this.lastMeal=n.name,e.ate=!0,e.player.hp=e.player.max,e.shift(25),e.notify(n.name+"　·　生命已恢复　·　余额 ¥"+this.card)}}}rest(t){let e=this.g,n=t?.id==="dorm";return{label:n?"结束今天的行程":"回床位休息",who:gh.dorm,body:n?"今天的课都上完了。收拾好书包，明天再见。":e.story?"睡到明早 07:10。今天未完成的课程会重置。":"在床位上休息片刻，恢复生命与能量。",go:()=>{n?(e.finished=!0,e.notify("主线完成  //  大学生的一天")):e.story&&e.nextDay(),e.player.hp=e.player.max,e.player.energy=100}}}action(){let t=this.g,e=t.player,n=t.target();if(!this.active){if(t.traffic?.ride||e.lift>.32)return null;let l=t.places.find(d=>rc[d.id]&&xh(d,e)<=6);if(!l)return null;let c=rc[l.id],u=c==="classroom"?l.short+" · 教室":gh[c],h=()=>this.enter(l.id);if(n?.id===l.id){let d=c==="dining"?this.meal(1):c==="dorm"?this.rest(n):this.lesson(n,l.id);return{...d,label:"进入"+u,body:d.body+`
确认后自动完成并留在室内。`,altLabel:c==="dining"?"进门自由选餐":"先进去看看",alt:h,go:()=>{h(),d.go()}}}return{label:"进入"+u,who:u,body:c==="dining"?"米粉、热干面、现炒盖饭和甜品都在一楼。走近窗口选餐。":c==="dorm"?"可以回床位休息，也可以到窗边接杯水。":"进教室找个座位，做一会儿课前预习。",go:h}}let i=e.x-this.ox,s=e.y-this.oy,o=null,a=1/0;for(let l of this.scene.spots){let c=Math.hypot(l.x-i,l.y-s);c<=l.r&&c<a&&(o=l,a=c)}if(!o){let l=this.actors.find(u=>xh(u,e)<1.88);if(!l)return null;let c=this.kind==="dining"?["热干面在二号窗口。趁热把芝麻酱拌开，别等它凉了。","三号窗口的番茄鸡蛋饭配一碗豆花，正好一顿午饭。","饭卡余额快用完了？明早会重新发放当天的餐补。"]:["前排靠过道的位子还空着，走到桌边就能签到。","没赶上点名也别走，可以留下来补课。","先看看今日校园里的课表，别跑错楼了。"];return{label:"聊一聊",who:this.kind==="classroom"&&l===this.actors[0]?"任课老师":"同学",body:c[l.variant%c.length]}}switch(o.what){case"exit":return{label:"离开"+this.nearest().short,who:"出口",body:"返回校园？",go:()=>this.exit()};case"study":return this.lesson(n,this.active);case"meal":return this.meal(o.i);case"bed":return this.rest(n);case"water":return{label:"喝水",who:"宿舍 · 茶水角",body:"休息片刻，回复 10 点生命。",go:()=>{e.hp=Math.min(e.max,e.hp+10),t.notify("生命 +10")}};case"eat":return{label:"在餐桌旁休息",who:"东苑餐厅 · 就餐区",body:this.lastMeal?"慢慢吃完"+this.lastMeal+"，再休息 5 分钟。":"窗口在前方，可以先去选一份餐点。",go:()=>{t.shift(5),e.energy=Math.min(100,e.energy+15),t.notify("休息结束　·　能量 +15")}}}}};var Um=.013888888888888888,Fm=20,ei=(r,t,e)=>Math.min(e,Math.max(t,r)),Qr=[[0,0,.906,.153,.48],[0,0,1.423,.157,.4],[.025,0,1.648,.131,.78]];for(let r of[-1,1])Qr.push([0,r*.212,1.423,.094,.83],[-.043,r*.267,1.146,.078,1.35],[.04,r*.305,.85,.066,1.7],[0,r*.092,.89,.102,.84],[.062,r*.115,.474,.086,1.19],[-.015,r*.132,.092,.081,1.43]);var vh=[];function It(r,t,e=1,n=e){let i=Qr[r],s=Qr[t],o=Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2]);vh.push([r,t,e*o,n*o])}It(0,1);It(1,2);It(0,2,.927,1.018);It(3,9);It(6,12);for(let r of[3,9])It(1,r),It(2,r,.91,1.08),It(0,r),It(r,r+1),It(r+1,r+2),It(r,r+2,.31,1.03),It(0,r+3),It(1,r+3),It(r,r+3),It(r,15-r),It(r+3,r+4),It(r+4,r+5),It(r+3,r+5,.385,1.03),It(1,r+4,.495,1.03);It(7,13,.72,3.64);It(8,14,.51,4.8);function Nm(r,t){for(let[e,n,i,s]of vh){let o=i*t,a=s*t,l=r[e],c=r[n],u=c.x-l.x,h=c.y-l.y,d=c.z-l.z,f=u*u+h*h+d*d;if(f>=o*o&&f<=a*a||f<1e-10)continue;let p=Math.sqrt(f),g=(p-ei(p,o,a))/((l.inv+c.inv)*p),x=g*l.inv,_=g*c.inv;l.x+=u*x,l.y+=h*x,l.z+=d*x,c.x-=u*_,c.y-=h*_,c.z-=d*_}}function km(r,t,e){let n=t.points,i=r.damage.floor(n[0].x,n[0].y)+.087;for(let a of n)a.ox=a.x,a.oy=a.y,a.oz=a.z,a.vz-=18*e,a.x+=e*a.vx,a.y+=e*a.vy,a.z+=e*a.vz;let s=r.nav?._contact?.(n[0].x,n[0].y);if(s){let a=s.qx+s.nx*(r.nav.r+.002)-n[0].x,l=s.qy+s.ny*(r.nav.r+.002)-n[0].y;if(a*a+l*l<.25)for(let c of n)c.x+=a,c.y+=l;else for(let c of n)c.x=c.ox,c.y=c.oy}for(let a=0;a<5;a++){Nm(n,t.scale);for(let l of n)l.z<i+l.r&&(l.z=i+l.r)}let o=0;for(let a of n){let l=a.z<=i+a.r+.001,c=Math.exp(l?-e*12:-e*.38);a.vx=ei((a.x-a.ox)/e*c,-24,24),a.vy=ei((a.y-a.oy)/e*c,-24,24),a.vz=l?a.vz<-2?-.18*a.vz:0:ei((a.z-a.oz)/e*c,-24,24),o=Math.max(o,a.vx*a.vx+a.vy*a.vy+a.vz*a.vz)}t.age>1.85&&(o<.08||t.age>5)&&(t.sleep=!0)}function Om(r,t){let{hips:e,torso:n,head:i,arms:s,legs:o}=t.joints,a=r.points,l=t.root,c=t.motionMath??={dir:l.position.clone(),axis:l.position.clone(),across:l.position.clone(),up:l.position.clone(),mat:l.matrix.clone(),hip:l.quaternion.clone(),chest:l.quaternion.clone(),q:l.quaternion.clone(),id:l.quaternion.clone().identity()},{dir:u,axis:h,across:d,up:f,mat:p,hip:g,chest:x,q:_,id:v}=c,m=(T,S,w)=>w.set(a[T].x-a[S].x,a[T].y-a[S].y,a[T].z-a[S].z).normalize();function y(T,S,w,P,D=-1){u.set(0,0,D),T.quaternion.setFromUnitVectors(u,m(w,P,h).applyQuaternion(_.copy(S).invert()))}function b(T,S,w){m(T,S,d),m(1,0,f),u.crossVectors(d,f).normalize(),d.crossVectors(f,u).normalize(),w.setFromRotationMatrix(p.makeBasis(u,d,f)).normalize()}b(12,6,g),b(9,3,x);let R=r.a.hp>0?ei(1-r.left/.28,0,1):0,E=a[0],M=r.a.boss?1.25:1;l.scale.setScalar(M),l.position.set(E.x,E.y,E.z*(1-R)+R*(r.a.z+.988*M)),l.rotation.set(0,0,0),e.position.set(0,0,0),e.quaternion.copy(g),n.quaternion.copy(g).invert().multiply(x),y(i,x,2,1,1);for(let{sh:T,el:S,k:w}of s){let P=w===-1?3:9;y(T,x,P+1,P),y(S,_.copy(x).multiply(T.quaternion),P+2,P+1),T.quaternion.slerp(v,R),S.quaternion.slerp(v,R)}for(let{h:T,kn:S,k:w}of o){let P=w===-1?6:12;y(T,g,P+1,P),y(S,_.copy(g).multiply(T.quaternion),P+2,P+1),T.quaternion.slerp(v,R),S.quaternion.slerp(v,R)}_.setFromAxisAngle(h.set(0,0,1),r.a.yaw||0),e.quaternion.slerp(_,R),n.quaternion.slerp(v,R),i.quaternion.slerp(v,R)}var to=class{constructor(t){this.g=t,this.items=[],this.pool=new Map}reset(){for(let t of this.items)this.release(t);this.items.length=0}release(t){let e=t.a;if(e.ragTime=0,t.rig){let n=this.pool.get(t.key);n.length<2&&n.push(t.rig),t.rig=null}}add(t,e=0,n=0,i=2){if(!t||t===this.g.player)return null;let s=this.items.find(m=>m.a===t),a=t.hp>0?ei(.85+.033*Math.hypot(e,n)+.055*i,1.08,2.05):Fm;if(t.ragTime=a,s){s.age=0,s.left=a,s.sleep=!1;for(let m of s.points)m.vx=e,m.vy=n,m.vz=i;return s}if(this.items.length>=16){let m=this.items.findIndex(y=>y.a.hp<=0);this.release(this.items.splice(m===-1?0:m,1)[0])}let l=t.yaw||0,c=Math.cos(l),u=Math.sin(l),h=t.boss?1.25:1,d=Math.hypot(e,n),f=ei(d*.26,.7,3.9),p=d>.1?e/d:-c,g=d>.1?n/d:-u,x=Qr.map(([m,y,b,R,E],M)=>{let T=(b-.9)*f,S=y*2.2;return{x:t.x+h*(m*c-y*u),y:t.y+h*(m*u+y*c),z:(t.z||0)+.088+h*b,r:R*h,inv:E,vx:e+T*p-g*S,vy:n+T*g+p*S,vz:i+y*4+(M===2?.4:0)}}),v={key:t.type+":"+(t.variant||0)%8,points:x,scale:h,left:a,age:0,sleep:!1,a:t};return this.items.push(v),v}tick(t){for(let e=this.items.length-1;e>=0;e--){let n=this.items[e],i=n.a;if(n.age+=t,n.left-=t,n.left<=1e-6){this.release(n),this.items.splice(e,1);continue}if(i.ragTime=n.left,n.sleep)continue;let s=Math.ceil(Math.min(.15,t)/Um);for(let o=0;o<s;o++)km(this.g,n,Math.min(t,.15)/s);i.hp>0&&(i.x=n.points[0].x,i.y=n.points[0].y,i.base=i.z=this.g.damage.floor(i.x,i.y),i.vx=i.vy=i.lift=i.vz=0)}}draw(t,e){for(let n of this.items){let i=n.points,s=n.a,o=i[0];if(!(Math.hypot(o.x-this.g.player.x,o.y-this.g.player.y)>65)){if(e&&s.type!=="beast"&&(this.pool.has(n.key)||this.pool.set(n.key,[]),n.rig??=this.pool.get(n.key).pop()||e(s.type,s.variant||0),n.rig.joints)){Om(n,n.rig),t.actor(n.rig,{x:o.x,y:o.y,base:this.g.damage.floor(o.x,o.y)});continue}for(let[a,l]of[[0,1],[1,2],[3,9],[3,4],[4,5],[9,10],[10,11],[6,12],[6,7],[7,8],[12,13],[13,14]]){let c=i[a],u=i[l];t.line(c.x,c.y,c.z,u.x,u.y,u.z,a===0?.36:.17,s.type==="beast"?5582887:2635866,1,!1)}t.ball(i[2].x,i[2].y,i[2].z,.14,s.type==="beast"?15036986:15051651,1,!1)}}}};var _h=[["近战","knife",[["砍刀",45,.39,2.42],["撬棍",39,.34,2.23],["棒球棍",51,.55,2.83],["折叠刀",24,.18,1.94],["消防斧",82,.81,2.61],["短剑",42,.33,2.56],["长柄锤",94,.96,3.09],["合金长刀",61,.54,3.15]]],["手枪","sidearm",[["P-9",23,.2,43,14,1,.018],["黑隼",51,.38,52,8,1.35,.012],["赤铜左轮",64,.49,65,6,1.68,.008],["白鲸",31,.25,41,12,.96,.021],["银翼",27,.16,36,18,1.22,.026],["夜雀",17,.11,35,21,1.4,.032],["炽星",39,.31,57,10,1.12,.012],["电光",14,.085,31,26,1.28,.035]]],["冲锋枪","rifle",[["UZI",16,.073,48,32,1.23,.041],["雨燕",14,.061,42,35,1.29,.05],["K-7",20,.093,58,30,1.32,.025],["脉冲",21,.104,51,34,1.56,.023],["猎狐",18,.078,49,30,1.41,.031],["小钢炮",23,.112,41,28,1.26,.044],["轻骑兵",12,.05,37,50,1.85,.048],["午夜蓝",19,.089,63,40,1.61,.02]]],["步枪","rifle",[["AK",33,.13,96,30,1.77,.022],["先锋 A4",26,.094,83,34,1.58,.017],["雷雨",39,.154,104,27,1.89,.015],["飞鸟",27,.105,76,36,1.42,.024],["猎日",42,.183,121,22,1.74,.01],["玄铁",32,.127,107,28,1.68,.018],["白昼",35,.143,91,31,1.61,.021],["C-21",24,.083,84,42,1.92,.029]]],["霰弹枪","rifle",[["双管猎枪",15,.28,31,2,1.35,.117,10],["盐湖",14,.57,38,7,1.83,.08,9],["暴雨",10,.24,24,12,2.22,.16,8],["钢牙",13,.43,33,9,2.01,.102,8],["焰尾",18,.68,36,6,2.1,.075,10],["红莲",16,.38,27,5,1.6,.121,7],["回声",12,.32,35,8,1.76,.095,8],["雷阵",11,.26,29,16,2.57,.128,9]]],["精确射手","rifle",[["极光",128,.96,207,6,2.2,.0015],["长弓",82,.49,175,10,1.99,.006],["远山",71,.39,162,16,1.71,.009],["天狼星",168,1.32,246,5,2.7,.001],["灰鹤",119,.79,183,7,2.28,.003],["水镜",61,.29,152,19,1.94,.011],["天隼",94,.62,185,12,1.84,.005],["破晓",212,1.63,260,3,2.45,8e-4]]],["机枪","heavy",[["转轮机炮",17,.039,77,145,3.14,.057],["暴风",26,.088,94,80,2.65,.035],["奔雷",30,.106,98,64,2.38,.03],["长城",24,.093,91,96,2.71,.04],["黑潮",21,.065,84,120,2.8,.052],["赤焰",42,.172,109,50,2.09,.024],["怒涛",28,.094,103,77,2.57,.037],["磐石",33,.12,112,60,2.39,.032]]],["爆破","heavy",[["RPG",182,.79,143,1,1.74,.003,1,8.2],["星火榴弹",117,.52,79,6,2.42,.018,1,5.4],["破城炮",238,1.15,152,2,2.8,.002,1,10.2],["赤道炮",141,.65,119,4,2.03,.007,1,6.7],["流星雨",82,.245,93,10,2.74,.03,1,3.9],["旋涡",102,.36,89,7,2.48,.025,1,4.9],["焰光弹",75,.46,64,5,1.61,.027,1,4.35],["天际线",208,.89,181,3,2.56,.0015,1,8.8]]]],ac=_h.map(r=>r[0]),mn=_h.flatMap(([r,t,e],n)=>e.map((i,s)=>{let[o,a,l,c,u=0,h=0,d=0,f=1,p=0]=i,g=n*8+s+1,x=u*(p?6:5);return{id:g,name:o,category:r,group:n,variant:s,pose:t,damage:a,delay:l,range:c,clip:u,time:h,spread:d,pellets:f,blast:p,stock:x}})),Mh=[15881803,7258843,15179317,7067049,9345980,13469279,15062452,9736447],$t=2369337,zt=5462897,Bi=13163232,oc=16449519,zi=3488592;function Bm(r){let t=[],{group:e,variant:n}=r,i=Mh[n];function s(_,v,m,y,b,R,E=0,M=0){t.push({x:_,z:v,l:m,h:y,d:b,col:R,angle:E,side:M})}if(!e){let _=n===4||n===6,v=n===0||n===3||n===5||n===7,m=[.56,.7,.76,.32,.79,.68,.94,.99][n];s(.023,0,.34,.056,.048,$t),s(-.14,0,.048,.067,.056,i);for(let y=0;y<4;y++)s(-.079+y*.045,0,.016,.057,.05,zt,-.18);if(v){let y=[.109,0,0,.057,0,.069,0,.06][n];s(.128,0,.035,n===3?.09:.186,.055,i),s(.144+m*.433,y*.095,m*.87,y,.023,Bi),s(.144+m*.431,-y*.325,m*.89,.019,.026,oc),s(.144+m*.919,y*.262,m*.157,y*.46,.02,Bi,.2),s(.144+m*.94,.006,m*.144,.011,.021,oc,.31)}else _?(s(.12+m*.453,0,m*.92,.063,.061,zt),s(.12+m*.452,0,m*.59,.069,.067,i),s(.09+m,0,n===6?.2:.168,.31,.115,zi),s(.09+m,-.166,n===6?.23:.266,.084,.132,Bi),s(.09+m,.168,n===6?.23:.133,.056,.132,i)):n===2?(s(.47,0,.66,.085,.079,i),s(.64,0,.43,.116,.112,i),s(.56,0,.032,.12,.117,oc),s(.61,0,.012,.12,.117,$t)):(s(.415,0,.601,.05,.05,i),s(.766,.024,.18,.048,.048,i,.321),s(.842,-.017,.183,.048,.049,Bi,1.65));return t}let o=e===1,a=e===2,l=e===4,c=e===5,u=e===6,h=e===7,d=[0,.21,.315,.472,.532,.572,.597,.69][e],f=d*(.97+n*5%7*.048),p=f+(o?.022:a?.095:c?.38:h?.17:.21),g=o?.068:a?[.14,.29,.16,.26,.14,.23,.29,.22][n]:[.33,.32,.26,.36,.31,.28,.22,.34][n],x=.095;if(s(-.008,.011,.082,.205,.064,$t,.185),s(-.039,-.083,.103,.03,.076,i),!o){let _=(e+n)%4;s(-g*.62,x,g*.99,_===0?.032:.062,.066,zt,.04),_===0?s(-g*.6,x-.069,g*1.04,.026,.053,zt,.29):_===1?s(-g*.68,x-.043,g*.76,.113,.069,i,.16):_===2?s(-g*.86,x-.043,g*.47,.126,.071,zi,.09):s(-g*.64,x-.024,g*.93,.141,.084,zi,-.055),s(-g*1.08,x-.05,.036,_===1?.213:.166,.085,i,-.09),(!a||_===3)&&s(-g*.64,x+.038,g*.58,.044,.072,i),h||s(.229,-.003,.052,.157,.066,$t,-.22)}if(h){s(.205,x,f+.76,.195,.196,zi),s(-.41,x,.154,.23,.23,i),s(.206,x,.35,.199,.199,zt),s(.206,x-.14,.082,.151,.069,$t);for(let _=0;_<3;_++)s(.39+_*.05,x,.019,.209,.211,i);s(p-.134,x,.248,.14,.144,i),s(p-.039,x,.093,.084,.084,Bi),s(.061,x+.124,.113,.081,.064,$t),s(.091,x+.183,.248,.06,.064,zt),(n===1||n===5||n===6)&&(s(.125,x-.076,.24,.241,.196,$t,.66),s(.125,x-.076,.213,.177,.202,i),s(.125,x-.076,.122,.106,.204,zt,.77)),(n===2||n===4||n===7)&&(s(.103,x+.109,f*.72,.102,.176,zt),s(.533,x+.101,f*.552,.114,.131,$t),s(.576,x+.101,.084,.144,.147,i)),(n===3||n===7)&&s(.028,x-.137,.076,.21,.078,i,.28)}else{let _=u?.169:.115,v=u?.129:.083;s((f-.09)/2-.013,x,f+.09,_,v,zi),s((f-.088)/2,x+_*.32,f+.118,.028,v+.006,zt),s((f-.088)/2,x+_*.54,f+.09,.018,v-.011,Bi),s(f*.76,x-.008,f*.48,_*.81,v+.009,n===0&&e===3?9914153:i);for(let m=0;m<(o?3:5);m++)s(f*(.58+m*.07),x+.011,.009,_*.4,v+.011,$t,.09);if(!o&&!l){let m=u||a&&n===6||e===3&&n===7,y=[.24,-.18,.02,-.18,.15,.04,.13,.28][n],b=[.246,.183,.168,.24,.222,.199,.162,.247][n],R=a&&n===0?-.011:a&&n===3?-.115:Math.min(.152,f*.297);if(m)s(R,x-.128,.139,.164,.157,zt),s(R,x-.177,.182,.132,.165,zt),s(R,x-.151,.134,.133,.173,zi,.76),s(R,x-.151,.055,.055,.174,i,.76);else{let E=b/2;s(R,x-.04-E*Math.cos(y),.079,b,.062,zt,y),s(R+E*Math.sin(y),x-.04-b*Math.cos(y),.092,.036,.072,i,y)}}if(l&&n%2&&s(f*.59,x-.078,f*.55,.069,.085,i),s((p+f)*.5,x,p-f+.044,u?.087:.044,u?.092:.047,zt),s(p-.02,x,.07,.068,.065,$t),(l||u)&&(s((p+f)*.495,x-.061,p-f+.032,.047,.061,$t),(!n||n===7)&&s(p-.05,x-.018,.048,.132,.085,zt)),c||e===3&&n%2===0||a&&(n===2||n===7)?(s(.092,x+.088,.161,.085,.057,$t),s(.103,x+.156,c?.376:.21,.062,.079,zt),s(c?.25:.19,x+.156,.069,.097,.095,$t),s(c?-.062:.014,x+.156,.034,.088,.099,i)):(s(-.035,x+.09,.053,.046,.046,$t),s(f*.966,x+.089,.036,.046,.032,i)),(n===1||n===5)&&(s(f*.44,x+.108,f*.47,.024,.054,$t),s(f*.26,x+.085,.028,.075,.048,i,-.165)),(n===3||n===7)&&s(f*.687,x-.086,.115,.069,.102,$t),o&&n===2&&(s(.058,x,.125,.131,.106,zt,.12),s(.057,x,.112,.092,.111,$t),s(.057,x,.095,.083,.113,i,.25)),o&&(n===1||n===6)&&s(f*.71,x-.053,.105,.062,.059,zt),(o&&n===7||a&&n===4)&&s(p-.005,x,.168,.071,.069,zt),u&&!n)for(let m=0;m<4;m++){let y=m*Math.PI*.5;s(f+.1,x+.059*Math.sin(y),.306,.031,.032,zt,0,.059*Math.cos(y))}}return r.tip=p,t}function zm(r){return"#"+r.toString(16).padStart(6,"0")}function Vm(r){let t=r.parts.map(u=>{let h=Math.cos(u.angle),d=Math.sin(u.angle),f=u.l/2,p=u.h/2,g=Math.min(f,p)*.5;return{points:[[-f+g,-p],[f-g,-p],[f,-p+g],[f,p-g],[f-g,p],[-f+g,p],[-f,p-g],[-f,-p+g]].map(([_,v])=>[u.x+_*h-v*d,-u.z-_*d-v*h]),fill:zm(u.col)}}),e=t.flatMap(u=>u.points),n=e.map(u=>u[0]),i=e.map(u=>u[1]),s=Math.min(...n),o=Math.min(...i),a=Math.max(...n)-s,l=Math.max(...i)-o;return'<svg aria-hidden="true" viewBox="'+[s-.04,o-.04,a+.08,l+.08].map(u=>(u*100).toFixed(2)).join(" ")+'">'+t.map(({points:u,fill:h})=>{let d=u.map(([f,p])=>(f*100).toFixed(1)+","+(p*100).toFixed(1)).join(" ");return'<polygon fill="'+h+'" points="'+d+'"/>'}).join("")+"</svg>"}for(let r of mn)r.parts=Bm(r),r.tint=Mh[r.variant],Object.defineProperty(r,"svg",{get(){return this.icon??(this.icon=Vm(this))}});function Hm(){let r=[],t=[],n=[[-.42,-.5],[.42,-.5],[.5,-.39],[.5,.39],[.42,.5],[-.42,.5],[-.5,.39],[-.5,-.39]],i=(s,o,a,l)=>{r.push(...s,...o,...a),t.push(...l,...l,...l)};for(let s=0;s<n.length;s++){let[o,a]=n[s],[l,c]=n[(s+1)%8],u=[o,-.5,a],h=[l,-.5,c],d=[l,.5,c],f=[o,.5,a],p=Math.hypot(l-o,c-a),g=[(c-a)/p,0,(o-l)/p];i([0,-.5,0],u,h,[0,-1,0]),i([0,.5,0],d,f,[0,1,0]),i(u,f,d,g),i(u,d,h,g)}return{attributes:{position:{array:new Float32Array(r),count:r.length/3},normal:{array:new Float32Array(t)}}}}var Gm=Hm(),bh={elements:new Float32Array(16)};function Wm(r,t){let e=r.current,n=r.g,i=n.player,s=n.traffic?.ride;if(!e||n.rooms?.active||!e.clip&&s||i.guard||i.ragTime>0||i.cast>.56)return;let o=!e.clip,a=s?.kind==="car",l=!a&&r.hand,c=l?[...l]:r.grip(),u=n.yaw+(o?(r.slash-.45)*2.67:0),h=o?.47-.52*Math.sin(r.slash*Math.PI):(n.pitch||0)+i.recoil*.12-i.reload*.46,d=Math.cos(u),f=Math.sin(u),p=Math.cos(h),g=Math.sin(h);o&&!l&&(c[0]+=.16*d,c[1]+=.16*f,c[2]+=.05*Math.sin(r.slash*Math.PI)),a&&(t.line(c[0],c[1],c[2]-.26,...c,.113,2830399,1,!1),t.line(c[0],c[1],c[2]-.18,c[0],c[1],c[2]-.15,.213,13030360,1,!1));let x=bh.elements;for(let _ of e.parts){let{x:v,z:m,l:y,h:b,d:R,col:E,angle:M,side:T}=_,S=p*v-g*m-(l?0:.046*i.recoil),w=Math.cos(M+h),P=Math.sin(M+h);x[0]=d*w*y,x[1]=f*w*y,x[2]=P*y,x[4]=-f*R,x[5]=d*R,x[6]=0,x[8]=-d*P*b,x[9]=-f*P*b,x[10]=w*b,x[12]=c[0]+S*d-T*f,x[13]=c[1]+S*f+T*d,x[14]=c[2]+g*v+p*m,x[15]=1,t.add(Gm,bh,E,1,!1,1)}if(o&&r.slash>0){let _=e.tip||e.range*.37;for(let v=1;v<9;v++){let m=v/8,y=u+.95*m,b=y-.12,R=E=>[c[0]+Math.cos(E)*_,c[1]+Math.sin(E)*_,c[2]+_*.34-.29*(1-m)];t.line(...R(b),...R(y),.06*(1-m)+.026,16777168,(1-m)*r.slash)}}}function Sh(r,t){if(Wm(r,t),r.muzzleTime>0&&r.muzzle){let e=r.muzzleTime/.088;t.ball(...r.muzzle,.136*e,16756268,.72*e),t.ball(...r.muzzle,.076*e,16774576,1,!1)}for(let e of r.shots){let n=e.life/.094;t.line(...e.from,...e.to,.026,e.color,n*.86),t.line(...e.from,...e.to,.011,16773838,n*.88,!1)}for(let e of r.sparks){let n=e.pos.map((i,s)=>i-e.v[s]*.049);t.line(...e.pos,...n,.036,e.color,Math.min(1,e.life*6.7))}for(let e of r.rockets){let n=i=>e.pos.map((s,o)=>s-e.d[o]*i);t.line(...e.pos,...n(.63),.126,2697535,1,!1),t.line(...n(.49),...n(1.45),.122,16748855,.95),t.ball(...n(.56),.126,16768098,1);for(let i=0;i<5;i++)t.ball(...n(1.11+.54*i),.118+i*.062,12954507,.28-i*.046,!1)}for(let e of r.pulses){let n=e.age/.76,i=1-n,s=e.r*(1-i**3),[o,a,l]=e.at;t.ring(o,a,l+.21,s,.14,16759878,i),t.ball(o,a,l+.34,s*.45,16741410,.65*i);for(let c=0;c<8;c++){let u=Math.cos(2.4*c)*s,h=Math.sin(2.4*c)*s,d=[o+u*.41,a+h*.41,l+.31+s*(.09+.07*(c%3))];t.ball(...d,(.122+.04*(c%3))*s,16764781,i*.46),t.line(...e.at,o+u*.76,a+h*.76,l+s*.59,.096,16732723,i*i)}}}var hc=Math.PI,Xm=(r,t,e)=>Math.max(t,Math.min(r,e)),Vi=(r,t,e)=>[r[0]+t[0]*e,r[1]+t[1]*e,r[2]+t[2]*e],eo=([r,t,e])=>{let n=Math.hypot(r,t,e)||1;return[r/n,t/n,e/n]},no=(r,t)=>[r[0]-t[0],r[1]-t[1],r[2]-t[2]],qm=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],Th=(r,t)=>[Math.cos(r)*Math.cos(t),Math.sin(r)*Math.cos(t),Math.sin(t)],Ym=(r,t,e)=>r.damage?.floor?.(t,e)||0,Zm=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y);function Eh(r,t,e,n){let i=r.nav;if(!i?.grid)return 1/0;let s=new Set,o=n,a=!1,[l,c,u]=t,[h,d,f]=e;for(let p=0;p<=o+i.cell;p+=i.cell*.69){let g=Math.floor((l+h*p-i.minX)/i.cell),x=Math.floor((c+d*p-i.minY)/i.cell);if(!(g<0||x<0||g>=i.gw||x>=i.gh))for(let _ of i.grid[g+x*i.gw]||[]){if(s.has(_)||i.permanent?.has(_))continue;s.add(_);let v=i.polys[_];for(let m=0,y=v.length-1;m<v.length;y=m++){let[b,R]=v[y],E=v[m][0]-b,M=v[m][1]-R,T=h*M-d*E;if(Math.abs(T)<1e-7)continue;let S=((b-l)*M-(R-c)*E)/T,w=((b-l)*d-(R-c)*h)/T;S<.01||S>o||w<0||w>1||u+S*f>65||r.damage?.open?.(l+S*h,c+S*d)||(o=S,a=!0)}}}return a?o:1/0}function cc(r,t,e,n,i,s,o){let a=r[0]-e,l=r[1]-n,c=t[0]*t[0]+t[1]*t[1],u=a*t[0]+l*t[1],h=a*a+l*l-o*o,d=u*u-c*h;if(d<0)return 1/0;let f=.002,p=1/0;if(c>1e-6)f=Math.max(f,(-u-Math.sqrt(d))/c),p=(-u+Math.sqrt(d))/c;else if(h>0)return 1/0;if(Math.abs(t[2])>1e-5){let g=(i-r[2])/t[2],x=(s-r[2])/t[2];f=Math.max(f,Math.min(g,x)),p=Math.min(p,Math.max(g,x))}else if(r[2]<i||r[2]>s)return 1/0;return p>=f?f:1/0}function wh(r,t,e,n){let i=n,s=null,o="miss",a=(l,c,u)=>{l<i&&(i=l,s=c,o=u)};if(e[2]<-1e-4){let l=-t[2]/e[2];l>0&&a(l,null,"ground")}for(let l of r.entities){if(l===r.player||l.hp<=0||l.master===r.player)continue;let c=l.type==="beast",u=c?3.1:l.boss?2.42:1.88;a(cc(t,e,l.x,l.y,l.z,l.z+u,c?.8:l.boss?.62:.43),l,"actor")}for(let l of r.traffic?.cars||[]){if(l===r.traffic.ride||l.dead)continue;let c=l.x-t[0],u=l.y-t[1];if(Math.abs(c)>i+2.3||Math.abs(u)>i+2.3||Math.abs(c*e[1]-u*e[0])>2.3)continue;let h=l.kind==="car",d=Ym(r,l.x,l.y)+(l.fly||0);if(a(cc(t,e,l.x,l.y,d,d+1.48,h?1.04:.53),l,"vehicle"),h){let f=Math.cos(l.yaw)*1.13,p=Math.sin(l.yaw)*1.13;for(let g of[-1,1])a(cc(t,e,l.x+g*f,l.y+g*p,d,d+1.11,.91),l,"vehicle")}}return a(Eh(r,t,e,i),null,"wall"),{body:s,kind:o,t:i,at:Vi(t,e,i)}}function Km(r){let t=r.player,e=r.traffic?.ride,n=[t.x,t.y,t.z+(e?1.93:1.44)],i=r.aimRay?.();if(!i?.eye||!i?.at)return{start:n,d:Th(r.yaw,r.pitch||0)};let s=eo(no(i.at,i.eye)),o=Math.max(0,qm(no(n,i.eye),s));return{start:Vi(i.eye,s,o),d:s}}function Jm(r,t){if(!t)return r;let e=Math.random()*hc*2,n=Math.sqrt(Math.random())*t;return Th(Math.atan2(r[1],r[0])+n*Math.cos(e),Math.asin(r[2])+n*Math.sin(e))}var lc=(r,t)=>t!==r.player&&t.master!==r.player&&t.hp>0&&!(t.inv>0),io=class{constructor(t){this.g=t,this.selected=0,this.current=null,this.delay=this.reloadLeft=0,this.hit=0,this.ammo=mn.map(e=>({clip:e.clip,reserve:e.stock})),this.slots=ac.map((e,n)=>1+n*8),this.shots=[],this.rockets=[],this.sparks=[],this.pulses=[],this.muzzleTime=0,this.yaw=t.yaw,this.pitch=t.pitch,this.group=0,this.slash=0,this.resetPose()}resetPose(){let t=this.g.player;Object.assign(t,{weaponPose:this.current?.pose||"",recoil:0,reload:0,weaponPitch:0}),this.slash=0,this.muzzleTime=0,this.reloadLeft=0,this.delay=0}get active(){return!!this.current}get state(){return this.ammo[this.selected-1]}equip(t){return!Number.isInteger(t)||t<0||t>mn.length?!1:(t===this.selected||(this.selected=t,this.current=mn[t-1]||null,t&&(this.group=this.current.group,this.slots[this.group]=t),this.resetPose()),!0)}cycle(t){let e=[0,...this.slots],n=e.length;this.equip(e[(e.indexOf(this.selected)+n+Math.sign(t))%n])}reload(){let t=this.current,e=this.state;return!t?.clip||e.clip>=t.clip||this.reloadLeft>0?!1:e.reserve?(this.reloadLeft=t.time,!0):(this.g.notify("弹药耗尽　·　打开背包补给"),!1)}tick(t,e={}){let n=this.g.player,i=this.current;if(this.delay=Math.max(0,this.delay-t),this.muzzleTime=Math.max(0,this.muzzleTime-t),this.hit=Math.max(0,this.hit-t),this.slash=Math.max(0,this.slash-t*3.5),n.recoil=Math.max(0,(n.recoil||0)-t*6.9),this.reloadLeft>0&&(this.reloadLeft=Math.max(0,this.reloadLeft-t),n.reload=Math.sin(hc*this.reloadLeft/i.time),!this.reloadLeft)){let s=Math.min(i.clip-this.state.clip,this.state.reserve);this.state.clip+=s,this.state.reserve-=s}this.active&&(this.yaw=this.g.yaw,this.pitch=n.weaponPitch=this.g.pitch||0,e.attack&&this.fire());for(let s of this.shots)s.life-=t;this.shots.length&&(this.shots=this.shots.filter(s=>s.life>0));for(let s of this.sparks)s.life-=t,s.v[2]-=11*t,s.pos=Vi(s.pos,s.v,t);this.sparks.length&&(this.sparks=this.sparks.filter(s=>s.life>0));for(let s of this.pulses)s.age+=t;this.pulses.length&&(this.pulses=this.pulses.filter(s=>s.age<.76));for(let s of this.rockets){let o=Math.min(s.speed*t,s.range),a=wh(this.g,s.pos,s.d,o+.001);s.range-=o,a.kind!=="miss"||s.range<.001?(this.explode(a.at,s.w),s.range=0):s.pos=Vi(s.pos,s.d,o)}this.rockets.length&&(this.rockets=this.rockets.filter(s=>s.range>0))}grip(){let t=this.g,e=t.player,n=t.traffic?.ride,i=n?.kind==="car",s=t.yaw,o=i?0:n?.29:.38,a=i?0:n?.31:.21;return[e.x+o*Math.cos(s)+a*Math.sin(s),e.y+o*Math.sin(s)-a*Math.cos(s),e.z+(i?1.79:n?1.39:1.35)+(e.revived?.315:0)+o*Math.sin(t.pitch||0)]}fire(){let t=this.g,e=this.current,n=t.player,i=this.state;if(!e||this.delay>0||this.reloadLeft>0||n.guard||n.ragTime>0||t.rooms?.active)return!1;if(!e.clip&&t.traffic?.ride)return this.delay=.7,t.notify("骑乘时请选择枪械"),!1;if(e.clip&&!i.clip)return this.reload()||(this.delay=.8),!1;if(this.delay=e.delay,t.traffic?.ride||(n.yaw=t.yaw),this.yaw=t.yaw,this.pitch=n.weaponPitch=t.pitch||0,!e.clip)return this.melee(e),!0;i.clip--,n.recoil=1,t.shake=Math.max(t.shake,e.blast?.224:e.group===5?.142:.073);let{start:s,d:o}=Km(t),a=this.grip(),l=Vi(a,o,e.tip);l[2]+=.095,this.muzzle=l,this.muzzleTime=.088,t.impact?.(e.blast?2.4:e.pellets>1?1.42:.68),t.crime(),t.alert(n,e.blast?30:17);let c=new Map;for(let u=0;u<e.pellets;u++){let h=Jm(o,u===0?e.spread*.17:e.spread),d=wh(t,s,h,e.range);if(e.blast){let x=no(d.at,a);this.rockets.push({w:e,pos:a,d:eo(x),speed:41+e.variant*3,range:Math.hypot(...x)});continue}let f=no(d.at,a),p=eo(f),g=Eh(t,a,p,Math.hypot(...f)-.06);Number.isFinite(g)&&(d.kind="wall",d.body=null,d.at=Vi(a,p,g)),this.shots.push({from:l,to:d.at,life:.094,color:e.group===5?8125695:16767864}),d.kind!=="miss"&&this.spray(d.at,d.kind==="actor"?16738656:16765041,e.pellets===1?8:2),d.body&&c.set(d.body,(c.get(d.body)||0)+e.damage)}for(let[u,h]of c)this.hitBody(u,h,o);return i.clip===0&&i.reserve&&this.reload(),!0}hitBody(t,e,n){let i=this.g,s=i.player;if(t.kind==="car"||t.kind==="bike"){t.armor=(t.armor??(t.kind==="car"?154:67))-e,t.armor<=0&&i.traffic.damage(s,o=>o===t),this.hit=.17;return}lc(i,t)&&(t.vx=(t.vx||0)+n[0]*Math.min(12,e*.067),t.vy=(t.vy||0)+n[1]*Math.min(12,e*.067),Ne(i,t,e,s),t.windup=0,this.hit=.17,t.type==="npc"&&t.hp>0&&(t.panic=5))}melee(t){let e=this.g,n=e.player,i=Math.cos(e.yaw),s=Math.sin(e.yaw);this.slash=1,n.punch=1,n.swing=t.damage>58?4:2;let o=null,a=t.range;for(let l of e.entities){if(!lc(e,l)||Math.abs(l.z-n.z)>2)continue;let c=Zm(l,n);c<a&&((l.x-n.x)*i+(l.y-n.y)*s>c*.31||c<.76)&&e.route.clear(n.x,n.y,l.x,l.y)&&(o=l,a=c)}o&&(this.hitBody(o,t.damage,[i,s,0]),e.alert(o,13),e.impact?.(1.11),n.refund=Math.min(15,100-Math.floor(n.energy)),n.energy=Math.min(100,n.energy+15),n.streak=n.chainTime>0?n.streak+1:1,n.chainTime=1.26,n.lastMove=t.name,this.spray([o.x,o.y,o.z+1.15],t.tint,12))}spray(t,e,n){for(let i=0;i<n;i++){let s=Math.random()*2*hc,o=1+Math.random()*3;this.sparks.push({pos:t.slice(),v:[o*Math.cos(s),o*Math.sin(s),.3+Math.random()*4],life:.12+Math.random()*.25,color:e})}this.sparks.length>118&&this.sparks.splice(0,this.sparks.length-118)}explode(t,e){let[n,i,s]=t,o=this.g,a=e.blast;this.pulses.push({at:t,r:a,age:0}),this.spray(t,16742715,42),(s<a+2.5||!o.nav.canStand([n,i]))&&Ee(o,o.player,n,i,a),o.shake=Math.max(o.shake,.23),o.impact?.(2.2),ut(o,"hit",{x:n,y:i,z:s},a,.48);for(let l of o.entities){if(!lc(o,l))continue;let c=[l.x-n,l.y-i,l.z+1-s],u=Math.hypot(...c);if(u>a)continue;let h=1-.77*u/a;this.hitBody(l,Math.ceil(e.damage*h),eo(c)),l.hp>0&&(l.stun=.24)}}draw(t){Sh(this,t)}hud(){let t=this.current;if(!t)return'<button class="wp-holster"><kbd>Tab</kbd> 武器背包</button>';let e=this.state,n=this.reloadLeft?"换弹 "+this.reloadLeft.toFixed(1)+" s":t.clip?e.clip||e.reserve?"<strong>"+e.clip+"</strong> / "+e.reserve:"打开背包补给":"近战",i=this.reloadLeft?1-this.reloadLeft/t.time:t.clip?e.clip/t.clip:1;return'<button class="wp-wield">'+t.svg+"<span>"+t.name+"<em>"+n+'</em></span><i style="width:'+Math.round(i*100)+'%"></i></button>'+(this.hit>0?'<div class="wp-hit"></div>':"")}bag(t,e){let n=this.group,i=this.slots[n];t.insertAdjacentHTML("beforeend",'<div class="wp-wrap"><nav class="wp-nav"></nav><div class="wp-body"><div class="wp-grid"></div><section class="wp-preview"></section></div><div class="wp-footer"><span></span><button data-action="stash">收起武器</button><button data-action="supply">补满弹药</button><button class="wp-apply" data-action="equip">装备</button></div></div>');let s=t.querySelector(".wp-wrap"),o=d=>s.querySelector(d),a=o(".wp-nav"),l=o(".wp-grid"),c=(d,f,p)=>'<div class="wp-stat"><span>'+d+'</span><i><b style="width:'+Xm(p*100,1,100)+'%"></b></i><strong>'+f+"</strong></div>",u=()=>{let d=mn[i-1],f=this.ammo[i-1];for(let g of l.children)g.setAttribute("aria-pressed",+g.dataset.weapon===i);let p=d.clip?"车上可开火　·　"+f.clip+" / "+f.reserve+" 发":"步行近战　·　命中回复 15 能量";o(".wp-preview").innerHTML='<div class="wp-hero">'+d.svg+"<b>"+String(d.id).padStart(2,"0")+"</b></div><h3>"+d.name+"<small>"+d.category+'</small></h3><div class="wp-summary">'+p+"</div>"+c("威力",d.damage+(d.pellets>1?" × "+d.pellets:""),d.damage*d.pellets/180)+c("距离",d.range+" m",Math.sqrt(d.range/200))+c("攻速",(1/d.delay).toFixed(1)+"/s",.1/d.delay)+(d.blast?c("范围",d.blast+" m",d.blast/10):d.clip?c("容量",d.clip+" 发",d.clip/65):""),o(".wp-footer span").textContent="已收纳 "+mn.length+" 件　·　"+(this.current?.name||"空手"),o('[data-action="supply"]').disabled=!d.clip||f.reserve===d.stock&&f.clip===d.clip,o('[data-action="stash"]').disabled=!this.active,o('[data-action="equip"]').textContent=i===this.selected?"继续游戏":"装备"},h=()=>{a.innerHTML=ac.map((d,f)=>'<button data-group="'+f+'" aria-pressed="'+(f===n)+'">'+d+"</button>").join(""),l.innerHTML=mn.filter(d=>d.group===n).map(d=>'<button data-weapon="'+d.id+'">'+d.svg+"<span>"+d.name+"</span>"+(d.id===this.selected?"<i>装备中</i>":"")+"</button>").join(""),l.scrollTop=0,u()};s.onclick=d=>{let f=d.target.closest("button");if(!(!f||f.disabled)){if(f.dataset.group!=null){n=+f.dataset.group,i=this.slots[n],h(),a.children[n].scrollIntoView({block:"nearest",inline:"nearest"});return}if(f.dataset.weapon){i=+f.dataset.weapon,u();return}if(f.dataset.action==="supply"){let p=mn[i-1],g=this.ammo[i-1];g.clip=p.clip,g.reserve=p.stock,i===this.selected&&(this.reloadLeft=0,this.g.player.reload=0),u();return}(f.dataset.action==="equip"||f.dataset.action==="stash")&&(this.equip(f.dataset.action==="stash"?0:i),e())}},h(),a.children[n].scrollIntoView({block:"nearest",inline:"nearest"})}};var Ah=[{name:"玉泉路出",points:[[12,-1.82],[44.06,-1.82],[48.48,-1.54],[51.19,-.19],[52.75,1.83],[54.17,4.67],[59.7,19.36],[76.23,63.65],[79.4,68.23],[83.07,71.9],[92.38,76.46],[98.96,76.18],[391.97,76.18],[474.95,73.88]],width:1.3,loop:!1},{name:"玉泉路回",points:[[475.05,77.52],[392.03,79.82],[99.04,79.82],[91.62,80.14],[80.93,74.9],[76.6,70.57],[72.97,65.35],[56.3,20.64],[50.83,6.13],[49.65,3.77],[48.81,2.69],[47.52,2.04],[43.94,1.82],[12,1.82]],width:1.3,loop:!1},{name:"东苑环线出",points:[[352.12,76.39],[357.2,77.18],[361.23,80.6],[362.61,85.79],[362.61,158.05],[362.17,164.73],[359.3,168.16],[353.07,168.61],[258.88,169.61],[253.3,168.68],[250.27,164.65],[249.39,159.13],[249.39,85.79],[250.78,80.59],[254.39,77.58],[257.72,76.39]],width:1.3,loop:!0},{name:"东苑环线回",points:[[258.28,79.61],[256.01,80.42],[253.62,82.41],[252.61,86.21],[252.61,158.87],[253.33,163.35],[255.1,165.72],[259.12,166.39],[352.93,165.39],[357.7,165.04],[359.03,163.47],[359.39,157.95],[359.39,86.21],[358.37,82.4],[355.8,80.22],[351.88,79.61]],width:1.3,loop:!0},{name:"立德楼后街出",points:[[227.5,71.99],[228.5,-68.01]],width:1.3,loop:!1},{name:"立德楼后街回",points:[[231.5,-67.99],[230.5,72.01]],width:1.3,loop:!1},{name:"乐学园出",points:[[153.62,84],[153.62,168.94],[156.62,212.89]],width:1.3,loop:!1},{name:"乐学园回",points:[[153.38,213.11],[150.38,169.06],[150.38,84]],width:1.3,loop:!1},{name:"环湖西路出",points:[[247.84,-166.18],[253.57,-113.94],[246.65,-76.85],[246.65,54.8],[250.6,70.6]],width:1.3,loop:!1},{name:"环湖西路回",points:[[247.4,71.4],[243.35,55.2],[243.35,-77.15],[250.23,-114.06],[244.56,-165.82]],width:1.3,loop:!1},{name:"东苑餐厅出",points:[[96,168.4],[173.98,168.4],[245.96,166.5]],width:1.3,loop:!1},{name:"东苑餐厅回",points:[[246.04,169.7],[174.02,171.6],[96,171.6]],width:1.3,loop:!1},{name:"东苑北街出",points:[[368.97,165.15],[453.94,163.4],[502.7,160.71],[506.09,159.61],[507.81,157.66],[512.4,145.7],[512.4,96]],width:1.3,loop:!1},{name:"东苑北街回",points:[[515.6,96],[515.6,146.3],[510.59,159.34],[507.91,162.39],[503.3,163.89],[454.06,166.6],[369.03,168.35]],width:1.3,loop:!1},{name:"立新楼出",points:[[88.77,-74.93],[105.88,-77.55],[219,-77.55]],width:1.3,loop:!1},{name:"立新楼回",points:[[219,-74.45],[106.12,-74.45],[89.23,-71.87]],width:1.3,loop:!1},{name:"运动场出",points:[[401.57,51.77],[407.57,13.73],[420.6,-45.36],[426.62,-65.46],[429.54,-73.52],[432.7,-81.41],[433.83,-87.3],[437.57,-103.27],[444.57,-151.26],[452.58,-187.31]],width:1.3,loop:!1},{name:"运动场回",points:[[455.42,-186.69],[447.43,-150.74],[440.43,-102.73],[436.67,-86.7],[435.5,-80.59],[432.26,-72.48],[429.38,-64.54],[423.4,-44.64],[410.43,14.27],[404.43,52.23]],width:1.3,loop:!1},{name:"操场东路",points:[[554.6,65],[562,17],[562,-49],[556,-56.7]],width:1.55,loop:!1},{name:"宿舍内环",points:[[175,205],[181,205.5],[211,214.8],[238,225.8],[241,228.5],[241.4,232],[239,253],[238,256],[235,256.5],[209,247],[174,231],[160,226.8],[157.6,225],[157.1,222],[155.1,210],[155.5,207],[159,205]],width:1.3,loop:!0},{name:"美食街",points:[[250,-177.6],[298,-164],[349,-156],[365,-152.3],[382,-146],[438,-116]],width:1.3,loop:!1}];var Hi=Math.PI,so=Math.random,Ln=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y),uc=(r,t,e)=>r+yt(t-r,-e,e),Rh=new WeakMap,Ch=Ah.map((r,t)=>({...r,points:r.points.map(([e,n])=>[t<2&&e===12?11.6:e,n])})),fc=Ch.map((r,t)=>{let e=0,n=r.loop?[...r.points,r.points[0]]:[...r.points],i=!r.loop&&t<18?t^1:null,s=0;if(i!==null){let[a,l]=n.at(-1),[c,u]=Ch[i].points[0],h=(a-c)/2,d=(l-u)/2,f=a-h,p=l-d;for(let g=1;g<=14;g++){let x=g*Hi/14,_=Math.cos(x),v=Math.sin(x);n.push([f+h*_-d*v,p+h*v+d*_])}s=Hi*Math.hypot(h,d)}let o=n.slice(1).map(([a,l],c)=>{let[u,h]=n[c],d=Math.hypot(a-u,l-h),f=Math.atan2(l-h,a-u);return e+=d,{x:u,y:h,start:e-d,end:e,yaw:f}});return{id:t,length:e,legs:o,loop:r.loop,next:i,turn:s}});function Ih(r,t){let e=r.legs.find(i=>i.end>=t)||r.legs.at(-1),n=t-e.start;return{x:e.x+Math.cos(e.yaw)*n,y:e.y+Math.sin(e.yaw)*n,yaw:e.yaw}}function ro(r,t,e,n,i){let s=r==="car";return{kind:r,x:t,y:e,yaw:n,variant:i,speed:0,steer:0,spin:0,braking:!1,driver:!1,dead:!1,stuck:0,life:55,wait:0,lateral:0,omega:0,pitch:0,roll:0,bounce:0,vz:0,impact:0,bent:0,mass:s?1250:168,invI:s?1/2150:1/56,half:s?1.29:.59,radius:s?.87:.29}}function jm(r,t){if(r.parkingCleared||!t.length)return;let e=new Set;for(let n of t)for(let[i,s]of n.poses)for(let o of r._near(i,s)){let a=r.polys[o];if(a.length!==4||!o||r.permanent?.has(o))continue;let l=0,c=0;for(let[u,h]of a)l+=u/4,c+=h/4;Math.hypot(i-l,s-c)<.008&&e.add(o)}for(let n=0;n<r.grid.length;n++)r.grid[n]&&(r.grid[n]=r.grid[n].filter(i=>!e.has(i)));r.parkingCleared=e.size}function Gi(r){let t=Math.cos(r.yaw),e=Math.sin(r.yaw);return[t*r.speed-e*r.lateral,e*r.speed+t*r.lateral]}function Dh(r,t,e){let n=Math.cos(r.yaw),i=Math.sin(r.yaw);r.speed=t*n+e*i,r.lateral=e*n-t*i}function Ph(r,t,e,n,i){let[s,o]=Gi(r);Dh(r,s+n/r.mass,o+i/r.mass),r.omega=yt(r.omega+((t-r.x)*i-(e-r.y)*n)*r.invI,-6,6)}function Dn(r,t,e){let n=Math.cos(r.yaw),i=Math.sin(r.yaw),s=yt((t-r.x)*n+(e-r.y)*i,-r.half,r.half);return[r.x+s*n,r.y+s*i]}function Qm(r,t){let e=r.radius+t.radius;if(Math.abs(r.x-t.x)>e+r.half+t.half||Math.abs(r.y-t.y)>e+r.half+t.half)return;let[n,i]=Dn(t,r.x,r.y),[s,o]=Dn(r,n,i),[a,l]=Dn(t,s,o);[s,o]=Dn(r,a,l);let c=a-s,u=l-o,h=Math.hypot(c,u);if(h>=e)return;let d=h>.001?c/h:Math.cos(r.yaw),f=h>.001?u/h:Math.sin(r.yaw);return{nx:d,ny:f,x:s+r.radius*d,y:o+r.radius*f,depth:e-h}}function Lh(r,t,e){let{nx:n,ny:i,x:s,y:o}=e,[a,l]=Gi(r),[c,u]=t?Gi(t):[0,0],h=s-r.x,d=o-r.y,f=t?s-t.x:0,p=t?o-t.y:0,g=a-r.omega*d-c+(t?.omega||0)*p,x=l+r.omega*h-u-(t?.omega||0)*f,_=g*n+x*i;if(_<=0)return 0;let v=1/r.mass+(t?1/t.mass:0),m=(M,T)=>v+(h*T-d*M)**2*r.invI+(f*T-p*M)**2*(t?.invI||0),y=(_>2?1.27:1.01)*_/m(n,i),b=yt((x*n-g*i)/m(-i,n),-.38*y,.38*y),R=n*y-i*b,E=i*y+n*b;return Ph(r,s,o,-R,-E),t&&Ph(t,s,o,R,E),_}var oo=class{constructor(t,e=!1){this.g=t,this.cars=[],this.ride=null,this.serial=0,this.timer=0,this.parkedOnly=e,this.personal=ro("bike",12.45,-4.76,0,0),this.personal.own=!0,e||this.cars.push(this.personal);let n=t.parking||[];jm(t.nav,n);let i=Rh.get(t.nav);if(i){this.serial=i.serial;for(let s of i.spots)this.cars.push({...s})}else for(let s of n){let o=s.name.startsWith("停车场车辆");for(let[a,l,,c,u=1]of s.poses){let h=c*Hi/180;for(let d=o?0:-2;d<=(o?0:2);d++){let f=d*1.06*u,p=ro(o?"car":"bike",a+f*Math.cos(h),l+f*Math.sin(h),o?h:h-Hi/2,o?+s.name.at(-1):1+this.serial++%6);if(!this.clearBay(p,p.x,p.y)){let g=!1;for(let x of[.25,-.25,.5,-.5,.8,-.8,1.15,-1.15,1.6,-1.6,2,-2,2.6,-2.6,3,-3,3.5,-3.5]){let _=p.x+x*Math.cos(p.yaw),v=p.y+x*Math.sin(p.yaw);if(this.clearBay(p,_,v)){g=!0,p.x=_,p.y=v;break}}if(!g)for(let x of[1.5,-1.5,2.1,-2.1,3,-3]){let _=p.x-x*Math.sin(p.yaw),v=p.y+x*Math.cos(p.yaw);if(this.clearBay(p,_,v)&&!this.cars.some(m=>this.inside(m,_,v))){g=!0,p.x=_,p.y=v;break}}if(!g)continue}p.parked=!0,p.life=1/0,this.cars.push(p)}}}if(!i&&n.length&&Rh.set(t.nav,{serial:this.serial,spots:this.cars.filter(s=>s.parked).map(s=>({...s}))}),!e)for(let s of fc){let o=Math.ceil(s.length/54);for(let a=0;a<o;a++){let l=s.id===0?12+a*52:s.id===1?s.length-23-a*54:(a+.36+so()*.32)*s.length/o;l<0||l>s.length-4||this.add(s,l,s.id===19||a%2===s.id%2?"bike":"car")}}}clearBay(t,e,n){return this.fits(t,e,n,t.yaw)?[1,-1].some(i=>{let s=Math.cos(t.yaw)*i,o=Math.sin(t.yaw)*i;for(let a of[.24,.57,.94,1.29])if(!this.fits(t,e+s*a,n+o*a,t.yaw))return!1;return!0}):!1}add(t,e,n){let i=Ih(t,e);if(Ln(this.g.player,i)<8||this.cars.some(o=>Ln(o,i)<(o.parked?2.8:6)))return!1;let s=ro(n,i.x,i.y,i.yaw,1+this.serial++%6);return Object.assign(s,{lane:t,s:e,driver:!0,cruise:n==="bike"?5+so()*2.1:8+so()*3,speed:4.8}),this.cars.push(s),!0}closest(){if(this.ride)return this.ride;let t=this.g,e=t.player;if(t.rooms?.active)return null;let n=null,i=1/0;for(let s of this.cars){if(s.dead||s.fly||Math.abs(s.x-e.x)>5||Math.abs(s.y-e.y)>5)continue;let[o,a]=Dn(s,e.x,e.y),l=Math.hypot(o-e.x,a-e.y)-s.radius,c=Ln(s,e),u=l+.18*c-(s.own?.32:0);u>=i||l>2.45||!t.route.clear(e.x,e.y,s.x,s.y)&&!t.route.clear(e.x,e.y,o,a)||(n=s,i=u)}return n}side(t){let e;for(let n of[1.62,2.35,2.85,3.25,4])for(let i of[1,-1,1.6,-1.6,0,2]){let s=t.x+n*Math.cos(t.yaw+i*Hi/2),o=t.y+n*Math.sin(t.yaw+i*Hi/2);if(!(!this.g.nav.canStand([s,o])||!this.g.route.clear(t.x,t.y,s,o))&&(e??=[s,o],!this.cars.some(a=>!a.dead&&!a.fly&&Math.abs(a.x-s)<2.7&&Math.abs(a.y-o)<2.7&&this.inside(a,s,o))))return[s,o]}return e||[t.x,t.y]}summon(){let t=this.personal,e=this.g,n=e.player;if(this.ride||this.parkedOnly||e.rooms?.active)return;let i,s;for(let o=0;o<24&&([i,s]=e.nearby(n,1.7,2.15,e.yaw-.64+o*.76),!(this.fits(t,i,s,e.yaw)&&e.route.clear(n.x,n.y,i,s)&&!this.cars.some(a=>a!==t&&!a.dead&&Ln(a,{x:i,y:s})<(a.kind==="car"?2.65:1.25))));o++);Object.assign(t,ro("bike",i,s,e.yaw,0),{own:!0,fly:0,parked:!1}),this.cars.includes(t)||this.cars.push(t),e.notify("电瓶车已送达　·　G 骑行")}exit(t=!1){let e=this.ride;if(!e)return;let n=this.g,i=n.player;this.ride=null,e.steer=0,e.life=65,e.braking=!0,[i.x,i.y]=this.side(e),i.base=i.z=n.damage.floor(i.x,i.y),i.yaw=n.yaw,Bn(i),t||n.notify("已下车")}use(){if(this.ride)return this.exit(),!0;let t=this.closest(),e=this.g,n=e.player;if(!t)return e.notify(this.parkedOnly?"靠近车辆即可乘坐":"靠近车辆按 G　·　B 召回电瓶车"),!1;if(t.driver){let i=e.addBystander(...this.side(t),t.variant+3);i.anger=t.kind==="car"?11:7,i.activity="fight",t.driver=!1,e.crime(),e.alert(t,13),e.notify("抢车引起警觉　·　车主正在追赶")}return this.ride=t,t.lane=null,t.parked=!1,t.braking=!1,t.speed=yt(t.speed,-3,3),t.lateral=0,t.omega=0,n.x=t.x,n.y=t.y,n.yaw=e.yaw=t.yaw,e.pitch=-.17,Bn(n),n.punch=0,n.guard=!1,n.streak=0,n.base=n.z=e.damage.floor(n.x,n.y),!0}damage(t,e){for(let n of this.cars)n.dead||n===this.ride&&t===this.g.player||!e(n)||(n===this.ride&&this.exit(!0),n.dead=!0,t===this.g.player&&this.g.crime(),qc(this.g,n))}inside(t,e,n){let[i,s]=Dn(t,e,n);return Math.hypot(e-i,n-s)<t.radius+.19}blocked(t,e,n){if(this.ride&&t===this.g.player||t.lift>.86||this.g.rooms?.active)return!1;for(let i of this.cars){if(i.dead||i.fly||Math.abs(i.x-e)>2.6||Math.abs(i.y-n)>2.6)continue;let[s,o]=Dn(i,e,n),a=Math.hypot(e-s,n-o);if(a>=i.radius+.19)continue;let[l,c]=Dn(i,t.x,t.y);if(a<Math.hypot(t.x-l,t.y-c))return!0}return!1}wall(t,e,n,i){let s=t.kind==="car",o=s?1.77:.55,a=s?.54:0,l=Math.cos(i),c=Math.sin(i);for(let u of[-o,o,0])for(let h of s?[-a,a,0]:[0]){let d=e+l*u-c*h,f=n+c*u+l*h,p=this.g.nav._contact(d,f);if(p)return{x:d,y:f,nx:-p.nx,ny:-p.ny}}return null}fits(t,e,n,i){return!this.wall(t,e,n,i)}jolt(t,e,n,i){if(e<1)return;let s=this.g,o=t.kind==="car";t.impact=.38,t.bent=Math.min(1,t.bent+Math.max(0,e-4)*.045),t.vz=Math.max(t.vz,Math.min(o?1.05:2.6,e*(o?.075:.19))),t.pitch=yt(t.pitch+(t.x-n)*Math.cos(t.yaw)*e*.007+(t.y-i)*Math.sin(t.yaw)*e*.007,-.15,.15),t.roll=yt(t.roll+((t.y-i)*Math.cos(t.yaw)-(t.x-n)*Math.sin(t.yaw))*e*.014,-.29,.29),t===this.ride&&e>2.5&&(s.shake=Math.max(s.shake,Math.min(.45,.04+e*.019)),s.impact?.(Math.min(2,e*.12)),ut(s,"hit",{x:n,y:i,z:s.damage.floor(n,i)+.45},.9,.22))}collide(t,e){let n=Qm(t,e);if(!n)return;let i=Lh(t,e,n),{x:s,y:o,nx:a,ny:l,depth:c}=n;if(i>0){if(e.driver&&i>2){let p=this.g,g=p.addBystander(...this.side(e),e.variant+3);g.panic=4,i>5&&p.ragdolls?.add(g,a*i*.41,l*i*.41,3),e.driver=!1,e.lane=null,e.life=55}e.parked&&i>.3&&(e.parked=!1),i>2&&(t===this.ride||e===this.ride)&&this.g.crime(),this.jolt(t,i,s,o),this.jolt(e,i,s,o)}let u=e.mass/(t.mass+e.mass),h=Math.min(.235,c*.72),d=a*h,f=l*h;this.fits(t,t.x-d*u,t.y-f*u,t.yaw)&&(t.x-=d*u,t.y-=f*u),!e.driver&&this.fits(e,e.x+d*(1-u),e.y+f*(1-u),e.yaw)&&(e.x+=d*(1-u),e.y+=f*(1-u))}animateBody(t,e,n=0){let i=t.kind==="car",s=yt(t.steer*t.speed*(i?.011:-.057),i?-.102:-.39,i?.102:.39);t.roll+=(s-t.roll)*(1-Math.exp(-9*e)),t.pitch+=(yt(-n*.003,-.08,.075)-t.pitch)*(1-Math.exp(-10*e)),(t.bounce>0||t.vz>0)&&(t.vz-=16*e,t.bounce=Math.max(0,t.bounce+t.vz*e),t.bounce||(t.vz=t.vz<-1?-.23*t.vz:0)),t.impact=Math.max(0,t.impact-e)}free(t,e,n){let i=t.kind==="car",s=t===this.ride,o=s&&n.forward||0,a=s&&n.left||0,l=t.speed;t.braking=s&&(!!n.brake||o*t.speed<0);let c=i?n.run?29:20:n.run?15:10.8;t.speed=uc(t.speed,n.brake?0:o<0?-6:o*c,e*(t.braking?24:o?i?11:8:s?3.1:4.3)),t.steer=uc(t.steer,.55*a,e*3.8);let u=t.steer*yt(t.speed/(i?2.52:1.31),-3.67,3.67)/(1+Math.abs(t.speed)*.025);t.omega+=(u-t.omega)*(1-Math.exp(-(t.impact>0?3.8:i?9:14)*e)),this.animateBody(t,e,(t.speed-l)/e);let[h,d]=Gi(t),f=t.yaw+e*t.omega,p=t.x+h*e,g=t.y+d*e,x=this.wall(t,p,g,f);if(!x)t.x=p,t.y=g,t.yaw=f,Dh(t,h,d);else{this.jolt(t,Lh(t,null,x),x.x,x.y);let[b,R]=Gi(t),E=Math.max(0,b*x.nx+R*x.ny),M=(b-E*x.nx)*e,T=(R-E*x.ny)*e;this.fits(t,t.x+M,t.y+T,t.yaw)&&(t.x+=M,t.y+=T),t.omega*=.56}let _=t.impact>0?3.35:t.braking?3.85:i?8.3:13;t.lateral*=Math.exp(-_*e),!o&&Math.abs(t.speed)<.01&&(t.speed=0),Math.abs(t.lateral)<.01&&(t.lateral=0),Math.abs(t.omega)<.003&&(t.omega=0);for(let b of this.cars)b!==t&&!b.dead&&!b.fly&&b!==this.ride&&this.collide(t,b);if(!s)return;let v=this.g,m=v.player;n.look||(v.yaw+=Math.atan2(Math.sin(t.yaw-v.yaw),Math.cos(t.yaw-v.yaw))*(1-Math.exp(-6*e))),m.x=t.x,m.y=t.y,m.yaw=t.yaw;let y=Math.hypot(t.speed,t.lateral);if(!(y<3))for(let b of v.entities){if(b===m||b.hp<=0||b.inv>0||b.ragTime>0||b.master===m||Ln(t,b)>2.8||!this.inside(t,b.x,b.y))continue;let[R,E]=Gi(t),M=Math.min(.9,14/y);Ne(v,b,Math.round(y*(i?3:1.8)),m),b.inv=.86,v.ragdolls?v.ragdolls.add(b,R*M,E*M,Math.min(6.55,.32*y+1.1)):v.move(b,.075*R,.075*E),v.alert(b,14),t.speed*=i?.89:.69,v.shake=.17,v.impact?.(1.1)}}drive(t,e={}){this.ride&&t>0&&this.free(this.ride,t,e)}update(t,e={}){let n=this.g,i=n.player;if(!(!(t>0)||n.rooms?.active)){this.ride&&this.drive(t,e);for(let s of this.cars){if(s.dead)continue;if(s.spin+=s.speed*t/(s.kind==="car"?.33:.285),!s.driver){!s.own&&s!==this.ride&&Number.isFinite(s.life)&&(s.life-=t)<0&&Ln(i,s)>46?s.dead=!0:s!==this.ride&&!s.fly&&(s.speed||s.lateral||s.omega||s.bounce||s.vz||s.impact)&&this.free(s,t,{});continue}let o=Ln(s,i)<64,a=Math.cos(s.yaw),l=Math.sin(s.yaw),c=s.cruise;if(s.lane.turn&&(c=Math.min(c,2.55+Math.max(0,s.lane.length-s.lane.turn-s.s)*1.4)),o){let d=(f,p)=>{let g=f.x-s.x,x=f.y-s.y,_=g*a+x*l;_>0&&_<14&&Math.abs(g*l-x*a)<(s.kind==="car"?1.32:.83)&&(c=Math.min(c,Math.max(0,(_-p)*1.5)))};this.ride||d(i,s.kind==="car"?3.1:1.85);for(let f of this.cars)f!==s&&!f.dead&&d(f,(s.kind==="car"?2.2:1.23)+(f.kind==="car"?2.3:1.2));for(let f of n.entities)f!==i&&f.hp>0&&d(f,s.kind==="car"?2.65:1.35)}if(s.braking=c<s.speed-.2,s.speed=uc(s.speed,c,t*(s.braking?14:4)),s.stuck=s.speed<.25?s.stuck+t:0,s.stuck>14&&Ln(s,i)>25){s.dead=!0;continue}if(s.s+=t*s.speed,s.s>=s.lane.length)if(s.lane.loop)s.s%=s.lane.length;else if(s.lane.next!==null)s.s-=s.lane.length,s.lane=fc[s.lane.next];else{o?(s.driver=!1,s.lane=null,s.speed=0,s.life=15,n.addBystander(...this.side(s),s.variant)):s.dead=!0;continue}let u=Ih(s.lane,s.s);s.x=u.x,s.y=u.y,this.animateBody(s,t);let h=Math.atan2(Math.sin(u.yaw-s.yaw),Math.cos(u.yaw-s.yaw));s.steer=yt(h,-.45,.45),s.yaw+=yt(h,-4*t,4*t)}if(this.cars=this.cars.filter(s=>!s.dead),!(this.parkedOnly||(this.timer-=t)>0)){this.timer=1.8;for(let s of fc){if(this.cars.filter(l=>l.lane===s).length>=Math.ceil(s.length/52))continue;let a=s.id===19||so()<.52?"bike":"car";if(!this.add(s,0,a)){for(let l of[19,38,74,122])if(l<s.length-8&&this.add(s,l,a))break}}}}}};var Uh=Math.PI*2,ao=(r,t,e)=>r<t?t:r>e?e:r,Fh=r=>Math.atan2(Math.sin(r),Math.cos(r));function t1(r,t,e,n){if(!r.nav.canStand([e,n]))return!1;for(let i=1;i<=3;i++){let s=i/4;if(!r.nav.canStand([t.x+(e-t.x)*s,t.y+(n-t.y)*s]))return!1}return!0}function Ls(r,t,e,n,i){for(let s=0;s<12;s++){let o;n!==void 0?o=Math.atan2(t.y-i,t.x-n)+(Math.random()-.5)*1.5:Math.hypot(t.x-t.home[0],t.y-t.home[1])>30||Math.random()<.45?o=Math.atan2(t.home[1]-t.y,t.home[0]-t.x)+(Math.random()-.5)*1.6:o=Math.random()*Uh;let a=6+Math.random()*16,l=t.x+Math.cos(o)*a,c=t.y+Math.sin(o)*a;if(t1(r,t,l,c))return e.tx=l,e.ty=c,!0}if(n!==void 0){let s=Math.atan2(t.y-i,t.x-n);e.tx=t.x+6*Math.cos(s),e.ty=t.y+6*Math.sin(s)}return!1}function e1(r,t,e){let n=0,i=0,s=!1,o=r.traffic&&r.traffic.cars;if(!o)return{ax:n,ay:i,stop:s};for(let a of o){if(a.dead||!a.speed||Math.abs(a.x-t.x)>18||Math.abs(a.y-t.y)>18)continue;let l=Math.cos(a.yaw),c=Math.sin(a.yaw),u=-c,h=l,d=t.x-a.x,f=t.y-a.y,p=d*l+f*c,g=a.kind==="bike",x=g?.7:1.3;if(p<-2||p>(g?9:15))continue;let _=d*u+f*h;if(Math.abs(_)>x+2.6)continue;let v=p/Math.max(a.speed,.6);if(v>2.4)continue;let m=1-v/2.4,y=_>=0?1:-1;Math.abs(_)<.12&&(y=e.cside||(e.cside=Math.random()<.5?1:-1)),n+=u*y*m*3,i+=h*y*m*3,v<.55&&Math.abs(_)<x+.35&&(s=!0)}return{ax:n,ay:i,stop:s}}function dc(r,t,e,n,i,s,o){let a=Math.hypot(n,i);if(a<1e-4)return 0;n/=a,i/=a;let l=e1(r,t,e),c,u;l.stop?(c=l.ax,u=l.ay):(c=n+l.ax,u=i+l.ay);for(let x of r.entities){if(x===t||x.hp<=0||Math.abs(x.x-t.x)>1.1||Math.abs(x.y-t.y)>1.1)continue;let _=x.x-t.x,v=x.y-t.y,m=Math.hypot(_,v);if(m<.02||m>1.1)continue;let y=(1.1-m)*1.45/m,b=(n*v-i*_>0?1:-1)*.48;c+=(-_+b*v)*y,u+=(-v-b*_)*y}let h=Math.hypot(c,u);if(h<.05)return 0;c/=h,u/=h;let d=null;for(let x of[0,.65,-.65,1.25,-1.25]){let _=Math.cos(x),v=Math.sin(x),m=c*_-u*v,y=c*v+u*_;if(r.nav.canStand([t.x+m*s*o,t.y+y*s*o])){d=[m,y];break}}if(!d)return e.stuck=(e.stuck||0)+o,e.stuck>.4&&(e.stuck=0,e.tx=null),0;let f=d[0],p=d[1];t.yaw+=ao(Fh(Math.atan2(p,f)-t.yaw),-9*o,9*o);let g=r.move(t,f*s*o,p*s*o);return g<s*o*.4?(e.stuck=(e.stuck||0)+o,e.stuck>.5&&(e.stuck=0,e.tx=null)):e.stuck=0,g}function n1(r,t,e){let n=t.variant%6,i=ao(.14+(n===2||n===0?.14:n===5?-.08:0),.05,.34),s=Math.random();s<.5&&Ls(r,t,e)?(e.act="walk",e.timer=4+Math.random()*8):s<.5+i?(e.act="phone",e.timer=3+Math.random()*5):s<.63+i?(e.act="look",e.timer=2+Math.random()*3,e.lookBase=t.yaw,e.lookPhase=Math.random()*Uh):(e.act="idle",e.timer=1+Math.random()*2.5),t.activity=e.act}function Nh(r,t,e){e=ao(e>0?e:.016,.001,.1);let n=t.brain||(t.brain={timer:0,act:"idle",stuck:0}),i=r.player,s=i.x-t.x,o=i.y-t.y,a=Math.hypot(s,o);if(t.anger>0){if(t.hp>0&&a<65){t.activity="fight",t.yaw+=ao(Fh(Math.atan2(o,s)-t.yaw),-6*e,6*e),r.meleeEnemy(t,e),t.anger=Math.max(0,t.anger-e),t.anger<=0&&(t.panic=Math.max(t.panic,4),n.fttl=0,n.timer=0);return}t.anger=Math.max(0,t.anger-e)}if(a>65){t.panic>0&&(t.panic=Math.max(0,t.panic-e)),n.timer=0;return}let l=.95+.15*(t.variant%6);if(t.panic>0){t.panic=Math.max(0,t.panic-e),t.activity="run",n.fttl=(n.fttl||0)-e,(n.fttl<=0||n.tx==null||Math.hypot(n.tx-t.x,n.ty-t.y)<1.2)&&(Ls(r,t,n,i.x,i.y),n.fttl=2+Math.random()*2),dc(r,t,n,n.tx-t.x,n.ty-t.y,2.5+.12*(t.variant%5),e);return}if(r.wanted>=3&&a<10+(r.wanted-3)*4){let u=r.wanted>=4&&a<14;t.activity=u?"run":"walk",n.fttl=(n.fttl||0)-e,(n.fttl<=0||n.tx==null||Math.hypot(n.tx-t.x,n.ty-t.y)<1.2)&&(Ls(r,t,n,i.x,i.y),n.fttl=2+Math.random()*2),dc(r,t,n,n.tx-t.x,n.ty-t.y,u?2.1:1.35,e),n.timer=0;return}let c=n.act==="walk"&&(n.tx==null||Math.hypot(n.tx-t.x,n.ty-t.y)<.9);if(n.timer-=e,(n.timer<=0||c)&&(c&&n.timer>0&&n.tx!=null?Ls(r,t,n)||(n.act="idle",n.timer=1+Math.random()*2,t.activity="idle"):n1(r,t,n)),n.act==="walk"){if(t.activity="walk",n.tx==null&&!Ls(r,t,n)){n.timer=0;return}dc(r,t,n,n.tx-t.x,n.ty-t.y,l,e)}else n.act==="phone"?(t.activity="phone",t.yaw+=Math.sin((r.time||0)*.8+(n.lookPhase||0))*.2*e):n.act==="look"?(t.activity="look",t.yaw=n.lookBase+Math.sin((r.time||0)*1.2+(n.lookPhase||0))*1.1):t.activity="idle"}var co=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y),i1=["刺拳","直拳","摆拳","上勾拳"];function kh(r,t){let e=r.player;t&&!e.guard&&(e.parry=.24,e.punch=0),e.guard=t}function Oh(r,t,e,n,i){let s=r.player;if(t.hp<=0||t.inv>0)return;let o=Math.atan2(t.y-s.y,t.x-s.x);s.yaw=o,Ne(r,t,e,s),s.refund=Math.min(15,100-Math.floor(s.energy)),s.energy=Math.min(100,s.energy+15),s.streak=s.chainTime>0?s.streak+1:1,s.chainTime=1.26,s.lastMove=n,r.shake=i>1?.24:.113,r.impact?.(i>1?1.5:.72),r.alert(t,12),t.windup=0,t.type==="npc"&&r.mode===1&&t.hp>0&&(t.variant%3||t.anger>0?t.anger=8:t.panic=6),i>=1&&(t.stun=.62,t.punch=0,ut(r,"hit",{x:t.x,y:t.y,z:t.z+1.12},1.75,.3)),t.vx=Math.cos(o)*i*7,t.vy=Math.sin(o)*i*7,r.stopTime=i>1?.064:.034,ut(r,"punch",{x:t.x,y:t.y,z:t.z+1.26},i>=1?1.8:1,.24,o),i>1&&t.hp>0&&!t.boss&&r.ragdolls.add(t,t.vx*.6,t.vy*.6,3.7)}function Bh(r,t=!1){let e=r.player;if(r.traffic?.ride||e.wait>0||e.guard)return;e.parry=0;let n=e.chainTime>0?e.streak%4:0,i=t||n===3;e.wait=t?.53:i?.444:.252,e.punch=1,e.yaw=r.yaw,e.swing=t?4:n;let s=null,o=t?2.99:2.77;for(let a of r.entities){if(a===e||a.master===e||a.hp<=0||co(a,e)>=o||Math.abs(e.z-a.z)>2.25)continue;((a.x-e.x)*Math.cos(r.yaw)+(a.y-e.y)*Math.sin(r.yaw)>-.1||co(a,e)<1.45)&&r.route.clear(e.x,e.y,a.x,a.y)&&(s=a,o=co(a,e))}if(s){if(o>1.42){let l=Math.min(3.1,(o-1.42)*5)/o;e.vx=(s.x-e.x)*l,e.vy=(s.y-e.y)*l}let a=t?31+n*7:[13,15,18,31][n];Oh(r,s,Math.round(a*(r.powered?1.16:1)),t?n?"终结重拳":"蓄力重拳":i1[n],i?2.45:.19);return}for(let a=.48;a<2.4;a+=.24){let l=e.x+a*Math.cos(r.yaw),c=e.y+a*Math.sin(r.yaw);if(!r.nav.canStand([l,c])&&r.nav._near(l,c).some(u=>!r.nav.permanent.has(u)&&r.nav._closest(l,c,r.nav.polys[u]).d<.44)){Ee(r,e,l,c,t?2.5:1.65),ut(r,"hit",{x:l,y:c,z:e.z+1},1,.35);break}}}function zh(r,t,e){let n=r.player,i=co(t,n),s=t.type==="beast"?2.3:r.traffic?.ride?.kind==="car"?2.5:1.58;if(!(i>80)){if(t.windup>0){if(t.windup-=e,t.windup>0||(t.punch=1,t.wait=1.08+Math.random()*.6,i>s+.47||n.inv>0||!r.route.clear(t.x,t.y,n.x,n.y)))return;let o=t.type==="beast"?34:t.type==="npc"?6:8;n.parry>0&&!r.traffic?.ride?(n.swing=5,n.punch=1,n.inv=.45,n.parry=0,n.wait=.23,Oh(r,t,44,"精准防反",2.75),r.flash=.14,ut(r,"burst",{x:n.x,y:n.y,z:n.z+1},2.4,.32)):n.guard?(Ne(r,n,Math.ceil(o*.18),t),r.red=.06,n.hit=.16,r.blockTime=.58,r.impact?.(.52)):(Ne(r,n,o,t),n.chainTime=0,n.streak=0,r.impact?.(.84));return}if(i>s){r.pursue(t,n,t.type==="guard"?4.6+r.wanted*.28:t.type==="beast"?9:4.4,e);return}t.wait<=0&&r.route.clear(t.x,t.y,n.x,n.y)&&(t.windup=t.type==="beast"?.6:.41,t.yaw=Math.atan2(n.y-t.y,n.x-t.x))}}var lo=class{constructor({boundary:t,obstacles:e=[]},n=.36){this.r=n,this.polys=[t,...e],this.solid=[!1,...e.map(()=>!0)];let i=1/0,s=1/0,o=-1/0,a=-1/0;for(let c of this.polys)for(let[u,h]of c)u<i&&(i=u),u>o&&(o=u),h<s&&(s=h),h>a&&(a=h);let l=n*2;this.minX=i-l,this.minY=s-l,this.cell=4,(o-i)*(a-s)>1e7&&(this.cell=Math.max(4,Math.sqrt((o-i)*(a-s)/4e3))),this.gw=Math.ceil((o+l-this.minX)/this.cell),this.gh=Math.ceil((a+l-this.minY)/this.cell),this.grid=new Array(this.gw*this.gh).fill(null);for(let c=0;c<this.polys.length;c++){let u=this.polys[c],h=1/0,d=1/0,f=-1/0,p=-1/0;for(let[m,y]of u)m<h&&(h=m),m>f&&(f=m),y<d&&(d=y),y>p&&(p=y);let g=Math.max(0,Math.floor((h-l-this.minX)/this.cell)),x=Math.max(0,Math.floor((d-l-this.minY)/this.cell)),_=Math.min(this.gw-1,Math.floor((f+l-this.minX)/this.cell)),v=Math.min(this.gh-1,Math.floor((p+l-this.minY)/this.cell));for(let m=x;m<=v;m++)for(let y=g;y<=_;y++){let b=m*this.gw+y;(this.grid[b]||(this.grid[b]=[])).push(c)}}}_near(t,e){let n=Math.floor((t-this.minX)/this.cell),i=Math.floor((e-this.minY)/this.cell),s=[0],o=new Set([0]),a=this.hole?.(t,e);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=n+c,h=i+l;if(u<0||h<0||u>=this.gw||h>=this.gh)continue;let d=this.grid[h*this.gw+u];if(d)for(let f of d)!o.has(f)&&(!a||this.permanent.has(f))&&(o.add(f),s.push(f))}return s}_pointInPoly(t,e,n){let i=!1;for(let s=0,o=n.length-1;s<n.length;o=s++){let a=n[s][1],l=n[o][1];a>e!=l>e&&t<(n[o][0]-n[s][0])*(e-a)/(l-a)+n[s][0]&&(i=!i)}return i}_closest(t,e,n){let i=1/0,s=0,o=0;for(let a=0,l=n.length-1;a<n.length;l=a++){let c=n[l][0],u=n[l][1],h=n[a][0],d=n[a][1],f=h-c,p=d-u,g=f*f+p*p,x=g?((t-c)*f+(e-u)*p)/g:0;x=x<0?0:x>1?1:x;let _=c+x*f,v=u+x*p,m=Math.hypot(t-_,e-v);m<i&&(i=m,s=_,o=v)}return{d:i,qx:s,qy:o}}canStand([t,e]){if(!Number.isFinite(t)||!Number.isFinite(e))return!1;for(let n of this._near(t,e)){let i=this.polys[n],s=this._pointInPoly(t,e,i);if(this.solid[n]){if(s)return!1}else if(!s)return!1;if(this._closest(t,e,i).d<this.r)return!1}return!0}_contact(t,e){let n=null,i=0;for(let s of this._near(t,e)){let o=this.polys[s],a=this.solid[s],l=this._pointInPoly(t,e,o),{d:c,qx:u,qy:h}=this._closest(t,e,o),d=-1,f,p;a?l?(d=1/0,f=(u-t)/(c||1e-9),p=(h-e)/(c||1e-9)):c<this.r&&(d=this.r-c,f=(t-u)/(c||1e-9),p=(e-h)/(c||1e-9)):l?c<this.r&&(d=this.r-c,f=(t-u)/(c||1e-9),p=(e-h)/(c||1e-9)):(d=1/0,f=(u-t)/(c||1e-9),p=(h-e)/(c||1e-9)),d>i&&(i=d,n={qx:u,qy:h,nx:f,ny:p})}return n}move([t,e],[n,i]){if(!this.canStand([t,e]))return[t,e];let s=Math.hypot(n,i);if(!s||!Number.isFinite(s))return[t,e];let o=Math.max(1,Math.ceil(s/(this.r*.5))),a=n/o,l=i/o,c=t,u=e;for(let h=0;h<o;h++){let d=c+a,f=u+l,p=!1;for(let g=0;g<8;g++){let x=this._contact(d,f);if(!x){p=!0;break}d=x.qx+x.nx*(this.r+1e-7),f=x.qy+x.ny*(this.r+1e-7)}if(!p)break;c=d,u=f}return[c,u]}};var Tt=704,Vt=640,ne=16,ie=224,Wi=(r,t)=>(t+ie)*Tt+r+ne;function pc(r,t,e){for(let n=-ie;n<Vt-ie;n++){let i=[];for(let s=0,o=t.length-1;s<t.length;o=s++){let[a,l]=t[o],[c,u]=t[s];l>n+.5!=u>n+.5&&i.push(a+(n+.5-l)*(c-a)/(u-l))}i.sort((s,o)=>s-o);for(let s=1;s<i.length;s+=2)r.fill(e,Wi(Math.max(-ne,Math.ceil(i[s-1]-.5)),n),Wi(Math.min(Tt-ne,Math.ceil(i[s]-.5)),n))}}var ho=class{constructor(t){this.nav=new lo(t,.34);let e=t.plan.filter(([i])=>i==="lake"||i==="pond").map(([,i])=>JSON.stringify(i));this.nav.permanent=new Set([0]),t.obstacles.forEach((i,s)=>{e.includes(JSON.stringify(i))&&this.nav.permanent.add(s+1)}),this.nav.hole=(i,s)=>this.open(i,s),this.weights=new Uint8Array(Tt*Vt),this.cells=new Uint8Array(Tt*Vt),pc(this.weights,t.boundary,1);let n=new Uint8Array(Tt*Vt);for(let[i,s]of t.plan)["building","dorm","residence","feature"].includes(i)&&pc(n,s,1),(i==="lake"||i==="pond")&&pc(this.weights,s,0);this.total=0;for(let i=0;i<this.weights.length;i++)this.weights[i]&&n[i]&&(this.weights[i]=4),this.total+=this.weights[i];this.reset()}reset(){this.cells.fill(0),this.score=this.playerScore=0,this.version=(this.version||0)+1,this.epoch=(this.epoch||0)+1,this.hits=[],this.dirtyRect=[0,0,Tt,Vt],this.gpuRect=[0,0,Tt,Vt]}open(t,e){return this.has(t,e)&&this.cells[Wi(Math.floor(t),Math.floor(e))]>=100}mark(t,e,n,i){for(let s of["dirtyRect","gpuRect"]){let o=this[s];this[s]=o?[Math.min(o[0],t),Math.min(o[1],e),Math.max(o[2],n),Math.max(o[3],i)]:[t,e,n,i]}}has(t,e){return t>=-ne&&t<Tt-ne&&e>=-ie&&e<Vt-ie&&!!this.cells[Wi(Math.floor(t),Math.floor(e))]}get percent(){return this.score*100/this.total}get personal(){return this.playerScore*100/this.total}building(t,e){return t>=-ne&&t<Tt-ne&&e>=-ie&&e<Vt-ie&&this.weights[Wi(Math.floor(t),Math.floor(e))]===4}floor(t,e){return this.open(t,e)?0:oh(t,e)}strike(t,e,n,i=t,s=e,o=!0,a=1,l=null){let c=0,u=!1,h=i-t,d=s-e,f=h*h+d*d||1,p=Math.max(-ne,Math.floor(Math.min(t,i)-n)),g=Math.min(Tt-ne,Math.ceil(Math.max(t,i)+n)),x=Math.max(-ie,Math.floor(Math.min(e,s)-n)),_=Math.min(Vt-ie,Math.ceil(Math.max(e,s)+n));for(let v=x;v<_;v++)for(let m=p;m<g;m++){let y=Wi(m,v);if(!this.weights[y]||this.cells[y]>=100)continue;let b=m+.5-t,R=v+.5-e,E=Math.min(1,Math.max(0,(b*h+R*d)/f));if((b-E*h)**2+(R-E*d)**2>n*n)continue;let M=a===3?32:a===4?64:a===2?255:128;this.cells[y]>=M||(this.cells[y]||(c+=this.weights[y]),this.cells[y]=M,u=!0)}return u&&(this.version++,this.score+=c,o&&(this.playerScore+=c),this.mark(p+ne,x+ie,g+ne,_+ie)),(u||a===3)&&n>=2.9&&(this.hits.length>=96&&this.hits.shift(),this.hits.push({x:t,y:e,r:n,bx:i,by:s,style:a,yaw:Math.atan2(d,h),...l})),c}};var s1=1.5*Math.SQRT2,r1=.45;function Vh(r,t,e,n){let i=Math.abs(e-r),s=Math.abs(n-t);return Math.max(i,s)+(Math.SQRT2-1)*Math.min(i,s)}var mc=class{constructor(){this.a=[]}get size(){return this.a.length}push(t){let e=this.a,n=e.length;for(e.push(t);n>0;){let i=n-1>>1;if(this._less(e[i],e[n]))break;let s=e[i];e[i]=e[n],e[n]=s,n=i}}pop(){let t=this.a;if(t.length===0)return null;let e=t[0],n=t.pop();if(t.length>0){t[0]=n;let i=t.length,s=0;for(;;){let o=2*s+1,a=o+1,l=s;if(o<i&&this._less(t[o],t[l])&&(l=o),a<i&&this._less(t[a],t[l])&&(l=a),l===s)break;let c=t[s];t[s]=t[l],t[l]=c,s=l}}return e}_less(t,e){return t.f!==e.f?t.f<e.f:t.h<e.h}},uo=class{constructor(t){this.canStand=t}clear(t,e,n,i){let s=this.canStand,o=n-t,a=i-e,l=Math.hypot(o,a);if(l===0)return!!s(t,e);if(!s(t,e))return!1;let c=Math.max(1,Math.ceil(l/r1));for(let u=1;u<=c;u++){let h=u/c;if(!s(t+o*h,e+a*h))return!1}return!0}find(t,e,n,i,s=1400){if(t===n&&e===i)return[];if(this.clear(t,e,n,i))return[[n,i]];let o=Number.isFinite(s)?Math.floor(s):1400;if(o<=0)return[];let a=this.canStand;if(!a(t,e)||!a(n,i))return[];let l={i:0,j:0,x:t,y:e,g:0,h:Vh(t,e,n,i),f:0,parent:null,key:"0,0"};l.f=l.h;let c=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],u=new mc,h=new Map,d=new Set;u.push(l),h.set(l.key,l);let f=l,p=Math.hypot(n-t,i-e),g=0;for(;u.size>0&&g<o;){let _=u.pop();if(!_)break;let v=_.key;if(!d.has(v)&&h.get(v)===_){if(d.add(v),g++,this.clear(_.x,_.y,n,i)){let m=this._reconstruct(_);return m.push([n,i]),m=this._smooth(m),m.slice(1)}for(let m=0;m<8;m++){let y=c[m][0],b=c[m][1],R=_.i+y,E=_.j+b,M=R+","+E;if(d.has(M))continue;let T=t+R*1.5,S=e+E*1.5;if(!a(T,S))continue;let w=y!==0&&b!==0;if(w&&(!a(t+R*1.5,e+_.j*1.5)||!a(t+_.i*1.5,e+E*1.5))||!this.clear(_.x,_.y,T,S))continue;let P=_.g+(w?s1:1.5),D=h.get(M);if(D&&P>=D.g)continue;let A=Vh(T,S,n,i),I={i:R,j:E,x:T,y:S,g:P,h:A,f:P+A,parent:_,key:M};h.set(M,I),u.push(I);let L=Math.hypot(n-T,i-S);L<p&&(p=L,f=I)}}}let x=this._reconstruct(f);return x=this._smooth(x),x.slice(1)}_reconstruct(t){let e=[],n=t;for(;n;)e.push([n.x,n.y]),n=n.parent;return e.reverse(),e}_smooth(t){if(t.length<=2)return t;let e=[t[0]],n=0;for(;n<t.length-1;){let i=t.length-1;for(;i>n+1&&!this.clear(t[n][0],t[n][1],t[i][0],t[i][1]);)i--;e.push(t[i]),n=i}return e}};var We={student:"新生",flux:"5t5",ember:"宿摊",guard:"校卫",beast:"熔岩巨像",npc:"同学"},gc={flux:["苍","赫","茈"],ember:["解","伏魔御厨子","灶开"]},Hh=["夏青","周棠","阿澈","林禾","叶晓","方圆","小鹿","小满","肖乐","陈安","许星","秋白"],Ge=Math.random,Ds=Math.PI,lt=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y);function Un(r,t,e,n=0){let i=r==="guard"?76:r==="npc"?68:r==="beast"?280:100;return{type:r,x:t,y:e,z:0,base:0,vz:0,lift:0,variant:n,hp:i,max:i,yaw:0,phase:0,speed:0,hit:0,cast:0,punch:0,air:!1,wait:0,inv:0,revived:!1,path:[],search:0,energy:100,regenDelay:0,streak:0,chainTime:0,swing:0,guard:!1,parry:0,windup:0,stun:0,panic:0,anger:0,home:[t,e],roam:Ge()*4}}var fo=class{constructor(t,e=()=>{}){this.world=t.world,this.damage=new ho(this.world),this.nav=this.damage.nav,this.route=new uo((n,i)=>this.nav.canStand([n,i])),this.notify=e,this.parking=t.meshes.filter(n=>/^(停车场车辆|校园单车与停车架)/.test(n.name)),this.places=this.world.places.map(n=>({...n,x:n.eye[0],y:n.eye[1]})),this.place=Object.fromEntries(this.places.map(n=>[n.id,n])),this.starts=t.meshes.filter(n=>n.type==="people").flatMap(n=>n.poses).filter(n=>n[2]<1.5&&this.nav.canStand(n)),this.rooms=new jr(this),this.ragdolls=new to(this)}start(t){this.rooms.reset(),this.ragdolls.reset(),this.stopTime=0,this.damage.reset(),this.mode=t,this.clock=new $r,this.story=t!==1,this.combat=!1,this.time=0,this.wanted=0,this.wave=0,this.spawn=0,this.kills=0,this.revivals=0,this.dayStart(),this.truce=!1,this.rival=null,this.won=!1,this.fx=[],this.debris=[],this.shake=0,this.flash=0,this.red=0,this.pitch=-.12,this.yaw=0,this.traffic=null,this.blockTime=0,this.player=Un(["","student","student","flux","ember"][t],11.4,-2.73),this.entities=[this.player];for(let[n,[i,s]]of[[14,t===1?-5.75:-4.5],[14,4.5]].entries()){let o=Un("guard",i,s,n);o.yaw=Ds,this.entities.push(o)}let e=[[17,-2],[19,2.9],[28,-4],[25,5],[36,-2],...this.starts,...this.places.slice(1).map(n=>[n.x+2,n.y+.65])];for(let[n,[i,s]]of e.entries()){if(!this.nav.canStand([i,s]))continue;let o=Un("npc",i,s,n);o.yaw=Ge()*6.28,this.entities.push(o)}this.teleport("gate",!0),this.traffic=new oo(this,t!==1),this.arsenal=t===1?new io(this):null}addBystander(t,e,n){let i=Un("npc",t,e,n);return i.visitor=!0,this.entities.push(i),i}alert(t,e){for(let n of this.entities)n!==t&&n.type==="npc"&&n.hp>0&&lt(n,t)<e&&(n.panic=Math.max(n.panic,2.6+Ge()*4))}meleeEnemy(t,e){zh(this,t,e)}get playerName(){return We[this.player.type]+(this.player.revived?" 2.5":"")}get powered(){return!!gc[this.player.type]}dayStart(){this.registered=this.ate=this.finished=!1,this.pin=null}shift(t){this.story&&this.clock.advance(t)&&(this.dayStart(),this.notify("新的一天  /  课表已更新"))}nearest(t=this.player){return t===this.player&&this.rooms.active?this.rooms.nearest():this.places.reduce((e,n)=>lt(t,n)<lt(t,e)?n:e)}teleport(t,e=!1){let n=this.place[t],i=this.player;if(n){if(this.rooms.active&&this.rooms.exit(!0),this.traffic?.exit(!0),i.x=n.x,i.y=n.y,i.z=i.base=this.damage.floor(i.x,i.y),i.lift=i.vz=0,this.yaw=i.yaw=Math.atan2(n.target[1]-n.y,n.target[0]-n.x),this.pitch=-.12,Bn(i),this.pin=null,!e)for(let s of this.entities)(s.boss||s.type==="beast")&&lt(s,i)>62&&([s.x,s.y]=this.nearby(i,14,21),s.z=s.base=this.damage.floor(s.x,s.y),s.path=[]);e||this.notify("抵达  /  "+n.short)}}transform(t){let e=this.player;this.mode!==1||this.rival||t===e.type||(e.type=t,e.revived=!1,e.awake=!1,ut(this,"burst",e,3,.55),this.notify("切换形态  /  "+We[t]),this.checkRival())}dial(t){if(t!=="2333")return!1;this.wanted=this.wave=this.spawn=this.kills=0,this.story=!0,this.combat=!1,this.arsenal&&(this.arsenal.rockets.length=0),this.fx=this.fx.filter(e=>!e.src),this.red=this.flash=0,this.entities=this.entities.filter(e=>e.type!=="guard"&&e.type!=="beast"&&!e.boss);for(let e of this.entities)e.anger=0,e.panic=0,e.windup=0;for(let e of[-5.75,4.5]){let n=Un("guard",14,e);n.yaw=Ds,this.entities.push(n)}return this.rival&&(this.rival=null,this.truce=!0),this.notify("通缉已解除　·　主线已恢复"),!0}crime(){this.wanted||(this.truce=!1,this.wanted=1,this.spawn=1,this.mode===3||this.mode===4?(this.story=!1,this.combat=!0,this.pin=null,this.finished=!1,this.notify("主线中断  //  进入自由战斗")):this.notify("已被通缉  /  校卫正在赶来"))}nearby(t,e,n,i=Ge()*2*Ds){for(let s=0;s<48;s++){let o=i+(s?Ge()*2*Ds:0),a=e+Ge()*(n-e),l=t.x+Math.cos(o)*a,c=t.y+Math.sin(o)*a;if(this.nav.canStand([l,c]))return[l,c]}return[t.x,t.y]}beastFor(t){let e=this.entities.find(i=>i.master===t&&i.hp>0);if(e)return e;let n=Un("beast",...this.nearby(t,4.6,6.6,t.yaw+.46));return this.entities.push(n),n}checkRival(){if(this.truce||this.damage.personal<30||this.rival||this.won||!this.powered)return;let t=this.player,e=this.rival=Un(t.type==="flux"?"ember":"flux",...this.nearby(t,13,19,this.yaw));e.max=e.hp=520,e.boss=!0,e.wait=1.8,e.yaw=this.yaw+Ds,e.step=0,this.entities.push(e),this.shake=.45,this.notify("强敌入场  //  "+We[e.type],"boss")}get guards(){return this.entities.filter(t=>t.type==="guard"&&t.hp>0)}deploy(t){if(!this.wanted||(this.wanted=Math.min(5,1+Math.floor(this.damage.percent/8+this.kills/7)),(this.spawn-=t)>0))return;this.spawn=3.5-this.wanted*.33;let e=this.guards,n=this.player;if(e.filter(i=>lt(i,n)<80).length<3+this.wanted){let i=Un("guard",...this.nearby(n,12,22),++this.wave);if(this.entities.push(i),e.length>=10){let s=e.sort((o,a)=>lt(a,n)-lt(o,n))[0];s.hp=0}}}target(){if(!this.story||this.finished)return null;if(!this.registered)return{id:"gate",label:"在校门登记领卡"};if(this.pin&&!this.pin.done)return{id:this.pin.place,label:Le(this.pin.start)+"  "+this.pin.title,lesson:this.pin};let t=this.clock.lessons.find(e=>!e.done);return!this.ate&&(!t||t.start>=720||this.clock.minute>=690)?{id:"dining",label:"在东苑餐厅吃饭"}:t?{id:t.place,label:(this.clock.minute>=t.end?"补课  ":Le(t.start)+"  ")+t.title,lesson:t}:{id:"dorm",label:"返回乐学园休息"}}nextDay(){this.shift(1440-this.clock.minute+430),this.player.hp=this.player.max}action(){let t=this.player,e=this.target(),n=this.nearest(),i=lt(t,n),s=this.rooms.action();if(s||this.rooms.active)return s;let o=this.traffic?.closest();if(o)return{ride:!0,label:o===this.traffic.ride?"下车":o.driver?"抢夺"+(o.kind==="car"?"汽车":"电瓶车"):o.kind==="car"?"驾驶汽车":"骑电瓶车"};if(e&&lt(t,this.place[e.id])<=6){let l=e.label,c=e.lesson;return c?{label:"进入课堂",who:c.title,body:this.place[c.place].short+" · "+c.room+"　"+Le(c.start)+" — "+Le(c.end)+(this.clock.minute>=c.end?`
错过点名了。留下来补完今天的练习吧。`:this.clock.minute<c.start?`
还没到上课时间，在教室预习到开课吧。`:`
刚好赶上，后排还留了个位置。`),go:()=>{c.done=!0,this.shift(this.clock.minute>=c.end?10:c.end-this.clock.minute),this.notify("已修完  /  "+c.title)}}:e.id==="gate"?{label:"新生登记",who:"门岗 · 吴师傅",body:"新生吧？你的校园卡。按 T 看今天的课表，M 打开地图。跑错楼也别急，地图上能直接传送。",go:()=>{this.registered=!0,this.notify("获得校园卡  /  今日行程已更新")}}:e.id==="dining"?{label:"吃一份热干面",who:"东苑餐厅",body:`“芝麻酱要多些吗？”
端着一碗热干面，窗边刚好有个空位。用餐会经过 25 分钟并恢复生命。`,go:()=>{this.ate=!0,t.hp=t.max,this.shift(25)}}:{label:"结束今天的行程",who:"乐学园 · 晚安",body:"课本收好，闹钟定好。今天完成了 "+this.clock.lessons.length+" 门课，还认识了这座校园。明天见！",go:()=>{this.finished=!0,this.notify("主线完成  //  大学生的一天")}}}let a=this.entities.find(l=>l!==t&&l.hp>0&&(l.type==="npc"||l.type==="guard"&&!this.wanted)&&lt(l,t)<3.5);return a?{label:"交谈",who:a.type==="guard"?"门岗 · 吴师傅":Hh[a.variant%Hh.length],body:a.type==="guard"?"慢点儿，路上还有同学。打架和破坏公物都会被追捕。":mh(n.id,a.variant,this.clock.date().period)}:i<5?n.id==="dorm"&&this.story?{label:"睡到明早",who:"乐学园",body:"休息到明天 07:10，今天尚未完成的课程会重置。",go:()=>this.nextDay()}:["dining","food","clinic","shops"].includes(n.id)?{label:"补给",who:n.short,body:"稍作休息，恢复全部生命。",go:()=>{t.hp=t.max,this.shift(15)}}:{label:"查看地点",who:n.short,body:n.body}:null}move(t,e,n){if(this.rooms.active&&t===this.player)return this.rooms.move(t,e,n);let[i,s]=this.nav.move([t.x,t.y],[e,n]);if(this.traffic?.blocked(t,i,s))if(!this.traffic.blocked(t,i,t.y)&&this.nav.canStand([i,t.y]))s=t.y;else if(!this.traffic.blocked(t,t.x,s)&&this.nav.canStand([t.x,s]))i=t.x;else return 0;let o=Math.hypot(i-t.x,s-t.y);return t.x=i,t.y=s,t.phase+=o*(t.running?2.24:3.54)*(t.reverse?-1:1),o>.002&&(t.speed=1),o}pursue(t,e,n,i){let s=e.x,o=e.y;t.path.length&&([s,o]=t.path[0],Math.hypot(s-t.x,o-t.y)<.55&&t.path.shift());let a=Math.atan2(o-t.y,s-t.x),l=i*n;t.yaw=a,this.move(t,Math.cos(a)*l,Math.sin(a)*l)<l*.45&&t.search<=0&&this.pathBudget&&lt(t,e)<60&&(this.pathBudget=!1,t.search=1.3+Ge(),t.path=this.route.find(t.x,t.y,e.x,e.y,50))}think(t,e){let n=this.player,i=lt(t,n);if(t.type==="npc"){if(this.traffic){Nh(this,t,e);return}if(i>56)return;this.wanted&&i<6&&(t.panic=3),t.panic>0?(t.panic-=e,t.yaw=Math.atan2(t.y-n.y,t.x-n.x)):(t.roam-=e)<0&&(t.roam=3+Ge()*5,t.yaw=Math.hypot(t.home[0]-t.x,t.home[1]-t.y)>5?Math.atan2(t.home[1]-t.y,t.home[0]-t.x):Ge()*6.28),(t.panic>0||t.roam>3)&&this.move(t,Math.cos(t.yaw)*e*(t.panic>0?4:1),Math.sin(t.yaw)*e*(t.panic>0?4:1));return}if(t.type==="guard"){this.wanted&&this.meleeEnemy(t,e);return}let s=n;if(t.type==="beast"){if((t.life-=e)<=0){t.hp=0;return}if(t.life>16.6)return;t.master===n&&(s=this.rival||this.guards.sort((a,l)=>lt(t,a)-lt(t,l))[0]||n)}if(t.type==="beast"&&t.master!==n){this.meleeEnemy(t,e);return}let o=lt(t,s);if((t.boss||t.type==="beast")&&o>62){this.pursue(t,s,14.5,e);return}if(!(o>85)){if(t.boss&&t.wait<=0&&o<43){t.yaw=Math.atan2(n.y-t.y,n.x-t.x);let a=t.type==="flux"&&t.hp<t.max*.5&&t.energy>=65?2:t.step++%3===2?1:0;di(this,a,t)||di(this,0,t),t.wait=2.7+Ge();return}o>(t.boss?9:t.type==="beast"?2.25:1.55)?this.pursue(t,s,t.boss?7:t.type==="beast"?9:4.6+this.wanted*.28,e):!t.boss&&t.wait<=0&&!(t.type==="beast"&&t.master===s)&&this.route.clear(t.x,t.y,s.x,s.y)&&(t.punch=1,t.wait=1.18+Ge()*.5,t.yaw=Math.atan2(s.y-t.y,s.x-t.x),Ne(this,s,t.type==="beast"?34:8,t))}}punch(t=!1){if(!(this.rooms.active||this.player.ragTime>0)){if(!t&&this.arsenal?.active){this.arsenal.fire();return}Bh(this,t)}}defend(t){kh(this,t&&!this.traffic?.ride)}tick(t,e={}){this.time+=t,this.shift(t*1.5),this.pathBudget=!0,this.shake=Math.max(0,this.shake-t),this.red=Math.max(0,this.red-t),this.flash=Math.max(0,this.flash-t);let n=this.rooms.active;this.ragdolls.tick(t),n||(this.deploy(t),this.traffic?.update(t,e),this.arsenal?.tick(t,e)),this.blockTime-=t,this.defend(!!e.guard);let i=this.player;for(let s of this.entities)if(!(s.hp<=0||s.ragTime>0||n&&s!==i)){if(s.hit=Math.max(0,s.hit-t*3.8),s.punch=Math.max(0,s.punch-t*2.9),s.cast=Math.max(0,s.cast-t*1.58),s.inv-=t,s.wait-=t,s.search-=t,s.speed=Math.max(0,s.speed-t*7),(s===i||s.boss)&&(s.regenDelay-=t,s.regenDelay<0&&(s.energy=Math.min(100,s.energy+Math.min(t,-s.regenDelay)*9))),(s.vx||s.vy)&&(this.move(s,s.vx*t,s.vy*t),s.vx*=Math.exp(-7*t),s.vy*=Math.exp(-7*t),Math.abs(s.vx)+Math.abs(s.vy)<.05&&(s.vx=s.vy=0)),s.stun=Math.max(0,s.stun-t),s===i){if(i.parry=Math.max(0,i.parry-t),i.chainTime-=t,i.chainTime<=0&&(i.streak=0),this.traffic?.ride){i.base=i.z=this.damage.floor(i.x,i.y),i.air=!1;continue}Zc(this,t,e),(e.heavy||e.attack&&!this.arsenal?.active)&&this.punch(e.heavy)}else s.stun<=0&&s.hit<.58&&this.think(s,t);Kc(s,t),s.base=n?0:this.damage.floor(s.x,s.y),s.z=s.base+s.lift,s.air=s.lift>.01}if(!n){if(this.wanted){let s=this.guards;for(let o=0;o<s.length;o++)for(let a=0;a<o;a++){let l=s[o],c=s[a],u=lt(l,c);if(u>=.92)continue;let h=Math.min((.92-u)*.5,t*2),d=u>.001?Math.atan2(l.y-c.y,l.x-c.x):o*2.399,f=Math.cos(d)*h,p=Math.sin(d)*h;this.move(l,f,p),this.move(c,-f,-p)}}Yc(this,t),this.entities=this.entities.filter(s=>s.hp>0&&(!s.visitor||lt(s,i)<80)),this.checkRival()}}};var{cos:Us,sin:Xe,PI:o1}=Math;function Gh(r,t){let e=t.age/t.life,n=1-e,i=t.radius,s=t.x,o=t.y,a=t.z;if(t.kind==="nova"){let l=Math.min(1,e*6),c=l*(1-e*e),u=i*(1-(1-e)**4);for(let h=0;h<3;h++)r.ring(s,o,a+1+h*1.3,u*(1-h*.07),.32,h===1?16777215:10971903,.88*n),r.ball(s,o,a+l*10,(21-h*5)*c,[9568489,15187967,16777215][h],h===0?.28:.7);r.line(s,o,a,s,o,a+106*l,14*c,8402687,.55*n),r.line(s,o,a,s,o,a+87*l,4*c,16771327,.88*n);for(let h=0;h<32;h++){let d=h*2.39996,f=u*(.42+.41*(.5+.5*Xe(h*36))),p=[s,o,a+l*9];for(let g=1;g<=7;g++){let x=g/7,_=d+Xe(g*19+Math.floor(t.age*12)*3+h)*.12,v=[s+Us(_)*f*x,o+Xe(_)*f*x,a+(1-x)*8+x*l*(14+Xe(h*7)*10)+Xe(g*1.8+h)*2];r.line(...p,...v,.37,11224575,n*.69),r.line(...p,...v,.09,16772863,n),p=v}r.ball(...p,c*(1.4+Xe(h)),15379199,.68*n)}}else if(t.kind==="punch"){for(let l=0;l<11;l++){let c=l*2.39996,u=i*(.11+e*.82);r.line(s,o,a,s+Us(c)*u,o+Xe(c)*u,a+Xe(l*9)*u,.033,l%3?16762433:16777182,n)}r.ring(s,o,a,i*(.14+e*.41),.075,16770478,n,Us(t.yaw),Xe(t.yaw),.08)}else if(t.kind==="land"||t.kind==="launch"){for(let l=0;l<2;l++)r.ring(s,o,a+.13+l*.13,i*(e+.05)*(1-l*.25),.08,l?12779007:16770456,n);for(let l=0;l<14;l++){let c=l*o1/7;r.line(s+Us(c)*i*e,o+Xe(c)*i*e,a,s+Us(c)*i*e*1.27,o+Xe(c)*i*e*1.27,a+n*.89,.1,15392177,n*.61)}}}var Fs=new C;function De(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Fs.copy(t),Fs[n]=0,Fs.normalize();let c=.5*o/(o+a),u=1-Fs.angleTo(r)/l;return Math.sign(Fs[e])===1?u*c:a/(o+a)+c+c*(1-u)}var se=class r extends Ct{constructor(t=1,e=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new C,x=.5/o;for(let _=0,v=0;_<h.length;_+=3,v+=2)switch(l.fromArray(h,_),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[_+0]=u.x*Math.sign(l.x)+c.x*s,h[_+1]=u.y*Math.sign(l.y)+c.y*s,h[_+2]=u.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:g.set(1,0,0),f[v+0]=De(g,c,"z","y",s,n),f[v+1]=1-De(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),f[v+0]=1-De(g,c,"z","y",s,n),f[v+1]=1-De(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),f[v+0]=1-De(g,c,"x","z",s,t),f[v+1]=De(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[v+0]=1-De(g,c,"x","z",s,t),f[v+1]=1-De(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[v+0]=1-De(g,c,"x","y",s,t),f[v+1]=1-De(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),f[v+0]=De(g,c,"x","y",s,t),f[v+1]=1-De(g,c,"y","x",s,e);break}}static fromJSON(t){return new r(t.width,t.height,t.depth,t.segments,t.radius)}};var kt=Math.PI,Nt=Math.sin,ni=Math.cos,xc=new Map,yc=new Map,a1=new Jn(1,12,9),c1=new se(1,1,1,1,.17),vc=new Bt(.5,.5,1,18).rotateX(kt/2),po=new fe(1,.034,5,36),Wh=new fe(1,.062,5,26,kt*1.42),mo=new Zn(1,1,7).rotateX(-kt/2);function l1(r,t){let e=r+(t?16777216:0);if(!yc.has(e)){let n=new _e({color:r});n.userData.glow=!!t,yc.set(e,n)}return yc.get(e)}function jt(r,t,e,n){let i=new wt;return r.add(i),i.position.set(t,e,n),i}function re(r,t,e,n,i,s,o=1,a=1,l=1,c=!1){let u=new ue(t,l1(e,c));return u.position.set(n,i,s),u.scale.set(o,a,l),r.add(u),u}function qt(r,t,e,n,i=14){if(!xc.has(t)){let s=[],o=[];for(let[c,[u,h,d,f=0,p=0]]of n.entries())for(let g=0;g<i;g++){let x=g*2*kt/i;if(s.push(f+h*ni(x),p+d*Nt(x),u),!c)continue;let _=(c-1)*i+g,v=(c-1)*i+(g+1)%i;o.push(_,v,v+i,_,v+i,_+i)}let a=(n.length-1)*i;for(let c=1;c<i-1;c++)o.push(0,c+1,c,a,a+c,a+c+1);let l=new Ie;l.setAttribute("position",new Mt(s,3)),l.setIndex(o),l.computeVertexNormals(),xc.set(t,l)}return re(r,xc.get(t),e,0,0,0)}var h1=[[2446954,9820627,2437196,1053732],[12408391,16764292,2502985,3941146],[14863784,5268088,3490905,3219220],[5665198,15001593,2434108,4532771],[5389169,12293810,2830917,2235170],[4748630,14667904,2897213,2168864],[15131871,2767459,4280169,5845283],[9257566,16760724,4406356,1644586]];function _c(r,t=0){let e=r==="student",n=r==="flux",i=r==="ember",s=r==="guard",o=r==="npc",a=n||i,[l,c,u,h]=e?[1450809,13755364,2634823,1121578]:s?[1782347,16765002,1254717,2563354]:n?[14873326,3267047,1515834,2236484]:i?[3283752,16365657,2168873,8861472]:h1[t%8],d=i?15908504:o&&t%3===1?13143401:15250064,f=1120554,p=15710037,g=15788502,x=new wt,_=jt(x,0,0,.906),v=jt(_,0,0,.04),m=(A,I,...L)=>re(A,c1,I,...L),y=(A,I,...L)=>re(A,a1,I,...L),b=jt(v,.015,0,.586),R=[],E=[];qt(_,"pelvis",u,[[-.081,.097,.147],[-.03,.129,.175],[.084,.11,.148]]),qt(v,"jacket",l,[[-.017,.117,.173],[.027,.139,.189],[.061,.126,.183],[.102,.134,.192],[.159,.117,.17],[.28,.127,.174],[.397,.146,.204,.008],[.488,.119,.224],[.535,.09,.193],[.564,.076,.101]]),qt(v,"neck",d,[[.503,.074,.073],[.615,.066,.067,.014]]),qt(v,"collar",i?13119783:l,[[.505,.12,.133],[.557,.108,.129],[.592,.088,.113]]),qt(v,"piping",c,[[.568,.106,.127],[.581,.099,.122]]),qt(v,"hem",s?f:u,[[.005,.139,.191],[.053,.137,.19]]);for(let[A,I,L,F]of[[.136,.171,.244,-.052],[.146,.34,.126,.214],[.139,.445,.1,-.332]])m(v,c,A,0,I,.014,.012,L).rotation.y=F;if(a){let A=n?1258577:8395811,I=jt(v,.161,0,.378);if(n){for(let L of[-1,1]){let F=m(v,A,.121,L*.095,.452,.029,.066,.212);F.rotation.x=-L*.975,F.rotation.y=-.26,m(v,1475483,.149,L*.063,.313,.02,.022,.166).rotation.x=L*.79,m(v,A,.086,L*.132,.176,.024,.041,.213).rotation.x=-L*.18,m(v,A,.113,L*.089,.046,.061,.081,.076)}y(I,A,0,0,0,.032,.072,.072),re(I,po,c,.032,0,0,.054,.054,.054,!0).rotation.y=kt/2,m(I,3791342,.038,0,0,.023,.041,.041,!0).rotation.x=kt/4,m(v,c,.141,0,.063,.026,.102,.054)}else{for(let L of[-1,1]){let F=m(v,9315367,.024,.188*L,.484,.224,.144,.143);F.rotation.x=-L*.24;for(let H=0;H<3;H++){let G=m(v,5251114,.106,.149*L,.465-H*.046,.074,.117,.053);G.rotation.x=L*.21,m(v,H===0?p:12729636,.144,.15*L,.447-H*.046,.013,.114,.016).rotation.x=L*.21}for(let H=0;H<2;H++){let G=m(v,H===0?12004907:p,.143+H*.009,.061*L,.439-H*.025,.023,H===0?.062:.012,.201);G.rotation.x=-L*.75,G.rotation.y=-.24}for(let H=0;H<3;H++)m(v,p,.134,0,.192+H*.048,.025,.097,.01),y(v,14437158,.145,L*.048,.192+H*.048,.011,.011,.011)}m(I,p,.006,0,-.045,.032,.064,.064).rotation.x=.785,m(I,14362658,.027,0,-.045,.012,.034,.034).rotation.x=.785,m(v,4593188,.155,0,.07,.033,.124,.082),m(v,p,.175,0,.07,.022,.057,.057).rotation.x=kt/4}}if(s){for(let A of[.34,.37])qt(v,"safety"+A,c,[[A,.153,.206],[A+.016,.154,.21]]);m(v,923175,.135,.113,.424,.034,.105,.062),m(v,g,.154,.113,.429,.012,.073,.018),m(v,857897,-.135,0,.449,.043,.245,.075);for(let A of[-1,1])m(v,g,-.16,.056*A,.45,.01,.078,.025);m(v,1778728,0,-.177,.072,.13,.076,.14)}if(e||o&&t%2){let A=e?7357748:f;for(let L of[-1,1])m(v,A,.141*L,-.006,.292,.019,.047,.603).rotation.x=.63;let I=jt(v,-.182,.103,.088);I.rotation.x=.14,m(I,A,0,0,0,.145,.281,.188),m(I,e?9462344:l,-.069,0,.027,.035,.274,.092),m(I,p,-.092,.004,-.009,.019,.039,.053);for(let L of[-1,1])m(I,e?13673326:c,-.091,L*.103,.022,.009,.014,.11),m(I,p,-.096,L*.103,-.022,.012,.027,.019);if(m(I,c,-.055,.141,.022,.061,.012,.06),e){let L=re(I,Wh,1880757,-.073,-.142,-.052,.038,.038,.034);L.rotation.y=-kt/2,m(I,2740169,-.066,-.154,-.099,.018,.026,.048).rotation.x=.22,re(I,vc,15199706,-.092,.055,.046,.036,.036,.008).rotation.y=-kt/2;for(let F of[-1,1])m(v,3100001,-.106,.131*F,.416,.026,.018,.194).rotation.x=.36*F}}if(e||n){let A=jt(v,-.149,-.053,.376);A.rotation.y=-kt/2,re(A,Wh,c,0,0,0,.078,.078,.07,!0).rotation.z=.2;for(let I of[-1,1])for(let L=0;L<3;L++){let F=m(A,g,.006-L*.009,I*(.04-L*.005),.006,.009,.095-L*.022,.009);F.rotation.z=I*(-.44+L*.12)}}let M=[];if(a){for(let A of[-1,1]){let I=jt(v,-.062,A*.097,.09);M.push(I);let F=qt(I,"flap",n?A===1?1467780:15068903:A===1?9314085:11872292,[[-.54,.028,.144,-.129],[-.46,.039,.147,-.12],[-.22,.072,.115,-.09],[.02,.089,.094,-.014]]);F.scale.z=A<0?1:.78,m(I,c,-.161,0,A<0?-.496:-.389,.011,.251,.012,!0).rotation.y=.12;let H=m(v,n?1139586:7874594,-.121,.14*A,.25,.047,.036,.448);H.rotation.x=A*.21}if(n){let A=jt(v,-.156,0,.33);for(let I of[.163,.132]){let L=re(A,po,I>.15?1274248:4972532,0,0,0,I,I,I,!0);L.rotation.y=kt/2}for(let I=0;I<4;I++)m(A,4974335,-.002,.152*ni(I*kt/2),.152*Nt(I*kt/2),.022,.032,.032,!0).rotation.x=kt/4;for(let I of[-1,1])m(v,1257555,-.136,.129*I,.48,.028,.052,.189).rotation.x=.8*I}else{qt(v,"sash",12132388,[[.015,.144,.195],[.129,.145,.196]]),qt(v,"sashEdge",c,[[.099,.15,.204],[.11,.151,.203]]);for(let A of[-1,1]){let I=jt(v,-.209,.03*A,.28);I.rotation.x=.71*A,m(I,f,0,0,-.08,.049,.054,.846),m(I,p,0,0,.325,.071,.2,.028),m(I,7872032,0,0,.454,.045,.047,.237);for(let L=0;L<5;L++)m(I,p,0,0,.364+L*.044,.048,.05,.012);m(I,16733989,-.026,.018*A,-.098,.009,.01,.769,!0)}}}qt(b,"face",d,[[-.004,.046,.045,.052],[.02,.08,.078,.027],[.081,.102,.104,.01],[.143,.107,.107,.005],[.203,.092,.094,0],[.233,.067,.071,0]]);for(let A of[-1,1]){y(b,d,-.013,A*.107,.101,.025,.018,.038);let I=jt(b,.104,A*.044,.11);I.rotation.z=A*.34,y(I,g,0,0,0,.006,.027,.01),y(I,n?1212838:3942695,.006,0,0,.005,.01,.011),m(I,h,.004,0,.019,.009,.06,i?.01:.006).rotation.x=(i?.27:.11)*A,a&&(y(I,g,.011,.003,.004,.002,.003,.003),m(I,f,.006,0,.008,.006,.056,.004).rotation.x=(i?.18:.055)*A),a&&y(b,p,-.012,.119*A,.067,.008,.008,.018,!0)}y(b,d,.112,0,.078,.018,.014,.023),y(b,9915196,.106,0,.042,.004,.022,.003),y(b,h,-.024,0,.164,.127,.127,.118),y(b,h,-.075,0,.103,.081,.112,.115);let T=o?12:s?9:26;for(let A=0;A<T;A++){let I=A*2.39996,L=ni(I)<-.1,F=re(b,mo,A%5===0?n?4536454:i?12016694:3027009:h,.108*ni(I)-.019,.114*Nt(I),L?.097:.171,.048,.045,(L?.161:.106)+.041*Nt(A*1.9));F.rotation.y=L?.45:-.26,F.rotation.x=.4*Nt(I)+.25,i&&!L&&(F.position.z+=.041,F.rotation.y=-1.94,F.scale.z*=1.25,F.rotation.x=.19*Nt(I)),n&&!L&&(F.position.z+=.009,F.rotation.x=-.67+.24*Nt(I),F.scale.z*=Nt(I)>.05?1.21:.72)}if(s&&(re(b,vc,l,0,0,.226,.313,.3,.081),m(b,f,.113,0,.201,.172,.237,.021),m(b,p,.153,0,.231,.016,.05,.035)),n)for(let A of[-1,1])y(b,1121845,-.018,A*.126,.104,.065,.034,.069),re(b,po,c,-.016,A*.159,.106,.044,.044,.044,!0).rotation.x=kt/2;if(o&&(t%8===2||t%8===4)){for(let A of[-1,1]){let I=re(b,po,f,.116,.046*A,.108,.031,.04,.054);I.rotation.y=kt/2,I.rotation.x=-A*.27,m(b,f,.047,.095*A,.117,.123,.008,.008).rotation.z=-A*.17}m(b,f,.118,0,.11,.009,.024,.008)}if(o&&t%8===6&&(y(b,l,-.02,0,.234,.154,.143,.092),m(b,c,-.021,0,.225,.304,.283,.026),y(b,c,.132,0,.214,.104,.131,.014),y(b,c,-.021,0,.327,.018,.018,.011)),o&&t%8===0){m(v,u,-.167,0,.303,.184,.354,.422),m(v,l,-.254,0,.232,.082,.305,.204),m(v,c,-.296,0,.275,.012,.273,.016);for(let A of[-1,1])m(v,u,.091,A*.139,.395,.048,.061,.328).rotation.y=-.16,m(v,c,.12,A*.139,.37,.027,.059,.033)}if(a)for(let[A,I]of M.entries()){let L=A?.384:.49;for(let F of[-1,1]){let H=m(I,c,-.164,F*.062,-L+.06,.012,.014,.126,!0);H.rotation.x=F*.47}m(I,n?1258577:6493469,-.169,0,-L+.065,.014,.053,.053).rotation.x=kt/4,m(I,c,-.179,0,-L+.065,.011,.024,.024,!0).rotation.x=kt/4}let S=jt(b,-.126,0,.16);if(i){S.position.set(-.118,0,.235),y(b,7479320,-.099,0,.274,.082,.078,.079),re(b,vc,p,-.103,0,.246,.154,.154,.025);for(let A=0;A<4;A++){let I=re(b,mo,A%2===1?11817002:h,-.142,.025*(A-1.5),.293,.044,.035,.158);I.rotation.y=2.2,I.rotation.x=(A-1.5)*.3}}if(i||o&&t%3===1){for(let A=0;A<8;A++)y(S,A===1&&i?p:h,-.022*A,.028*Nt(A*3.5),-.057*A,.066-A*.004,.069-A*.004,.084-A*.004);re(S,mo,h,-.176,.016,-.46,.068,.08,.184).rotation.y=.55}if(n)for(let A=0;A<4;A++){let I=re(b,mo,2586250,-.136,0,.156,.035,.031,.204);I.rotation.x=-.9+A*.6,I.rotation.y=.48}let w=m(x,1185314,0,0,0,.012,.078,.14);w.visible=!1;for(let A of[-1,1]){let I=jt(_,0,.092*A,-.016),L=jt(I,0,0,-.423),F=jt(L,0,0,-.391);qt(I,"thigh",u,[[-.46,.077,.067],[-.359,.083,.075],[-.308,.091,.077],[-.171,.085,.083],[-.081,.108,.09],[.03,.106,.086]],11),qt(L,"shin",u,[[-.393,.065,.063],[-.32,.066,.057],[-.275,.061,.06],[-.161,.086,.072,-.008],[-.048,.077,.067],[.023,.074,.066]],11),qt(L,"cuff",f,[[-.361,.067,.062],[-.309,.069,.064]]),m(F,s?f:g,.051,0,-.054,.263,.127,.041),y(F,a?u:f,.044,0,-.015,.129,.064,.056),m(F,c,.044,.058*A,-.019,.092,.015,.021).rotation.y=.18,E.push({h:I,kn:L,ft:F,k:A});let H=jt(v,0,A*.212,.477),G=jt(H,0,0,-.286);if(qt(H,"upper",l,[[-.302,.061,.061],[-.241,.07,.071],[-.088,.089,.079],[.009,.084,.081],[.049,.058,.06],[.061,.025,.022]],12),y(H,i?4725797:l,0,0,-.006,.09,.087,.075),a||s||e)for(let J of[-.115,-.143])qt(H,"stripe"+J,c,[[J,.089,.083],[J+.013,.089,.083]]);if(qt(G,"lower",l,[[-.257,.05,.046],[-.2,.055,.05],[-.175,.061,.057],[-.143,.057,.06],[-.031,.07,.068],[.029,.062,.062]],11),qt(G,"wrist",a?c:u,[[-.271,.052,.048],[-.229,.055,.052]]),a){m(G,n?1589857:7937313,.018,A*.046,-.14,.106,.051,.18);for(let J=0;J<3;J++)m(G,c,.022,A*.074,-.09-J*.038,.069,.012,.013).rotation.y=-.27}y(G,a?f:d,.002,0,-.309,.051,.044,.073),y(G,a?f:d,.034,-.031*A,-.29,.026,.023,.042),R.push({sh:H,el:G,k:A})}let P=jt(v,-.13,0,.02);i&&(m(P,p,-.028,0,0,.034,.076,.076).rotation.x=kt/4);function D(A){let I=A.time,L=A.ride,F=A.step??A.speed??0,H=A.running||A.activity==="run",G=A.phase||0,J=A.side||0,j=(A.crouch||0)*.9+(A.land||0)*.67,ht=A.dash||0,it=A.guard||A.activity==="fight",X=A.hit||0,tt=A.punch||0,rt=Math.sin(Math.pow(tt,1.52)*kt),At=A.swing||0,Jt=At%2?1:-1,Rt=At>=3,le=Math.min(1,(A.windup||0)*5),Qt=A.cast||0,vt=A.activity==="phone"&&!X&&!tt;w.visible=vt,vt&&(w.position.set(.309,-.161,1.286),w.rotation.y=.35),_.position.z=.906+(L?-.058:A.air?0:F*.026*Math.abs(ni(G))),_.position.z-=j*.215,_.rotation.x=J*.09,_.rotation.z=Nt(G)*.121*F,_.rotation.y=ht?1.04:0,v.position.z=.04+(A.revived?.315+.032*Nt(I*5):0),v.rotation.y=(L?.16:H?.228*F:.063*F)+(it?.17:0)-X*.32+rt*(Rt?.26:.15)+.013*Nt(I*2),v.rotation.z=rt*Jt*(Rt?.89:.53)-le*.46+.085*Nt(G)*F,v.rotation.x=.025*F*Nt(G)-X*.1,v.rotation.y+=.25*j-(A.recoil||0)*.086,v.rotation.x+=J*.085+(A.lean||0)*.115,v.rotation.z-=F*.128*Nt(G),v.position.x=.086*rt,b.rotation.y=vt?.37:-v.rotation.y*.63+.023*Nt(I*1.2),b.rotation.z=-v.rotation.z*.53+.048*ni(I*1.4),S.rotation.y=F*.32+.095*Nt(I*3),M.forEach((gt,k)=>{gt.rotation.y=.12+F*(H?.82:.4)+Nt(I*3+k*2)*.08+(L?.93:0),gt.rotation.x=(k?1:-1)*(.09+.13*F)});for(let{h:gt,kn:k,ft:O,k:N}of E){let B=N*Nt(G),z=Math.max(0,N*ni(G)),$=-B*F*(H?.88:.55)-.064,K=.122+z*F*(H?1.18:.63);(it||le||tt)&&($+=N*.32-.17,K+=.23),A.air&&($=N<0?-.9:-.36,K=1.4),ht&&($=N===1?-.92:.22,K=N===1?1.43:.38),$=$*(1-.61*Math.abs(J))-.79*j,K+=j*1.5,L&&($=-1.38,K=1.56),gt.rotation.y=$,gt.rotation.x=N*(L?.226:it?.123:.025)+B*.54*J,k.rotation.y=K,O.rotation.y=L?-.15:-.56*($+K)}for(let{sh:gt,el:k,k:O}of R){let N=.46*O*Nt(G)*F+.035,B=-.194-F*(H?.97:.37),z=.084;(it||tt)&&(N=-.52,B=-1.9,z=.14),vt&&O<0&&(N=-.62,B=-1.67,z=.002),le&&O<0&&(N=.63,B=-1.16,z=.66),rt>0&&O===Jt&&(N+=(-1.65+(Rt?.3:.01)-N)*rt,B+=(-.04-(Rt?.49:.02)-B)*rt,z+=At===2?.6*rt:.01),Qt>0&&(N=-1.81*Qt,B=-.17,z=.3*Qt),L&&(N=-.98,B=-.31,z=.11),ht&&(N=O>0?1.17:-1.65,B=-.23),A.weaponPose&&A.weaponPose!=="knife"&&!it&&!Qt&&(N=(O<0?-.88:-1.34)-(A.weaponPitch||0)+(A.reload||0)*.44-(A.recoil||0)*.19,B=O<0?-1.56:-.48,z=O<0?.025:-.18,O>0&&A.weaponPose==="sidearm"&&(N=-.55,B=-1.48)),At===3&&rt&&(N-=rt*.34,B-=rt*.36),gt.rotation.set(O*z,N,O*(it?-.28:0),"XYZ"),k.rotation.y=B}}return{root:x,animate:D,joints:{hips:_,torso:v,head:b,arms:R,legs:E}}}var Xh=[16053746,1454174,10555935,12172737,4935509,940604],Y={},$e={body:{},tail:{}},go,de,Mc,we,Yh,Xi,ks,Ns;function Ue(r,t){let e=new _e({color:r});return t&&(e.userData.glow=!0),e}function xo(){go||(go=Ue(3164770),de=Ue(1579549),Mc=Ue(1315860),we=Ue(9409689),Yh=Ue(5527644),Xi=Ue(14674687,!0),ks=Ue(15263976),Ns=Ue(3159098),$e.head=Xi,$e.plate=ks)}function Zh(r){return xo(),$e.body[r]||($e.body[r]=Ue(Xh[r%Xh.length])),$e.body[r]}function Kh(r){return xo(),$e.tail[r]||($e.tail[r]=Ue(8000016,!0)),$e.tail[r]}function qh(r,t,e,n){let i=new Ii;i.moveTo(r[0][0],r[0][1]);for(let o=1;o<r.length;o++)t[o]?i.quadraticCurveTo(t[o][0],t[o][1],r[o][0],r[o][1]):i.lineTo(r[o][0],r[o][1]);i.closePath();let s=new _s(i,{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n*.8,bevelSegments:2,steps:1});return s.translate(0,0,-e/2),s.rotateX(Math.PI/2),s.computeVertexNormals(),s}function Jh(){Y.body||(Y.body=qh([[2.03,.35],[2.06,.62],[1.62,.86],[.62,.95],[-1.38,.99],[-1.95,.96],[-2.05,.78],[-2.06,.42],[-1.9,.3],[1.9,.3]],[null,[2.04,.78],[1.98,.92],null,null,[-1.8,1],null,null,null,null],1.6,.06),Y.cabin=qh([[.62,.94],[.12,1.4],[-.62,1.43],[-1.32,.97]],[null,[.28,1.28],null,[-.9,1.16]],1.44,.04),Y.roof=new se(.94,1.52,.072,1,.035),Y.unit=new Ct,Y.rear=new se(.18,1.6,.075,1,.033),Y.arch=new fe(.347,.034,4,14,Math.PI).rotateX(Math.PI/2),Y.farWheel=new Bt(.326,.326,.23,8),Y.under=new se(3.5,1.5,.14,1,.04),Y.bump=new se(.24,1.72,.3,2,.06),Y.seam=new Ct(.02,.02,.55),Y.handle=new se(.17,.05,.04,1,.015),Y.mirror=new se(.1,.16,.07,1,.02),Y.stalk=new Ct(.05,.1,.03),Y.tire=new Bt(.33,.33,.22,16),Y.rim=new Bt(.2,.2,.225,12),Y.hub=new Bt(.07,.07,.24,8),Y.head=new se(.06,.5,.12,1,.02),Y.tail=new se(.06,.44,.14,1,.02),Y.plate=new Ct(.02,.44,.13),Y.divider=new Ct(.068,.033,.422),Y.trim=new Ct(1.87,.037,.035),Y.lightBar=new Ct(.04,1.22,.027),Y.lamp=new Ct(.02,.295,.032),Y.dash=new Ct(.025,.062,.028),Y.crown=new Ct(.047,.114,.068),Y.spoke=new Ct(.34,.256,.03),Y.sill=new se(2.9,1.56,.1,1,.03))}function ot(r,t,e,n,i){let s=new ue(r,t);return s.position.set(e,n,i),s}function u1(r=0){Jh(),xo();let t=Zh(r),e=Kh(r).clone(),n=new wt,i=new wt;n.add(i),i.add(ot(Y.body,t,0,0,0)),i.add(ot(Y.cabin,go,.06,0,.02)),i.add(ot(Y.roof,t,-.22,0,1.456));function s(d,f,p,g,x,_,v,m=0){let y=ot(Y.unit,d,f,p,g);return y.rotation.y=m,y.scale.set(x,_,v),i.add(y),y}s(de,-.24,0,1.492,.61,1.18,.014),s(we,-.49,0,1.501,.027,1.18,.012),s(Ns,-.87,0,1.294,.09,1.51,.023,-.61),s(Ns,.438,0,1.273,.064,1.52,.022,.735),s(de,-2.111,0,.476,.061,.63,.202),s(we,-2.128,0,.618,.026,1.181,.023),s(we,2.121,0,.727,.029,.69,.02);let o=$e.cool??=Ue(4747153),a=$e.amber??=Ue(16756516,!0);for(let d of[-1,1]){s(t,-.918,.751*d,1.224,.83,.075,.085,-.6),s(t,.457,.751*d,1.214,.691,.063,.063,.734),s(we,-.182,.786*d,1.21,.014,.008,.391),s(de,-.178,.873*d,.658,.012,.018,.558),s(de,-.18,.875*d,.349,1.64,.034,.076),s(we,.025,.894*d,.367,1.68,.016,.013),s(a,1.922,.859*d,.752,.094,.03,.039),s(e,-1.949,.862*d,.767,.152,.023,.104),s(a,-2.109,.7*d,.847,.095,.115,.047),s(we,-2.142,.581*d,.311,.104,.258,.086),s(de,-2.198,.581*d,.31,.014,.194,.052);for(let f of[-1.31,1.31])i.add(ot(Y.arch,de,f,d*.858,.333));for(let f=0;f<6;f++)s(o,d*2.168,(f-2.5)*.062,d>0?.38:.46,.008,.037,.076);r%3===1&&s(Ns,-1.782,d*.554,1.058,.138,.056,.119)}if(r%3===1&&i.add(ot(Y.rear,t,-1.834,0,1.127)),r%3===2)for(let d of[-1,1])s(we,-.28,.64*d,1.523,.855,.046,.057);i.add(ot(Y.under,de,-.1,0,.26)),i.add(ot(Y.sill,de,-.05,0,.24)),i.add(ot(Y.bump,de,2.02,0,.42)),i.add(ot(Y.bump,de,-2.02,0,.42));for(let d of[1,-1]){for(let f of[.62,-.92])i.add(ot(Y.seam,de,f,d*.875,.64));i.add(ot(Y.handle,we,-.15,d*.865,.82)),i.add(ot(Y.handle,we,-.82,d*.865,.82)),i.add(ot(Y.divider,de,-.18,d*.77,1.215)),i.add(ot(Y.trim,we,-.285,d*.786,1.018)),i.add(ot(Y.lamp,Xi,-2.107,d*.595,.839)),i.add(ot(Y.dash,e,-2.15,d*.671,.447)),i.add(ot(Y.dash,Xi,2.152,d*.677,.435)),i.add(ot(Y.stalk,Ns,.72,d*.9,1)),i.add(ot(Y.mirror,t,.78,d*.97,1.02))}i.add(ot(Y.lightBar,e,-2.099,0,.793)),i.add(ot(Y.crown,we,-2.113,0,.726));for(let d of[.605,.651,.697])i.add(ot(Y.lightBar,de,2.094,0,d));i.add(ot(Y.head,Xi,2.05,.58,.72)),i.add(ot(Y.head,Xi,2.05,-.58,.72)),i.add(ot(Y.tail,e,-2.07,.56,.82)),i.add(ot(Y.tail,e,-2.07,-.56,.82)),i.add(ot(Y.plate,ks,2.15,0,.38)),i.add(ot(Y.plate,ks,-2.15,0,.46));let l=[],c=[];for(let d of[1,-1])for(let f of[1,-1]){let p=new wt;p.position.set(d*1.31,f*.787,.33);let g=new ue(Y.tire,Mc),x=new ue(Y.rim,we),_=new ue(Y.hub,Yh);for(let m of[g,x,_])m.rotation.x=0,p.add(m);let v=new wt;for(let m=0;m<4;m++){let y=ot(Y.spoke,ks,0,0,0);y.rotation.y=m*Math.PI/4,v.add(y)}p.add(v),n.add(p),l.push([g,x,_,v]),d>0&&c.push(p)}let u=!1;function h({spin:d=0,steer:f=0,braking:p=!1,bent:g=0,impact:x=0}={}){i.scale.x=1-g*.067,i.rotation.y=x*.068*Math.sin(x*32);for(let _ of l)for(let v of _)v.rotation.y=d;for(let _ of c)_.rotation.z=f;p!==u&&(u=p,e.color.setHex(u?16722456:8000016))}return{root:n,animate:h}}function $h(r=0){Jh(),xo();let t=new wt,e=new wt,n=Zh(r);t.add(e);function i(o,a,l,c,u,h){let d=ot(Y.unit,o,a,0,l);d.scale.set(c,u,h),e.add(d)}i(n,0,.65,4.13,1.73,.719),i(go,-.22,1.18,1.67,1.52,.409),i(n,-.22,1.422,1.39,1.55,.071),i(Kh(r),-2.061,.795,.023,1.55,.081);for(let o of[-1.31,1.31])for(let a of[-.79,.79])e.add(ot(Y.farWheel,Mc,o,a,.33));let s;return{root:t,animate(o){e.visible=!!o.lod,!o.lod&&!s&&(s=u1(r),t.add(s.root)),s&&(s.root.visible=!o.lod),o.lod||s.animate(o)}}}var Os=new Map,jh={},Ht=r=>(Os.has(r)||Os.set(r,new _e({color:r})),Os.get(r)),Fn=(r,t)=>jh[r]??(jh[r]=t()),pe=(r,t,e,n)=>Fn(`r${r},${t},${e},${n}`,()=>new se(r,t,e,1,n)),Pt=(r,t,e)=>Fn(`b${r},${t},${e}`,()=>new Ct(r,t,e)),qe=(r,t,e=10)=>Fn(`c${r},${t},${e}`,()=>{let n=new Bt(r,r,t,e);return n.rotateX(Math.PI/2),n}),bc=(r,t,e,n=10)=>Fn(`y${r},${t},${e},${n}`,()=>{let i=new Bt(r,t,e,n);return i.rotateX(Math.PI/2),i}),yo=(r,t,e=12)=>Fn(`q${r},${t},${e}`,()=>new Bt(r,r,t,e)),f1=r=>Fn(`s${r}`,()=>new Jn(r,12,10)),Sc=(r,t,e)=>Fn(`t${r},${t},${e}`,()=>{let n=new fe(r,t,8,18,e);return n.rotateX(Math.PI/2),n}),Z=(r,t,e=0,n=0,i=0,s=0,o=0,a=0)=>{let l=new ue(r,t);return l.position.set(e,n,i),l.rotation.set(s,o,a),l},tu=[["#6fd0b8","#f2ead8"],["#f0c53d","#26282d"],["#f0a0b8","#f5f1e8"],["#c9ccd2","#2a2d33"],["#d8402f","#efe8da"],["#3a6fd0","#e8e2d4"],["#26282d","#c9ccd2"]],eu="#232529",nu="#151517",iu="#b8bdc6";if(!Os.has("glow")){let r=new _e({color:"#fff3cf"});r.userData.glow=!0,Os.set("glow",r)}function Qh(r){let t=new wt,e=Ht(nu),n=Ht(iu),i=Ht("#2b2e33");t.add(Z(Sc(.21,.075,Math.PI*2),e)),t.add(Z(yo(.135,.06),n)),t.add(Z(yo(.045,.09),i));for(let s=0;s<3;s++)t.add(Z(Pt(.24,.03,.03),n,0,0,0,0,s*Math.PI/3));return t.add(Z(yo(.02,.17),n)),r.push(t),t}function d1(r=0){let t=r%7,[e,n]=tu[t],i=Ht(e),s=Ht(n),o=Ht(eu),a=Ht(iu),l=Ht("#8a1712").clone();l.userData.glow=!1;let c=new wt,u=[],h=Qh(u);h.position.set(-.62,0,.285),c.add(h);let d=new wt;d.position.set(.45,0,0),c.add(d);let f=Qh(u);f.position.set(.15,0,.285),d.add(f),d.add(Z(bc(.024,.028,.85),a,.065,.12,.715,0,-.201)),d.add(Z(bc(.024,.028,.85),a,.065,-.12,.715,0,-.201)),d.add(Z(qe(.022,.66,8),a,-.02,0,1.13,Math.PI/2)),d.add(Z(qe(.032,.14,8),o,-.02,.26,1.13,Math.PI/2)),d.add(Z(qe(.032,.14,8),o,-.02,-.26,1.13,Math.PI/2)),d.add(Z(pe(.166,.253,.111,.04),i,-.014,0,1.102,0,-.16)),d.add(Z(Pt(.084,.165,.012),o,-.036,0,1.161,0,-.16)),d.add(Z(Pt(.063,.122,.014),Ht("#60d1cb"),-.04,0,1.166,0,-.16));for(let _ of[-1,1])d.add(Z(qe(.009,.152,6),a,.027,.244*_,1.117,Math.PI/2,0,.22*_)),d.add(Z(pe(.057,.079,.048,.019),Ht("#ffa931"),.117,.164*_,.97)),c.add(Z(qe(.034,.297),a,-.54,.141*_,.428,0,.462)),c.add(Z(qe(.017,.207),o,-.77,.142*_,.671,.25*_,-.21)),c.add(Z(Pt(.227,.016,.062),s,-.434,.18*_,.639,0,-.21)),c.add(Z(Pt(.128,.017,.014),a,-.434,.189*_,.642,0,-.21)),c.add(Z(Pt(.203,.039,.027),s,.123,.19*_,.229));d.add(Z(qe(.012,.22,6),a,-.02,.33,1.26)),d.add(Z(qe(.012,.22,6),a,-.02,-.33,1.26)),d.add(Z(qe(.05,.02,10),o,-.03,.36,1.38,.35)),d.add(Z(qe(.05,.02,10),o,-.03,-.36,1.38,-.35)),d.add(Z(bc(.088,.078,.1),s,.13,0,.98,0,-.2)),d.add(Z(f1(.075),Ht("glow"),.17,0,.97));let p=Fn("ls",()=>{let _=new Bt(.34,.34,.62,16,1,!0,Math.PI/2-1.15,2.3);return _.rotateX(Math.PI/2),_});d.add(Z(p,i,-.15,0,.62)),d.add(Z(pe(.3,.1,.42,.04),s,-.15,0,.94)),d.add(Z(Sc(.3,.05,Math.PI*.75),s,.15,0,.32,0,-.39)),c.add(Z(pe(.65,.37,.09,.03),o,.02,0,.235)),c.add(Z(Pt(.44,.3,.02),s,.02,0,.285)),c.add(Z(pe(.85,.36,.42,.1),i,-.35,0,.5)),c.add(Z(pe(.7,.18,.36,.06),s,-.32,0,.335)),c.add(Z(pe(.21,.31,.36,.09),i,.34,0,.68)),c.add(Z(pe(.64,.36,.12,.05),o,-.18,0,.72)),c.add(Z(pe(.3,.08,.26,.03),o,-.4,0,.655)),c.add(Z(pe(.373,.363,.064,.028),Ht("#353940"),-.299,0,.761));for(let _=0;_<5;_++)c.add(Z(Pt(.007,.282,.007),Ht("#20232c"),-.43+_*.059,0,.793));c.add(Z(Pt(.18,.26,.02),a,-.82,0,.72)),c.add(Z(Pt(.05,.23,.08),l,-.84,0,.6,0,0,0)),c.add(Z(Pt(.02,.2,.11),Ht("#e8e6df"),-.919,0,.414,0,-.24));for(let _=0;_<4;_++)c.add(Z(Pt(.008,.018,.037),Ht("#286771"),-.931,(_-1.5)*.04,.418,0,-.24));t%3===1?(c.add(Z(pe(.337,.416,.262,.047),o,-.754,0,.864)),c.add(Z(pe(.343,.428,.089,.031),i,-.754,0,.986)),c.add(Z(Pt(.016,.309,.039),Ht("#b5251b"),-.926,0,.919))):(c.add(Z(pe(.086,.297,.146,.039),o,-.764,0,.813,0,-.16)),c.add(Z(Pt(.012,.239,.051),i,-.81,0,.817,0,-.16))),c.add(Z(Sc(.3,.055,Math.PI),s,-.62,0,.3)),c.add(Z(pe(.16,.2,.34,.05),i,-.74,0,.6)),c.add(Z(Pt(.77,.025,.03),a,-.35,.215,.5)),c.add(Z(Pt(.77,.025,.03),a,-.35,-.215,.5));let g=Z(qe(.012,.3,6),o,.02,.17,.16,.55);c.add(g);function x(_){let v=_.spin||0,m=_.steer||0;for(let b of u)b.rotation.y=v;d.rotation.z=m,d.rotation.y=-(_.bent||0)*.22,g.visible=!!_.parked||_.own&&Math.abs(_.speed)<.01;let y=!!_.braking;l.color.set(y?"#ff3524":"#8a1712"),l.userData.glow=y}return{root:c,animate:x}}function su(r=0){let t=new wt,e=new wt,n=Ht(tu[r%7][0]),i=Ht(eu);t.add(e);for(let o of[-.62,.61])e.add(Z(yo(.285,.129,8),Ht(nu),o,0,.283));e.add(Z(Pt(.826,.347,.414),n,-.346,0,.508)),e.add(Z(Pt(.631,.345,.097),i,-.214,0,.759)),e.add(Z(Pt(.59,.319,.086),i,.083,0,.254)),e.add(Z(Pt(.11,.365,.811),n,.463,0,.661,0,-.138)),e.add(Z(Pt(.063,.631,.054),i,.416,0,1.102));let s;return{root:t,animate(o){e.visible=!!o.lod,!o.lod&&!s&&(s=d1(r),t.add(s.root)),s&&(s.root.visible=!o.lod),o.lod||s.animate(o)}}}var Gt=new En(1,0),qi=new Ms(1),p1=new Zn(1,1,5).rotateX(Math.PI/2),m1=new fe(1,.13,6,12).rotateY(Math.PI/2),wc=new Map,Yi=3221305,Zi=5653586,vo=1644584,Bs=10372919,Ki=16732442,_o=16764760;function ii(r,t,e,n){let i=new wt;return i.position.set(t,e,n),r.add(i),i}function ft(r,t,e,n,i,s,o,a,l){if(!wc.has(e)){let u=new _e({color:e});u.userData.glow=e===Ki||e===_o,wc.set(e,u)}let c=new ue(t,wc.get(e));return c.position.set(n,i,s),c.scale.set(o,a,l),r.add(c),c}function ru(){let r=new wt,t=ii(r,0,0,1.14),e=ii(t,0,0,.21),n=ii(e,.23,0,1.13),i=[],s=[],o=[];ft(t,Gt,vo,0,0,0,.43,.53,.34),ft(e,Gt,Ki,0,0,.35,.34,.46,.52),ft(e,Gt,Yi,0,0,.59,.5,.73,.62),ft(e,m1,Bs,.41,0,.56,.303,.303,.303);let a=ft(e,qi,_o,.465,0,.56,.16,.24,.258);ft(n,Gt,vo,0,0,.05,.328,.375,.314),ft(n,Gt,Zi,-.045,0,.221,.323,.369,.211),ft(n,Gt,Yi,.202,0,-.112,.159,.29,.117);for(let c of[-1,1]){ft(n,qi,_o,.29,c*.128,.09,.052,.161,.037).rotation.x=-c*.21,ft(n,Gt,Zi,.215,c*.153,.164,.143,.212,.071).rotation.x=-c*.21,ft(n,p1,Bs,-.147,c*.27,.34,.109,.128,.42).rotation.x=-c*.53;for(let p=0;p<3;p++){ft(e,Gt,p%2?Zi:Yi,.069,c*(.31+p*.096),.183+p*.256,.373,.239,.191).rotation.x=c*.37;let g=ft(e,qi,p===1?Ki:Bs,-.372,c*(.33+p*.18),.98-p*.066,.152,.137,.556-p*.04);g.rotation.set(-c*(.23+p*.19),-.62,0),o.push(g)}let u=ii(t,0,.328*c,-.078),h=ii(u,.034,0,-.473);i.push({thigh:u,knee:h,k:c}),ft(u,Gt,Yi,0,0,-.208,.259,.274,.363),ft(h,Gt,Ki,0,0,-.012,.232,.237,.186),ft(h,Gt,Zi,.105,0,-.131,.237,.261,.278),ft(h,Gt,vo,0,0,-.294,.26,.26,.27),ft(h,Gt,Yi,.089,0,-.47,.357,.294,.142);for(let p=-1;p<2;p++)ft(h,qi,Bs,.336,p*.127,-.507,.134,.075,.072);let d=ii(e,0,c*.728,.746),f=ii(d,0,c*.103,-.585);s.push({arm:d,elbow:f,k:c}),ft(d,Gt,Ki,0,0,-.064,.354,.322,.354),ft(d,Gt,Zi,0,.035*c,.08,.416,.421,.343),ft(d,Gt,vo,.008,.089*c,-.309,.214,.248,.327),ft(f,Gt,Ki,0,0,-.143,.253,.266,.348),ft(f,Gt,Yi,0,.037*c,-.278,.337,.33,.369),ft(f,Gt,Zi,.024,0,-.58,.29,.32,.254);for(let p=-1;p<2;p++)ft(f,qi,Bs,.145,.152*p,-.716,.133,.092,.229).rotation.y=-.22,ft(f,qi,_o,.305,.101*p,-.276,.034,.024,.156).rotation.y=.06}function l(c){let u=Math.sin(c.phase)*(c.step??c.speed),h=Math.sin(c.time*3),d=Math.sin(Math.PI*c.punch);t.position.z=1.14+.068*Math.abs(u),e.rotation.set(0,.086+.058*h+.16*d,-u*.19-.25*d),n.rotation.y=-.11-.046*h,a.rotation.x=c.time*1.83,a.scale.y=.23+.039*h;for(let f of o)f.position.z=.965+Math.sin(c.time*3+f.position.y)*.061;for(let{thigh:f,knee:p,k:g}of i)f.rotation.y=.62*g*u-.09,p.rotation.y=.14+.45*Math.max(0,-u*g);for(let{arm:f,elbow:p,k:g}of s)f.rotation.y=-.39*g*u-.13-(g===-1?1.46*d:0),f.rotation.x=g*(.17+h*.04),p.rotation.y=-.33-.093*h}return{root:r,animate:l}}var g1=`#version 300 es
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
}`,x1=`#version 300 es
precision highp float;
in vec4 pixel;
out vec4 frag;
uniform float soft;
void main(){
  float fade=mix(1.,.67*smoothstep(1.5,6.2,1./gl_FragCoord.w),soft);
  frag=vec4(pixel.rgb,pixel.a*fade);
}`,y1=new C(0,0,1),v1=new C(0,1,0),je=new Ot,gn=new C,zs=new C,Nn=new ze,kn=new C,ou=new Bt(.5,.5,.36,14),_1=new En(.5,0),M1=new Ct,Tc=new En(1,1),b1=new Bt(.5,.5,1,5,1,!0),S1=new fe(1,.013,4,64),Mo=21,Ec=class{constructor(t,e){this.n=0,this.data=new Float32Array(32*Mo),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao);for(let[n,i]of["position","normal"].entries())t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,e.attributes[i].array,t.STATIC_DRAW),t.vertexAttribPointer(n,3,t.FLOAT,!1,0,0),t.enableVertexAttribArray(n);this.index=!!e.index,this.index&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(e.index.array),t.STATIC_DRAW)),this.count=this.index?e.index.count:e.attributes.position.count,this.stream=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.stream);for(let n=0;n<6;n++)t.vertexAttribPointer(n+2,n===5?1:4,t.FLOAT,!1,4*Mo,n*16),t.enableVertexAttribArray(n+2),t.vertexAttribDivisor(n+2,1);t.bindVertexArray(null)}add(t,e,n,i){let s=this.n++*Mo;if(s>=this.data.length){let a=new Float32Array(this.data.length*2);a.set(this.data),this.data=a}let o=this.data;o.set(t.elements,s),s+=16,o[s++]=(e>>16&255)/255,o[s++]=(e>>8&255)/255,o[s++]=(e&255)/255,o[s++]=n,o[s]=i}draw(t){this.n&&(t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.stream),t.bufferData(t.ARRAY_BUFFER,this.data,t.STREAM_DRAW,0,this.n*Mo),this.index?t.drawElementsInstanced(t.TRIANGLES,this.count,t.UNSIGNED_SHORT,0,this.n):t.drawArraysInstanced(t.TRIANGLES,0,this.count,this.n),this.n=0)}},bo=class{constructor(t){this.gl=t,this.groups=[new Map,new Map,new Map];let e=this.program=t.createProgram();for(let[n,i]of[[t.VERTEX_SHADER,g1],[t.FRAGMENT_SHADER,x1]]){let s=t.createShader(n);if(t.shaderSource(s,i),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(s));t.attachShader(e,s),t.deleteShader(s)}if(t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));for(let n of["vp","eye","sun","night","soft"])this[n]=t.getUniformLocation(e,n)}add(t,e,n,i=1,s=!1,o=0){if(!(i>.003))return;let a=this.groups[s?2:i<1?1:0],l=a.get(t);l||a.set(t,l=new Ec(this.gl,t)),l.add(e,n,i,o)}actor(t,e){if(t.root.updateMatrixWorld(),t.root.traverseVisible(i=>{if(!i.isMesh)return;let s=i.material;this.add(i.geometry,i.matrixWorld,s.color.getHex(),s.opacity,!1,e.hit>.6?2:s.userData.glow?0:1)}),e.vehicle){let i=e.kind==="car";je.makeRotationZ(e.yaw).scale(kn.set(i?2.23:.95,i?.93:.34,.032)).setPosition(e.x,e.y,e.base+.125),this.add(Tc,je,527643,.45);return}if(e.seat)return;let n=e.type==="beast"?.9:.44;je.makeScale(n,n*.81,.022).setPosition(e.x,e.y,e.base+.13),this.add(Tc,je,1250854,.44)}ball(t,e,n,i,s,o,a=!0){je.makeScale(i,i,i).setPosition(t,e,n),this.add(Tc,je,s,o,a)}line(t,e,n,i,s,o,a,l,c,u=!0){gn.set(i-t,s-e,o-n);let h=gn.length();h<1e-6||(zs.set(t+gn.x/2,e+gn.y/2,n+gn.z/2),kn.set(a,h,a),Nn.setFromUnitVectors(v1,gn.normalize()),this.add(b1,je.compose(zs,Nn,kn),l,c,u))}ring(t,e,n,i,s,o,a,l=0,c=0,u=1){i>.001&&(Nn.setFromUnitVectors(y1,gn.set(l,c,u).normalize()),kn.set(i,i,Math.max(i,s*36)),this.add(S1,je.compose(zs.set(t,e,n),Nn,kn),o,a,!0))}rubble(t){let e=t.size*Math.min(1,t.life*2);Nn.setFromAxisAngle(gn.set(.39,.72,.53).normalize(),t.rot);let n=t.kind==="wheel",i=t.kind==="stone",s=t.kind==="glass"||t.kind==="metal";n&&Nn.setFromAxisAngle(gn.set(0,1,0),t.rot),kn.set(e,e*(n?1:.67),e*(n?1:s?.16:.62)),this.add(n?ou:i?_1:M1,je.compose(zs.set(t.x,t.y,t.z),Nn,kn),t.color,1,!1,1),n&&this.add(ou,je.compose(zs,Nn,kn.set(e*.58,e*1.06,e*.58)),10003370,1,!1,1)}flush(t,e,n){let i=this.gl;i.useProgram(this.program),i.uniformMatrix4fv(this.vp,!1,t.elements),i.uniform3fv(this.eye,e),i.uniform3fv(this.sun,n.uSun),i.uniform1f(this.night,n.uNight);for(let s=0;s<3;s++){i.uniform1f(this.soft,s===2?1:0),s===1&&(i.depthMask(!1),i.enable(i.BLEND)),s===2&&i.blendFunc(i.SRC_ALPHA,i.ONE);for(let o of this.groups[s].values())o.draw(i)}i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.disable(i.BLEND),i.depthMask(!0),i.bindVertexArray(null)}};var Ze=Math,w1=2*Ze.PI,Lt=Ze.sin,Fe=Ze.cos,So=Ze.hypot,Ac=Ze.pow,Ye=Ze.min,Qe=Ze.max,T1=Ze.abs,E1=Ze.sqrt;function Yt(r){return r|=0,r=Ze.imul(r^r>>>16,73244475),r=Ze.imul(r^r>>>16,73244475),r^=r>>>16,(r>>>0)/4294967296}function si(r){let t=Yt(r)*w1,e=Yt(r+101)*2-1,n=E1(Qe(0,1-e*e));return[Fe(t)*n,Lt(t)*n,e]}function A1(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,o=t.life,a=(t.seed|0)^461845907,l=Qe(4,t.radius||17),c=Ye(1,s*5)*Ye(1,(o-s)*3);if(c<=0)return;let u=[-.371,.928,0,-.896,-.358,.258],h=[.196,-.981,0,.277,.055,-.922],d=s*1.6,f=Qe(1.1,l*.19)*Ye(1,s*4);r.ball(e,n,i,f*1.9,1326335,.28*c),r.ball(e,n,i,f,132108,.94*c,!1),r.ring(e,n,i,f,f*.1,10478847,.92*c,.2,.15,.97),r.ring(e,n,i,f*.97,f*.07,4029951,.75*c,.95,-.2,.2);for(let x=0;x<4;x++){let _=d*(.5+x*.17)+x*1.4,v=Lt(_)*.5,m=Fe(_*.8+x)*.5,y=So(v,m,1),b=f*(1.55+x*.5);r.ring(e,n,i,b,Qe(.1,b*.055),x&1?7329535:2252031,(.5-x*.07)*c,v/y,m/y,1/y)}r.ring(e,n,i,l*.98,.07,3107839,.16*c,.1,.15,1);for(let x=0;x<6;x++){let _=x&1?u:h,v=d*(2.1+x%3*.5)+x*1.1,m=f*(2.2+x%3*.6)+Lt(s*3+x)*.2,y=f*(.14+x%3*.04);for(let b=0;b<2;b++){let R=v-b*.24,E=Fe(R),M=Lt(R);r.ball(e+m*(E*_[0]+M*_[3]),n+m*(E*_[1]+M*_[4]),i+m*(E*_[2]+M*_[5]),b?y*.55:y,b?3108351:x&1?13169407:5215999,(b?.45:.8)*c)}}let p=f*1.25,g=l*.98-p;for(let x=0;x<26;x++){let _=a+x*271,v=si(_+7),m=(s*(.45+.55*Yt(_+3))+Yt(_+5))%1,y=p+g*Ac(1-m,1.25),b=y+g*.14*(.5+Yt(_+9))*(.35+.65*m),R=c*(.14+.86*m*m)*Ye(1,(1-m)*8+.15),E=x%3;r.line(e+v[0]*b,n+v[1]*b,i+v[2]*b,e+v[0]*y,n+v[1]*y,i+v[2]*y,.07+Yt(_+13)*.06,E==0?16777215:E==1?8380671:4029951,R)}}function R1(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,o=t.life,a=t.yaw||0,l=(t.seed|0)^1759714724,c=Qe(.6,t.radius||2),u=Ye(1,s*9)*Ye(1,(o-s)*5);if(u<=0)return;let h=Fe(a),d=Lt(a);for(let f=7;f>=0;f--){let p=f/7,g=c*(.8+f*1.1),x=Lt(s*10+f*.9+l)*c*.2*p;r.ball(e-h*g-d*x,n-d*g+h*x,i+Fe(s*8+f*1.1)*c*.18*p,c*(.16+.74*(1-p)*(1-p)),f&1?16738842:16719667,(.4*(1-p)*(1-p)+.04)*u)}r.ball(e,n,i,c*1.45,16722474,.35*u),r.ball(e,n,i,c*.84,2359304,.88*u,!1),r.ring(e,n,i,c*.98,c*.16,16751194,.9*u,h,d,.1),r.ring(e,n,i,c*.93,c*.1,16725576,.75*u,-d,h,.25);for(let f=0;f<7;f++){let p=l+f*313,g=si(p),x=c*(1.5+.9*Yt(p+3)+.25*Lt(s*11+f)),_=.55+.45*Lt(s*18+f*2.2);r.line(e+g[0]*c*.95,n+g[1]*c*.95,i+g[2]*c*.95,e+g[0]*x,n+g[1]*x,i+g[2]*x,.07,f%3?16742970:16765088,.55*_*u)}for(let f=0;f<5;f++){let p=l+f*173+5,g=si(p),x=e-h*(c+.4),_=n-d*(c+.4),v=i,m=c*(1.8+1.6*Yt(p+2)),y=x-h*m*.5+g[0]*c*.35,b=_-d*m*.5+g[1]*c*.35,R=v+g[2]*c*.35,E=x-h*m+g[0]*c*.15,M=_-d*m+g[1]*c*.15,T=v+g[2]*c*.15,S=T1(.35+.35*Lt(s*24+f*1.9))*u;r.line(x,_,v,y,b,R,.06,16730682,S),r.line(y,b,R,E,M,T,.05,16751194,S*.8)}}function C1(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,o=t.life,a=(t.seed|0)^1013904242,l=Qe(2,t.radius||7),c=Ye(1,s*6)*Ye(1,(o-s)*3.5);if(c<=0)return;let u=l*.62*Ye(1,.35+s*3);r.ball(e,n,i,u*1.45,5907199,.26*c),r.ball(e,n,i,u,459544,.95*c,!1),r.ring(e,n,i,u,u*.075,13214975,.9*c,.1,.15,1),r.ring(e,n,i,u*.97,u*.055,9063935,.75*c,1,.2,.15);for(let f=0;f<18;f++){let p=a+f*137+9,g=si(p),x=si(p+31),_=g[0]*x[0]+g[1]*x[1]+g[2]*x[2],v=g[0],m=g[1],y=g[2],b=x[0]-v*_,R=x[1]-m*_,E=x[2]-y*_,M=So(b,R,E)||1;b/=M,R/=M,E/=M;let T=-1.2-Yt(p+3)*.5,S=1.2+Yt(p+5)*.5,w=f&1?4761343:16727381,P=.07+.09*Yt(p+7),D=0,A=0,I=0;for(let L=0;L<=4;L++){let F=T+(S-T)*L/4,H=u*(1.08+(L&&L<4?.1*Lt(s*9+f*1.7+L*2.3):0)),G=Fe(F),J=Lt(F),j=e+H*(G*v+J*b),ht=n+H*(G*m+J*R),it=i+H*(G*y+J*E);L&&r.line(D,A,I,j,ht,it,P,w,.78*c),D=j,A=ht,I=it}}for(let f=0;f<6;f++){let p=s*(.35+f*.08)+f*1.1,g=Lt(p)*.8,x=Fe(p*1.25+f)*.8,_=Fe(p*.7+f*.5)*.65,v=So(g,x,_)||1;r.ring(e,n,i,u*(1.14+.07*(f%3)),.13,f<3?3114751:16725328,.62*c,g/v,x/v,_/v)}let h=Fe(s*3.3)*u*.4*Lt(s*5.2),d=Lt(s*3.3)*u*.4*Lt(s*5.2);r.ball(e+h,n+d,i+u*.08,u*.3,3112447,.82*c),r.ball(e-h,n-d,i-u*.08,u*.3,16723789,.82*c),r.ball(e,n,i,u*.13,16777215,.85*c);for(let f=0;f<6;f++){let p=s*(2.1+f*.13)+f*.8,g=u*(1.22+.07*(f%2));r.ball(e+g*Fe(p),n+g*Lt(p),i+g*.55*Lt(p*1.3+f),.16+.07*(f%2),f&1?6994175:16734830,.8*c)}}function I1(r,t){let e=t.x,n=t.y,i=t.z,s=t.age,o=t.life,a=(t.seed|0)^1540483477,l=Qe(2,t.radius||6),c=Ye(1,Qe(0,s/o)),u=1-Ac(1-c,2.4),h=l*(.1+.9*u),d=Ye(1,s*14)*Ac(1-c,1.6);if(d<=0)return;let f=Qe(0,1-c*3);f>0&&(r.ball(e,n,i,l*.2*f,14862591,.75*f),r.ball(e,n,i,l*.4*f,8006911,.32*f));for(let x=0;x<8;x++){let _=x*1.5708+.35+(x>3?.65:0),v=Lt(_)*.9,m=Fe(_)*.9,y=.4+.45*Lt(x*2.1+.5),b=So(v,m,y)||1,R=h*(x>3?.58+.06*(x-4):1);r.ring(e,n,i,R,Qe(.05,R*.035),x>3?x&1?14264063:10112511:x&1?11889663:7286015,(x>3?.26:.52)*d,v/b,m/b,y/b)}let p=[15785471,11691775,8006911],g=[15917311,11889663,8006911];for(let x=0;x<18;x++){let _=a+x*211+7,v=si(_),m=h*(.72+.5*Yt(_+3)),y=h*.22,b=.07+.06*Yt(_+4),R=p[x%3],E=e+v[0]*y,M=n+v[1]*y,T=i+v[2]*y;for(let S=1;S<=3;S++){let w=y+(m-y)*S/3,P=h*.13*(1-.45*S/3)*S/3,D=e+v[0]*w+P*(Lt(s*23+x*1.7+S*2.1)+Yt(_+S*53)-.5),A=n+v[1]*w+P*(Fe(s*19+x*1.3+S*1.7)+Yt(_+S*71)-.5),I=i+v[2]*w+P*(Lt(s*21+x*2.3+S*1.3)+Yt(_+S*97)-.5);r.line(E,M,T,D,A,I,b,R,.85*d),E=D,M=A,T=I}}for(let x=0;x<18;x++){let _=a+x*167+17,v=si(_),m=h*(.4+.85*Yt(_+3));r.ball(e+v[0]*m,n+v[1]*m,i+v[2]*m,l*(.025+.03*Yt(_+5)),g[x%3],.8*d)}}function au(r,t){if(!r||!t)return;let e=t.kind;e=="blue"?A1(r,t):e=="red"?R1(r,t):e=="purple"?C1(r,t):e=="burst"&&I1(r,t)}var ri=Math,cu=ri.imul,st=ri.sin,Et=ri.cos,tn=2*ri.PI,Vs=r=>r<0?0:r>1?1:r,Zt=(r,t)=>r>t?r:t,Dt=(r,t)=>r<t?r:t,P1=(r,t)=>{let e=cu(r^t,73244475);return e=cu(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296};function lu(r,t){let{kind:e,x:n,y:i,z:s}=t,o=t.yaw||0,a=t.radius||1,l=t.age||0,c=t.life||1,u=t.seed|0,h=Vs(l/c),d=Et(o),f=st(o),p=r.ball.bind(r),g=r.line.bind(r),x=r.ring.bind(r),_=(m,y,b)=>[n+m*d-y*f,i+m*f+y*d,s+b],v=(m,y)=>P1(m,u+y);if(e==="cut"){let m=M=>Math.min(M,h*M*2.9),y=m(a),b=Zt(0,y-a*(1-h)),R=(M,T,S=0)=>_(M,T,Zt(.94-s,M*(t.slope||0))+S),E=Vs((1-h)*3.2);for(let M=-10;M<=10;M++){let T=M*.58,S=b+Math.abs(M)*.24;if(g(...R(S,T),...R(y-Math.abs(M)*.27,T),M===0?.156:.047,Math.abs(M)===10?16777215:16724511,E*(M===0?.94:.37)),M<10){let w=R(y-M*M*.035,T),P=R(y-(M+1)**2*.035,T+.58);g(...w,...P,.48,15204409,.63*E),g(...w,...P,.119,16775408,E)}}for(let M=0;M<38;M++){let T=y*v(M,7),S=(v(M,9)-.5)*11;g(...R(T,S),...R(T+.45,S+.11,v(M,89)-.33),.044,16764795,E)}}else if(e==="domain"){let m=Zt(1,a),y=m*.72,b=Vs(Dt(h*6,(1-h)*3)),R=b*(.65+.35*st(l*4.2)**2),E=o+l*.18,M=Zt(.045,Dt(.25,m*.0055)),T=[.17,.44,.73,.98],S=[.28,.62,.98,1.3];for(let w=0;w<4;w++)x(n,i,s+.04,m*T[w],M,w&1?5758207:11101695,b*(.55+.25*st(l*3+w)**2),0,0,1);for(let w=0;w<4;w++)x(n,i,s+y*st(S[w]),m*Et(S[w]),M*.8,w&1?7989503:6126847,b*.42*R,0,0,1);for(let w=0;w<14;w++){let P=E+w*tn/14,D=[n+m*Et(P),i+m*st(P),s];for(let A=1;A<=6;A++){let I=A/6*ri.PI/2,L=m*Et(I),F=[n+L*Et(P),i+L*st(P),s+y*st(I)];g(...D,...F,M,w&1?6284799:7829503,b*(.26+.22*st(l*4.7+A*.85+w*.7)**2)),D=F}}for(let w=0;w<40;w++){let P=.18+v(w,21)*1.28,D=E*(w&1?1:-1)+v(w,22)*tn+l*.14*(w&1?1:-1),A=Dt(1.52,P+.07+v(w,23)*.03),I=(v(w,24)-.5)*.14,L=m*Et(P),F=m*Et(A);g(n+L*Et(D),i+L*st(D),s+y*st(P),n+F*Et(D+I),i+F*st(D+I),s+y*st(A),M,w%4?8051199:16777215,b*(.28+.4*st(l*9+w*1.7)**2))}for(let w=0;w<16;w++){let P=o+l*.5+w*tn/16,D=Et(P),A=st(P);g(n+D*m*.19,i+A*m*.19,s+.05,n+D*m*.94,i+A*m*.94,s+.05,M*.8,w&1?6284799:12613887,b*(.36+.18*st(l*5+w)**2))}for(let w=0;w<28;w++){let P=o+l*.85*(w&1?1:-1)+v(w,51)*tn,D=m*(.29+.63*v(w,52)),A=m*(.035+.05*v(w,53)),I=Et(P),L=st(P),F=n+I*D,H=i+L*D;g(F+L*A,H-I*A,s+.07,F-L*A,H+I*A,s+.07,M*.85,w%3?6809343:w&1?11692031:16777215,b*(.36+.44*st(l*8+w*2.1)**2))}for(let w=0;w<32;w++){let P=.22+v(w,61)*1.25,D=o+l*.12+v(w,62)*tn,A=m*Et(P);p(n+A*Et(D),i+A*st(D),s+y*st(P),Zt(.06,Dt(.36,m*.007)),w%3?8841983:16777215,b*(.34+.36*st(l*6+w*2.3)**2))}}else if(e==="lava"){let m=Zt(1,a),y=Vs(Dt(h*5,(1-h)*3)),b=Zt(.07,Dt(.3,m*.006)),R=[.16,.36,.6,.84,.99];for(let E=0;E<5;E++)x(n,i,s+.04,m*R[E],b,E&1?16742936:16758062,y*(.5+.22*st(l*3+E)**2),0,0,1);for(let E=0;E<12;E++){let M=o+E*tn/12+v(E,7)*.3;g(n+Et(M)*m*.16,i+st(M)*m*.16,s+.04,n+Et(M)*m*.9,i+st(M)*m*.9,s+.04,b*.8,E&1?16730898:16752672,y*.4*(.7+.3*st(l*5+E)**2))}p(n,i,s+.04+m*.035,Zt(.35,Dt(.73,m*.019)),16732430,y*.36*(.75+.25*st(l*13)**2)),p(n,i,s+.04+m*.04,Zt(.2,Dt(.36,m*.018)),16770183,y*.52);for(let E=0;E<32;E++){let M=(l*(.55+.5*v(E,12))+v(E,13))%1,T=M/.86;if(T>1)continue;let S=o+v(E,14)*tn,w=v(E,15),P=m*(.02+(.1+.26*w)*T),D=m*(.035+1.82*T-1.86*T*T),A=Zt(0,T-.09),I=m*(.02+(.1+.26*w)*A),L=m*(.035+1.82*A-1.86*A*A),F=y*(.55+.35*st(l*18+E*1.9)**2)*(1-T*.35),H=E%3?E%3===1?16756778:16734738:16773792;g(n+Et(S)*I,i+st(S)*I,s+L,n+Et(S)*P,i+st(S)*P,s+D,b*(.8+.6*v(E,16)),H,F),p(n+Et(S)*P,i+st(S)*P,s+D,Zt(.09,Dt(.7,m*.011*(.6+.7*v(E,17)))),H,Dt(1,F*1.2))}for(let E=0;E<36;E++){let M=(l*(.42+.38*v(E,31))+v(E,32))%1,T=o+v(E,33)*tn,S=m*(.12+.84*ri.sqrt(v(E,34))),w=m*(.58+.36*v(E,35)),P=Zt(0,M-.075),D=y*(.5+.4*st(l*16+E*2.3)**2),A=Et(T),I=st(T),L=S-m*.12*(1-M),F=S-m*.12*(1-P),H=s+w*(1-M)**1.65,G=s+w*(1-P)**1.65,J=n+A*L,j=i+I*L;g(n+A*F,i+I*F,G,J,j,H,b*(.7+.5*v(E,36)),16764726,D*.9),p(J,j,H,Zt(.07,Dt(.5,m*.008*(.6+.7*v(E,37)))),E%3?16766551:16777215,Dt(1,D*1.25))}}else if(e==="hit"){let m=Dt(8,Zt(.25,a)),y=Vs(Dt(h*24,(1-h)*2.4)),b=1-(1-h)**2,R=1-h,E=Zt(.025,Dt(.2,m*.035));p(n,i,s,Zt(.14,Dt(1.1,m*.22))*(1-h*.45),16777215,Dt(1,y*1.1)),p(n,i,s,Zt(.24,Dt(1.8,m*.42))*(1-h*.55),16766042,Dt(1,y*.55)),x(n,i,s+m*.05,m*(.15+1.5*b),E*.7,16758062,y*.6*(1-h*.5),d,f,0);for(let M=0;M<10;M++){let T=o+M*tn/10+.18+l*2,S=m*(1.55+.9*v(M,30))*b,w=st(T*2)*S*.12,P=_(Et(T)*S*.22,st(T)*S*.22,w*.3),D=_(Et(T)*S,st(T)*S,w);g(...P,...D,E*(.8+.6*v(M,32)),M%3?16761914:16774856,y*(.4+.3*v(M,31))*(1-b*.35))}for(let M=0;M<28;M++){let T=v(M,41)*tn,S=2*v(M,42)-1,w=ri.sqrt(1-S*S),P=w*Et(T),D=w*st(T),A=S,I=m*(1.2+1.9*v(M,43))*b,L=-m*(.5+.7*v(M,44))*h*h,F=n+P*I,H=i+D*I,G=s+A*I+L,J=m*(.22+.5*v(M,45))*R,j=F-P*J,ht=H-D*J,it=G-A*J,X=y*(.65+.35*v(M,46));g(j,ht,it,F,H,G,E*(.65+.4*v(M,47)),M%4?16758819:16774064,X*.85),p(F,H,G,Zt(.025,Dt(.22,m*.036*(.5+.7*v(M,48)))),M%5?16767315:16777215,Dt(1,X*1.15))}}}var wo=class{constructor(){this.reset()}reset(){this.scale=1,this.slow=0,this.fast=0}push(t){return t>0&&t<=250?(this.slow=t>45?this.slow+1:Math.max(0,this.slow-2),this.fast=t<28?this.fast+1:Math.max(0,this.fast-4),(this.slow>=30||this.fast>=120)&&(this.scale=this.slow>=30?Math.max(.65,this.scale-.12):Math.min(1,this.scale+.12),this.fast=this.slow=0),this.scale):this.scale}};var hu=Math.PI,To=class{constructor(t,e){this.g=e,this.engine=t,this.pace=new wo,this.draw=new bo(t.gl),this.rigs=new Map,this.distance=3.55,this.high=25,e.aimRay=()=>this.drone?null:this.camera(!0),t.damage=e.damage,t.drawActors=(...n)=>this.scene(...n)}scene(t,e,n){let i=this.g,s=this.draw,o={},a=i.rooms.active,l=a?null:i.traffic,c=l?.ride;a&&i.rooms.draw(s);let u=a?[i.player,...i.rooms.actors]:i.entities.slice();if(l)for(let h of l.cars){let d=lt(i.player,h);if(d>(this.drone?135:82)||h.dead)continue;h.lod=d>28&&h!==c;let f=new C(h.x,h.y,1).applyMatrix4(t);if(h!==c&&(f.z>1||f.z<-1||Math.abs(f.x)>1.55||Math.abs(f.y)>1.65))continue;let p=h.kind+h.variant,g=o[p]||0;o[p]=g+1;let x=p+":"+g;this.rigs.has(x)||this.rigs.set(x,(h.kind==="car"?$h:su)(h.variant));let _=this.rigs.get(x),v=i.damage.floor(h.x,h.y);_.root.position.set(h.x,h.y,v+.08+(h.fly||0)+(h.bounce||0)),_.root.rotation.set(h.roll||0,(h.fly||0)+(h.pitch||0),h.yaw,"ZXY"),_.animate(h),s.actor(_,{...h,base:v,vehicle:!0}),h.kind==="bike"&&h.driver&&u.push({type:"npc",x:h.x,y:h.y,z:v,base:v,yaw:h.yaw,variant:h.variant,seat:h,phase:0,speed:0})}for(let h of u){if(h.ragTime>0||h.hp<=0)continue;let d=h===i.player?c:h.seat;if(d?.kind==="car"||this.fadePlayer&&h===i.player&&!this.drone)continue;let f=lt(i.player,h);if(f>(this.drone?155:85)&&!h.boss)continue;if(h!==i.player){let y=new C(h.x,h.y,h.z+1).applyMatrix4(t);if(y.z>1||y.z<-1||Math.abs(y.x)>1.18||Math.abs(y.y)>1.5)continue}if(this.drone&&h.type==="npc"&&f>60)continue;let p=h.type+(h.type==="npc"?h.variant%8:""),g=o[p]||0;o[p]=g+1;let x=p+":"+g;this.rigs.has(x)||this.rigs.set(x,(h.type==="beast"?ru:_c)(h.type,h.variant));let _=this.rigs.get(x),v=h.hp<=0?Math.min(1,(.82-h.fall)*3.1):0,m=d?-.18:0;if(_.root.position.set(h.x+m*Math.cos(h.yaw),h.y+m*Math.sin(h.yaw),h.z+.082+v*.12+(d?.bounce||0)),_.root.rotation.set(d?.roll||0,d?.pitch||0,d?h.yaw:h.poseYaw??h.yaw,"ZXY"),_.root.scale.setScalar(h.boss?1.25:1),_.animate({...h,weaponPose:a?"":h.weaponPose,time:i.time+h.variant,ride:!!d}),s.actor(_,h),h===i.player&&i.arsenal?.active&&!a){let y=_.joints.arms.find(b=>b.k===-1).el;i.arsenal.hand=y.localToWorld(new C(.002,.031,-.309)).toArray()}if(h.windup>0){let y=.16+.04*Math.sin(i.time*23);s.line(h.x,h.y,h.z+2.25,h.x,h.y,h.z+2.25+y,.085,16723992,1,!1),s.ball(h.x,h.y,h.z+2.16,.051,16726305,1,!1)}if(h.guard&&s.ring(h.x,h.y,h.z+.19,.75,.04,6216703,.95),h.revived)for(let y=0;y<2;y++){let b=i.time*3+hu*y,R=h.z+1.18+y*.068;s.ring(h.x,h.y,R,.37,.024,3730175,.88,Math.sin(b)*.19,Math.cos(b)*.19,1),s.ball(h.x+.37*Math.cos(b),h.y+.37*Math.sin(b),R,.041,10219519,.9)}if(!a&&(h===i.player&&this.drone||h.boss||h.type==="guard"&&i.wanted||h.anger>0)){let y=h===i.player?3342335:h.boss?15546367:16725035,b=this.drone?yt(this.high*.026,.58,2.9):.73;if(s.ring(h.x,h.y,h.z+.185,(h.boss?1.41:1)*b,.023,y,.83),this.drone){let R=h.z+2.35+b*.25+.11*Math.sin(i.time*4),E=.46*b,M=Math.cos(i.yaw),T=Math.sin(i.yaw),S=h===i.player?1:-1;for(let w of[-1,1])s.line(h.x+E*w*T-E*S*M,h.y-E*w*M-E*S*T,R+.12,h.x+E*M*S,h.y+E*T*S,R,.145*b,y,1)}}}if(a){s.flush(t,e,n);return}if(i.ragdolls.draw(s,_c),i.arsenal?.draw(s),i.player.dash>0){let h=i.player;for(let d of[-1,1])s.line(h.x+d*h.dashY*.24,h.y-d*h.dashX*.24,h.z+.87,h.x-4*h.dashX,h.y-4*h.dashY,h.z+.76-h.vz*.15,.063,7793919,.74)}for(let h of i.debris)lt(h,i.player)<125&&s.rubble(h);for(let h of i.fx)if(!(lt(h,i.player)>h.radius+(this.drone?180:112)&&!["purple","red"].includes(h.kind))){if(["nova","punch","land","launch"].includes(h.kind)){Gh(s,h);continue}if(["blue","purple","red","burst"].includes(h.kind)?au(s,h):lu(s,h),h.kind==="lava"){let d=Math.min(1,h.age*4,(h.life-h.age)*2);for(let f=0;f<42;f++){let p=f*2.399,g=h.age*2+p,x=7+f*13%41,_=h.x+x*Math.cos(p),v=h.y+x*Math.sin(p),m=2+13*(.5+.5*Math.sin(g*2.4))**2;s.ball(_,v,.45,1.35,16595715,.7*d,!0),s.line(_,v,.05,_+Math.cos(p)*1.6,v+Math.sin(p)*1.6,m,1.26,16724232,.78*d),s.line(_,v,.04,_+Math.cos(p)*1.4,v+Math.sin(p)*1.4,m*.79,.54,16759846,.91*d),s.ball(_,v,m+Math.cos(g)*2,.49,16738579,.85*d)}}if(h.kind==="blue"||h.kind==="purple"||h.kind==="red"){let d=h.kind==="blue"?4.5:h.kind==="purple"?6.5:2.7,f=h.kind==="blue"?2534143:h.kind==="purple"?11225343:16722211,p=Math.min(1,h.age*6,(h.life-h.age)*6);for(let g=0;g<8;g++){let x=g*.785+Math.floor(h.age*9)*.65,_=[h.x,h.y,h.z];for(let v=1;v<9;v++){let m=d*(.55+v*.21),y=x+Math.sin(g*78.2+v*5.2+h.age*11)*.17,b=[h.x+Math.sin(y*1.78)*m*.55,h.y+Math.cos(y)*m,h.z+Math.sin(y)*m];s.line(..._,...b,.14,f,p*.56),s.line(..._,...b,.045,16184319,p*.7),_=b}}}if(h.kind==="domain"){let d=Math.sin(hu*h.age/h.life);for(let f=0;f<44;f++){let p=f%2?1:-1,g=f*.975+i.time*.45,x=h.radius,_=(h.age*10+f*7)%28;s.line(h.x+x*Math.cos(g),h.y+x*Math.sin(g),_,h.x-x*Math.cos(g),h.y-x*Math.sin(g),_+8*p,.125,16726064,d*.69)}}}s.flush(t,e,n)}camera(t=!1){let e=this.g,n=e.player;if(e.rooms.active){let b=e.rooms.camera();return this.fadePlayer=b.fadePlayer,b}let i=Math.cos(e.yaw),s=Math.sin(e.yaw);if(this.drone)return{eye:[n.x-i*this.high*.36,n.y-s*this.high*.36,this.high+n.z],at:[n.x,n.y,n.z+1],fov:52};let o=t?0:e.shake*e.shake*.43,a=()=>o*(Math.random()-.5),l=e.fx.find(b=>["lava","domain"].includes(b.kind)&&Math.hypot(b.x-n.x,b.y-n.y)<15),c=l?Math.min(1,l.age*4,(l.life-l.age)*1.45):0,u=Math.max(-.95,e.pitch-.19*c),h=[i*Math.cos(u),s*Math.cos(u),Math.sin(u)],d=e.traffic?.ride,f=(d?this.distance+(d.kind==="car"?4.2:1.8):this.distance)+c*4.2,p=f,g=d?0:Math.min(.8,this.engine.aspect*.64),x=g*s,_=-g*i,v=n.z+(d?2.13:1.58);for(let b=.28;!d&&b<p;b+=.18){let R=n.x+b*(x/f-h[0]),E=n.y+b*(_/f-h[1]);if(!e.nav.canStand([R,E])){p=Math.max(.42,b-.14);break}}this.fadePlayer=p<1.25;let m=[n.x+x*p/f-h[0]*p+a(),n.y+_*p/f-h[1]*p+a(),Math.max(n.base+.44,v-h[2]*p+a())],y=[n.x+h[0]*17,n.y+h[1]*17,v+h[2]*17];return{eye:m,at:y,fov:59+e.shake*9+(d?Math.abs(d.speed)*.38:0)}}render(t){let e=this.g,n=this.engine,i=e.clock.minute,s=i<350||i>=1140?2:i<470?3:i>1010?1:0;n.style(e.story?s:0);let o=e.fx.find(l=>l.kind==="blue");n.options.uPull=o?Math.min(1,o.age/o.life):0,o&&(n.options.uWell=[o.x,o.y,o.z]);let a=this.pace.push(t);a!==n.dynamicScale&&(n.dynamicScale=a,n.resize()),n.render(this.camera(),2,2,0,e.time)}project(t){let e=new C(t.x,t.y,this.g.damage.floor(t.x,t.y)+2.6).applyMatrix4(this.engine.vp);e.z>1&&(e.x=e.x<0?1:-1,e.y=0);let n=this.engine.aspect<.9?22:9;return[yt(50+e.x*50,n,100-n),yt(50-e.y*50,27,80)]}};var uu=r=>({waterfront:1,lake:2,pond:2,pier:3,building:4,dorm:4,residence:4})[r]||0,L1={road:"#82818c",path:"#525261",bed:"#465e57",building:"#ebe5d8",feature:"#ffc34a",dorm:"#bdb5bb",residence:"#978e9a",plaza:"#716b76",track:"#b25044",pitch:"#55856f",lake:"#2c90ad",pond:"#2c90ad",court:"#547c69",pier:"#ae9763"};function Rc(r,t,e){r.beginPath(),t.forEach(([n,i],s)=>s?r.lineTo(n,i):r.moveTo(n,i)),r.closePath(),r.fillStyle=e,r.fill()}function Cc(r,t,e,n,i,s="#141420",o=1.6){r.beginPath(),r.arc(t,e,n,0,2*Math.PI),r.fillStyle=i,r.fill(),r.strokeStyle=s,r.lineWidth=o,r.stroke()}function fu(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function du(r,t,e,n,i){r.save(),r.translate(t,e),r.rotate(-n),r.scale(i,i),Rc(r,[[15,0],[-10,-9],[-5,0],[-10,9]],"#49feff"),r.lineWidth=2,r.strokeStyle="#10101a",r.stroke(),r.restore()}function D1(r,t,e,n){let i=n.rooms,s=Math.min((t-20)/i.width,(e-26)/i.depth),o=t/2-i.width*s/2,a=e/2-i.depth*s/2,l=u=>t/2+u*s,c=u=>a+(i.depth-u)*s;r.fillStyle="#141827",r.fillRect(0,0,t,e),r.fillStyle="#444658",r.fillRect(o,a,i.width*s,i.depth*s),r.strokeStyle="#dacba8",r.lineWidth=3,r.strokeRect(o,a,i.width*s,i.depth*s),r.fillStyle="#777788";for(let[u,h,d,f]of i.scene.blocks)r.fillRect(l(u+.27),c(f-.27),s*(d-u-.54),s*(f-h-.54));for(let u of i.scene.spots){let{x:h,y:d,what:f}=u;if(f!=="eat"){if(f==="exit"){r.fillStyle="#57ffd6",r.fillRect(l(h)-14,c(d)-3,28,8);continue}Cc(r,l(h),c(d),f==="meal"?8:5,"#ffcf4e"),f==="meal"&&(r.textAlign="center",r.font="bold 12px Arial",r.fillStyle="#16172a",r.fillText(String(u.i+1),l(h),c(d)+4))}}du(r,l(n.player.x-i.ox),c(n.player.y-i.oy),n.yaw,.98)}var Eo=class{constructor(t){this.g=t,this.base=fu(Tt*3,Vt*3),this.heat=fu(Tt,Vt);let e=this.base.getContext("2d");e.scale(3,3),e.translate(ne,ie),Rc(e,t.world.boundary,"#393846");for(let[n,i]of[...t.world.plan].sort(([s],[o])=>uu(s)-uu(o)))Rc(e,i,L1[n]||"#656072")}paint(t,e=!1,n=null){let i=t.getContext("2d"),s=this.g,o=s.player,a=s.damage,l=e?Math.min(devicePixelRatio,2):1;e&&(t.width=Math.round(t.clientWidth*l),t.height=Math.round(t.clientHeight*l));let c=t.width,u=t.height;if(c<=0||u<=0)return;if(s.rooms?.active&&!e){D1(i,c,u,s);return}if(a.version!==this.v){let m=this.heat.getContext("2d"),y=this.mask??=m.createImageData(Tt,Vt),[b,R,E,M]=this.v===void 0?[0,0,Tt,Vt]:a.dirtyRect||[0,0,Tt,Vt];for(let T=R;T<M;T++)for(let S=T*Tt+b,w=T*Tt+E;S<w;S++){let P=S*4;y.data[P]=255,y.data[P+1]=40,y.data[P+2]=44,y.data[P+3]=a.cells[S]?198:0}m.putImageData(y,0,0,b,R,E-b,M-R),a.dirtyRect=null,this.v=a.version}i.fillStyle="#1c1b28",i.fillRect(0,0,c,u);let h=e?Math.min(c/(Tt-4),u/(Vt+5)):3.3,d=e?Tt/2-ne:o.x,f=e?Vt/2-ie:o.y,p=({x:m,y})=>[c*.5+(m-d)*h,u*.5-(y-f)*h];i.save(),i.translate(c*.5,u*.5),i.scale(h,-h),i.translate(-d,-f),i.drawImage(this.base,-ne,-ie,Tt,Vt),i.drawImage(this.heat,-ne,-ie,Tt,Vt),i.restore(),i.strokeStyle="#dddde010",i.lineWidth=1;for(let m=0;m<c;m+=30*h)i.beginPath(),i.moveTo(m,0),i.lineTo(m,u),i.stroke();for(let m=0;m<u;m+=30*h)i.beginPath(),i.moveTo(0,m),i.lineTo(c,m),i.stroke();let g=s.place[s.target()?.id],x=s.place[n]||g,[_,v]=p(s.rooms?.active?s.rooms.projectAnchor():o);if(x&&(i.strokeStyle="#ffdb4c",i.lineWidth=e?2*l:4,i.setLineDash([8,6]),i.beginPath(),i.moveTo(_,v),i.lineTo(...p(x)),i.stroke(),i.setLineDash([])),s.traffic)for(let m of s.traffic.cars){if(m.dead||s.traffic.ride===m||e&&!m.own)continue;let[y,b]=p(m);if(y<0||y>c||b<0||b>u)continue;i.save(),i.translate(y,b),i.rotate(-m.yaw),i.lineWidth=2,i.strokeStyle="#080d16",i.fillStyle=m.own?"#85ff95":m.kind==="car"?"#6ec5ff":"#ffac75";let R=m.kind==="car"?16:m.own?13:10,E=m.kind==="car"?8:6;i.fillRect(-R/2,-E/2,R,E),i.strokeRect(-R/2,-E/2,R,E),m.own&&(i.strokeStyle="#c7ffbf",i.beginPath(),i.arc(0,0,11,0,2*Math.PI),i.stroke()),i.restore()}for(let m of s.entities){if(m===o||m.type==="npc"&&e||m.hp<=0)continue;let[y,b]=p(m);if(y<0||y>c||b<0||b>u)continue;let R=m.boss?"#ff4dcf":m.type==="npc"?"#d6d6ed":m.master===o?"#75ffd7":m.type==="guard"&&!s.wanted?"#ffbe32":"#ff333d";Cc(i,y,b,m.boss?9*l:e?3*l:m.type==="npc"?3.4:6,R)}e&&(this.targets=[]);for(let m=0;m<s.places.length;m++){let y=s.places[m],[b,R]=p(y);if(y===x||e){let E=y===x;e&&this.targets.push([y.id,b/l,R/l]),Cc(i,b,R,(E?9:5)*l,y===g?"#ffda23":E?"#fe2d32":"#fff3db",E?"white":"#0e0e18",2*l),e&&(E||["dorm","deyi","track","lexue","dining","food","gate","pavilion","court","renhe","plaza","lide","lixin"].includes(y.id))&&(i.font="bold "+12*l+"px Microsoft YaHei",i.lineWidth=3*l,i.strokeStyle="#11111b",i.fillStyle=E?"#ffde33":"white",i.textAlign=b>c*.86?"right":b<c*.14?"left":"center",i.strokeText(y.short,b,R-12*l),i.fillText(y.short,b,R-12*l))}}du(i,_,v,s.yaw,e?l*.85:1.2),e&&(i.fillStyle="#faf5e1",i.textAlign="left",i.font="bold "+13*l+"px Microsoft YaHei",i.fillStyle="#47f6fa",i.fillText("▶  你的位置",12*l,21*l),i.fillStyle="#ff434a",i.fillText("■ 受损区域",12*l,43*l),i.fillStyle="#ffdb4a",i.fillText("● 任务地点",12*l,65*l))}pick(t,e){return this.targets.slice().sort((i,s)=>Math.hypot(i[1]-t,i[2]-e)-Math.hypot(s[1]-t,s[2]-e))[0]?.[0]}};var W=r=>document.getElementById(r),nn=W("world"),en=W("paper"),ae=(r,t)=>{let e=W(r);e.dataset.html!==t&&(e.innerHTML=t,e.dataset.html=t)},xn=r=>"<kbd>"+r+"</kbd>",Ro=r=>String(r).padStart(2,"0"),U,me,Kt,Co,Pc=!1,Te=!1,mt="",Lo=null,Xs=null,ci=new Set,Gs=0,li=-1,Ic=0,Do=!1,Ws=!1,ce,oi="",pu=null;function gu(r){ci.delete(r),Te&&(r==="KeyK"&&U.defend(!1),r==="Space"&&zo(U))}function xu(r){Kt.drone?Kt.high=yt(Kt.high+r*.057,10,128):Kt.distance=yt(Kt.distance+r*.003,2.15,7.4)}var Lc=Gc(nn,W("hud"),r=>{!Te||mt||(No(r),mt||ci.add(r))},gu,(r,t)=>{!Te||mt||(U.yaw-=r*.007,U.pitch=yt(U.pitch-t*.005,-.89,.38))},xu),Ke=new Audio;Ke.loop=!0;Ke.volume=.57;var yu={fast:"流畅",auto:"均衡",fine:"精细"},ai="auto";function U1(){me&&(ai={fast:"auto",auto:"fine",fine:"fast"}[ai],me.quality(ai),me.resize(),Kt.pace.reset(),W("quality").textContent="画质 · "+yu[ai])}function qs(){if(!Te||!U.rival||Ws||mt){Ke.pause();return}if(!Ke.src){if(!oi&&location.protocol!=="file:")return;Ke.src=oi||"雨爱dj.mp3"}Ke.play().catch(()=>{})}W("track").onchange=()=>{let r=W("track").files[0];r&&(oi&&URL.revokeObjectURL(oi),oi=URL.createObjectURL(r),Ke.src=oi,qs(),Ji())};function Uo(r=1){if(Ws||!ce||ce.state!=="running")return;let t=.09+r*.2,e=ce.createBuffer(1,Math.floor(ce.sampleRate*t),ce.sampleRate),n=e.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=(Math.random()*2-1)*(1-a/n.length)**2;let i=ce.createBufferSource(),s=ce.createBiquadFilter(),o=ce.createGain();i.buffer=e,s.type="lowpass",s.frequency.setValueAtTime(2300,ce.currentTime),s.frequency.exponentialRampToValueAtTime(110,ce.currentTime+t*.5),o.gain.value=.22*r,i.connect(s).connect(o).connect(ce.destination),i.start()}function F1(){Ws=!Ws,qs(),mt==="help"&&Ji()}function vu(){!ce&&window.AudioContext&&(ce=new AudioContext),ce?.state==="suspended"&&ce.resume().catch(()=>{})}addEventListener("keydown",vu,{once:!0});addEventListener("pointerdown",vu,{once:!0});function yn(r,t){W("notice").textContent=r,W("notice").classList.add("on"),clearTimeout(Ic),Ic=setTimeout(()=>W("notice").classList.remove("on"),t?3900:2300),t&&(qs(),Uo(2.5))}function _u(){document.pointerLockElement===nn&&document.exitPointerLock()}function Dc(){ci.clear(),Do=!1,Xs=null,Lc.reset(),U?.player&&(U.player.charging=!1,U.player.charge=0,U.defend(!1))}function Io(r){Pc&&(Ke.pause(),Ke.readyState&&(Ke.currentTime=0),Uo(.8),Te=!0,U.start(r),me.style(0),me.resetShadows(),Kt.drone=!1,W("hud").hidden=!1,li=-1,sn(),nn.focus(),Gs=performance.now(),clearTimeout(Ic),W("notice").classList.remove("on"),r!==1&&yn(document.body.classList.contains("touch")?"点互动登记领卡　·　手机查看课表":"按 F 登记领卡  ·  T 查看今天的课表"))}function sn(){mt="",en.innerHTML="",W("veil").hidden=!0,Lo=null,Dc(),qs(),Gs=performance.now(),Te&&nn.focus()}function hi(r,t,e,n,i=null){_u(),Dc(),mt=r,Lo=i,qs(),W("veil").hidden=!1,W("veil").className=r,en.className=r,en.innerHTML='<button id="close">ESC　×</button><h2>'+t+"<i>"+e+"</i></h2>"+n,W("close").onclick=sn}function Ji(){let r=[["P","手机 · 电话 · 今日校园"],["Tab","武器背包"],["Y / [ ]","换弹 / 切换武器"],["Shift + 空格","子弹跳 · 长按空格蓄力"],["W A S D","移动"],["Shift / 空格","疾跑 / 跳跃"],["右键拖动","环视角色 · 滚轮缩放"],["左键 / J","连续出拳"],["I","重拳 / 连击终结"],["K","格挡 / 精准防反"],["G / B","上下车 / 召回电瓶车"],["空格 / Shift","刹车 / 加速"],["L","锁定或释放鼠标"],["F","互动 / 确认"],["T / M","课表 / 传送地图"],["V","越肩与俯视切换"],["Q / E","技能一 / 技能二"],["R","低生命终结技"],["Z X C","探索模式切换形态"],["H / Esc","暂停与操作指南"]],t=["自由探索","大学生的一天",We.flux,We.ember].map((e,n)=>'<button data-mode="'+(n+1)+'" class="'+(n+1===U.mode?"active":"")+'">'+xn(n+1)+e+"</button>").join("");hi("help","暂停","PAUSE",'<div class="rows"><span class="sub">选择模式将重新开局，重置本局进度和地图</span><div class="modeLinks">'+t+'</div><div class="controls">'+r.map(([e,n])=>"<span>"+xn(e)+n+"</span>").join("")+"</div><p>手机触屏可用左摇杆移动，向外推到底疾跑，右侧滑动转向，双指缩放。按住跳蓄力，点跃向前冲。电话拨打 2333 清除通缉并恢复主线。</p><p>自由探索有 64 件武器。打开背包装备，左键或 J 攻击，车上可以开枪。门口选择进入教学楼、宿舍或食堂，可找课桌、床铺或餐厅窗口互动。</p><p>主线从校门开始。前往任务地点按 F，可以等到上课或补课。自由探索时按 Z 变回新生、X 切换 "+We.flux+"、C 切换"+We.ember+"。</p><p>"+We.flux+"　Q 苍 · E 赫 · R 茈（生命＜50%）。"+We.ember+'　Q 解 · E 伏魔御厨子（40 米）。生命＜40% 时自动召唤巨像并释放灶开（50 米）。</p><p>主动技能无冷却。停止施法 1.1 秒后每秒回能 9%，每次体术命中立即回能 15%。按住 J 连击，I 收尾。敌人抬手时按 K 可防反，持续按住可减伤。</p><p>自由探索时靠近车辆按 G，抢车会被通缉。W 加速，S 减速或倒车，A / D 转向，空格刹车。绿圈标记自己的车。即使在车上也能施放技能。</p><p>打人或破坏会招来校卫。两种能力剧情一旦违法，时间与主线即结束。破坏率达到 30% 时强敌降临。你可无限复活，强敌只会出现一次。</p></div><div class="actions"><button id="volume">'+(Ws?"开启声音":"关闭声音")+'</button><button id="import">'+(oi?"更换决战音乐":"载入决战 MP3")+'</button><button id="full">切换全屏</button><button class="primary" id="resume">继续游戏</button></div>'),en.querySelectorAll("[data-mode]").forEach(e=>e.onclick=()=>Io(+e.dataset.mode)),W("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}),W("resume").onclick=sn,W("volume").onclick=F1,W("import").onclick=()=>W("track").click(),me&&(W("volume").insertAdjacentHTML("beforebegin",'<button id="quality">画质 · '+yu[ai]+"</button>"),W("quality").onclick=U1)}function Mu(){let r=U.action();if(r?.ride){U.traffic.use();return}if(!r){yn("靠近同学或地点后按 F 互动");return}let t=()=>{sn(),r.go?.(),li=-1};hi("talk",r.who,"","<p>"+r.body+'</p><div class="actions">'+(r.alt?'<button id="alt">'+r.altLabel+"</button>":"")+'<button class="primary" id="ok">'+(r.go?"确认":"继续")+"　F ▶</button></div>",t),W("ok").onclick=t,r.alt&&(W("alt").onclick=()=>{sn(),r.alt(),li=-1})}function Uc(){if(!U.arsenal||U.rooms.active){yn("自由探索时在室外打开背包");return}hi("bag","武器背包","LOADOUT",""),U.arsenal.bag(en,()=>{sn(),li=-1})}function Hs(r=!1){if(!U.story&&r!==!0)return;let t=U.clock.date(),e=U.clock.lessons;if(hi("course","今日课表",t.year+" / "+Ro(t.month)+" / "+Ro(t.day)+"　"+t.weekday,"<p>"+t.time+"　"+(e[0].start===480?"今天有早八":"今天没有早八")+"　 · 　已修 "+e.filter(n=>n.done).length+" / "+e.length+'</p><div class="rows">'+e.map((n,i)=>'<button class="row" data-lesson="'+i+'"><b>'+Le(n.start)+" – "+Le(n.end)+"</b><strong>"+n.title+"</strong><small>"+U.place[n.place].short+"　"+n.room+"</small><i>"+(n.done?"已完成":U.clock.minute>=n.end?"待补课":U.clock.minute>=n.start?"上课中":"未开始")+" ↗</i></button>").join("")+'</div><div class="actions"><span class="sub">点击课程传送至上课地点</span><button id="wait">等待 1 小时</button><button id="tomorrow">下一天</button></div>'),!U.story){W("wait").hidden=W("tomorrow").hidden=!0,en.querySelector(".sub").textContent="当前仅供查看　·　电话拨 2333 恢复主线",en.querySelectorAll("[data-lesson]").forEach(n=>n.disabled=!0);return}en.querySelectorAll("[data-lesson]").forEach(n=>n.onclick=()=>{if(!U.registered){Po("gate"),yn("先按 F 登记领卡，再选择课程");return}let i=e[Number(n.dataset.lesson)];Po(i.place),U.pin=i}),W("wait").onclick=()=>{U.shift(60),Hs()},W("tomorrow").onclick=()=>{let n=()=>{U.nextDay(),Hs()};hi("next","明天见？","NEXT DAY",'<p>结束今天的行程，休息至次日 07:10。课表与主线任务将刷新。</p><div class="actions"><button id="no">取消</button><button id="yes" class="primary">睡到明天</button></div>',n),W("yes").onclick=n,W("no").onclick=Hs}}function Po(r){U.teleport(r),sn(),li=-1}function Fo(r=U.target()?.id||U.nearest().id){hi("atlas","东校区","CAMPUS MAP",'<div class="cartography"><canvas id="map"></canvas><div class="places">'+U.places.map(n=>'<button data-place="'+n.id+'"><b>'+n.short+"</b><small>"+Math.round(lt(U.player,n))+" m</small></button>").join("")+'</div></div><div class="actions"><span class="sub">地图破坏率　'+U.damage.percent.toFixed(2)+"%　 /　"+(U.won?"决战胜利":U.rival?"决战中":"强敌阈值 30%")+'</span><button id="air">切换俯视</button><button id="travel" class="primary"></button></div>');let t=[...en.querySelectorAll("[data-place]")];function e(n){r=n,t.forEach(i=>{i.classList.toggle("active",i.dataset.place===r),i.dataset.place===r&&i.scrollIntoView({block:"nearest"})}),W("travel").textContent="传送至 "+U.place[n].short+" ↗",Co.paint(W("map"),!0,n)}t.forEach(n=>{n.onclick=()=>e(n.dataset.place),n.ondblclick=()=>Po(n.dataset.place)}),W("map").onclick=n=>e(Co.pick(n.offsetX,n.offsetY)),W("travel").onclick=()=>Po(r),Lo=W("travel").onclick,W("air").onclick=()=>{sn(),bu()},e(r)}function bu(){if(U.rooms.active){yn("走出房间后可切换俯视");return}Kt.drone=!Kt.drone,yn(Kt.drone?"俯视  /  滚轮缩放 · V 返回":"回到越肩视角")}W("quest").onclick=()=>Fo();W("radar").onclick=()=>Fo();function mu(r){return'<span class="meter"><i style="width:'+yt(r*100,0,100)+'%"></i></span>'}function Su(){Lc.update(U,Kt.drone),ae("weaponHud",!U.rooms.active&&U.arsenal?U.arsenal.hud():""),ae("charge",U.player.charging?"蓄力　"+Math.round(U.player.charge*100)+"%":"");let r=U.player,t=U.target(),e=U.place[t?.id],n=U.clock.date(),i=U.damage.percent,s=U.nearest(),o=U.rival;ae("date",U.story?'<div class="cal"><i>20XX</i><b>'+Ro(n.month)+"/"+Ro(n.day)+"</b><em>"+n.weekday+'</em></div><div class="clock">'+n.period+"　<b>"+n.time+"</b></div>":'<div class="cal"><em>✦</em>'+(U.combat?"自由战斗":U.mode===1?"自由探索":"战斗中")+"</div>"),ae("stars",U.wanted?"通缉　<b>"+"★".repeat(U.wanted)+"☆".repeat(5-U.wanted)+"</b>":""),ae("quest",t?"<small>主线　/　"+U.place[t.id].short+"　"+Math.round(lt(r,e))+" m</small>"+t.label:U.finished?"✦　今日行程已完成":U.powered&&!o&&!U.won?"破坏达到 30% 召来强敌":U.won?"决战胜利":""),W("quest").hidden=!W("quest").textContent,ae("local",s.short+"<em>破坏 "+(i&&i<.1?"<0.1":i.toFixed(1))+"%</em>"),Co.paint(W("mini")),W("boss").hidden=!o,o&&ae("boss",We[o.type]+"　/　"+Math.ceil(o.hp)+" HP　·　"+Math.round(lt(r,o))+" m"+mu(o.hp/o.max));let a=U.action(),l=U.traffic?.ride;W("prompt").hidden=!!l||!a||!!U.wanted&&a.label==="查看地点",a&&ae("prompt",xn(a.ride?"G":"F")+"　"+a.label);let c=Math.floor(r.energy+1e-6);ae("health","<div><strong>"+U.playerName+"</strong><small>HP　<b>"+Math.ceil(r.hp)+"</b> / "+r.max+"</small></div>"+mu(r.hp/r.max)+'<div class="energy"><span>能量</span><i><u style="width:'+c+'%"></u></i><span>'+c+"%</span></div>");let u=gc[r.type];W("skills").hidden=!!U.rooms.active,ae("skills",u?u.map((p,g)=>{let x=g===2&&r.type==="ember",_=g===2&&!x&&r.hp>=r.max*.5,v=Ys[r.type][g],m=x||_||r.energy<v,y=x?r.awake?"已觉醒":"＜40% 自动":_?"＜50% · "+v:"消耗 "+v;return'<button data-spell="'+g+'" class="skill '+(m?"off":"ready")+'"><em>'+y+"</em>"+xn(x?"◆":"QER"[g])+p+"</button>"}).join(""):l?"":'<button data-hand="J" class="skill">'+xn("J")+' 连击</button><button data-hand="I" class="skill">'+xn("I")+' 重拳</button><button data-hand="K" class="skill">'+xn("K")+" 防反</button>");let h=U.entities.some(p=>p.windup>0&&p.windup<=.24&&lt(p,r)<2.8);ae("danger",h&&!l?xn("K")+"　防反":r.guard?U.blockTime>0?"格挡成功":"防御中":""),ae("chain",r.streak?"<strong>"+r.streak+"</strong> 连击　"+r.lastMove+(r.refund?" <i>+"+r.refund+"%</i>":""):""),ae("speedo",l?"<strong>"+Math.round(Math.abs(l.speed)*3.6)+"</strong> km/h　"+(l.kind==="car"?"汽车":"电瓶车"):"");let d=[...U.story?[["T","课表"]]:[],["P","手机"],["M","地图"],["V",Kt.drone?"越肩":"俯视"],...U.mode===1?[["Z X C","形态"],["G",l?"下车":"上车"],l?["Space","刹车"]:["B","召车"]]:[],["L","锁鼠"],["H","切换模式"]];ae("shortcuts",d.map(([p,g])=>'<button data-key="'+p+'">'+xn(p)+" "+g+"</button>").join("")),W("cross").hidden=Kt.drone&&!U.rooms.active||!!l&&!U.powered&&!U.arsenal?.active;let f=o||e;if(W("marker").hidden=!!U.rooms.active||!f||lt(r,f)<(o?3:6),!W("marker").hidden){let[p,g]=Kt.project(f);W("marker").style.left=p+"%",W("marker").style.top=g+"%",ae("marker","<span>"+(o?"强敌":f.short)+"　"+Math.round(lt(r,f))+" m</span>")}}W("weaponHud").onclick=()=>{mt||Uc()};W("weaponHud").onpointerdown=r=>{r.pointerType==="touch"&&!mt&&(r.preventDefault(),Uc())};W("prompt").onclick=Mu;function Ao(r){di(U,r)&&Uo(r===2?2.8:1.6)}W("skills").onclick=r=>{let t=r.target.closest("button");t&&(t.dataset.hand?No("Key"+t.dataset.hand):Ao(+t.dataset.spell))};W("shortcuts").onclick=r=>{let t=r.target.closest("button")?.dataset.key;t&&(t==="Space"&&U.traffic?.ride?U.traffic.ride.speed=0:t.length>1?Ji():No("Key"+t))};function N1(){if(document.pointerLockElement){_u();return}try{nn.requestPointerLock()?.catch(()=>yn("可按住右键拖动环视"))}catch{yn("可按住右键拖动环视")}}function No(r){if(Te){if((!mt||mt==="help")&&/^Digit[1-4]$/.test(r)){let t=+r.slice(-1);(mt||t!==U.mode)&&Io(t);return}if(mt){r==="Escape"||r==="KeyH"||r==="KeyP"&&mt==="phone"||r==="Tab"&&mt==="bag"||r==="KeyT"&&mt==="course"||r==="KeyM"&&mt==="atlas"?sn():mt==="phone"?pu?.(r.replace(/^(Digit|Numpad)/,"")):(r==="Enter"||r==="KeyF")&&Lo?.();return}if(r==="KeyH"){Ji();return}switch(r){case"Escape":Ji();break;case"KeyF":Mu();break;case"Tab":Uc();break;case"KeyY":U.arsenal?.reload();break;case"BracketLeft":U.arsenal?.cycle(-1);break;case"BracketRight":U.arsenal?.cycle(1);break;case"KeyP":pu=Vc(U,{show:hi,paper:en,close:sn,schedule:Hs});break;case"Form":U.transform({student:"flux",flux:"ember",ember:"student"}[U.player.type]);break;case"Dash":Zs(U,!0);break;case"KeyT":Hs();break;case"KeyM":Fo();break;case"KeyL":N1();break;case"KeyV":bu();break;case"KeyZ":U.transform("student");break;case"KeyX":U.transform("flux");break;case"KeyC":U.transform("ember");break;case"KeyQ":Ao(0);break;case"KeyE":Ao(1);break;case"KeyR":Ao(2);break;case"KeyG":U.rooms.active||U.traffic?.use();break;case"KeyB":!U.rooms.active&&U.mode===1&&U.traffic?.summon();break;case"KeyJ":U.punch();break;case"KeyI":U.punch(!0);break;case"KeyK":U.defend(!0);break;case"Space":Zs(U,ci.has("ShiftLeft")||ci.has("ShiftRight"));break}}}addEventListener("keydown",r=>{r.ctrlKey||r.metaKey||r.altKey||r.target===W("track")||(["Tab","Space","Enter","ArrowDown","ArrowUp","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),r.repeat||(No(r.code),!mt&&Te&&ci.add(r.code)))});addEventListener("keyup",r=>gu(r.code));nn.oncontextmenu=r=>r.preventDefault();nn.onpointerdown=r=>{!Te||mt||r.pointerType==="touch"||(r.button===0?(Do=!0,U.punch()):r.button===2&&(Xs=!0,nn.setPointerCapture(r.pointerId)))};addEventListener("pointerup",r=>{r.button===0&&(Do=!1),r.button===2&&(Xs=!1)});addEventListener("mousemove",r=>{!Te||mt||!Xs&&!document.pointerLockElement||(U.yaw-=r.movementX*.0036,U.pitch=yt(U.pitch-r.movementY*.003,-.89,.38))});nn.onwheel=r=>{!Te||mt||xu(r.deltaY)};addEventListener("resize",()=>{me?.resize(),mt==="atlas"&&Fo(),Gs=performance.now()});addEventListener("blur",()=>{Dc(),Te&&!mt&&Ji()});function wu(r){if(requestAnimationFrame(wu),!Te||mt||!Pc)return;let t=r-Gs;Gs=r;let e=o=>Number(ci.has(o)),n=yt(t/1e3,0,.13);U.yaw+=n*2.15*(e("ArrowLeft")-e("ArrowRight")),U.pitch=yt(U.pitch+n*(e("ArrowUp")-e("ArrowDown")),-.89,.38);let i={forward:e("KeyW")-e("KeyS"),left:e("KeyA")-e("KeyD"),run:e("ShiftLeft")||e("ShiftRight"),attack:Do||e("KeyJ"),heavy:e("KeyI"),guard:e("KeyK"),brake:e("Space"),aim:!!document.pointerLockElement,look:Xs||!!document.pointerLockElement},s=Lc.state;if(i.forward+=s.forward,i.left+=s.left,i.run||=s.run,i.look||=s.look,U.stopTime>0){let o=Math.min(n,U.stopTime);n-=o*.84,U.stopTime-=o}for(;n>0;){let o=Math.min(.023809523809523808,n);U.tick(o,i),n-=o}Kt.render(t),U.time-li>.075&&(Su(),li=U.time),W("shade").style.boxShadow=U.red?"inset 0 0 10vw rgba(255,16,27,"+U.red*2+")":"none",W("shade").style.background="rgba(215,206,255,"+U.flash*.76+")"}function k1(r){W("fail").hidden=!1,W("fail").textContent="游戏加载异常　"+(r?.message||r),console.error(r)}async function O1(){let r=await rh((e,n)=>{W("load").style.transform="scaleX("+e+")";let i=W("load-text");i&&n&&(i.textContent=n)});U=new fo(r.meta,yn),U.impact=Uo,me=new Kr(nn,r,"auto"),Kt=new To(me,U),Co=new Eo(U),(me.cpu||/Intel.*HD Graphics [456]/i.test(me.card))&&(ai="fast",me.quality(ai),me.resize()),location.hash==="#qa"&&(window.qa={g:U,engine:me,view:Kt,song:Ke,cast:e=>di(U,e),start:Io,render:()=>{Kt.render(16),Su()},panel:()=>mt}),Pc=!0,Io(1);let t=W("load-text");t&&(t.textContent="正在进入校园"),requestAnimationFrame(e=>{wu(e),W("loading").hidden=!0})}O1().catch(k1);})();
