(()=>{var In=wx.createCanvas();GameGlobal.canvas=In;var Te=wx.createCanvas(),gr=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync(),Ih=gr.windowWidth||gr.screenWidth,Lh=gr.windowHeight||gr.screenHeight,Nh=Math.min(gr.pixelRatio||1,2);In.width=Ih;In.height=Lh;Te.width=Ih;Te.height=Lh;In.addEventListener||(In.addEventListener=()=>{});In.removeEventListener||(In.removeEventListener=()=>{});var hc,ep={race:["audio/bgm.mp3",.35],cargo:["audio/driving/cargo-bgm.mp3",.36],parking:["audio/driving/parking-bgm.mp3",.32],arena:["audio/driving/arena-bgm.mp3",.33]},np={cue:["audio/bullet.mp3",.55],impact:["audio/boom.mp3",.25],rail:["audio/rail.wav",.42],checkpoint:["audio/driving/checkpoint.wav",.52],glass:["audio/driving/glass.wav",.54],reverse:["audio/driving/reverse.wav",.3],bump:["audio/driving/bump.wav",.62,160],boost:["audio/driving/boost.wav",.52],terrain:["audio/driving/terrain.wav",.45],clear:["audio/driving/clear.wav",.6],fail:["audio/driving/fail.wav",.54]},xr=class{constructor(t=""){var e,n;if(hc)return hc;this.base=t,this.bgmAudio=wx.createInnerAudioContext(),this.bgmAudio.loop=!0,this.channels=[],this.nextChannel=0,this.lastPlayed=new Map,this.playing=!1,(n=(e=this.bgmAudio).onError)==null||n.call(e,()=>{this.playing=!1}),hc=this}start(t="race"){if(!(this.mode===t&&this.playing)){if(this.mode!==t){this.mode&&this.bgmAudio.stop();let[e,n]=ep[t];this.bgmAudio.src=this.base+e,this.bgmAudio.volume=n,this.mode=t}this.playing=!0,this.bgmAudio.play()}}stop(){this.playing&&this.bgmAudio.pause(),this.playing=!1;for(let{audio:t}of this.channels)t.stop()}play(t){var a;let[e,n,i=0]=np[t],r=Date.now();if(i&&r-((a=this.lastPlayed.get(t))!=null?a:-1/0)<i)return;this.lastPlayed.set(t,r);let o=this.channels[this.nextChannel];o?o.audio.stop():(o={audio:wx.createInnerAudioContext()},this.channels[this.nextChannel]=o),this.nextChannel=(this.nextChannel+1)%3,o.src!==e&&(o.audio.src=this.base+e,o.src=e),o.audio.volume=n,o.audio.play()}playCue(){this.play("cue")}playImpact(){this.play("impact")}playRail(){this.play("rail")}};var ip=0,Dh=1,sp=2;var yd=1,rp=2,ii=3,Ni=0,He=1,Ae=2,Pi=0,Gs=1,Fh=2,Uh=3,Bh=4,op=5,is=100,ap=101,cp=102,Oh=103,zh=104,lp=200,hp=201,up=202,dp=203,Yc=204,Zc=205,fp=206,pp=207,mp=208,gp=209,xp=210,vp=211,yp=212,_p=213,Mp=214,bp=0,wp=1,Ep=2,ko=3,Sp=4,Tp=5,Ap=6,Rp=7,ya=0,Cp=1,Pp=2,Ii=0,Ip=1,Lp=2,Np=3,Dp=4,Fp=5,Up=6,Bp=7;var _d=300,Xs=301,Ys=302,$c=303,jc=304,_a=306,cs=1e3,Fn=1001,Jc=1002,Ge=1003,Hh=1004;var vr=1005;var je=1006,uc=1007;var rs=1008;var Li=1009,Op=1010,zp=1011,Bl=1012,Md=1013,Ci=1014,Wn=1015,Ir=1016,bd=1017,wd=1018,os=1020,Hp=1021,Un=1023,kp=1024,Vp=1025,as=1026,Zs=1027,Ed=1028,Sd=1029,Gp=1030,Td=1031,Ad=1033,dc=33776,fc=33777,pc=33778,mc=33779,kh=35840,Vh=35841,Gh=35842,Wh=35843,Rd=36196,qh=37492,Xh=37496,Yh=37808,Zh=37809,$h=37810,jh=37811,Jh=37812,Kh=37813,Qh=37814,tu=37815,eu=37816,nu=37817,iu=37818,su=37819,ru=37820,ou=37821,gc=36492,au=36494,cu=36495,Wp=36283,lu=36284,hu=36285,uu=36286;var Vo=2300,Go=2301,xc=2302,du=2400,fu=2401,pu=2402;var qp=3200,Xp=3201,Ma=0,Yp=1,Ri="",We="srgb",Oi="srgb-linear",Ol="display-p3",ba="display-p3-linear",Wo="linear",xe="srgb",qo="rec709",Xo="p3";var Ms=7680;var mu=519,Zp=512,$p=513,jp=514,Cd=515,Jp=516,Kp=517,Qp=518,tm=519,gu=35044,ms=35048;var xu="300 es",Kc=1035,ri=2e3,Yo=2001,Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,Sr=Math.PI/180,Lr=180/Math.PI;function gs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function qe(s,t,e){return Math.max(t,Math.min(e,s))}function zl(s,t){return(s%t+t)%t}function em(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function nm(s,t,e){return s!==t?(e-s)/(t-s):0}function Tr(s,t,e){return(1-e)*s+e*t}function im(s,t,e,n){return Tr(s,t,1-Math.exp(-e*n))}function sm(s,t=1){return t-Math.abs(zl(s,t*2)-t)}function rm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function om(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function am(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cm(s,t){return s+Math.random()*(t-s)}function lm(s){return s*(.5-Math.random())}function hm(s){s!==void 0&&(vu=s);let t=vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function um(s){return s*Sr}function dm(s){return s*Lr}function Qc(s){return(s&s-1)===0&&s!==0}function fm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pm(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Os(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var hi={DEG2RAD:Sr,RAD2DEG:Lr,generateUUID:gs,clamp:qe,euclideanModulo:zl,mapLinear:em,inverseLerp:nm,lerp:Tr,damp:im,pingpong:sm,smoothstep:rm,smootherstep:om,randInt:am,randFloat:cm,randFloatSpread:lm,seededRandom:hm,degToRad:um,radToDeg:dm,isPowerOfTwo:Qc,ceilPowerOfTwo:fm,floorPowerOfTwo:Zo,setQuaternionFromProperEuler:pm,normalize:tn,denormalize:Os},ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],x=i[4],_=i[7],E=i[2],b=i[5],w=i[8];return r[0]=o*v+a*y+c*E,r[3]=o*g+a*x+c*b,r[6]=o*p+a*_+c*w,r[1]=l*v+h*y+d*E,r[4]=l*g+h*x+d*b,r[7]=l*p+h*_+d*w,r[2]=u*v+f*y+m*E,r[5]=u*g+f*x+m*b,r[8]=u*p+f*_+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new te;function Pd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mm(){let s=$o("canvas");return s.style.display="block",s}var yu={};function gm(s){s in yu||(yu[s]=!0,console.warn(s))}var _u=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Mu=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),uo={[Oi]:{transfer:Wo,primaries:qo,toReference:s=>s,fromReference:s=>s},[We]:{transfer:xe,primaries:qo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ba]:{transfer:Wo,primaries:Xo,toReference:s=>s.applyMatrix3(Mu),fromReference:s=>s.applyMatrix3(_u)},[Ol]:{transfer:xe,primaries:Xo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Mu),fromReference:s=>s.applyMatrix3(_u).convertLinearToSRGB()}},xm=new Set([Oi,ba]),ue={enabled:!0,_workingColorSpace:Oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!xm.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=uo[t].toReference,i=uo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return uo[s].primaries},getTransfer:function(s){return s===Ri?Wo:uo[s].transfer}};function Ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,jo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=$o("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ws(e[n]/255)*255):e[n]=Ws(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,Jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_c(i[o].image)):r.push(_c(i[o]))}else r=_c(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,on=class s extends Di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=je,o=rs,a=Un,c=Li,l=s.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=gs(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=_d;on.DEFAULT_ANISOTROPY=1;var ze=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(f+1)/2,E=(p+1)/2,b=(h+u)/4,w=(d+v)/4,R=(m+g)/4;return x>_&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=w/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=w/r,i=R/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let g=1-a,p=c*u+l*f+h*m+d*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),b=Math.atan2(E,p*y);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}let _=a*y;if(c=c*g+u*_,l=l*g+f*_,h=h*g+m*_,d=d*g+v*_,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new U,bu=new Fi,ai=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),po.subVectors(this.max,yr),ws.subVectors(t.a,yr),Es.subVectors(t.b,yr),Ss.subVectors(t.c,yr),bi.subVectors(Es,ws),wi.subVectors(Ss,Es),ji.subVectors(ws,Ss);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-ji.z,ji.y,bi.z,0,-bi.x,wi.z,0,-wi.x,ji.z,0,-ji.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-ji.y,ji.x,0];return!bc(e,ws,Es,Ss,po)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,ws,Es,Ss,po))?!1:(mo.crossVectors(bi,wi),e=[mo.x,mo.y,mo.z],bc(e,ws,Es,Ss,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new U,new U,new U,new U,new U,new U,new U,new U],Ln=new U,fo=new ai,ws=new U,Es=new U,Ss=new U,bi=new U,wi=new U,ji=new U,yr=new U,po=new U,mo=new U,Ji=new U;function bc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ji.fromArray(s,r);let a=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),c=t.dot(Ji),l=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _m=new ai,_r=new U,wc=new U,ci=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(wc)),this.expandByPoint(_r.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new U,Ec=new U,go=new U,Ei=new U,Sc=new U,xo=new U,Tc=new U,Nr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ec.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Ec);let r=t.distanceTo(e)*.5,o=-this.direction.dot(go),a=Ei.dot(this.direction),c=-Ei.dot(go),l=Ei.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ec).addScaledVector(go,u),f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,r){Sc.subVectors(e,t),xo.subVectors(n,t),Tc.crossVectors(Sc,xo);let o=this.direction.dot(Tc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);let c=a*this.direction.dot(xo.crossVectors(Ei,xo));if(c<0)return null;let l=a*this.direction.dot(Sc.cross(Ei));if(l<0||c+l>o)return null;let h=-a*Ei.dot(Tc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class s{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,m,v,g)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u+v*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Si.crossVectors(n,fn),Si.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Si.crossVectors(n,fn)),Si.normalize(),vo.crossVectors(fn,Si),i[0]=Si.x,i[4]=vo.x,i[8]=fn.x,i[1]=Si.y,i[5]=vo.y,i[9]=fn.y,i[2]=Si.z,i[6]=vo.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],_=n[11],E=n[15],b=i[0],w=i[4],R=i[8],N=i[12],M=i[1],A=i[5],O=i[9],F=i[13],P=i[2],B=i[6],D=i[10],G=i[14],H=i[3],k=i[7],et=i[11],nt=i[15];return r[0]=o*b+a*M+c*P+l*H,r[4]=o*w+a*A+c*B+l*k,r[8]=o*R+a*O+c*D+l*et,r[12]=o*N+a*F+c*G+l*nt,r[1]=h*b+d*M+u*P+f*H,r[5]=h*w+d*A+u*B+f*k,r[9]=h*R+d*O+u*D+f*et,r[13]=h*N+d*F+u*G+f*nt,r[2]=m*b+v*M+g*P+p*H,r[6]=m*w+v*A+g*B+p*k,r[10]=m*R+v*O+g*D+p*et,r[14]=m*N+v*F+g*G+p*nt,r[3]=y*b+x*M+_*P+E*H,r[7]=y*w+x*A+_*B+E*k,r[11]=y*R+x*O+_*D+E*et,r[15]=y*N+x*F+_*G+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+v*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+g*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=d*g*l-v*u*l+v*c*f-a*g*f-d*c*p+a*u*p,x=m*u*l-h*g*l-m*c*f+o*g*f+h*c*p-o*u*p,_=h*v*l-m*d*l+m*a*f-o*v*f-h*a*p+o*d*p,E=m*d*c-h*v*c-m*a*u+o*v*u+h*a*g-o*d*g,b=e*y+n*x+i*_+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=y*w,t[1]=(v*u*r-d*g*r-v*i*f+n*g*f+d*i*p-n*u*p)*w,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*w,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*w,t[4]=x*w,t[5]=(h*g*r-m*u*r+m*i*f-e*g*f-h*i*p+e*u*p)*w,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*w,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*w,t[8]=_*w,t[9]=(m*d*r-h*v*r-m*n*f+e*v*f+h*n*p-e*d*p)*w,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*w,t[12]=E*w,t[13]=(h*v*i-m*d*i+m*n*u-e*v*u-h*n*g+e*d*g)*w,t[14]=(m*a*i-o*v*i-m*n*c+e*v*c+o*n*g-e*a*g)*w,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,v=o*h,g=o*d,p=a*d,y=c*l,x=c*h,_=c*d,E=n.x,b=n.y,w=n.z;return i[0]=(1-(v+p))*E,i[1]=(f+_)*E,i[2]=(m-x)*E,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(u+p))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(m+x)*w,i[9]=(g-y)*w,i[10]=(1-(u+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Nn.copy(this);let l=1/r,h=1/o,d=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ri){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,m;if(a===ri)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Yo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ri){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*l,f=(n+i)*h,m,v;if(a===ri)m=(o+r)*d,v=-2*d;else if(a===Yo)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new U,Nn=new de,Mm=new U(0,0,0),bm=new U(1,1,1),Si=new U,vo=new U,fn=new U,wu=new de,Eu=new Fi,bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,Su=new U,As=new Fi,ti=new de,yo=new U,Mr=new U,Em=new U,Sm=new Fi,Tu=new U(1,0,0),Au=new U(0,1,0),Ru=new U(0,0,1),Tm={type:"added"},Am={type:"removed"},Ac={type:"childadded",child:null},Rc={type:"childremoved",child:null},me=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new bn,n=new Fi,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new te}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Mr,yo,this.up):ti.lookAt(yo,Mr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),As.setFromRotationMatrix(ti),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Tm),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};me.DEFAULT_UP=new U(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new U,ei=new U,Cc=new U,ni=new U,Rs=new U,Cs=new U,Cu=new U,Pc=new U,Ic=new U,Lc=new U,zs=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),ei.subVectors(n,e),Cc.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ei),c=Dn.dot(Cc),l=ei.dot(ei),h=ei.dot(Cc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),ei.subVectors(t,e),Dn.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Rs.subVectors(i,n),Cs.subVectors(r,n),Pc.subVectors(t,n);let c=Rs.dot(Pc),l=Cs.dot(Pc);if(c<=0&&l<=0)return e.copy(n);Ic.subVectors(t,i);let h=Rs.dot(Ic),d=Cs.dot(Ic);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Rs,o);Lc.subVectors(t,r);let f=Rs.dot(Lc),m=Cs.dot(Lc);if(m>=0&&f<=m)return e.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Cs,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Cu.subVectors(r,i),a=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Cu,a);let p=1/(g+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Nc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=zl(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nc(o,r,t+1/3),this.g=Nc(o,r,t),this.b=Nc(o,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=yc(t.r),this.g=yc(t.g),this.b=yc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ue.fromWorkingColorSpace($e.copy(this),t),Math.round(qe($e.r*255,0,255))*65536+Math.round(qe($e.g*255,0,255))*256+Math.round(qe($e.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,r=$e.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=We){ue.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(_o);let n=Tr(Ti.h,_o.h,e),i=Tr(Ti.s,_o.s,e),r=Tr(Ti.l,_o.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Ot;Ot.NAMES=Id;var Rm=0,Bn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Gs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ko&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ge=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new U,Mo=new ft,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return gm("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gu&&(t.usage=this.usage),t}};var ta=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cm=0,Mn=new de,Dc=new me,Ps=new U,pn=new ai,br=new ai,Oe=new U,ie=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pd(t)?ea:ta)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(pn.min,br.min),pn.expandByPoint(Oe),Oe.addVectors(pn.max,br.max),pn.expandByPoint(Oe)):(pn.expandByPoint(br.min),pn.expandByPoint(br.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(Ps.fromBufferAttribute(t,l),Oe.add(Ps)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new U,c[R]=new U;let l=new U,h=new U,d=new U,u=new ft,f=new ft,m=new ft,v=new U,g=new U;function p(R,N,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,M),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[R].add(v),a[N].add(v),a[M].add(v),c[R].add(g),c[N].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,N=y.length;R<N;++R){let M=y[R],A=M.start,O=M.count;for(let F=A,P=A+O;F<P;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new U,_=new U,E=new U,b=new U;function w(R){E.fromBufferAttribute(i,R),b.copy(E);let N=a[R];x.copy(N),x.sub(E.multiplyScalar(E.dot(N))).normalize(),_.crossVectors(b,N);let A=_.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,A)}for(let R=0,N=y.length;R<N;++R){let M=y[R],A=M.start,O=M.count;for(let F=A,P=A+O;F<P;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new ke(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new de,Ki=new Nr,bo=new ci,Iu=new U,Is=new U,Ls=new U,Ns=new U,Fc=new U,wo=new U,Eo=new ft,So=new ft,To=new ft,Lu=new U,Nu=new U,Du=new U,Ao=new U,Ro=new U,vt=class extends me{constructor(t=new ie,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Fc.fromBufferAttribute(d,t),o?wo.addScaledVector(Fc,h):wo.addScaledVector(Fc.sub(e),h))}e.add(wo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(bo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(bo,Iu)===null||Ki.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,E=x;_<E;_+=3){let b=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);i=Co(this,p,t,n,l,h,d,b,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);i=Co(this,o,t,n,l,h,d,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,E=x;_<E;_+=3){let b=_,w=_+1,R=_+2;i=Co(this,p,t,n,l,h,d,b,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=g,x=g+1,_=g+2;i=Co(this,o,t,n,l,h,d,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Pm(s,t,e,n,i,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ni,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ro);return l<e.near||l>e.far?null:{distance:l,point:Ro.clone(),object:s}}function Co(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Is),s.getVertexPosition(c,Ls),s.getVertexPosition(l,Ns);let h=Pm(s,t,e,n,Is,Ls,Ns,Ao);if(h){i&&(Eo.fromBufferAttribute(i,a),So.fromBufferAttribute(i,c),To.fromBufferAttribute(i,l),h.uv=zs.getInterpolation(Ao,Is,Ls,Ns,Eo,So,To,new ft)),r&&(Eo.fromBufferAttribute(r,a),So.fromBufferAttribute(r,c),To.fromBufferAttribute(r,l),h.uv1=zs.getInterpolation(Ao,Is,Ls,Ns,Eo,So,To,new ft)),o&&(Lu.fromBufferAttribute(o,a),Nu.fromBufferAttribute(o,c),Du.fromBufferAttribute(o,l),h.normal=zs.getInterpolation(Ao,Is,Ls,Ns,Lu,Nu,Du,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};zs.getNormal(Is,Ls,Ns,d.normal),h.face=d}return h}var be=class s extends ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function m(v,g,p,y,x,_,E,b,w,R,N){let M=_/w,A=E/R,O=_/2,F=E/2,P=b/2,B=w+1,D=R+1,G=0,H=0,k=new U;for(let et=0;et<D;et++){let nt=et*A-F;for(let J=0;J<B;J++){let Pt=J*M-O;k[v]=Pt*y,k[g]=nt*x,k[p]=P,l.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[p]=b>0?1:-1,h.push(k.x,k.y,k.z),d.push(J/w),d.push(1-et/R),G+=1}}for(let et=0;et<R;et++)for(let nt=0;nt<w;nt++){let J=u+nt+B*et,Pt=u+nt+B*(et+1),X=u+(nt+1)+B*(et+1),rt=u+(nt+1)+B*et;c.push(J,Pt,rt),c.push(Pt,X,rt),H+=6}a.addGroup(f,H,N),f+=H,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(s){let t={};for(let e=0;e<s.length;e++){let n=$s(s[e]);for(let i in n)t[i]=n[i]}return t}function Im(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ld(s){return s.getRenderTarget()===null?s.outputColorSpace:ue.workingColorSpace}var Lm={clone:$s,merge:en},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},na=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new U,Fu=new ft,Uu=new ft,nn=class extends na{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Uu),e.subVectors(Uu,Fu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Fs=1,nl=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Ds,Fs,t,e);i.layers=this.layers,this.add(i);let r=new nn(Ds,Fs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ds,Fs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ds,Fs,t,e);a.layers=this.layers,this.add(a);let c=new nn(Ds,Fs,t,e);c.layers=this.layers,this.add(c);let l=new nn(Ds,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ia=class extends on{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ia(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Pi});r.uniforms.tEquirect.value=e;let o=new vt(i,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=je),new nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Uc=new U,Fm=new U,Um=new te,si=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Uc.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),i=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new ci,Po=new U,Dr=class{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,o=new si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,u-l,g-f,_-p).normalize(),n[1].setComponents(c+r,u+l,g+f,_+p).normalize(),n[2].setComponents(c+o,u+h,g+m,_+y).normalize(),n[3].setComponents(c-o,u-h,g-m,_-y).normalize(),n[4].setComponents(c-a,u-d,g-v,_-x).normalize(),e===ri)n[5].setComponents(c+a,u+d,g+v,_+x).normalize();else if(e===Yo)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Po.x=i.normal.x>0?t.max.x:t.min.x,Po.y=i.normal.y>0?t.max.y:t.min.y,Po.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bm(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let d=l.array,u=l.usage,f=d.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,d,u),l.onUploadCallback();let v;if(d instanceof Float32Array)v=s.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=s.SHORT;else if(d instanceof Uint32Array)v=s.UNSIGNED_INT;else if(d instanceof Int32Array)v=s.INT;else if(d instanceof Int8Array)v=s.BYTE;else if(d instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,d){let u=h.array,f=h._updateRange,m=h.updateRanges;if(s.bindBuffer(d,l),f.count===-1&&m.length===0&&s.bufferSubData(d,0,u),m.length!==0){for(let v=0,g=m.length;v<g;v++){let p=m[v];e?s.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):s.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,i(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var wn=class s extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*u-o;for(let x=0;x<l;x++){let _=x*d-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,_=y+l*(p+1),E=y+1+l*(p+1),b=y+1+l*p;f.push(x,_,b),f.push(_,E,b)}this.setIndex(f),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Km=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,a0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,O0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,W0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,tg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Xg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,xx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Om,alphahash_pars_fragment:zm,alphamap_fragment:Hm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:qm,batching_pars_vertex:Xm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Jm,bumpmap_pars_fragment:Km,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:l0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:w0,fog_pars_fragment:E0,gradientmap_pars_fragment:S0,lightmap_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:C0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:N0,lights_phong_fragment:D0,lights_phong_pars_fragment:F0,lights_physical_fragment:U0,lights_physical_pars_fragment:B0,lights_fragment_begin:O0,lights_fragment_maps:z0,lights_fragment_end:H0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:W0,map_fragment:q0,map_pars_fragment:X0,map_particle_fragment:Y0,map_particle_pars_fragment:Z0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:j0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:Q0,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:xg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:Mg,shadowmap_vertex:bg,shadowmask_pars_fragment:wg,skinbase_vertex:Eg,skinning_pars_vertex:Sg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Rg,specularmap_pars_fragment:Cg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Ig,transmission_fragment:Lg,transmission_pars_fragment:Ng,uv_pars_fragment:Dg,uv_pars_vertex:Fg,uv_vertex:Ug,worldpos_vertex:Bg,background_vert:Og,background_frag:zg,backgroundCube_vert:Hg,backgroundCube_frag:kg,cube_vert:Vg,cube_frag:Gg,depth_vert:Wg,depth_frag:qg,distanceRGBA_vert:Xg,distanceRGBA_frag:Yg,equirect_vert:Zg,equirect_frag:$g,linedashed_vert:jg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:Qg,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:cx,meshphysical_frag:lx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:xx},gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gn={basic:{uniforms:en([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:en([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:en([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:en([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:en([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:en([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:en([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:en([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:en([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:en([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:en([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:en([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:en([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Gn.physical={uniforms:en([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Io={r:0,b:0,g:0},ts=new bn,vx=new de;function yx(s,t,e,n,i,r,o){let a=new Ot(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(g,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,c):x&&x.isColor&&(v(x,1),y=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===_a)?(h===void 0&&(h=new vt(new be(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:$s(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ts.copy(p.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(ts)),h.material.toneMapped=ue.getTransfer(x.colorSpace)!==xe,(d!==x||u!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new vt(new wn(2,2),new qn({name:"BackgroundMaterial",uniforms:$s(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ue.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,p){g.getRGB(Io,Ld(s)),n.buffers.color.setClear(Io.r,Io.g,Io.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(g,p=1){a.set(g),c=p,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,v(a,c)},render:m}}function _x(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=g(null),l=c,h=!1;function d(P,B,D,G,H){let k=!1;if(o){let et=v(G,D,B);l!==et&&(l=et,f(l.object)),k=p(P,G,D,H),k&&y(P,G,D,H)}else{let et=B.wireframe===!0;(l.geometry!==G.id||l.program!==D.id||l.wireframe!==et)&&(l.geometry=G.id,l.program=D.id,l.wireframe=et,k=!0)}H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,R(P,B,D,G),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function m(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function v(P,B,D){let G=D.wireframe===!0,H=a[P.id];H===void 0&&(H={},a[P.id]=H);let k=H[B.id];k===void 0&&(k={},H[B.id]=k);let et=k[G];return et===void 0&&(et=g(u()),k[G]=et),et}function g(P){let B=[],D=[],G=[];for(let H=0;H<i;H++)B[H]=0,D[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:G,object:P,attributes:{},index:null}}function p(P,B,D,G){let H=l.attributes,k=B.attributes,et=0,nt=D.getAttributes();for(let J in nt)if(nt[J].location>=0){let X=H[J],rt=k[J];if(rt===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),X===void 0||X.attribute!==rt||rt&&X.data!==rt.data)return!0;et++}return l.attributesNum!==et||l.index!==G}function y(P,B,D,G){let H={},k=B.attributes,et=0,nt=D.getAttributes();for(let J in nt)if(nt[J].location>=0){let X=k[J];X===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let rt={};rt.attribute=X,X&&X.data&&(rt.data=X.data),H[J]=rt,et++}l.attributes=H,l.attributesNum=et,l.index=G}function x(){let P=l.newAttributes;for(let B=0,D=P.length;B<D;B++)P[B]=0}function _(P){E(P,0)}function E(P,B){let D=l.newAttributes,G=l.enabledAttributes,H=l.attributeDivisors;D[P]=1,G[P]===0&&(s.enableVertexAttribArray(P),G[P]=1),H[P]!==B&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,B),H[P]=B)}function b(){let P=l.newAttributes,B=l.enabledAttributes;for(let D=0,G=B.length;D<G;D++)B[D]!==P[D]&&(s.disableVertexAttribArray(D),B[D]=0)}function w(P,B,D,G,H,k,et){et===!0?s.vertexAttribIPointer(P,B,D,H,k):s.vertexAttribPointer(P,B,D,G,H,k)}function R(P,B,D,G){if(n.isWebGL2===!1&&(P.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let H=G.attributes,k=D.getAttributes(),et=B.defaultAttributeValues;for(let nt in k){let J=k[nt];if(J.location>=0){let Pt=H[nt];if(Pt===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(Pt=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(Pt=P.instanceColor)),Pt!==void 0){let X=Pt.normalized,rt=Pt.itemSize,yt=e.get(Pt);if(yt===void 0)continue;let At=yt.buffer,Rt=yt.type,W=yt.bytesPerElement,at=n.isWebGL2===!0&&(Rt===s.INT||Rt===s.UNSIGNED_INT||Pt.gpuType===Md);if(Pt.isInterleavedBufferAttribute){let ut=Pt.data,L=ut.stride,it=Pt.offset;if(ut.isInstancedInterleavedBuffer){for(let K=0;K<J.locationSize;K++)E(J.location+K,ut.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let K=0;K<J.locationSize;K++)_(J.location+K);s.bindBuffer(s.ARRAY_BUFFER,At);for(let K=0;K<J.locationSize;K++)w(J.location+K,rt/J.locationSize,Rt,X,L*W,(it+rt/J.locationSize*K)*W,at)}else{if(Pt.isInstancedBufferAttribute){for(let ut=0;ut<J.locationSize;ut++)E(J.location+ut,Pt.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let ut=0;ut<J.locationSize;ut++)_(J.location+ut);s.bindBuffer(s.ARRAY_BUFFER,At);for(let ut=0;ut<J.locationSize;ut++)w(J.location+ut,rt/J.locationSize,Rt,X,rt*W,rt/J.locationSize*ut*W,at)}}else if(et!==void 0){let X=et[nt];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(J.location,X);break;case 3:s.vertexAttrib3fv(J.location,X);break;case 4:s.vertexAttrib4fv(J.location,X);break;default:s.vertexAttrib1fv(J.location,X)}}}}b()}function N(){O();for(let P in a){let B=a[P];for(let D in B){let G=B[D];for(let H in G)m(G[H].object),delete G[H];delete B[D]}delete a[P]}}function M(P){if(a[P.id]===void 0)return;let B=a[P.id];for(let D in B){let G=B[D];for(let H in G)m(G[H].object),delete G[H];delete B[D]}delete a[P.id]}function A(P){for(let B in a){let D=a[B];if(D[P.id]===void 0)continue;let G=D[P.id];for(let H in G)m(G[H].object),delete G[H];delete D[P.id]}}function O(){F(),h=!0,l!==c&&(l=c,f(l.object))}function F(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:F,dispose:N,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:_,disableUnusedAttributes:b}}function Mx(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,d){s.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,u){if(u===0)return;let f,m;if(i)f=s,m="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,d,u),e.update(d,r,u)}function l(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u;m++)this.render(h[m],d[m]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=d[v];e.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function bx(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,_=o||t.has("OES_texture_float"),E=x&&_,b=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:E,maxSamples:b}}function Ex(s){let t=this,e=null,n=0,i=!1,r=!1,o=new si,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,x=y*4,_=p.clippingState||null;c.value=_,_=h(m,u,x,f);for(let E=0;E!==x;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(d[x]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Sx(s){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Xs:a===jc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===jc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends na{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hs=4,Bu=[.125,.215,.35,.446,.526,.582],ss=20,Bc=new js,Ou=new Ot,Oc=null,zc=0,Hc=0,ns=(1+Math.sqrt(5))/2,Us=1/ns,zu=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,ns,Us),new U(0,ns,-Us),new U(Us,0,ns),new U(-Us,0,ns),new U(ns,Us,0),new U(-ns,Us,0)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Oc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oc,zc,Hc),t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Ir,format:Un,colorSpace:Oi,depthBuffer:!1},i=Hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tx(r)),this._blurMaterial=Ax(r,t,e)}return i}_compileMaterial(t){let e=new vt(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,n,i){let a=new nn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ou),h.toneMapping=Ii,h.autoClear=!1;let f=new ge({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new vt(new be,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Ou),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Lo(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Xs||t.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Lo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=zu[(i-1)%zu.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new vt(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let p=[],y=0;for(let w=0;w<ss;++w){let R=w/v,N=Math.exp(-R*R/2);p.push(N),w===0?y+=N:w<g&&(y+=2*N)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;let _=this._sizeLods[i],E=3*_*(i>x-Hs?i-x+Hs:0),b=4*(this._cubeSize-_);Lo(e,E,b,3*_,2*_),c.setRenderTarget(e),c.render(d,Bc)}};function Tx(s){let t=[],e=[],n=[],i=s,r=s-Hs+1+Bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Hs?c=Bu[o-s+Hs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,R=b>2?0:-1,N=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(N,v*m*b),x.set(u,g*m*b);let M=[b,b,b,b,b,b];_.set(M,p*m*b)}let E=new ie;E.setAttribute("position",new ke(y,v)),E.setAttribute("uv",new ke(x,g)),E.setAttribute("faceIndex",new ke(_,p)),t.push(E),i>Hs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hu(s,t,e){let n=new oi(s,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ax(s,t,e){let n=new Float32Array(ss),i=new U(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ku(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Vu(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===jc,h=c===Xs||c===Ys;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new sa(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new sa(s));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Px(s,t,e,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,m=d.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){let E=y[x+0],b=y[x+1],w=y[x+2];u.push(E,b,b,w,w,E)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let E=x+0,b=x+1,w=x+2;u.push(E,b,b,w,w,E)}}else return;let g=new(Pd(u)?ea:ta)(u,1);g.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Ix(s,t,e,n){let i=n.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,m){s.drawElements(r,m,a,f*c),e.update(m,r,1)}function d(f,m,v){if(v===0)return;let g,p;if(i)g=s,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,a,f*c,v),e.update(m,r,v)}function u(f,m,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(f[p]/c,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,a,f,0,v);let p=0;for(let y=0;y<v;y++)p+=m[y];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Lx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Nx(s,t){return s[0]-t[0]}function Dx(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Fx(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new ze,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,v=r.get(h);if(v===void 0||v.count!==m){let O=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",O)};v!==void 0&&v.texture.dispose();let g=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],b=0;g===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let w=h.attributes.position.count*b,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let N=new Float32Array(w*R*4*m),M=new Ko(N,w,R,m);M.type=Wn,M.needsUpdate=!0;let A=b*4;for(let F=0;F<m;F++){let P=x[F],B=_[F],D=E[F],G=w*R*4*F;for(let H=0;H<P.count;H++){let k=H*A;g===!0&&(o.fromBufferAttribute(P,H),N[G+k+0]=o.x,N[G+k+1]=o.y,N[G+k+2]=o.z,N[G+k+3]=0),p===!0&&(o.fromBufferAttribute(B,H),N[G+k+4]=o.x,N[G+k+5]=o.y,N[G+k+6]=o.z,N[G+k+7]=0),y===!0&&(o.fromBufferAttribute(D,H),N[G+k+8]=o.x,N[G+k+9]=o.y,N[G+k+10]=o.z,N[G+k+11]=D.itemSize===4?o.w:1)}}v={count:m,texture:M,size:new ft(w,R)},r.set(h,v),h.addEventListener("dispose",O)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let g=0;for(let y=0;y<u.length;y++)g+=u[y];let p=h.morphTargetsRelative?1:1-g;d.getUniforms().setValue(s,"morphTargetBaseInfluence",p),d.getUniforms().setValue(s,"morphTargetInfluences",u)}d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let f=u===void 0?0:u.length,m=n[h.id];if(m===void 0||m.length!==f){m=[];for(let x=0;x<f;x++)m[x]=[x,0];n[h.id]=m}for(let x=0;x<f;x++){let _=m[x];_[0]=x,_[1]=u[x]}m.sort(Dx);for(let x=0;x<8;x++)x<f&&m[x][1]?(a[x][0]=m[x][0],a[x][1]=m[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Nx);let v=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let _=a[x],E=_[0],b=_[1];E!==Number.MAX_SAFE_INTEGER&&b?(v&&h.getAttribute("morphTarget"+x)!==v[E]&&h.setAttribute("morphTarget"+x,v[E]),g&&h.getAttribute("morphNormal"+x)!==g[E]&&h.setAttribute("morphNormal"+x,g[E]),i[x]=b,p+=b):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),g&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(s,"morphTargetBaseInfluence",y),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Ux(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ra=class extends on{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:as,h!==as&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Ci),n===void 0&&h===Zs&&(n=os),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dd=new on,Fd=new ra(1,1);Fd.compareFunction=Cd;var Ud=new Ko,Bd=new el,Od=new ia,Gu=[],Wu=[],qu=new Float32Array(16),Xu=new Float32Array(9),Yu=new Float32Array(4);function er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Gu[i];if(r===void 0&&(r=new Float32Array(i),Gu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wa(s,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Bx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function kx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,n))return;Yu.set(n),s.uniformMatrix2fv(this.addr,!1,Yu),Fe(e,n)}}function Vx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,n))return;Xu.set(n),s.uniformMatrix3fv(this.addr,!1,Xu),Fe(e,n)}}function Gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(De(e,n))return;qu.set(n),s.uniformMatrix4fv(this.addr,!1,qu),Fe(e,n)}}function Wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function Yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function Zx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Kx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Fd:Dd;e.setTexture2D(t||r,i)}function Qx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Bd,i)}function tv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function ev(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ud,i)}function nv(s){switch(s){case 5126:return Bx;case 35664:return Ox;case 35665:return zx;case 35666:return Hx;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return $x;case 36295:return jx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}function iv(s,t){s.uniform1fv(this.addr,t)}function sv(s,t){let e=er(t,this.size,2);s.uniform2fv(this.addr,e)}function rv(s,t){let e=er(t,this.size,3);s.uniform3fv(this.addr,e)}function ov(s,t){let e=er(t,this.size,4);s.uniform4fv(this.addr,e)}function av(s,t){let e=er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cv(s,t){let e=er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function lv(s,t){let e=er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hv(s,t){s.uniform1iv(this.addr,t)}function uv(s,t){s.uniform2iv(this.addr,t)}function dv(s,t){s.uniform3iv(this.addr,t)}function fv(s,t){s.uniform4iv(this.addr,t)}function pv(s,t){s.uniform1uiv(this.addr,t)}function mv(s,t){s.uniform2uiv(this.addr,t)}function gv(s,t){s.uniform3uiv(this.addr,t)}function xv(s,t){s.uniform4uiv(this.addr,t)}function vv(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Dd,r[o])}function yv(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Bd,r[o])}function _v(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Od,r[o])}function Mv(s,t,e){let n=this.cache,i=t.length,r=wa(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ud,r[o])}function bv(s){switch(s){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return Mv}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nv(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bv(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function Zu(s,t){s.seq.push(t),s.map[t.id]=t}function wv(s,t,e){let n=s.name,i=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Zu(e,l===void 0?new sl(a,s,t):new rl(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new ol(a),Zu(e,d)),e=d}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);wv(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function $u(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ev=37297,Sv=0;function Tv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Av(s){let t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(s),n;switch(t===e?n="":t===Xo&&e===qo?n="LinearDisplayP3ToLinearSRGB":t===qo&&e===Xo&&(n="LinearSRGBToLinearDisplayP3"),s){case Oi:case ba:return[n,"LinearTransferOETF"];case We:case Ol:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function ju(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Tv(s.getShaderSource(t),o)}else return i}function Rv(s,t){let e=Av(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Cv(s,t){let e;switch(t){case Ip:e="Linear";break;case Lp:e="Reinhard";break;case Np:e="OptimizedCineon";break;case Dp:e="ACESFilmic";break;case Up:e="AgX";break;case Bp:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Pv(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function Iv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Lv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ks(s){return s!==""}function Ju(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ku(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(s){return s.replace(Dv,Uv)}var Fv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Uv(s,t){let e=Qt[t];if(e===void 0){let n=Fv.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(s){return s.replace(Bv,Ov)}function Ov(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function td(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(t+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===rp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Hv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case Ys:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function Vv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ya:t="ENVMAP_BLENDING_MULTIPLY";break;case Cp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function Gv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wv(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zv(e),l=Hv(e),h=kv(e),d=Vv(e),u=Gv(e),f=e.isWebGL2?"":Pv(e),m=Iv(e),v=Lv(r),g=i.createProgram(),p,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ks).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ks).join(`
`),y.length>0&&(y+=`
`)):(p=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),y=[f,td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),o=al(o),o=Ju(o,e),o=Ku(o,e),a=al(a),a=Ju(a,e),a=Ku(a,e),o=Qu(o),a=Qu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=x+p+o,E=x+y+a,b=$u(i,i.VERTEX_SHADER,_),w=$u(i,i.FRAGMENT_SHADER,E);i.attachShader(g,b),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function R(O){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(g).trim(),P=i.getShaderInfoLog(b).trim(),B=i.getShaderInfoLog(w).trim(),D=!0,G=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,w);else{let H=ju(i,b,"vertex"),k=ju(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+F+`
`+H+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(P===""||B==="")&&(G=!1);G&&(O.diagnostics={runnable:D,programLog:F,vertexShader:{log:P,prefix:p},fragmentShader:{log:B,prefix:y}})}i.deleteShader(b),i.deleteShader(w),N=new qs(i,g),M=Nv(i,g)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(g,Ev)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var qv=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=qv++,this.code=t,this.usedTimes=0}};function Xv(s,t,e,n,i,r,o){let a=new Qo,c=new cl,l=new Set,h=[],d=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,A,O,F,P){let B=F.fog,D=P.geometry,G=M.isMeshStandardMaterial?F.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),k=H&&H.mapping===_a?H.image.height:null,et=v[M.type];M.precision!==null&&(m=i.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=nt!==void 0?nt.length:0,Pt=0;D.morphAttributes.position!==void 0&&(Pt=1),D.morphAttributes.normal!==void 0&&(Pt=2),D.morphAttributes.color!==void 0&&(Pt=3);let X,rt,yt,At;if(et){let fe=Gn[et];X=fe.vertexShader,rt=fe.fragmentShader}else X=M.vertexShader,rt=M.fragmentShader,c.update(M),yt=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);let Rt=s.getRenderTarget(),W=P.isInstancedMesh===!0,at=P.isBatchedMesh===!0,ut=!!M.map,L=!!M.matcap,it=!!H,K=!!M.aoMap,st=!!M.lightMap,tt=!!M.bumpMap,ct=!!M.normalMap,lt=!!M.displacementMap,bt=!!M.emissiveMap,Zt=!!M.metalnessMap,I=!!M.roughnessMap,T=M.anisotropy>0,j=M.clearcoat>0,Q=M.iridescence>0,ht=M.sheen>0,ot=M.transmission>0,qt=T&&!!M.anisotropyMap,Ht=j&&!!M.clearcoatMap,mt=j&&!!M.clearcoatNormalMap,xt=j&&!!M.clearcoatRoughnessMap,Xt=Q&&!!M.iridescenceMap,dt=Q&&!!M.iridescenceThicknessMap,Le=ht&&!!M.sheenColorMap,se=ht&&!!M.sheenRoughnessMap,Bt=!!M.specularMap,It=!!M.specularColorMap,Nt=!!M.specularIntensityMap,oe=ot&&!!M.transmissionMap,$t=ot&&!!M.thicknessMap,ye=!!M.gradientMap,z=!!M.alphaMap,_t=M.alphaTest>0,Y=!!M.alphaHash,pt=!!M.extensions,Mt=Ii;M.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Mt=s.toneMapping);let re={isWebGL2:d,shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:rt,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:at,instancing:W,instancingColor:W&&P.instanceColor!==null,instancingMorph:W&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Oi,alphaToCoverage:!!M.alphaToCoverage,map:ut,matcap:L,envMap:it,envMapMode:it&&H.mapping,envMapCubeUVHeight:k,aoMap:K,lightMap:st,bumpMap:tt,normalMap:ct,displacementMap:f&&lt,emissiveMap:bt,normalMapObjectSpace:ct&&M.normalMapType===Yp,normalMapTangentSpace:ct&&M.normalMapType===Ma,metalnessMap:Zt,roughnessMap:I,anisotropy:T,anisotropyMap:qt,clearcoat:j,clearcoatMap:Ht,clearcoatNormalMap:mt,clearcoatRoughnessMap:xt,iridescence:Q,iridescenceMap:Xt,iridescenceThicknessMap:dt,sheen:ht,sheenColorMap:Le,sheenRoughnessMap:se,specularMap:Bt,specularColorMap:It,specularIntensityMap:Nt,transmission:ot,transmissionMap:oe,thicknessMap:$t,gradientMap:ye,opaque:M.transparent===!1&&M.blending===Gs&&M.alphaToCoverage===!1,alphaMap:z,alphaTest:_t,alphaHash:Y,combine:M.combine,mapUv:ut&&g(M.map.channel),aoMapUv:K&&g(M.aoMap.channel),lightMapUv:st&&g(M.lightMap.channel),bumpMapUv:tt&&g(M.bumpMap.channel),normalMapUv:ct&&g(M.normalMap.channel),displacementMapUv:lt&&g(M.displacementMap.channel),emissiveMapUv:bt&&g(M.emissiveMap.channel),metalnessMapUv:Zt&&g(M.metalnessMap.channel),roughnessMapUv:I&&g(M.roughnessMap.channel),anisotropyMapUv:qt&&g(M.anisotropyMap.channel),clearcoatMapUv:Ht&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:mt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(M.sheenRoughnessMap.channel),specularMapUv:Bt&&g(M.specularMap.channel),specularColorMapUv:It&&g(M.specularColorMap.channel),specularIntensityMapUv:Nt&&g(M.specularIntensityMap.channel),transmissionMapUv:oe&&g(M.transmissionMap.channel),thicknessMapUv:$t&&g(M.thicknessMap.channel),alphaMapUv:z&&g(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ct||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ut||z),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Pt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Mt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ut&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===xe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ae,flipSided:M.side===He,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:pt&&M.extensions.derivatives===!0,extensionFragDepth:pt&&M.extensions.fragDepth===!0,extensionDrawBuffers:pt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:pt&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function y(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)A.push(O),A.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(x(A,M),_(A,M),A.push(s.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function x(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),M.push(a.mask)}function E(M){let A=v[M.type],O;if(A){let F=Gn[A];O=Lm.clone(F.uniforms)}else O=M.uniforms;return O}function b(M,A){let O;for(let F=0,P=h.length;F<P;F++){let B=h[F];if(B.cacheKey===A){O=B,++O.usedTimes;break}}return O===void 0&&(O=new Wv(s,A,M,r),h.push(O)),O}function w(M){if(--M.usedTimes===0){let A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function N(){c.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:E,acquireProgram:b,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:N}}function Yv(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Zv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ed(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,m,v,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,u,f,m,v,g){let p=o(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,m,v,g){let p=o(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Zv),n.length>1&&n.sort(u||ed),i.length>1&&i.sort(u||ed)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function $v(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new nd,s.set(n,[o])):i>=r.length?(o=new nd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function jv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Jv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Kv=0;function Qv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ty(s,t){let e=new jv,n=Jv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);let r=new U,o=new de,a=new de;function c(h,d){let u=0,f=0,m=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let v=0,g=0,p=0,y=0,x=0,_=0,E=0,b=0,w=0,R=0,N=0;h.sort(Qv);let M=d===!0?Math.PI:1;for(let O=0,F=h.length;O<F;O++){let P=h[O],B=P.color,D=P.intensity,G=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=B.r*D*M,f+=B.g*D*M,m+=B.b*D*M;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],D);N++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){let et=P.shadow,nt=n.get(P);nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.directionalShadow[v]=nt,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=P.shadow.matrix,_++}i.directional[v]=k,v++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(B).multiplyScalar(D*M),k.distance=G,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[p]=k;let et=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,et.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[p]=et.matrix,P.castShadow){let nt=n.get(P);nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.spotShadow[p]=nt,i.spotShadowMap[p]=H,b++}p++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(B).multiplyScalar(D),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=k,y++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*M),k.distance=P.distance,k.decay=P.decay,P.castShadow){let et=P.shadow,nt=n.get(P);nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,nt.shadowCameraNear=et.camera.near,nt.shadowCameraFar=et.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(D*M),k.groundColor.copy(P.groundColor).multiplyScalar(D*M),i.hemi[x]=k,x++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=m;let A=i.hash;(A.directionalLength!==v||A.pointLength!==g||A.spotLength!==p||A.rectAreaLength!==y||A.hemiLength!==x||A.numDirectionalShadows!==_||A.numPointShadows!==E||A.numSpotShadows!==b||A.numSpotMaps!==w||A.numLightProbes!==N)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=y,i.point.length=g,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=b+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=N,A.directionalLength=v,A.pointLength=g,A.spotLength=p,A.rectAreaLength=y,A.hemiLength=x,A.numDirectionalShadows=_,A.numPointShadows=E,A.numSpotShadows=b,A.numSpotMaps=w,A.numLightProbes=N,i.version=Kv++)}function l(h,d){let u=0,f=0,m=0,v=0,g=0,p=d.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let _=h[y];if(_.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),u++}else if(_.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(_.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:c,setupView:l,state:i}}function id(s,t){let e=new ty(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ey(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new id(s,t),e.set(r,[c])):o>=a.length?(c=new id(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var hl=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sy(s,t,e){let n=new Dr,i=new ft,r=new ft,o=new ze,a=new hl({depthPacking:Xp}),c=new ul,l={},h=e.maxTextureSize,d={[Ni]:He,[He]:Ni,[Ae]:Ae},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let p=this.type;this.render=function(b,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let N=s.getRenderTarget(),M=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Pi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==ii&&this.type===ii,P=p===ii&&this.type!==ii;for(let B=0,D=b.length;B<D;B++){let G=b[B],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let k=H.getFrameExtents();if(i.multiply(k),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,H.mapSize.y=r.y)),H.map===null||F===!0||P===!0){let nt=this.type!==ii?{minFilter:Ge,magFilter:Ge}:{};H.map!==null&&H.map.dispose(),H.map=new oi(i.x,i.y,nt),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let et=H.getViewportCount();for(let nt=0;nt<et;nt++){let J=H.getViewport(nt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(o),H.updateMatrices(G,nt),n=H.getFrustum(),_(w,R,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===ii&&y(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(N,M,A)};function y(b,w){let R=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new oi(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,R,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,R,f,v,null)}function x(b,w,R,N){let M=null,A=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)M=A;else if(M=R.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let O=M.uuid,F=w.uuid,P=l[O];P===void 0&&(P={},l[O]=P);let B=P[F];B===void 0&&(B=M.clone(),P[F]=B,w.addEventListener("dispose",E)),M=B}if(M.visible=w.visible,M.wireframe=w.wireframe,N===ii?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:d[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=s.properties.get(M);O.light=R}return M}function _(b,w,R,N,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let F=t.update(b),P=b.material;if(Array.isArray(P)){let B=F.groups;for(let D=0,G=B.length;D<G;D++){let H=B[D],k=P[H.materialIndex];if(k&&k.visible){let et=x(b,k,N,M);b.onBeforeShadow(s,b,w,R,F,et,H),s.renderBufferDirect(R,null,F,et,b,H),b.onAfterShadow(s,b,w,R,F,et,H)}}}else if(P.visible){let B=x(b,P,N,M);b.onBeforeShadow(s,b,w,R,F,B,null),s.renderBufferDirect(R,null,F,B,b,null),b.onAfterShadow(s,b,w,R,F,B,null)}}let O=b.children;for(let F=0,P=O.length;F<P;F++)_(O[F],w,R,N,M)}function E(b){b.target.removeEventListener("dispose",E);for(let R in l){let N=l[R],M=b.target.uuid;M in N&&(N[M].dispose(),delete N[M])}}}function ry(s,t,e){let n=e.isWebGL2;function i(){let z=!1,_t=new ze,Y=null,pt=new ze(0,0,0,0);return{setMask:function(Mt){Y!==Mt&&!z&&(s.colorMask(Mt,Mt,Mt,Mt),Y=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,re,fe,Ve,yn){yn===!0&&(Mt*=Ve,re*=Ve,fe*=Ve),_t.set(Mt,re,fe,Ve),pt.equals(_t)===!1&&(s.clearColor(Mt,re,fe,Ve),pt.copy(_t))},reset:function(){z=!1,Y=null,pt.set(-1,0,0,0)}}}function r(){let z=!1,_t=null,Y=null,pt=null;return{setTest:function(Mt){Mt?W(s.DEPTH_TEST):at(s.DEPTH_TEST)},setMask:function(Mt){_t!==Mt&&!z&&(s.depthMask(Mt),_t=Mt)},setFunc:function(Mt){if(Y!==Mt){switch(Mt){case bp:s.depthFunc(s.NEVER);break;case wp:s.depthFunc(s.ALWAYS);break;case Ep:s.depthFunc(s.LESS);break;case ko:s.depthFunc(s.LEQUAL);break;case Sp:s.depthFunc(s.EQUAL);break;case Tp:s.depthFunc(s.GEQUAL);break;case Ap:s.depthFunc(s.GREATER);break;case Rp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=Mt}},setLocked:function(Mt){z=Mt},setClear:function(Mt){pt!==Mt&&(s.clearDepth(Mt),pt=Mt)},reset:function(){z=!1,_t=null,Y=null,pt=null}}}function o(){let z=!1,_t=null,Y=null,pt=null,Mt=null,re=null,fe=null,Ve=null,yn=null;return{setTest:function(pe){z||(pe?W(s.STENCIL_TEST):at(s.STENCIL_TEST))},setMask:function(pe){_t!==pe&&!z&&(s.stencilMask(pe),_t=pe)},setFunc:function(pe,Qe,Vn){(Y!==pe||pt!==Qe||Mt!==Vn)&&(s.stencilFunc(pe,Qe,Vn),Y=pe,pt=Qe,Mt=Vn)},setOp:function(pe,Qe,Vn){(re!==pe||fe!==Qe||Ve!==Vn)&&(s.stencilOp(pe,Qe,Vn),re=pe,fe=Qe,Ve=Vn)},setLocked:function(pe){z=pe},setClear:function(pe){yn!==pe&&(s.clearStencil(pe),yn=pe)},reset:function(){z=!1,_t=null,Y=null,pt=null,Mt=null,re=null,fe=null,Ve=null,yn=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,d=new WeakMap,u={},f={},m=new WeakMap,v=[],g=null,p=!1,y=null,x=null,_=null,E=null,b=null,w=null,R=null,N=new Ot(0,0,0),M=0,A=!1,O=null,F=null,P=null,B=null,D=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,k=0,et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(et)[1]),H=k>=1):et.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),H=k>=2);let nt=null,J={},Pt=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),rt=new ze().fromArray(Pt),yt=new ze().fromArray(X);function At(z,_t,Y,pt){let Mt=new Uint8Array(4),re=s.createTexture();s.bindTexture(z,re),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let fe=0;fe<Y;fe++)n&&(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)?s.texImage3D(_t,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(_t+fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return re}let Rt={};Rt[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Rt[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),W(s.DEPTH_TEST),c.setFunc(ko),lt(!1),bt(Dh),W(s.CULL_FACE),tt(Pi);function W(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function at(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function ut(z,_t){return f[z]!==_t?(s.bindFramebuffer(z,_t),f[z]=_t,n&&(z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=_t),z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=_t)),!0):!1}function L(z,_t){let Y=v,pt=!1;if(z){Y=m.get(_t),Y===void 0&&(Y=[],m.set(_t,Y));let Mt=z.textures;if(Y.length!==Mt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let re=0,fe=Mt.length;re<fe;re++)Y[re]=s.COLOR_ATTACHMENT0+re;Y.length=Mt.length,pt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,pt=!0);if(pt)if(e.isWebGL2)s.drawBuffers(Y);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function it(z){return g!==z?(s.useProgram(z),g=z,!0):!1}let K={[is]:s.FUNC_ADD,[ap]:s.FUNC_SUBTRACT,[cp]:s.FUNC_REVERSE_SUBTRACT};if(n)K[Oh]=s.MIN,K[zh]=s.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(K[Oh]=z.MIN_EXT,K[zh]=z.MAX_EXT)}let st={[lp]:s.ZERO,[hp]:s.ONE,[up]:s.SRC_COLOR,[Yc]:s.SRC_ALPHA,[xp]:s.SRC_ALPHA_SATURATE,[mp]:s.DST_COLOR,[fp]:s.DST_ALPHA,[dp]:s.ONE_MINUS_SRC_COLOR,[Zc]:s.ONE_MINUS_SRC_ALPHA,[gp]:s.ONE_MINUS_DST_COLOR,[pp]:s.ONE_MINUS_DST_ALPHA,[vp]:s.CONSTANT_COLOR,[yp]:s.ONE_MINUS_CONSTANT_COLOR,[_p]:s.CONSTANT_ALPHA,[Mp]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(z,_t,Y,pt,Mt,re,fe,Ve,yn,pe){if(z===Pi){p===!0&&(at(s.BLEND),p=!1);return}if(p===!1&&(W(s.BLEND),p=!0),z!==op){if(z!==y||pe!==A){if((x!==is||b!==is)&&(s.blendEquation(s.FUNC_ADD),x=is,b=is),pe)switch(z){case Gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fh:s.blendFunc(s.ONE,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,E=null,w=null,R=null,N.set(0,0,0),M=0,y=z,A=pe}return}Mt=Mt||_t,re=re||Y,fe=fe||pt,(_t!==x||Mt!==b)&&(s.blendEquationSeparate(K[_t],K[Mt]),x=_t,b=Mt),(Y!==_||pt!==E||re!==w||fe!==R)&&(s.blendFuncSeparate(st[Y],st[pt],st[re],st[fe]),_=Y,E=pt,w=re,R=fe),(Ve.equals(N)===!1||yn!==M)&&(s.blendColor(Ve.r,Ve.g,Ve.b,yn),N.copy(Ve),M=yn),y=z,A=!1}function ct(z,_t){z.side===Ae?at(s.CULL_FACE):W(s.CULL_FACE);let Y=z.side===He;_t&&(Y=!Y),lt(Y),z.blending===Gs&&z.transparent===!1?tt(Pi):tt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),a.setMask(z.colorWrite);let pt=z.stencilWrite;l.setTest(pt),pt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),I(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?W(s.SAMPLE_ALPHA_TO_COVERAGE):at(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){O!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),O=z)}function bt(z){z!==ip?(W(s.CULL_FACE),z!==F&&(z===Dh?s.cullFace(s.BACK):z===sp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):at(s.CULL_FACE),F=z}function Zt(z){z!==P&&(H&&s.lineWidth(z),P=z)}function I(z,_t,Y){z?(W(s.POLYGON_OFFSET_FILL),(B!==_t||D!==Y)&&(s.polygonOffset(_t,Y),B=_t,D=Y)):at(s.POLYGON_OFFSET_FILL)}function T(z){z?W(s.SCISSOR_TEST):at(s.SCISSOR_TEST)}function j(z){z===void 0&&(z=s.TEXTURE0+G-1),nt!==z&&(s.activeTexture(z),nt=z)}function Q(z,_t,Y){Y===void 0&&(nt===null?Y=s.TEXTURE0+G-1:Y=nt);let pt=J[Y];pt===void 0&&(pt={type:void 0,texture:void 0},J[Y]=pt),(pt.type!==z||pt.texture!==_t)&&(nt!==Y&&(s.activeTexture(Y),nt=Y),s.bindTexture(z,_t||Rt[z]),pt.type=z,pt.texture=_t)}function ht(){let z=J[nt];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ot(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(z){rt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),rt.copy(z))}function Nt(z){yt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),yt.copy(z))}function oe(z,_t){let Y=d.get(_t);Y===void 0&&(Y=new WeakMap,d.set(_t,Y));let pt=Y.get(z);pt===void 0&&(pt=s.getUniformBlockIndex(_t,z.name),Y.set(z,pt))}function $t(z,_t){let pt=d.get(_t).get(z);h.get(_t)!==pt&&(s.uniformBlockBinding(_t,pt,z.__bindingPointIndex),h.set(_t,pt))}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},nt=null,J={},f={},m=new WeakMap,v=[],g=null,p=!1,y=null,x=null,_=null,E=null,b=null,w=null,R=null,N=new Ot(0,0,0),M=0,A=!1,O=null,F=null,P=null,B=null,D=null,rt.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:W,disable:at,bindFramebuffer:ut,drawBuffers:L,useProgram:it,setBlending:tt,setMaterial:ct,setFlipSided:lt,setCullFace:bt,setLineWidth:Zt,setPolygonOffset:I,setScissorTest:T,activeTexture:j,bindTexture:Q,unbindTexture:ht,compressedTexImage2D:ot,compressedTexImage3D:qt,texImage2D:se,texImage3D:Bt,updateUBOMapping:oe,uniformBlockBinding:$t,texStorage2D:dt,texStorage3D:Le,texSubImage2D:Ht,texSubImage3D:mt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Xt,scissor:It,viewport:Nt,reset:ye}}function oy(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ft,d=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function v(I,T){return m?new OffscreenCanvas(I,T):$o("canvas")}function g(I,T,j,Q){let ht=1,ot=Zt(I);if((ot.width>Q||ot.height>Q)&&(ht=Q/Math.max(ot.width,ot.height)),ht<1||T===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let qt=T?Zo:Math.floor,Ht=qt(ht*ot.width),mt=qt(ht*ot.height);u===void 0&&(u=v(Ht,mt));let xt=j?v(Ht,mt):u;return xt.width=Ht,xt.height=mt,xt.getContext("2d").drawImage(I,0,0,Ht,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Ht+"x"+mt+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function p(I){let T=Zt(I);return Qc(T.width)&&Qc(T.height)}function y(I){return a?!1:I.wrapS!==Fn||I.wrapT!==Fn||I.minFilter!==Ge&&I.minFilter!==je}function x(I,T){return I.generateMipmaps&&T&&I.minFilter!==Ge&&I.minFilter!==je}function _(I){s.generateMipmap(I)}function E(I,T,j,Q,ht=!1){if(a===!1)return T;if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=T;if(T===s.RED&&(j===s.FLOAT&&(ot=s.R32F),j===s.HALF_FLOAT&&(ot=s.R16F),j===s.UNSIGNED_BYTE&&(ot=s.R8)),T===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.R8UI),j===s.UNSIGNED_SHORT&&(ot=s.R16UI),j===s.UNSIGNED_INT&&(ot=s.R32UI),j===s.BYTE&&(ot=s.R8I),j===s.SHORT&&(ot=s.R16I),j===s.INT&&(ot=s.R32I)),T===s.RG&&(j===s.FLOAT&&(ot=s.RG32F),j===s.HALF_FLOAT&&(ot=s.RG16F),j===s.UNSIGNED_BYTE&&(ot=s.RG8)),T===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RG8UI),j===s.UNSIGNED_SHORT&&(ot=s.RG16UI),j===s.UNSIGNED_INT&&(ot=s.RG32UI),j===s.BYTE&&(ot=s.RG8I),j===s.SHORT&&(ot=s.RG16I),j===s.INT&&(ot=s.RG32I)),T===s.RGBA){let qt=ht?Wo:ue.getTransfer(Q);j===s.FLOAT&&(ot=s.RGBA32F),j===s.HALF_FLOAT&&(ot=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ot=qt===xe?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function b(I,T,j){return x(I,j)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==je?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){return I===Ge||I===Hh||I===vr?s.NEAREST:s.LINEAR}function R(I){let T=I.target;T.removeEventListener("dispose",R),M(T),T.isVideoTexture&&d.delete(T)}function N(I){let T=I.target;T.removeEventListener("dispose",N),O(T)}function M(I){let T=n.get(I);if(T.__webglInit===void 0)return;let j=I.source,Q=f.get(j);if(Q){let ht=Q[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&A(I),Object.keys(Q).length===0&&f.delete(j)}n.remove(I)}function A(I){let T=n.get(I);s.deleteTexture(T.__webglTexture);let j=I.source,Q=f.get(j);delete Q[T.__cacheKey],o.memory.textures--}function O(I){let T=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ht=0;ht<T.__webglFramebuffer[Q].length;ht++)s.deleteFramebuffer(T.__webglFramebuffer[Q][ht]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=I.textures;for(let Q=0,ht=j.length;Q<ht;Q++){let ot=n.get(j[Q]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(j[Q])}n.remove(I)}let F=0;function P(){F=0}function B(){let I=F;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),F+=1,I}function D(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function G(I,T){let j=n.get(I);if(I.isVideoTexture&&lt(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(j,I,T);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+T)}function H(I,T){let j=n.get(I);if(I.version>0&&j.__version!==I.version){yt(j,I,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+T)}function k(I,T){let j=n.get(I);if(I.version>0&&j.__version!==I.version){yt(j,I,T);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+T)}function et(I,T){let j=n.get(I);if(I.version>0&&j.__version!==I.version){At(j,I,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+T)}let nt={[cs]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[Jc]:s.MIRRORED_REPEAT},J={[Ge]:s.NEAREST,[Hh]:s.NEAREST_MIPMAP_NEAREST,[vr]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[uc]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Pt={[Zp]:s.NEVER,[tm]:s.ALWAYS,[$p]:s.LESS,[Cd]:s.LEQUAL,[jp]:s.EQUAL,[Qp]:s.GEQUAL,[Jp]:s.GREATER,[Kp]:s.NOTEQUAL};function X(I,T,j){if(T.type===Wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===je||T.magFilter===uc||T.magFilter===vr||T.magFilter===rs||T.minFilter===je||T.minFilter===uc||T.minFilter===vr||T.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),j?(s.texParameteri(I,s.TEXTURE_WRAP_S,nt[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,nt[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,nt[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,J[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,J[T.minFilter])):(s.texParameteri(I,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(I,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(T.wrapS!==Fn||T.wrapT!==Fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(I,s.TEXTURE_MAG_FILTER,w(T.magFilter)),s.texParameteri(I,s.TEXTURE_MIN_FILTER,w(T.minFilter)),T.minFilter!==Ge&&T.minFilter!==je&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==vr&&T.minFilter!==rs||T.type===Wn&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===Ir&&t.has("OES_texture_half_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));let Q=T.source,ht=f.get(Q);ht===void 0&&(ht={},f.set(Q,ht));let ot=D(T);if(ot!==I.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ht[ot].usedTimes++;let qt=ht[I.__cacheKey];qt!==void 0&&(ht[I.__cacheKey].usedTimes--,qt.usedTimes===0&&A(T)),I.__cacheKey=ot,I.__webglTexture=ht[ot].texture}return j}function yt(I,T,j){let Q=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=s.TEXTURE_3D);let ht=rt(I,T),ot=T.source;e.bindTexture(Q,I.__webglTexture,s.TEXTURE0+j);let qt=n.get(ot);if(ot.version!==qt.__version||ht===!0){e.activeTexture(s.TEXTURE0+j);let Ht=ue.getPrimaries(ue.workingColorSpace),mt=T.colorSpace===Ri?null:ue.getPrimaries(T.colorSpace),xt=T.colorSpace===Ri||Ht===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Xt=y(T)&&p(T.image)===!1,dt=g(T.image,Xt,!1,i.maxTextureSize);dt=bt(T,dt);let Le=p(dt)||a,se=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type),It=E(T.internalFormat,se,Bt,T.colorSpace,T.isVideoTexture);X(Q,T,Le);let Nt,oe=T.mipmaps,$t=a&&T.isVideoTexture!==!0&&It!==Rd,ye=qt.__version===void 0||ht===!0,z=ot.dataReady,_t=b(T,dt,Le);if(T.isDepthTexture)It=s.DEPTH_COMPONENT,a?T.type===Wn?It=s.DEPTH_COMPONENT32F:T.type===Ci?It=s.DEPTH_COMPONENT24:T.type===os?It=s.DEPTH24_STENCIL8:It=s.DEPTH_COMPONENT16:T.type===Wn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===as&&It===s.DEPTH_COMPONENT&&T.type!==Bl&&T.type!==Ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Ci,Bt=r.convert(T.type)),T.format===Zs&&It===s.DEPTH_COMPONENT&&(It=s.DEPTH_STENCIL,T.type!==os&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=os,Bt=r.convert(T.type))),ye&&($t?e.texStorage2D(s.TEXTURE_2D,1,It,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,It,dt.width,dt.height,0,se,Bt,null));else if(T.isDataTexture)if(oe.length>0&&Le){$t&&ye&&e.texStorage2D(s.TEXTURE_2D,_t,It,oe[0].width,oe[0].height);for(let Y=0,pt=oe.length;Y<pt;Y++)Nt=oe[Y],$t?z&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Nt.width,Nt.height,se,Bt,Nt.data):e.texImage2D(s.TEXTURE_2D,Y,It,Nt.width,Nt.height,0,se,Bt,Nt.data);T.generateMipmaps=!1}else $t?(ye&&e.texStorage2D(s.TEXTURE_2D,_t,It,dt.width,dt.height),z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,se,Bt,dt.data)):e.texImage2D(s.TEXTURE_2D,0,It,dt.width,dt.height,0,se,Bt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$t&&ye&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,It,oe[0].width,oe[0].height,dt.depth);for(let Y=0,pt=oe.length;Y<pt;Y++)Nt=oe[Y],T.format!==Un?se!==null?$t?z&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Nt.width,Nt.height,dt.depth,se,Nt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,It,Nt.width,Nt.height,dt.depth,0,Nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Nt.width,Nt.height,dt.depth,se,Bt,Nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,It,Nt.width,Nt.height,dt.depth,0,se,Bt,Nt.data)}else{$t&&ye&&e.texStorage2D(s.TEXTURE_2D,_t,It,oe[0].width,oe[0].height);for(let Y=0,pt=oe.length;Y<pt;Y++)Nt=oe[Y],T.format!==Un?se!==null?$t?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Nt.width,Nt.height,se,Nt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,It,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?z&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Nt.width,Nt.height,se,Bt,Nt.data):e.texImage2D(s.TEXTURE_2D,Y,It,Nt.width,Nt.height,0,se,Bt,Nt.data)}else if(T.isDataArrayTexture)$t?(ye&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,It,dt.width,dt.height,dt.depth),z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,se,Bt,dt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,It,dt.width,dt.height,dt.depth,0,se,Bt,dt.data);else if(T.isData3DTexture)$t?(ye&&e.texStorage3D(s.TEXTURE_3D,_t,It,dt.width,dt.height,dt.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,se,Bt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,It,dt.width,dt.height,dt.depth,0,se,Bt,dt.data);else if(T.isFramebufferTexture){if(ye)if($t)e.texStorage2D(s.TEXTURE_2D,_t,It,dt.width,dt.height);else{let Y=dt.width,pt=dt.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,It,Y,pt,0,se,Bt,null),Y>>=1,pt>>=1}}else if(oe.length>0&&Le){if($t&&ye){let Y=Zt(oe[0]);e.texStorage2D(s.TEXTURE_2D,_t,It,Y.width,Y.height)}for(let Y=0,pt=oe.length;Y<pt;Y++)Nt=oe[Y],$t?z&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,se,Bt,Nt):e.texImage2D(s.TEXTURE_2D,Y,It,se,Bt,Nt);T.generateMipmaps=!1}else if($t){if(ye){let Y=Zt(dt);e.texStorage2D(s.TEXTURE_2D,_t,It,Y.width,Y.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,se,Bt,dt)}else e.texImage2D(s.TEXTURE_2D,0,It,se,Bt,dt);x(T,Le)&&_(Q),qt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function At(I,T,j){if(T.image.length!==6)return;let Q=rt(I,T),ht=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+j);let ot=n.get(ht);if(ht.version!==ot.__version||Q===!0){e.activeTexture(s.TEXTURE0+j);let qt=ue.getPrimaries(ue.workingColorSpace),Ht=T.colorSpace===Ri?null:ue.getPrimaries(T.colorSpace),mt=T.colorSpace===Ri||qt===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,Xt=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let Y=0;Y<6;Y++)!xt&&!Xt?dt[Y]=g(T.image[Y],!1,!0,i.maxCubemapSize):dt[Y]=Xt?T.image[Y].image:T.image[Y],dt[Y]=bt(T,dt[Y]);let Le=dt[0],se=p(Le)||a,Bt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),Nt=E(T.internalFormat,Bt,It,T.colorSpace),oe=a&&T.isVideoTexture!==!0,$t=ot.__version===void 0||Q===!0,ye=ht.dataReady,z=b(T,Le,se);X(s.TEXTURE_CUBE_MAP,T,se);let _t;if(xt){oe&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,z,Nt,Le.width,Le.height);for(let Y=0;Y<6;Y++){_t=dt[Y].mipmaps;for(let pt=0;pt<_t.length;pt++){let Mt=_t[pt];T.format!==Un?Bt!==null?oe?ye&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt,0,0,Mt.width,Mt.height,Bt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt,0,0,Mt.width,Mt.height,Bt,It,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt,Nt,Mt.width,Mt.height,0,Bt,It,Mt.data)}}}else{if(_t=T.mipmaps,oe&&$t){_t.length>0&&z++;let Y=Zt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,z,Nt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Xt){oe?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,dt[Y].width,dt[Y].height,Bt,It,dt[Y].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Nt,dt[Y].width,dt[Y].height,0,Bt,It,dt[Y].data);for(let pt=0;pt<_t.length;pt++){let re=_t[pt].image[Y].image;oe?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt+1,0,0,re.width,re.height,Bt,It,re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt+1,Nt,re.width,re.height,0,Bt,It,re.data)}}else{oe?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Bt,It,dt[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Nt,Bt,It,dt[Y]);for(let pt=0;pt<_t.length;pt++){let Mt=_t[pt];oe?ye&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt+1,0,0,Bt,It,Mt.image[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pt+1,Nt,Bt,It,Mt.image[Y])}}}x(T,se)&&_(s.TEXTURE_CUBE_MAP),ot.__version=ht.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Rt(I,T,j,Q,ht,ot){let qt=r.convert(j.format,j.colorSpace),Ht=r.convert(j.type),mt=E(j.internalFormat,qt,Ht,j.colorSpace);if(!n.get(T).__hasExternalTextures){let Xt=Math.max(1,T.width>>ot),dt=Math.max(1,T.height>>ot);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,mt,Xt,dt,T.depth,0,qt,Ht,null):e.texImage2D(ht,ot,mt,Xt,dt,0,qt,Ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),ct(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ht,n.get(j).__webglTexture,0,tt(T)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ht,n.get(j).__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function W(I,T,j){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer&&!T.stencilBuffer){let Q=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||ct(T)){let ht=T.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Wn?Q=s.DEPTH_COMPONENT32F:ht.type===Ci&&(Q=s.DEPTH_COMPONENT24));let ot=tt(T);ct(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,Q,T.width,T.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Q,T.width,T.height)}else s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,I)}else if(T.depthBuffer&&T.stencilBuffer){let Q=tt(T);j&&ct(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,s.DEPTH24_STENCIL8,T.width,T.height):ct(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,s.DEPTH24_STENCIL8,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,I)}else{let Q=T.textures;for(let ht=0;ht<Q.length;ht++){let ot=Q[ht],qt=r.convert(ot.format,ot.colorSpace),Ht=r.convert(ot.type),mt=E(ot.internalFormat,qt,Ht,ot.colorSpace),xt=tt(T);j&&ct(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,mt,T.width,T.height):ct(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let Q=n.get(T.depthTexture).__webglTexture,ht=tt(T);if(T.depthTexture.format===as)ct(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Zs)ct(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ut(I){let T=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");at(T.__webglFramebuffer,I)}else if(j){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]=s.createRenderbuffer(),W(T.__webglDepthbuffer[Q],I,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=s.createRenderbuffer(),W(T.__webglDepthbuffer,I,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function L(I,T,j){let Q=n.get(I);T!==void 0&&Rt(Q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&ut(I)}function it(I){let T=I.texture,j=n.get(I),Q=n.get(T);I.addEventListener("dispose",N);let ht=I.textures,ot=I.isWebGLCubeRenderTarget===!0,qt=ht.length>1,Ht=p(I)||a;if(qt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=T.version,o.memory.textures++),ot){j.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(a&&T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[mt]=[];for(let xt=0;xt<T.mipmaps.length;xt++)j.__webglFramebuffer[mt][xt]=s.createFramebuffer()}else j.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)j.__webglFramebuffer[mt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(qt)if(i.drawBuffers)for(let mt=0,xt=ht.length;mt<xt;mt++){let Xt=n.get(ht[mt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&ct(I)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let mt=0;mt<ht.length;mt++){let xt=ht[mt];j.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[mt]);let Xt=r.convert(xt.format,xt.colorSpace),dt=r.convert(xt.type),Le=E(xt.internalFormat,Xt,dt,xt.colorSpace,I.isXRRenderTarget===!0),se=tt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Le,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,j.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),W(j.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),X(s.TEXTURE_CUBE_MAP,T,Ht);for(let mt=0;mt<6;mt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)Rt(j.__webglFramebuffer[mt][xt],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Rt(j.__webglFramebuffer[mt],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);x(T,Ht)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let mt=0,xt=ht.length;mt<xt;mt++){let Xt=ht[mt],dt=n.get(Xt);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),X(s.TEXTURE_2D,Xt,Ht),Rt(j.__webglFramebuffer,I,Xt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),x(Xt,Ht)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?mt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(mt,Q.__webglTexture),X(mt,T,Ht),a&&T.mipmaps&&T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)Rt(j.__webglFramebuffer[xt],I,T,s.COLOR_ATTACHMENT0,mt,xt);else Rt(j.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,mt,0);x(T,Ht)&&_(mt),e.unbindTexture()}I.depthBuffer&&ut(I)}function K(I){let T=p(I)||a,j=I.textures;for(let Q=0,ht=j.length;Q<ht;Q++){let ot=j[Q];if(x(ot,T)){let qt=I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Ht=n.get(ot).__webglTexture;e.bindTexture(qt,Ht),_(qt),e.unbindTexture()}}}function st(I){if(a&&I.samples>0&&ct(I)===!1){let T=I.textures,j=I.width,Q=I.height,ht=s.COLOR_BUFFER_BIT,ot=[],qt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ht=n.get(I),mt=T.length>1;if(mt)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){ot.push(s.COLOR_ATTACHMENT0+xt),I.depthBuffer&&ot.push(qt);let Xt=Ht.__ignoreDepthValues!==void 0?Ht.__ignoreDepthValues:!1;if(Xt===!1&&(I.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),mt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ht.__webglColorRenderbuffer[xt]),Xt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[qt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[qt])),mt){let dt=n.get(T[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,j,Q,0,0,j,Q,ht,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Ht.__webglColorRenderbuffer[xt]);let Xt=n.get(T[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}}function tt(I){return Math.min(i.maxSamples,I.samples)}function ct(I){let T=n.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(I){let T=o.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function bt(I,T){let j=I.colorSpace,Q=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Kc||j!==Oi&&j!==Ri&&(ue.getTransfer(j)===xe?a===!1?t.has("EXT_sRGB")===!0&&Q===Un?(I.format=Kc,I.minFilter=je,I.generateMipmaps=!1):T=jo.sRGBToLinear(T):(Q!==Un||ht!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Zt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=k,this.setTextureCube=et,this.rebindTextures=L,this.setupRenderTarget=it,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ct}function ay(s,t,e){let n=e.isWebGL2;function i(r,o=Ri){let a,c=ue.getTransfer(o);if(r===Li)return s.UNSIGNED_BYTE;if(r===bd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===wd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Op)return s.BYTE;if(r===zp)return s.SHORT;if(r===Bl)return s.UNSIGNED_SHORT;if(r===Md)return s.INT;if(r===Ci)return s.UNSIGNED_INT;if(r===Wn)return s.FLOAT;if(r===Ir)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Hp)return s.ALPHA;if(r===Un)return s.RGBA;if(r===kp)return s.LUMINANCE;if(r===Vp)return s.LUMINANCE_ALPHA;if(r===as)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===Kc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ed)return s.RED;if(r===Sd)return s.RED_INTEGER;if(r===Gp)return s.RG;if(r===Td)return s.RG_INTEGER;if(r===Ad)return s.RGBA_INTEGER;if(r===dc||r===fc||r===pc||r===mc)if(c===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===dc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===dc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kh||r===Vh||r===Gh||r===Wh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===kh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===qh||r===Xh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===qh)return c===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Xh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yh||r===Zh||r===$h||r===jh||r===Jh||r===Kh||r===Qh||r===tu||r===eu||r===nu||r===iu||r===su||r===ru||r===ou)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Yh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Zh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$h)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===jh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Kh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qh)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===tu)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===eu)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nu)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===iu)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===su)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ru)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ou)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gc||r===au||r===cu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===gc)return c===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===au)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===cu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wp||r===lu||r===hu||r===uu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===gc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===lu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===hu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===uu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===os?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var dl=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ft=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},cy={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new on,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new qn({extensions:{fragDepth:!0},vertexShader:ly,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new wn(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},pl=class extends Di{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,v=new fl,g=e.getContextAttributes(),p=null,y=null,x=[],_=[],E=new ft,b=null,w=new nn;w.layers.enable(1),w.viewport=new ze;let R=new nn;R.layers.enable(2),R.viewport=new ze;let N=[w,R],M=new dl;M.layers.enable(1),M.layers.enable(2);let A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=x[X];return rt===void 0&&(rt=new Ar,x[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=x[X];return rt===void 0&&(rt=new Ar,x[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=x[X];return rt===void 0&&(rt=new Ar,x[X]=rt),rt.getHandSpace()};function F(X){let rt=_.indexOf(X.inputSource);if(rt===-1)return;let yt=x[rt];yt!==void 0&&(yt.update(X.inputSource,X.frame,l||o),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",B);for(let X=0;X<x.length;X++){let rt=_[X];rt!==null&&(_[X]=null,x[X].disconnect(rt))}A=null,O=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,y=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",P),i.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,yt=null,At=null;g.depth&&(At=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Zs:as,yt=g.stencil?os:Ci);let Rt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Rt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new oi(u.textureWidth,u.textureHeight,{format:Un,type:Li,depthTexture:new ra(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let W=t.properties.get(y);W.__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Pt.setContext(i),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function B(X){for(let rt=0;rt<X.removed.length;rt++){let yt=X.removed[rt],At=_.indexOf(yt);At>=0&&(_[At]=null,x[At].disconnect(yt))}for(let rt=0;rt<X.added.length;rt++){let yt=X.added[rt],At=_.indexOf(yt);if(At===-1){for(let W=0;W<x.length;W++)if(W>=_.length){_.push(yt),At=W;break}else if(_[W]===null){_[W]=yt,At=W;break}if(At===-1)break}let Rt=x[At];Rt&&Rt.connect(yt)}}let D=new U,G=new U;function H(X,rt,yt){D.setFromMatrixPosition(rt.matrixWorld),G.setFromMatrixPosition(yt.matrixWorld);let At=D.distanceTo(G),Rt=rt.projectionMatrix.elements,W=yt.projectionMatrix.elements,at=Rt[14]/(Rt[10]-1),ut=Rt[14]/(Rt[10]+1),L=(Rt[9]+1)/Rt[5],it=(Rt[9]-1)/Rt[5],K=(Rt[8]-1)/Rt[0],st=(W[8]+1)/W[0],tt=at*K,ct=at*st,lt=At/(-K+st),bt=lt*-K;rt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(bt),X.translateZ(lt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let Zt=at+lt,I=ut+lt,T=tt-bt,j=ct+(At-bt),Q=L*ut/I*Zt,ht=it*ut/I*Zt;X.projectionMatrix.makePerspective(T,j,Q,ht,Zt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function k(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;v.texture!==null&&(X.near=v.depthNear,X.far=v.depthFar),M.near=R.near=w.near=X.near,M.far=R.far=w.far=X.far,(A!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,O=M.far,w.near=A,w.far=O,R.near=A,R.far=O,w.updateProjectionMatrix(),R.updateProjectionMatrix(),X.updateProjectionMatrix());let rt=X.parent,yt=M.cameras;k(M,rt);for(let At=0;At<yt.length;At++)k(yt[At],rt);yt.length===2?H(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),et(X,M,rt)};function et(X,rt,yt){yt===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Lr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null};let nt=null;function J(X,rt){if(h=rt.getViewerPose(l||o),m=rt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let At=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,At=!0);for(let W=0;W<yt.length;W++){let at=yt[W],ut=null;if(f!==null)ut=f.getViewport(at);else{let it=d.getViewSubImage(u,at);ut=it.viewport,W===0&&(t.setRenderTargetTextures(y,it.colorTexture,u.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(y))}let L=N[W];L===void 0&&(L=new nn,L.layers.enable(W),L.viewport=new ze,N[W]=L),L.matrix.fromArray(at.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(at.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(ut.x,ut.y,ut.width,ut.height),W===0&&(M.matrix.copy(L.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),At===!0&&M.cameras.push(L)}let Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let W=d.getDepthInformation(yt[0]);W&&W.isValid&&W.texture&&v.init(t,W,i.renderState)}}for(let yt=0;yt<x.length;yt++){let At=_[yt],Rt=x[yt];At!==null&&Rt!==void 0&&Rt.update(At,rt,l||o)}v.render(t,M),nt&&nt(X,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Pt=new Nd;Pt.setAnimationLoop(J),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}},es=new bn,uy=new de;function dy(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ld(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,_=y.envMapRotation;if(x&&(g.envMap.value=x,es.copy(_),es.x*=-1,es.y*=-1,es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(es)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let E=s._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*E,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fy(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let E=x.program;n.updateUBOMapping(y,E);let b=t.render.frame;r[y.id]!==b&&(u(y),r[y.id]=b)}function h(y){let x=d();y.__bindingPointIndex=x;let _=s.createBuffer(),E=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,w=_.length;b<w;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let N=0,M=R.length;N<M;N++){let A=R[N];if(f(A,b,N,E)===!0){let O=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],P=0;for(let B=0;B<F.length;B++){let D=F[B],G=v(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,O+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,E){let b=y.value,w=x+"_"+_;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let R=E[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return E[w]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function m(y){let x=y.uniforms,_=0,E=16;for(let w=0,R=x.length;w<R;w++){let N=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,A=N.length;M<A;M++){let O=N[M],F=Array.isArray(O.value)?O.value:[O.value];for(let P=0,B=F.length;P<B;P++){let D=F[P],G=v(D),H=_%E;H!==0&&E-H<G.boundary&&(_+=E-H),O.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=G.storage}}}let b=_%E;return b>0&&(_+=E-b),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Fr=class{constructor(t={}){let{canvas:e=mm(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this._useLegacyLights=!1,this.toneMapping=Ii,this.toneMappingExposure=1;let x=this,_=!1,E=0,b=0,w=null,R=-1,N=null,M=new ze,A=new ze,O=null,F=new Ot(0),P=0,B=e.width,D=e.height,G=1,H=null,k=null,et=new ze(0,0,B,D),nt=new ze(0,0,B,D),J=!1,Pt=new Dr,X=!1,rt=!1,yt=null,At=new de,Rt=new ft,W=new U,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ut(){return w===null?G:1}let L=n;function it(C,V){for(let Z=0;Z<C.length;Z++){let $=C[Z],q=e.getContext($,V);if(q!==null)return q}return null}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let V=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&V.shift(),L=it(V,C),L===null)throw it(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let K,st,tt,ct,lt,bt,Zt,I,T,j,Q,ht,ot,qt,Ht,mt,xt,Xt,dt,Le,se,Bt,It,Nt;function oe(){K=new Cx(L),st=new bx(L,K,t),K.init(st),Bt=new ay(L,K,st),tt=new ry(L,K,st),ct=new Lx(L),lt=new Yv,bt=new oy(L,K,tt,lt,st,Bt,ct),Zt=new Sx(x),I=new Rx(x),T=new Bm(L,st),It=new _x(L,K,T,st),j=new Px(L,T,ct,It),Q=new Ux(L,j,T,ct),dt=new Fx(L,st,bt),mt=new Ex(lt),ht=new Xv(x,Zt,I,K,st,It,mt),ot=new dy(x,lt),qt=new $v,Ht=new ey(K,st),Xt=new yx(x,Zt,I,tt,Q,u,c),xt=new sy(x,Q,st),Nt=new fy(L,ct,st,tt),Le=new Mx(L,K,ct,st),se=new Ix(L,K,ct,st),ct.programs=ht.programs,x.capabilities=st,x.extensions=K,x.properties=lt,x.renderLists=qt,x.shadowMap=xt,x.state=tt,x.info=ct}oe();let $t=new pl(x,L);this.xr=$t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(B,D,!1))},this.getSize=function(C){return C.set(B,D)},this.setSize=function(C,V,Z=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,D=V,e.width=Math.floor(C*G),e.height=Math.floor(V*G),Z===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(B*G,D*G).floor()},this.setDrawingBufferSize=function(C,V,Z){B=C,D=V,G=Z,e.width=Math.floor(C*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,V,Z,$){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,V,Z,$),tt.viewport(M.copy(et).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(nt)},this.setScissor=function(C,V,Z,$){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,V,Z,$),tt.scissor(A.copy(nt).multiplyScalar(G).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(C){tt.setScissorTest(J=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(C=!0,V=!0,Z=!0){let $=0;if(C){let q=!1;if(w!==null){let Et=w.texture.format;q=Et===Ad||Et===Td||Et===Sd}if(q){let Et=w.texture.type,Dt=Et===Li||Et===Ci||Et===Bl||Et===os||Et===bd||Et===wd,kt=Xt.getClearColor(),Wt=Xt.getClearAlpha(),ne=kt.r,Yt=kt.g,jt=kt.b;Dt?(f[0]=ne,f[1]=Yt,f[2]=jt,f[3]=Wt,L.clearBufferuiv(L.COLOR,0,f)):(m[0]=ne,m[1]=Yt,m[2]=jt,m[3]=Wt,L.clearBufferiv(L.COLOR,0,m))}else $|=L.COLOR_BUFFER_BIT}V&&($|=L.DEPTH_BUFFER_BIT),Z&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),qt.dispose(),Ht.dispose(),lt.dispose(),Zt.dispose(),I.dispose(),Q.dispose(),It.dispose(),Nt.dispose(),ht.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",yn),$t.removeEventListener("sessionend",pe),yt&&(yt.dispose(),yt=null),Qe.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=ct.autoReset,V=xt.enabled,Z=xt.autoUpdate,$=xt.needsUpdate,q=xt.type;oe(),ct.autoReset=C,xt.enabled=V,xt.autoUpdate=Z,xt.needsUpdate=$,xt.type=q}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Y(C){let V=C.target;V.removeEventListener("dispose",Y),pt(V)}function pt(C){Mt(C),lt.remove(C)}function Mt(C){let V=lt.get(C).programs;V!==void 0&&(V.forEach(function(Z){ht.releaseProgram(Z)}),C.isShaderMaterial&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Z,$,q,Et){V===null&&(V=at);let Dt=q.isMesh&&q.matrixWorld.determinant()<0,kt=Jf(C,V,Z,$,q);tt.setMaterial($,Dt);let Wt=Z.index,ne=1;if($.wireframe===!0){if(Wt=j.getWireframeAttribute(Z),Wt===void 0)return;ne=2}let Yt=Z.drawRange,jt=Z.attributes.position,Ie=Yt.start*ne,dn=(Yt.start+Yt.count)*ne;Et!==null&&(Ie=Math.max(Ie,Et.start*ne),dn=Math.min(dn,(Et.start+Et.count)*ne)),Wt!==null?(Ie=Math.max(Ie,0),dn=Math.min(dn,Wt.count)):jt!=null&&(Ie=Math.max(Ie,0),dn=Math.min(dn,jt.count));let Be=dn-Ie;if(Be<0||Be===1/0)return;It.setup(q,$,kt,Z,Wt);let Jn,Ee=Le;if(Wt!==null&&(Jn=T.get(Wt),Ee=se,Ee.setIndex(Jn)),q.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*ut()),Ee.setMode(L.LINES)):Ee.setMode(L.TRIANGLES);else if(q.isLine){let Kt=$.linewidth;Kt===void 0&&(Kt=1),tt.setLineWidth(Kt*ut()),q.isLineSegments?Ee.setMode(L.LINES):q.isLineLoop?Ee.setMode(L.LINE_LOOP):Ee.setMode(L.LINE_STRIP)}else q.isPoints?Ee.setMode(L.POINTS):q.isSprite&&Ee.setMode(L.TRIANGLES);if(q.isBatchedMesh)Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Ee.renderInstances(Ie,Be,q.count);else if(Z.isInstancedBufferGeometry){let Kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,oc=Math.min(Z.instanceCount,Kt);Ee.renderInstances(Ie,Be,oc)}else Ee.render(Ie,Be)};function re(C,V,Z){C.transparent===!0&&C.side===Ae&&C.forceSinglePass===!1?(C.side=He,C.needsUpdate=!0,ho(C,V,Z),C.side=Ni,C.needsUpdate=!0,ho(C,V,Z),C.side=Ae):ho(C,V,Z)}this.compile=function(C,V,Z=null){Z===null&&(Z=C),g=Ht.get(Z),g.init(),y.push(g),Z.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),C!==Z&&C.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights(x._useLegacyLights);let $=new Set;return C.traverse(function(q){let Et=q.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let kt=Et[Dt];re(kt,Z,q),$.add(kt)}else re(Et,Z,q),$.add(Et)}),y.pop(),g=null,$},this.compileAsync=function(C,V,Z=null){let $=this.compile(C,V,Z);return new Promise(q=>{function Et(){if($.forEach(function(Dt){lt.get(Dt).currentProgram.isReady()&&$.delete(Dt)}),$.size===0){q(C);return}setTimeout(Et,10)}K.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let fe=null;function Ve(C){fe&&fe(C)}function yn(){Qe.stop()}function pe(){Qe.start()}let Qe=new Nd;Qe.setAnimationLoop(Ve),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(C){fe=C,$t.setAnimationLoop(C),C===null?Qe.stop():Qe.start()},$t.addEventListener("sessionstart",yn),$t.addEventListener("sessionend",pe),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(V),V=$t.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,V,w),g=Ht.get(C,y.length),g.init(),y.push(g),At.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Pt.setFromProjectionMatrix(At),rt=this.localClippingEnabled,X=mt.init(this.clippingPlanes,rt),v=qt.get(C,p.length),v.init(),p.push(v),Vn(C,V,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(H,k),this.info.render.frame++,X===!0&&mt.beginShadows();let Z=g.state.shadowsArray;if(xt.render(Z,C,V),X===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),($t.enabled===!1||$t.isPresenting===!1||$t.hasDepthSensing()===!1)&&Xt.render(v,C),g.setupLights(x._useLegacyLights),V.isArrayCamera){let $=V.cameras;for(let q=0,Et=$.length;q<Et;q++){let Dt=$[q];Sh(v,C,Dt,Dt.viewport)}}else Sh(v,C,V);w!==null&&(bt.updateMultisampleRenderTarget(w),bt.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,V),It.resetDefaultState(),R=-1,N=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Vn(C,V,Z,$){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Pt.intersectsSprite(C)){$&&W.setFromMatrixPosition(C.matrixWorld).applyMatrix4(At);let Dt=Q.update(C),kt=C.material;kt.visible&&v.push(C,Dt,kt,Z,W.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Pt.intersectsObject(C))){let Dt=Q.update(C),kt=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),W.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),W.copy(Dt.boundingSphere.center)),W.applyMatrix4(C.matrixWorld).applyMatrix4(At)),Array.isArray(kt)){let Wt=Dt.groups;for(let ne=0,Yt=Wt.length;ne<Yt;ne++){let jt=Wt[ne],Ie=kt[jt.materialIndex];Ie&&Ie.visible&&v.push(C,Dt,Ie,Z,W.z,jt)}}else kt.visible&&v.push(C,Dt,kt,Z,W.z,null)}}let Et=C.children;for(let Dt=0,kt=Et.length;Dt<kt;Dt++)Vn(Et[Dt],V,Z,$)}function Sh(C,V,Z,$){let q=C.opaque,Et=C.transmissive,Dt=C.transparent;g.setupLightsView(Z),X===!0&&mt.setGlobalState(x.clippingPlanes,Z),Et.length>0&&jf(q,Et,V,Z),$&&tt.viewport(M.copy($)),q.length>0&&lo(q,V,Z),Et.length>0&&lo(Et,V,Z),Dt.length>0&&lo(Dt,V,Z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function jf(C,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Et=st.isWebGL2;yt===null&&(yt=new oi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?Ir:Li,minFilter:rs,samples:Et?4:0})),x.getDrawingBufferSize(Rt),Et?yt.setSize(Rt.x,Rt.y):yt.setSize(Zo(Rt.x),Zo(Rt.y));let Dt=x.getRenderTarget();x.setRenderTarget(yt),x.getClearColor(F),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let kt=x.toneMapping;x.toneMapping=Ii,lo(C,Z,$),bt.updateMultisampleRenderTarget(yt),bt.updateRenderTargetMipmap(yt);let Wt=!1;for(let ne=0,Yt=V.length;ne<Yt;ne++){let jt=V[ne],Ie=jt.object,dn=jt.geometry,Be=jt.material,Jn=jt.group;if(Be.side===Ae&&Ie.layers.test($.layers)){let Ee=Be.side;Be.side=He,Be.needsUpdate=!0,Th(Ie,Z,$,dn,Be,Jn),Be.side=Ee,Be.needsUpdate=!0,Wt=!0}}Wt===!0&&(bt.updateMultisampleRenderTarget(yt),bt.updateRenderTargetMipmap(yt)),x.setRenderTarget(Dt),x.setClearColor(F,P),x.toneMapping=kt}function lo(C,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let q=0,Et=C.length;q<Et;q++){let Dt=C[q],kt=Dt.object,Wt=Dt.geometry,ne=$===null?Dt.material:$,Yt=Dt.group;kt.layers.test(Z.layers)&&Th(kt,V,Z,Wt,ne,Yt)}}function Th(C,V,Z,$,q,Et){C.onBeforeRender(x,V,Z,$,q,Et),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(x,V,Z,$,C,Et),q.transparent===!0&&q.side===Ae&&q.forceSinglePass===!1?(q.side=He,q.needsUpdate=!0,x.renderBufferDirect(Z,V,$,q,C,Et),q.side=Ni,q.needsUpdate=!0,x.renderBufferDirect(Z,V,$,q,C,Et),q.side=Ae):x.renderBufferDirect(Z,V,$,q,C,Et),C.onAfterRender(x,V,Z,$,q,Et)}function ho(C,V,Z){V.isScene!==!0&&(V=at);let $=lt.get(C),q=g.state.lights,Et=g.state.shadowsArray,Dt=q.state.version,kt=ht.getParameters(C,q.state,Et,V,Z),Wt=ht.getProgramCacheKey(kt),ne=$.programs;$.environment=C.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(C.isMeshStandardMaterial?I:Zt).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",Y),ne=new Map,$.programs=ne);let Yt=ne.get(Wt);if(Yt!==void 0){if($.currentProgram===Yt&&$.lightsStateVersion===Dt)return Rh(C,kt),Yt}else kt.uniforms=ht.getUniforms(C),C.onBuild(Z,kt,x),C.onBeforeCompile(kt,x),Yt=ht.acquireProgram(kt,Wt),ne.set(Wt,Yt),$.uniforms=kt.uniforms;let jt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=mt.uniform),Rh(C,kt),$.needsLights=Qf(C),$.lightsStateVersion=Dt,$.needsLights&&(jt.ambientLightColor.value=q.state.ambient,jt.lightProbe.value=q.state.probe,jt.directionalLights.value=q.state.directional,jt.directionalLightShadows.value=q.state.directionalShadow,jt.spotLights.value=q.state.spot,jt.spotLightShadows.value=q.state.spotShadow,jt.rectAreaLights.value=q.state.rectArea,jt.ltc_1.value=q.state.rectAreaLTC1,jt.ltc_2.value=q.state.rectAreaLTC2,jt.pointLights.value=q.state.point,jt.pointLightShadows.value=q.state.pointShadow,jt.hemisphereLights.value=q.state.hemi,jt.directionalShadowMap.value=q.state.directionalShadowMap,jt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,jt.spotShadowMap.value=q.state.spotShadowMap,jt.spotLightMatrix.value=q.state.spotLightMatrix,jt.spotLightMap.value=q.state.spotLightMap,jt.pointShadowMap.value=q.state.pointShadowMap,jt.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=Yt,$.uniformsList=null,Yt}function Ah(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=qs.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Rh(C,V){let Z=lt.get(C);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Jf(C,V,Z,$,q){V.isScene!==!0&&(V=at),bt.resetTextureUnits();let Et=V.fog,Dt=$.isMeshStandardMaterial?V.environment:null,kt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Oi,Wt=($.isMeshStandardMaterial?I:Zt).get($.envMap||Dt),ne=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Yt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),jt=!!Z.morphAttributes.position,Ie=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,Be=Ii;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Be=x.toneMapping);let Jn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ee=Jn!==void 0?Jn.length:0,Kt=lt.get($),oc=g.state.lights;if(X===!0&&(rt===!0||C!==N)){let _n=C===N&&$.id===R;mt.setState($,C,_n)}let _e=!1;$.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==oc.state.version||Kt.outputColorSpace!==kt||q.isBatchedMesh&&Kt.batching===!1||!q.isBatchedMesh&&Kt.batching===!0||q.isInstancedMesh&&Kt.instancing===!1||!q.isInstancedMesh&&Kt.instancing===!0||q.isSkinnedMesh&&Kt.skinning===!1||!q.isSkinnedMesh&&Kt.skinning===!0||q.isInstancedMesh&&Kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Kt.instancingMorph===!1&&q.morphTexture!==null||Kt.envMap!==Wt||$.fog===!0&&Kt.fog!==Et||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==mt.numPlanes||Kt.numIntersection!==mt.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==Yt||Kt.morphTargets!==jt||Kt.morphNormals!==Ie||Kt.morphColors!==dn||Kt.toneMapping!==Be||st.isWebGL2===!0&&Kt.morphTargetsCount!==Ee)&&(_e=!0):(_e=!0,Kt.__version=$.version);let Zi=Kt.currentProgram;_e===!0&&(Zi=ho($,V,q));let Ch=!1,mr=!1,ac=!1,Ye=Zi.getUniforms(),$i=Kt.uniforms;if(tt.useProgram(Zi.program)&&(Ch=!0,mr=!0,ac=!0),$.id!==R&&(R=$.id,mr=!0),Ch||N!==C){Ye.setValue(L,"projectionMatrix",C.projectionMatrix),Ye.setValue(L,"viewMatrix",C.matrixWorldInverse);let _n=Ye.map.cameraPosition;_n!==void 0&&_n.setValue(L,W.setFromMatrixPosition(C.matrixWorld)),st.logarithmicDepthBuffer&&Ye.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ye.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,mr=!0,ac=!0)}if(q.isSkinnedMesh){Ye.setOptional(L,q,"bindMatrix"),Ye.setOptional(L,q,"bindMatrixInverse");let _n=q.skeleton;_n&&(st.floatVertexTextures?(_n.boneTexture===null&&_n.computeBoneTexture(),Ye.setValue(L,"boneTexture",_n.boneTexture,bt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ye.setOptional(L,q,"batchingTexture"),Ye.setValue(L,"batchingTexture",q._matricesTexture,bt));let cc=Z.morphAttributes;if((cc.position!==void 0||cc.normal!==void 0||cc.color!==void 0&&st.isWebGL2===!0)&&dt.update(q,Z,Zi),(mr||Kt.receiveShadow!==q.receiveShadow)&&(Kt.receiveShadow=q.receiveShadow,Ye.setValue(L,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&($i.envMap.value=Wt,$i.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),mr&&(Ye.setValue(L,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&Kf($i,ac),Et&&$.fog===!0&&ot.refreshFogUniforms($i,Et),ot.refreshMaterialUniforms($i,$,G,D,yt),qs.upload(L,Ah(Kt),$i,bt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(qs.upload(L,Ah(Kt),$i,bt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ye.setValue(L,"center",q.center),Ye.setValue(L,"modelViewMatrix",q.modelViewMatrix),Ye.setValue(L,"normalMatrix",q.normalMatrix),Ye.setValue(L,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let _n=$.uniformsGroups;for(let lc=0,tp=_n.length;lc<tp;lc++)if(st.isWebGL2){let Ph=_n[lc];Nt.update(Ph,Zi),Nt.bind(Ph,Zi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zi}function Kf(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Qf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,V,Z){lt.get(C.texture).__webglTexture=V,lt.get(C.depthTexture).__webglTexture=Z;let $=lt.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let Z=lt.get(C);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,Z=0){w=C,E=V,b=Z;let $=!0,q=null,Et=!1,Dt=!1;if(C){let Wt=lt.get(C);Wt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1):Wt.__webglFramebuffer===void 0?bt.setupRenderTarget(C):Wt.__hasExternalTextures&&bt.rebindTextures(C,lt.get(C.texture).__webglTexture,lt.get(C.depthTexture).__webglTexture);let ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Dt=!0);let Yt=lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[V])?q=Yt[V][Z]:q=Yt[V],Et=!0):st.isWebGL2&&C.samples>0&&bt.useMultisampledRTT(C)===!1?q=lt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[Z]:q=Yt,M.copy(C.viewport),A.copy(C.scissor),O=C.scissorTest}else M.copy(et).multiplyScalar(G).floor(),A.copy(nt).multiplyScalar(G).floor(),O=J;if(tt.bindFramebuffer(L.FRAMEBUFFER,q)&&st.drawBuffers&&$&&tt.drawBuffers(C,q),tt.viewport(M),tt.scissor(A),tt.setScissorTest(O),Et){let Wt=lt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Wt.__webglTexture,Z)}else if(Dt){let Wt=lt.get(C.texture),ne=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,Z||0,ne)}R=-1},this.readRenderTargetPixels=function(C,V,Z,$,q,Et,Dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){tt.bindFramebuffer(L.FRAMEBUFFER,kt);try{let Wt=C.texture,ne=Wt.format,Yt=Wt.type;if(ne!==Un&&Bt.convert(ne)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Yt===Ir&&(K.has("EXT_color_buffer_half_float")||st.isWebGL2&&K.has("EXT_color_buffer_float"));if(Yt!==Li&&Bt.convert(Yt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===Wn&&(st.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-$&&Z>=0&&Z<=C.height-q&&L.readPixels(V,Z,$,q,Bt.convert(ne),Bt.convert(Yt),Et)}finally{let Wt=w!==null?lt.get(w).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(C,V,Z=0){let $=Math.pow(2,-Z),q=Math.floor(V.image.width*$),Et=Math.floor(V.image.height*$);bt.setTexture2D(V,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,C.x,C.y,q,Et),tt.unbindTexture()},this.copyTextureToTexture=function(C,V,Z,$=0){let q=V.image.width,Et=V.image.height,Dt=Bt.convert(Z.format),kt=Bt.convert(Z.type);bt.setTexture2D(Z,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,C.x,C.y,q,Et,Dt,kt,V.image.data):V.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,C.x,C.y,V.mipmaps[0].width,V.mipmaps[0].height,Dt,V.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,$,C.x,C.y,Dt,kt,V.image),$===0&&Z.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(C,V,Z,$,q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=Math.round(C.max.x-C.min.x),Dt=Math.round(C.max.y-C.min.y),kt=C.max.z-C.min.z+1,Wt=Bt.convert($.format),ne=Bt.convert($.type),Yt;if($.isData3DTexture)bt.setTexture3D($,0),Yt=L.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)bt.setTexture2DArray($,0),Yt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let jt=L.getParameter(L.UNPACK_ROW_LENGTH),Ie=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Be=L.getParameter(L.UNPACK_SKIP_ROWS),Jn=L.getParameter(L.UNPACK_SKIP_IMAGES),Ee=Z.isCompressedTexture?Z.mipmaps[q]:Z.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,C.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,C.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,C.min.z),Z.isDataTexture||Z.isData3DTexture?L.texSubImage3D(Yt,q,V.x,V.y,V.z,Et,Dt,kt,Wt,ne,Ee.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(Yt,q,V.x,V.y,V.z,Et,Dt,kt,Wt,Ee.data):L.texSubImage3D(Yt,q,V.x,V.y,V.z,Et,Dt,kt,Wt,ne,Ee),L.pixelStorei(L.UNPACK_ROW_LENGTH,jt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ie),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jn),q===0&&$.generateMipmaps&&L.generateMipmap(Yt),tt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?bt.setTextureCube(C,0):C.isData3DTexture?bt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?bt.setTexture2DArray(C,0):bt.setTexture2D(C,0),tt.unbindTexture()},this.resetState=function(){E=0,b=0,w=null,tt.reset(),It.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ol?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===ba?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ml=class extends Fr{};ml.prototype.isWebGL1Renderer=!0;var oa=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var gl=class extends on{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ge,h=Ge,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var aa=class extends ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new de,sd=new de,No=[],rd=new ai,py=new de,wr=new vt,Er=new ci,mn=class extends vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,py)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),rd.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Er.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bs),sd.multiplyMatrices(n,Bs),wr.matrixWorld=sd,wr.raycast(t,No);for(let o=0,a=No.length;o<a;o++){let c=No[o];c.instanceId=r,c.object=this,e.push(c)}No.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gl(new Float32Array(i*this.count),i,this.count,Ed,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ui=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},od=new U,ad=new U,cd=new de,Vc=new Nr,Do=new ci,Br=class extends me{constructor(t=new ie,e=new Ui){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)od.fromBufferAttribute(e,i-1),ad.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=od.distanceTo(ad);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;cd.copy(i).invert(),Vc.copy(t.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new U,h=new U,d=new U,u=new U,f=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=p,_=y-1;x<_;x+=f){let E=m.getX(x),b=m.getX(x+1);if(l.fromBufferAttribute(g,E),h.fromBufferAttribute(g,b),Vc.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(u);R<t.near||R>t.far||e.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=p,_=y-1;x<_;x+=f){if(l.fromBufferAttribute(g,x),h.fromBufferAttribute(g,x+1),Vc.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let b=t.ray.origin.distanceTo(u);b<t.near||b>t.far||e.push({distance:b,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},ld=new U,hd=new U,Js=class extends Br{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ld.fromBufferAttribute(e,i),hd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ld.distanceTo(hd);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Or=class extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new de,xl=new Nr,Fo=new ci,Uo=new U,ca=class extends me{constructor(t=new ie,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;ud.copy(i).invert(),xl.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,v=f;m<v;m++){let g=l.getX(m);Uo.fromBufferAttribute(d,g),dd(Uo,g,c,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Uo.fromBufferAttribute(d,m),dd(Uo,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dd(s,t,e,n,i,r,o){let a=xl.distanceSqToPoint(s);if(a<e){let c=new U;xl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var ls=class extends on{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ft:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,i=[],r=[],o=[],a=new U,c=new de;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(qe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends En{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends zr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Bo=new U,Gc=new kl,Wc=new kl,qc=new kl,hs=class extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Bo.subVectors(i[0],i[1]).add(i[0]),l=Bo);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Bo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Gc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,g),Wc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,g),qc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Wc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),qc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Gc.calc(c),Wc.calc(c),qc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function my(s,t){let e=1-s;return e*e*t}function gy(s,t){return 2*(1-s)*s*t}function xy(s,t){return s*s*t}function Rr(s,t,e,n){return my(s,t)+gy(s,e)+xy(s,n)}function vy(s,t){let e=1-s;return e*e*e*t}function yy(s,t){let e=1-s;return 3*e*e*s*t}function _y(s,t){return 3*(1-s)*s*s*t}function My(s,t){return s*s*s*t}function Cr(s,t,e,n,i){return vy(s,t)+yy(s,e)+_y(s,n)+My(s,i)}var la=class extends En{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends En{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y),Cr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends En{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends En{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends En{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends En{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y),Rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(fd(a,c.x,l.x,h.x,d.x),fd(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ft().fromArray(i))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:hs,CubicBezierCurve:la,CubicBezierCurve3:yl,EllipseCurve:zr,LineCurve:ha,LineCurve3:_l,QuadraticBezierCurve:ua,QuadraticBezierCurve3:da,SplineCurve:fa}),Ml=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new pa[i.type]().fromJSON(i))}return this}},ma=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ua(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new la(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new zr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var we=class s extends ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function y(){let _=new U,E=new U,b=0,w=(e-t)/n;for(let R=0;R<=r;R++){let N=[],M=R/r,A=M*(e-t)+t;for(let O=0;O<=i;O++){let F=O/i,P=F*c+a,B=Math.sin(P),D=Math.cos(P);E.x=A*B,E.y=-M*n+g,E.z=A*D,d.push(E.x,E.y,E.z),_.set(B,w,D).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-M),N.push(m++)}v.push(N)}for(let R=0;R<i;R++)for(let N=0;N<r;N++){let M=v[N][R],A=v[N+1][R],O=v[N+1][R+1],F=v[N][R+1];h.push(M,A,F),h.push(A,O,F),b+=6}l.addGroup(p,b,0),p+=b}function x(_){let E=m,b=new ft,w=new U,R=0,N=_===!0?t:e,M=_===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;let A=m;for(let O=0;O<=i;O++){let P=O/i*c+a,B=Math.cos(P),D=Math.sin(P);w.x=N*D,w.y=g*M,w.z=N*B,d.push(w.x,w.y,w.z),u.push(0,M,0),b.x=B*.5+.5,b.y=D*.5*M+.5,f.push(b.x,b.y),m++}for(let O=0;O<i;O++){let F=E+O,P=A+O;_===!0?h.push(P,P+1,F):h.push(P+1,P,F),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},On=class s extends we{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class s extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new U,_=new U,E=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],_),f(e[b+2],E),c(x,_,E,y)}function c(y,x,_,E){let b=E+1,w=[];for(let R=0;R<=b;R++){w[R]=[];let N=y.clone().lerp(_,R/b),M=x.clone().lerp(_,R/b),A=b-R;for(let O=0;O<=A;O++)O===0&&R===b?w[R][O]=N:w[R][O]=N.clone().lerp(M,O/A)}for(let R=0;R<b;R++)for(let N=0;N<2*(b-R)-1;N++){let M=Math.floor(N/2);N%2===0?(u(w[R][M+1]),u(w[R+1][M]),u(w[R][M])):(u(w[R][M+1]),u(w[R+1][M+1]),u(w[R+1][M]))}}function l(y){let x=new U;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new U;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=g(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(_,1-E)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let x=o[y+0],_=o[y+2],E=o[y+4],b=Math.max(x,_,E),w=Math.min(x,_,E);b>.9&&w<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){let y=new U,x=new U,_=new U,E=new U,b=new ft,w=new ft,R=new ft;for(let N=0,M=0;N<r.length;N+=9,M+=6){y.set(r[N+0],r[N+1],r[N+2]),x.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),E.copy(y).add(x).add(_).divideScalar(3);let A=g(E);v(b,M+0,y,A),v(w,M+2,x,A),v(R,M+4,_,A)}}function v(y,x,_,E){E<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var us=class extends ma{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ma().fromJSON(i))}return this}},by={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=zd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,f;if(n&&(r=Ay(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let m=e;m<i;m+=e)d=s[m],u=s[m+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Hr(r,o,e,a,c,f,0),o}};function zd(s,t,e,n,i){let r,o;if(i===Oy(s,t,e,n)>0)for(r=t;r<e;r+=n)o=pd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=pd(r,s[r],s[r+1],o);return o&&Ea(o,o.next)&&(Vr(o),o=o.next),o}function ds(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ea(e,e.next)||Se(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ly(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Ey(s,n,i,r):wy(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Vr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Sy(ds(s),t,e),Hr(s,t,e,n,i,r,2)):o===2&&Ty(s,t,e,n,i,r):Hr(ds(s),t,e,n,i,r,1);break}}}function wy(s){let t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Vs(i,a,r,c,o,l,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ey(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Se(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,v=a>c?a>l?a:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,p=wl(f,m,t,e,n),y=wl(v,g,t,e,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Vs(a,h,c,d,l,u,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Vs(a,h,c,d,l,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Vs(a,h,c,d,l,u,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Vs(a,h,c,d,l,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Sy(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ea(i,r)&&Hd(i,n,n.next,r)&&kr(i,r)&&kr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vr(n),Vr(n.next),n=s=r),n=n.next}while(n!==s);return ds(n)}function Ty(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fy(o,a)){let c=kd(o,a);o=ds(o,o.next),c=ds(c,c.next),Hr(o,t,e,n,i,r,0),Hr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ay(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=zd(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Dy(l));for(i.sort(Ry),r=0;r<i.length;r++)e=Cy(i[r],e);return e}function Ry(s,t){return s.x-t.x}function Cy(s,t){let e=Py(s,t);if(!e)return t;let n=kd(e,s);return ds(n,n.next),ds(e,e.next)}function Py(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Vs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),kr(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&Iy(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function Iy(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Ly(s,t,e,n){let i=s;do i.z===0&&(i.z=wl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ny(i)}function Ny(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function wl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Dy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Fy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Uy(s,t)&&(kr(s,t)&&kr(t,s)&&By(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Ea(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ea(s,t){return s.x===t.x&&s.y===t.y}function Hd(s,t,e,n){let i=zo(Se(s,t,e)),r=zo(Se(s,t,n)),o=zo(Se(e,n,s)),a=zo(Se(e,n,t));return!!(i!==r&&o!==a||i===0&&Oo(s,e,t)||r===0&&Oo(s,n,t)||o===0&&Oo(e,s,n)||a===0&&Oo(e,t,n))}function Oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zo(s){return s>0?1:s<0?-1:0}function Uy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Hd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function kr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function By(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function kd(s,t){let e=new El(s.i,s.x,s.y),n=new El(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(s,t,e,n){let i=new El(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function El(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Oy(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Pr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];md(t),gd(n,t);let o=t.length;e.forEach(md);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,gd(n,e[c]);let a=by.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function md(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function gd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ks=class s extends ie{constructor(t=new us([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(i,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:zy,x,_=!1,E,b,w,R;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,E=p.computeFrenetFrames(h,!1),b=new U,w=new U,R=new U),u||(g=0,f=0,m=0,v=0);let N=a.extractPoints(l),M=N.shape,A=N.holes;if(!Pr.isClockWise(M)){M=M.reverse();for(let L=0,it=A.length;L<it;L++){let K=A[L];Pr.isClockWise(K)&&(A[L]=K.reverse())}}let F=Pr.triangulateShape(M,A),P=M;for(let L=0,it=A.length;L<it;L++){let K=A[L];M=M.concat(K)}function B(L,it,K){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(it,K)}let D=M.length,G=F.length;function H(L,it,K){let st,tt,ct,lt=L.x-it.x,bt=L.y-it.y,Zt=K.x-L.x,I=K.y-L.y,T=lt*lt+bt*bt,j=lt*I-bt*Zt;if(Math.abs(j)>Number.EPSILON){let Q=Math.sqrt(T),ht=Math.sqrt(Zt*Zt+I*I),ot=it.x-bt/Q,qt=it.y+lt/Q,Ht=K.x-I/ht,mt=K.y+Zt/ht,xt=((Ht-ot)*I-(mt-qt)*Zt)/(lt*I-bt*Zt);st=ot+lt*xt-L.x,tt=qt+bt*xt-L.y;let Xt=st*st+tt*tt;if(Xt<=2)return new ft(st,tt);ct=Math.sqrt(Xt/2)}else{let Q=!1;lt>Number.EPSILON?Zt>Number.EPSILON&&(Q=!0):lt<-Number.EPSILON?Zt<-Number.EPSILON&&(Q=!0):Math.sign(bt)===Math.sign(I)&&(Q=!0),Q?(st=-bt,tt=lt,ct=Math.sqrt(T)):(st=lt,tt=bt,ct=Math.sqrt(T/2))}return new ft(st/ct,tt/ct)}let k=[];for(let L=0,it=P.length,K=it-1,st=L+1;L<it;L++,K++,st++)K===it&&(K=0),st===it&&(st=0),k[L]=H(P[L],P[K],P[st]);let et=[],nt,J=k.concat();for(let L=0,it=A.length;L<it;L++){let K=A[L];nt=[];for(let st=0,tt=K.length,ct=tt-1,lt=st+1;st<tt;st++,ct++,lt++)ct===tt&&(ct=0),lt===tt&&(lt=0),nt[st]=H(K[st],K[ct],K[lt]);et.push(nt),J=J.concat(nt)}for(let L=0;L<g;L++){let it=L/g,K=f*Math.cos(it*Math.PI/2),st=m*Math.sin(it*Math.PI/2)+v;for(let tt=0,ct=P.length;tt<ct;tt++){let lt=B(P[tt],k[tt],st);At(lt.x,lt.y,-K)}for(let tt=0,ct=A.length;tt<ct;tt++){let lt=A[tt];nt=et[tt];for(let bt=0,Zt=lt.length;bt<Zt;bt++){let I=B(lt[bt],nt[bt],st);At(I.x,I.y,-K)}}}let Pt=m+v;for(let L=0;L<D;L++){let it=u?B(M[L],J[L],Pt):M[L];_?(w.copy(E.normals[0]).multiplyScalar(it.x),b.copy(E.binormals[0]).multiplyScalar(it.y),R.copy(x[0]).add(w).add(b),At(R.x,R.y,R.z)):At(it.x,it.y,0)}for(let L=1;L<=h;L++)for(let it=0;it<D;it++){let K=u?B(M[it],J[it],Pt):M[it];_?(w.copy(E.normals[L]).multiplyScalar(K.x),b.copy(E.binormals[L]).multiplyScalar(K.y),R.copy(x[L]).add(w).add(b),At(R.x,R.y,R.z)):At(K.x,K.y,d/h*L)}for(let L=g-1;L>=0;L--){let it=L/g,K=f*Math.cos(it*Math.PI/2),st=m*Math.sin(it*Math.PI/2)+v;for(let tt=0,ct=P.length;tt<ct;tt++){let lt=B(P[tt],k[tt],st);At(lt.x,lt.y,d+K)}for(let tt=0,ct=A.length;tt<ct;tt++){let lt=A[tt];nt=et[tt];for(let bt=0,Zt=lt.length;bt<Zt;bt++){let I=B(lt[bt],nt[bt],st);_?At(I.x,I.y+x[h-1].y,x[h-1].x+K):At(I.x,I.y,d+K)}}}X(),rt();function X(){let L=i.length/3;if(u){let it=0,K=D*it;for(let st=0;st<G;st++){let tt=F[st];Rt(tt[2]+K,tt[1]+K,tt[0]+K)}it=h+g*2,K=D*it;for(let st=0;st<G;st++){let tt=F[st];Rt(tt[0]+K,tt[1]+K,tt[2]+K)}}else{for(let it=0;it<G;it++){let K=F[it];Rt(K[2],K[1],K[0])}for(let it=0;it<G;it++){let K=F[it];Rt(K[0]+D*h,K[1]+D*h,K[2]+D*h)}}n.addGroup(L,i.length/3-L,0)}function rt(){let L=i.length/3,it=0;yt(P,it),it+=P.length;for(let K=0,st=A.length;K<st;K++){let tt=A[K];yt(tt,it),it+=tt.length}n.addGroup(L,i.length/3-L,1)}function yt(L,it){let K=L.length;for(;--K>=0;){let st=K,tt=K-1;tt<0&&(tt=L.length-1);for(let ct=0,lt=h+g*2;ct<lt;ct++){let bt=D*ct,Zt=D*(ct+1),I=it+st+bt,T=it+tt+bt,j=it+tt+Zt,Q=it+st+Zt;W(I,T,j,Q)}}}function At(L,it,K){c.push(L),c.push(it),c.push(K)}function Rt(L,it,K){at(L),at(it),at(K);let st=i.length/3,tt=y.generateTopUV(n,i,st-3,st-2,st-1);ut(tt[0]),ut(tt[1]),ut(tt[2])}function W(L,it,K,st){at(L),at(it),at(st),at(it),at(K),at(st);let tt=i.length/3,ct=y.generateSideWallUV(n,i,tt-6,tt-3,tt-2,tt-1);ut(ct[0]),ut(ct[1]),ut(ct[3]),ut(ct[1]),ut(ct[2]),ut(ct[3])}function at(L){i.push(c[L*3+0]),i.push(c[L*3+1]),i.push(c[L*3+2])}function ut(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pa[i.type]().fromJSON(i)),new s(n,t.options)}},zy={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-d),new ft(u,1-m),new ft(v,1-p)]:[new ft(a,1-c),new ft(h,1-d),new ft(f,1-m),new ft(g,1-p)]}};function Hy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bi=class s extends bl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var gn=class s extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new U,u=new U,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],x=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let b=E/e;d.x=-t*Math.cos(i+b*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+b*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(b+_,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=h[p][y+1],_=h[p][y],E=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&f.push(x,_,b),(p!==n-1||c<Math.PI)&&f.push(_,E,b)}this.setIndex(f),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xn=class s extends ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new U,d=new U,u=new U;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let v=m/i*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Qs=class s extends ie{constructor(t=new da(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new ft,h=new U,d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),p()}function g(x){h=t.getPointAt(x/e,h);let _=o.normals[x],E=o.binormals[x];for(let b=0;b<=i;b++){let w=b/i*Math.PI*2,R=Math.sin(w),N=-Math.cos(w);c.x=N*_.x+R*E.x,c.y=N*_.y+R*E.y,c.z=N*_.z+R*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){let E=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),w=(i+1)*x+_,R=(i+1)*(x-1)+_;m.push(E,b,R),m.push(b,w,R)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Sn=class extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var li=class extends Bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tn=class extends Bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ho(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ky(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var tr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends tr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-n;break;case pu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,c=2*n-e;break;case pu:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,x=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+y*o[l+E]+x*o[c+E]+_*o[d+E];return r}},Tl=class extends tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Al=class extends tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&ky(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let v=e[d+m];if(v!==e[u+m]||v!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Go;var fs=class extends zn{};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Vo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends zn{};Rl.prototype.ValueTypeName="color";var Cl=class extends zn{};Cl.prototype.ValueTypeName="number";var Pl=class extends tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gr=class extends zn{InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.DefaultInterpolation=Go;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends zn{};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Vo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends zn{};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Vy=new Ll,Nl=class{constructor(t){this.manager=t!==void 0?t:Vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},xa=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xc=new de,xd=new U,vd=new U,Dl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fl=class extends Dl{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",Gy=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",Wy="[^"+Vl.replace("\\.","")+"]",qy=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Xy=/(WCOD+)?/.source.replace("WCOD",Wy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),$y=new RegExp("^"+qy+Xy+Yy+Zy+"$"),jy=["material","materials","bones","map"],Ul=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(t){let e=$y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Ul;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I1=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var ui=[{at:1100},{at:4790}],Jt={start:11530,radius:15,end:11530+150*Math.PI},ee=12360,di=90,fi=2,Wr="alpine-hairpin-v4",Sa=7200,xs=["起步热身","终点冲刺"].map((s,t)=>({name:s,number:t+1,start:t*Sa,end:Math.min(ee,(t+1)*Sa)})),an={simple:165,simpleBoost:260,advanced:225,boost:320},ae=100,vs=3,Hi=3,pi=[480,4040],Ta=[[1240,1580],[4990,5310]],An=[[2660,3260],[5720,6320]],St=.1,Ct={entrance:1670,outlet:2200,landing:2270,lane:.55,halfWidth:2.1,cruiseStretch:2.52},ki=[{at:Ct.entrance,halfLength:21},{at:Ct.outlet,halfLength:31}],cn=xs.map(({start:s},t)=>{let e=s+(t===0?6380:2650);return{start:e,enter:e+155,leave:e+(t===0?615:915),end:e+(t===0?760:1090)}}),Vt=5.8,Ut=(s,t,e)=>Math.max(t,Math.min(e,s)),Je=[[-300,-2.8],[320,4],[An[0][0]-1250,0],[An[0][1]+100,0],[3795,-1.8],[An[1][0]-1250,0],[Sa,0]];pi.push(7840);ui.push({at:8860},{at:11290});Ta.push([9300,9700]);Je.push([7840,-3],[8540,0]);Je.push([Jt.start,0],[Jt.end,30],[ee+700,30]);function Vd(s){return xs[Ut(Math.floor(s/Sa),0,xs.length-1)]}function Gd(s){for(let t=1;t<Je.length;t++)if(s<=Je[t][0])return[Je[t-1],Je[t]];return[Je[Je.length-2],Je[Je.length-1]]}function Rn(s){if(s>=Jt.start)return Jt.radius*(1-Math.cos(Wl(s)));let[[t,e],[n,i]]=Gd(s),r=Ut((s-t)/(n-t),0,1),o=r*r*r*(10+r*(-15+6*r));return e+(i-e)*o}function Wd(s){let[[t,e],[n,i]]=Gd(s),r=Ut((s-t)/(n-t),0,1);return(i-e)*30*r*r*(1-r)*(1-r)/((n-t)*St)}var Wl=s=>Ut((s-Jt.start)*St/Jt.radius,0,Math.PI),Re=s=>s>=Jt.start?-Wl(s):-Math.atan(Wd(s));function Aa(s,t){return s<Jt.start||s>=Jt.end?1:Jt.radius/(Jt.radius-t*Vt)}function qr(s,t){return s<Jt.start-70||s>=Jt.end-55?1/0:t?194:164}function ce(s,t=0){if(s>=Jt.start){let i=Wl(s);return{x:Jt.radius-(Jt.radius-t)*Math.cos(i),z:-Jt.start*St-(Jt.radius-t)*Math.sin(i)+Math.max(0,s-Jt.end)*St}}let e=Wd(s),n=1/Math.hypot(1,e);return{x:Rn(s)+t*n,z:-s*St+t*e*n}}var nr=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),ir=(s,t,e)=>{let n=nr((e-s)/(t-s));return n*n*(3-2*n)};function qd(s){let t=e=>e[Math.floor(s()*e.length)];return{wing:t(["straight","swept","delta"]),profile:t(["glide","arc"]),trail:t(["cyan","gold","mint"]),duration:Math.round((3.8+s()*2.2)*10)/10,height:Math.round((6+s()*4)*10)/10}}function ql(s,t){return s.profile==="arc"?1.45*(1-t)+(s.height-1.45*.5)*Math.sin(Math.PI*t):t<.28?1.45+(s.height-1.45)*ir(0,.28,t):t<.6?s.height+Math.sin((t-.28)/.32*Math.PI)*.14:s.height*(1-ir(.6,1,t))}function Yn(s,t,e=18){let n={module:s,height:0,deploy:0,retract:0,pitch:0,bank:0,squash:0,impact:0,airTime:0,airborne:!1,phase:"drive",label:"小车行驶"};if(!s||t<0)return n;if(t<s.duration){let i=t/s.duration,r=.001;n.airborne=!0,n.airTime=t,n.height=ql(s,i),n.deploy=ir(.015,.22,i),n.retract=ir(.1,.28,i)*(1-ir(.78,.96,i));let o=(ql(s,nr(i+r))-ql(s,nr(i-r)))/(2*r*s.duration);n.pitch=nr(Math.atan2(o,Math.max(8,e)),-.27,.36),n.bank=Math.sin(i*Math.PI*2)*.09*n.deploy,n.phase=i<.22?"transform":i<.78?"flight":"descent",n.label=i<.22?"展翼 · 收轮":i<.78?"飞机滑翔":"放轮 · 准备着陆"}else{let i=t-s.duration;n.deploy=1-ir(0,.65,i),n.impact=1-nr(i/.85),n.squash=-.16*Math.sin(nr(i/.5)*Math.PI)*Math.exp(-i*3),n.pitch=-.035*Math.sin(i*14)*Math.exp(-i*5),n.airTime=s.duration,n.phase=i<.7?"landing":"drive",n.label=i<.7?"触地 · 收翼":"变回小车"}return n}function Xr(s,t,e,n,i){let r=t-s,o=r>=0?e:n,a=4.6,c=o/a,l=Math.min(i,Math.max(0,Math.abs(r)-c)/o),h=(Math.abs(r)-o*l)*Math.exp(-a*(i-l));return h<.01?t:t-Math.sign(r)*h}function Xd(s,t){var a,c;if(s.mode==="advanced"&&s.brake!==null)return s.boost=0,Math.max(0,s.speed-300*t);let e=s.boost>0,n=s.mode==="simple"?e?an.simpleBoost:an.simple:e?an.boost:s.gas!==null?an.advanced:0;s.waterPose&&(n*=1-.24*s.waterPose.boat);let i=s.mode==="advanced"&&!e&&s.gas===null?48:150,r=s.progress+ae;(a=s.drift)!=null&&a.released||(n=Math.min(n,qr(r,(c=s.drift)==null?void 0:c.active)));let o=s.flightPose.airborne?s.flight.recipe:s.flights.find((l,h)=>!s.rampsUsed[h]&&l.at>=r&&l.at-r<600);if(o&&(n=Math.min(n,Math.max(0,o.speedLimit-1)),s.speed>o.speedLimit&&(i=160)),s.collisionRecovery){let l=s.collisionRecovery,h=1-l.time/l.duration;n=Math.min(n,l.initialSpeed+(an.simple-l.initialSpeed)*h*h)}return Xr(s.speed,n,150,i,t)}var Lt={mine:{start:2670,end:3210,rubble:2940,lane:-.55},rock:3730,wind:{start:4170,end:4540},truck:5510,log:(cn[0].enter+cn[0].leave)/2,ice:{start:7250,end:7560},jet:(Ct.entrance+Ct.outlet)/2};function sn(s){let t=Ut(s,0,1);return t*t*(3-2*t)}function sr(s){let{start:t,end:e,lane:n}=Lt.mine,i=t+70,r=e-95,o=Ut((s-i)/(r-i),0,1),a=2*Math.PI*o*o*o*(10+o*(-15+6*o)),c=2*Math.PI*30*o*o*(1-o)*(1-o)/((r-i)*St),l=-1.35*Math.sin(a),h=-1.35*Math.cos(a)*c,d=1.15*Math.sin(Math.PI*o)**2,u=2.25*Math.sin(a)*c+1.15*Math.PI*Math.sin(2*Math.PI*o)/((r-i)*St);return{lane:n+l/Vt,height:d+2.25*(1-Math.cos(a)),roll:-a,yaw:-Math.atan(h),pitch:Math.atan2(u,Math.hypot(1,h)),stretch:Math.hypot(1,h,u)}}function Yd(s){return sn((s-Lt.mine.start)/48)*sn((Lt.mine.end-s)/52)}function Ra(s,t,e,n){let{start:i,end:r}=Lt.mine,o=sn((s-i)/70)*sn((r-s)/155);return Xr(t,e+(285-e)*o,190,235,n)}function Yr(s){let{start:t,end:e}=Lt.ice;return 1+.55*Math.cos(2*Math.PI*(s-t)/(e-t))}function rr(s,t){let{start:e,end:n}=Lt.ice;return s<=e||s>=n?0:sn((s-e)/28)*sn((n-s)/32)*sn((t*Vt-Yr(s))/.8)}function Zd(s,t){return t?sn((s-Lt.wind.start)/75)*sn((Lt.wind.end-s)/85):0}function Xl(s,t){let e=sn((s-.38)/1.05);return{x:t*(10.8-7.35*e),y:1.02+5.4*(1-e*e)+.55*Math.sin(Math.PI*e),rotation:t*e*5.2,shadow:.28+.72*e}}function Zr(s,t){return t*(11-22*sn((s-.48)/3.45))}function Yl(s,t){return{x:t*(3.5+.34*Math.sin(s*.83)),angle:.48+Math.sin(s*.91)*.65}}function $d(s){return{side:s%2?1:-1,windSide:s%4<2?-1:1,rockTime:0,truckTime:0,hits:new Set,onRail:!1,railBlend:0,railPose:null,windOffset:0,iceVelocity:0,jetUsed:!1}}function jd(s,t,e,n){for(let[i,r,o]of[[Lt.rock,245,"rockTime"],[Lt.truck,330,"truckTime"]]){let a=i-r;if(e<a||t>i+150)continue;let c=t>=a?1:(e-a)/Math.max(.001,e-t);s[o]+=n*Ut(c,0,1)}}function Jd(s,t,e,n,i){let r=t*Vt,o=s.side,a=Xl(s.rockTime,o);if(Math.abs(e-Lt.rock)<22&&a.y<2.25&&Math.abs(r-a.x)<1.83)return{id:"rock",name:"撞上落石",x:a.x,heavy:!0};let c=Zr(s.truckTime,o);if(Math.abs(e-Lt.truck)<21&&Math.abs(r-c)<3.12)return{id:"truck",name:"碰到运木车",x:c,heavy:!0};if(!s.onRail&&Math.abs(e-Lt.mine.rubble)<22&&Math.abs(r+2.2)<1.7)return{id:"rubble",name:"碰到碎石堆",x:-2.2,heavy:!0};if(i>.6&&Math.abs(e-Lt.log)<42){let l=Yl(n,o),h=r-l.x,d=(Lt.log-e)*St,u=Math.cos(l.angle),f=Math.sin(l.angle),m=Ut(h*u-d*f,-1.85,1.85);if(Math.abs(h-m*u)<1.22&&Math.abs(d+m*f)<1.65)return{id:"log",name:"碰到浮木",x:l.x,heavy:!1}}return null}var or=[-.55,0,.55],Qd=3,Ia=Qd+2,Kd=650,Pa=[{id:"watermelon",name:"西瓜",english:"watermelon"},{id:"apple",name:"苹果",english:"apple"},{id:"banana",name:"香蕉",english:"banana"},{id:"grapes",name:"葡萄",english:"grapes"},{id:"orange",name:"橙子",english:"orange"}];function tf(s){let t=(Math.floor(Math.random()*4294967296)^Date.now())>>>0;return t===s?t+1>>>0:t}function Zl(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ca(s,t){let e=s.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function Ky(s,t){return s>=ae+720&&s<=Jt.start-240&&Math.abs(s-Lt.truck)>240&&Math.abs(s-Lt.rock)>160&&Math.abs(s-Lt.log)>160&&Math.abs(s-Ct.entrance)>150&&(s<Ct.outlet-150||s>Lt.mine.end+160)&&(s<Lt.ice.start-100||s>Lt.ice.end+100)&&!t.some(e=>s>=e.at-220&&s<=e.clearUntil)&&!ui.some(e=>s>=e.at-510&&s<=e.at+320)&&!An.some(([e,n])=>Math.abs(s-e)<=190||Math.abs(s-n)<=190)}function ef(s){let t=Zl(s),e=Zl(s^5370234),n=pi.map((d,u)=>{var y,x,_;let f=qd(e),m=(x=(y=An.find(([E])=>E>d))==null?void 0:y[0])!=null?x:ee,v=Math.min(m,(_=pi[u+1])!=null?_:ee,ee),g=d<Ct.entrance?Ct.entrance-d-160:1/0,p=Math.min(220*f.duration,v-d-650,g);return{...f,at:d,index:u,speedLimit:p/f.duration,clearUntil:d+Math.max(720,p+330)}}),i=[],r=Zl(s^469581),o=cn.filter((d,u)=>u===0||r()<.55);for(let d of xs){let u=d.number===1?Qd:2,f=[],m=i.length?i[i.length-1].at:-1/0;for(let _=d.start+160;_<=d.end-160;_+=20)Ky(_,n)&&_-m>=Kd&&!o.some(E=>_>=E.start-85&&_<E.enter+90||_>E.leave-90&&_<=E.end+85)&&f.push(_);let v=0,g=f.map(_=>{for(;v<f.length&&f[v]<_+Kd;)v++;return v}),p=new Array(f.length+1).fill(0);for(let _=f.length-1;_>=0;_--)p[_]=Math.max(p[_+1],1+p[g[_]]);if(p[0]<u)throw new Error("赛段没有足够的安全障碍位置");let y=Ca(u===2?[!1,!0]:[!1,!0,!0],t),x=0;for(let _=u;_>0;_--){let E=[];for(let N=x;N<f.length;N++)p[g[N]]>=_-1&&E.push(N);let b=E[Math.floor(t()*E.length)],w=f[b],R=w>=Ct.entrance-120&&w<=Ct.landing+100?or.filter(N=>N!==Ct.lane):or;i.push({at:w,lane:R[Math.floor(t()*R.length)],big:y.pop()}),x=g[b]}}let a=[],c=[],l=null,h=ui.map(d=>{a.length||(a=Ca(Pa,t),a[a.length-1].id===l&&([a[0],a[a.length-1]]=[a[a.length-1],a[0]])),c.length||(c=Ca([0,1,2],t));let u=a.pop(),f=c.pop(),m=Ca(Pa.filter(v=>v.id!==u.id),t).slice(0,2);return m.splice(f,0,u),l=u.id,{at:d.at,lane:or[f],fruit:u,choices:m}});return{obstacles:i,gates:h,flights:n,waters:o}}function $l(s){let t={},e=new gn(1,12,8),n=(u,f,m,v,g,p,y=p,x=p)=>{let _=new vt(e,s(f));return _.position.set(m,v,g),_.scale.set(p,y,x),u.add(_),_},i=u=>{let f=new Ft;return f.name=`fruit-${u}`,t[u]=f,f},r=(u,f)=>{let m=new vt(new we(.035,.045,.18,6),s("#73553a"));m.position.y=f,u.add(m);let v=n(u,"#398d43",.15,f+.04,0,.22,.045,.1);v.rotation.z=.35},o=i("watermelon");n(o,"#69b745",0,0,0,.56,.49,.56);for(let u=0;u<8;u++){let f=new vt(new gn(1,3,8,u*Math.PI/4,.13),s("#237342"));f.scale.set(.565,.495,.565),o.add(f)}let a=i("apple");n(a,"#ed4b43",0,0,0,.48,.44,.48),r(a,.47);let c=i("orange");n(c,"#ffa52b",0,0,0,.47),r(c,.48);let l=i("grapes");for(let[u,f,m]of[[-.2,.22,0],[.2,.22,0],[0,.27,-.21],[0,.13,.24],[-.15,-.1,0],[.15,-.1,.16],[0,-.36,.07]])n(l,"#9555c7",u,f,m,.205);r(l,.56);let h=i("banana"),d=new hs([new U(-.47,.22,0),new U(-.3,-.1,0),new U(0,-.22,0),new U(.3,-.1,0),new U(.47,.22,0)]);return h.add(new vt(new Qs(d,12,.13,7,!1),s("#ffdb4d"))),n(h,"#79633b",-.47,.22,0,.075),n(h,"#79633b",.47,.22,0,.075),t}function nf(s){let t=new Ft,e=new Ft;t.add(e);let n={},i=b=>n[b]||(n[b]=s?s(b):new Sn({color:b,roughness:.42,metalness:.08}));function r(b,w,R,N,M,A,O,F){let P=new vt(new be(A,O,F),i(w));return P.position.set(R,N,M),P.castShadow=!0,b.add(P),P}let o="#dd413a",a="#fff0cc",c="#243643";function l(b,w,R,N=!1){let M=[],A=[];for(let[D,G,H,k]of R){let et=Math.min(.13,(k-H)*.28);for(let[nt,J]of[[-G*.88,H],[G*.88,H],[G,H+et],[G,k-et],[G*.8,k],[-G*.8,k],[-G,k-et],[-G,H+et]])M.push(nt,J,D)}for(let D=0;D<R.length-1;D++)for(let G=0;G<8;G++){let H=D*8+G,k=D*8+(G+1)%8;A.push(H,k,k+8,H,k+8,H+8)}let O=(R.length-1)*8;for(let D=1;D<7;D++)A.push(0,D+1,D,O,O+D,O+D+1);let F=new ie;F.setAttribute("position",new zt(M,3)),F.setIndex(A);let P=F.toNonIndexed();P.computeVertexNormals(),F.dispose();let B=new vt(P,i(w));if(b.add(B),N){let D=[],G=[];for(let k of[-1,1])R.forEach(([et,,,nt],J)=>{let Pt=D.length/3;D.push(k*.24-.08,nt+.008,et,k*.24+.08,nt+.008,et),J&&G.push(Pt-2,Pt,Pt-1,Pt-1,Pt,Pt+1)});let H=new ie;H.setAttribute("position",new zt(D,3)),H.setIndex(G),H.computeVertexNormals(),b.add(new vt(H,i(a)))}}l(e,o,[[-1.63,.75,.38,.73],[-1.37,.9,.32,.88],[-.61,.98,.32,1.02],[.62,1,.32,1],[1.38,.94,.36,.88],[1.59,.83,.42,.84]],!0);let h=new Ft;e.add(h),l(h,"#31566c",[[-.78,.77,.92,1.02],[-.32,.66,.98,1.49],[.41,.68,.96,1.48],[.91,.79,.9,1.01]]);for(let[b,w,R,N]of[[-.78,-.32,1.02,1.49],[.91,.41,1.01,1.48]]){let M=[],A=[];for(let[F,P]of[[.07,"#355668"],[.48,"#5c8792"],[.5,"#769ba1"],[.93,"#a8c3bf"]]){let B=R+(N-R)*F+.009,D=b+(w-b)*F,G=.58-.079*F;M.push(-G,B,D,G,B,D);let H=new Ot(P);A.push(H.r,H.g,H.b,H.r,H.g,H.b)}let O=new ie;O.setAttribute("position",new zt(M,3)),O.setAttribute("color",new zt(A,3)),O.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6]),h.add(new vt(O,new ge({vertexColors:!0,side:Ae})))}l(h,o,[[-.34,.66,1.46,1.5],[-.2,.71,1.45,1.55],[.41,.68,1.44,1.51]],!0),r(e,c,0,.57,1.58,1.54,.28,.12),r(e,c,0,.47,-1.59,1.55,.18,.12);for(let b of[-1,1]){r(e,"#ff7154",b*.55,.65,1.65,.43,.105,.04),r(e,c,b*.55,.65,-1.636,.39,.17,.053),r(e,"#ffedbe",b*.55,.66,-1.67,.31,.09,.032),r(e,"#323d48",b*.96,.41,.02,.1,.14,1.45),r(h,o,b*.84,1.07,-.42,.22,.13,.26);let w=r(h,c,b*.71,1.22,.15,.075,.48,.075);w.rotation.z=b*.13,r(e,c,b*.62,1.12,1.25,.1,.45,.1)}for(let b of[.49,.56])r(e,"#76868b",0,b,-1.656,.61,.026,.027);let d=r(e,c,0,1.36,1.3,2,.095,.38);for(let b of[-1,1])r(d,o,b*.98,0,0,.065,.21,.43);let u=[];for(let b of[-1,1])for(let w of[-.95,1.02]){let R=new Ft,N=new Ft;R.add(N),t.add(R);for(let[M,A,O]of[[.43,.32,"#222d37"],[.295,.33,"#e6bb78"],[.22,.345,"#344651"]]){let F=new vt(new we(M,M,A,16),i(O));F.rotation.z=Math.PI/2,F.castShadow=!0,N.add(F)}for(let M=0;M<3;M++){let A=r(N,"#ebce97",b*.18,0,0,.035,.43,.046);A.rotation.x=M*Math.PI/3}u.push({pivot:R,spin:N,side:b,z:w})}let f=new vt(new On(.65,1.8,4),i(o));f.rotation.set(-Math.PI/2,0,Math.PI/4),f.castShadow=!0,e.add(f);let m=[];function v(b){let w=b==="delta"?[[0,-.95],[3.3,1.45],[0,1.15]]:b==="swept"?[[0,-.6],[3.4,.6],[3.25,1.15],[0,.7]]:[[0,-.6],[3.2,-.3],[3.3,.45],[0,.6]],R=new us;w.forEach(([M,A],O)=>O?R.lineTo(M,A):R.moveTo(M,A)),R.closePath();let N=new Ks(R,{depth:.12,bevelEnabled:!0,bevelSize:.035,bevelThickness:.025,bevelSegments:1});return N.rotateX(Math.PI/2),N}let g=Object.fromEntries(["straight","swept","delta"].map(b=>[b,v(b)]));for(let b of[-1,1]){let w=new Ft;e.add(w);let R=new vt(g.straight,i(o));R.scale.x=b,R.castShadow=!0,w.add(R);let N=r(w,a,b*2.1,-.025,.12,.2,.15,.75),M=r(w,"#a4fff0",b*3.05,-.025,.22,.12,.17,.25);m.push({pivot:w,wing:R,stripe:N,light:M,side:b})}let p=new Ft;e.add(p),r(p,o,0,.15,0,2.8,.12,.7);let y=r(p,"#f1c65d",0,.64,.12,.13,1.15,.7);y.rotation.x=.3;let x=[];for(let b of[-1,1]){let w=new Ft;e.add(w);let R=new vt(new we(.23,.29,.8,12),i(c));R.rotation.x=Math.PI/2,w.add(R);let N=new vt(new On(.22,1.6,12),new ge({color:"#8ae9ff",transparent:!0,opacity:.86,depthWrite:!1}));N.rotation.x=Math.PI/2,N.position.z=1,w.add(N);let M=new vt(new On(.1,1.1,10),new ge({color:"#ffffff"}));M.rotation.x=Math.PI/2,M.position.z=.8,w.add(M),x.push({pod:w,flame:N,core:M,side:b})}let _={cyan:"#7ae5ff",gold:"#ffd56b",mint:"#9effcd"};function E(b){let w=b.deploy,R=b.retract;t.position.y=.045+b.height+b.squash,t.rotation.set(b.pitch,0,b.bank),h.position.y=-.22*w,d.rotation.x=w*.28,f.visible=w>.01,f.position.set(0,.7,-1.45-w*.62),f.scale.set(.65+w*.35,.1+w*.9,.6+w*.4);for(let N of u)N.pivot.position.set(N.side*(.98-R*.35),.43+R*.22,N.z),N.pivot.rotation.z=-N.side*R*Math.PI/2,N.spin.rotation.x=b.distance*2.1;for(let{pivot:N,wing:M,stripe:A,light:O,side:F}of m){M.geometry=g[b.module.wing],N.visible=w>.005,N.position.set(F*.73,.85,.05),N.scale.x=.05+.95*w,N.rotation.z=F*(1-w)*.85;let P=b.module.wing;A.position.z=P==="straight"?.04:P==="swept"?.56:.98,A.scale.z=P==="straight"?1:P==="swept"?.8:.65,O.position.z=P==="straight"?.1:P==="swept"?.8:1.32,O.scale.z=P==="delta"?.36:1}p.position.set(0,.72,1.55),p.scale.set(.3+.7*w,.05+.95*w,.3+.7*w),p.visible=w>.01;for(let{pod:N,flame:M,core:A,side:O}of x)N.visible=w>.05,N.position.set(O*(.65+w*.9),.58,.5),N.scale.setScalar(.3+.7*w),M.material.color.set(_[b.module.trail]),M.scale.y=.8+Math.sin(b.time*35)*.12,A.scale.y=M.scale.y}return{root:t,body:e,update:E,wings:m,wheels:u}}function sf(s){let t=nf(s),e=new Ft,n=[];t.root.add(e);let i=new Sn({color:"#de4848",roughness:.38,metalness:.12}),r=new Sn({color:"#8f343a",roughness:.5}),o=new Sn({color:"#fff1cf",roughness:.5}),a=new Sn({color:"#294b55",metalness:.3,roughness:.4}),c=new Sn({color:"#a3e0dc",metalness:.35,roughness:.4}),l=[];for(let d of[-1,1]){let u=new Ft;e.add(u);let f=[[0,-3.25],[1.35,-1.3],[1.4,1.8],[0,1.8]],m=[],v=[];for(let[w,R]of f)m.push(d*w,.62,R);for(let[w,R]of f)m.push(d*w*.62,-.15,R*.9);v.push(0,1,2,0,2,3,4,6,5,4,7,6);for(let w=0;w<4;w++){let R=(w+1)%4;v.push(w,R,w+4,R,R+4,w+4)}if(d>0)for(let w=0;w<v.length;w+=3)[v[w+1],v[w+2]]=[v[w+2],v[w+1]];let g=new ie;g.setAttribute("position",new zt(m,3)),g.setIndex(v),g.computeVertexNormals(),g.addGroup(0,6,0),g.addGroup(6,v.length-6,1);let p=new vt(g,[i,r]);p.castShadow=!0,u.add(p);let y=new vt(new be(.16,.035,1.1),o);y.position.set(d*.23,.645,-2),u.add(y);let x=new vt(new be(.09,.11,2.6),o);x.position.set(d*1.3,.7,.28),u.add(x);let _=new Ft;_.position.set(d*.62,-.03,1.93),u.add(_);let E=new vt(new Xn(.25,.055,8,20),a);_.add(E);let b=new Ft;_.add(b);for(let w=0;w<3;w++){let R=new vt(new be(.08,.4,.05),c);R.rotation.z=w*Math.PI*2/3,b.add(R)}n.push(b),l.push({part:u,side:d})}function h(d){t.update(d.kind==="flight"?d:{...d,deploy:0,retract:d.gear});let u=d.boat;if(d.kind==="water")for(let f of t.wheels)f.pivot.position.x=f.side*(.98-.63*d.gear),f.pivot.position.y=.43-.12*d.gear;e.visible=u>0;for(let{part:f,side:m}of l){let v=u*(2-u);f.scale.set(.15+.85*u,.12+.88*u,.34+.66*v),f.rotation.z=m*(1-u)*.55,f.position.set(0,.57*(1-u),0)}for(let f of n)f.rotation.z=d.time*40;t.root.position.y=.045+d.height+d.squash}return{...t,hull:e,props:n,update:h}}function ar(s,t,e,n,i,r){let o=new vt(t,new Sn({color:e}));return o.position.set(n,i,r),s.add(o),o}function ln(s,t,e,n,i,r,o,a){return ar(s,new be(r,o,a),t,e,n,i)}function rf(s,t,e,n,i,r){let o="#374f5a",a="#ffba46";for(let m of[-e+1,-n-1])ln(s,o,t+3.6,2.85,m,.44,5.7,.54),ln(s,a,t+1.8,5.7,m,4.2,.32,.5);ln(s,o,t,5.8,-(e+n)/2,.46,.52,n-e+3);let c=ln(s,r,t,-.18,-e,i*2,.32,6.2),l=ln(s,a,t,5.45,-e,1.12,.55,.95),h=ln(s,o,t,0,-e,.09,1,.09),d=new Ft;s.add(d),ln(d,o,0,0,0,1.75,.28,.64);let u=[-1,1].map(m=>{let v=new Ft;d.add(v),v.position.x=m*.75;let g=ln(v,a,m*.19,-.39,0,.24,.93,.52);g.rotation.z=m*.43,ln(v,a,m*.38,-1.05,0,.24,.64,.52),ln(v,o,m*.32,-1.36,0,.34,.3,.9);let p=ar(v,new we(.19,.19,.62,12),o,0,0,0);return p.rotation.x=Math.PI/2,v});function f({hookY:m,jawOpen:v,transfer:g,hatchOpen:p,form:y=0}){c.position.x=t+p*(2*i+.08),l.position.z=-e-(n-e)*g,d.position.set(t,m,l.position.z);let x=Math.max(1.06*(.05+.95*y),.9*(1-.86*y));u.forEach((E,b)=>{let w=b?1:-1;E.position.x=w*(.75-(1.06-x)*(1-v)),E.rotation.z=w*.53*v});let _=l.position.y-.25;h.position.set(t,(_+m)/2,l.position.z),h.scale.y=_-m}return{update:f,claw:d,trolley:l}}function jl(s,t="#db6146"){let e=new Ft;s.add(e),ar(e,new gn(1,32,18),t,0,.78,0).scale.set(1.06,.84,2.12);for(let r of[-1.1,1.1])ar(e,new Xn(1,.041,6,24),"#f7cc88",0,.78,r).scale.set(.915,.728,1);for(let r of[-1,1])for(let o of[-.72,0,.72]){let a=ar(e,new we(.25,.25,.16,16),"#395563",r*.97,.86,o);a.rotation.z=Math.PI/2;let c=ar(e,new we(.19,.19,.14,16),"#93d8df",r*1.015,.86,o);c.rotation.z=Math.PI/2}ln(e,"#fff0c2",0,1.63,-.1,.48,.48,.85),ln(e,"#355866",0,1.99,-.13,.13,.4,.13),ln(e,"#f1c065",0,2.16,-.25,.16,.16,.38);let i=new Ft;i.position.set(0,.78,2.24),e.add(i);for(let r=0;r<3;r++){let o=ln(i,"#ecc565",0,0,0,.12,.9,.08);o.rotation.z=r*Math.PI/3}return{sub:e,rotor:i}}var Qy=s=>Math.max(0,Math.min(1,s));function hn(s,t,e){let n=Qy((e-s)/(t-s));return n*n*n*(10+n*(-15+6*n))}function Vi(s,t,e){return e*(-hn(s.start,s.enter,t)+hn(s.leave,s.end,t))}function t_(s,t,e=t){let n={boat:0,gear:0,spray:0,wake:0,height:0,pitch:0,bank:0,phase:"drive",label:"小车行驶"};if(t>=s.start&&t<s.enter)n.phase="downhill",n.label="顺坡下行 · 接近水面";else if(t>=s.enter&&t<s.leave){let r=t-s.enter;n.boat=hn(0,1.5,r),n.gear=hn(.12,1.12,r);let o=hn(0,.32,r)*(1-hn(.32,1.2,r));n.pitch-=.065*o,n.spray=hn(0,.26,r)*(1-hn(.26,1.3,r)),n.wake=hn(.04,.95,r),n.phase=r<1.5?"water-transform":"sailing",n.label=r<1.5?"触水收轮 · 展开船底":"机械快艇 · 乘风滑行"}else if(t>=s.leave&&t<s.end){let r=t-s.leave;n.gear=1-hn(0,.65,r),n.boat=1-hn(.7,2.15,r),n.wake=1-hn(0,1.2,r),n.phase="exit",n.label=r<.7?"缓坡出水 · 放下车轮":"车轮接地 · 收壳还原"}let i=hn(s.enter,s.enter+1.2,t)*(1-hn(s.leave,s.leave+.75,t));return n.height+=(.055+.035*Math.sin(e*2.7))*i,n.pitch+=.016*Math.sin(e*2.1)*i,n.bank=.019*Math.sin(e*1.7)*i,n}var Hn=2.8,mi=-Hn+.35;function La(s,t,e){let n=s.end-s.leave,i=s.enter/160,r=s.leave/160,o=t<s.leave?t/160:r+(t-s.leave)/n*2.4,a=t_({start:s.start/160,enter:i,leave:r,end:r+2.4},o,e),c=Vi(s,t,Hn);return a.height+=c,a.pitch+=Math.atan((Vi(s,t+1,Hn)-Vi(s,t-1,Hn))/.2),{...a,surface:c,slot:s}}function $r(s,t,e){let n=wx.createCanvas();n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new ls(n);return i.colorSpace=We,i}function cr(s,t,e){s.fillStyle=t,s.beginPath(),s.moveTo(...e[0]);for(let n=1;n<e.length;n++)s.lineTo(...e[n]);s.closePath(),s.fill()}function Na(s){let t=s;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function of(){let s=$r(2048,1024,(e,n,i)=>{let r=Na(571),o=e.createLinearGradient(0,i*.13,0,i*.58);for(let[h,d]of[[0,"#438aac"],[.42,"#86c2d1"],[.69,"#d8dcbe"],[.86,"#f9d9ae"],[1,"#f4b897"]])o.addColorStop(h,d);e.fillStyle=o,e.fillRect(0,0,n,i);let a=n*.795,c=406,l=e.createRadialGradient(a,c,5,a,c,108);l.addColorStop(0,"#fff4cbe0"),l.addColorStop(1,"#fff0b800"),e.fillStyle=l,e.fillRect(a-108,c-108,216,216),e.fillStyle="#fff0c5",e.beginPath(),e.arc(a,c,21,0,Math.PI*2),e.fill();for(let h=0;h<48;h++){let d=r()*n,u=290+r()*162,f=15+r()*77;cr(e,"rgba(255,244,222,.72)",[[d-f,u],[d-f*.45,u-2],[d-f*.15,u-6],[d+f*.12,u-6],[d+f*.28,u-3],[d+f*.68,u-2],[d+f,u+1],[d-f*.6,u+2]])}for(let h of[{n:23,base:495,relief:68,light:"#b5b0b5",shade:"#9b9caf",snow:"#fae3c9"},{n:15,base:517,relief:77,light:"#83a4ad",shade:"#6c8fa0",snow:"#dfddd1"},{n:28,base:536,relief:36,light:"#719999",shade:"#648c90"}]){let d=n/h.n,u=Array.from({length:h.n},()=>({rise:.34+r()*.66,tip:.22+r()*.5}));for(let f=-1;f<=h.n;f++){let{rise:m,tip:v}=u[(f+h.n)%h.n],g=f*d,p=g+d*v,y=h.base-m*h.relief,x=h.base;cr(e,h.light,[[g-d*.4,x],[p,y],[g+d*1.45,x],[g+d*1.45,i],[g-d*.4,i]]),cr(e,h.shade,[[p,y],[p+d*.12,y+(x-y)*.48],[p+d*.06,y+(x-y)*.56],[g+d*.68,x],[g+d*1.45,x]]),h.snow&&m>.52&&cr(e,h.snow,[[p,y],[p+(g+d*1.45-p)*.25,y+(x-y)*.25],[p+d*.09,y+(x-y)*.19],[p+d*.06,y+(x-y)*.32],[p-d*.01,y+(x-y)*.17],[p-d*.06,y+(x-y)*.26],[p-(p-g+d*.4)*.32,y+(x-y)*.32]])}}});s.wrapS=cs;let t=new vt(new gn(175,48,24),new ge({map:s,side:He,fog:!1,depthWrite:!1}));return t.renderOrder=-100,t}function af(){let s=$r(128,256,(t,e,n)=>{let i=Na(254);t.fillStyle="#616679",t.fillRect(0,0,e,n);for(let r=0;r<2800;r++)t.fillStyle=r%2?"rgba(240,225,202,.09)":"rgba(25,27,41,.12)",t.fillRect(i()*e,i()*n,1+i()*1.5,1+i()*2.5);for(let r of[24,52,81,108]){let o=t.createLinearGradient(r-8,0,r+8,0);o.addColorStop(0,"rgba(21,27,41,0)"),o.addColorStop(.5,"rgba(21,27,41,.115)"),o.addColorStop(1,"rgba(21,27,41,0)"),t.fillStyle=o,t.fillRect(r-8,0,16,n)}});return s.wrapS=s.wrapT=cs,s}function cf(){let s=$r(256,256,(t,e,n)=>{let i=Na(87),r=t.createLinearGradient(0,0,e,0);r.addColorStop(0,"#68c9bd"),r.addColorStop(.22,"#42b8b6"),r.addColorStop(.55,"#389fa9"),r.addColorStop(1,"#68c9bd"),t.fillStyle=r,t.fillRect(0,0,e,n);for(let o=0;o<90;o++){let a=i()*e,c=i()*n,l=2+i()*19;for(let h of[-e,0,e])cr(t,o%4?"#69c9c188":"#ceebd9bb",[[a+h-l,c],[a+h,c-1],[a+h+l*.7,c+.3],[a+h-l*.45,c+1]])}});return s.wrapS=s.wrapT=cs,s}function Da(s=!1){return $r(64,64,t=>{let e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,s?"rgba(212,253,249,.14)":"rgba(255,255,255,.95)"),e.addColorStop(.72,s?"rgba(219,254,253,.36)":"rgba(255,255,255,.68)"),e.addColorStop(.88,s?"rgba(238,255,255,.95)":"rgba(255,255,255,.24)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64)})}function lf(s,t,e,n,i){let r=Na(936),o=$r(128,128,(h,d,u)=>{let f=h.createLinearGradient(0,0,0,u);f.addColorStop(0,"rgba(205,255,224,.22)"),f.addColorStop(.5,"rgba(170,239,220,.09)"),f.addColorStop(1,"rgba(170,239,220,0)"),h.fillStyle=f,cr(h,f,[[48,0],[78,0],[112,u],[12,u]])}),a=new mn(new wn(3.3,8),new ge({map:o,transparent:!0,depthWrite:!1,side:Ae}),9),c=new mn(new On(1,1,4),new Tn({color:"#65bca2",flatShading:!0}),88),l=new me;for(let h=0;h<a.count;h++)l.position.set(t+(h%2?1:-1)*(3+r()*5),-4.9,n+(r()-.5)*i),l.rotation.set(0,.12,.27),l.updateMatrix(),a.setMatrixAt(h,l.matrix);for(let h=0;h<c.count;h+=4){let d=t+(h%8?1:-1)*(3+r()*5),u=n+(r()-.5)*i;for(let f=0;f<4;f++){let m=.7+r()*1.2;l.position.set(d+(f-1.5)*.21,e+m*.45,u+r()*.45),l.rotation.set(.12,r()*3,(1.5-f)*.22),l.scale.set(.16,m,.1),l.updateMatrix(),c.setMatrixAt(h+f,l.matrix)}}s.add(a,c)}function hf(){let s=new Ft,t=[[.32,0],[.47,.48],[1.17,1.42],[1.53,2.27],[1.46,2.94],[1.08,3.53],[.39,3.85],[0,3.91]],e=14,n=[],i=[];for(let l=0;l<e;l++)for(let h=1;h<t.length;h++){let d=l*Math.PI*2/e,u=(l+1)*Math.PI*2/e,[f,m]=t[h-1],[v,g]=t[h],p=new Ot(h===2?"#f7c477":l%2?"#f6e4c4":"#de7059");for(let[y,x,_]of[[f,m,d],[v,g,d],[f,m,u],[f,m,u],[v,g,d],[v,g,u]])n.push(y*Math.cos(_),x,y*Math.sin(_)),i.push(p.r,p.g,p.b)}let r=new ie;r.setAttribute("position",new zt(n,3)),r.setAttribute("color",new zt(i,3)),r.computeVertexNormals(),s.add(new vt(r,new Tn({vertexColors:!0})));let o=new vt(new be(.65,.43,.65),new Tn({color:"#84634e"}));o.position.y=-.75,s.add(o);let a=[];for(let l of[-.26,.26])for(let h of[-.26,.26])a.push(l,-.57,h,l*1.1,.15,h*1.1);let c=new ie;return c.setAttribute("position",new zt(a,3)),s.add(new Js(c,new Ui({color:"#76624d"}))),s}function Ce(s,t,e){let n=Ut((s-t)/(e-t),0,1);return n*n*(3-2*n)}var Jr=-6.6,e_=2.25,Ba=4.65,xn=7.25,Jl=8.8,Kl=9.45,Fa=11.9,jr=13.55,Ua=14.8,Ql=15.35,th=16.05;function n_(s,t,e,n,i=1){let o=1.25+(xn-1.25)*i,a=s<1.25?s:s<o?1.25+(s-1.25)/i:xn+(s-o),c=Ce(a,0,1.5),l=Ut((a-1.25)/(xn-1.25),0,1),h=(e-t)*6*l*(1-l)/((xn-1.25)*i),d=Ce(a,Fa,jr),u=t+(e-t)*l*l*(3-2*l)+(n-e)*d,f=Ce(a,Kl,Fa),m=Ce(a,jr,Ua),v=Jr*c+(1.75-Jr)*f-1.75*m,g=Ce(a,.22,1.65)*(1-Ce(a,Fa,jr)),p=-.3*Math.sin(c*Math.PI),y=Ce(a,Jl,Kl),x=Ce(a,Ua,Ql),_=1-y+x,E=e_+.045,b=Ba+(Jr+E-Ba)*Ce(a,xn,Jl)+(1.75-Jr)*f-1.75*m+(Ba-E)*Ce(a,Ql,th),w=Ce(a,xn-1.1,xn)*(1-Ce(a,jr,Ua)),R=Ce(a,xn-1,xn)*(1-Ce(a,Ql,th)),N;return a<1.65?N="落入方格洞 · 收轮闭壳":a<xn-1?N="潜水航行 · 尾桨推进":a<xn?N="对准吊装口 · 减速靠停":a<Jl?N="已停稳 · 夹爪下降":a<Kl?N="夹爪合拢 · 锁定艇身":a<Fa?N="夹牢 · 吊离水面":a<jr?N="移向路面 · 展开车轮":a<Ua?N="下放小车 · 车轮着地":N="已落稳 · 夹爪松开",{speed:h,progress:u,transfer:d,height:v,form:g,pitch:p,jawOpen:_,hookY:b,hatchOpen:w,wide:R,label:N,phaseAge:a,docked:a>=xn,done:a>=th}}var Gi=.22;function Oa(s,t,e){return{time:0,start:s,lane:t,speed:e,canSteer:!0,phaseAge:0,current:0,jet:null}}function uf(s,t){let{outlet:e,landing:n,lane:i}=Ct,r=1.02,o=.4,a=.5,c=Ut(t/r,0,1),l=e-4,h=14,d=c*c*(3-2*c),u=s.world+(l-s.world)*d+r*(s.speed*c*(1-c)*(1-c)-h*c*c*(1-c)),f=(l-s.world)*6*c*(1-c)/r+s.speed*(1-c)*(1-3*c)+h*c*(3*c-2),m=Ut((t-r)/o,0,1),v=Ut((t-r-o)/a,0,1),g=Ce(m,0,1),p=1-Ce(m,.2,.98),y=s.lane+(-.24-s.lane)*Ce(c,0,.34),x=y+(i-y)*Ce(c,.34,.93),_=Ce(c,.58,.9)*(1-Ce(v,.68,1));u+=h*o*m;let E=2*(n-l-h*o)/a-h;return u+=a*(h*v+.5*(E-h)*v*v),f+=(E-h)*v,{progress:u,lane:x,speed:f,height:Jr*(1-g),pitch:.16*Math.sin(m*Math.PI),form:p,wide:0,docked:!1,transfer:0,jawOpen:1,hookY:Ba,hatchOpen:_,phaseAge:xn,done:v>=1,label:c<1?"喷流近线 · 直达出水口":"借流出水 · 接回赛道"}}function za(s,t,e,n){var u;if(s.jet)return s.jet.time+=n,uf(s.jet,s.jet.time);let i=s.canSteer&&s.phaseAge>=1.65&&Math.abs(t-Gi)<.14;s.current+=((i?1:0)-s.current)*(1-Math.exp(-6*n));let r=1+2.15*s.current;s.time+=n*r;let o=.12,a=2.55,c=s.speed*o*.5,l=Ut(s.time/o,0,1),h=n_(s.time*a,s.start+c,Ct.outlet,Ct.landing,Ct.cruiseStretch);h.progress-=c*(1-l)*(1-l),h.speed=(h.speed*a+s.speed*(1-l))*r;let d=h.phaseAge;if(s.phaseAge=d,s.canSteer=d<5.85,d>=1.65&&s.canSteer){if(h.lane=t+(e-t)*(1-Math.exp(-7*n)),s.returnLane=h.lane,Math.abs(h.progress-Lt.jet)<24&&Math.abs(h.lane-Gi)<.17)return s.jet={time:0,lane:h.lane,world:h.progress,speed:h.speed},s.canSteer=!1,uf(s.jet,0);h.label=i?"顺流加速 · 对准气泡柱":"向中线拖动 · 对准青色流环"}else if(d>=5.85){let f=Ce(d,5.85,7.25);h.lane=((u=s.returnLane)!=null?u:Ct.lane)*(1-f)+Ct.lane*f}else h.lane=s.lane+(Ct.lane-s.lane)*Ce(s.time,0,.8);return h}function df(s){let t=W=>s.material(W);function e(W,at,ut,L,it,K){let st=new vt(at,t(ut));return st.position.set(L,it,K),W.add(st),st}let n=(W,at,ut,L,it,K,st,tt)=>e(W,new be(K,st,tt),at,ut,L,it),i=(W,at,ut,L,it,K,st)=>e(W,new we(K,K,st,12),at,ut,L,it),r=new Bi(1,0),o=[];function a(W){let at=new Ft,ut=ce(W);return at.position.set(ut.x,0,ut.z),at.rotation.y=Re(W),s.chunkAt(W).add(at),o.push({at:W,root:at}),at}function c(W,at,ut,L,it,K){let st=[],tt=[],ct=Math.ceil((at-W)/10);for(let bt=0;bt<=ct;bt++){let Zt=W+(at-W)*bt/ct;for(let T of[ut(Zt),L(Zt)]){let j=ce(Zt,T);st.push(j.x,it,j.z)}let I=bt*2;bt<ct&&tt.push(I,I+1,I+2,I+1,I+3,I+2)}let lt=new ie;lt.setAttribute("position",new zt(st,3)),lt.setIndex(tt),lt.computeVertexNormals(),s.chunkAt(W).add(new vt(lt,t(K)))}let l=a(Lt.rock),h=new Ft;l.add(h),e(h,r,"#927c6b",13,1.3,0).scale.set(5.8,5.3,6.4);let u=e(h,r,"#866c60",0,0,0);u.scale.set(1.09,1.05,1.12);let f=[0,1,2,3].map(W=>e(h,r,"#b49172",0,0,W*.43-.6));f.forEach((W,at)=>W.scale.setScalar(.14+at*.035));let m=i(h,"#4c4550",3.45,.046,0,1.25,.02),v=a(Lt.truck),g=new Ft;v.add(g),n(v,"#b79d75",0,-.65,0,28,1.24,3.1),n(g,"#4a5354",0,.47,0,4.45,.36,1.42),n(g,"#d89b47",1.47,1.05,0,1.15,1.12,1.44),n(g,"#447683",1.48,1.29,0,1.19,.38,1.46);for(let W of[-.77,.77])for(let at of[-1.48,1.48])i(g,"#303944",at,.37,W,.37,.22).rotation.x=Math.PI/2;for(let[W,at]of[[.86,-.33],[.86,.33],[1.38,0]]){let ut=i(g,"#96694a",-.63,W,at,.34,2.95);ut.rotation.z=Math.PI/2,i(g,"#dfb078",-2.11,W,at,.28,.021).rotation.z=Math.PI/2}n(g,"#78583d",-1.95,1.6,0,.06,1.08,.06);let p=new ie;p.setAttribute("position",new zt([0,0,0,-.96,-.27,.06,0,-.52,0],3));let y=new vt(p,new ge({color:"#fa3d39",side:Ae}));y.position.set(-1.95,2.13,0),g.add(y);let x=[];for(let W of[-1,1])n(v,"#37454b",W*6.9,.83,2,.13,1.8,.13),x.push(e(v,new gn(.27,10,6),"#ffd66e",W*6.9,1.8,2));let _=a(Lt.log),E=new Ft;_.add(E),i(E,"#895e40",0,0,0,.32,3.7).rotation.z=Math.PI/2;for(let W of[-1,1])i(E,"#e1b785",W*1.858,0,0,.28,.025).rotation.z=Math.PI/2;i(E,"#8c644b",.67,.25,0,.09,.66).rotation.z=-.57;let b=[-1,1].map(W=>{let at=e(_,new Xn(.61,.025,4,22),"#a6e0d7",0,0,0);return at.rotation.x=-Math.PI/2,{ring:at,side:W}}),w=a(Lt.wind.start),R=new Ft;n(w,"#dcc8a2",-6.8,3.2,0,.13,6.4,.13),w.add(R),R.position.set(-6.8,6.33,0);for(let W=0;W<5;W++){let at=e(R,new we(.54-.072*(W+1),.54-.072*W,.52,10),W%2?"#fff1c9":"#ec7656",(W+.5)*.51,0,0);at.rotation.z=-Math.PI/2}let N=Array.from({length:12},(W,at)=>{let ut=e(w,r,at%2?"#e5ae51":"#b59e53",0,0,0);return ut.scale.set(.15,.035,.085),ut}),M=Lt.ice;c(M.start,M.end,Yr,()=>5.78,.055,"#aad4dd");let A=W=>.3*Math.sin(Math.PI*(W-M.start)/(M.end-M.start));c(M.start,M.end,W=>Yr(W)-A(W),W=>Yr(W)+A(W),.072,"#f0f2e7");for(let W of[2.55,4.1])c(M.start,M.end,at=>W+.3*Math.sin(at*.018),at=>W+.14+.3*Math.sin(at*.018),.065,"#eaf3e7");for(let W=M.start;W<=M.end;W+=27){let at=ce(W,6.8);s.instance("crown","#f1f0dc",at.x,.02,at.z,1.05,.45,1.7,W)}let O=Lt.mine;for(let W of[O.start+46,O.end-45]){let at=a(W),ut=O.lane*Vt;n(at,"#745742",-6.35,1.55,0,.22,3.1,.3);let L=ut+1.1+6.35;n(at,"#936d4d",-6.35+L/2,3.04,0,L,.25,.4),n(at,"#ffe2a0",ut,2.86,0,.35,.13,.27)}let F=new me;function P(W,at,ut){let L=sr(W),it=ce(W,L.lane*Vt);return F.rotation.set(L.pitch,Re(W)+L.yaw,L.roll,"YXZ"),F.position.set(it.x,L.height+.14,it.z),new U(at,ut,0).applyQuaternion(F.quaternion).add(F.position)}let B=s.chunkAt(O.start),D=O.start-14,G=O.end+12;for(let W of[-1,1]){let at=[];for(let L=0;L<=144;L++)at.push(P(D+(G-D)*L/144,W*.95,-.065));let ut=new Qs(new hs(at),144,.075,8,!1);B.add(new vt(ut,t("#c9c6b4")))}let H=Math.ceil((G-D)/12),k=new mn(new be(2.52,.12,.25),t("#986b4b"),H),et=new de;for(let W=0;W<H;W++){let at=P(D+W*12,0,-.15);et.makeRotationFromQuaternion(F.quaternion).setPosition(at),k.setMatrixAt(W,et)}B.add(k);let nt=a(O.rubble);for(let W=0;W<8;W++)e(nt,r,W%2?"#8d7663":"#ae9277",-2.2+Math.sin(W*4)*.57,.23,-1.55+W*.45).scale.set(.63,.56+W%3*.21,.71);let J=new Ft;s.car.add(J);for(let W of[-1,1]){let at=n(J,"#ad7954",W*.84,.89,0,.12,.68,2.28);at.rotation.z=-W*.12,n(J,"#d9ba88",W*.89,1.23,0,.13,.09,2.38);for(let ut of[-.82,.82])n(J,"#505859",W*.91,.91,ut,.08,.71,.12)}n(J,"#966849",0,.87,1.11,1.72,.68,.14);let Pt=[];for(let W of[-1,1])for(let at of[-.95,1.02]){let ut=i(J,"#899597",W*.96,.39,at,.32,.2);ut.rotation.z=Math.PI/2,Pt.push(ut),i(J,"#49595b",W*.89,.39,at,.37,.085).rotation.z=Math.PI/2}let X=a(Lt.jet),rt=e(X,new Xn(.71,.13,6,18),"#539898",Gi*Vt,-8.65,0);rt.rotation.x=-Math.PI/2;let yt=new Xn(1.18,.055,5,24);for(let W of[130,65,0])e(X,yt,"#77eff1",Gi*Vt,-5.85,W*St);let At=new mn(new Bi(1,1),new ge({color:"#a8f2ed",wireframe:!0}),36);X.add(At);let Rt=new me;return function(at,ut){let L=at.events,it=at.elapsed;for(let{at:ct,root:lt}of o)lt.visible=ut>ct-800&&ut<ct+180;let K=Xl(L.rockTime,1);h.scale.x=L.side,u.position.set(K.x,K.y,0),u.rotation.z=K.rotation,m.scale.setScalar(K.shadow),f.forEach((ct,lt)=>{let bt=Ut((L.rockTime-lt*.07)/.8,0,1);ct.position.x=10.4-5*bt,ct.position.y=.16+4.6*(1-bt*bt)}),g.position.x=Zr(L.truckTime,L.side),g.rotation.y=L.side>0?Math.PI:0,y.rotation.x=Math.sin(it*14)*.16,x.forEach(ct=>ct.material=t(L.truckTime>0&&L.truckTime<4.2&&Math.sin(it*12)>0?"#ffb523":"#8c753f"));let st=Yl(it,L.side);E.position.set(st.x,mi+.11+.035*Math.sin(it*2),0),E.rotation.y=st.angle;for(let{ring:ct,side:lt}of b)ct.position.set(st.x+lt*1.75*Math.cos(st.angle),mi+.035,-lt*1.75*Math.sin(st.angle)),ct.scale.setScalar(.86+.13*Math.sin(it*2+lt));R.scale.x=L.windSide,R.rotation.z=.08*Math.sin(it*4);for(let ct=0;ct<N.length;ct++){let lt=(it*.52+ct*.217)%1;N[ct].position.set(L.windSide*(lt*13-6.5),3+ct%5+.25*Math.sin(lt*9),-ct*2.3),N[ct].rotation.z=lt*7}let tt=L.railBlend;if(J.visible=tt>.001,J.visible){J.scale.set(.75+.25*tt,tt,.85+.15*tt),J.position.y=.21*(1-tt);for(let ct of Pt)ct.rotation.y=at.wheelDistance/.32}if(X.visible=!!(at.subPose&&ut<Lt.jet+120),X.visible){for(let ct=0;ct<At.count;ct++){let lt=(it*.54+ct*.173)%1;Rt.position.set(Gi*Vt+Math.sin(ct*5+lt*4)*(.24+.5*lt)-1.2*lt*lt,-8.65+5.4*lt,Math.cos(ct*3+lt*4)*(.35+lt*.45)),Rt.scale.setScalar(.045+.085*lt),Rt.updateMatrix(),At.setMatrixAt(ct,Rt.matrix)}At.instanceMatrix.needsUpdate=!0,At.frustumCulled=!1}}}var Ke={near:28,far:155,width:.24,seconds:.85,boost:1.65},eh=["#3489df","#e9a332"];function mf(s){let t=s==="simple"?an.simple:an.advanced;return eh.map((e,n)=>{let i=t*(n===0?.94:1),r=n===0?-.49:.49;return{world:ae+(n===0?76:145),speed:s==="simple"?i:0,pace:i,home:r,rampPace:n===0?.8:1,lane:r,nextRamp:0,flightTime:0,flight:null,height:0,pitch:0,wing:0,wet:!1,boost:0,nitroCharges:0,attack:n===1,shaftLine:null,mineLine:null,iceLine:null,dive:null,subPose:null,rail:null,iceVelocity:0}})}function i_(s,t,e){let n=s.world,i=e?e.lane:s.home,r=t.progress+ae>n-120,o=Ct.entrance-n;if(o<190&&o>-40){if(s.shaftLine===null){let h=t.obstacles.some(d=>d.at>Ct.entrance&&d.at<Ct.outlet);s.shaftLine=s.attack&&(r||h)}i=s.shaftLine?Ct.lane:Math.min(i,0)}let a=Lt.mine;n>a.start-235&&n<=a.end&&(s.mineLine===null&&(s.mineLine=s.attack&&(r||s.speed<196)),i=s.mineLine?a.lane:Math.max(0,i)),n>Lt.ice.start-200&&n<=Lt.ice.end&&(s.iceLine===null&&(s.iceLine=s.attack&&(r||s.lane>-.25)),i=s.iceLine?.66:Math.min(i,0)),(Math.abs(n-Lt.rock)<120||Math.abs(n-Lt.log)<125)&&(i=-.68*t.events.side);let c=Lt.truck-n;if(c<145&&c>-30&&t.events.truckTime>0){let h=t.events.truckTime+Math.max(0,c)/Math.max(s.speed,1);i=Zr(h,t.events.side)>0?-.8:.8}let l=t.obstacles.find(h=>h.at>n-35&&h.at<n+175);return l&&Math.abs(i-l.lane)<.4&&(i=l.lane>=0?-.58:.58),i}function ff(s,t){let e=za(s.dive,s.lane,Gi,t);s.world=e.progress,s.speed=e.speed,s.lane=e.lane,s.height=e.height,s.pitch=e.pitch,s.subPose=e,e.done&&(s.dive=s.subPose=null)}function pf(s,t,e){let n=Lt.mine;if(s.rail)s.speed=Ra(t,s.speed,s.railPace,e),s.world+=e*s.speed/s.rail.stretch;else if(t<n.start&&s.world>=n.start&&Math.abs(s.lane-n.lane)<.2)s.railPace=Ut(s.speed,115,205),s.entryLane=s.lane;else return;let i=sr(s.world);s.lane=s.entryLane+(i.lane-s.entryLane)*sn((s.world-n.start)/32),s.height=i.height,s.pitch=i.pitch,s.rail=s.world<n.end?i:null}function gf(s,t,e){if(s.world>=ee||e<=0)return;let n=s.world;if(s.boost=Math.max(0,s.boost-e),s.dive){ff(s,e);return}if(s.rail){pf(s,n,e);return}let i=t.gates.find(m=>m.at>=n&&m.at<=n+145),r=i_(s,t,i),o=rr(n,s.lane),a=(r-s.lane)*(1-Math.exp(-4*e));s.iceVelocity+=(Ut((r-s.lane)*5,-1.4,1.4)-s.iceVelocity)*(1-Math.exp(-3.5*e)),s.lane=Ut(s.lane+a*(1-o)+s.iceVelocity*e*o,-.82,.82);let c=t.flights[s.nextRamp],l=s.flight||(c&&n>c.at-600?c:null),h=!l&&!s.wet&&Math.abs(n-Ct.entrance)>240&&Math.abs(n-Lt.mine.start)>240&&qr(n,!1)>=an.advanced;s.nitroCharges&&s.boost===0&&h&&(s.nitroCharges--,s.boost=vs/Hi);let d=s.boost>0?t.mode==="simple"?an.simpleBoost:an.boost:s.pace;s.wet&&(d*=.78),l&&(d=Math.min(d,(l.speedLimit-1)*s.rampPace)),d=Math.min(d,qr(n,!1)),s.speed=Xr(s.speed,d,145,160,e),s.world=Math.min(ee,n+s.speed*e*(1+.12*o)*Aa(n,s.lane)),i&&n<i.at&&s.world>=i.at&&Math.abs(i.lane-s.lane)<.3&&(t.mode==="simple"?s.boost=vs:s.nitroCharges=Hi);let u=Ct.entrance-7;if(n<u&&s.world>=u&&!s.flight&&Math.abs(s.lane-Ct.lane)<.2){s.dive=Oa(u,s.lane,s.speed),s.boost=0,ff(s,(s.world-u)/s.speed);return}if(s.height=s.pitch=s.wing=0,c&&s.world>=c.at?(s.flight=c,s.nextRamp++,s.flightTime=(s.world-c.at)/s.speed):s.flight?s.flightTime+=e:c&&s.world>c.at-100&&(s.height=1.45*(1-(c.at-s.world)/100),s.pitch=Math.atan(1.45/10)),s.flight){let m=Yn(s.flight,s.flightTime,s.speed*.1);s.height=m.height,s.pitch=m.pitch,s.wing=m.deploy,m.airborne||(s.flight=null)}let f=t.waters.find(m=>s.world>=m.start&&s.world<m.end);if(s.wet=!!f,f){let m=La(f,s.world,t.elapsed);s.height=m.height,s.pitch=m.pitch}pf(s,n,e)}function xf(s,t,e){let n=s.draft,i=!s.flightPose.airborne&&!s.waterPose&&!s.dive&&!s.events.onRail&&!s.collisionRecovery&&s.brake===null&&s.speed>=95&&s.boost<=0,r=null;if(i)for(let o of s.rivals){let a=o.world-t;if(o.flight||o.wet||o.dive||o.rail||o.world>=ee||a<Ke.near||a>Ke.far)continue;let c=s.lane-o.lane;if(Math.abs(c)<=Ke.width)(!r||o.world<r.world)&&(r=o);else if(o===n.target&&n.charge>=Ke.seconds&&s.motion.lateralSpeed*c>0){s.boost=Ke.boost,s.boostSource="draft",s.draftBoosts++,s.music.playCue(),r=null;break}}n.target!==r&&(n.charge=0),n.target=r,r&&(n.charge=Math.min(Ke.seconds,n.charge+e))}function nh(s){let t=new Ft,e=new Tn({color:"#ffffff"}),n=[[0,.42,0,1.68,.36,2.64,s],[0,.58,-.86,1.26,.25,1.14,s],[0,.72,-.85,.24,.04,1.16,"#fff6d6"],[0,.71,.13,.95,.54,.92,"#25394b"],[0,.88,1.24,2.04,.13,.43,s]];for(let g of[-1,1])n.push([g*.65,.66,1.23,.11,.4,.17,"#293c4b"],[g*.57,.49,1.34,.32,.14,.06,"#ff7049"]);let i=new me,r=new mn(new be,e,n.length);n.forEach(([g,p,y,x,_,E,b],w)=>{i.position.set(g,p,y),i.scale.set(x,_,E),i.updateMatrix(),r.setMatrixAt(w,i.matrix),r.setColorAt(w,new Ot(b))});let o=new we(.37,.37,.34,12).rotateZ(Math.PI/2),a=new mn(o,new Tn({color:"#29333d"}),4);i.scale.setScalar(1);for(let g=0;g<4;g++)i.position.set(g%2?.86:-.86,.38,g<2?-.83:.89),i.updateMatrix(),a.setMatrixAt(g,i.matrix);let c=new vt(new gn(.43,12,8),new li({color:"#fff0c9"}));c.position.set(0,1.04,.12);let l=new vt(new be(4.8,.11,.66),new Tn({color:s}));l.position.y=.76,t.add(r,a,c,l);let h=[];for(let g=Ke.near*St;g<Ke.far*St;g+=2.8){let p=Ke.width*Vt;for(let y of[-1,1])h.push(y*p,.09,g+.8,y*.35,.09,g,y*p,.09,g+.4)}let d=new ie,u=new zt(h,3).setUsage(ms);d.setAttribute("position",u);let f=new vt(d,new ge({color:"#71d9ff",transparent:!0,opacity:.8,side:Ae,depthWrite:!1}));t.add(f);let m=!1;function v(g,p,y){let x=g>=Jt.start&&g<=Jt.end+Ke.far+10;if(!x)m&&(u.copyArray(h),u.needsUpdate=!0);else{let _=Re(g),E=Math.cos(_),b=Math.sin(_);for(let w=0;w<u.count;w++){let R=g-h[3*w+2]/St,N=ce(R,p*Vt+h[3*w]),M=N.x-y.x,A=N.z-y.z;u.setXYZ(w,E*M-b*A,.09,b*M+E*A)}u.needsUpdate=!0}m=x}return f.frustumCulled=!1,{root:t,wing:l,wake:f,alignWake:v}}var Wi=2e3;function Pe(s,t,e,n,i,r,o,a){let c=new vt(new be(r,o,a),t);return c.position.set(e,n,i),s.add(c),c}function lr(s,t,e,n,i){let r=[],o=[],a=[],c=Math.ceil((t-s)/10);for(let h=0;h<=c;h++){let d=hi.lerp(s,t,h/c),u=ce(d,e),f=ce(d,n),m=typeof i=="function"?i(d,e):i,v=typeof i=="function"?i(d,n):i;if(r.push(u.x,m,u.z,f.x,v,f.z),o.push((e+6)/12,d*St/8,(n+6)/12,d*St/8),h<c){let g=h*2;a.push(g,g+1,g+2,g+1,g+3,g+2)}}let l=new ie;return l.setAttribute("position",new zt(r,3)),l.setAttribute("uv",new zt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function vf(s,t,e,n){let i=new us;return i.moveTo(-s-n,0),i.lineTo(-s-n,t),i.absarc(0,t,s+n,Math.PI,0,!0),i.lineTo(s+n,0),i.lineTo(s,0),i.lineTo(s,t),i.absarc(0,t,s,0,Math.PI,!1),i.lineTo(-s,0),i.closePath(),new Ks(i,{depth:e,bevelEnabled:!1,curveSegments:24})}function s_(s){let t=[],e=[];for(let i=0;i<=24;i++){let r=i/24*Math.PI,o=6.8*Math.cos(r),a=3.2+6.8*Math.sin(r);if(t.push(o,a,0,o,a,-s),i<24){let c=i*2;e.push(c,c+1,c+2,c+1,c+3,c+2)}}let n=new ie;return n.setAttribute("position",new zt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function r_(){let s={antialias:!0,alpha:!1},t=typeof WebGL2RenderingContext!="undefined"&&In.getContext("webgl2",s)||In.getContext("webgl",s);if(!t)throw new Error("此设备无法创建 WebGL，请在支持 WebGL 的微信版本中运行。");return new Fr({canvas:In,context:t,antialias:!0})}var Kr=class{constructor({renderer:t}={}){this.renderer=t||r_(),this.renderer.setPixelRatio(Nh),this.renderer.setSize(Te.width,Te.height,!1),this.renderer.outputColorSpace=We,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.scene=new Ur,this.scene.background=new Ot("#8ddbf3"),this.scene.fog=new oa("#8ddbf3",85,210),this.camera=new nn(58,Te.width/Te.height,.12,230),this.cameraTarget=new U,this.sun=new va("#ffe4bd",2),this.sun.position.set(-29,27,-14),this.scene.add(this.sun,new xa("#dfedfa","#8c8893",1.75)),this.sky=of(),this.scene.add(this.sky),this.roadSurface=new Tn({map:af()}),this.ripples=cf(),this.lakeSurface=new li({map:this.ripples,shininess:48,specular:"#90c1c4"}),this.materials={},this.batches=new Map,this.trackChunks=new Map,this.makeTrack(),this.makeScenery(),this.makeTunnels(),this.makeGates(),this.makeObstacles(),this.makeCar(),this.rivalKarts=eh.map((e,n)=>{let i=nh(e);return n===1&&(i.body=new Ft,i.body.add(...i.root.children.slice()),i.root.add(i.body),i.submarine=jl(i.root,e),i.submarine.sub.visible=!1),this.scene.add(i.root),i}),this.updateCourseEventArt=df(this),this.makeFlightFX(),this.makeWaterFX(),this.flushBatches(),this.makeOverlay()}material(t,e=!1){let n=t+e;return this.materials[n]||(this.materials[n]=e?new ge({color:t}):new li({color:t,shininess:36,specular:"#33404b"})),this.materials[n]}instance(t,e,n,i,r,o,a,c,l=0,h=-r/St){let d=Math.floor(h/Wi),u=t+e+d;this.batches.has(u)||this.batches.set(u,{kind:t,color:e,chunk:d,transforms:[]}),this.batches.get(u).transforms.push([n,i,r,o,a,c,l])}flushBatches(){let t=new me,e={tree:new On(1,2,7).toNonIndexed(),crown:new Bi(1,0),box:new be(1,1,1),shade:new we(1,1,.025,12),roof:new we(1,1,1,3).rotateY(Math.PI).rotateX(Math.PI/2)};e.tree.computeVertexNormals(),e.roof.computeVertexNormals();for(let{kind:n,color:i,chunk:r,transforms:o}of this.batches.values()){let a=e[n],c=new mn(a,this.material(i),o.length);o.forEach(([l,h,d,u,f,m,v],g)=>{t.position.set(l,h,d),t.scale.set(u,f,m),t.rotation.y=v,t.updateMatrix(),c.setMatrixAt(g,t.matrix)}),c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),this.chunkAt(r*Wi).add(c)}this.batches.clear()}chunkAt(t){let e=Math.floor(t/Wi);if(!this.trackChunks.has(e)){let n=new Ft;n.userData.start=e*Wi,this.trackChunks.set(e,n),this.scene.add(n)}return this.trackChunks.get(e)}makeTrack(){let t=Pe(this.scene,this.material("#98b681"),0,-10,-ee*St/2,900,1,(ee+3e3)*St);t.name="terrain",this.waterGroups=new Map;let e=this.material("#9bb982"),n=Ct.lane*Vt,i=Ct.halfWidth,r=Ct.entrance-160,o=Ct.landing+70,a=o,c=(p,y,x,_)=>Pe(this.scene,e,x,-1.5,-(p+y)*St/2,_,1,(y-p)*St);c(-1500,r,0,900);for(let p of[-1,1])c(r,o,p*228,444);this.recoveryBay=new Ft,this.scene.add(this.recoveryBay),this.hoist=rf(this.recoveryBay,n,Ct.outlet*St,Ct.landing*St,i,"#424f62");let l=this.material("#507f82"),h=-(r+o)*St/2,d=(o-r)*St;Pe(this.recoveryBay,l,0,-9.4,h,54,.75,d+30),lf(this.recoveryBay,n,-9,h,d);let u=new vt(new wn(50,d+30),new ge({color:"#4c9b9f",side:He}));u.rotation.x=-Math.PI/2,u.position.set(0,-1.15,h),this.recoveryBay.add(u);let f=new Bi(1,0);for(let p=0;p<36;p++){let y=new vt(f,this.material(p%3?"#4e8584":"#60a89e"));y.position.set(n+(p%2?1:-1)*(3+p%5),-8.95,-r*St-p*d/36),y.scale.set(1,.5+p%3*.35,1.2),this.recoveryBay.add(y)}for(let{at:p,halfLength:y}of ki){let x=y*St;for(let _ of[-1,1])for(let E=0;E<8;E++){let b=(E+.5)/4-1,w=this.material(E%2?"#ffcd64":"#393c3d");Pe(this.recoveryBay,w,n+b*i,.018,-p*St+_*(x+.1),i/4,.036,.2),Pe(this.recoveryBay,w,n+_*(i+.1),.018,-p*St+b*x,.2,.036,x/4)}}let m=new vt(new wn(i*2,i*2),new li({color:"#3d9da9",transparent:!0,opacity:.42,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.set(n,-1.15,-Ct.entrance*St),this.recoveryBay.add(m);for(let p of cn){c(a,p.start,0,900);for(let b of[-1,1])c(p.start,p.end,b*230,440);a=p.end;let y=new Ft,x=new Ft;this.scene.add(y,x),this.waterGroups.set(p,{dry:y,wet:x});let _=b=>Vi(p,b,Hn),E=(b,w,R,N,M,A,O)=>b.add(new vt(lr(w,R,N,M,A),typeof O=="string"?this.material(O):O));E(y,p.start,p.end,-10,10,-1,"#9bb982"),E(y,p.start,p.end,-6,6,0,this.roadSurface);for(let[b,w]of[[p.start,p.enter],[p.leave,p.end]])E(x,b,w,-10,10,R=>_(R)-.05,"#b9bb91"),E(x,b,w,-6,6,_,"#56606b");E(x,p.start,p.end,-10,10,mi,this.lakeSurface),E(x,p.start,p.end,-10,10,-Hn-1,"#70bd57");for(let b of[-1,1]){E(y,p.start,p.end,b*6-.12,b*6+.12,.025,"#fff4dc"),Pe(x,this.material("#bdab81"),b*10,-2,-(p.start+p.end)*.05,.3,2.1,(p.end-p.start)*St);for(let w=p.start+12;w<p.end;w+=28){let R=ce(w,b*2);if(Pe(y,this.material("#fff3d1"),R.x,.035,R.z,.1,.035,1.25),w<p.enter||w>p.leave){let N=Pe(x,this.material("#fff3d1"),R.x,_(w)+.045,R.z,.1,.035,1.25);N.rotation.x=Math.atan((_(w+1)-_(w-1))/.2)}else if(Math.floor((w-p.start)/28)%3===0){let N=new vt(new we(.19,.34,.56,8),this.material("#eb9860"));N.position.set(b*7,mi+.2,R.z),x.add(N);let M=new vt(new we(.254,.288,.12,8),this.material("#fff1cf"));N.add(M)}}}}c(a,ee+1500,0,900);for(let p=-Wi;p<ee+180;p+=Wi){let y=Math.max(-250,p),x=Math.min(ee+180,p+Wi),_=this.chunkAt(p),E=[...cn.flatMap(w=>[w.start,w.end]),...ki.flatMap(({at:w,halfLength:R})=>[w-R,w+R])],b=[y,...E.filter(w=>w>y&&w<x).sort((w,R)=>w-R),x];for(let w=1;w<b.length;w++){let R=b[w-1],N=b[w];if(cn.some(O=>R>=O.start&&R<O.end))continue;let A=ki.some(({at:O,halfLength:F})=>R>=O-F&&N<=O+F)?[[-6,n-i],[n+i,6]]:[[-6,6]];for(let[O,F]of A)_.add(new vt(lr(R,N,O,F,0),this.roadSurface));for(let O of[-1,1])_.add(new vt(lr(R,N,O<0?-8.5:6,O<0?-6:8.5,(F,P)=>-.04-(Math.abs(P)-6)*.39),this.material("#c3b48c"))),_.add(new vt(lr(R,N,O*6-.12,O*6+.12,.025),this.material("#fff4dc")))}}for(let p=-200;p<ee+175;p+=24)if(!cn.some(y=>p>=y.start&&p<=y.end))for(let y of[-1,1]){let x=ce(p,y*2),_=ce(p,y*6.25);(y<0||!ki.some(E=>Math.abs(p-E.at)<E.halfLength+7))&&this.instance("box","#fff3d1",x.x,.035,x.z,.1,.035,1.25,Re(p),p),this.instance("box",Math.floor(p/24)%2?"#fff2d7":"#ec725b",_.x,.015,_.z,.38,.07,2.4,Re(p),p)}for(let[p,y]of Ta){let x=(y-p)*St,_=-(p+y)*St/2;this.scene.add(new vt(lr(p,y,-80,80,-.8),this.lakeSurface)),Pe(this.scene,this.material("#8894a2"),0,-.32,_,12.9,.5,x);for(let E=p;E<=y;E+=40)for(let b of[-1,1])this.instance("box","#fcebc8",b*6.5,.8,-E*St,.22,1.6,.22);for(let E of[-1,1])Pe(this.scene,this.material("#f8cf62"),E*6.5,1.4,_,.24,.22,x),Pe(this.scene,this.material("#fcebc8"),E*6.5,.65,_,.17,.14,x)}for(let p of pi){let y=new ie;y.setAttribute("position",new zt([-4.75,.03,10,4.75,.03,10,-4.75,1.45,0,4.75,1.45,0,-4.75,.03,0,4.75,.03,0],3)),y.setIndex([0,1,2,1,3,2,0,2,4,1,5,3,4,2,3,4,3,5]),y.computeVertexNormals();let x=new vt(y,this.material("#f7b947")),_=new Ft;_.position.set(Rn(p),0,-p*St),_.rotation.y=Re(p-50),_.add(x),this.scene.add(_);let E=new Ft;E.position.set(0,1.45+.035,0),E.rotation.x=Math.atan((1.45-.03)/10),_.add(E);for(let b of[2.1,5.1,8.1])for(let w of[-1,1]){let R=Pe(E,this.material("#fff3d2"),w*1.18,0,b,2.64,.027,.3);R.rotation.y=-w*.42}}this.makeHairpinMarkers();let v=new Ft;v.name="finish-arch";let g=ce(ee);v.position.set(g.x,0,g.z),v.rotation.y=Re(ee),this.chunkAt(ee).add(v);for(let p=0;p<12;p++)for(let y=0;y<2;y++)Pe(v,this.material((p+y)%2?"#fff6e0":"#1d2b3c"),-5.5+p,.055,y,1,.05,1);v.add(this.sign("FINISH","#fff5d2","#24364f",0,5.2,0,7,1.4));for(let p of[-1,1])Pe(v,this.material("#f7ca51"),p*5,2.7,0,.25,5.4,.25)}makeHairpinMarkers(){let{start:t,end:e}=Jt,n=ce(t-105,-7.6),i=this.sign("发卡弯  ↱","#253c51","#ffdf81",n.x,2.2,n.z,3.4,1);this.chunkAt(t).add(i);for(let r=t-138;r<e-25;r+=23){let o=hi.smoothstep(r,t+5,t+170),a=ce(r,-3+6*o);this.instance("box",o>.95?"#ffcf58":"#97e9e9",a.x,.065,a.z,.42,.035,1.25,Re(r),r)}for(let r=t+45;r<e;r+=75){let o=ce(r,-7.2),a=this.sign("❯ ❯","#354351","#ffcf58",o.x,1.3,o.z,2.2,.85);a.rotation.y=Re(r)-.65,this.chunkAt(r).add(a)}}makeScenery(){for(let e=-160;e<ee+650;e+=47)if(!Ta.some(([n,i])=>e>n-30&&e<i+30))for(let n of[-1,1]){if(e>Jt.start-700&&n>0)continue;let i=(Math.sin(e*1.72+n*9)+1)/2,r=Rn(e)+n*(12+i*17),o=-e*St,a=1.2+i;if(this.instance("shade","#829c76",r+.8,-.98,o+.5,a*1.5,1,a),this.instance("box","#856d59",r,.25,o,.36,2.5,.36),Math.sin(e*.003+n)>.58){let l=e<6e3?"#eab464":"#d98662";this.instance("crown",l,r,1.8*a,o,a*1.35,a*1.5,a*1.22,e),this.instance("crown","#d6aa68",r-n*.9,1.25*a,o+.22,a,a,a,e*.7)}else this.instance("tree","#467f70",r,1.35*a,o,a*1.35,a*1.7,a*1.35,e),this.instance("tree","#70a088",r,2.6*a,o,a,a*1.55,a,e+.35);let c=Rn(e)+n*(9.5+i*2);this.instance("crown","#86a674",c,-.87,o,1.1,.48,.76,e);for(let l=0;l<4;l++)this.instance("crown",l%2?"#ffdf91":"#fff2c6",c+Math.sin(e+l)*.78,-.52+Math.sin(l)*.11,o+Math.cos(e+l*.9)*.6,.12,.085,.12)}for(let e=280;e<Jt.start-700;e+=615){let n=Math.sin(e)>0?1:-1;for(let i=0;i<2;i++){let r=n*(23+8*i),o=-e*St-i*7;this.instance("box","#f3d9ad",r,.4,o,4.3,2.8,4),this.instance("roof","#b8634e",r,2.27,o,2.9,1.85,4.8),this.instance("box","#927765",r+1,2.7,o+.7,.52,1.8,.6);for(let a of[-1.2,1.2])this.instance("box","#506d73",r+a,.7,o+2.015,.67,.8,.07);this.instance("box","#a38163",r,-.13,o+2.02,.74,1.7,.08),this.instance("box","#506d73",r-n*2.16,.68,o,.07,.82,.92)}this.instance("crown","#9bad91",-n*48,-1.6,-e*St,17,8,19,e)}let t=hf();for(let[e,n,i,r]of[[760,-17,10,1.9],[3890,24,14,2.2],[7170,-23,13,2.1]]){let o=t.clone();o.position.set(n,i,-e*St),o.scale.setScalar(r),this.chunkAt(e).add(o)}}makeTunnels(){this.tunnels=[];let t=new li({color:"#26374c",side:Ae,shininess:5}),e=vf(6.65,3.2,.35,.18),n=vf(6.8,3.2,1.1,.9);for(let[i,r]of An){let o=new Ft;o.position.set(Rn(i),0,-i*St);let a=(r-i)*St;o.add(new vt(s_(a),t));for(let l of[-1,1])Pe(o,t,l*7.1,1.6,-a/2,.6,3.2,a),Pe(o,this.material("#e9bd60",!0),l*6.7,.35,-a/2,.07,.07,a);for(let l=0;l<=a;l+=6){let h=new vt(e,this.material("#496179"));h.position.z=-l,o.add(h);for(let d of[-1,1])Pe(o,this.material("#fff0b9",!0),d*6.5,3,-l-.8,.13,.22,1.1)}for(let l of[0,a]){let h=new vt(n,this.material("#f4c268"));h.position.z=-l,o.add(h)}let c=new Map;o.traverse(l=>{l.isMesh&&(c.has(l.material)||c.set(l.material,l.material.clone()),l.material=c.get(l.material))}),o.userData.materials=[...c.values()],this.scene.add(o),this.tunnels.push(o)}}sign(t,e,n,i,r,o,a,c){let l=wx.createCanvas();l.width=512,l.height=128;let h=l.getContext("2d");h.fillStyle=e,h.fillRect(0,0,512,128),h.fillStyle=n,h.font="bold 48px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(t,256,64);let d=new ls(l);d.colorSpace=We;let u=new vt(new wn(a,c),new ge({map:d,side:Ae}));return u.position.set(i,r,o),u.userData.sign={surface:l,label:t},this.scene.add(u),u}updateSign(t,e,n,i){let{surface:r}=t.userData.sign,o=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,r.width,r.height),o.fillStyle=i,o.font="bold 48px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(e,r.width/2,r.height/2),t.userData.sign.label=e,t.material.map.needsUpdate=!0}makeGates(){this.gateMarkers=[];let t=$l(n=>this.material(n)),e=new ie;e.setAttribute("position",new zt([-.65,0,.3,0,0,-.4,.65,0,.3,.43,0,.48,0,0,.02,-.43,0,.48],3)),e.setIndex([0,1,4,0,4,5,1,2,3,1,3,4]);for(let n of ui){let i=Rn(n.at),r=-n.at*St,o=[-1,1].map(l=>Pe(this.scene,this.material("#f5c14e"),i+l*5.4,2.8,r,.3,5.6,.3)),a=this.sign("","#fff4d5","#287750",i,5.3,r,7,1.4),c=or.map(l=>{let h=this.sign("","#f0d49a","#244837",i+l*Vt,1.5,r,2.1,.7),d=Pe(this.scene,this.material("#88d47f"),i+l*Vt,.06,r+3,2.5,.06,9),u=new Ft;u.position.set(i+l*Vt,2.35,r);let f=Object.fromEntries(Pa.map(p=>[p.id,t[p.id].clone()])),m=new vt(lr(n.at-260,n.at,l*Vt-1.2,l*Vt+1.2,.065),new ge({color:"#a2f3aa",transparent:!0,opacity:.18,depthWrite:!1})),v=new Ft,g=new ge({color:"#d6ffbb",transparent:!0,opacity:.8,depthWrite:!1,side:Ae});for(let p=n.at-220;p<n.at;p+=40){let y=new vt(e,g),x=ce(p,l*Vt);y.position.set(x.x,.115,x.z),y.rotation.y=Re(p),v.add(y)}return this.scene.add(u,m,v),{label:h,patch:d,fruit:u,models:f,pad:m,chevrons:v,arrowMaterial:g}});this.gateMarkers.push({header:a,choices:c,posts:o,lift:0})}}updateGateGuidance(t){let e=t.state==="race"?t.upcomingGate():null;this.gateMarkers.forEach((n,i)=>{let r=t.gates[i],o=t.gateFeedback&&t.gateFeedback.index===i&&t.gateFeedback.hit,a=e===r||t.state==="race"&&o,c=Math.abs(t.lane-r.lane)<.3;n.pad.visible=n.chevrons.visible=!!a,n.pad.material.opacity=o?t.gateFeedback.time*.2:c?.23:.13,n.arrowMaterial.opacity=.7+Math.sin(t.elapsed*4)*.12,n.fruit.visible=!t.gatesDone[i]})}makeObstacles(){let t=[!1,!0].map(e=>{let n=new Ft;if(e){Pe(n,this.material("#ee8358"),0,.85,0,2.4,1.25,.55);for(let r of[-.8,0,.8]){let o=Pe(n,this.material("#fff1bd"),r,.85,.29,.28,1.1,.03);o.rotation.z=-.4}for(let r of[-1,1])Pe(n,this.material("#344257"),r*.85,.15,0,.45,.3,.85)}else{let r=new vt(new we(.6,.7,1.3,12),this.material("#f59e47"));r.position.y=.65,n.add(r);let o=new vt(new we(.65,.65,.22,12),this.material("#fff4cf"));o.position.y=.8,n.add(o)}let i=e?.75:.65;return n.children.forEach(r=>{r.position.y-=i}),n});this.obstacleMeshes=Array.from({length:Ia},()=>{let e=new Ft;return e.add(t[0].clone(),t[1].clone()),this.scene.add(e),e})}resetLayout(t,e,n){this.waters=n,this.obstacleMeshes.forEach((i,r)=>{let o=t[r],a=ce(o.at,o.lane*Vt),c=n.some(l=>o.at>=l.enter&&o.at<=l.leave)?Hn:0;i.position.set(a.x,(o.big?.75:.65)-c,a.z),i.rotation.set(0,Re(o.at),0),i.userData.big=o.big,i.children[0].visible=!o.big,i.children[1].visible=o.big}),this.gateMarkers.forEach((i,r)=>{let o=e[r];i.lift=0,this.updateSign(i.header,o.fruit.english,"#fff4d5","#287750"),i.choices.forEach((a,c)=>{let l=or[c]===o.lane;this.updateSign(a.label,o.choices[c].name,l?"#b2ec97":"#f0d49a","#244837"),a.patch.visible=l,a.pad.visible=a.chevrons.visible=!1,a.fruit.clear(),a.fruit.add(a.models[o.choices[c].id]),a.fruit.visible=!0,l&&Object.assign(i,{pad:a.pad,chevrons:a.chevrons,arrowMaterial:a.arrowMaterial,fruit:a.fruit})})})}makeCar(){this.vehicle=sf(t=>this.material(t)),this.car=this.vehicle.root,this.submarine=jl(this.car),this.deepColor=new Ot("#276b82"),this.chassis=new Ft,this.car.remove(this.vehicle.body),this.vehicle.body.position.y=-.65,this.chassis.position.y=.65,this.chassis.add(this.vehicle.body),this.car.add(this.chassis),this.wheels=this.vehicle.wheels.map(t=>({steering:t.pivot,spin:t.spin,front:t.z<0})),this.flames=[];for(let t of[-1,1]){let e=new vt(new On(.16,1,8),new ge({color:"#ffc767",transparent:!0,opacity:.9}));e.rotation.x=Math.PI/2,e.position.set(t*.45,.45,1.9),this.vehicle.body.add(e),this.flames.push(e)}this.shadow=new vt(new wn(3.3,3.3),new ge({map:Da(),color:"#293741",transparent:!0,opacity:.36,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(.8,1.45,1),this.scene.add(this.car,this.shadow)}makeFlightFX(){this.flightTrails=[-1,1].map(n=>{let i=new ie;i.setAttribute("position",new ke(new Float32Array(72),3).setUsage(ms));let r=new Br(i,new Ui({color:"#8be8ff",transparent:!0,opacity:.6,depthWrite:!1}));return r.userData.side=n,r.frustumCulled=!1,this.scene.add(r),r});let t=new ie;t.setAttribute("position",new ke(new Float32Array(180),3).setUsage(ms)),this.flightParticles=new ca(t,new Or({color:"#fff1bf",size:.13,transparent:!0,opacity:.6,depthWrite:!1})),this.bubbleSprite=Da(!0),this.spraySprite=Da(),this.flightParticles.material.map=this.spraySprite,this.flightParticles.frustumCulled=!1,this.scene.add(this.flightParticles);let e=new ie;e.setAttribute("position",new ke(new Float32Array(96),3).setUsage(ms)),this.driftSparks=new Js(e,new Ui({color:"#a9ecff"})),this.driftSparks.frustumCulled=!1,this.car.add(this.driftSparks)}updateDriftSparks(t){let e=this.driftSparks;if(e.visible=t.state==="race"&&t.drift.active,!e.visible)return;let n=t.drift.tier;e.material.color.set(n===2?"#ffd344":n===1?"#63dcff":"#fff5d6");let i=e.geometry.attributes.position;for(let r=0;r<i.count/2;r++){let o=r%2?-1:1,a=(r*.317+t.elapsed*3.5)%1,c=o*(1+a*(.28+r%3*.15)),l=.12+.4*Math.sin(a*Math.PI),h=1+a*(1.1+n*.55);i.setXYZ(2*r,c,l,h),i.setXYZ(2*r+1,c+o*.09,l+.04,h+.16+n*.12)}i.needsUpdate=!0}makeWaterFX(){this.wakes=[-1,1].map(t=>{let e=new ie,n=20,i=[];for(let o=0;o<n;o++){let a=o*2;i.push(a,a+1,a+2,a+1,a+3,a+2)}e.setIndex(i),e.setAttribute("position",new ke(new Float32Array((n+1)*6),3).setUsage(ms));let r=new vt(e,new ge({color:"#dffff7",transparent:!0,depthWrite:!1,side:Ae}));return r.userData.side=t,r.frustumCulled=!1,this.scene.add(r),r})}updateWaterFX(t,e){let n=t.waterPose,i=((n==null?void 0:n.wake)||0)*Math.min(1,t.speed/130);for(let a of this.wakes){if(a.visible=i>.001,!a.visible)continue;let c=Ut(e-17,n.slot.enter,n.slot.leave),l=Math.min(130*i,c-n.slot.enter),h=a.geometry.attributes.position;for(let d=0;d<h.count;d++){let u=Math.floor(d/2)/(h.count/2-1),f=u*l*.031+d%2*(.12+u*.18),m=t.lane*Vt+a.userData.side*(1.1+f),v=ce(c-u*l,m);h.setXYZ(d,v.x,mi+.045,v.z)}h.needsUpdate=!0,a.material.opacity=.38*i}if(!n||!(i||n.spray))return;let r=this.flightParticles;r.visible=!0,r.material.color.set("#f2ffff"),r.material.opacity=.65*n.spray+.25*i;let o=r.geometry.attributes.position;for(let a=0;a<o.count;a++){let c=(t.elapsed*1.3+a*.071)%1,l=a%2?1:-1,h=ce(e+13-c*50,t.lane*Vt+l*(1.1+c*(1+n.spray*3)));o.setXYZ(a,h.x,mi+.12+Math.sin(c*Math.PI)*(.25+n.spray*1.8),h.z)}o.needsUpdate=!0}updateFlightFX(t,e){let n=t.flightPose,i=t.flight,r={cyan:"#8be8ff",gold:"#ffd76b",mint:"#9affcf"}[i==null?void 0:i.recipe.trail]||"#8be8ff";for(let a of this.flightTrails){if(a.visible=!!(i&&n.deploy>.1),!a.visible)continue;a.material.color.set(r),a.material.opacity=n.deploy*.58;let c=a.geometry.getAttribute("position");for(let l=0;l<24;l++){let h=Math.min(l*.025,i.elapsed),d=Yn(i.recipe,i.elapsed-h,t.speed*St),u=ce(e-t.speed*h,t.lane*Vt+a.userData.side*(.73+3.05*d.deploy));c.setXYZ(l,u.x,d.height+.85,u.z)}c.needsUpdate=!0}let o=this.flightParticles;if(o.visible=!!(i&&(n.impact>0||n.deploy>.1)),o.visible){let a=o.geometry.getAttribute("position");o.material.color.set(n.impact>0?"#fff1bf":r),o.material.opacity=n.impact>0?n.impact*.6:n.deploy*(i.recipe.trail==="gold"?.8:.3);for(let c=0;c<60;c++){let l=(t.elapsed*1.25+c*.071)%1,h=c*2.4;if(n.impact>0){let d=(1-n.impact)*5+.6,u=ce(e,t.lane*Vt+Math.cos(h)*d);a.setXYZ(c,u.x,.1+Math.sin(l*Math.PI)*n.impact*.5,u.z+Math.sin(h)*d)}else{let d=ce(e-l*65,t.lane*Vt+(c%2?1:-1)*(.8+l*1.2));a.setXYZ(c,d.x,n.height+.6+Math.sin(c*3.1)*l*.4,d.z)}}a.needsUpdate=!0}}updateFlightTargets(t,e){for(let[n,i]of this.gateMarkers.entries()){if(!t.gatesDone[n]){let r=0;if(t.flightPose.airborne){let o=Math.max(0,t.gates[n].at-e)/Math.max(t.speed,1);r=Yn(t.flight.recipe,t.flight.elapsed+o).height*t.flightPose.deploy}i.lift=r}i.header.position.y=5.3+i.lift;for(let r of i.posts)r.position.y=2.8+i.lift/2,r.scale.y=1+i.lift/5.6;for(let r of i.choices)r.fruit.position.y=2.35+i.lift,r.label.position.y=1.5+i.lift}}makeOverlay(){this.overlayScene=new Ur,this.overlayCamera=new js(-1,1,1,-1,0,2),this.overlayCamera.position.z=1,this.hudTexture=new ls(Te),this.hudTexture.colorSpace=We,this.hudTexture.minFilter=je,this.hudTexture.generateMipmaps=!1;let t=new vt(new wn(2,2),new ge({map:this.hudTexture,transparent:!0,depthTest:!1,depthWrite:!1}));t.renderOrder=2,this.overlayScene.add(t)}renderGhost(t,e){let n=t.state==="race"&&t.replay.ghostAt(t.elapsed);if(!n||n.world<e-75||n.world>e+1400){this.ghost&&(this.ghost.root.visible=!1);return}this.ghost||(this.ghost=nh("#8beaf2"),this.ghost.wake.visible=!1,this.ghost.root.traverse(a=>{a.isMesh&&(a.material.color.set("#a9f5ff"),a.material.transparent=!0,a.material.opacity=.4,a.material.depthWrite=!1)}),this.scene.add(this.ghost.root));let{root:i,wing:r}=this.ghost,o=ce(n.world,n.lane*Vt);i.visible=!0,i.position.set(o.x,n.height+.04,o.z),i.rotation.set(n.pitch,Re(n.world)+n.yaw,n.roll,"YXZ"),r.visible=n.wing>.01,r.scale.x=n.wing}render(t){var v,g,p,y;this.renderer.outputColorSpace=We,this.renderer.autoClear=!1;let e=Math.min(t.progress+ae,ee);this.renderGhost(t,e);for(let[x,_]of this.rivalKarts.entries()){let E=t.rivals[x],b=E.world-e;if(_.root.visible=t.state==="race"&&b>-45&&b<1400&&E.world<ee,!_.root.visible)continue;let w=ce(E.world,E.lane*Vt);if(_.root.position.set(w.x,E.height+.035,w.z),_.root.rotation.set(E.pitch,Re(E.world)+(((v=E.rail)==null?void 0:v.yaw)||0),((g=E.rail)==null?void 0:g.roll)||0,"YXZ"),_.submarine){let N=((p=E.subPose)==null?void 0:p.form)||0;_.body.scale.setScalar(1-.86*N),_.submarine.sub.visible=N>.005,_.submarine.sub.scale.setScalar(.05+.95*N),_.submarine.rotor.rotation.z=E.world*St*2.7}_.wing.visible=E.wing>.01,_.wing.scale.x=E.wing,_.wake.visible=b>0&&!E.flight&&!E.dive&&!E.rail&&!E.wet&&E.height===0&&!t.flightPose.airborne&&!t.dive&&!t.events.onRail&&!t.waterPose,_.wake.visible&&_.alignWake(E.world,E.lane,w);let R=t.draft.target===E;_.wake.material.color.set(R&&t.draft.charge>=Ke.seconds?"#ffd457":"#72dfff"),_.wake.material.opacity=R?.95:.55}let n=t.subPose,i=(n==null?void 0:n.form)||0;this.recoveryBay.visible=e>=Ct.entrance-1800&&e<=Ct.landing+300,this.recoveryBay.visible&&this.hoist.update({hookY:4.65,jawOpen:1,transfer:t.recovered&&!t.events.jetUsed?1-hi.smoothstep(e,Ct.landing,Ct.landing+80):0,...n,hatchOpen:t.hatchOpen});for(let x of this.trackChunks.values()){let _=x.userData.start;x.visible=_+Wi>=e-400&&_<=e+2600}for(let[x,_]of this.waterGroups){let E=e>=x.start-2500&&e<=x.end+400,b=this.waters.includes(x);_.wet.visible=E&&b,_.dry.visible=E&&!b}let r=0,o=0;for(let x of pi)e>=x-100&&e<x&&(r=.03+(e-x+100)/100*(1.45-.03),o=Math.atan((1.45-.03)/10));t.flight&&(r=t.flightPose.height,o=t.flightPose.pitch);let a=t.waterPose;a&&(r=a.height,o=a.pitch),n&&(r=n.height,o=n.pitch);let c=t.events.railBlend,l=t.events.railPose;l&&(r=l.height+.14*c-.11*Math.sin(c*Math.PI)),this.vehicle.update({...t.flightPose,retract:n?i:Math.max(c,t.flightPose.retract),boat:0,...a,kind:a?"water":"flight",module:((y=t.flight)==null?void 0:y.recipe)||t.flights[0],distance:t.wheelDistance,time:t.elapsed}),this.chassis.scale.set(1-.86*i-.24*c,1-.86*i-.38*c,1-.86*i-.3*c),this.submarine.sub.visible=i>.001,this.submarine.sub.scale.setScalar(.05+.95*i),n&&(this.submarine.rotor.rotation.z=(e-Ct.entrance-(Ct.landing-Ct.outlet)*n.transfer)*St*2.7);let h=ce(e,t.lane*Vt);this.car.position.set(h.x,r,h.z),l?(this.car.rotation.set(l.pitch,Re(e)+l.yaw,l.roll,"YXZ"),this.car.translateY(-.07*c)):this.car.rotation.set(o,Re(e)+t.motion.steerYaw,0,"XYZ"),this.chassis.position.y=.65+t.motion.heave.position,this.chassis.rotation.set(t.motion.pitch.position,0,t.motion.roll.position),this.shadow.position.set(this.car.position.x,(a?Math.max(a.surface,mi):0)+.08,this.car.position.z),this.shadow.visible=!n||n.transfer>.8,this.shadow.material.opacity=Math.max(.045,.4/(1+Math.max(0,r)*.25)),this.shadow.scale.x=.8+t.flightPose.deploy*1.5;for(let x of this.wheels)x.steering.scale.setScalar(1-.86*Math.max(i,c)),x.spin.rotation.x=-t.wheelDistance/.43,x.steering.rotation.y=x.front?t.motion.steerYaw*1.2:0;for(let x of this.flames)x.visible=t.state==="race"&&t.speed>110&&t.flightPose.deploy<.1&&!(a!=null&&a.boat)&&!n&&!c,x.scale.y=.25+t.speed/400+(t.boost>0?.8:0),x.material.color.set(t.boost>0?"#77edff":"#ffc767");let d=t.cameraRig;this.camera.position.set(d.x,4.5+d.elevation+t.motion.heave.position*.3,d.z),this.cameraTarget.set(d.lookX,1.4+d.elevation,d.lookZ);let u=hi.smoothstep(-r,.6,4.6);if(n){let x=Math.max(i,n.wide,hi.smoothstep(-r,0,1)),_=hi.lerp;this.camera.position.x=_(this.camera.position.x,h.x+2.4-n.wide*3.2,x),this.camera.position.y=_(this.camera.position.y,r+4.5-u*2.3+n.wide,x),this.camera.position.z=_(this.camera.position.z,h.z+8+n.wide*2,x),this.cameraTarget.set(_(this.cameraTarget.x,h.x,x),_(this.cameraTarget.y,r+.85+n.wide*1.15,x),_(this.cameraTarget.z,h.z-2+n.wide*2,x))}this.camera.lookAt(this.cameraTarget);let f=-this.camera.position.z/St,m=0;for(let[x,_]of An)m=Math.max(m,Ut(Math.min(f-x,_-f)/35,0,1));if(this.tunnels.forEach((x,_)=>{let[E,b]=An[_],w=Ut((550-(E-e))/80,0,1);x.visible=w>0&&e<b+200;for(let R of x.userData.materials){let N=w<1;R.transparent!==N&&(R.transparent=N,R.needsUpdate=!0),R.opacity=w}}),this.sun.intensity=2-m*1.7,this.sky.position.copy(this.camera.position),this.sky.visible=!n||this.camera.position.y>-1.15,this.ripples.offset.y=t.elapsed*.04%1,this.scene.background.set("#e2d4b9"),n&&this.scene.background.lerp(this.deepColor,u),this.scene.fog.color.copy(this.scene.background),this.scene.fog.near=hi.lerp(43,2.2,n?u:0),this.scene.fog.far=hi.lerp(175,22,n?u:0),this.obstacleMeshes.forEach((x,_)=>{let E=t.physics.bodies[_];x.position.copy(E.position),x.quaternion.copy(E.quaternion)}),this.updateGateGuidance(t),this.updateFlightTargets(t,e),this.updateFlightFX(t,e),this.updateDriftSparks(t),this.updateWaterFX(t,e),this.updateCourseEventArt(t,e),this.flightParticles.material.map=n?this.bubbleSprite:this.spraySprite,n&&i>.05&&!n.docked){let x=this.flightParticles,_=x.geometry.attributes.position;x.visible=!0,x.material.color.set("#caeff3"),x.material.opacity=.6*i*Math.min(t.speed/45,1);for(let E=0;E<_.count;E++){let b=(t.elapsed*.8+E*.163)%1;_.setXYZ(E,h.x+Math.sin(E*2+b)*(.15+b*.55),r+.8+b*1.6,h.z+2+b*3)}_.needsUpdate=!0}this.hudTexture.needsUpdate=!0,this.renderer.info.reset(),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.overlayScene,this.overlayCamera)}resize(t,e){this.hudTexture.dispose(),Te.width=t,Te.height=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.hudTexture.needsUpdate=!0}};function ih(){return{position:0,velocity:0}}function sh(s,t,e,n,i){s.velocity+=((t-s.position)*e-s.velocity*n)*i,s.position+=s.velocity*i}var Qr=class{constructor(){this.reset(0)}reset(t){this.roll=ih(),this.pitch=ih(),this.heave=ih(),this.steerYaw=0,this.previousSpeed=t,this.lateralSpeed=0}update(t,e){var v,g;if(e<=0)return;let n=t.lane,i=t.targetLane,r=t.progress+ae,o=t.events?rr(r,t.lane):0;if(t.events){let p=t.events,y=Zd(r,t.flightPose.airborne)*p.windSide*.42;if(p.windOffset+=(y-p.windOffset)*(1-Math.exp(-3*e)),i=Ut(i+p.windOffset,-.82,.82),o>0){let x=Ut((i-t.lane)*5,-1.4,1.4);p.iceVelocity+=(x-p.iceVelocity)*(1-Math.exp(-3.5*e))}else p.iceVelocity=Ut(this.lateralSpeed/Vt,-1.4,1.4)}let a=(v=t.drift)==null?void 0:v.active;a&&(i=Ut(i-.07,-.82,.82));let c=(i-t.lane)*(1-Math.exp(-(a?6.5:18)*e));t.lane=Ut(t.lane+c*(1-o)+(((g=t.events)==null?void 0:g.iceVelocity)||0)*e*o,-.82,.82),this.lateralSpeed=(t.lane-n)*Vt/e;let l=(t.speed-this.previousSpeed)*.1/e;this.previousSpeed=t.speed;let h=Ut(this.lateralSpeed*.025,-.13,.13),d=Ut(l*.007,-.1,.075),u=Ut(-Math.atan2(this.lateralSpeed,Math.max(8,t.speed*.1)),-.2,.2)-(a?.3:0);this.steerYaw+=(u-this.steerYaw)*(1-Math.exp(-14*e));let f=Math.ceil(e/(1/120)),m=e/f;for(let p=0;p<f;p++)sh(this.roll,h,145,15,m),sh(this.pitch,d,135,13,m),sh(this.heave,0,190,11,m);this.heave.position=Ut(this.heave.position,-.17,.14)}land(){this.heave.velocity-=1.9,this.pitch.velocity-=.38}impact(t,e){let n=Ut(e/225,.35,1.3);this.roll.velocity+=t*1.5*n,this.pitch.velocity-=.9*n,this.heave.velocity-=.9*n}};var Xi=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],f=n[7],m=n[8],v=i[0],g=i[1],p=i[2],y=i[3],x=i[4],_=i[5],E=i[6],b=i[7],w=i[8];return r[0]=o*v+a*y+c*E,r[1]=o*g+a*x+c*b,r[2]=o*p+a*_+c*w,r[3]=l*v+h*y+d*E,r[4]=l*g+h*x+d*b,r[5]=l*p+h*_+d*w,r[6]=u*v+f*y+m*E,r[7]=u*g+f*x+m*b,r[8]=u*p+f*_+m*w,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new S);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let c=3,l=c,h,d=4,u;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=d;do u=d-h,r[u+i*o]+=r[u+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=d;do u=d-h,r[u+i*a]=u<=o?0:r[u+i*a]-r[u+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=o_,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,d;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do d=h-l,i[d+n*r]+=i[d+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let u=i[r+n*o]/i[r+n*r];l=h;do d=h-l,i[d+n*o]=d<=r?0:i[d+n*o]-i[d+n*r]*u;while(--l)}}while(--a);r=2;do{o=r-1;do{let u=i[r+n*o]/i[r+n*r];l=n;do d=n-l,i[d+n*o]=i[d+n*o]-i[d+n*r]*u;while(--l)}while(o--)}while(--r);r=2;do{let u=1/i[r+n*r];l=n;do d=n-l,i[d+n*r]=i[d+n*r]*u;while(--l)}while(r--);r=2;do{o=2;do{if(d=i[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,d=e*c,u=n*a,f=n*c,m=i*c,v=r*o,g=r*a,p=r*c,y=this.elements;return y[0]=1-(u+m),y[1]=h-p,y[2]=d+g,y[3]=h+p,y[4]=1-(l+m),y[5]=f-v,y[6]=d-g,y[7]=f+v,y[8]=1-(l+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},o_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],S=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Xi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=a_,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=c_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(yf),yf.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);var a_=new S,c_=new S,yf=new S,vn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,_f),l=_f),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Mf,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Mf,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(d,u)),m=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(d,u));return!(m<0||f>m)}},_f=new S,Mf=[new S,new S,new S,new S,new S,new S,new S,new S],qa=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Xa=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},rn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=l_,i=h_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,d=l*i+c*n-o*r,u=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+d*-c-u*-a,e.y=d*l+f*-a+u*-o-h*-c,e.z=u*l+f*-c+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let d=o*o,u=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*u-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,d=t.w,u,f,m,v,g;return f=i*c+r*l+o*h+a*d,f<0&&(f=-f,c=-c,l=-l,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),m=Math.sin(u),v=Math.sin((1-e)*u)/m,g=Math.sin(e*u)/m):(v=1-e,g=e),n.x=v*i+g*c,n.y=v*r+g*l,n.z=v*o+g*h,n.w=v*a+g*d,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(r*d+o*h-a*l),i.y+=u*(o*d+a*c-r*h),i.z+=u*(a*d+r*l-o*c),i.w+=u*(-r*c-o*l-a*h),i}},l_=new S,h_=new S,u_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Tt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Tt.idCounter=0;Tt.types=u_;var he=class s{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new rn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),n.vsub(t,i),e.conjugate(bf),bf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new S),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new S),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},bf=new rn,Ya=class s extends Tt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Tt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new S;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new S,o=new S;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new S,d=-1,u=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let v=h.dot(o);v>u&&(u=v,d=m)}let f=[];for(let m=0;m<n.faces[d].length;m++){let v=n.vertices[n.faces[d][m]],g=new S;g.copy(v),r.vmult(g,g),i.vadd(g,g),f.push(g)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new S,h=new S,d=new S,u=new S,f=new S,m=new S,v=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],l);let y=g.testSepAxis(l,t,e,n,i,r);if(y===!1)return!1;y<v&&(v=y,o.copy(l))}else{let p=a?a.length:g.faces.length;for(let y=0;y<p;y++){let x=a?a[y]:y;l.copy(g.faceNormals[x]),n.vmult(l,l);let _=g.testSepAxis(l,t,e,n,i,r);if(_===!1)return!1;_<v&&(v=_,o.copy(l))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],h);let y=g.testSepAxis(h,t,e,n,i,r);if(y===!1)return!1;y<v&&(v=y,o.copy(h))}else{let p=c?c.length:t.faces.length;for(let y=0;y<p;y++){let x=c?c[y]:y;h.copy(t.faceNormals[x]),r.vmult(h,h);let _=g.testSepAxis(h,t,e,n,i,r);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],u);for(let y=0;y!==t.uniqueEdges.length;y++)if(r.vmult(t.uniqueEdges[y],f),u.cross(f,m),!m.almostZero()){m.normalize();let x=g.testSepAxis(m,t,e,n,i,r);if(x===!1)return!1;x<v&&(v=x,o.copy(m))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,rh),s.project(e,t,r,o,oh);let c=rh[0],l=rh[1],h=oh[0],d=oh[1];if(c<d||h<l)return!1;let u=c-d,f=h-l;return u<f?u:f}calculateLocalInertia(t,e){let n=new S,i=new S;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new S,l=new S,h=new S,d=new S,u=new S,f=new S,m=new S,v=new S,g=this,p=[],y=i,x=p,_=-1,E=Number.MAX_VALUE;for(let M=0;M<g.faces.length;M++){c.copy(g.faceNormals[M]),n.vmult(c,c);let A=c.dot(t);A<E&&(E=A,_=M)}if(_<0)return;let b=g.faces[_];b.connectedFaces=[];for(let M=0;M<g.faces.length;M++)for(let A=0;A<g.faces[M].length;A++)b.indexOf(g.faces[M][A])!==-1&&M!==_&&b.connectedFaces.indexOf(M)===-1&&b.connectedFaces.push(M);let w=b.length;for(let M=0;M<w;M++){let A=g.vertices[b[M]],O=g.vertices[b[(M+1)%w]];A.vsub(O,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(A),n.vmult(f,f),e.vadd(f,f);let F=b.connectedFaces[M];m.copy(this.faceNormals[F]);let P=this.getPlaneConstantOfFace(F);v.copy(m),n.vmult(v,v);let B=P-v.dot(e);for(this.clipFaceAgainstPlane(y,x,v,B);y.length;)y.shift();for(;x.length;)y.push(x.shift())}m.copy(this.faceNormals[_]);let R=this.getPlaneConstantOfFace(_);v.copy(m),n.vmult(v,v);let N=R-v.dot(e);for(let M=0;M<y.length;M++){let A=v.dot(y[M])+N;if(A<=r&&(console.log(`clamped: depth=${A} to minDist=${r}`),A=r),A<=o){let O=y[M];if(A<=1e-6){let F={point:O,normal:v,depth:A};a.push(F)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let d=new S;d.copy(l),e.push(d)}else{let d=new S;c.lerp(l,r/(r-o),d),e.push(d)}else if(o<0){let d=new S;c.lerp(l,r/(r-o),d),e.push(d),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,d,u=new S;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);let m=u;(o===void 0||m.x<o)&&(o=m.x),(l===void 0||m.x>l)&&(l=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(c===void 0||m.z<c)&&(c=m.z),(d===void 0||m.z>d)&&(d=m.z)}n.set(o,a,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new S;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new S;t.vsub(l,h);let d=c.dot(h),u=new S;o.vsub(l,u);let f=c.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=f_,c=0,l=0,h=p_,d=t.vertices;h.setZero(),he.vectorToLocalFrame(n,i,e,a),he.pointToLocalFrame(n,i,h,h);let u=h.dot(a);l=c=d[0].dot(a);for(let f=1;f<o;f++){let m=d[f].dot(a);m>c&&(c=m),m<l&&(l=m)}if(l-=u,c-=u,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},rh=[],oh=[],d_=new S,f_=new S,p_=new S,Mi=class s extends Tt{constructor(t){super({type:Tt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=S,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new Ya({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)qi.set(r[o][0],r[o][1],r[o][2]),e.vmult(qi,qi),t.vadd(qi,qi),n(qi.x,qi.y,qi.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Zn[0].set(r.x,r.y,r.z),Zn[1].set(-r.x,r.y,r.z),Zn[2].set(-r.x,-r.y,r.z),Zn[3].set(-r.x,-r.y,-r.z),Zn[4].set(r.x,-r.y,-r.z),Zn[5].set(r.x,r.y,-r.z),Zn[6].set(-r.x,r.y,-r.z),Zn[7].set(r.x,-r.y,r.z);let o=Zn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Zn[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},qi=new S,Zn=[new S,new S,new S,new S,new S,new S,new S,new S],_h={DYNAMIC:1,STATIC:2,KINEMATIC:4},Mh={AWAKE:0,SLEEPY:1,SLEEPING:2},Gt=class s extends Xa{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep!="undefined"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit!="undefined"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit!="undefined"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new rn,this.initQuaternion=new rn,this.previousQuaternion=new rn,this.interpolatedQuaternion=new rn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new Xi,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new Xi,this.fixedRotation=typeof t.fixedRotation!="undefined"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping!="undefined"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new vn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new S,r=new rn;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=m_,o=g_,a=this.quaternion,c=this.aabb,l=x_;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),d.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=v_,i=y_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=M_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==s.DYNAMIC)return;let n=b_,i=w_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=E_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=S_;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==s.DYNAMIC)return;let n=T_,i=A_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=R_;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Mi.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new S;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let m=d.elements,v=this.angularFactor,g=c.x*v.x,p=c.y*v.y,y=c.z*v.z;r.x+=t*(m[0]*g+m[1]*p+m[2]*y),r.y+=t*(m[3]*g+m[4]*p+m[5]*y),r.z+=t*(m[6]*g+m[7]*p+m[8]*y),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Gt.idCounter=0;Gt.COLLIDE_EVENT_NAME="collide";Gt.DYNAMIC=_h.DYNAMIC;Gt.STATIC=_h.STATIC;Gt.KINEMATIC=_h.KINEMATIC;Gt.AWAKE=Mh.AWAKE;Gt.SLEEPY=Mh.SLEEPY;Gt.SLEEPING=Mh.SLEEPING;Gt.wakeupEvent={type:"wakeup"};Gt.sleepyEvent={type:"sleepy"};Gt.sleepEvent={type:"sleep"};var m_=new S,g_=new rn,x_=new vn,v_=new Xi,y_=new Xi,__=new Xi,M_=new S,b_=new S,w_=new S,E_=new S,S_=new S,T_=new S,A_=new S,R_=new S,Za=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Gt.STATIC)!==0||t.sleepState===Gt.SLEEPING)&&((e.type&Gt.STATIC)!==0||e.sleepState===Gt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=C_;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=P_,i=I_,r=L_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new S;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},C_=new S;new S;new rn;new S;var P_={keys:[]},I_=[],L_=[];new S;var Pb=new S;new S;var uh=class extends Za{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},dr=class{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},Df,Ff,Uf,Bf,Of,zf,Hf,bh={CLOSEST:1,ANY:2,ALL:4};Df=Tt.types.SPHERE;Ff=Tt.types.PLANE;Uf=Tt.types.BOX;Bf=Tt.types.CYLINDER;Of=Tt.types.CONVEXPOLYHEDRON;zf=Tt.types.HEIGHTFIELD;Hf=Tt.types.TRIMESH;var Pn=class s{get[Df](){return this._intersectSphere}get[Ff](){return this._intersectPlane}get[Uf](){return this._intersectBox}get[Bf](){return this._intersectConvex}get[Of](){return this._intersectConvex}get[zf](){return this._intersectHeightfield}get[Hf](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new dr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new dr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask!="undefined"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup!="undefined"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse!="undefined"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(wf),ah.length=0,t.broadphase.aabbQuery(t,wf,ah),this.intersectBodies(ah),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=N_,r=D_;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(j_(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new S(0,0,1);e.vmult(l,l);let h=new S;o.vsub(n,h);let d=h.dot(l);a.vsub(n,h);let u=h.dot(l);if(d*u>0||o.distanceTo(a)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let m=new S,v=new S,g=new S;o.vsub(n,m);let p=-l.dot(m)/f;c.scale(p,v),o.vadd(v,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=F_;o.from.copy(this.from),o.to.copy(this.to),he.pointToLocalFrame(n,e,o.from,o.from),he.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=U_,c,l,h,d;c=l=0,h=d=t.data.length-1;let u=new vn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=c;f<h;f++)for(let m=l;m<d;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),he.pointToWorldFrame(n,e,t.pillarOffset,Ha),this._intersectConvex(t.pillarConvex,e,Ha,i,r,Ef),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),he.pointToWorldFrame(n,e,t.pillarOffset,Ha),this._intersectConvex(t.pillarConvex,e,Ha,i,r,Ef)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,u=h**2-4*l*d,f=B_,m=O_;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let v=(-h-Math.sqrt(u))/(2*l),g=(-h+Math.sqrt(u))/(2*l);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=z_,c=Sf,l=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,m=this.from,v=this.to,g=m.distanceTo(v),p=l?l.length:h.length,y=this.result;for(let x=0;!y.shouldStop&&x<p;x++){let _=l?l[x]:x,E=h[_],b=u[_],w=e,R=n;c.copy(d[E[0]]),w.vmult(c,c),c.vadd(R,c),c.vsub(m,c),w.vmult(b,a);let N=f.dot(a);if(Math.abs(N)<this.precision)continue;let M=a.dot(c)/N;if(!(M<0)){f.scale(M,un),un.vadd(m,un),kn.copy(d[E[0]]),w.vmult(kn,kn),R.vadd(kn,kn);for(let A=1;!y.shouldStop&&A<E.length-1;A++){$n.copy(d[E[A]]),jn.copy(d[E[A+1]]),w.vmult($n,$n),w.vmult(jn,jn),R.vadd($n,$n),R.vadd(jn,jn);let O=un.distanceTo(m);!(s.pointInTriangle(un,kn,$n,jn)||s.pointInTriangle(un,$n,kn,jn))||O>g||this.reportIntersection(a,un,r,i,_)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=V_,c=Z_,l=$_,h=Sf,d=G_,u=W_,f=q_,m=Y_,v=X_,g=t.indices;t.vertices;let p=this.from,y=this.to,x=this.direction;l.position.copy(n),l.quaternion.copy(e),he.vectorToLocalFrame(n,e,x,d),he.pointToLocalFrame(n,e,p,u),he.pointToLocalFrame(n,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let _=u.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let E=0,b=c.length;!this.result.shouldStop&&E!==b;E++){let w=c[E];t.getNormal(w,a),t.getVertex(g[w*3],kn),kn.vsub(u,h);let R=d.dot(a),N=a.dot(h)/R;if(N<0)continue;d.scale(N,un),un.vadd(u,un),t.getVertex(g[w*3+1],$n),t.getVertex(g[w*3+2],jn);let M=un.distanceSquared(u);!(s.pointInTriangle(un,$n,kn,jn)||s.pointInTriangle(un,kn,$n,jn))||M>_||(he.vectorToWorldFrame(e,a,v),he.pointToWorldFrame(n,e,un,m),this.reportIntersection(v,m,r,i,w))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r!="undefined"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,_s),n.vsub(e,to),t.vsub(e,ch);let r=_s.dot(_s),o=_s.dot(to),a=_s.dot(ch),c=to.dot(to),l=to.dot(ch),h,d;return(h=c*a-o*l)>=0&&(d=r*l-o*a)>=0&&h+d<r*c-o*o}};Pn.CLOSEST=bh.CLOSEST;Pn.ANY=bh.ANY;Pn.ALL=bh.ALL;var wf=new vn,ah=[],to=new S,ch=new S,N_=new S,D_=new rn,un=new S,kn=new S,$n=new S,jn=new S;new S;new dr;var Ef={faceList:[0]},Ha=new S,F_=new Pn,U_=[],B_=new S,O_=new S,z_=new S,H_=new S,k_=new S,Sf=new S,V_=new S,G_=new S,W_=new S,q_=new S,X_=new S,Y_=new S;new vn;var Z_=[],$_=new he,_s=new S,ka=new S;function j_(s,t,e){e.vsub(s,_s);let n=_s.dot(t);return t.scale(n,ka),ka.vadd(s,ka),e.distanceTo(ka)}var $a=class s extends Za{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,c=i+o;return r-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let l=i[a];for(c=a+1;c<r;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!s.checkBounds(l,h,o))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let m=a[f],v=m.position.x;t+=v,e+=v*v;let g=m.position.y;n+=g,i+=g*g;let p=m.position.z;r+=p,o+=p*p}let h=e-t*t*l,d=i-n*n*l,u=o-r*r*l;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},ja=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},dh=class s{constructor(t,e,n){n===void 0&&(n={}),n=ja.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};dh.idCounter=0;var Ja=class{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},so=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Ja,this.jacobianElementB=new Ja,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,Tf),a.scale(h,Af),n.invInertiaWorldSolve.vmult(o,Rf),i.invInertiaWorldSolve.vmult(c,Cf),t.multiplyVectors(Tf,Rf)+e.multiplyVectors(Af,Cf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,Va),l+=Va.dot(t.rotational),c.vmult(e.rotational,Va),l+=Va.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=J_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};so.idCounter=0;var Tf=new S,Af=new S,Rf=new S,Cf=new S,Va=new S,J_=new S,fh=class extends so{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=K_,l=Q_,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=tM,v=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;o.cross(p,c),a.cross(p,l),p.negate(v.spatial),c.negate(v.rotational),g.spatial.copy(p),g.rotational.copy(l),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let y=p.dot(m),x=this.restitution+1,_=x*u.dot(p)-x*h.dot(p)+f.dot(l)-d.dot(c),E=this.computeGiMf();return-y*e-_*n-t*E}getImpactVelocityAlongNormal(){let t=eM,e=nM,n=iM,i=sM,r=rM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},K_=new S,Q_=new S,tM=new S,eM=new S,nM=new S,iM=new S,sM=new S,rM=new S;var Ib=new S,Lb=new S;var Nb=new S,Db=new S;new S;new S;var Fb=new S,Ub=new S;var Bb=new S,Ob=new S,Ka=class extends so{constructor(t,e,n){super(t,e,-n,n),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=oM,o=aM,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},oM=new S,aM=new S,Qa=class s{constructor(t,e,n){n=ja.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Qa.idCounter=0;var tc=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction!="undefined"?t.friction:-1,this.restitution=typeof t.restitution!="undefined"?t.restitution:-1}};tc.idCounter=0;var zb=new S,Hb=new S,kb=new S,Vb=new S,Gb=new S,Wb=new S,qb=new S,Xb=new S,Yb=new S,Zb=new S,$b=new S;var jb=new S,Jb=new S;new S;new S;new S;var Kb=new S,Qb=new S,tw=new S;new Pn;new S;var ew=new S,nw=new S,iw=[new S(1,0,0),new S(0,1,0),new S(0,0,1)],sw=new S;var rw=new S,ow=new S,aw=new S;var cw=new S,lw=new S,hw=new S,uw=new S;var dw=new S,fw=new S,pw=new S;var mw=new S,gw=new S;var xw=new S,vw=new S,yw=new S,_w=new S,Mw=new S,bw=new S,ww=new S,ec=class extends Ya{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],c=[],l=[],h=[],d=Math.cos,u=Math.sin;o.push(new S(-e*u(0),-n*.5,e*d(0))),l.push(0),o.push(new S(-t*u(0),n*.5,t*d(0))),h.push(1);for(let m=0;m<r;m++){let v=2*Math.PI/r*(m+1),g=2*Math.PI/r*(m+.5);m<r-1?(o.push(new S(-e*u(v),-n*.5,e*d(v))),l.push(2*m+2),o.push(new S(-t*u(v),n*.5,t*d(v))),h.push(2*m+3),c.push([2*m,2*m+1,2*m+3,2*m+2])):c.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new S(-u(g),0,d(g)))}c.push(l),a.push(new S(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=Tt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var nc=class extends Tt{constructor(){super({type:Tt.types.PLANE}),this.worldNormal=new S,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new S),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){gi.set(0,0,1),e.vmult(gi,gi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),gi.x===1?i.x=t.x:gi.x===-1&&(n.x=t.x),gi.y===1?i.y=t.y:gi.y===-1&&(n.y=t.y),gi.z===1?i.z=t.z:gi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},gi=new S;var Ew=new S,Sw=new S,Tw=new S,Aw=new S,Rw=new S,Cw=new S,Pw=new S,Iw=new S,Lw=new S;var Nw=new S,Dw=new vn;var Fw=new S,Uw=new vn,Bw=new S,Ow=new S,zw=new S,Hw=new S,kw=new S,Vw=new S,Gw=new S,Ww=new vn,qw=new S,Xw=new he,Yw=new vn,ph=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},mh=class extends ph{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,d,u,f,m,v,g;if(a!==0)for(let _=0;_!==l;_++)c[_].updateSolveMassProperties();let p=lM,y=hM,x=cM;p.length=a,y.length=a,x.length=a;for(let _=0;_!==a;_++){let E=o[_];x[_]=0,y[_]=E.computeB(h),p[_]=1/E.computeC()}if(a!==0){for(let b=0;b!==l;b++){let w=c[b],R=w.vlambda,N=w.wlambda;R.set(0,0,0),N.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let b=0;b!==a;b++){let w=o[b];d=y[b],u=p[b],g=x[b],v=w.computeGWlambda(),f=u*(d-v-w.eps*g),g+f<w.minForce?f=w.minForce-g:g+f>w.maxForce&&(f=w.maxForce-g),x[b]+=f,m+=f>0?f:-f,w.addToWlambda(f)}if(m*m<r)break}for(let b=0;b!==l;b++){let w=c[b],R=w.velocity,N=w.angularVelocity;w.vlambda.vmul(w.linearFactor,w.vlambda),R.vadd(w.vlambda,R),w.wlambda.vmul(w.angularFactor,w.wlambda),N.vadd(w.wlambda,N)}let _=o.length,E=1/h;for(;_--;)o[_].multiplier=x[_]*E}return n}},cM=[],lM=[],hM=[];var Zw=Gt.STATIC;var gh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},xh=class extends gh{constructor(){super(...arguments),this.type=S}constructObject(){return new S}},ve={sphereSphere:Tt.types.SPHERE,spherePlane:Tt.types.SPHERE|Tt.types.PLANE,boxBox:Tt.types.BOX|Tt.types.BOX,sphereBox:Tt.types.SPHERE|Tt.types.BOX,planeBox:Tt.types.PLANE|Tt.types.BOX,convexConvex:Tt.types.CONVEXPOLYHEDRON,sphereConvex:Tt.types.SPHERE|Tt.types.CONVEXPOLYHEDRON,planeConvex:Tt.types.PLANE|Tt.types.CONVEXPOLYHEDRON,boxConvex:Tt.types.BOX|Tt.types.CONVEXPOLYHEDRON,sphereHeightfield:Tt.types.SPHERE|Tt.types.HEIGHTFIELD,boxHeightfield:Tt.types.BOX|Tt.types.HEIGHTFIELD,convexHeightfield:Tt.types.CONVEXPOLYHEDRON|Tt.types.HEIGHTFIELD,sphereParticle:Tt.types.PARTICLE|Tt.types.SPHERE,planeParticle:Tt.types.PLANE|Tt.types.PARTICLE,boxParticle:Tt.types.BOX|Tt.types.PARTICLE,convexParticle:Tt.types.PARTICLE|Tt.types.CONVEXPOLYHEDRON,cylinderCylinder:Tt.types.CYLINDER,sphereCylinder:Tt.types.SPHERE|Tt.types.CYLINDER,planeCylinder:Tt.types.PLANE|Tt.types.CYLINDER,boxCylinder:Tt.types.BOX|Tt.types.CYLINDER,convexCylinder:Tt.types.CONVEXPOLYHEDRON|Tt.types.CYLINDER,heightfieldCylinder:Tt.types.HEIGHTFIELD|Tt.types.CYLINDER,particleCylinder:Tt.types.PARTICLE|Tt.types.CYLINDER,sphereTrimesh:Tt.types.SPHERE|Tt.types.TRIMESH,planeTrimesh:Tt.types.PLANE|Tt.types.TRIMESH},vh=class{get[ve.sphereSphere](){return this.sphereSphere}get[ve.spherePlane](){return this.spherePlane}get[ve.boxBox](){return this.boxBox}get[ve.sphereBox](){return this.sphereBox}get[ve.planeBox](){return this.planeBox}get[ve.convexConvex](){return this.convexConvex}get[ve.sphereConvex](){return this.sphereConvex}get[ve.planeConvex](){return this.planeConvex}get[ve.boxConvex](){return this.boxConvex}get[ve.sphereHeightfield](){return this.sphereHeightfield}get[ve.boxHeightfield](){return this.boxHeightfield}get[ve.convexHeightfield](){return this.convexHeightfield}get[ve.sphereParticle](){return this.sphereParticle}get[ve.planeParticle](){return this.planeParticle}get[ve.boxParticle](){return this.boxParticle}get[ve.convexParticle](){return this.convexParticle}get[ve.cylinderCylinder](){return this.convexConvex}get[ve.sphereCylinder](){return this.sphereConvex}get[ve.planeCylinder](){return this.planeConvex}get[ve.boxCylinder](){return this.boxConvex}get[ve.convexCylinder](){return this.convexConvex}get[ve.heightfieldCylinder](){return this.heightfieldCylinder}get[ve.particleCylinder](){return this.particleCylinder}get[ve.sphereTrimesh](){return this.sphereTrimesh}get[ve.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new xh,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new fh(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,v=m.length?m.pop():new Ka(n,i,u*f),g=m.length?m.pop():new Ka(n,i,u*f);return v.bi=g.bi=n,v.bj=g.bj=i,v.minForce=g.minForce=-u*f,v.maxForce=g.maxForce=u*f,v.ri.copy(t.ri),v.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(v.t,g.t),v.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),v.enabled=g.enabled=t.enabled,e.push(v,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];ys.setZero(),hr.setZero(),ur.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(ys.vadd(e.ni,ys),hr.vadd(e.ri,hr),ur.vadd(e.rj,ur)):(ys.vsub(e.ni,ys),hr.vadd(e.rj,hr),ur.vadd(e.ri,ur));let o=1/t;hr.scale(o,n.ri),ur.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),ys.normalize(),ys.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=fM,l=pM,h=uM,d=dM;for(let u=0,f=t.length;u!==f;u++){let m=t[u],v=e[u],g=null;m.material&&v.material&&(g=n.getContactMaterial(m.material,v.material)||null);let p=m.type&Gt.KINEMATIC&&v.type&Gt.STATIC||m.type&Gt.STATIC&&v.type&Gt.KINEMATIC||m.type&Gt.KINEMATIC&&v.type&Gt.KINEMATIC;for(let y=0;y<m.shapes.length;y++){m.quaternion.mult(m.shapeOrientations[y],c),m.quaternion.vmult(m.shapeOffsets[y],h),h.vadd(m.position,h);let x=m.shapes[y];for(let _=0;_<v.shapes.length;_++){v.quaternion.mult(v.shapeOrientations[_],l),v.quaternion.vmult(v.shapeOffsets[_],d),d.vadd(v.position,d);let E=v.shapes[_];if(!(x.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&x.collisionFilterGroup)||h.distanceTo(d)>x.boundingSphereRadius+E.boundingSphereRadius)continue;let b=null;x.material&&E.material&&(b=n.getContactMaterial(x.material,E.material)||null),this.currentContactMaterial=b||g||n.defaultContactMaterial;let w=x.type|E.type,R=this[w];if(R){let N=!1;x.type<E.type?N=R.call(this,x,E,h,d,c,l,m,v,x,E,p):N=R.call(this,E,x,d,h,l,c,v,m,x,E,p),N&&p&&(n.shapeOverlapKeeper.set(x.id,E.id),n.bodyOverlapKeeper.set(m.id,v.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,d){let u=this.createContactEquation(a,c,t,e,l,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Ga),u.ni.scale(u.ni.dot(Ga),Pf),Ga.vsub(Pf,u.rj),-Ga.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,m=u.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(c.position,m),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,d)}sphereBox(t,e,n,i,r,o,a,c,l,h,d){let u=this.v3pool,f=HM;n.vsub(i,Wa),e.getSideNormals(f,o);let m=t.radius,v=!1,g=VM,p=GM,y=WM,x=null,_=0,E=0,b=0,w=null;for(let D=0,G=f.length;D!==G&&v===!1;D++){let H=BM;H.copy(f[D]);let k=H.length();H.normalize();let et=Wa.dot(H);if(et<k+m&&et>0){let nt=OM,J=zM;nt.copy(f[(D+1)%3]),J.copy(f[(D+2)%3]);let Pt=nt.length(),X=J.length();nt.normalize(),J.normalize();let rt=Wa.dot(nt),yt=Wa.dot(J);if(rt<Pt&&rt>-Pt&&yt<X&&yt>-X){let At=Math.abs(et-k-m);if((w===null||At<w)&&(w=At,E=rt,b=yt,x=k,g.copy(H),p.copy(nt),y.copy(J),_++,d))return!0}}}if(_){v=!0;let D=this.createContactEquation(a,c,t,e,l,h);g.scale(-m,D.ri),D.ni.copy(g),D.ni.negate(D.ni),g.scale(x,g),p.scale(E,p),g.vadd(p,g),y.scale(b,y),g.vadd(y,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(i,D.rj),D.rj.vsub(c.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let R=u.get(),N=kM;for(let D=0;D!==2&&!v;D++)for(let G=0;G!==2&&!v;G++)for(let H=0;H!==2&&!v;H++)if(R.set(0,0,0),D?R.vadd(f[0],R):R.vsub(f[0],R),G?R.vadd(f[1],R):R.vsub(f[1],R),H?R.vadd(f[2],R):R.vsub(f[2],R),i.vadd(R,N),N.vsub(n,N),N.lengthSquared()<m*m){if(d)return!0;v=!0;let k=this.createContactEquation(a,c,t,e,l,h);k.ri.copy(N),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(m,k.ri),k.rj.copy(R),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.vadd(i,k.rj),k.rj.vsub(c.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}u.release(R),R=null;let M=u.get(),A=u.get(),O=u.get(),F=u.get(),P=u.get(),B=f.length;for(let D=0;D!==B&&!v;D++)for(let G=0;G!==B&&!v;G++)if(D%3!==G%3){f[G].cross(f[D],M),M.normalize(),f[D].vadd(f[G],A),O.copy(n),O.vsub(A,O),O.vsub(i,O);let H=O.dot(M);M.scale(H,F);let k=0;for(;k===D%3||k===G%3;)k++;P.copy(n),P.vsub(F,P),P.vsub(A,P),P.vsub(i,P);let et=Math.abs(H),nt=P.length();if(et<f[k].length()&&nt<m){if(d)return!0;v=!0;let J=this.createContactEquation(a,c,t,e,l,h);A.vadd(F,J.rj),J.rj.copy(J.rj),P.negate(J.ni),J.ni.normalize(),J.ri.copy(J.rj),J.ri.vadd(i,J.ri),J.ri.vsub(n,J.ri),J.ri.normalize(),J.ri.scale(m,J.ri),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(c.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}}u.release(M,A,O,F,P)}planeBox(t,e,n,i,r,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,d)}convexConvex(t,e,n,i,r,o,a,c,l,h,d,u,f){let m=r1;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,u,f)){let v=[],g=o1;t.clipAgainstHull(n,r,e,i,o,m,-100,100,v);let p=0;for(let y=0;y!==v.length;y++){if(d)return!0;let x=this.createContactEquation(a,c,t,e,l,h),_=x.ri,E=x.rj;m.negate(x.ni),v[y].normal.negate(g),g.scale(v[y].depth,g),v[y].point.vadd(g,_),E.copy(v[y].point),_.vsub(n,_),E.vsub(i,E),_.vadd(n,_),_.vsub(a.position,_),E.vadd(i,E),E.vsub(c.position,E),this.result.push(x),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,d){let u=this.v3pool;n.vsub(i,qM);let f=e.faceNormals,m=e.faces,v=e.vertices,g=t.radius,p=!1;for(let y=0;y!==v.length;y++){let x=v[y],_=$M;o.vmult(x,_),i.vadd(_,_);let E=ZM;if(_.vsub(n,E),E.lengthSquared()<g*g){if(d)return!0;p=!0;let b=this.createContactEquation(a,c,t,e,l,h);b.ri.copy(E),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(g,b.ri),_.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(c.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let y=0,x=m.length;y!==x&&p===!1;y++){let _=f[y],E=m[y],b=jM;o.vmult(_,b);let w=JM;o.vmult(v[E[0]],w),w.vadd(i,w);let R=KM;b.scale(-g,R),n.vadd(R,R);let N=QM;R.vsub(w,N);let M=N.dot(b),A=t1;if(n.vsub(w,A),M<0&&A.dot(b)>0){let O=[];for(let F=0,P=E.length;F!==P;F++){let B=u.get();o.vmult(v[E[F]],B),i.vadd(B,B),O.push(B)}if(UM(O,b,n)){if(d)return!0;p=!0;let F=this.createContactEquation(a,c,t,e,l,h);b.scale(-g,F.ri),b.negate(F.ni);let P=u.get();b.scale(-M,P);let B=u.get();b.scale(-g,B),n.vsub(i,F.rj),F.rj.vadd(B,F.rj),F.rj.vadd(P,F.rj),F.rj.vadd(i,F.rj),F.rj.vsub(c.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),u.release(P),u.release(B),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let D=0,G=O.length;D!==G;D++)u.release(O[D]);return}else for(let F=0;F!==E.length;F++){let P=u.get(),B=u.get();o.vmult(v[E[(F+1)%E.length]],P),o.vmult(v[E[(F+2)%E.length]],B),i.vadd(P,P),i.vadd(B,B);let D=XM;B.vsub(P,D);let G=YM;D.unit(G);let H=u.get(),k=u.get();n.vsub(P,k);let et=k.dot(G);G.scale(et,H),H.vadd(P,H);let nt=u.get();if(H.vsub(n,nt),et>0&&et*et<D.lengthSquared()&&nt.lengthSquared()<g*g){if(d)return!0;let J=this.createContactEquation(a,c,t,e,l,h);H.vsub(i,J.rj),H.vsub(n,J.ni),J.ni.normalize(),J.ni.scale(g,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(c.position,J.rj),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult);for(let Pt=0,X=O.length;Pt!==X;Pt++)u.release(O[Pt]);u.release(P),u.release(B),u.release(H),u.release(nt),u.release(k);return}u.release(P),u.release(B),u.release(H),u.release(nt),u.release(k)}for(let F=0,P=O.length;F!==P;F++)u.release(O[F])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,d){let u=e1,f=n1;f.set(0,0,1),r.vmult(f,f);let m=0,v=i1;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,v),f.dot(v)<=0){if(d)return!0;let y=this.createContactEquation(a,c,t,e,l,h),x=s1;f.scale(f.dot(v),x),u.vsub(x,x),x.vsub(n,y.ri),y.ni.copy(f),u.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,d){let u=e.data,f=t.radius,m=e.elementSize,v=v1,g=x1;he.pointToLocalFrame(i,o,n,g);let p=Math.floor((g.x-f)/m)-1,y=Math.ceil((g.x+f)/m)+1,x=Math.floor((g.y-f)/m)-1,_=Math.ceil((g.y+f)/m)+1;if(y<0||_<0||p>u.length||x>u[0].length)return;p<0&&(p=0),y<0&&(y=0),x<0&&(x=0),_<0&&(_=0),p>=u.length&&(p=u.length-1),y>=u.length&&(y=u.length-1),_>=u[0].length&&(_=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);let E=[];e.getRectMinMax(p,x,y,_,E);let b=E[0],w=E[1];if(g.z-f>w||g.z+f<b)return;let R=this.result;for(let N=p;N<y;N++)for(let M=x;M<_;M++){let A=R.length,O=!1;if(e.getConvexTrianglePillar(N,M,!1),he.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,v,r,o,a,c,t,e,d)),d&&O||(e.getConvexTrianglePillar(N,M,!0),he.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,v,r,o,a,c,t,e,d)),d&&O))return!0;if(R.length-A>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,d){let u=e.data,f=e.elementSize,m=t.boundingSphereRadius,v=m1,g=g1,p=p1;he.pointToLocalFrame(i,o,n,p);let y=Math.floor((p.x-m)/f)-1,x=Math.ceil((p.x+m)/f)+1,_=Math.floor((p.y-m)/f)-1,E=Math.ceil((p.y+m)/f)+1;if(x<0||E<0||y>u.length||_>u[0].length)return;y<0&&(y=0),x<0&&(x=0),_<0&&(_=0),E<0&&(E=0),y>=u.length&&(y=u.length-1),x>=u.length&&(x=u.length-1),E>=u[0].length&&(E=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let b=[];e.getRectMinMax(y,_,x,E,b);let w=b[0],R=b[1];if(!(p.z-m>R||p.z+m<w))for(let N=y;N<x;N++)for(let M=_;M<E;M++){let A=!1;if(e.getConvexTrianglePillar(N,M,!1),he.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,v,r,o,a,c,null,null,d,g,null)),d&&A||(e.getConvexTrianglePillar(N,M,!0),he.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,v,r,o,a,c,null,null,d,g,null)),d&&A))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,d){let u=h1;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let m=this.createContactEquation(c,a,e,t,l,h);u.normalize(),m.rj.copy(u),m.rj.scale(t.radius,m.rj),m.ni.copy(u),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,d){let u=a1;u.set(0,0,1),a.quaternion.vmult(u,u);let f=c1;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let v=this.createContactEquation(c,a,e,t,l,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);let g=l1;u.scale(u.dot(i),g),i.vsub(g,g),v.rj.copy(g),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,d)}convexParticle(t,e,n,i,r,o,a,c,l,h,d){let u=-1,f=d1,m=f1,v=null,g=u1;if(g.copy(i),g.vsub(n,g),r.conjugate(If),If.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,y=t.faces.length;p!==y;p++){let x=[t.worldVertices[t.faces[p][0]]],_=t.worldFaceNormals[p];i.vsub(x[0],Lf);let E=-_.dot(Lf);if(v===null||Math.abs(E)<Math.abs(v)){if(d)return!0;v=E,u=p,f.copy(_)}}if(u!==-1){let p=this.createContactEquation(c,a,e,t,l,h);f.scale(v,m),m.vadd(i,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);let y=p.ri,x=p.rj;y.vadd(i,y),y.vsub(c.position,y),x.vadd(n,x),x.vsub(a.position,x),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,d){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,d)}particleCylinder(t,e,n,i,r,o,a,c,l,h,d){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,d)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,d){let u=bM,f=wM,m=EM,v=SM,g=TM,p=AM,y=IM,x=MM,_=yM,E=LM;he.pointToLocalFrame(i,o,n,g);let b=t.radius;y.lowerBound.set(g.x-b,g.y-b,g.z-b),y.upperBound.set(g.x+b,g.y+b,g.z+b),e.getTrianglesInAABB(y,E);let w=_M,R=t.radius*t.radius;for(let F=0;F<E.length;F++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[E[F]*3+P],w),w.vsub(g,_),_.lengthSquared()<=R){if(x.copy(w),he.pointToWorldFrame(i,o,x,w),w.vsub(n,_),d)return!0;let B=this.createContactEquation(a,c,t,e,l,h);B.ni.copy(_),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(w),B.rj.vsub(c.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let F=0;F<E.length;F++)for(let P=0;P<3;P++){e.getVertex(e.indices[E[F]*3+P],u),e.getVertex(e.indices[E[F]*3+(P+1)%3],f),f.vsub(u,m),g.vsub(f,p);let B=p.dot(m);g.vsub(u,p);let D=p.dot(m);if(D>0&&B<0&&(g.vsub(u,p),v.copy(m),v.normalize(),D=p.dot(v),v.scale(D,p),p.vadd(u,p),p.distanceTo(g)<t.radius)){if(d)return!0;let H=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,H.ni),H.ni.normalize(),H.ni.scale(t.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),he.pointToWorldFrame(i,o,p,p),p.vsub(c.position,H.rj),he.vectorToWorldFrame(o,H.ni,H.ni),he.vectorToWorldFrame(o,H.ri,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}let N=RM,M=CM,A=PM,O=vM;for(let F=0,P=E.length;F!==P;F++){e.getTriangleVertices(E[F],N,M,A),e.getNormal(E[F],O),g.vsub(N,p);let B=p.dot(O);if(O.scale(B,p),g.vsub(p,p),B=p.distanceTo(g),Pn.pointInTriangle(p,N,M,A)&&B<t.radius){if(d)return!0;let D=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),he.pointToWorldFrame(i,o,p,p),p.vsub(c.position,D.rj),he.vectorToWorldFrame(o,D.ni,D.ni),he.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}E.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,d){let u=new S,f=mM;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,u);let v=new S;v.copy(u),he.pointToWorldFrame(i,o,v,u);let g=gM;if(u.vsub(n,g),f.dot(g)<=0){if(d)return!0;let y=this.createContactEquation(a,c,t,e,l,h);y.ni.copy(f);let x=xM;f.scale(g.dot(f),x),u.vsub(x,x),y.ri.copy(x),y.ri.vsub(a.position,y.ri),y.rj.copy(u),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},ys=new S,hr=new S,ur=new S,uM=new S,dM=new S,fM=new rn,pM=new rn,mM=new S,gM=new S,xM=new S,vM=new S,yM=new S;new S;var _M=new S,MM=new S,bM=new S,wM=new S,EM=new S,SM=new S,TM=new S,AM=new S,RM=new S,CM=new S,PM=new S,IM=new vn,LM=[],Ga=new S,Pf=new S,NM=new S,DM=new S,FM=new S;function UM(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=NM;s[(r+1)%i].vsub(o,a);let c=DM;a.cross(t,c);let l=FM;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Wa=new S,BM=new S,OM=new S,zM=new S,HM=[new S,new S,new S,new S,new S,new S],kM=new S,VM=new S,GM=new S,WM=new S,qM=new S,XM=new S,YM=new S,ZM=new S,$M=new S,jM=new S,JM=new S,KM=new S,QM=new S,t1=new S;new S;new S;var e1=new S,n1=new S,i1=new S,s1=new S,r1=new S,o1=new S,a1=new S,c1=new S,l1=new S,h1=new S,If=new rn,u1=new S;new S;var d1=new S,Lf=new S,f1=new S,p1=new S,m1=new S,g1=[0],x1=new S,v1=new S,ic=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||Nf(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||Nf(e,h)}}};function Nf(s,t){s.push((t&4294901760)>>16,t&65535)}var lh=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,yh=class{constructor(){this.data={keys:[]}}get(t,e){let n=lh(t,e);return this.data[n]}set(t,e,n){let i=lh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=lh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},sc=class extends Xa{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new uh,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new mh,this.constraints=[],this.narrowphase=new vh(this),this.collisionMatrix=new qa,this.collisionMatrixPrevious=new qa,this.bodyOverlapKeeper=new ic,this.shapeOverlapKeeper=new ic,this.contactmaterials=[],this.contactMaterialTable=new yh,this.defaultMaterial=new tc("default"),this.defaultContactMaterial=new Qa(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof dr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Pn.ALL,n.from=t,n.to=e,n.callback=i,hh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Pn.ANY,n.from=t,n.to=e,n.result=i,hh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Pn.CLOSEST,n.from=t,n.to=e,n.result=i,hh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Gt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Ue.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Ue.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Ue.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=w1,i=E1,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=Gt.DYNAMIC,u=-1/0,f=this.constraints,m=b1;c.length();let v=c.x,g=c.y,p=c.z,y=0;for(l&&(u=Ue.now()),y=0;y!==r;y++){let F=o[y];if(F.type===d){let P=F.force,B=F.mass;P.x+=B*v,P.y+=B*g,P.z+=B*p}}for(let F=0,P=this.subsystems.length;F!==P;F++)this.subsystems[F].update();l&&(u=Ue.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Ue.now()-u);let x=f.length;for(y=0;y!==x;y++){let F=f[y];if(!F.collideConnected)for(let P=n.length-1;P>=0;P-=1)(F.bodyA===n[P]&&F.bodyB===i[P]||F.bodyB===n[P]&&F.bodyA===i[P])&&(n.splice(P,1),i.splice(P,1))}this.collisionMatrixTick(),l&&(u=Ue.now());let _=M1,E=e.length;for(y=0;y!==E;y++)_.push(e[y]);e.length=0;let b=this.frictionEquations.length;for(y=0;y!==b;y++)m.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,m),l&&(h.narrowphase=Ue.now()-u),l&&(u=Ue.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let w=e.length;for(let F=0;F!==w;F++){let P=e[F],B=P.bi,D=P.bj,G=P.si,H=P.sj,k;if(B.material&&D.material?k=this.getContactMaterial(B.material,D.material)||this.defaultContactMaterial:k=this.defaultContactMaterial,k.friction,B.material&&D.material&&(B.material.friction>=0&&D.material.friction>=0&&B.material.friction*D.material.friction,B.material.restitution>=0&&D.material.restitution>=0&&(P.restitution=B.material.restitution*D.material.restitution)),a.addEquation(P),B.allowSleep&&B.type===Gt.DYNAMIC&&B.sleepState===Gt.SLEEPING&&D.sleepState===Gt.AWAKE&&D.type!==Gt.STATIC){let et=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),nt=D.sleepSpeedLimit**2;et>=nt*2&&(B.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===Gt.DYNAMIC&&D.sleepState===Gt.SLEEPING&&B.sleepState===Gt.AWAKE&&B.type!==Gt.STATIC){let et=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),nt=B.sleepSpeedLimit**2;et>=nt*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,D,!0),this.collisionMatrixPrevious.get(B,D)||(eo.body=D,eo.contact=P,B.dispatchEvent(eo),eo.body=B,D.dispatchEvent(eo)),this.bodyOverlapKeeper.set(B.id,D.id),this.shapeOverlapKeeper.set(G.id,H.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Ue.now()-u,u=Ue.now()),y=0;y!==r;y++){let F=o[y];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(x=f.length,y=0;y!==x;y++){let F=f[y];F.update();for(let P=0,B=F.equations.length;P!==B;P++){let D=F.equations[P];a.addEquation(D)}}a.solve(t,this),l&&(h.solve=Ue.now()-u),a.removeAllEquations();let R=Math.pow;for(y=0;y!==r;y++){let F=o[y];if(F.type&d){let P=R(1-F.linearDamping,t),B=F.velocity;B.scale(P,B);let D=F.angularVelocity;if(D){let G=R(1-F.angularDamping,t);D.scale(G,D)}}}this.dispatchEvent(_1),l&&(u=Ue.now());let M=this.stepnumber%(this.quatNormalizeSkip+1)===0,A=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(t,M,A);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Ue.now()-u),this.stepnumber+=1,this.dispatchEvent(y1);let O=!0;if(this.allowSleep)for(O=!1,y=0;y!==r;y++){let F=o[y];F.sleepTick(this.time),F.sleepState!==Gt.SLEEPING&&(O=!0)}this.hasActiveBodies=O}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(xi,vi),t){for(let r=0,o=xi.length;r<o;r+=2)no.bodyA=this.getBodyById(xi[r]),no.bodyB=this.getBodyById(xi[r+1]),this.dispatchEvent(no);no.bodyA=no.bodyB=null}if(e){for(let r=0,o=vi.length;r<o;r+=2)io.bodyA=this.getBodyById(vi[r]),io.bodyB=this.getBodyById(vi[r+1]),this.dispatchEvent(io);io.bodyA=io.bodyB=null}xi.length=vi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(xi,vi),n){for(let r=0,o=xi.length;r<o;r+=2){let a=this.getShapeById(xi[r]),c=this.getShapeById(xi[r+1]);yi.shapeA=a,yi.shapeB=c,a&&(yi.bodyA=a.body),c&&(yi.bodyB=c.body),this.dispatchEvent(yi)}yi.bodyA=yi.bodyB=yi.shapeA=yi.shapeB=null}if(i){for(let r=0,o=vi.length;r<o;r+=2){let a=this.getShapeById(vi[r]),c=this.getShapeById(vi[r+1]);_i.shapeA=a,_i.shapeB=c,a&&(_i.bodyA=a.body),c&&(_i.bodyB=c.body),this.dispatchEvent(_i)}_i.bodyA=_i.bodyB=_i.shapeA=_i.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new vn;var hh=new Pn,Ue=globalThis.performance||{};if(!Ue.now){let s=Date.now();Ue.timing&&Ue.timing.navigationStart&&(s=Ue.timing.navigationStart),Ue.now=()=>Date.now()-s}new S;var y1={type:"postStep"},_1={type:"preStep"},eo={type:Gt.COLLIDE_EVENT_NAME,body:null,contact:null},M1=[],b1=[],w1=[],E1=[],xi=[],vi=[],no={type:"beginContact",bodyA:null,bodyB:null},io={type:"endContact",bodyA:null,bodyB:null},yi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},_i={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var ro=class{constructor(){this.world=new sc({gravity:new S(0,-9.81,0),allowSleep:!0}),this.world.broadphase=new $a(this.world),this.world.broadphase.axisIndex=2,this.world.solver.iterations=8,this.world.defaultContactMaterial.friction=.45,this.world.defaultContactMaterial.restitution=.22;let t=new Gt({mass:0,shape:new nc});t.position.y=-9,this.waterSlabs=[],t.quaternion.setFromEuler(-Math.PI/2,0,0),this.world.addBody(t);let e=(o,a,c,l)=>{let h=new Gt({mass:0,shape:new Mi(new S(l/2,.5,(a-o)*St/2))});h.position.set(c,-1.5,-(a+o)*St/2),this.world.addBody(h)},n=Ct.entrance-160,i=Ct.landing+70;e(-1500,n,0,900);for(let o of[-1,1])e(n,i,o*228,444);let r=i;for(let o of cn){e(r,o.start,0,900);for(let a of[-1,1])e(o.start,o.end,a*230,440);r=o.end}e(r,Je[Je.length-1][0]+1500,0,900);for(let o=1;o<Je.length;o++){let[a,c]=Je[o-1],[l,h]=Je[o],d=c===h?l-a:40,u=cn.flatMap(f=>[f.start,f.enter,f.leave,f.end,...Array.from({length:7},(m,v)=>f.start+(f.enter-f.start)*(v+1)/8),...Array.from({length:7},(m,v)=>f.leave+(f.end-f.leave)*(v+1)/8)]).concat(ki.flatMap(f=>[f.at-f.halfLength,f.at+f.halfLength])).filter(f=>f>a&&f<l);for(let f=a;f<l;){let m=Math.min(f+d,l,...u.filter(b=>b>f)),v=(m-f)*St,g=ce(f),p=ce(m),y=-Math.atan2(p.x-g.x,g.z-p.z),x=ki.find(b=>f>=b.at-b.halfLength&&m<=b.at+b.halfLength);if(x){let b=Ct.lane*Vt,w=Ct.halfWidth,R=[[-6.3,b-w],[b+w,6.3]];x.at===Ct.outlet&&R.push([b-w,b+w]);for(let[N,M]of R){let A=new Gt({mass:0,shape:new Mi(new S((M-N)/2,.15,v/2))});A.position.set((N+M)/2,-.15,-(f+m)*St/2),this.world.addBody(A),N===b-w&&(this.hatch=A)}f=m;continue}let _=new Gt({mass:0,shape:new Mi(new S(6.3,.15,Math.hypot(p.x-g.x,p.z-g.z)/2+.04))});_.position.set((g.x+p.x)/2,-.15,(g.z+p.z)/2),_.quaternion.setFromEuler(0,y,0),this.world.addBody(_);let E=cn.find(b=>f>=b.start&&m<=b.end);E&&this.waterSlabs.push({slab:_,slot:E,from:f,to:m,yaw:y}),f=m}}for(let[o,a]of An)for(let c of[-1,1]){let l=new Gt({mass:0,shape:new Mi(new S(.3,1.6,(a-o)*St/2))});l.position.set(c*7.1,1.6,-(o+a)*St/2),this.world.addBody(l)}this.obstacles=[],this.bodies=Array.from({length:Ia},()=>{let o=new Gt({mass:0,linearDamping:.16,angularDamping:.25,sleepSpeedLimit:.22,sleepTimeLimit:1});return this.world.addBody(o),o});for(let o of this.world.bodies)o.aabbNeedsUpdate=!0}reset(t=this.obstacles,e=this.waters||[]){if(this.setHatch(0),t.length!==this.bodies.length)throw new Error("障碍布局与物理对象数量不一致");this.obstacles=t,this.waters=e;for(let{slab:n,slot:i,from:r,to:o,yaw:a}of this.waterSlabs){let c=e.some(d=>d.start===i.start)?Hn:0,l=Vi(i,r,c),h=Vi(i,o,c);n.position.y=-.15+(l+h)/2,n.quaternion.setFromEuler(Math.atan2(h-l,(o-r)*St),a,0,"YXZ"),n.aabbNeedsUpdate=!0}this.stepRemainder=0,this.bodies.forEach((n,i)=>{let r=t[i];n.obstacleKind!==!!r.big&&(n.shapes.length&&n.removeShape(n.shapes[0]),n.addShape(r.big?new Mi(new S(1.2,.75,.425)):new ec(.6,.7,1.3,12)),n.obstacleKind=!!r.big),n.mass=0,n.type=Gt.STATIC,n.updateMassProperties();let o=ce(r.at,r.lane*Vt),a=e.some(c=>r.at>=c.enter&&r.at<=c.leave);n.position.set(o.x,(r.big?.75:.65)-(a?Hn:0),o.z),n.quaternion.setFromEuler(0,Re(r.at),0),n.previousPosition.copy(n.position),n.interpolatedPosition.copy(n.position),n.previousQuaternion.copy(n.quaternion),n.interpolatedQuaternion.copy(n.quaternion),n.velocity.setZero(),n.angularVelocity.setZero(),n.force.setZero(),n.torque.setZero(),n.aabbNeedsUpdate=!0,n.sleep()}),this.world.broadphase.dirty=!0}setHatch(t){let e=Ct.lane*Vt+t*(2*Ct.halfWidth+.08);this.hatch.position.x!==e&&(this.hatch.position.x=e,this.hatch.aabbNeedsUpdate=!0,this.world.broadphase.dirty=!0)}hit(t,e,n){let i=this.bodies[t];if(i.mass>0)return;let r=this.obstacles[t],o=r.lane<e?-1:1,a=Ut(n/165,.5,1.7);i.type=Gt.DYNAMIC,i.mass=r.big?12:5,i.updateMassProperties(),i.wakeUp(),i.applyImpulse(new S(o*i.mass*3.8*a,i.mass*3,-i.mass*10*a),new S(-o*.22,.3,.3)),this.world.broadphase.dirty=!0}update(t){if(t>0&&this.bodies.some(e=>e.mass>0&&e.sleepState!==Gt.SLEEPING)){let e=.016666666666666666;for(this.stepRemainder+=Math.min(t,e*4);this.stepRemainder+1e-10>=e;)this.world.step(e),this.stepRemainder=Math.max(0,this.stepRemainder-e)}}};var oo=class{reset(t){var n,i,r,o;let e=Math.min(t.progress+ae,ee);this.x=Rn(e-35)+t.lane*Vt*.16,this.lookDistance=18,this.lookX=Rn(e+this.lookDistance/St),this.distance=9.5,this.elevation=(o=(r=(n=t.waterPose)==null?void 0:n.height)!=null?r:(i=t.flightPose)==null?void 0:i.height)!=null?o:0,this.airBlend=0,this.followTurn(e,t.lane)}update(t,e){var l,h,d,u,f,m;let n=Math.min(t.progress+ae,ee),i=Ut((t.speed-165)/140,0,1),r=1-Math.exp(-6*e),o=1-Math.exp(-5*e),a=1-Math.exp(-3*e),c=(l=t.events)!=null&&l.railPose?t.events.railPose.height*.45:(f=(u=(h=t.waterPose)==null?void 0:h.height)!=null?u:(d=t.flightPose)==null?void 0:d.height)!=null?f:0;this.elevation+=(c-this.elevation)*(1-Math.exp(-9*e)),this.airBlend+=((((m=t.flightPose)==null?void 0:m.deploy)||0)-this.airBlend)*r,this.x+=(Rn(n-35)+t.lane*Vt*.16-this.x)*r,this.lookDistance+=(18+i*3-this.lookDistance)*a,this.lookX+=(Rn(n+this.lookDistance/St)+t.lane*Vt*.08-this.lookX)*o,this.distance+=(9.5+i*.7+this.airBlend*3-this.distance)*a,this.followTurn(n,t.lane)}followTurn(t,e){if(this.z=-t*St+this.distance,this.lookZ=-t*St-this.lookDistance,t<Jt.start-210)return;let n=ce(t,e*Vt*.16),i=Re(t-12),r=ce(t+this.lookDistance/St,e*Vt*.08);this.x=n.x+Math.sin(i)*this.distance,this.z=n.z+Math.cos(i)*this.distance,this.lookX=r.x,this.lookZ=r.z}};var fr=[{world:Ct.landing+25,label:"出水汇合"},{world:Jt.end,label:"发卡弯出口"}],Gf=100,T1=di*1e3/Gf+2,kf=4;function Vf(s){if(!s||!Number.isInteger(s.seed)||s.seed<0||s.seed>4294967295||!Number.isFinite(s.time)||s.time<=0||s.time>di||!Array.isArray(s.splits)||s.splits.length!==fr.length||!s.splits.every((e,n)=>Number.isFinite(e)&&e>0&&e<=s.time&&(!n||e>s.splits[n-1])))return!1;let t=s.frames;return!Array.isArray(t)||t.length<2||t.length>T1?!1:t.every((e,n)=>Array.isArray(e)&&e.length===8&&e.every(Number.isSafeInteger)&&(n?e[0]>t[n-1][0]:e[0]===0)&&e[1]>=ae&&e[1]<=ee&&Math.abs(e[2])<=1e3&&Math.abs(e[3])<=3e3&&Math.abs(e[4])<=8e3&&Math.abs(e[5])<=8e3&&Math.abs(e[6])<=8e3&&e[7]>=0&&e[7]<=1e3)&&t[0][1]===ae&&t[t.length-1][1]===ee&&t[t.length-1][0]===Math.round(s.time*1e3)}var rc=class{constructor(t){this.storage=t,this.records=new Map}recordsFor(t){let e="raceGhost1_"+Wr+"_"+t;if(!this.records.has(e)){let n;try{n=this.storage.getStorageSync(e)}catch(i){}this.records.set(e,Array.isArray(n)?n.slice(0,kf).filter(Vf):[])}return this.records.get(e)}start(t,e){return new wh(t,e,this.recordsFor(t).find(n=>n.seed===e))}save(t,e){let n={seed:t.seed,time:e,frames:t.frames,splits:t.splits};if(t.best&&e>=t.best.time||!Vf(n))return;let i=[n,...this.recordsFor(t.mode).filter(o=>o.seed!==n.seed)].slice(0,kf),r="raceGhost1_"+Wr+"_"+t.mode;this.records.set(r,i);try{this.storage.setStorageSync(r,i)}catch(o){}}},wh=class{constructor(t,e,n){this.mode=t,this.seed=e,this.best=n,this.frames=[[0,ae,0,0,0,0,0,0]],this.splits=[],this.noticeUntil=0,this.cursor=0}update(t,e,n,i){var d,u;for(let f=this.splits.length;f<fr.length;f++){let m=fr[f].world;if(e>=m||n<m)break;this.splits.push(i+(t.elapsed-i)*(m-e)/(n-e)),this.noticeUntil=t.elapsed+2.8}let r=Math.round(t.elapsed*1e3),o=this.frames[this.frames.length-1];if(r<=o[0]||r-o[0]<Gf&&n<ee)return;let a=t.events.railPose,c=t.subPose||a||t.waterPose||t.flightPose,l=c.height,h=c.pitch;if(!t.flight&&!t.dive&&!a&&!t.waterPose){let f=t.flights.find(m=>n<m.at&&n>m.at-100);f&&(l=.03+(1-(f.at-n)/100)*(1.45-.03),h=Math.atan((1.45-.03)/10))}this.frames.push([r,Math.round(Math.min(n,ee)),Math.round(t.lane*1e3),Math.round(l*100),Math.round(h*1e3),Math.round(((d=a==null?void 0:a.yaw)!=null?d:t.motion.steerYaw)*1e3),Math.round(((u=a==null?void 0:a.roll)!=null?u:t.motion.roll.position)*1e3),Math.round(t.flightPose.deploy*1e3)])}ghostAt(t){if(!this.best||t>this.best.time)return null;let e=this.best.frames,n=t*1e3;for(e[this.cursor][0]>n&&(this.cursor=0);this.cursor<e.length-2&&e[this.cursor+1][0]<=n;)this.cursor++;let i=e[this.cursor],r=e[this.cursor+1],o=Ut((n-i[0])/(r[0]-i[0]),0,1),a=h=>i[h]+(r[h]-i[h])*o,c=(r[6]-i[6])/1e3,l=i[6]/1e3+Math.atan2(Math.sin(c),Math.cos(c))*o;return{world:a(1),lane:a(2)/1e3,height:a(3)/100,pitch:a(4)/1e3,yaw:a(5)/1e3,roll:l,wing:a(7)/1e3}}splitText(t){return this.splits[t]==null?"未通过":this.best?Eh(this.splits[t],this.best.splits[t]):(this.splits[t]*fi).toFixed(1)+" 秒"}};function Eh(s,t){let e=Math.round((s-t)*fi*10);return e?(e<0?"快 ":"慢 ")+(Math.abs(e)/10).toFixed(1)+" 秒":"持平"}function Wf(s,t,e,n,i,r,o,a=0){if(!o||i<=85)return;let c=Math.max(0,Math.min(1,(i-85)/200));if(s.lineCap="round",Math.abs(a)>.03){let l=Math.sign(a);for(let h=0;h<4;h++){let d=(n*2+h*.27)%1,u=t*(l>0?.035+d*.22:.965-d*.22),f=e*(.26+.12*h),m=u-l*t*.06,v=s.createLinearGradient(m,f,u,f);v.addColorStop(0,"rgba(244,250,246,0)"),v.addColorStop(1,`rgba(244,250,246,${.36*Math.abs(a)*Math.sin(Math.PI*d)})`),s.strokeStyle=v,s.lineWidth=1.25,s.beginPath(),s.moveTo(m,f+2),s.lineTo(u,f),s.stroke()}}for(let l of[-1,1])for(let h=0;h<7;h++){let d=(n+h*.618+(l>0?.31:0))%1,u=Math.sin(d*Math.PI)**2*c*(.16+r*.1),f=t*(.5+l*(.32+.22*d)),m=e*(.2+h/6*.68)+(d-.5)*(h-3)*e*.035,v=t*(.018+c*.045+r*.018),g=f-l*v,p=m-(m-e*.5)*.09,y=s.createLinearGradient(g,p,f,m);y.addColorStop(0,"rgba(210,248,255,0)"),y.addColorStop(1,`rgba(${r>0?"160,236,249":"240,253,255"},${u})`),s.strokeStyle=y,s.lineWidth=.8+c*.5,s.beginPath(),s.moveTo(g,p),s.lineTo(f,m),s.stroke()}}function qf(){return{outside:!1,active:!1,committed:!1,charge:0,tier:0,released:0}}function Yi(s){s.outside=s.active=!1,s.charge=s.tier=0}function Xf(s,t,e){let n=s.drift;if(t<Jt.start-240||t>Jt.end+75||s.collisionRecovery||s.brake!==null||s.speed<85){Yi(n);return}let i=(t-Jt.start)/(Jt.end-Jt.start);if(i<=.19&&s.lane<-.3&&(n.outside=!0),!n.committed&&n.outside&&i>=-.04&&i<=.43&&s.steer&&s.targetLane>=.25&&(n.committed=n.active=!0),!!n.active){if(!s.steer||s.targetLane<.08){Yi(n);return}s.lane>=.18&&(n.charge+=e),n.tier=n.charge>=.74&&i>=.72?2:n.charge>=.34&&i>=.45?1:0}}function Yf(s){let t=s.drift;if(t.active&&t.tier&&s.state==="race"&&s.brake===null&&!s.collisionRecovery){t.released=t.tier;let e=t.tier===2?2:1.2;s.boost<e&&(s.boost=e,s.boostSource="drift"),s.music.playCue()}Yi(t)}function Zf(s,t){return t<Jt.start-350||t>Jt.end+75?null:s.active?s.tier===2?"金色火花 · 现在松手强力冲刺":s.tier===1?"蓝色火花 · 松手冲刺或继续蓄力":"保持右侧弯心 · 等待火花":s.released?s.released===2?"完美漂移 · 出弯冲刺":"漂移成功 · 出弯冲刺":s.outside&&!s.committed?"向右拖进弯心 · 按住方向":t<Jt.start+80?"前方右发卡弯 · 靠左入弯":"右发卡弯 · 沿路缘回转"}var wt=Te.getContext("2d"),$f=[{mode:"simple",top:.48,name:"简单模式",hint:"左右驾驶 · 自动加速",colors:["#ffe891","#ffc34e","#493b35"]},{mode:"advanced",top:.71,name:"复杂模式",hint:"手动油门刹车 · 点按氮气",colors:["#b0f1cf","#6dd0aa","#244c4a"]}],R1={nitro:"氮气",draft:"尾流",drift:"漂移",fruit:"加速"};function ao(s){return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function pr(s,t,e,n,i,r){wt.fillStyle=r,wt.beginPath(),wt.moveTo(s+i,t),wt.arcTo(s+e,t,s+e,t+n,i),wt.arcTo(s+e,t+n,s,t+n,i),wt.arcTo(s,t+n,s,t,i),wt.arcTo(s,t,s+e,t,i),wt.fill()}function Xe(s,t,e,n,i,r,o=r){let a=wt.createLinearGradient(s,t,s,t+n);a.addColorStop(0,r),a.addColorStop(1,o),wt.save(),wt.shadowColor="#16364b66",wt.shadowBlur=18,wt.shadowOffsetY=6,pr(s,t,e,n,i,a),wt.restore()}function le(s,t,e,n,i="#fff",r="center"){wt.fillStyle=i,wt.font=`bold ${n}px sans-serif`,wt.textAlign=r,wt.textBaseline="middle",wt.fillText(s,t,e)}var co=class{constructor({manual:t=!1,renderer:e,audioBase:n=""}={}){this.manual=t,this.state="menu",this.mode="simple",this.music=new xr(n),this.scene=new Kr({renderer:e}),this.motion=new Qr,this.physics=new ro,this.cameraRig=new oo,this.replayLibrary=new rc(wx),this.last=0,this.hidden=!1,this.startState(),t||this.bindEvents()}bindEvents(){var t;wx.onTouchStart(e=>this.touchStart(e)),wx.onTouchMove(e=>this.touchMove(e)),wx.onTouchEnd(e=>this.touchEnd(e)),wx.onTouchCancel(e=>this.touchEnd(e,!0)),wx.onHide(()=>{this.hidden=!0,this.clearControls(),this.music.stop()}),wx.onShow(()=>{this.hidden=!1,this.last=0,this.state==="race"&&this.music.start()}),wx.onWindowResize&&wx.onWindowResize(({windowWidth:e,windowHeight:n})=>{this.resize(e,n)}),(t=this.scene.renderer)==null||t.domElement.addEventListener("webglcontextrestored",()=>{this.renderedState=null}),requestAnimationFrame(e=>this.loop(e))}resize(t,e){this.scene.resize(t,e),this.renderedState=null,this.clearControls()}clearControls(){this.steer=this.gas=this.brake=null,Yi(this.drift)}startState(t=tf(this.seed)){this.renderedState=null,this.seed=t>>>0,this.replay=this.replayLibrary.start(this.mode,this.seed);let e=ef(this.seed);this.events=$d(this.seed),this.obstacles=e.obstacles.map(n=>({...n,hit:!1})),this.gates=e.gates,this.flights=e.flights,this.waters=e.waters,this.waterPose=null,this.dive=null,this.subPose=null,this.hatchOpen=0,this.recovered=!1,this.wheelDistance=0,this.windPhase=0,this.flight=null,this.flightPose=Yn(null,0),this.timedOut=!1,this.progress=0,this.elapsed=0,this.lane=0,this.targetLane=0,this.speed=this.mode==="simple"?an.simple:0,this.motion.reset(this.speed),this.physics.reset(this.obstacles,this.waters),this.scene.resetLayout(this.obstacles,this.gates,this.waters),this.cameraRig.reset(this),this.boost=0,this.boostSource=null,this.nitroCharges=0,this.rivals=mf(this.mode),this.place=this.rivals.length+1,this.draft={target:null,charge:0},this.draftBoosts=0,this.drift=qf(),this.bump=0,this.collisionRecovery=null,this.jump=0,this.rampsUsed=pi.map(()=>!1),this.gatesDone=ui.map(()=>!1),this.gateFeedback=null,this.fruitHits=0,this.collisions=0,this.best=null,this.steer=null,this.gas=null,this.brake=null}touchStart(t){let e=Te.width,n=Te.height,i=!1;for(let r of t.changedTouches){if(this.state!=="race"){let o;if(this.state==="menu"){let a=$f.find(u=>r.clientY>=n*u.top&&r.clientY<=n*u.top+this.modeRowHeight(n,u.top));if(!a)return;let{left:c,right:l,latest:h}=this.modeButtons(a.mode),d=r.clientX/e;if(h&&d>=.57&&d<=.755)o=h.seed;else if(d<c||d>l)return;this.mode=a.mode}else{let{top:a,height:c}=this.resultButtons(n);if(r.clientY<a||r.clientY>a+c)return;let l=r.clientX/e;if(l>=.6&&l<=.765){this.music.stop(),this.state="menu",this.startState();return}if(l>=.415&&l<=.585)o=this.seed;else if(l<.235||l>.4)return}this.startState(o),this.state="race",this.music.start();return}if(this.mode==="advanced"&&r.clientX>e*.73){let o=Math.min(8,n*.025),a=r.clientX>=e*.79-o&&r.clientX<=e*.97+o;a&&r.clientY>=n*.27-o&&r.clientY<=n*.42+o?i=!0:a&&r.clientY>=n*.49-o&&r.clientY<=n*.66+o?this.gas=r.identifier:a&&r.clientY>=n*.72-o&&r.clientY<=n*.89+o&&(this.brake=r.identifier,Yi(this.drift))}else!this.steer&&!this.events.onRail&&(!this.dive||this.dive.canSteer)&&(this.steer={id:r.identifier,x:r.clientX,lane:this.targetLane})}i&&this.useNitro()}canUseNitro(){return this.mode==="advanced"&&this.nitroCharges>0&&this.brake===null&&!this.events.onRail&&!this.dive&&!this.collisionRecovery&&(this.boost<=0||this.boostSource==="nitro")}useNitro(){this.state!=="race"||!this.canUseNitro()||(this.nitroCharges--,this.boost+=vs/Hi,this.boostSource="nitro",this.music.playCue())}touchMove(t){if(!(!this.steer||this.state!=="race")){for(let e of t.touches)if(e.identifier===this.steer.id){this.targetLane=Ut(this.steer.lane+(e.clientX-this.steer.x)/(Te.width*.26),-.82,.82);break}}}touchEnd(t,e=!1){for(let n of t.changedTouches)this.steer&&n.identifier===this.steer.id&&(e?Yi(this.drift):Yf(this),this.steer=null),n.identifier===this.gas&&(this.gas=null),n.identifier===this.brake&&(this.brake=null)}update(t,e=t){var h,d,u;if(this.state!=="race")return;let n=this.elapsed;t=Math.min(t,Math.max(0,di-this.elapsed)),this.elapsed=Math.min(di,this.elapsed+e),this.gateFeedback&&(this.gateFeedback.time-=t,this.gateFeedback.time<=0&&(this.gateFeedback=null)),this.collisionRecovery&&(this.collisionRecovery.time=Math.max(0,this.collisionRecovery.time-t),this.boost=0,this.collisionRecovery.time<1e-6&&(this.collisionRecovery=null));let i=this.progress+ae,r=t;if(!this.dive){let f=1;this.events.onRail?(this.speed=Ra(i,this.speed,this.events.railPace,t),f=1/this.events.railPose.stretch):(this.speed=Xd(this,t),this.motion.update(this,t),f=Aa(i,this.lane)+.12*rr(i,this.lane)),this.progress+=this.speed*t*f,this.wheelDistance+=this.speed*t*St;let m=Ct.entrance-7;if(!this.flightPose.airborne&&i<m&&this.progress+ae>=m&&Math.abs(this.lane-Ct.lane)*Vt<=Ct.halfWidth-.9){let v=this.progress+ae-m;this.wheelDistance-=v*St,r=v/this.speed,this.dive=Oa(m,this.lane,this.speed),this.steer&&(this.steer.lane+=Ct.lane-this.targetLane),this.targetLane=Ct.lane,this.boost=0,this.motion.reset(this.speed)}}this.dive&&this.updateSubmarine(r),this.boost=Math.max(0,this.boost-t),this.bump=Math.max(0,this.bump-t);let o=this.progress+ae;Xf(this,o,t),this.updateRail(i,o),jd(this.events,i,o,t);let a=this.waters.find(f=>o>=f.start&&o<f.end);this.waterPose=a?La(a,o,this.elapsed):null,this.windPhase+=t*(.32+.38*Ut((this.speed-85)/200,0,1));let c=t;if(this.flights.forEach((f,m)=>{let{at:v}=f;!this.rampsUsed[m]&&this.progress+ae>=v&&(this.rampsUsed[m]=!0,i<=v&&(!this.flight||this.flight.elapsed>=this.flight.recipe.duration)&&(c=(this.progress+ae-v)/Math.max(this.speed,1),this.flight={recipe:f,elapsed:0},this.music.playCue()))}),this.flight){let f=this.flight.elapsed<this.flight.recipe.duration;this.flight.elapsed+=c,this.jump=Math.max(0,this.flight.recipe.duration-this.flight.elapsed),this.flightPose=Yn(this.flight.recipe,this.flight.elapsed,this.speed*St),f&&!this.flightPose.airborne&&(this.motion.land(),this.music.playCue()),this.flight.elapsed>=this.flight.recipe.duration+.85&&(this.flight=null,this.flightPose=Yn(null,0))}else this.jump=0,this.flightPose=Yn(null,0);for(let[f,m]of this.obstacles.entries())!this.dive&&!this.events.onRail&&!m.hit&&this.jump===0&&Math.abs(this.progress+ae-m.at)<20&&Math.abs(this.lane-m.lane)<(m.big?.32:.27)&&(m.hit=!0,this.physics.hit(f,this.lane,this.speed),this.applyImpact(m.big,m.lane));if(!this.dive&&!this.flightPose.airborne){let f=Jd(this.events,this.lane,o,this.elapsed,(h=this.waterPose)==null?void 0:h.boat);f&&!this.events.hits.has(f.id)&&(this.events.hits.add(f.id),this.applyImpact(f.heavy,f.x/Vt,f.name))}let l=o>ee&&o>i?t*Ut((ee-i)/(o-i),0,1):t;this.place=1,this.hatchOpen=((d=this.subPose)==null?void 0:d.hatchOpen)||0;for(let f of this.rivals)gf(f,this,l),this.hatchOpen=Math.max(this.hatchOpen,((u=f.subPose)==null?void 0:u.hatchOpen)||0),f.world>=Math.min(ee,o)&&this.place++;if(this.physics.setHatch(this.hatchOpen),this.physics.update(t),this.gates.forEach((f,m)=>{if(!this.gatesDone[m]&&this.progress+ae>=f.at){this.gatesDone[m]=!0;let v=Math.abs(this.lane-f.lane)<.3,p=this.mode==="advanced"&&this.brake!==null?"brake":this.collisionRecovery?"collision":null;this.gateFeedback={index:m,hit:v,time:1.6,blockedBy:p,fruitName:f.fruit.name},v&&(this.fruitHits++,this.mode==="advanced"?this.nitroCharges=Hi:p||(this.boost=vs,this.boostSource="fruit"),this.music.playCue())}}),xf(this,o,t),this.replay.update(this,i,o,n),this.progress+ae>=ee||this.elapsed>=di){this.timedOut=this.progress+ae<ee,this.timedOut||(this.progress=ee),this.state="finish",this.timedOut||this.replayLibrary.save(this.replay,this.elapsed);let f=`raceBest_${Wr}_${this.mode}`,m;try{m=wx.getStorageSync(f)}catch(v){}if(this.best=typeof m=="number"&&m>0?Math.min(m,this.elapsed):this.elapsed,!this.timedOut&&this.best===this.elapsed)try{wx.setStorageSync(f,this.elapsed)}catch(v){}this.music.stop(),this.music.playCue()}this.cameraRig.update(this,t)}applyImpact(t,e,n){Yi(this.drift);let i=this.speed;this.collisions++,this.bump=.45,this.motion.impact(this.lane>=e?1:-1,this.speed),this.speed=Math.min(this.speed*(t?.18:.3),t?40:65);let r=t?2.6:1.8;this.collisionRecovery={time:r,duration:r,initialSpeed:this.speed,heavy:!!t,label:n,loss:i>0?Math.round((1-this.speed/i)*100):0,cancelledBoost:this.boost>0},this.boost=0,this.gateFeedback=null,this.music.playImpact(),wx.vibrateShort&&wx.vibrateShort({type:"light"})}updateRail(t,e){let n=Lt.mine,i=this.events;if(t<n.start&&e>=n.start&&!this.dive&&!this.flightPose.airborne&&Math.abs(this.lane-n.lane)<.2&&(i.onRail=!0,i.entryLane=this.lane,i.railPace=Ut(this.speed,115,205),this.motion.reset(this.speed),this.steer=null,this.music.playRail()),!i.onRail)return;let r=sn((e-n.start)/32),o=sr(e);i.railPose=o,this.lane=this.targetLane=i.entryLane+(o.lane-i.entryLane)*r,i.railBlend=Yd(e),e>=n.end&&(i.onRail=!1,i.railPose=null,this.motion.reset(this.speed))}updateSubmarine(t){let e=this.dive,n=za(e,this.lane,this.targetLane,t);this.speed=n.speed,this.progress=n.progress-ae,this.lane=n.lane,e.jet&&!this.events.jetUsed&&(this.events.jetUsed=!0,this.music.playCue()),(e.jet||n.phaseAge>=5.85)&&(this.steer=null,this.targetLane=n.lane),this.subPose=n,n.done&&(this.dive=this.subPose=null,this.recovered=!0,this.motion.reset(this.speed))}upcomingGate(){let t=this.progress+ae;return this.gates.find((e,n)=>!this.gatesDone[n]&&e.at>=t&&e.at-t<=Math.max(420,this.speed*2.8))}currentStage(){return Vd(this.progress+ae)}gateNotice(){if(this.state!=="race")return null;if(this.collisionRecovery){let r=this.collisionRecovery;return{phase:"collision",direction:0,positive:!1,title:`${r.label||(r.heavy?"重撞路障":"碰撞减速")}${r.cancelledBoost?" · 加速中断":""}`,detail:`速度 -${r.loss}% · 恢复 ${r.time.toFixed(1)} s`}}if(this.gateFeedback){let r=this.gateFeedback.hit,o=this.gateFeedback.fruitName;if(this.mode==="advanced")return{phase:r?"hit":"miss",direction:0,positive:r,title:r?`${o}命中`:"错过氮气补给",detail:r?"氮气已补给 · 点氮气用一格":"下次对准绿色车道"};let a=this.boost>0&&this.boostSource==="fruit";return{phase:r?"hit":"miss",direction:0,positive:r,title:r?a?"加速成功":`${o}命中`:"错过加速",detail:r?a?`${o}命中 · 加速剩余 ${this.boost.toFixed(1)} s`:this.gateFeedback.blockedBy==="collision"?"碰撞影响 · 本次加速未触发":"刹车优先 · 已取消加速":"下次对准绿色车道"}}let t=this.upcomingGate();if(!t)return null;let e=Math.abs(this.lane-t.lane)<.3,n=t.lane<0?"左侧":t.lane>0?"右侧":"中间",i=Math.ceil((t.at-this.progress-ae)*St);return{phase:"approach",direction:Math.sign(t.lane),positive:e,title:`${e?"保持":"驶入"}${n} · ${t.fruit.name}车道`,detail:`距目标 ${i} m · ${e?"已对准":"沿绿色箭头行驶"}`}}dashboard(){let t=Te.height,e=Math.min(44,t*.12),n=e+14,i=e+72,r=0,o=0,a=50;wt.save(),wt.translate(n,i),wt.scale(e/a,e/a),wt.save(),wt.shadowColor="#14344c88",wt.shadowBlur=15,wt.fillStyle="#16446deb",wt.beginPath(),wt.arc(r,o,a+8,0,Math.PI*2),wt.fill(),wt.restore(),wt.fillStyle="#e8fbff",wt.beginPath(),wt.arc(r,o,a+2,0,Math.PI*2),wt.fill(),wt.fillStyle="#214c73",wt.beginPath(),wt.arc(r,o,a-3,0,Math.PI*2),wt.fill();let c=Math.PI*.75,l=Math.PI*1.5;wt.lineCap="round",wt.lineWidth=7,wt.strokeStyle="#5883a4",wt.beginPath(),wt.arc(r,o,a-11,c,c+l),wt.stroke(),wt.strokeStyle=this.speed>245?"#ff8b55":this.speed>170?"#ffd35d":"#7de2c3",wt.beginPath(),wt.arc(r,o,a-11,c,c+l*Ut(this.speed/320,0,1)),wt.stroke();for(let u=0;u<=8;u++){let f=c+l*u/8;wt.strokeStyle="#d9f1f7",wt.lineWidth=2,wt.beginPath(),wt.moveTo(r+Math.cos(f)*(a-22),o+Math.sin(f)*(a-22)),wt.lineTo(r+Math.cos(f)*(a-17),o+Math.sin(f)*(a-17)),wt.stroke()}let h=c+l*Ut(this.speed/320,0,1);wt.strokeStyle="#ffcf5b",wt.lineWidth=3,wt.beginPath(),wt.moveTo(r,o-5),wt.lineTo(r+Math.cos(h)*(a-25),o+Math.sin(h)*(a-25)),wt.stroke(),wt.fillStyle="#ffcf5b",wt.beginPath(),wt.arc(r,o-5,4,0,Math.PI*2),wt.fill(),le(`${Math.round(this.speed)}`,r,o+4,23,"#fff9d7"),le("km/h",r,o+24,10,"#bfe9f1"),wt.restore();let d=i+e+16;if(this.boost>0){Xe(12,d,132,28,12,"#d9ff9d","#72d872");let u=R1[this.boostSource]||"加速";le(`${u} ${this.boost.toFixed(1)} s`,78,d+14,14,"#24583b")}else if(this.draft.target){let u=this.draft.charge>=Ke.seconds;Xe(12,d,132,31,12,u?"#ffdf87":"#c4f1ff",u?"#ffbd59":"#81cde6"),le(u?"← 变道冲刺 →":"尾流蓄力",78,d+12,14,"#203e55"),pr(23,d+23,110,3,1,"#52788a"),pr(23,d+23,110*this.draft.charge/Ke.seconds,3,1,"#fff5cb")}}hud(){let t=Te.width,e=Te.height;if(this.state==="race"){let a=this.boostSource==="fruit"?(vs-this.boost)/.25:1,c=Ut(Math.min(a,this.boost/.35),0,1);Wf(wt,t,e,this.windPhase,this.speed,c,!0,this.events.windOffset/.42)}let n=Ut(t*.3,162,260);Xe(12,12,n,42,14,"#24597ddd","#173c61dd"),le(`赛段 ${this.currentStage().number}/${xs.length}`,24,27,15,"#fff","left"),le(`第 ${this.place} / ${this.rivals.length+1} 名`,n,27,14,"#fff3ce","right"),pr(24,40,n-24,5,3,"#ffffff66"),pr(24,40,(n-24)*this.progress/ee,5,3,"#ffda65"),Xe(t-106,12,94,42,14,"#24597ddd","#173c61dd");let i=Math.ceil((di-this.elapsed)*fi);if(le(ao(i),t-59,33,21,"#fff6d8"),this.dashboard(),this.state==="race"&&(this.replay.noticeUntil>this.elapsed||this.replay.best&&this.elapsed<2.8)){let a=this.replay.splits.length-1,c=a<0?"淡蓝车影 · 同图最佳":fr[a].label+" · "+this.replay.splitText(a),l=Math.min(212,t*.38);Xe(t/2-l/2,98,l,25,10,"#20566de8"),le(c,t/2,111,Math.min(14,t*.023),"#d4fffe")}let r=this.trackHint();if(r){let a=Math.min(252,t*.5);Xe(t/2-a/2,65,a,27,12,"#ddffffed","#a3d6d9ed"),le(r,t/2,79,13,"#205361")}let o=this.gateNotice();if(o){let a=t-n-142,c=Math.min(310,a),l=n+24+(a-c)/2,h=o.phase==="collision";Xe(l,12,c,42,14,h?"#ffe1cf":o.positive?"#d9ffb9":"#fff5d7",h?"#ffb693":o.positive?"#9de1a3":"#ffe4a2");let d=h?"!":o.direction<0?"←":o.direction>0?"→":o.phase==="approach"?"↑":o.positive?"✓":"—";le(d,l+23,33,25,h?"#873b26":"#24583b"),le(o.title,l+45,25,15,h?"#74311f":"#244837","left"),le(o.detail,l+45,43,11,h?"#873b26":"#365c46","left")}if(this.mode==="advanced"){let a=this.canUseNitro();Xe(t*.79,e*.27,t*.18,e*.15,16,a?"#91ebf2":"#546f80",a?"#3da6bd":"#3b5364"),le("氮气",t*.88,e*.325,Math.min(19,e*.055),a?"#164456":"#d2dfe6");let c=t*.035;for(let l=0;l<Hi;l++)pr(t*.88+(l-Hi/2)*(c+3),e*.377,c,Math.max(3,e*.012),2,l<this.nitroCharges?"#fff4ac":"#283f50");Xe(t*.79,e*.49,t*.18,e*.17,18,this.gas!==null?"#a0ed9b":"#55bd83","#2b9869"),le("油门",t*.88,e*.575,21),Xe(t*.79,e*.72,t*.18,e*.17,18,this.brake!==null?"#ffc297":"#f49476","#d9635d"),le("刹车",t*.88,e*.805,21)}else!this.events.onRail&&(!this.dive||this.dive.canSteer)&&(Xe(14,e-49,152,34,16,"#24597dbb","#173c61bb"),le("← 左右拖动 →",90,e-32,15))}trackHint(){var n;let t=this.progress+ae,e=Zf(this.drift,t);return e||(this.subPose?this.subPose.label:this.events.onRail?this.events.railPose.height>.25?"矿车 · 螺旋穿越":"矿车 · 自动牵引":t>Ct.entrance-320&&t<Ct.entrance&&!this.flightPose.airborne?"右侧方格洞 · 驶入潜水或绕行":t>Lt.mine.start-200&&t<Lt.mine.start?"左侧接轨变矿车 · 中右侧走公路":t>Lt.rock-245&&t<Lt.rock+18?"山坡落石 · 避开地面阴影":this.flightPose.airborne&&t>Lt.wind.start-60&&t<Lt.wind.end?this.events.windSide>0?"侧风向右 → 向左修正":"侧风向左 ← 向右修正":t>Lt.truck-330&&t<Lt.truck+24&&this.events.truckTime<4.2?"运木车横穿 · 从红布车尾绕过":this.waterPose&&t>Lt.log-160&&t<Lt.log+20?"水面浮木 · 绕过旋转的木头":t>Lt.ice.start-130&&t<Lt.ice.end?"右侧冰面近路 · 提前收方向":this.flight?`${this.flightPose.label} · ${this.flightPose.airTime.toFixed(1)}s`:(n=this.waterPose)==null?void 0:n.label)}resultButtons(t){let e=Math.max(42,t*.16);return{top:this.manual?Math.min(t*.72,t-50-e):t*.72,height:e}}modeButtons(t){let e=this.replayLibrary.recordsFor(t)[0];return{latest:e,left:e?.245:.3,right:e?.555:.7}}modeRowHeight(t,e){return this.manual?Math.min(t*.16,t*(1-e)-49):t*.16}overlay(){let t=Te.width,e=Te.height;if(wt.fillStyle="#102a44b8",wt.fillRect(0,0,t,e),Xe(t*.22,e*.07,t*.56,e*.86,24,"#3675a8","#1c446f"),this.state==="menu"){le("★  小小赛车手  ★",t/2,e*.21,39,"#fff4cc"),le(`三车竞速 · 倒计时 ${ao(di*fi)}`,t/2,e*.32,Math.min(18,t*.027),"#d5f5ff"),le("跟住车尾蓝线蓄力，变金后横移冲刺",t/2,e*.405,Math.min(15,t*.023),"#fff1b7");for(let{mode:n,name:i,hint:r,top:o,colors:a}of $f){let{left:c,right:l,latest:h}=this.modeButtons(n),d=t*(c+l)/2,u=this.modeRowHeight(e,o);Xe(t*c,e*o,t*(l-c),u,16,a[0],a[1]),le(i,d,e*o+u*.345,Math.min(22,u*.4),a[2]),le(r,d,e*o+u*.75,Math.min(14,t*.022,u*.29),a[2]),h&&(Xe(t*.57,e*o,t*.185,u,16,"#98cedd","#68a6c4"),le("上次赛道",t*.6625,e*o+u*.345,Math.min(17,t*.027,u*.4),"#173c57"),le("最佳 "+ao(Math.floor(h.time*fi)),t*.6625,e*o+u*.75,Math.min(13,u*.27),"#204a61"))}}else{le(this.timedOut?"时间到！":`冲线 · 第 ${this.place} 名`,t/2,e*.155,Math.min(33,e*.09),"#fff4cc");let n=Math.floor(this.elapsed*fi),i=Math.floor((this.best||this.elapsed)*fi);le(`比赛用时  ${ao(n)}`,t/2,e*.28,Math.min(21,e*.055),"#fff1b7");let r=this.timedOut?`完成进度  ${Math.floor(this.progress/ee*100)}%`:this.replay.best?"比同图最佳"+Eh(this.elapsed,this.replay.best.time):`本模式最佳  ${ao(i)}`;le(r,t/2,e*.37,Math.min(17,e*.048),"#c8f9fa"),le(`水果 ${this.fruitHits}/${ui.length}    尾流冲刺 ${this.draftBoosts}    碰撞 ${this.collisions}`,t/2,e*.47,Math.min(17,t*.025,e*.047),"#e4f9ff");let o=fr.map((h,d)=>h.label+" "+this.replay.splitText(d)).join("    ");le(o,t/2,e*.58,Math.min(15,t*.021,e*.042),"#d1e8f7");let{top:a,height:c}=this.resultButtons(e),l=Math.min(18,t*.025);Xe(t*.235,a,t*.165,c,14,"#a4d4e7","#5c9ab8"),le("换张赛道",t*.3175,a+c/2,l),Xe(t*.415,a,t*.17,c,14,"#ffe891","#ffc34e"),le("同图再跑",t*.5,a+c/2,l,"#4b3a35"),Xe(t*.6,a,t*.165,c,14,"#a4d4e7","#5c9ab8"),le("回到主页",t*.6825,a+c/2,l)}}shouldRender(){return!this.last||this.state==="race"||this.state!==this.renderedState}loop(t){let e=this.last?Math.max(0,(t-this.last)/1e3):0,n=Math.min(e,.05);!this.hidden&&this.shouldRender()&&(this.update(n,e),wt.clearRect(0,0,Te.width,Te.height),this.hud(),this.state!=="race"&&this.overlay(),this.scene.render(this),this.renderedState=this.state),this.last=t,this.manual||requestAnimationFrame(i=>this.loop(i))}};GameGlobal.raceGame=new co;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
