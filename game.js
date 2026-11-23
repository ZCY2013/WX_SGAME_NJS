(()=>{var Pf=Object.defineProperty;var If=(r,t,e)=>t in r?Pf(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var or=(r,t,e)=>If(r,typeof t!="symbol"?t+"":t,e);var hn=wx.createCanvas();GameGlobal.canvas=hn;var be=wx.createCanvas(),ar=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync(),xh=ar.windowWidth||ar.screenWidth,vh=ar.windowHeight||ar.screenHeight,qn=Math.min(ar.pixelRatio||1,2);hn.width=xh;hn.height=vh;be.width=xh;be.height=vh;hn.addEventListener||(hn.addEventListener=()=>{});hn.removeEventListener||(hn.removeEventListener=()=>{});var Ja,cr=class{constructor(){or(this,"bgmAudio",wx.createInnerAudioContext());or(this,"shootAudio",wx.createInnerAudioContext());or(this,"boomAudio",wx.createInnerAudioContext());or(this,"railAudio",wx.createInnerAudioContext());if(Ja)return Ja;Ja=this,this.bgmAudio.loop=!0,this.bgmAudio.autoplay=!1,this.bgmAudio.volume=.35,this.bgmAudio.src="audio/bgm.mp3",this.shootAudio.volume=.55,this.shootAudio.src="audio/bullet.mp3",this.boomAudio.volume=.25,this.boomAudio.src="audio/boom.mp3",this.railAudio.src="audio/rail.wav",this.railAudio.volume=.42}start(){this.bgmAudio.play()}stop(){this.bgmAudio.pause()}playCue(){this.shootAudio.currentTime=0,this.shootAudio.play()}playImpact(){this.boomAudio.currentTime=0,this.boomAudio.play()}playRail(){this.railAudio.currentTime=0,this.railAudio.play()}};var Lf=0,yh=1,Nf=2;var sd=1,Ff=2,Jn=3,Ei=0,Oe=1,Pe=2,bi=0,Us=1,_h=2,Mh=3,bh=4,Df=5,Ji=100,Bf=101,Uf=102,wh=103,Sh=104,Of=200,zf=201,Hf=202,kf=203,Fc=204,Dc=205,Vf=206,Gf=207,Wf=208,qf=209,Xf=210,Yf=211,$f=212,Zf=213,jf=214,Jf=0,Kf=1,Qf=2,Ao=3,tp=4,ep=5,np=6,ip=7,oa=0,sp=1,rp=2,wi=0,op=1,ap=2,cp=3,lp=4,hp=5,up=6,dp=7;var rd=300,Hs=301,ks=302,Bc=303,Uc=304,aa=306,ns=1e3,Rn=1001,Oc=1002,He=1003,Eh=1004;var lr=1005;var Ie=1006,Ka=1007;var Qi=1008;var Si=1009,fp=1010,pp=1011,Sl=1012,od=1013,Mi=1014,On=1015,br=1016,ad=1017,cd=1018,ts=1020,mp=1021,Cn=1023,gp=1024,xp=1025,es=1026,Vs=1027,ld=1028,hd=1029,vp=1030,ud=1031,dd=1033,Qa=33776,tc=33777,ec=33778,nc=33779,Th=35840,Ah=35841,Rh=35842,Ch=35843,fd=36196,Ph=37492,Ih=37496,Lh=37808,Nh=37809,Fh=37810,Dh=37811,Bh=37812,Uh=37813,Oh=37814,zh=37815,Hh=37816,kh=37817,Vh=37818,Gh=37819,Wh=37820,qh=37821,ic=36492,Xh=36494,Yh=36495,yp=36283,$h=36284,Zh=36285,jh=36286;var Ro=2300,Co=2301,sc=2302,Jh=2400,Kh=2401,Qh=2402;var _p=3200,Mp=3201,ca=0,bp=1,_i="",ke="srgb",Ii="srgb-linear",El="display-p3",la="display-p3-linear",Po="linear",fe="srgb",Io="rec709",Lo="p3";var ms=7680;var tu=519,wp=512,Sp=513,Ep=514,pd=515,Tp=516,Ap=517,Rp=518,Cp=519,eu=35044,ha=35048;var nu="300 es",zc=1035,Qn=2e3,No=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,gr=Math.PI/180,wr=180/Math.PI;function ds(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[r&255]+qe[r>>8&255]+qe[r>>16&255]+qe[r>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Ve(r,t,e){return Math.max(t,Math.min(e,r))}function Tl(r,t){return(r%t+t)%t}function Pp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ip(r,t,e){return r!==t?(e-r)/(t-r):0}function xr(r,t,e){return(1-e)*r+e*t}function Lp(r,t,e,n){return xr(r,t,1-Math.exp(-e*n))}function Np(r,t=1){return t-Math.abs(Tl(r,t*2)-t)}function Fp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Dp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Bp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Up(r,t){return r+Math.random()*(t-r)}function Op(r){return r*(.5-Math.random())}function zp(r){r!==void 0&&(iu=r);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hp(r){return r*gr}function kp(r){return r*wr}function Hc(r){return(r&r-1)===0&&r!==0}function Vp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Fo(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gp(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*d,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*d,a*l);break;case"ZXZ":r.set(c*d,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ls(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Li={DEG2RAD:gr,RAD2DEG:wr,generateUUID:ds,clamp:Ve,euclideanModulo:Tl,mapLinear:Pp,inverseLerp:Ip,lerp:xr,damp:Lp,pingpong:Np,smoothstep:Fp,smootherstep:Dp,randInt:Bp,randFloat:Up,randFloatSpread:Op,seededRandom:zp,degToRad:Hp,radToDeg:kp,isPowerOfTwo:Hc,ceilPowerOfTwo:Vp,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:Gp,normalize:je,denormalize:Ls},dt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],y=i[1],x=i[4],_=i[7],S=i[2],b=i[5],w=i[8];return s[0]=o*v+a*y+c*S,s[3]=o*p+a*x+c*b,s[6]=o*m+a*_+c*w,s[1]=l*v+h*y+d*S,s[4]=l*p+h*x+d*b,s[7]=l*m+h*_+d*w,s[2]=u*v+f*y+g*S,s[5]=u*p+f*x+g*b,s[8]=u*m+f*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=u*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Kt;function md(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Do(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wp(){let r=Do("canvas");return r.style.display="block",r}var su={};function qp(r){r in su||(su[r]=!0,console.warn(r))}var ru=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ou=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[Ii]:{transfer:Po,primaries:Io,toReference:r=>r,fromReference:r=>r},[ke]:{transfer:fe,primaries:Io,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[la]:{transfer:Po,primaries:Lo,toReference:r=>r.applyMatrix3(ou),fromReference:r=>r.applyMatrix3(ru)},[El]:{transfer:fe,primaries:Lo,toReference:r=>r.convertSRGBToLinear().applyMatrix3(ou),fromReference:r=>r.applyMatrix3(ru).convertLinearToSRGB()}},Xp=new Set([Ii,la]),ae={enabled:!0,_workingColorSpace:Ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Xp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=Jr[t].toReference,i=Jr[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return Jr[r].primaries},getTransfer:function(r){return r===_i?Po:Jr[r].transfer}};function Os(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function oc(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var gs,Bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=Do("canvas")),gs.width=t.width,gs.height=t.height;let n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Os(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Os(e[n]/255)*255):e[n]=Os(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yp=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ac(i[o].image)):s.push(ac(i[o]))}else s=ac(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ac(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Bo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,tn=class r extends Ti{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Rn,i=Rn,s=Ie,o=Qi,a=Cn,c=Si,l=r.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ds(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=rd;tn.DEFAULT_ANISOTROPY=1;var Ue=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(f+1)/2,S=(m+1)/2,b=(h+u)/4,w=(d+v)/4,R=(g+p)/4;return x>_&&x>S?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=b/n,s=w/n):_>S?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=R/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=w/s,i=R/s),this.set(n,i,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let s=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vc=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==g){let p=1-a,m=c*u+l*f+h*g+d*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let S=Math.sqrt(x),b=Math.atan2(S,m*y);p=Math.sin(p*b)/S,a=Math.sin(a*b)/S}let _=a*y;if(c=c*p+u*_,l=l*p+f*_,h=h*p+g*_,d=d*p+v*_,p===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new B,au=new Ai,ei=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Qr.subVectors(this.max,hr),xs.subVectors(t.a,hr),vs.subVectors(t.b,hr),ys.subVectors(t.c,hr),pi.subVectors(vs,xs),mi.subVectors(ys,vs),Wi.subVectors(xs,ys);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Wi.z,Wi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Wi.z,0,-Wi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Wi.y,Wi.x,0];return!lc(e,xs,vs,ys,Qr)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,xs,vs,ys,Qr))?!1:(to.crossVectors(pi,mi),e=[to.x,to.y,to.z],lc(e,xs,vs,ys,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new B,new B,new B,new B,new B,new B,new B,new B],En=new B,Kr=new ei,xs=new B,vs=new B,ys=new B,pi=new B,mi=new B,Wi=new B,hr=new B,Qr=new B,to=new B,qi=new B;function lc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){qi.fromArray(r,s);let a=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Zp=new ei,ur=new B,hc=new B,ni=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(hc)),this.expandByPoint(ur.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new B,uc=new B,eo=new B,gi=new B,dc=new B,no=new B,fc=new B,Sr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){uc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(uc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=gi.dot(this.direction),c=-gi.dot(eo),l=gi.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uc).addScaledVector(eo,u),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,s){dc.subVectors(e,t),no.subVectors(n,t),fc.crossVectors(dc,no);let o=this.direction.dot(fc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let c=a*this.direction.dot(no.crossVectors(gi,no));if(c<0)return null;let l=a*this.direction.dot(dc.cross(gi));if(l<0||c+l>o)return null;let h=-a*gi.dot(fc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class r{constructor(t,e,n,i,s,o,a,c,l,h,d,u,f,g,v,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,d,u,f,g,v,p)}set(t,e,n,i,s,o,a,c,l,h,d,u,f,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/_s.setFromMatrixColumn(t,0).length(),s=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Jp)}lookAt(t,e,n){let i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),io.crossVectors(un,xi),i[0]=xi.x,i[4]=io.x,i[8]=un.x,i[1]=xi.y,i[5]=io.y,i[9]=un.y,i[2]=xi.z,i[6]=io.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],x=n[7],_=n[11],S=n[15],b=i[0],w=i[4],R=i[8],F=i[12],M=i[1],A=i[5],H=i[9],D=i[13],P=i[2],U=i[6],L=i[10],G=i[14],z=i[3],k=i[7],nt=i[11],it=i[15];return s[0]=o*b+a*M+c*P+l*z,s[4]=o*w+a*A+c*U+l*k,s[8]=o*R+a*H+c*L+l*nt,s[12]=o*F+a*D+c*G+l*it,s[1]=h*b+d*M+u*P+f*z,s[5]=h*w+d*A+u*U+f*k,s[9]=h*R+d*H+u*L+f*nt,s[13]=h*F+d*D+u*G+f*it,s[2]=g*b+v*M+p*P+m*z,s[6]=g*w+v*A+p*U+m*k,s[10]=g*R+v*H+p*L+m*nt,s[14]=g*F+v*D+p*G+m*it,s[3]=y*b+x*M+_*P+S*z,s[7]=y*w+x*A+_*U+S*k,s[11]=y*R+x*H+_*L+S*nt,s[15]=y*F+x*D+_*G+S*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*c*d-i*l*d-s*a*u+n*l*u+i*a*f-n*c*f)+v*(+e*c*f-e*l*u+s*o*u-i*o*f+i*l*h-s*c*h)+p*(+e*l*d-e*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+m*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=d*p*l-v*u*l+v*c*f-a*p*f-d*c*m+a*u*m,x=g*u*l-h*p*l-g*c*f+o*p*f+h*c*m-o*u*m,_=h*v*l-g*d*l+g*a*f-o*v*f-h*a*m+o*d*m,S=g*d*c-h*v*c-g*a*u+o*v*u+h*a*p-o*d*p,b=e*y+n*x+i*_+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=y*w,t[1]=(v*u*s-d*p*s-v*i*f+n*p*f+d*i*m-n*u*m)*w,t[2]=(a*p*s-v*c*s+v*i*l-n*p*l-a*i*m+n*c*m)*w,t[3]=(d*c*s-a*u*s-d*i*l+n*u*l+a*i*f-n*c*f)*w,t[4]=x*w,t[5]=(h*p*s-g*u*s+g*i*f-e*p*f-h*i*m+e*u*m)*w,t[6]=(g*c*s-o*p*s-g*i*l+e*p*l+o*i*m-e*c*m)*w,t[7]=(o*u*s-h*c*s+h*i*l-e*u*l-o*i*f+e*c*f)*w,t[8]=_*w,t[9]=(g*d*s-h*v*s-g*n*f+e*v*f+h*n*m-e*d*m)*w,t[10]=(o*v*s-g*a*s+g*n*l-e*v*l-o*n*m+e*a*m)*w,t[11]=(h*a*s-o*d*s-h*n*l+e*d*l+o*n*f-e*a*f)*w,t[12]=S*w,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*p+e*d*p)*w,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*p-e*a*p)*w,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,g=s*d,v=o*h,p=o*d,m=a*d,y=c*l,x=c*h,_=c*d,S=n.x,b=n.y,w=n.z;return i[0]=(1-(v+m))*S,i[1]=(f+_)*S,i[2]=(g-x)*S,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(u+m))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(g+x)*w,i[9]=(p-y)*w,i[10]=(1-(u+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=_s.set(i[0],i[1],i[2]).length(),o=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let l=1/s,h=1/o,d=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Qn){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,g;if(a===Qn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===No)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Qn){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*l,f=(n+i)*h,g,v;if(a===Qn)g=(o+s)*d,v=-2*d;else if(a===No)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new B,Tn=new ce,jp=new B(0,0,0),Jp=new B(1,1,1),xi=new B,io=new B,un=new B,cu=new ce,lu=new Ai,yn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,hu=new B,Ms=new Ai,$n=new ce,so=new B,dr=new B,Qp=new B,tm=new Ai,uu=new B(1,0,0),du=new B(0,1,0),fu=new B(0,0,1),em={type:"added"},nm={type:"removed"},pc={type:"childadded",child:null},mc={type:"childremoved",child:null},ye=class r extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new B,e=new yn,n=new Ai,i=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(dr,so,this.up):$n.lookAt(so,dr,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix($n),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(em),pc.child=t,this.dispatchEvent(pc),pc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ye.DEFAULT_UP=new B(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new B,Zn=new B,gc=new B,jn=new B,bs=new B,ws=new B,pu=new B,xc=new B,vc=new B,yc=new B,Ns=class r{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){An.subVectors(i,e),Zn.subVectors(n,e),gc.subVectors(t,e);let o=An.dot(An),a=An.dot(Zn),c=An.dot(gc),l=Zn.dot(Zn),h=Zn.dot(gc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),Zn.subVectors(t,e),An.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;bs.subVectors(i,n),ws.subVectors(s,n),xc.subVectors(t,n);let c=bs.dot(xc),l=ws.dot(xc);if(c<=0&&l<=0)return e.copy(n);vc.subVectors(t,i);let h=bs.dot(vc),d=ws.dot(vc);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(bs,o);yc.subVectors(t,s);let f=bs.dot(yc),g=ws.dot(yc);if(g>=0&&f<=g)return e.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ws,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return pu.subVectors(s,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(pu,a);let m=1/(p+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(bs,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function _c(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Tl(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=_c(o,s,t+1/3),this.g=_c(o,s,t),this.b=_c(o,s,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}copyLinearToSRGB(t){return this.r=oc(t.r),this.g=oc(t.g),this.b=oc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ae.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ve(Xe.r*255,0,255))*65536+Math.round(Ve(Xe.g*255,0,255))*256+Math.round(Ve(Xe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,i=Xe.g,s=Xe.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ke){ae.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,i=Xe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(ro);let n=xr(vi.h,ro.h,e),i=xr(vi.s,ro.s,e),s=xr(vi.l,ro.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Ft;Ft.NAMES=gd;var im=0,Pn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Us,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Dc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},de=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new B,oo=new dt,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return qp("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eu&&(t.usage=this.usage),t}};var Ho=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=0,vn=new ce,Mc=new ye,Ss=new B,dn=new ei,fr=new ei,Be=new B,ie=class r extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?ko:Ho)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(dn.min,fr.min),dn.expandByPoint(Be),Be.addVectors(dn.max,fr.max),dn.expandByPoint(Be)):(dn.expandByPoint(fr.min),dn.expandByPoint(fr.max))}dn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Be.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(t,l),Be.add(Ss)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new B,c[R]=new B;let l=new B,h=new B,d=new B,u=new dt,f=new dt,g=new dt,v=new B,p=new B;function m(R,F,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,F),g.fromBufferAttribute(s,M),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[R].add(v),a[F].add(v),a[M].add(v),c[R].add(p),c[F].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,F=y.length;R<F;++R){let M=y[R],A=M.start,H=M.count;for(let D=A,P=A+H;D<P;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new B,_=new B,S=new B,b=new B;function w(R){S.fromBufferAttribute(i,R),b.copy(S);let F=a[R];x.copy(F),x.sub(S.multiplyScalar(S.dot(F))).normalize(),_.crossVectors(b,F);let A=_.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,A)}for(let R=0,F=y.length;R<F;++R){let M=y[R],A=M.start,H=M.count;for(let D=A,P=A+H;D<P;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new B,s=new B,o=new B,a=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Ge(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new ce,Xi=new Sr,ao=new ni,gu=new B,Es=new B,Ts=new B,As=new B,bc=new B,co=new B,lo=new dt,ho=new dt,uo=new dt,xu=new B,vu=new B,yu=new B,fo=new B,po=new B,_t=class extends ye{constructor(t=new ie,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){co.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(bc.fromBufferAttribute(d,t),o?co.addScaledVector(bc,h):co.addScaledVector(bc.sub(e),h))}e.add(co)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),Xi.copy(t.ray).recast(t.near),!(ao.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ao,gu)===null||Xi.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,S=x;_<S;_+=3){let b=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);i=mo(this,m,t,n,l,h,d,b,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=a.getX(p),x=a.getX(p+1),_=a.getX(p+2);i=mo(this,o,t,n,l,h,d,y,x,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,S=x;_<S;_+=3){let b=_,w=_+1,R=_+2;i=mo(this,m,t,n,l,h,d,b,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=p,x=p+1,_=p+2;i=mo(this,o,t,n,l,h,d,y,x,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function rm(r,t,e,n,i,s,o,a){let c;if(t.side===Oe?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Ei,a),c===null)return null;po.copy(a),po.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(po);return l<e.near||l>e.far?null:{distance:l,point:po.clone(),object:r}}function mo(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Es),r.getVertexPosition(c,Ts),r.getVertexPosition(l,As);let h=rm(r,t,e,n,Es,Ts,As,fo);if(h){i&&(lo.fromBufferAttribute(i,a),ho.fromBufferAttribute(i,c),uo.fromBufferAttribute(i,l),h.uv=Ns.getInterpolation(fo,Es,Ts,As,lo,ho,uo,new dt)),s&&(lo.fromBufferAttribute(s,a),ho.fromBufferAttribute(s,c),uo.fromBufferAttribute(s,l),h.uv1=Ns.getInterpolation(fo,Es,Ts,As,lo,ho,uo,new dt)),o&&(xu.fromBufferAttribute(o,a),vu.fromBufferAttribute(o,c),yu.fromBufferAttribute(o,l),h.normal=Ns.getInterpolation(fo,Es,Ts,As,xu,vu,yu,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};Ns.getNormal(Es,Ts,As,d.normal),h.face=d}return h}var Te=class r extends ie{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function g(v,p,m,y,x,_,S,b,w,R,F){let M=_/w,A=S/R,H=_/2,D=S/2,P=b/2,U=w+1,L=R+1,G=0,z=0,k=new B;for(let nt=0;nt<L;nt++){let it=nt*A-D;for(let Q=0;Q<U;Q++){let Rt=Q*M-H;k[v]=Rt*y,k[p]=it*x,k[m]=P,l.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=b>0?1:-1,h.push(k.x,k.y,k.z),d.push(Q/w),d.push(1-nt/R),G+=1}}for(let nt=0;nt<R;nt++)for(let it=0;it<w;it++){let Q=u+it+U*nt,Rt=u+it+U*(nt+1),X=u+(it+1)+U*(nt+1),st=u+(it+1)+U*nt;c.push(Q,Rt,st),c.push(Rt,X,st),z+=6}a.addGroup(f,z,F),f+=z,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(r){let t={};for(let e=0;e<r.length;e++){let n=Gs(r[e]);for(let i in n)t[i]=n[i]}return t}function om(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function xd(r){return r.getRenderTarget()===null?r.outputColorSpace:ae.workingColorSpace}var am={clone:Gs,merge:Je},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vo=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new B,_u=new dt,Mu=new dt,Ke=class extends Vo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,_u,Mu),e.subVectors(Mu,_u)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rs=-90,Cs=1,Gc=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ke(Rs,Cs,t,e);i.layers=this.layers,this.add(i);let s=new Ke(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let o=new Ke(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let c=new Ke(Rs,Cs,t,e);c.layers=this.layers,this.add(c);let l=new Ke(Rs,Cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends tn{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wc=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Go(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ie}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Te(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:bi});s.uniforms.tEquirect.value=e;let o=new _t(i,s),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Ie),new Gc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},wc=new B,hm=new B,um=new Kt,Kn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wc.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||um.getNormalMatrix(t),i=this.coplanarPoint(wc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new ni,go=new B,Er=class{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,s=new Kn,o=new Kn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],v=i[10],p=i[11],m=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-s,u-l,p-f,_-m).normalize(),n[1].setComponents(c+s,u+l,p+f,_+m).normalize(),n[2].setComponents(c+o,u+h,p+g,_+y).normalize(),n[3].setComponents(c-o,u-h,p-g,_-y).normalize(),n[4].setComponents(c-a,u-d,p-v,_-x).normalize(),e===Qn)n[5].setComponents(c+a,u+d,p+v,_+x).normalize();else if(e===No)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(go.x=i.normal.x>0?t.max.x:t.min.x,go.y=i.normal.y>0?t.max.y:t.min.y,go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function dm(r,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let d=l.array,u=l.usage,f=d.byteLength,g=r.createBuffer();r.bindBuffer(h,g),r.bufferData(h,d,u),l.onUploadCallback();let v;if(d instanceof Float32Array)v=r.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=r.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=r.SHORT;else if(d instanceof Uint32Array)v=r.UNSIGNED_INT;else if(d instanceof Int32Array)v=r.INT;else if(d instanceof Int8Array)v=r.BYTE;else if(d instanceof Uint8Array)v=r.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function s(l,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(r.bindBuffer(d,l),f.count===-1&&g.length===0&&r.bufferSubData(d,0,u),g.length!==0){for(let v=0,p=g.length;v<p;v++){let m=g[v];e?r.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):r.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?r.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):r.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(r.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,i(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var en=class r extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*u-o;for(let x=0;x<l;x++){let _=x*d-s;g.push(_,-y,0),v.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let x=y+l*m,_=y+l*(m+1),S=y+1+l*(m+1),b=y+1+l*m;f.push(x,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`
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
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,dg=`struct PhysicalMaterial {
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
}`,fg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rg=`#ifdef USE_MORPHNORMALS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,H0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:_m,batching_pars_vertex:Mm,batching_vertex:bm,begin_vertex:wm,beginnormal_vertex:Sm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Nm,color_pars_vertex:Fm,color_vertex:Dm,common:Bm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Om,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:km,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Wm,envmap_fragment:qm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:$m,envmap_physical_pars_fragment:og,envmap_vertex:Zm,fog_vertex:jm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:tg,lightmap_fragment:eg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:ag,lights_toon_pars_fragment:cg,lights_phong_fragment:lg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:dg,lights_fragment_begin:fg,lights_fragment_maps:pg,lights_fragment_end:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:yg,map_fragment:_g,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:wg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Dg,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Hg,opaque_fragment:kg,packing:Vg,premultiplied_alpha_fragment:Gg,project_vertex:Wg,dithering_fragment:qg,dithering_pars_fragment:Xg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:jg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Kg,skinbase_vertex:Qg,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:c0,uv_pars_fragment:l0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:v0,depth_vert:y0,depth_frag:_0,distanceRGBA_vert:M0,distanceRGBA_frag:b0,equirect_vert:w0,equirect_frag:S0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:P0,meshmatcap_vert:I0,meshmatcap_frag:L0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:D0,meshphong_frag:B0,meshphysical_vert:U0,meshphysical_frag:O0,meshtoon_vert:z0,meshtoon_frag:H0,points_vert:k0,points_frag:V0,shadow_vert:G0,shadow_frag:W0,sprite_vert:q0,sprite_frag:X0},gt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Un={basic:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Je([gt.common,gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Je([gt.lights,gt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Un.physical={uniforms:Je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var xo={r:0,b:0,g:0},$i=new yn,Y0=new ce;function $0(r,t,e,n,i,s,o){let a=new Ft(0),c=s===!0?0:1,l,h,d=null,u=0,f=null;function g(p,m){let y=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,c):x&&x.isColor&&(v(x,1),y=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===aa)?(h===void 0&&(h=new _t(new Te(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Gs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$i.copy(m.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler($i)),h.material.toneMapped=ae.getTransfer(x.colorSpace)!==fe,(d!==x||u!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _t(new en(2,2),new zn({name:"BackgroundMaterial",uniforms:Gs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,f=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,m){p.getRGB(xo,xd(r)),n.buffers.color.setClear(xo.r,xo.g,xo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,v(a,c)},render:g}}function Z0(r,t,e,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},c=p(null),l=c,h=!1;function d(P,U,L,G,z){let k=!1;if(o){let nt=v(G,L,U);l!==nt&&(l=nt,f(l.object)),k=m(P,G,L,z),k&&y(P,G,L,z)}else{let nt=U.wireframe===!0;(l.geometry!==G.id||l.program!==L.id||l.wireframe!==nt)&&(l.geometry=G.id,l.program=L.id,l.wireframe=nt,k=!0)}z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,R(P,U,L,G),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function u(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function f(P){return n.isWebGL2?r.bindVertexArray(P):s.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?r.deleteVertexArray(P):s.deleteVertexArrayOES(P)}function v(P,U,L){let G=L.wireframe===!0,z=a[P.id];z===void 0&&(z={},a[P.id]=z);let k=z[U.id];k===void 0&&(k={},z[U.id]=k);let nt=k[G];return nt===void 0&&(nt=p(u()),k[G]=nt),nt}function p(P){let U=[],L=[],G=[];for(let z=0;z<i;z++)U[z]=0,L[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:G,object:P,attributes:{},index:null}}function m(P,U,L,G){let z=l.attributes,k=U.attributes,nt=0,it=L.getAttributes();for(let Q in it)if(it[Q].location>=0){let X=z[Q],st=k[Q];if(st===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),X===void 0||X.attribute!==st||st&&X.data!==st.data)return!0;nt++}return l.attributesNum!==nt||l.index!==G}function y(P,U,L,G){let z={},k=U.attributes,nt=0,it=L.getAttributes();for(let Q in it)if(it[Q].location>=0){let X=k[Q];X===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let st={};st.attribute=X,X&&X.data&&(st.data=X.data),z[Q]=st,nt++}l.attributes=z,l.attributesNum=nt,l.index=G}function x(){let P=l.newAttributes;for(let U=0,L=P.length;U<L;U++)P[U]=0}function _(P){S(P,0)}function S(P,U){let L=l.newAttributes,G=l.enabledAttributes,z=l.attributeDivisors;L[P]=1,G[P]===0&&(r.enableVertexAttribArray(P),G[P]=1),z[P]!==U&&((n.isWebGL2?r:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,U),z[P]=U)}function b(){let P=l.newAttributes,U=l.enabledAttributes;for(let L=0,G=U.length;L<G;L++)U[L]!==P[L]&&(r.disableVertexAttribArray(L),U[L]=0)}function w(P,U,L,G,z,k,nt){nt===!0?r.vertexAttribIPointer(P,U,L,z,k):r.vertexAttribPointer(P,U,L,G,z,k)}function R(P,U,L,G){if(n.isWebGL2===!1&&(P.isInstancedMesh||G.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let z=G.attributes,k=L.getAttributes(),nt=U.defaultAttributeValues;for(let it in k){let Q=k[it];if(Q.location>=0){let Rt=z[it];if(Rt===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(Rt=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(Rt=P.instanceColor)),Rt!==void 0){let X=Rt.normalized,st=Rt.itemSize,xt=e.get(Rt);if(xt===void 0)continue;let At=xt.buffer,q=xt.type,tt=xt.bytesPerElement,Mt=n.isWebGL2===!0&&(q===r.INT||q===r.UNSIGNED_INT||Rt.gpuType===od);if(Rt.isInterleavedBufferAttribute){let ht=Rt.data,N=ht.stride,ot=Rt.offset;if(ht.isInstancedInterleavedBuffer){for(let J=0;J<Q.locationSize;J++)S(Q.location+J,ht.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let J=0;J<Q.locationSize;J++)_(Q.location+J);r.bindBuffer(r.ARRAY_BUFFER,At);for(let J=0;J<Q.locationSize;J++)w(Q.location+J,st/Q.locationSize,q,X,N*tt,(ot+st/Q.locationSize*J)*tt,Mt)}else{if(Rt.isInstancedBufferAttribute){for(let ht=0;ht<Q.locationSize;ht++)S(Q.location+ht,Rt.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let ht=0;ht<Q.locationSize;ht++)_(Q.location+ht);r.bindBuffer(r.ARRAY_BUFFER,At);for(let ht=0;ht<Q.locationSize;ht++)w(Q.location+ht,st/Q.locationSize,q,X,st*tt,st/Q.locationSize*ht*tt,Mt)}}else if(nt!==void 0){let X=nt[it];if(X!==void 0)switch(X.length){case 2:r.vertexAttrib2fv(Q.location,X);break;case 3:r.vertexAttrib3fv(Q.location,X);break;case 4:r.vertexAttrib4fv(Q.location,X);break;default:r.vertexAttrib1fv(Q.location,X)}}}}b()}function F(){H();for(let P in a){let U=a[P];for(let L in U){let G=U[L];for(let z in G)g(G[z].object),delete G[z];delete U[L]}delete a[P]}}function M(P){if(a[P.id]===void 0)return;let U=a[P.id];for(let L in U){let G=U[L];for(let z in G)g(G[z].object),delete G[z];delete U[L]}delete a[P.id]}function A(P){for(let U in a){let L=a[U];if(L[P.id]===void 0)continue;let G=L[P.id];for(let z in G)g(G[z].object),delete G[z];delete L[P.id]}}function H(){D(),h=!0,l!==c&&(l=c,f(l.object))}function D(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:H,resetDefaultState:D,dispose:F,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:_,disableUnusedAttributes:b}}function j0(r,t,e,n){let i=n.isWebGL2,s;function o(h){s=h}function a(h,d){r.drawArrays(s,h,d),e.update(d,s,1)}function c(h,d,u){if(u===0)return;let f,g;if(i)f=r,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,h,d,u),e.update(d,s,u)}function l(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(s,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];e.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function J0(r,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&r.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),p=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,_=o||t.has("OES_texture_float"),S=x&&_,b=o?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:b}}function K0(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Kn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?h(null):l();else{let y=s?0:n,x=y*4,_=m.clippingState||null;c.value=_,_=h(g,u,x,f);for(let S=0;S!==x;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(d[x]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Q0(r){let t=new WeakMap;function e(o,a){return a===Bc?o.mapping=Hs:a===Uc&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bc||a===Uc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wc(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ri=class extends Vo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,bu=[.125,.215,.35,.446,.526,.582],Ki=20,Sc=new Ri,wu=new Ft,Ec=null,Tc=0,Ac=0,ji=(1+Math.sqrt(5))/2,Ps=1/ji,Su=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,ji,Ps),new B(0,ji,-Ps),new B(Ps,0,ji),new B(-Ps,0,ji),new B(ji,Ps,0),new B(-ji,Ps,0)],Wo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Tc,Ac),t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:br,format:Cn,colorSpace:Ii,depthBuffer:!1},i=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tx(s)),this._blurMaterial=ex(s,t,e)}return i}_compileMaterial(t){let e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Sc)}_sceneToCubeUV(t,e,n,i){let a=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(wu),h.toneMapping=wi,h.autoClear=!1;let f=new de({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new _t(new Te,f),v=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(wu),v=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let x=this._cubeSize;vo(i,y*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Hs||t.mapping===ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;vo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Su[(i-1)%Su.length];this._blur(t,i-1,i,s,o)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new _t(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):Ki;p>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);let m=[],y=0;for(let w=0;w<Ki;++w){let R=w/v,F=Math.exp(-R*R/2);m.push(F),w===0?y+=F:w<p&&(y+=2*F)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;let _=this._sizeLods[i],S=3*_*(i>x-Fs?i-x+Fs:0),b=4*(this._cubeSize-_);vo(e,S,b,3*_,2*_),c.setRenderTarget(e),c.render(d,Sc)}};function tx(r){let t=[],e=[],n=[],i=r,s=r-Fs+1+bu.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-Fs?c=bu[o-r+Fs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*f),x=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,R=b>2?0:-1,F=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(F,v*g*b),x.set(u,p*g*b);let M=[b,b,b,b,b,b];_.set(M,m*g*b)}let S=new ie;S.setAttribute("position",new Ge(y,v)),S.setAttribute("uv",new Ge(x,p)),S.setAttribute("faceIndex",new Ge(_,m)),t.push(S),i>Fs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(r,t,e){let n=new ti(r,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ex(r,t,e){let n=new Float32Array(Ki),i=new B(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Al(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Tu(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Au(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function nx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bc||c===Uc,h=c===Hs||c===ks;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Wo(r)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new Wo(r));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",s),u.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ix(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sx(r,t,e,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],r.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],r.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){let S=y[x+0],b=y[x+1],w=y[x+2];u.push(S,b,b,w,w,S)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let S=x+0,b=x+1,w=x+2;u.push(S,b,b,w,w,S)}}else return;let p=new(md(u)?ko:Ho)(u,1);p.version=v;let m=s.get(d);m&&t.remove(m),s.set(d,p)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function rx(r,t,e,n){let i=n.isWebGL2,s;function o(f){s=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){r.drawElements(s,g,a,f*c),e.update(g,s,1)}function d(f,g,v){if(v===0)return;let p,m;if(i)p=r,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,g,a,f*c,v),e.update(g,s,v)}function u(f,g,v){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<v;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(s,g,0,a,f,0,v);let m=0;for(let y=0;y<v;y++)m+=g[y];e.update(m,s,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function ox(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ax(r,t){return r[0]-t[0]}function cx(r,t){return Math.abs(t[1])-Math.abs(r[1])}function lx(r,t,e){let n={},i=new Float32Array(8),s=new WeakMap,o=new Ue,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,v=s.get(h);if(v===void 0||v.count!==g){let H=function(){M.dispose(),s.delete(h),h.removeEventListener("dispose",H)};v!==void 0&&v.texture.dispose();let p=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let w=h.attributes.position.count*b,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let F=new Float32Array(w*R*4*g),M=new Oo(F,w,R,g);M.type=On,M.needsUpdate=!0;let A=b*4;for(let D=0;D<g;D++){let P=x[D],U=_[D],L=S[D],G=w*R*4*D;for(let z=0;z<P.count;z++){let k=z*A;p===!0&&(o.fromBufferAttribute(P,z),F[G+k+0]=o.x,F[G+k+1]=o.y,F[G+k+2]=o.z,F[G+k+3]=0),m===!0&&(o.fromBufferAttribute(U,z),F[G+k+4]=o.x,F[G+k+5]=o.y,F[G+k+6]=o.z,F[G+k+7]=0),y===!0&&(o.fromBufferAttribute(L,z),F[G+k+8]=o.x,F[G+k+9]=o.y,F[G+k+10]=o.z,F[G+k+11]=L.itemSize===4?o.w:1)}}v={count:g,texture:M,size:new dt(w,R)},s.set(h,v),h.addEventListener("dispose",H)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(r,"morphTexture",l.morphTexture,e);else{let p=0;for(let y=0;y<u.length;y++)p+=u[y];let m=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(r,"morphTargetBaseInfluence",m),d.getUniforms().setValue(r,"morphTargetInfluences",u)}d.getUniforms().setValue(r,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}else{let f=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let _=g[x];_[0]=x,_[1]=u[x]}g.sort(cx);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(ax);let v=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let _=a[x],S=_[0],b=_[1];S!==Number.MAX_SAFE_INTEGER&&b?(v&&h.getAttribute("morphTarget"+x)!==v[S]&&h.setAttribute("morphTarget"+x,v[S]),p&&h.getAttribute("morphNormal"+x)!==p[S]&&h.setAttribute("morphNormal"+x,p[S]),i[x]=b,m+=b):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(r,"morphTargetBaseInfluence",y),d.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:c}}function hx(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var qo=class extends tn{constructor(t,e,n,i,s,o,a,c,l,h){if(h=h!==void 0?h:es,h!==es&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Mi),n===void 0&&h===Vs&&(n=ts),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yd=new tn,_d=new qo(1,1);_d.compareFunction=pd;var Md=new Oo,bd=new Vc,wd=new Go,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function Ys(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Ru[i];if(s===void 0&&(s=new Float32Array(i),Ru[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Le(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ne(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ua(r,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ux(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2fv(this.addr,t),Ne(e,t)}}function fx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;r.uniform3fv(this.addr,t),Ne(e,t)}}function px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4fv(this.addr,t),Ne(e,t)}}function mx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;Lu.set(n),r.uniformMatrix2fv(this.addr,!1,Lu),Ne(e,n)}}function gx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;Iu.set(n),r.uniformMatrix3fv(this.addr,!1,Iu),Ne(e,n)}}function xx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;Pu.set(n),r.uniformMatrix4fv(this.addr,!1,Pu),Ne(e,n)}}function vx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function yx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2iv(this.addr,t),Ne(e,t)}}function _x(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3iv(this.addr,t),Ne(e,t)}}function Mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4iv(this.addr,t),Ne(e,t)}}function bx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2uiv(this.addr,t),Ne(e,t)}}function Ex(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3uiv(this.addr,t),Ne(e,t)}}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4uiv(this.addr,t),Ne(e,t)}}function Ax(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?_d:yd;e.setTexture2D(t||s,i)}function Rx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bd,i)}function Cx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wd,i)}function Px(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Md,i)}function Ix(r){switch(r){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return _x;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(r,t){r.uniform1fv(this.addr,t)}function Nx(r,t){let e=Ys(t,this.size,2);r.uniform2fv(this.addr,e)}function Fx(r,t){let e=Ys(t,this.size,3);r.uniform3fv(this.addr,e)}function Dx(r,t){let e=Ys(t,this.size,4);r.uniform4fv(this.addr,e)}function Bx(r,t){let e=Ys(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ux(r,t){let e=Ys(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ox(r,t){let e=Ys(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function zx(r,t){r.uniform1iv(this.addr,t)}function Hx(r,t){r.uniform2iv(this.addr,t)}function kx(r,t){r.uniform3iv(this.addr,t)}function Vx(r,t){r.uniform4iv(this.addr,t)}function Gx(r,t){r.uniform1uiv(this.addr,t)}function Wx(r,t){r.uniform2uiv(this.addr,t)}function qx(r,t){r.uniform3uiv(this.addr,t)}function Xx(r,t){r.uniform4uiv(this.addr,t)}function Yx(r,t,e){let n=this.cache,i=t.length,s=ua(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||yd,s[o])}function $x(r,t,e){let n=this.cache,i=t.length,s=ua(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||bd,s[o])}function Zx(r,t,e){let n=this.cache,i=t.length,s=ua(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||wd,s[o])}function jx(r,t,e){let n=this.cache,i=t.length,s=ua(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Md,s[o])}function Jx(r){switch(r){case 5126:return Lx;case 35664:return Nx;case 35665:return Fx;case 35666:return Dx;case 35674:return Bx;case 35675:return Ux;case 35676:return Ox;case 5124:case 35670:return zx;case 35667:case 35671:return Hx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return qx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return jx}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Nu(r,t){r.seq.push(t),r.map[t.id]=t}function Kx(r,t,e){let n=r.name,i=n.length;for(Rc.lastIndex=0;;){let s=Rc.exec(n),o=Rc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Nu(e,l===void 0?new qc(a,r,t):new Xc(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Yc(a),Nu(e,d)),e=d}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Kx(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Fu(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Qx=37297,tv=0;function ev(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function nv(r){let t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(r),n;switch(t===e?n="":t===Lo&&e===Io?n="LinearDisplayP3ToLinearSRGB":t===Io&&e===Lo&&(n="LinearSRGBToLinearDisplayP3"),r){case Ii:case la:return[n,"LinearTransferOETF"];case ke:case El:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Du(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+ev(r.getShaderSource(t),o)}else return i}function iv(r,t){let e=nv(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sv(r,t){let e;switch(t){case op:e="Linear";break;case ap:e="Reinhard";break;case cp:e="OptimizedCineon";break;case lp:e="ACESFilmic";break;case up:e="AgX";break;case dp:e="Neutral";break;case hp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rv(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.alphaToCoverage||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ds).join(`
`)}function ov(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function av(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ds(r){return r!==""}function Bu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(r){return r.replace(lv,uv)}var hv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function uv(r,t){let e=Jt[t];if(e===void 0){let n=hv.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $c(e)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(r){return r.replace(dv,fv)}function fv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	`;return r.isWebGL2&&(t+=`precision ${r.precision} sampler3D;
		precision ${r.precision} sampler2DArray;
		precision ${r.precision} sampler2DShadow;
		precision ${r.precision} samplerCubeShadow;
		precision ${r.precision} sampler2DArrayShadow;
		precision ${r.precision} isampler2D;
		precision ${r.precision} isampler3D;
		precision ${r.precision} isamplerCube;
		precision ${r.precision} isampler2DArray;
		precision ${r.precision} usampler2D;
		precision ${r.precision} usampler3D;
		precision ${r.precision} usamplerCube;
		precision ${r.precision} usampler2DArray;
		`),r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ff?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function mv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Hs:case ks:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gv(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function xv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case oa:t="ENVMAP_BLENDING_MULTIPLY";break;case sp:t="ENVMAP_BLENDING_MIX";break;case rp:t="ENVMAP_BLENDING_ADD";break}return t}function vv(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=pv(e),l=mv(e),h=gv(e),d=xv(e),u=vv(e),f=e.isWebGL2?"":rv(e),g=ov(e),v=av(s),p=i.createProgram(),m,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ds).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ds).join(`
`),y.length>0&&(y+=`
`)):(m=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),y=[f,zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==wi?sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,iv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=$c(o),o=Bu(o,e),o=Uu(o,e),a=$c(a),a=Bu(a,e),a=Uu(a,e),o=Ou(o),a=Ou(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=x+m+o,S=x+y+a,b=Fu(i,i.VERTEX_SHADER,_),w=Fu(i,i.FRAGMENT_SHADER,S);i.attachShader(p,b),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function R(H){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(p).trim(),P=i.getShaderInfoLog(b).trim(),U=i.getShaderInfoLog(w).trim(),L=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(L=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,b,w);else{let z=Du(i,b,"vertex"),k=Du(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+D+`
`+z+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||U==="")&&(G=!1);G&&(H.diagnostics={runnable:L,programLog:D,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:y}})}i.deleteShader(b),i.deleteShader(w),F=new zs(i,p),M=cv(i,p)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,Qx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var _v=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function Mv(r,t,e,n,i,s,o){let a=new zo,c=new Zc,l=new Set,h=[],d=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,g=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,A,H,D,P){let U=D.fog,L=P.geometry,G=M.isMeshStandardMaterial?D.environment:null,z=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),k=z&&z.mapping===aa?z.image.height:null,nt=v[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let it=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=it!==void 0?it.length:0,Rt=0;L.morphAttributes.position!==void 0&&(Rt=1),L.morphAttributes.normal!==void 0&&(Rt=2),L.morphAttributes.color!==void 0&&(Rt=3);let X,st,xt,At;if(nt){let he=Un[nt];X=he.vertexShader,st=he.fragmentShader}else X=M.vertexShader,st=M.fragmentShader,c.update(M),xt=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);let q=r.getRenderTarget(),tt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,ht=!!M.map,N=!!M.matcap,ot=!!z,J=!!M.aoMap,at=!!M.lightMap,Z=!!M.bumpMap,lt=!!M.normalMap,mt=!!M.displacementMap,Tt=!!M.emissiveMap,Gt=!!M.metalnessMap,I=!!M.roughnessMap,T=M.anisotropy>0,K=M.clearcoat>0,et=M.iridescence>0,ct=M.sheen>0,rt=M.transmission>0,Wt=T&&!!M.anisotropyMap,Ut=K&&!!M.clearcoatMap,pt=K&&!!M.clearcoatNormalMap,vt=K&&!!M.clearcoatRoughnessMap,qt=et&&!!M.iridescenceMap,ut=et&&!!M.iridescenceThicknessMap,Re=ct&&!!M.sheenColorMap,ee=ct&&!!M.sheenRoughnessMap,Nt=!!M.specularMap,Pt=!!M.specularColorMap,It=!!M.specularIntensityMap,se=rt&&!!M.transmissionMap,$t=rt&&!!M.thicknessMap,ge=!!M.gradientMap,O=!!M.alphaMap,yt=M.alphaTest>0,Y=!!M.alphaHash,ft=!!M.extensions,bt=wi;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(bt=r.toneMapping);let ne={isWebGL2:d,shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:st,defines:M.defines,customVertexShaderID:xt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Mt,instancing:tt,instancingColor:tt&&P.instanceColor!==null,instancingMorph:tt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ii,alphaToCoverage:!!M.alphaToCoverage,map:ht,matcap:N,envMap:ot,envMapMode:ot&&z.mapping,envMapCubeUVHeight:k,aoMap:J,lightMap:at,bumpMap:Z,normalMap:lt,displacementMap:f&&mt,emissiveMap:Tt,normalMapObjectSpace:lt&&M.normalMapType===bp,normalMapTangentSpace:lt&&M.normalMapType===ca,metalnessMap:Gt,roughnessMap:I,anisotropy:T,anisotropyMap:Wt,clearcoat:K,clearcoatMap:Ut,clearcoatNormalMap:pt,clearcoatRoughnessMap:vt,iridescence:et,iridescenceMap:qt,iridescenceThicknessMap:ut,sheen:ct,sheenColorMap:Re,sheenRoughnessMap:ee,specularMap:Nt,specularColorMap:Pt,specularIntensityMap:It,transmission:rt,transmissionMap:se,thicknessMap:$t,gradientMap:ge,opaque:M.transparent===!1&&M.blending===Us&&M.alphaToCoverage===!1,alphaMap:O,alphaTest:yt,alphaHash:Y,combine:M.combine,mapUv:ht&&p(M.map.channel),aoMapUv:J&&p(M.aoMap.channel),lightMapUv:at&&p(M.lightMap.channel),bumpMapUv:Z&&p(M.bumpMap.channel),normalMapUv:lt&&p(M.normalMap.channel),displacementMapUv:mt&&p(M.displacementMap.channel),emissiveMapUv:Tt&&p(M.emissiveMap.channel),metalnessMapUv:Gt&&p(M.metalnessMap.channel),roughnessMapUv:I&&p(M.roughnessMap.channel),anisotropyMapUv:Wt&&p(M.anisotropyMap.channel),clearcoatMapUv:Ut&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:pt&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(M.sheenRoughnessMap.channel),specularMapUv:Nt&&p(M.specularMap.channel),specularColorMapUv:Pt&&p(M.specularColorMap.channel),specularIntensityMapUv:It&&p(M.specularIntensityMap.channel),transmissionMapUv:se&&p(M.transmissionMap.channel),thicknessMapUv:$t&&p(M.thicknessMap.channel),alphaMapUv:O&&p(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(lt||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(ht||O),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:P.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Rt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:bt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ht&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ft&&M.extensions.derivatives===!0,extensionFragDepth:ft&&M.extensions.fragDepth===!0,extensionDrawBuffers:ft&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ft&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function y(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let H in M.defines)A.push(H),A.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(x(A,M),_(A,M),A.push(r.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function x(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),M.push(a.mask)}function S(M){let A=v[M.type],H;if(A){let D=Un[A];H=am.clone(D.uniforms)}else H=M.uniforms;return H}function b(M,A){let H;for(let D=0,P=h.length;D<P;D++){let U=h[D];if(U.cacheKey===A){H=U,++H.usedTimes;break}}return H===void 0&&(H=new yv(r,A,M,s),h.push(H)),H}function w(M){if(--M.usedTimes===0){let A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:S,acquireProgram:b,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:F}}function bv(){let r=new WeakMap;function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function e(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function wv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Hu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ku(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,v,p){let m=r[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},r[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=p),t++,m}function a(d,u,f,g,v,p){let m=o(d,u,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(d,u,f,g,v,p){let m=o(d,u,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||wv),n.length>1&&n.sort(u||Hu),i.length>1&&i.sort(u||Hu)}function h(){for(let d=t,u=r.length;d<u;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Sv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new ku,r.set(n,[o])):i>=s.length?(o=new ku,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ev(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Ft};break;case"SpotLight":e={position:new B,direction:new B,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new B,halfWidth:new B,halfHeight:new B};break}return r[t.id]=e,e}}}function Tv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Av=0;function Rv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Cv(r,t){let e=new Ev,n=Tv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new B);let s=new B,o=new ce,a=new ce;function c(h,d){let u=0,f=0,g=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let v=0,p=0,m=0,y=0,x=0,_=0,S=0,b=0,w=0,R=0,F=0;h.sort(Rv);let M=d===!0?Math.PI:1;for(let H=0,D=h.length;H<D;H++){let P=h[H],U=P.color,L=P.intensity,G=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*L*M,f+=U.g*L*M,g+=U.b*L*M;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],L);F++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){let nt=P.shadow,it=n.get(P);it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,i.directionalShadow[v]=it,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=P.shadow.matrix,_++}i.directional[v]=k,v++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(L*M),k.distance=G,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[m]=k;let nt=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,nt.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[m]=nt.matrix,P.castShadow){let it=n.get(P);it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,i.spotShadow[m]=it,i.spotShadowMap[m]=z,b++}m++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(U).multiplyScalar(L),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=k,y++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*M),k.distance=P.distance,k.decay=P.decay,P.castShadow){let nt=P.shadow,it=n.get(P);it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,it.shadowCameraNear=nt.camera.near,it.shadowCameraFar=nt.camera.far,i.pointShadow[p]=it,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=P.shadow.matrix,S++}i.point[p]=k,p++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(L*M),k.groundColor.copy(P.groundColor).multiplyScalar(L*M),i.hemi[x]=k,x++}}y>0&&(t.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let A=i.hash;(A.directionalLength!==v||A.pointLength!==p||A.spotLength!==m||A.rectAreaLength!==y||A.hemiLength!==x||A.numDirectionalShadows!==_||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==w||A.numLightProbes!==F)&&(i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=F,A.directionalLength=v,A.pointLength=p,A.spotLength=m,A.rectAreaLength=y,A.hemiLength=x,A.numDirectionalShadows=_,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=w,A.numLightProbes=F,i.version=Av++)}function l(h,d){let u=0,f=0,g=0,v=0,p=0,m=d.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let _=h[y];if(_.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(_.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(_.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:i}}function Vu(r,t){let e=new Cv(r,t),n=[],i=[];function s(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Pv(r,t){let e=new WeakMap;function n(s,o=0){let a=e.get(s),c;return a===void 0?(c=new Vu(r,t),e.set(s,[c])):o>=a.length?(c=new Vu(r,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var Jc=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`;function Nv(r,t,e){let n=new Er,i=new dt,s=new dt,o=new Ue,a=new Jc({depthPacking:Mp}),c=new Kc,l={},h=e.maxTextureSize,d={[Ei]:Oe,[Oe]:Ei,[Pe]:Pe},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Iv,fragmentShader:Lv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _t(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let m=this.type;this.render=function(b,w,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let F=r.getRenderTarget(),M=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),H=r.state;H.setBlending(bi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=m!==Jn&&this.type===Jn,P=m===Jn&&this.type!==Jn;for(let U=0,L=b.length;U<L;U++){let G=b[U],z=G.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let k=z.getFrameExtents();if(i.multiply(k),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/k.x),i.x=s.x*k.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/k.y),i.y=s.y*k.y,z.mapSize.y=s.y)),z.map===null||D===!0||P===!0){let it=this.type!==Jn?{minFilter:He,magFilter:He}:{};z.map!==null&&z.map.dispose(),z.map=new ti(i.x,i.y,it),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();let nt=z.getViewportCount();for(let it=0;it<nt;it++){let Q=z.getViewport(it);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),H.viewport(o),z.updateMatrices(G,it),n=z.getFrustum(),_(w,R,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===Jn&&y(z,R),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(F,M,A)};function y(b,w){let R=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(w,null,R,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(w,null,R,f,v,null)}function x(b,w,R,F){let M=null,A=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)M=A;else if(M=R.isPointLight===!0?c:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let H=M.uuid,D=w.uuid,P=l[H];P===void 0&&(P={},l[H]=P);let U=P[D];U===void 0&&(U=M.clone(),P[D]=U,w.addEventListener("dispose",S)),M=U}if(M.visible=w.visible,M.wireframe=w.wireframe,F===Jn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:d[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=r.properties.get(M);H.light=R}return M}function _(b,w,R,F,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let D=t.update(b),P=b.material;if(Array.isArray(P)){let U=D.groups;for(let L=0,G=U.length;L<G;L++){let z=U[L],k=P[z.materialIndex];if(k&&k.visible){let nt=x(b,k,F,M);b.onBeforeShadow(r,b,w,R,D,nt,z),r.renderBufferDirect(R,null,D,nt,b,z),b.onAfterShadow(r,b,w,R,D,nt,z)}}}else if(P.visible){let U=x(b,P,F,M);b.onBeforeShadow(r,b,w,R,D,U,null),r.renderBufferDirect(R,null,D,U,b,null),b.onAfterShadow(r,b,w,R,D,U,null)}}let H=b.children;for(let D=0,P=H.length;D<P;D++)_(H[D],w,R,F,M)}function S(b){b.target.removeEventListener("dispose",S);for(let R in l){let F=l[R],M=b.target.uuid;M in F&&(F[M].dispose(),delete F[M])}}}function Fv(r,t,e){let n=e.isWebGL2;function i(){let O=!1,yt=new Ue,Y=null,ft=new Ue(0,0,0,0);return{setMask:function(bt){Y!==bt&&!O&&(r.colorMask(bt,bt,bt,bt),Y=bt)},setLocked:function(bt){O=bt},setClear:function(bt,ne,he,ze,gn){gn===!0&&(bt*=ze,ne*=ze,he*=ze),yt.set(bt,ne,he,ze),ft.equals(yt)===!1&&(r.clearColor(bt,ne,he,ze),ft.copy(yt))},reset:function(){O=!1,Y=null,ft.set(-1,0,0,0)}}}function s(){let O=!1,yt=null,Y=null,ft=null;return{setTest:function(bt){bt?tt(r.DEPTH_TEST):Mt(r.DEPTH_TEST)},setMask:function(bt){yt!==bt&&!O&&(r.depthMask(bt),yt=bt)},setFunc:function(bt){if(Y!==bt){switch(bt){case Jf:r.depthFunc(r.NEVER);break;case Kf:r.depthFunc(r.ALWAYS);break;case Qf:r.depthFunc(r.LESS);break;case Ao:r.depthFunc(r.LEQUAL);break;case tp:r.depthFunc(r.EQUAL);break;case ep:r.depthFunc(r.GEQUAL);break;case np:r.depthFunc(r.GREATER);break;case ip:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Y=bt}},setLocked:function(bt){O=bt},setClear:function(bt){ft!==bt&&(r.clearDepth(bt),ft=bt)},reset:function(){O=!1,yt=null,Y=null,ft=null}}}function o(){let O=!1,yt=null,Y=null,ft=null,bt=null,ne=null,he=null,ze=null,gn=null;return{setTest:function(ue){O||(ue?tt(r.STENCIL_TEST):Mt(r.STENCIL_TEST))},setMask:function(ue){yt!==ue&&!O&&(r.stencilMask(ue),yt=ue)},setFunc:function(ue,Ze,Bn){(Y!==ue||ft!==Ze||bt!==Bn)&&(r.stencilFunc(ue,Ze,Bn),Y=ue,ft=Ze,bt=Bn)},setOp:function(ue,Ze,Bn){(ne!==ue||he!==Ze||ze!==Bn)&&(r.stencilOp(ue,Ze,Bn),ne=ue,he=Ze,ze=Bn)},setLocked:function(ue){O=ue},setClear:function(ue){gn!==ue&&(r.clearStencil(ue),gn=ue)},reset:function(){O=!1,yt=null,Y=null,ft=null,bt=null,ne=null,he=null,ze=null,gn=null}}}let a=new i,c=new s,l=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,v=[],p=null,m=!1,y=null,x=null,_=null,S=null,b=null,w=null,R=null,F=new Ft(0,0,0),M=0,A=!1,H=null,D=null,P=null,U=null,L=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,nt=r.getParameter(r.VERSION);nt.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(nt)[1]),z=k>=1):nt.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),z=k>=2);let it=null,Q={},Rt=r.getParameter(r.SCISSOR_BOX),X=r.getParameter(r.VIEWPORT),st=new Ue().fromArray(Rt),xt=new Ue().fromArray(X);function At(O,yt,Y,ft){let bt=new Uint8Array(4),ne=r.createTexture();r.bindTexture(O,ne),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let he=0;he<Y;he++)n&&(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)?r.texImage3D(yt,0,r.RGBA,1,1,ft,0,r.RGBA,r.UNSIGNED_BYTE,bt):r.texImage2D(yt+he,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,bt);return ne}let q={};q[r.TEXTURE_2D]=At(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=At(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(q[r.TEXTURE_2D_ARRAY]=At(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=At(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),tt(r.DEPTH_TEST),c.setFunc(Ao),mt(!1),Tt(yh),tt(r.CULL_FACE),Z(bi);function tt(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function Mt(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function ht(O,yt){return f[O]!==yt?(r.bindFramebuffer(O,yt),f[O]=yt,n&&(O===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=yt),O===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=yt)),!0):!1}function N(O,yt){let Y=v,ft=!1;if(O){Y=g.get(yt),Y===void 0&&(Y=[],g.set(yt,Y));let bt=O.textures;if(Y.length!==bt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ne=0,he=bt.length;ne<he;ne++)Y[ne]=r.COLOR_ATTACHMENT0+ne;Y.length=bt.length,ft=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,ft=!0);if(ft)if(e.isWebGL2)r.drawBuffers(Y);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ot(O){return p!==O?(r.useProgram(O),p=O,!0):!1}let J={[Ji]:r.FUNC_ADD,[Bf]:r.FUNC_SUBTRACT,[Uf]:r.FUNC_REVERSE_SUBTRACT};if(n)J[wh]=r.MIN,J[Sh]=r.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(J[wh]=O.MIN_EXT,J[Sh]=O.MAX_EXT)}let at={[Of]:r.ZERO,[zf]:r.ONE,[Hf]:r.SRC_COLOR,[Fc]:r.SRC_ALPHA,[Xf]:r.SRC_ALPHA_SATURATE,[Wf]:r.DST_COLOR,[Vf]:r.DST_ALPHA,[kf]:r.ONE_MINUS_SRC_COLOR,[Dc]:r.ONE_MINUS_SRC_ALPHA,[qf]:r.ONE_MINUS_DST_COLOR,[Gf]:r.ONE_MINUS_DST_ALPHA,[Yf]:r.CONSTANT_COLOR,[$f]:r.ONE_MINUS_CONSTANT_COLOR,[Zf]:r.CONSTANT_ALPHA,[jf]:r.ONE_MINUS_CONSTANT_ALPHA};function Z(O,yt,Y,ft,bt,ne,he,ze,gn,ue){if(O===bi){m===!0&&(Mt(r.BLEND),m=!1);return}if(m===!1&&(tt(r.BLEND),m=!0),O!==Df){if(O!==y||ue!==A){if((x!==Ji||b!==Ji)&&(r.blendEquation(r.FUNC_ADD),x=Ji,b=Ji),ue)switch(O){case Us:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _h:r.blendFunc(r.ONE,r.ONE);break;case Mh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Us:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _h:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Mh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,S=null,w=null,R=null,F.set(0,0,0),M=0,y=O,A=ue}return}bt=bt||yt,ne=ne||Y,he=he||ft,(yt!==x||bt!==b)&&(r.blendEquationSeparate(J[yt],J[bt]),x=yt,b=bt),(Y!==_||ft!==S||ne!==w||he!==R)&&(r.blendFuncSeparate(at[Y],at[ft],at[ne],at[he]),_=Y,S=ft,w=ne,R=he),(ze.equals(F)===!1||gn!==M)&&(r.blendColor(ze.r,ze.g,ze.b,gn),F.copy(ze),M=gn),y=O,A=!1}function lt(O,yt){O.side===Pe?Mt(r.CULL_FACE):tt(r.CULL_FACE);let Y=O.side===Oe;yt&&(Y=!Y),mt(Y),O.blending===Us&&O.transparent===!1?Z(bi):Z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let ft=O.stencilWrite;l.setTest(ft),ft&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),I(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(r.SAMPLE_ALPHA_TO_COVERAGE):Mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(O){H!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),H=O)}function Tt(O){O!==Lf?(tt(r.CULL_FACE),O!==D&&(O===yh?r.cullFace(r.BACK):O===Nf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Mt(r.CULL_FACE),D=O}function Gt(O){O!==P&&(z&&r.lineWidth(O),P=O)}function I(O,yt,Y){O?(tt(r.POLYGON_OFFSET_FILL),(U!==yt||L!==Y)&&(r.polygonOffset(yt,Y),U=yt,L=Y)):Mt(r.POLYGON_OFFSET_FILL)}function T(O){O?tt(r.SCISSOR_TEST):Mt(r.SCISSOR_TEST)}function K(O){O===void 0&&(O=r.TEXTURE0+G-1),it!==O&&(r.activeTexture(O),it=O)}function et(O,yt,Y){Y===void 0&&(it===null?Y=r.TEXTURE0+G-1:Y=it);let ft=Q[Y];ft===void 0&&(ft={type:void 0,texture:void 0},Q[Y]=ft),(ft.type!==O||ft.texture!==yt)&&(it!==Y&&(r.activeTexture(Y),it=Y),r.bindTexture(O,yt||q[O]),ft.type=O,ft.texture=yt)}function ct(){let O=Q[it];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function rt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(O){st.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),st.copy(O))}function It(O){xt.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),xt.copy(O))}function se(O,yt){let Y=d.get(yt);Y===void 0&&(Y=new WeakMap,d.set(yt,Y));let ft=Y.get(O);ft===void 0&&(ft=r.getUniformBlockIndex(yt,O.name),Y.set(O,ft))}function $t(O,yt){let ft=d.get(yt).get(O);h.get(yt)!==ft&&(r.uniformBlockBinding(yt,ft,O.__bindingPointIndex),h.set(yt,ft))}function ge(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},it=null,Q={},f={},g=new WeakMap,v=[],p=null,m=!1,y=null,x=null,_=null,S=null,b=null,w=null,R=null,F=new Ft(0,0,0),M=0,A=!1,H=null,D=null,P=null,U=null,L=null,st.set(0,0,r.canvas.width,r.canvas.height),xt.set(0,0,r.canvas.width,r.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:tt,disable:Mt,bindFramebuffer:ht,drawBuffers:N,useProgram:ot,setBlending:Z,setMaterial:lt,setFlipSided:mt,setCullFace:Tt,setLineWidth:Gt,setPolygonOffset:I,setScissorTest:T,activeTexture:K,bindTexture:et,unbindTexture:ct,compressedTexImage2D:rt,compressedTexImage3D:Wt,texImage2D:ee,texImage3D:Nt,updateUBOMapping:se,uniformBlockBinding:$t,texStorage2D:ut,texStorage3D:Re,texSubImage2D:Ut,texSubImage3D:pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:qt,scissor:Pt,viewport:It,reset:ge}}function Dv(r,t,e,n,i,s,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new dt,d=new WeakMap,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function v(I,T){return g?new OffscreenCanvas(I,T):Do("canvas")}function p(I,T,K,et){let ct=1,rt=Gt(I);if((rt.width>et||rt.height>et)&&(ct=et/Math.max(rt.width,rt.height)),ct<1||T===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let Wt=T?Fo:Math.floor,Ut=Wt(ct*rt.width),pt=Wt(ct*rt.height);u===void 0&&(u=v(Ut,pt));let vt=K?v(Ut,pt):u;return vt.width=Ut,vt.height=pt,vt.getContext("2d").drawImage(I,0,0,Ut,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Ut+"x"+pt+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){let T=Gt(I);return Hc(T.width)&&Hc(T.height)}function y(I){return a?!1:I.wrapS!==Rn||I.wrapT!==Rn||I.minFilter!==He&&I.minFilter!==Ie}function x(I,T){return I.generateMipmaps&&T&&I.minFilter!==He&&I.minFilter!==Ie}function _(I){r.generateMipmap(I)}function S(I,T,K,et,ct=!1){if(a===!1)return T;if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let rt=T;if(T===r.RED&&(K===r.FLOAT&&(rt=r.R32F),K===r.HALF_FLOAT&&(rt=r.R16F),K===r.UNSIGNED_BYTE&&(rt=r.R8)),T===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(rt=r.R8UI),K===r.UNSIGNED_SHORT&&(rt=r.R16UI),K===r.UNSIGNED_INT&&(rt=r.R32UI),K===r.BYTE&&(rt=r.R8I),K===r.SHORT&&(rt=r.R16I),K===r.INT&&(rt=r.R32I)),T===r.RG&&(K===r.FLOAT&&(rt=r.RG32F),K===r.HALF_FLOAT&&(rt=r.RG16F),K===r.UNSIGNED_BYTE&&(rt=r.RG8)),T===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(rt=r.RG8UI),K===r.UNSIGNED_SHORT&&(rt=r.RG16UI),K===r.UNSIGNED_INT&&(rt=r.RG32UI),K===r.BYTE&&(rt=r.RG8I),K===r.SHORT&&(rt=r.RG16I),K===r.INT&&(rt=r.RG32I)),T===r.RGBA){let Wt=ct?Po:ae.getTransfer(et);K===r.FLOAT&&(rt=r.RGBA32F),K===r.HALF_FLOAT&&(rt=r.RGBA16F),K===r.UNSIGNED_BYTE&&(rt=Wt===fe?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT_4_4_4_4&&(rt=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(rt=r.RGB5_A1)}return(rt===r.R16F||rt===r.R32F||rt===r.RG16F||rt===r.RG32F||rt===r.RGBA16F||rt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function b(I,T,K){return x(I,K)===!0||I.isFramebufferTexture&&I.minFilter!==He&&I.minFilter!==Ie?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){return I===He||I===Eh||I===lr?r.NEAREST:r.LINEAR}function R(I){let T=I.target;T.removeEventListener("dispose",R),M(T),T.isVideoTexture&&d.delete(T)}function F(I){let T=I.target;T.removeEventListener("dispose",F),H(T)}function M(I){let T=n.get(I);if(T.__webglInit===void 0)return;let K=I.source,et=f.get(K);if(et){let ct=et[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&A(I),Object.keys(et).length===0&&f.delete(K)}n.remove(I)}function A(I){let T=n.get(I);r.deleteTexture(T.__webglTexture);let K=I.source,et=f.get(K);delete et[T.__cacheKey],o.memory.textures--}function H(I){let T=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ct=0;ct<T.__webglFramebuffer[et].length;ct++)r.deleteFramebuffer(T.__webglFramebuffer[et][ct]);else r.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)r.deleteFramebuffer(T.__webglFramebuffer[et]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=I.textures;for(let et=0,ct=K.length;et<ct;et++){let rt=n.get(K[et]);rt.__webglTexture&&(r.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(K[et])}n.remove(I)}let D=0;function P(){D=0}function U(){let I=D;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),D+=1,I}function L(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function G(I,T){let K=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(K,I,T);return}}e.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+T)}function z(I,T){let K=n.get(I);if(I.version>0&&K.__version!==I.version){xt(K,I,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+T)}function k(I,T){let K=n.get(I);if(I.version>0&&K.__version!==I.version){xt(K,I,T);return}e.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+T)}function nt(I,T){let K=n.get(I);if(I.version>0&&K.__version!==I.version){At(K,I,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+T)}let it={[ns]:r.REPEAT,[Rn]:r.CLAMP_TO_EDGE,[Oc]:r.MIRRORED_REPEAT},Q={[He]:r.NEAREST,[Eh]:r.NEAREST_MIPMAP_NEAREST,[lr]:r.NEAREST_MIPMAP_LINEAR,[Ie]:r.LINEAR,[Ka]:r.LINEAR_MIPMAP_NEAREST,[Qi]:r.LINEAR_MIPMAP_LINEAR},Rt={[wp]:r.NEVER,[Cp]:r.ALWAYS,[Sp]:r.LESS,[pd]:r.LEQUAL,[Ep]:r.EQUAL,[Rp]:r.GEQUAL,[Tp]:r.GREATER,[Ap]:r.NOTEQUAL};function X(I,T,K){if(T.type===On&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ie||T.magFilter===Ka||T.magFilter===lr||T.magFilter===Qi||T.minFilter===Ie||T.minFilter===Ka||T.minFilter===lr||T.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),K?(r.texParameteri(I,r.TEXTURE_WRAP_S,it[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,it[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,it[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,Q[T.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,Q[T.minFilter])):(r.texParameteri(I,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(I,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(T.wrapS!==Rn||T.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(I,r.TEXTURE_MAG_FILTER,w(T.magFilter)),r.texParameteri(I,r.TEXTURE_MIN_FILTER,w(T.minFilter)),T.minFilter!==He&&T.minFilter!==Ie&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===He||T.minFilter!==lr&&T.minFilter!==Qi||T.type===On&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===br&&t.has("OES_texture_half_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function st(I,T){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R));let et=T.source,ct=f.get(et);ct===void 0&&(ct={},f.set(et,ct));let rt=L(T);if(rt!==I.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ct[rt].usedTimes++;let Wt=ct[I.__cacheKey];Wt!==void 0&&(ct[I.__cacheKey].usedTimes--,Wt.usedTimes===0&&A(T)),I.__cacheKey=rt,I.__webglTexture=ct[rt].texture}return K}function xt(I,T,K){let et=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=r.TEXTURE_3D);let ct=st(I,T),rt=T.source;e.bindTexture(et,I.__webglTexture,r.TEXTURE0+K);let Wt=n.get(rt);if(rt.version!==Wt.__version||ct===!0){e.activeTexture(r.TEXTURE0+K);let Ut=ae.getPrimaries(ae.workingColorSpace),pt=T.colorSpace===_i?null:ae.getPrimaries(T.colorSpace),vt=T.colorSpace===_i||Ut===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let qt=y(T)&&m(T.image)===!1,ut=p(T.image,qt,!1,i.maxTextureSize);ut=Tt(T,ut);let Re=m(ut)||a,ee=s.convert(T.format,T.colorSpace),Nt=s.convert(T.type),Pt=S(T.internalFormat,ee,Nt,T.colorSpace,T.isVideoTexture);X(et,T,Re);let It,se=T.mipmaps,$t=a&&T.isVideoTexture!==!0&&Pt!==fd,ge=Wt.__version===void 0||ct===!0,O=rt.dataReady,yt=b(T,ut,Re);if(T.isDepthTexture)Pt=r.DEPTH_COMPONENT,a?T.type===On?Pt=r.DEPTH_COMPONENT32F:T.type===Mi?Pt=r.DEPTH_COMPONENT24:T.type===ts?Pt=r.DEPTH24_STENCIL8:Pt=r.DEPTH_COMPONENT16:T.type===On&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===es&&Pt===r.DEPTH_COMPONENT&&T.type!==Sl&&T.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Mi,Nt=s.convert(T.type)),T.format===Vs&&Pt===r.DEPTH_COMPONENT&&(Pt=r.DEPTH_STENCIL,T.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=ts,Nt=s.convert(T.type))),ge&&($t?e.texStorage2D(r.TEXTURE_2D,1,Pt,ut.width,ut.height):e.texImage2D(r.TEXTURE_2D,0,Pt,ut.width,ut.height,0,ee,Nt,null));else if(T.isDataTexture)if(se.length>0&&Re){$t&&ge&&e.texStorage2D(r.TEXTURE_2D,yt,Pt,se[0].width,se[0].height);for(let Y=0,ft=se.length;Y<ft;Y++)It=se[Y],$t?O&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,It.width,It.height,ee,Nt,It.data):e.texImage2D(r.TEXTURE_2D,Y,Pt,It.width,It.height,0,ee,Nt,It.data);T.generateMipmaps=!1}else $t?(ge&&e.texStorage2D(r.TEXTURE_2D,yt,Pt,ut.width,ut.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut.width,ut.height,ee,Nt,ut.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,ut.width,ut.height,0,ee,Nt,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$t&&ge&&e.texStorage3D(r.TEXTURE_2D_ARRAY,yt,Pt,se[0].width,se[0].height,ut.depth);for(let Y=0,ft=se.length;Y<ft;Y++)It=se[Y],T.format!==Cn?ee!==null?$t?O&&e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,It.width,It.height,ut.depth,ee,It.data,0,0):e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Pt,It.width,It.height,ut.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,It.width,It.height,ut.depth,ee,Nt,It.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Pt,It.width,It.height,ut.depth,0,ee,Nt,It.data)}else{$t&&ge&&e.texStorage2D(r.TEXTURE_2D,yt,Pt,se[0].width,se[0].height);for(let Y=0,ft=se.length;Y<ft;Y++)It=se[Y],T.format!==Cn?ee!==null?$t?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,It.width,It.height,ee,It.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?O&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,It.width,It.height,ee,Nt,It.data):e.texImage2D(r.TEXTURE_2D,Y,Pt,It.width,It.height,0,ee,Nt,It.data)}else if(T.isDataArrayTexture)$t?(ge&&e.texStorage3D(r.TEXTURE_2D_ARRAY,yt,Pt,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,ee,Nt,ut.data)):e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,ut.width,ut.height,ut.depth,0,ee,Nt,ut.data);else if(T.isData3DTexture)$t?(ge&&e.texStorage3D(r.TEXTURE_3D,yt,Pt,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,ee,Nt,ut.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,ut.width,ut.height,ut.depth,0,ee,Nt,ut.data);else if(T.isFramebufferTexture){if(ge)if($t)e.texStorage2D(r.TEXTURE_2D,yt,Pt,ut.width,ut.height);else{let Y=ut.width,ft=ut.height;for(let bt=0;bt<yt;bt++)e.texImage2D(r.TEXTURE_2D,bt,Pt,Y,ft,0,ee,Nt,null),Y>>=1,ft>>=1}}else if(se.length>0&&Re){if($t&&ge){let Y=Gt(se[0]);e.texStorage2D(r.TEXTURE_2D,yt,Pt,Y.width,Y.height)}for(let Y=0,ft=se.length;Y<ft;Y++)It=se[Y],$t?O&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,ee,Nt,It):e.texImage2D(r.TEXTURE_2D,Y,Pt,ee,Nt,It);T.generateMipmaps=!1}else if($t){if(ge){let Y=Gt(ut);e.texStorage2D(r.TEXTURE_2D,yt,Pt,Y.width,Y.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,Nt,ut)}else e.texImage2D(r.TEXTURE_2D,0,Pt,ee,Nt,ut);x(T,Re)&&_(et),Wt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function At(I,T,K){if(T.image.length!==6)return;let et=st(I,T),ct=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+K);let rt=n.get(ct);if(ct.version!==rt.__version||et===!0){e.activeTexture(r.TEXTURE0+K);let Wt=ae.getPrimaries(ae.workingColorSpace),Ut=T.colorSpace===_i?null:ae.getPrimaries(T.colorSpace),pt=T.colorSpace===_i||Wt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,qt=T.image[0]&&T.image[0].isDataTexture,ut=[];for(let Y=0;Y<6;Y++)!vt&&!qt?ut[Y]=p(T.image[Y],!1,!0,i.maxCubemapSize):ut[Y]=qt?T.image[Y].image:T.image[Y],ut[Y]=Tt(T,ut[Y]);let Re=ut[0],ee=m(Re)||a,Nt=s.convert(T.format,T.colorSpace),Pt=s.convert(T.type),It=S(T.internalFormat,Nt,Pt,T.colorSpace),se=a&&T.isVideoTexture!==!0,$t=rt.__version===void 0||et===!0,ge=ct.dataReady,O=b(T,Re,ee);X(r.TEXTURE_CUBE_MAP,T,ee);let yt;if(vt){se&&$t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,O,It,Re.width,Re.height);for(let Y=0;Y<6;Y++){yt=ut[Y].mipmaps;for(let ft=0;ft<yt.length;ft++){let bt=yt[ft];T.format!==Cn?Nt!==null?se?ge&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft,0,0,bt.width,bt.height,Nt,bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft,It,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?ge&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft,0,0,bt.width,bt.height,Nt,Pt,bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft,It,bt.width,bt.height,0,Nt,Pt,bt.data)}}}else{if(yt=T.mipmaps,se&&$t){yt.length>0&&O++;let Y=Gt(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,O,It,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(qt){se?ge&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ut[Y].width,ut[Y].height,Nt,Pt,ut[Y].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,ut[Y].width,ut[Y].height,0,Nt,Pt,ut[Y].data);for(let ft=0;ft<yt.length;ft++){let ne=yt[ft].image[Y].image;se?ge&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft+1,0,0,ne.width,ne.height,Nt,Pt,ne.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft+1,It,ne.width,ne.height,0,Nt,Pt,ne.data)}}else{se?ge&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Nt,Pt,ut[Y]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,Nt,Pt,ut[Y]);for(let ft=0;ft<yt.length;ft++){let bt=yt[ft];se?ge&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft+1,0,0,Nt,Pt,bt.image[Y]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ft+1,It,Nt,Pt,bt.image[Y])}}}x(T,ee)&&_(r.TEXTURE_CUBE_MAP),rt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function q(I,T,K,et,ct,rt){let Wt=s.convert(K.format,K.colorSpace),Ut=s.convert(K.type),pt=S(K.internalFormat,Wt,Ut,K.colorSpace);if(!n.get(T).__hasExternalTextures){let qt=Math.max(1,T.width>>rt),ut=Math.max(1,T.height>>rt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,pt,qt,ut,T.depth,0,Wt,Ut,null):e.texImage2D(ct,rt,pt,qt,ut,0,Wt,Ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),lt(T)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,ct,n.get(K).__webglTexture,0,Z(T)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,ct,n.get(K).__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(I,T,K){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer&&!T.stencilBuffer){let et=a===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(K||lt(T)){let ct=T.depthTexture;ct&&ct.isDepthTexture&&(ct.type===On?et=r.DEPTH_COMPONENT32F:ct.type===Mi&&(et=r.DEPTH_COMPONENT24));let rt=Z(T);lt(T)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,et,T.width,T.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,et,T.width,T.height)}else r.renderbufferStorage(r.RENDERBUFFER,et,T.width,T.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,I)}else if(T.depthBuffer&&T.stencilBuffer){let et=Z(T);K&&lt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,et,r.DEPTH24_STENCIL8,T.width,T.height):lt(T)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,et,r.DEPTH24_STENCIL8,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,I)}else{let et=T.textures;for(let ct=0;ct<et.length;ct++){let rt=et[ct],Wt=s.convert(rt.format,rt.colorSpace),Ut=s.convert(rt.type),pt=S(rt.internalFormat,Wt,Ut,rt.colorSpace),vt=Z(T);K&&lt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,vt,pt,T.width,T.height):lt(T)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,vt,pt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,pt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let et=n.get(T.depthTexture).__webglTexture,ct=Z(T);if(T.depthTexture.format===es)lt(T)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,ct):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(T.depthTexture.format===Vs)lt(T)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,ct):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ht(I){let T=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Mt(T.__webglFramebuffer,I)}else if(K){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]=r.createRenderbuffer(),tt(T.__webglDepthbuffer[et],I,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=r.createRenderbuffer(),tt(T.__webglDepthbuffer,I,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function N(I,T,K){let et=n.get(I);T!==void 0&&q(et.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&ht(I)}function ot(I){let T=I.texture,K=n.get(I),et=n.get(T);I.addEventListener("dispose",F);let ct=I.textures,rt=I.isWebGLCubeRenderTarget===!0,Wt=ct.length>1,Ut=m(I)||a;if(Wt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=T.version,o.memory.textures++),rt){K.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(a&&T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[pt]=[];for(let vt=0;vt<T.mipmaps.length;vt++)K.__webglFramebuffer[pt][vt]=r.createFramebuffer()}else K.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)K.__webglFramebuffer[pt]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(Wt)if(i.drawBuffers)for(let pt=0,vt=ct.length;pt<vt;pt++){let qt=n.get(ct[pt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&lt(I)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let pt=0;pt<ct.length;pt++){let vt=ct[pt];K.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[pt]);let qt=s.convert(vt.format,vt.colorSpace),ut=s.convert(vt.type),Re=S(vt.internalFormat,qt,ut,vt.colorSpace,I.isXRRenderTarget===!0),ee=Z(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,Re,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,K.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),X(r.TEXTURE_CUBE_MAP,T,Ut);for(let pt=0;pt<6;pt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)q(K.__webglFramebuffer[pt][vt],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else q(K.__webglFramebuffer[pt],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);x(T,Ut)&&_(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let pt=0,vt=ct.length;pt<vt;pt++){let qt=ct[pt],ut=n.get(qt);e.bindTexture(r.TEXTURE_2D,ut.__webglTexture),X(r.TEXTURE_2D,qt,Ut),q(K.__webglFramebuffer,I,qt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),x(qt,Ut)&&_(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?pt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,et.__webglTexture),X(pt,T,Ut),a&&T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)q(K.__webglFramebuffer[vt],I,T,r.COLOR_ATTACHMENT0,pt,vt);else q(K.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,pt,0);x(T,Ut)&&_(pt),e.unbindTexture()}I.depthBuffer&&ht(I)}function J(I){let T=m(I)||a,K=I.textures;for(let et=0,ct=K.length;et<ct;et++){let rt=K[et];if(x(rt,T)){let Wt=I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Ut=n.get(rt).__webglTexture;e.bindTexture(Wt,Ut),_(Wt),e.unbindTexture()}}}function at(I){if(a&&I.samples>0&&lt(I)===!1){let T=I.textures,K=I.width,et=I.height,ct=r.COLOR_BUFFER_BIT,rt=[],Wt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=n.get(I),pt=T.length>1;if(pt)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){rt.push(r.COLOR_ATTACHMENT0+vt),I.depthBuffer&&rt.push(Wt);let qt=Ut.__ignoreDepthValues!==void 0?Ut.__ignoreDepthValues:!1;if(qt===!1&&(I.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),pt&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[vt]),qt===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[Wt]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[Wt])),pt){let ut=n.get(T[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ut,0)}r.blitFramebuffer(0,0,K,et,0,0,K,et,ct,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[vt]);let qt=n.get(T[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}}function Z(I){return Math.min(i.maxSamples,I.samples)}function lt(I){let T=n.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(I){let T=o.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function Tt(I,T){let K=I.colorSpace,et=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===zc||K!==Ii&&K!==_i&&(ae.getTransfer(K)===fe?a===!1?t.has("EXT_sRGB")===!0&&et===Cn?(I.format=zc,I.minFilter=Ie,I.generateMipmaps=!1):T=Bo.sRGBToLinear(T):(et!==Cn||ct!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function Gt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=k,this.setTextureCube=nt,this.rebindTextures=N,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=q,this.useMultisampledRTT=lt}function Bv(r,t,e){let n=e.isWebGL2;function i(s,o=_i){let a,c=ae.getTransfer(o);if(s===Si)return r.UNSIGNED_BYTE;if(s===ad)return r.UNSIGNED_SHORT_4_4_4_4;if(s===cd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===fp)return r.BYTE;if(s===pp)return r.SHORT;if(s===Sl)return r.UNSIGNED_SHORT;if(s===od)return r.INT;if(s===Mi)return r.UNSIGNED_INT;if(s===On)return r.FLOAT;if(s===br)return n?r.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===mp)return r.ALPHA;if(s===Cn)return r.RGBA;if(s===gp)return r.LUMINANCE;if(s===xp)return r.LUMINANCE_ALPHA;if(s===es)return r.DEPTH_COMPONENT;if(s===Vs)return r.DEPTH_STENCIL;if(s===zc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===ld)return r.RED;if(s===hd)return r.RED_INTEGER;if(s===vp)return r.RG;if(s===ud)return r.RG_INTEGER;if(s===dd)return r.RGBA_INTEGER;if(s===Qa||s===tc||s===ec||s===nc)if(c===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Qa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Qa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Th||s===Ah||s===Rh||s===Ch)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Th)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ah)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Rh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Ph||s===Ih)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Ph)return c===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Ih)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Lh||s===Nh||s===Fh||s===Dh||s===Bh||s===Uh||s===Oh||s===zh||s===Hh||s===kh||s===Vh||s===Gh||s===Wh||s===qh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Lh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Nh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Fh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Dh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Bh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Uh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Oh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===zh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Hh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===kh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Vh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Gh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Wh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===qh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ic||s===Xh||s===Yh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===ic)return c===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Xh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Yh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===yp||s===$h||s===Zh||s===jh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===ic)return a.COMPRESSED_RED_RGTC1_EXT;if(s===$h)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Zh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===jh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ts?n?r.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var Qc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dt=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uv={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new tn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new zn({extensions:{fragDepth:!0},vertexShader:Ov,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _t(new en(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},el=class extends Ti{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,v=new tl,p=e.getContextAttributes(),m=null,y=null,x=[],_=[],S=new dt,b=null,w=new Ke;w.layers.enable(1),w.viewport=new Ue;let R=new Ke;R.layers.enable(2),R.viewport=new Ue;let F=[w,R],M=new Qc;M.layers.enable(1),M.layers.enable(2);let A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=x[X];return st===void 0&&(st=new vr,x[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=x[X];return st===void 0&&(st=new vr,x[X]=st),st.getGripSpace()},this.getHand=function(X){let st=x[X];return st===void 0&&(st=new vr,x[X]=st),st.getHandSpace()};function D(X){let st=_.indexOf(X.inputSource);if(st===-1)return;let xt=x[st];xt!==void 0&&(xt.update(X.inputSource,X.frame,l||o),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",U);for(let X=0;X<x.length;X++){let st=_[X];st!==null&&(_[X]=null,x[X].disconnect(st))}A=null,H=null,v.reset(),t.setRenderTarget(m),f=null,u=null,d=null,i=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",P),i.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,xt=null,At=null;p.depth&&(At=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?Vs:es,xt=p.stencil?ts:Mi);let q={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(q),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ti(u.textureWidth,u.textureHeight,{format:Cn,type:Si,depthTexture:new qo(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let tt=t.properties.get(y);tt.__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function U(X){for(let st=0;st<X.removed.length;st++){let xt=X.removed[st],At=_.indexOf(xt);At>=0&&(_[At]=null,x[At].disconnect(xt))}for(let st=0;st<X.added.length;st++){let xt=X.added[st],At=_.indexOf(xt);if(At===-1){for(let tt=0;tt<x.length;tt++)if(tt>=_.length){_.push(xt),At=tt;break}else if(_[tt]===null){_[tt]=xt,At=tt;break}if(At===-1)break}let q=x[At];q&&q.connect(xt)}}let L=new B,G=new B;function z(X,st,xt){L.setFromMatrixPosition(st.matrixWorld),G.setFromMatrixPosition(xt.matrixWorld);let At=L.distanceTo(G),q=st.projectionMatrix.elements,tt=xt.projectionMatrix.elements,Mt=q[14]/(q[10]-1),ht=q[14]/(q[10]+1),N=(q[9]+1)/q[5],ot=(q[9]-1)/q[5],J=(q[8]-1)/q[0],at=(tt[8]+1)/tt[0],Z=Mt*J,lt=Mt*at,mt=At/(-J+at),Tt=mt*-J;st.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Tt),X.translateZ(mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let Gt=Mt+mt,I=ht+mt,T=Z-Tt,K=lt+(At-Tt),et=N*ht/I*Gt,ct=ot*ht/I*Gt;X.projectionMatrix.makePerspective(T,K,et,ct,Gt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function k(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;v.texture!==null&&(X.near=v.depthNear,X.far=v.depthFar),M.near=R.near=w.near=X.near,M.far=R.far=w.far=X.far,(A!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,H=M.far,w.near=A,w.far=H,R.near=A,R.far=H,w.updateProjectionMatrix(),R.updateProjectionMatrix(),X.updateProjectionMatrix());let st=X.parent,xt=M.cameras;k(M,st);for(let At=0;At<xt.length;At++)k(xt[At],st);xt.length===2?z(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),nt(X,M,st)};function nt(X,st,xt){xt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=wr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null};let it=null;function Q(X,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let At=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,At=!0);for(let tt=0;tt<xt.length;tt++){let Mt=xt[tt],ht=null;if(f!==null)ht=f.getViewport(Mt);else{let ot=d.getViewSubImage(u,Mt);ht=ot.viewport,tt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(y))}let N=F[tt];N===void 0&&(N=new Ke,N.layers.enable(tt),N.viewport=new Ue,F[tt]=N),N.matrix.fromArray(Mt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Mt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(ht.x,ht.y,ht.width,ht.height),tt===0&&(M.matrix.copy(N.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),At===!0&&M.cameras.push(N)}let q=i.enabledFeatures;if(q&&q.includes("depth-sensing")){let tt=d.getDepthInformation(xt[0]);tt&&tt.isValid&&tt.texture&&v.init(t,tt,i.renderState)}}for(let xt=0;xt<x.length;xt++){let At=_[xt],q=x[xt];At!==null&&q!==void 0&&q.update(At,st,l||o)}v.render(t,M),it&&it(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Rt=new vd;Rt.setAnimationLoop(Q),this.setAnimationLoop=function(X){it=X},this.dispose=function(){}}},Zi=new yn,Hv=new ce;function kv(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xd(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Oe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Oe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),x=y.envMap,_=y.envMapRotation;if(x&&(p.envMap.value=x,Zi.copy(_),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),p.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(Zi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let S=r._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*S,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Oe&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vv(r,t,e,n){let i={},s={},o=[],a=e.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",p));let S=x.program;n.updateUBOMapping(y,S);let b=t.render.frame;s[y.id]!==b&&(u(y),s[y.id]=b)}function h(y){let x=d();y.__bindingPointIndex=x;let _=r.createBuffer(),S=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,S,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let x=i[y.id],_=y.uniforms,S=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let b=0,w=_.length;b<w;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let F=0,M=R.length;F<M;F++){let A=R[F];if(f(A,b,F,S)===!0){let H=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],P=0;for(let U=0;U<D.length;U++){let L=D[U],G=v(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,r.bufferSubData(r.UNIFORM_BUFFER,H+P,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,x,_,S){let b=y.value,w=x+"_"+_;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let R=S[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[w]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(y){let x=y.uniforms,_=0,S=16;for(let w=0,R=x.length;w<R;w++){let F=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,A=F.length;M<A;M++){let H=F[M],D=Array.isArray(H.value)?H.value:[H.value];for(let P=0,U=D.length;P<U;P++){let L=D[P],G=v(L),z=_%S;z!==0&&S-z<G.boundary&&(_+=S-z),H.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=G.storage}}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){let x=y.target;x.removeEventListener("dispose",p);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:m}}var is=class{constructor(t={}){let{canvas:e=Wp(),context:n=null,depth:i=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this._useLegacyLights=!1,this.toneMapping=wi,this.toneMappingExposure=1;let x=this,_=!1,S=0,b=0,w=null,R=-1,F=null,M=new Ue,A=new Ue,H=null,D=new Ft(0),P=0,U=e.width,L=e.height,G=1,z=null,k=null,nt=new Ue(0,0,U,L),it=new Ue(0,0,U,L),Q=!1,Rt=new Er,X=!1,st=!1,xt=null,At=new ce,q=new dt,tt=new B,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return w===null?G:1}let N=n;function ot(C,V){for(let $=0;$<C.length;$++){let j=C[$],W=e.getContext(j,V);if(W!==null)return W}return null}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",yt,!1),N===null){let V=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&V.shift(),N=ot(V,C),N===null)throw ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,at,Z,lt,mt,Tt,Gt,I,T,K,et,ct,rt,Wt,Ut,pt,vt,qt,ut,Re,ee,Nt,Pt,It;function se(){J=new ix(N),at=new J0(N,J,t),J.init(at),Nt=new Bv(N,J,at),Z=new Fv(N,J,at),lt=new ox(N),mt=new bv,Tt=new Dv(N,J,Z,mt,at,Nt,lt),Gt=new Q0(x),I=new nx(x),T=new dm(N,at),Pt=new Z0(N,J,T,at),K=new sx(N,T,lt,Pt),et=new hx(N,K,T,lt),ut=new lx(N,at,Tt),pt=new K0(mt),ct=new Mv(x,Gt,I,J,at,Pt,pt),rt=new kv(x,mt),Wt=new Sv,Ut=new Pv(J,at),qt=new $0(x,Gt,I,Z,et,u,c),vt=new Nv(x,et,at),It=new Vv(N,lt,at,Z),Re=new j0(N,J,lt,at),ee=new rx(N,J,lt,at),lt.programs=ct.programs,x.capabilities=at,x.extensions=J,x.properties=mt,x.renderLists=Wt,x.shadowMap=vt,x.state=Z,x.info=lt}se();let $t=new el(x,N);this.xr=$t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(U,L,!1))},this.getSize=function(C){return C.set(U,L)},this.setSize=function(C,V,$=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,L=V,e.width=Math.floor(C*G),e.height=Math.floor(V*G),$===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(U*G,L*G).floor()},this.setDrawingBufferSize=function(C,V,$){U=C,L=V,G=$,e.width=Math.floor(C*$),e.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,V,$,j){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,V,$,j),Z.viewport(M.copy(nt).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(it)},this.setScissor=function(C,V,$,j){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,V,$,j),Z.scissor(A.copy(it).multiplyScalar(G).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(C){Z.setScissorTest(Q=C)},this.setOpaqueSort=function(C){z=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(C=!0,V=!0,$=!0){let j=0;if(C){let W=!1;if(w!==null){let St=w.texture.format;W=St===dd||St===ud||St===hd}if(W){let St=w.texture.type,Lt=St===Si||St===Mi||St===Sl||St===ts||St===ad||St===cd,Ot=qt.getClearColor(),Vt=qt.getClearAlpha(),Qt=Ot.r,Xt=Ot.g,Zt=Ot.b;Lt?(f[0]=Qt,f[1]=Xt,f[2]=Zt,f[3]=Vt,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=Qt,g[1]=Xt,g[2]=Zt,g[3]=Vt,N.clearBufferiv(N.COLOR,0,g))}else j|=N.COLOR_BUFFER_BIT}V&&(j|=N.DEPTH_BUFFER_BIT),$&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Wt.dispose(),Ut.dispose(),mt.dispose(),Gt.dispose(),I.dispose(),et.dispose(),Pt.dispose(),It.dispose(),ct.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",gn),$t.removeEventListener("sessionend",ue),xt&&(xt.dispose(),xt=null),Ze.stop()};function ge(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=lt.autoReset,V=vt.enabled,$=vt.autoUpdate,j=vt.needsUpdate,W=vt.type;se(),lt.autoReset=C,vt.enabled=V,vt.autoUpdate=$,vt.needsUpdate=j,vt.type=W}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Y(C){let V=C.target;V.removeEventListener("dispose",Y),ft(V)}function ft(C){bt(C),mt.remove(C)}function bt(C){let V=mt.get(C).programs;V!==void 0&&(V.forEach(function($){ct.releaseProgram($)}),C.isShaderMaterial&&ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,j,W,St){V===null&&(V=Mt);let Lt=W.isMesh&&W.matrixWorld.determinant()<0,Ot=Tf(C,V,$,j,W);Z.setMaterial(j,Lt);let Vt=$.index,Qt=1;if(j.wireframe===!0){if(Vt=K.getWireframeAttribute($),Vt===void 0)return;Qt=2}let Xt=$.drawRange,Zt=$.attributes.position,Ee=Xt.start*Qt,ln=(Xt.start+Xt.count)*Qt;St!==null&&(Ee=Math.max(Ee,St.start*Qt),ln=Math.min(ln,(St.start+St.count)*Qt)),Vt!==null?(Ee=Math.max(Ee,0),ln=Math.min(ln,Vt.count)):Zt!=null&&(Ee=Math.max(Ee,0),ln=Math.min(ln,Zt.count));let De=ln-Ee;if(De<0||De===1/0)return;Pt.setup(W,j,Ot,$,Vt);let Wn,_e=Re;if(Vt!==null&&(Wn=T.get(Vt),_e=ee,_e.setIndex(Wn)),W.isMesh)j.wireframe===!0?(Z.setLineWidth(j.wireframeLinewidth*ht()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(W.isLine){let jt=j.linewidth;jt===void 0&&(jt=1),Z.setLineWidth(jt*ht()),W.isLineSegments?_e.setMode(N.LINES):W.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else W.isPoints?_e.setMode(N.POINTS):W.isSprite&&_e.setMode(N.TRIANGLES);if(W.isBatchedMesh)_e.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)_e.renderInstances(Ee,De,W.count);else if($.isInstancedBufferGeometry){let jt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ya=Math.min($.instanceCount,jt);_e.renderInstances(Ee,De,Ya)}else _e.render(Ee,De)};function ne(C,V,$){C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=Oe,C.needsUpdate=!0,jr(C,V,$),C.side=Ei,C.needsUpdate=!0,jr(C,V,$),C.side=Pe):jr(C,V,$)}this.compile=function(C,V,$=null){$===null&&($=C),p=Ut.get($),p.init(),y.push(p),$.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights(x._useLegacyLights);let j=new Set;return C.traverse(function(W){let St=W.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let Ot=St[Lt];ne(Ot,$,W),j.add(Ot)}else ne(St,$,W),j.add(St)}),y.pop(),p=null,j},this.compileAsync=function(C,V,$=null){let j=this.compile(C,V,$);return new Promise(W=>{function St(){if(j.forEach(function(Lt){mt.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){W(C);return}setTimeout(St,10)}J.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let he=null;function ze(C){he&&he(C)}function gn(){Ze.stop()}function ue(){Ze.start()}let Ze=new vd;Ze.setAnimationLoop(ze),typeof self!="undefined"&&Ze.setContext(self),this.setAnimationLoop=function(C){he=C,$t.setAnimationLoop(C),C===null?Ze.stop():Ze.start()},$t.addEventListener("sessionstart",gn),$t.addEventListener("sessionend",ue),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(V),V=$t.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,V,w),p=Ut.get(C,y.length),p.init(),y.push(p),At.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Rt.setFromProjectionMatrix(At),st=this.localClippingEnabled,X=pt.init(this.clippingPlanes,st),v=Wt.get(C,m.length),v.init(),m.push(v),Bn(C,V,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(z,k),this.info.render.frame++,X===!0&&pt.beginShadows();let $=p.state.shadowsArray;if(vt.render($,C,V),X===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),($t.enabled===!1||$t.isPresenting===!1||$t.hasDepthSensing()===!1)&&qt.render(v,C),p.setupLights(x._useLegacyLights),V.isArrayCamera){let j=V.cameras;for(let W=0,St=j.length;W<St;W++){let Lt=j[W];uh(v,C,Lt,Lt.viewport)}}else uh(v,C,V);w!==null&&(Tt.updateMultisampleRenderTarget(w),Tt.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,V),Pt.resetDefaultState(),R=-1,F=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Bn(C,V,$,j){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Rt.intersectsSprite(C)){j&&tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(At);let Lt=et.update(C),Ot=C.material;Ot.visible&&v.push(C,Lt,Ot,$,tt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Rt.intersectsObject(C))){let Lt=et.update(C),Ot=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),tt.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),tt.copy(Lt.boundingSphere.center)),tt.applyMatrix4(C.matrixWorld).applyMatrix4(At)),Array.isArray(Ot)){let Vt=Lt.groups;for(let Qt=0,Xt=Vt.length;Qt<Xt;Qt++){let Zt=Vt[Qt],Ee=Ot[Zt.materialIndex];Ee&&Ee.visible&&v.push(C,Lt,Ee,$,tt.z,Zt)}}else Ot.visible&&v.push(C,Lt,Ot,$,tt.z,null)}}let St=C.children;for(let Lt=0,Ot=St.length;Lt<Ot;Lt++)Bn(St[Lt],V,$,j)}function uh(C,V,$,j){let W=C.opaque,St=C.transmissive,Lt=C.transparent;p.setupLightsView($),X===!0&&pt.setGlobalState(x.clippingPlanes,$),St.length>0&&Ef(W,St,V,$),j&&Z.viewport(M.copy(j)),W.length>0&&Zr(W,V,$),St.length>0&&Zr(St,V,$),Lt.length>0&&Zr(Lt,V,$),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ef(C,V,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let St=at.isWebGL2;xt===null&&(xt=new ti(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?br:Si,minFilter:Qi,samples:St?4:0})),x.getDrawingBufferSize(q),St?xt.setSize(q.x,q.y):xt.setSize(Fo(q.x),Fo(q.y));let Lt=x.getRenderTarget();x.setRenderTarget(xt),x.getClearColor(D),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let Ot=x.toneMapping;x.toneMapping=wi,Zr(C,$,j),Tt.updateMultisampleRenderTarget(xt),Tt.updateRenderTargetMipmap(xt);let Vt=!1;for(let Qt=0,Xt=V.length;Qt<Xt;Qt++){let Zt=V[Qt],Ee=Zt.object,ln=Zt.geometry,De=Zt.material,Wn=Zt.group;if(De.side===Pe&&Ee.layers.test(j.layers)){let _e=De.side;De.side=Oe,De.needsUpdate=!0,dh(Ee,$,j,ln,De,Wn),De.side=_e,De.needsUpdate=!0,Vt=!0}}Vt===!0&&(Tt.updateMultisampleRenderTarget(xt),Tt.updateRenderTargetMipmap(xt)),x.setRenderTarget(Lt),x.setClearColor(D,P),x.toneMapping=Ot}function Zr(C,V,$){let j=V.isScene===!0?V.overrideMaterial:null;for(let W=0,St=C.length;W<St;W++){let Lt=C[W],Ot=Lt.object,Vt=Lt.geometry,Qt=j===null?Lt.material:j,Xt=Lt.group;Ot.layers.test($.layers)&&dh(Ot,V,$,Vt,Qt,Xt)}}function dh(C,V,$,j,W,St){C.onBeforeRender(x,V,$,j,W,St),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(x,V,$,j,C,St),W.transparent===!0&&W.side===Pe&&W.forceSinglePass===!1?(W.side=Oe,W.needsUpdate=!0,x.renderBufferDirect($,V,j,W,C,St),W.side=Ei,W.needsUpdate=!0,x.renderBufferDirect($,V,j,W,C,St),W.side=Pe):x.renderBufferDirect($,V,j,W,C,St),C.onAfterRender(x,V,$,j,W,St)}function jr(C,V,$){V.isScene!==!0&&(V=Mt);let j=mt.get(C),W=p.state.lights,St=p.state.shadowsArray,Lt=W.state.version,Ot=ct.getParameters(C,W.state,St,V,$),Vt=ct.getProgramCacheKey(Ot),Qt=j.programs;j.environment=C.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(C.isMeshStandardMaterial?I:Gt).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",Y),Qt=new Map,j.programs=Qt);let Xt=Qt.get(Vt);if(Xt!==void 0){if(j.currentProgram===Xt&&j.lightsStateVersion===Lt)return ph(C,Ot),Xt}else Ot.uniforms=ct.getUniforms(C),C.onBuild($,Ot,x),C.onBeforeCompile(Ot,x),Xt=ct.acquireProgram(Ot,Vt),Qt.set(Vt,Xt),j.uniforms=Ot.uniforms;let Zt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Zt.clippingPlanes=pt.uniform),ph(C,Ot),j.needsLights=Rf(C),j.lightsStateVersion=Lt,j.needsLights&&(Zt.ambientLightColor.value=W.state.ambient,Zt.lightProbe.value=W.state.probe,Zt.directionalLights.value=W.state.directional,Zt.directionalLightShadows.value=W.state.directionalShadow,Zt.spotLights.value=W.state.spot,Zt.spotLightShadows.value=W.state.spotShadow,Zt.rectAreaLights.value=W.state.rectArea,Zt.ltc_1.value=W.state.rectAreaLTC1,Zt.ltc_2.value=W.state.rectAreaLTC2,Zt.pointLights.value=W.state.point,Zt.pointLightShadows.value=W.state.pointShadow,Zt.hemisphereLights.value=W.state.hemi,Zt.directionalShadowMap.value=W.state.directionalShadowMap,Zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Zt.spotShadowMap.value=W.state.spotShadowMap,Zt.spotLightMatrix.value=W.state.spotLightMatrix,Zt.spotLightMap.value=W.state.spotLightMap,Zt.pointShadowMap.value=W.state.pointShadowMap,Zt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Xt,j.uniformsList=null,Xt}function fh(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=zs.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function ph(C,V){let $=mt.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Tf(C,V,$,j,W){V.isScene!==!0&&(V=Mt),Tt.resetTextureUnits();let St=V.fog,Lt=j.isMeshStandardMaterial?V.environment:null,Ot=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ii,Vt=(j.isMeshStandardMaterial?I:Gt).get(j.envMap||Lt),Qt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Zt=!!$.morphAttributes.position,Ee=!!$.morphAttributes.normal,ln=!!$.morphAttributes.color,De=wi;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(De=x.toneMapping);let Wn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_e=Wn!==void 0?Wn.length:0,jt=mt.get(j),Ya=p.state.lights;if(X===!0&&(st===!0||C!==F)){let xn=C===F&&j.id===R;pt.setState(j,C,xn)}let xe=!1;j.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Ya.state.version||jt.outputColorSpace!==Ot||W.isBatchedMesh&&jt.batching===!1||!W.isBatchedMesh&&jt.batching===!0||W.isInstancedMesh&&jt.instancing===!1||!W.isInstancedMesh&&jt.instancing===!0||W.isSkinnedMesh&&jt.skinning===!1||!W.isSkinnedMesh&&jt.skinning===!0||W.isInstancedMesh&&jt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&jt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&jt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&jt.instancingMorph===!1&&W.morphTexture!==null||jt.envMap!==Vt||j.fog===!0&&jt.fog!==St||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==pt.numPlanes||jt.numIntersection!==pt.numIntersection)||jt.vertexAlphas!==Qt||jt.vertexTangents!==Xt||jt.morphTargets!==Zt||jt.morphNormals!==Ee||jt.morphColors!==ln||jt.toneMapping!==De||at.isWebGL2===!0&&jt.morphTargetsCount!==_e)&&(xe=!0):(xe=!0,jt.__version=j.version);let Vi=jt.currentProgram;xe===!0&&(Vi=jr(j,V,W));let mh=!1,rr=!1,$a=!1,We=Vi.getUniforms(),Gi=jt.uniforms;if(Z.useProgram(Vi.program)&&(mh=!0,rr=!0,$a=!0),j.id!==R&&(R=j.id,rr=!0),mh||F!==C){We.setValue(N,"projectionMatrix",C.projectionMatrix),We.setValue(N,"viewMatrix",C.matrixWorldInverse);let xn=We.map.cameraPosition;xn!==void 0&&xn.setValue(N,tt.setFromMatrixPosition(C.matrixWorld)),at.logarithmicDepthBuffer&&We.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&We.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,rr=!0,$a=!0)}if(W.isSkinnedMesh){We.setOptional(N,W,"bindMatrix"),We.setOptional(N,W,"bindMatrixInverse");let xn=W.skeleton;xn&&(at.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),We.setValue(N,"boneTexture",xn.boneTexture,Tt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(We.setOptional(N,W,"batchingTexture"),We.setValue(N,"batchingTexture",W._matricesTexture,Tt));let Za=$.morphAttributes;if((Za.position!==void 0||Za.normal!==void 0||Za.color!==void 0&&at.isWebGL2===!0)&&ut.update(W,$,Vi),(rr||jt.receiveShadow!==W.receiveShadow)&&(jt.receiveShadow=W.receiveShadow,We.setValue(N,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Gi.envMap.value=Vt,Gi.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),rr&&(We.setValue(N,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&Af(Gi,$a),St&&j.fog===!0&&rt.refreshFogUniforms(Gi,St),rt.refreshMaterialUniforms(Gi,j,G,L,xt),zs.upload(N,fh(jt),Gi,Tt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zs.upload(N,fh(jt),Gi,Tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&We.setValue(N,"center",W.center),We.setValue(N,"modelViewMatrix",W.modelViewMatrix),We.setValue(N,"normalMatrix",W.normalMatrix),We.setValue(N,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let xn=j.uniformsGroups;for(let ja=0,Cf=xn.length;ja<Cf;ja++)if(at.isWebGL2){let gh=xn[ja];It.update(gh,Vi),It.bind(gh,Vi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Vi}function Af(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Rf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,V,$){mt.get(C.texture).__webglTexture=V,mt.get(C.depthTexture).__webglTexture=$;let j=mt.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let $=mt.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,$=0){w=C,S=V,b=$;let j=!0,W=null,St=!1,Lt=!1;if(C){let Vt=mt.get(C);Vt.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(N.FRAMEBUFFER,null),j=!1):Vt.__webglFramebuffer===void 0?Tt.setupRenderTarget(C):Vt.__hasExternalTextures&&Tt.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);let Qt=C.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Lt=!0);let Xt=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?W=Xt[V][$]:W=Xt[V],St=!0):at.isWebGL2&&C.samples>0&&Tt.useMultisampledRTT(C)===!1?W=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[$]:W=Xt,M.copy(C.viewport),A.copy(C.scissor),H=C.scissorTest}else M.copy(nt).multiplyScalar(G).floor(),A.copy(it).multiplyScalar(G).floor(),H=Q;if(Z.bindFramebuffer(N.FRAMEBUFFER,W)&&at.drawBuffers&&j&&Z.drawBuffers(C,W),Z.viewport(M),Z.scissor(A),Z.setScissorTest(H),St){let Vt=mt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,$)}else if(Lt){let Vt=mt.get(C.texture),Qt=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,$||0,Qt)}R=-1},this.readRenderTargetPixels=function(C,V,$,j,W,St,Lt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ot=Ot[Lt]),Ot){Z.bindFramebuffer(N.FRAMEBUFFER,Ot);try{let Vt=C.texture,Qt=Vt.format,Xt=Vt.type;if(Qt!==Cn&&Nt.convert(Qt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=Xt===br&&(J.has("EXT_color_buffer_half_float")||at.isWebGL2&&J.has("EXT_color_buffer_float"));if(Xt!==Si&&Nt.convert(Xt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===On&&(at.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-j&&$>=0&&$<=C.height-W&&N.readPixels(V,$,j,W,Nt.convert(Qt),Nt.convert(Xt),St)}finally{let Vt=w!==null?mt.get(w).__webglFramebuffer:null;Z.bindFramebuffer(N.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(C,V,$=0){let j=Math.pow(2,-$),W=Math.floor(V.image.width*j),St=Math.floor(V.image.height*j);Tt.setTexture2D(V,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,C.x,C.y,W,St),Z.unbindTexture()},this.copyTextureToTexture=function(C,V,$,j=0){let W=V.image.width,St=V.image.height,Lt=Nt.convert($.format),Ot=Nt.convert($.type);Tt.setTexture2D($,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment),V.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,j,C.x,C.y,W,St,Lt,Ot,V.image.data):V.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,j,C.x,C.y,V.mipmaps[0].width,V.mipmaps[0].height,Lt,V.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,j,C.x,C.y,Lt,Ot,V.image),j===0&&$.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(C,V,$,j,W=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=Math.round(C.max.x-C.min.x),Lt=Math.round(C.max.y-C.min.y),Ot=C.max.z-C.min.z+1,Vt=Nt.convert(j.format),Qt=Nt.convert(j.type),Xt;if(j.isData3DTexture)Tt.setTexture3D(j,0),Xt=N.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)Tt.setTexture2DArray(j,0),Xt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,j.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,j.unpackAlignment);let Zt=N.getParameter(N.UNPACK_ROW_LENGTH),Ee=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ln=N.getParameter(N.UNPACK_SKIP_PIXELS),De=N.getParameter(N.UNPACK_SKIP_ROWS),Wn=N.getParameter(N.UNPACK_SKIP_IMAGES),_e=$.isCompressedTexture?$.mipmaps[W]:$.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,_e.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_e.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,C.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,C.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,C.min.z),$.isDataTexture||$.isData3DTexture?N.texSubImage3D(Xt,W,V.x,V.y,V.z,St,Lt,Ot,Vt,Qt,_e.data):j.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,W,V.x,V.y,V.z,St,Lt,Ot,Vt,_e.data):N.texSubImage3D(Xt,W,V.x,V.y,V.z,St,Lt,Ot,Vt,Qt,_e),N.pixelStorei(N.UNPACK_ROW_LENGTH,Zt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ee),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ln),N.pixelStorei(N.UNPACK_SKIP_ROWS,De),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wn),W===0&&j.generateMipmaps&&N.generateMipmap(Xt),Z.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?Tt.setTextureCube(C,0):C.isData3DTexture?Tt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Tt.setTexture2DArray(C,0):Tt.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){S=0,b=0,w=null,Z.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===El?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===la?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},nl=class extends is{};nl.prototype.isWebGL1Renderer=!0;var Xo=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ss=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var il=class extends tn{constructor(t=null,e=1,n=1,i,s,o,a,c,l=He,h=He,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ce,Gu=new ce,yo=[],Wu=new ei,Gv=new ce,pr=new _t,mr=new ni,Hn=class extends _t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Wu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),mr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Is),Gu.multiplyMatrices(n,Is),pr.matrixWorld=Gu,pr.raycast(t,yo);for(let o=0,a=yo.length;o<a;o++){let c=yo[o];c.instanceId=s,c.object=this,e.push(c)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(i*this.count),i,this.count,ld,On));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var rs=class extends Pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qu=new B,Xu=new B,Yu=new ce,Cc=new Sr,_o=new ni,Tr=class extends ye{constructor(t=new ie,e=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)qu.fromBufferAttribute(e,i-1),Xu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=qu.distanceTo(Xu);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=s,t.ray.intersectsSphere(_o)===!1)return;Yu.copy(i).invert(),Cc.copy(t.ray).applyMatrix4(Yu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new B,h=new B,d=new B,u=new B,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=m,_=y-1;x<_;x+=f){let S=g.getX(x),b=g.getX(x+1);if(l.fromBufferAttribute(p,S),h.fromBufferAttribute(p,b),Cc.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(u);R<t.near||R>t.far||e.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let x=m,_=y-1;x<_;x+=f){if(l.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),Cc.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let b=t.ray.origin.distanceTo(u);b<t.near||b>t.far||e.push({distance:b,point:d.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},$u=new B,Zu=new B,$o=class extends Tr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)$u.fromBufferAttribute(e,i),Zu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$u.distanceTo(Zu);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ar=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new ce,sl=new Sr,Mo=new ni,bo=new B,Zo=class extends ye{constructor(t=new ie,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=s,t.ray.intersectsSphere(Mo)===!1)return;ju.copy(i).invert(),sl.copy(t.ray).applyMatrix4(ju);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){let p=l.getX(g);bo.fromBufferAttribute(d,p),Ju(bo,p,c,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)bo.fromBufferAttribute(d,g),Ju(bo,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ju(r,t,e,n,i,s,o){let a=sl.distanceSqToPoint(r);if(a<e){let c=new B;sl.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var ii=class extends tn{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new dt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,i=[],s=[],o=[],a=new B,c=new ce;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Ve(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Rr=class extends _n{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends Rr{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rl(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var wo=new B,Pc=new Rl,Ic=new Rl,Lc=new Rl,os=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(wo.subVectors(i[0],i[1]).add(i[0]),l=wo);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(wo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Pc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,v,p),Ic.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,v,p),Lc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ic.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Lc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Pc.calc(c),Ic.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function Wv(r,t){let e=1-r;return e*e*t}function qv(r,t){return 2*(1-r)*r*t}function Xv(r,t){return r*r*t}function yr(r,t,e,n){return Wv(r,t)+qv(r,e)+Xv(r,n)}function Yv(r,t){let e=1-r;return e*e*e*t}function $v(r,t){let e=1-r;return 3*e*e*r*t}function Zv(r,t){return 3*(1-r)*r*r*t}function jv(r,t){return r*r*r*t}function _r(r,t,e,n,i){return Yv(r,t)+$v(r,e)+Zv(r,n)+jv(r,i)}var jo=class extends _n{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,i.x,s.x,o.x,a.x),_r(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends _n{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,i.x,s.x,o.x,a.x),_r(t,i.y,s.y,o.y,a.y),_r(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends _n{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends _n{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends _n{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(yr(t,i.x,s.x,o.x),yr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends _n{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(yr(t,i.x,s.x,o.x),yr(t,i.y,s.y,o.y),yr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ku(a,c.x,l.x,h.x,d.x),Ku(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new dt().fromArray(i))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:os,CubicBezierCurve:jo,CubicBezierCurve3:ol,EllipseCurve:Rr,LineCurve:Jo,LineCurve3:al,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Qo,SplineCurve:ta}),cl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ea[i.type]().fromJSON(i))}return this}},na=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ko(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new jo(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,o,a,c),this}absellipse(t,e,n,i,s,o,a,c){let l=new Rr(t,e,n,i,s,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var we=class r extends ie{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,v=[],p=n/2,m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function y(){let _=new B,S=new B,b=0,w=(e-t)/n;for(let R=0;R<=s;R++){let F=[],M=R/s,A=M*(e-t)+t;for(let H=0;H<=i;H++){let D=H/i,P=D*c+a,U=Math.sin(P),L=Math.cos(P);S.x=A*U,S.y=-M*n+p,S.z=A*L,d.push(S.x,S.y,S.z),_.set(U,w,L).normalize(),u.push(_.x,_.y,_.z),f.push(D,1-M),F.push(g++)}v.push(F)}for(let R=0;R<i;R++)for(let F=0;F<s;F++){let M=v[F][R],A=v[F+1][R],H=v[F+1][R+1],D=v[F][R+1];h.push(M,A,D),h.push(A,H,D),b+=6}l.addGroup(m,b,0),m+=b}function x(_){let S=g,b=new dt,w=new B,R=0,F=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,p*M,0),u.push(0,M,0),f.push(.5,.5),g++;let A=g;for(let H=0;H<=i;H++){let P=H/i*c+a,U=Math.cos(P),L=Math.sin(P);w.x=F*L,w.y=p*M,w.z=F*U,d.push(w.x,w.y,w.z),u.push(0,M,0),b.x=U*.5+.5,b.y=L*.5*M+.5,f.push(b.x,b.y),g++}for(let H=0;H<i;H++){let D=S+H,P=A+H;_===!0?h.push(P,P+1,D):h.push(P+1,P,D),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},In=class r extends we{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class r extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new B,_=new B,S=new B;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],_),f(e[b+2],S),c(x,_,S,y)}function c(y,x,_,S){let b=S+1,w=[];for(let R=0;R<=b;R++){w[R]=[];let F=y.clone().lerp(_,R/b),M=x.clone().lerp(_,R/b),A=b-R;for(let H=0;H<=A;H++)H===0&&R===b?w[R][H]=F:w[R][H]=F.clone().lerp(M,H/A)}for(let R=0;R<b;R++)for(let F=0;F<2*(b-R)-1;F++){let M=Math.floor(F/2);F%2===0?(u(w[R][M+1]),u(w[R+1][M]),u(w[R][M])):(u(w[R][M+1]),u(w[R+1][M+1]),u(w[R+1][M]))}}function l(y){let x=new B;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(y),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function h(){let y=new B;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];let _=p(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let x=o[y+0],_=o[y+2],S=o[y+4],b=Math.max(x,_,S),w=Math.min(x,_,S);b>.9&&w<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){let y=new B,x=new B,_=new B,S=new B,b=new dt,w=new dt,R=new dt;for(let F=0,M=0;F<s.length;F+=9,M+=6){y.set(s[F+0],s[F+1],s[F+2]),x.set(s[F+3],s[F+4],s[F+5]),_.set(s[F+6],s[F+7],s[F+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),S.copy(y).add(x).add(_).divideScalar(3);let A=p(S);v(b,M+0,y,A),v(w,M+2,x,A),v(R,M+4,_,A)}}function v(y,x,_,S){S<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var as=class extends na{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new na().fromJSON(i))}return this}},Jv={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Sd(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,d,u,f;if(n&&(s=ny(r,t,s,e)),r.length>80*e){a=l=r[0],c=h=r[1];for(let g=e;g<i;g+=e)d=r[g],u=r[g+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Cr(s,o,e,a,c,f,0),o}};function Sd(r,t,e,n,i){let s,o;if(i===fy(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Qu(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Qu(s,r[s],r[s+1],o);return o&&da(o,o.next)&&(Ir(o),o=o.next),o}function cs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(da(e,e.next)||Me(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&ay(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?Qv(r,n,i,s):Kv(r)){t.push(c.i/e|0),t.push(r.i/e|0),t.push(l.i/e|0),Ir(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=ty(cs(r),t,e),Cr(r,t,e,n,i,s,2)):o===2&&ey(r,t,e,n,i,s):Cr(cs(r),t,e,n,i,s,1);break}}}function Kv(r){let t=r.prev,e=r,n=r.next;if(Me(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<s?i<o?i:o:s<o?s:o,d=a<c?a<l?a:l:c<l?c:l,u=i>s?i>o?i:o:s>o?s:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Bs(i,a,s,c,o,l,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qv(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Me(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,h=i.y,d=s.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,v=a>c?a>l?a:l:c>l?c:l,p=h>d?h>u?h:u:d>u?d:u,m=hl(f,g,t,e,n),y=hl(v,p,t,e,n),x=r.prevZ,_=r.nextZ;for(;x&&x.z>=m&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Bs(a,h,c,d,l,u,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&Bs(a,h,c,d,l,u,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Bs(a,h,c,d,l,u,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&Bs(a,h,c,d,l,u,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ty(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!da(i,s)&&Ed(i,n,n.next,s)&&Pr(i,s)&&Pr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ir(n),Ir(n.next),n=r=s),n=n.next}while(n!==r);return cs(n)}function ey(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hy(o,a)){let c=Td(o,a);o=cs(o,o.next),c=cs(c,c.next),Cr(o,t,e,n,i,s,0),Cr(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function ny(r,t,e,n){let i=[],s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=Sd(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(ly(l));for(i.sort(iy),s=0;s<i.length;s++)e=sy(i[s],e);return e}function iy(r,t){return r.x-t.x}function sy(r,t){let e=ry(r,t);if(!e)return t;let n=Td(e,r);return cs(n,n.next),cs(e,e.next)}function ry(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,d;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&Bs(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),Pr(e,r)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&oy(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function oy(r,t){return Me(r.prev,r,t.prev)<0&&Me(t.next,r,r.next)<0}function ay(r,t,e,n){let i=r;do i.z===0&&(i.z=hl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,cy(i)}function cy(r){let t,e,n,i,s,o,a,c,l=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,l*=2}while(o>1);return r}function hl(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ly(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Bs(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function hy(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!uy(r,t)&&(Pr(r,t)&&Pr(t,r)&&dy(r,t)&&(Me(r.prev,r,t.prev)||Me(r,t.prev,t))||da(r,t)&&Me(r.prev,r,r.next)>0&&Me(t.prev,t,t.next)>0)}function Me(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function da(r,t){return r.x===t.x&&r.y===t.y}function Ed(r,t,e,n){let i=Eo(Me(r,t,e)),s=Eo(Me(r,t,n)),o=Eo(Me(e,n,r)),a=Eo(Me(e,n,t));return!!(i!==s&&o!==a||i===0&&So(r,e,t)||s===0&&So(r,n,t)||o===0&&So(e,r,n)||a===0&&So(e,t,n))}function So(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Eo(r){return r>0?1:r<0?-1:0}function uy(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Pr(r,t){return Me(r.prev,r,r.next)<0?Me(r,t,r.next)>=0&&Me(r,r.prev,t)>=0:Me(r,t,r.prev)<0||Me(r,r.next,t)<0}function dy(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Td(r,t){let e=new ul(r.i,r.x,r.y),n=new ul(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Qu(r,t,e,n){let i=new ul(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ir(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ul(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fy(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Mr=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];td(t),ed(n,t);let o=t.length;e.forEach(td);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,ed(n,e[c]);let a=Jv.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function td(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ed(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Ws=class r extends ie{constructor(t=new as([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(i,3)),this.setAttribute("uv",new zt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:py,x,_=!1,S,b,w,R;m&&(x=m.getSpacedPoints(h),_=!0,u=!1,S=m.computeFrenetFrames(h,!1),b=new B,w=new B,R=new B),u||(p=0,f=0,g=0,v=0);let F=a.extractPoints(l),M=F.shape,A=F.holes;if(!Mr.isClockWise(M)){M=M.reverse();for(let N=0,ot=A.length;N<ot;N++){let J=A[N];Mr.isClockWise(J)&&(A[N]=J.reverse())}}let D=Mr.triangulateShape(M,A),P=M;for(let N=0,ot=A.length;N<ot;N++){let J=A[N];M=M.concat(J)}function U(N,ot,J){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(ot,J)}let L=M.length,G=D.length;function z(N,ot,J){let at,Z,lt,mt=N.x-ot.x,Tt=N.y-ot.y,Gt=J.x-N.x,I=J.y-N.y,T=mt*mt+Tt*Tt,K=mt*I-Tt*Gt;if(Math.abs(K)>Number.EPSILON){let et=Math.sqrt(T),ct=Math.sqrt(Gt*Gt+I*I),rt=ot.x-Tt/et,Wt=ot.y+mt/et,Ut=J.x-I/ct,pt=J.y+Gt/ct,vt=((Ut-rt)*I-(pt-Wt)*Gt)/(mt*I-Tt*Gt);at=rt+mt*vt-N.x,Z=Wt+Tt*vt-N.y;let qt=at*at+Z*Z;if(qt<=2)return new dt(at,Z);lt=Math.sqrt(qt/2)}else{let et=!1;mt>Number.EPSILON?Gt>Number.EPSILON&&(et=!0):mt<-Number.EPSILON?Gt<-Number.EPSILON&&(et=!0):Math.sign(Tt)===Math.sign(I)&&(et=!0),et?(at=-Tt,Z=mt,lt=Math.sqrt(T)):(at=mt,Z=Tt,lt=Math.sqrt(T/2))}return new dt(at/lt,Z/lt)}let k=[];for(let N=0,ot=P.length,J=ot-1,at=N+1;N<ot;N++,J++,at++)J===ot&&(J=0),at===ot&&(at=0),k[N]=z(P[N],P[J],P[at]);let nt=[],it,Q=k.concat();for(let N=0,ot=A.length;N<ot;N++){let J=A[N];it=[];for(let at=0,Z=J.length,lt=Z-1,mt=at+1;at<Z;at++,lt++,mt++)lt===Z&&(lt=0),mt===Z&&(mt=0),it[at]=z(J[at],J[lt],J[mt]);nt.push(it),Q=Q.concat(it)}for(let N=0;N<p;N++){let ot=N/p,J=f*Math.cos(ot*Math.PI/2),at=g*Math.sin(ot*Math.PI/2)+v;for(let Z=0,lt=P.length;Z<lt;Z++){let mt=U(P[Z],k[Z],at);At(mt.x,mt.y,-J)}for(let Z=0,lt=A.length;Z<lt;Z++){let mt=A[Z];it=nt[Z];for(let Tt=0,Gt=mt.length;Tt<Gt;Tt++){let I=U(mt[Tt],it[Tt],at);At(I.x,I.y,-J)}}}let Rt=g+v;for(let N=0;N<L;N++){let ot=u?U(M[N],Q[N],Rt):M[N];_?(w.copy(S.normals[0]).multiplyScalar(ot.x),b.copy(S.binormals[0]).multiplyScalar(ot.y),R.copy(x[0]).add(w).add(b),At(R.x,R.y,R.z)):At(ot.x,ot.y,0)}for(let N=1;N<=h;N++)for(let ot=0;ot<L;ot++){let J=u?U(M[ot],Q[ot],Rt):M[ot];_?(w.copy(S.normals[N]).multiplyScalar(J.x),b.copy(S.binormals[N]).multiplyScalar(J.y),R.copy(x[N]).add(w).add(b),At(R.x,R.y,R.z)):At(J.x,J.y,d/h*N)}for(let N=p-1;N>=0;N--){let ot=N/p,J=f*Math.cos(ot*Math.PI/2),at=g*Math.sin(ot*Math.PI/2)+v;for(let Z=0,lt=P.length;Z<lt;Z++){let mt=U(P[Z],k[Z],at);At(mt.x,mt.y,d+J)}for(let Z=0,lt=A.length;Z<lt;Z++){let mt=A[Z];it=nt[Z];for(let Tt=0,Gt=mt.length;Tt<Gt;Tt++){let I=U(mt[Tt],it[Tt],at);_?At(I.x,I.y+x[h-1].y,x[h-1].x+J):At(I.x,I.y,d+J)}}}X(),st();function X(){let N=i.length/3;if(u){let ot=0,J=L*ot;for(let at=0;at<G;at++){let Z=D[at];q(Z[2]+J,Z[1]+J,Z[0]+J)}ot=h+p*2,J=L*ot;for(let at=0;at<G;at++){let Z=D[at];q(Z[0]+J,Z[1]+J,Z[2]+J)}}else{for(let ot=0;ot<G;ot++){let J=D[ot];q(J[2],J[1],J[0])}for(let ot=0;ot<G;ot++){let J=D[ot];q(J[0]+L*h,J[1]+L*h,J[2]+L*h)}}n.addGroup(N,i.length/3-N,0)}function st(){let N=i.length/3,ot=0;xt(P,ot),ot+=P.length;for(let J=0,at=A.length;J<at;J++){let Z=A[J];xt(Z,ot),ot+=Z.length}n.addGroup(N,i.length/3-N,1)}function xt(N,ot){let J=N.length;for(;--J>=0;){let at=J,Z=J-1;Z<0&&(Z=N.length-1);for(let lt=0,mt=h+p*2;lt<mt;lt++){let Tt=L*lt,Gt=L*(lt+1),I=ot+at+Tt,T=ot+Z+Tt,K=ot+Z+Gt,et=ot+at+Gt;tt(I,T,K,et)}}}function At(N,ot,J){c.push(N),c.push(ot),c.push(J)}function q(N,ot,J){Mt(N),Mt(ot),Mt(J);let at=i.length/3,Z=y.generateTopUV(n,i,at-3,at-2,at-1);ht(Z[0]),ht(Z[1]),ht(Z[2])}function tt(N,ot,J,at){Mt(N),Mt(ot),Mt(at),Mt(ot),Mt(J),Mt(at);let Z=i.length/3,lt=y.generateSideWallUV(n,i,Z-6,Z-3,Z-2,Z-1);ht(lt[0]),ht(lt[1]),ht(lt[3]),ht(lt[1]),ht(lt[2]),ht(lt[3])}function Mt(N){i.push(c[N*3+0]),i.push(c[N*3+1]),i.push(c[N*3+2])}function ht(N){s.push(N.x),s.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return my(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ea[i.type]().fromJSON(i)),new r(n,t.options)}},py={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new dt(s,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-d),new dt(u,1-g),new dt(v,1-m)]:[new dt(a,1-c),new dt(h,1-d),new dt(f,1-g),new dt(p,1-m)]}};function my(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ci=class r extends ll{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ln=class r extends ie{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new B,u=new B,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],x=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let b=S/e;d.x=-t*Math.cos(i+b*s)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+b*s)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(b+_,1-x),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let x=h[m][y+1],_=h[m][y],S=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&f.push(x,_,b),(m!==n-1||c<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var si=class r extends ie{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new B,d=new B,u=new B;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let v=g/i*s,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(v,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qs=class r extends ie{constructor(t=new Qo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new dt,h=new B,d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function v(){for(let x=0;x<e;x++)p(x);p(s===!1?e:0),y(),m()}function p(x){h=t.getPointAt(x/e,h);let _=o.normals[x],S=o.binormals[x];for(let b=0;b<=i;b++){let w=b/i*Math.PI*2,R=Math.sin(w),F=-Math.cos(w);c.x=F*_.x+R*S.x,c.y=F*_.y+R*S.y,c.z=F*_.z+R*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){let S=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),w=(i+1)*x+_,R=(i+1)*(x-1)+_;g.push(S,b,R),g.push(b,w,R)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Mn=class extends Pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ls=class extends Pn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pi=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function To(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function gy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Xs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:s=t,a=2*e-n;break;case Qh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,c=2*n-e;break;case Qh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,x=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let S=0;S!==a;++S)s[S]=m*o[h+S]+y*o[l+S]+x*o[c+S]+_*o[d+S];return s}},fl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},pl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&gy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[u+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Co;var hs=class extends Nn{};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ro;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Nn{};ml.prototype.ValueTypeName="color";var gl=class extends Nn{};gl.prototype.ValueTypeName="number";var xl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ai.slerpFlat(s,0,o,l-a,o,l,c);return s}},Lr=class extends Nn{InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.DefaultInterpolation=Co;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Nn{};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ro;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Nn{};vl.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},xy=new yl,_l=class{constructor(t){this.manager=t!==void 0?t:xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},sa=class extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nc=new ce,nd=new B,id=new B,Ml=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bl=class extends Ml{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cl="\\[\\]\\.:\\/",vy=new RegExp("["+Cl+"]","g"),Pl="[^"+Cl+"]",yy="[^"+Cl.replace("\\.","")+"]",_y=/((?:WC+[\/:])*)/.source.replace("WC",Pl),My=/(WCOD+)?/.source.replace("WCOD",yy),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),Sy=new RegExp("^"+_y+My+by+wy+"$"),Ey=["material","materials","bones","map"],wl=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(t){let e=Sy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ey.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=wl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ib=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var ri=[{at:1100},{at:4790}],re=11550,$s=90,Nr=2,Ad="alpine-spiral-v3",fa=7200,Fi=["\u8D77\u6B65\u70ED\u8EAB","\u7EC8\u70B9\u51B2\u523A"].map((r,t)=>({name:r,number:t+1,start:t*fa,end:Math.min(re,(t+1)*fa)})),Di={simple:165,simpleBoost:260,advanced:225,boost:320},le=100,Il=3,oi=[480,4040],pa=[[1240,1580],[4990,5310]],bn=[[2660,3260],[5720,6320]],Ct=.1,Bt={entrance:1670,outlet:2200,landing:2270,lane:.55,halfWidth:2.1,cruiseStretch:2.52},Bi=[{at:Bt.entrance,halfLength:21},{at:Bt.outlet,halfLength:31}],nn=Fi.map(({start:r},t)=>{let e=r+(t===0?6380:2650);return{start:e,enter:e+155,leave:e+(t===0?615:915),end:e+(t===0?760:1090)}}),te=5.8,Yt=(r,t,e)=>Math.max(t,Math.min(e,r)),Ye=[[-300,-2.8],[320,4],[bn[0][0]-1250,0],[bn[0][1]+100,0],[3795,-1.8],[bn[1][0]-1250,0],[fa,0]];oi.push(7840);ri.push({at:8860},{at:11290});pa.push([9300,9700]);Ye.push([7840,-3],[8540,0]);Ye.push([re+700,0]);function Rd(r){return Fi[Yt(Math.floor(r/fa),0,Fi.length-1)]}function Cd(r){for(let t=1;t<Ye.length;t++)if(r<=Ye[t][0])return[Ye[t-1],Ye[t]];return[Ye[Ye.length-2],Ye[Ye.length-1]]}function $e(r){let[[t,e],[n,i]]=Cd(r),s=Yt((r-t)/(n-t),0,1),o=s*s*s*(10+s*(-15+6*s));return e+(i-e)*o}function Pd(r){let[[t,e],[n,i]]=Cd(r),s=Yt((r-t)/(n-t),0,1);return(i-e)*30*s*s*(1-s)*(1-s)/((n-t)*Ct)}var fn=r=>-Math.atan(Pd(r));function Ae(r,t=0){let e=Pd(r),n=1/Math.hypot(1,e);return{x:$e(r)+t*n,z:-r*Ct+t*e*n}}var Zs=(r,t=0,e=1)=>Math.max(t,Math.min(e,r)),js=(r,t,e)=>{let n=Zs((e-r)/(t-r));return n*n*(3-2*n)};function Id(r){let t=e=>e[Math.floor(r()*e.length)];return{wing:t(["straight","swept","delta"]),profile:t(["glide","arc"]),trail:t(["cyan","gold","mint"]),duration:Math.round((3.8+r()*2.2)*10)/10,height:Math.round((6+r()*4)*10)/10}}function Ll(r,t){return r.profile==="arc"?1.45*(1-t)+(r.height-1.45*.5)*Math.sin(Math.PI*t):t<.28?1.45+(r.height-1.45)*js(0,.28,t):t<.6?r.height+Math.sin((t-.28)/.32*Math.PI)*.14:r.height*(1-js(.6,1,t))}function Ui(r,t,e=18){let n={module:r,height:0,deploy:0,retract:0,pitch:0,bank:0,squash:0,impact:0,airTime:0,airborne:!1,phase:"drive",label:"\u5C0F\u8F66\u884C\u9A76"};if(!r||t<0)return n;if(t<r.duration){let i=t/r.duration,s=.001;n.airborne=!0,n.airTime=t,n.height=Ll(r,i),n.deploy=js(.015,.22,i),n.retract=js(.1,.28,i)*(1-js(.78,.96,i));let o=(Ll(r,Zs(i+s))-Ll(r,Zs(i-s)))/(2*s*r.duration);n.pitch=Zs(Math.atan2(o,Math.max(8,e)),-.27,.36),n.bank=Math.sin(i*Math.PI*2)*.09*n.deploy,n.phase=i<.22?"transform":i<.78?"flight":"descent",n.label=i<.22?"\u5C55\u7FFC \xB7 \u6536\u8F6E":i<.78?"\u98DE\u673A\u6ED1\u7FD4":"\u653E\u8F6E \xB7 \u51C6\u5907\u7740\u9646"}else{let i=t-r.duration;n.deploy=1-js(0,.65,i),n.impact=1-Zs(i/.85),n.squash=-.16*Math.sin(Zs(i/.5)*Math.PI)*Math.exp(-i*3),n.pitch=-.035*Math.sin(i*14)*Math.exp(-i*5),n.airTime=r.duration,n.phase=i<.7?"landing":"drive",n.label=i<.7?"\u89E6\u5730 \xB7 \u6536\u7FFC":"\u53D8\u56DE\u5C0F\u8F66"}return n}var Ht={mine:{start:2670,end:3210,rubble:2940,lane:-.55},rock:3730,wind:{start:4170,end:4540},truck:5510,log:(nn[0].enter+nn[0].leave)/2,ice:{start:7250,end:7560},jet:(Bt.entrance+Bt.outlet)/2};function sn(r){let t=Yt(r,0,1);return t*t*(3-2*t)}function ma(r){let{start:t,end:e,lane:n}=Ht.mine,i=t+70,s=e-95,o=Yt((r-i)/(s-i),0,1),a=2*Math.PI*o*o*o*(10+o*(-15+6*o)),c=2*Math.PI*30*o*o*(1-o)*(1-o)/((s-i)*Ct),l=-1.35*Math.sin(a),h=-1.35*Math.cos(a)*c,d=1.15*Math.sin(Math.PI*o)**2,u=2.25*Math.sin(a)*c+1.15*Math.PI*Math.sin(2*Math.PI*o)/((s-i)*Ct);return{lane:n+l/te,height:d+2.25*(1-Math.cos(a)),roll:-a,yaw:-Math.atan(h),pitch:Math.atan2(u,Math.hypot(1,h)),stretch:Math.hypot(1,h,u)}}function Ld(r){return sn((r-Ht.mine.start)/48)*sn((Ht.mine.end-r)/52)}function Fr(r){let{start:t,end:e}=Ht.ice;return 1+.55*Math.cos(2*Math.PI*(r-t)/(e-t))}function ga(r,t){let{start:e,end:n}=Ht.ice;return r<=e||r>=n?0:sn((r-e)/28)*sn((n-r)/32)*sn((t*te-Fr(r))/.8)}function Nd(r,t){return t?sn((r-Ht.wind.start)/75)*sn((Ht.wind.end-r)/85):0}function Nl(r,t){let e=sn((r-.38)/1.05);return{x:t*(10.8-7.35*e),y:1.02+5.4*(1-e*e)+.55*Math.sin(Math.PI*e),rotation:t*e*5.2,shadow:.28+.72*e}}function Fl(r,t){return t*(11-22*sn((r-.48)/3.45))}function Dl(r,t){return{x:t*(3.5+.34*Math.sin(r*.83)),angle:.48+Math.sin(r*.91)*.65}}function Fd(r){return{side:r%2?1:-1,windSide:r%4<2?-1:1,rockTime:0,truckTime:0,hits:new Set,onRail:!1,railBlend:0,railPose:null,windOffset:0,iceVelocity:0,jetUsed:!1}}function Dd(r,t,e,n){for(let[i,s,o]of[[Ht.rock,245,"rockTime"],[Ht.truck,330,"truckTime"]]){let a=i-s;if(e<a||t>i+150)continue;let c=t>=a?1:(e-a)/Math.max(.001,e-t);r[o]+=n*Yt(c,0,1)}}function Bd(r,t,e,n,i){let s=t*te,o=r.side,a=Nl(r.rockTime,o);if(Math.abs(e-Ht.rock)<22&&a.y<2.25&&Math.abs(s-a.x)<1.83)return{id:"rock",name:"\u649E\u4E0A\u843D\u77F3",x:a.x,heavy:!0};let c=Fl(r.truckTime,o);if(Math.abs(e-Ht.truck)<21&&Math.abs(s-c)<3.12)return{id:"truck",name:"\u78B0\u5230\u8FD0\u6728\u8F66",x:c,heavy:!0};if(!r.onRail&&Math.abs(e-Ht.mine.rubble)<22&&Math.abs(s+2.2)<1.7)return{id:"rubble",name:"\u78B0\u5230\u788E\u77F3\u5806",x:-2.2,heavy:!0};if(i>.6&&Math.abs(e-Ht.log)<42){let l=Dl(n,o),h=s-l.x,d=(Ht.log-e)*Ct,u=Math.cos(l.angle),f=Math.sin(l.angle),g=Yt(h*u-d*f,-1.85,1.85);if(Math.abs(h-g*u)<1.22&&Math.abs(d+g*f)<1.65)return{id:"log",name:"\u78B0\u5230\u6D6E\u6728",x:l.x,heavy:!1}}return null}var Js=[-.55,0,.55],Od=3,ya=Od+2,Ud=650,va=[{id:"watermelon",name:"\u897F\u74DC",english:"watermelon"},{id:"apple",name:"\u82F9\u679C",english:"apple"},{id:"banana",name:"\u9999\u8549",english:"banana"},{id:"grapes",name:"\u8461\u8404",english:"grapes"},{id:"orange",name:"\u6A59\u5B50",english:"orange"}];function zd(r){let t=(Math.floor(Math.random()*4294967296)^Date.now())>>>0;return t===r?t+1>>>0:t}function Bl(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function xa(r,t){let e=r.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function Ay(r,t){return r>=le+720&&r<=re-260&&Math.abs(r-Ht.truck)>240&&Math.abs(r-Ht.rock)>160&&Math.abs(r-Ht.log)>160&&Math.abs(r-Bt.entrance)>150&&(r<Bt.outlet-150||r>Ht.mine.end+160)&&(r<Ht.ice.start-100||r>Ht.ice.end+100)&&!t.some(e=>r>=e.at-220&&r<=e.clearUntil)&&!ri.some(e=>r>=e.at-510&&r<=e.at+320)&&!bn.some(([e,n])=>Math.abs(r-e)<=190||Math.abs(r-n)<=190)}function Hd(r){let t=Bl(r),e=Bl(r^5370234),n=oi.map((d,u)=>{var y,x,_;let f=Id(e),g=(x=(y=bn.find(([S])=>S>d))==null?void 0:y[0])!=null?x:re,v=Math.min(g,(_=oi[u+1])!=null?_:re,re),p=d<Bt.entrance?Bt.entrance-d-160:1/0,m=Math.min(220*f.duration,v-d-650,p);return{...f,at:d,index:u,speedLimit:m/f.duration,clearUntil:d+Math.max(720,m+330)}}),i=[],s=Bl(r^469581),o=nn.filter((d,u)=>u===0||s()<.55);for(let d of Fi){let u=d.number===1?Od:2,f=[],g=i.length?i[i.length-1].at:-1/0;for(let _=d.start+160;_<=d.end-160;_+=20)Ay(_,n)&&_-g>=Ud&&!o.some(S=>_>=S.start-85&&_<S.enter+90||_>S.leave-90&&_<=S.end+85)&&f.push(_);let v=0,p=f.map(_=>{for(;v<f.length&&f[v]<_+Ud;)v++;return v}),m=new Array(f.length+1).fill(0);for(let _=f.length-1;_>=0;_--)m[_]=Math.max(m[_+1],1+m[p[_]]);if(m[0]<u)throw new Error("\u8D5B\u6BB5\u6CA1\u6709\u8DB3\u591F\u7684\u5B89\u5168\u969C\u788D\u4F4D\u7F6E");let y=xa(u===2?[!1,!0]:[!1,!0,!0],t),x=0;for(let _=u;_>0;_--){let S=[];for(let F=x;F<f.length;F++)m[p[F]]>=_-1&&S.push(F);let b=S[Math.floor(t()*S.length)],w=f[b],R=w>=Bt.entrance-120&&w<=Bt.landing+100?Js.filter(F=>F!==Bt.lane):Js;i.push({at:w,lane:R[Math.floor(t()*R.length)],big:y.pop()}),x=p[b]}}let a=[],c=[],l=null,h=ri.map(d=>{a.length||(a=xa(va,t),a[a.length-1].id===l&&([a[0],a[a.length-1]]=[a[a.length-1],a[0]])),c.length||(c=xa([0,1,2],t));let u=a.pop(),f=c.pop(),g=xa(va.filter(v=>v.id!==u.id),t).slice(0,2);return g.splice(f,0,u),l=u.id,{at:d.at,lane:Js[f],fruit:u,choices:g}});return{obstacles:i,gates:h,flights:n,waters:o}}function Ul(r){let t={},e=new Ln(1,12,8),n=(u,f,g,v,p,m,y=m,x=m)=>{let _=new _t(e,r(f));return _.position.set(g,v,p),_.scale.set(m,y,x),u.add(_),_},i=u=>{let f=new Dt;return f.name=`fruit-${u}`,t[u]=f,f},s=(u,f)=>{let g=new _t(new we(.035,.045,.18,6),r("#73553a"));g.position.y=f,u.add(g);let v=n(u,"#398d43",.15,f+.04,0,.22,.045,.1);v.rotation.z=.35},o=i("watermelon");n(o,"#69b745",0,0,0,.56,.49,.56);for(let u=0;u<8;u++){let f=new _t(new Ln(1,3,8,u*Math.PI/4,.13),r("#237342"));f.scale.set(.565,.495,.565),o.add(f)}let a=i("apple");n(a,"#ed4b43",0,0,0,.48,.44,.48),s(a,.47);let c=i("orange");n(c,"#ffa52b",0,0,0,.47),s(c,.48);let l=i("grapes");for(let[u,f,g]of[[-.2,.22,0],[.2,.22,0],[0,.27,-.21],[0,.13,.24],[-.15,-.1,0],[.15,-.1,.16],[0,-.36,.07]])n(l,"#9555c7",u,f,g,.205);s(l,.56);let h=i("banana"),d=new os([new B(-.47,.22,0),new B(-.3,-.1,0),new B(0,-.22,0),new B(.3,-.1,0),new B(.47,.22,0)]);return h.add(new _t(new qs(d,12,.13,7,!1),r("#ffdb4d"))),n(h,"#79633b",-.47,.22,0,.075),n(h,"#79633b",.47,.22,0,.075),t}function kd(r){let t=new Dt,e=new Dt;t.add(e);let n={},i=b=>n[b]||(n[b]=r?r(b):new Mn({color:b,roughness:.42,metalness:.08}));function s(b,w,R,F,M,A,H,D){let P=new _t(new Te(A,H,D),i(w));return P.position.set(R,F,M),P.castShadow=!0,b.add(P),P}let o="#dd413a",a="#fff0cc",c="#243643";function l(b,w,R,F=!1){let M=[],A=[];for(let[L,G,z,k]of R){let nt=Math.min(.13,(k-z)*.28);for(let[it,Q]of[[-G*.88,z],[G*.88,z],[G,z+nt],[G,k-nt],[G*.8,k],[-G*.8,k],[-G,k-nt],[-G,z+nt]])M.push(it,Q,L)}for(let L=0;L<R.length-1;L++)for(let G=0;G<8;G++){let z=L*8+G,k=L*8+(G+1)%8;A.push(z,k,k+8,z,k+8,z+8)}let H=(R.length-1)*8;for(let L=1;L<7;L++)A.push(0,L+1,L,H,H+L,H+L+1);let D=new ie;D.setAttribute("position",new zt(M,3)),D.setIndex(A);let P=D.toNonIndexed();P.computeVertexNormals(),D.dispose();let U=new _t(P,i(w));if(b.add(U),F){let L=[],G=[];for(let k of[-1,1])R.forEach(([nt,,,it],Q)=>{let Rt=L.length/3;L.push(k*.24-.08,it+.008,nt,k*.24+.08,it+.008,nt),Q&&G.push(Rt-2,Rt,Rt-1,Rt-1,Rt,Rt+1)});let z=new ie;z.setAttribute("position",new zt(L,3)),z.setIndex(G),z.computeVertexNormals(),b.add(new _t(z,i(a)))}}l(e,o,[[-1.63,.75,.38,.73],[-1.37,.9,.32,.88],[-.61,.98,.32,1.02],[.62,1,.32,1],[1.38,.94,.36,.88],[1.59,.83,.42,.84]],!0);let h=new Dt;e.add(h),l(h,"#31566c",[[-.78,.77,.92,1.02],[-.32,.66,.98,1.49],[.41,.68,.96,1.48],[.91,.79,.9,1.01]]);for(let[b,w,R,F]of[[-.78,-.32,1.02,1.49],[.91,.41,1.01,1.48]]){let M=[],A=[];for(let[D,P]of[[.07,"#355668"],[.48,"#5c8792"],[.5,"#769ba1"],[.93,"#a8c3bf"]]){let U=R+(F-R)*D+.009,L=b+(w-b)*D,G=.58-.079*D;M.push(-G,U,L,G,U,L);let z=new Ft(P);A.push(z.r,z.g,z.b,z.r,z.g,z.b)}let H=new ie;H.setAttribute("position",new zt(M,3)),H.setAttribute("color",new zt(A,3)),H.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6]),h.add(new _t(H,new de({vertexColors:!0,side:Pe})))}l(h,o,[[-.34,.66,1.46,1.5],[-.2,.71,1.45,1.55],[.41,.68,1.44,1.51]],!0),s(e,c,0,.57,1.58,1.54,.28,.12),s(e,c,0,.47,-1.59,1.55,.18,.12);for(let b of[-1,1]){s(e,"#ff7154",b*.55,.65,1.65,.43,.105,.04),s(e,c,b*.55,.65,-1.636,.39,.17,.053),s(e,"#ffedbe",b*.55,.66,-1.67,.31,.09,.032),s(e,"#323d48",b*.96,.41,.02,.1,.14,1.45),s(h,o,b*.84,1.07,-.42,.22,.13,.26);let w=s(h,c,b*.71,1.22,.15,.075,.48,.075);w.rotation.z=b*.13,s(e,c,b*.62,1.12,1.25,.1,.45,.1)}for(let b of[.49,.56])s(e,"#76868b",0,b,-1.656,.61,.026,.027);let d=s(e,c,0,1.36,1.3,2,.095,.38);for(let b of[-1,1])s(d,o,b*.98,0,0,.065,.21,.43);let u=[];for(let b of[-1,1])for(let w of[-.95,1.02]){let R=new Dt,F=new Dt;R.add(F),t.add(R);for(let[M,A,H]of[[.43,.32,"#222d37"],[.295,.33,"#e6bb78"],[.22,.345,"#344651"]]){let D=new _t(new we(M,M,A,16),i(H));D.rotation.z=Math.PI/2,D.castShadow=!0,F.add(D)}for(let M=0;M<3;M++){let A=s(F,"#ebce97",b*.18,0,0,.035,.43,.046);A.rotation.x=M*Math.PI/3}u.push({pivot:R,spin:F,side:b,z:w})}let f=new _t(new In(.65,1.8,4),i(o));f.rotation.set(-Math.PI/2,0,Math.PI/4),f.castShadow=!0,e.add(f);let g=[];function v(b){let w=b==="delta"?[[0,-.95],[3.3,1.45],[0,1.15]]:b==="swept"?[[0,-.6],[3.4,.6],[3.25,1.15],[0,.7]]:[[0,-.6],[3.2,-.3],[3.3,.45],[0,.6]],R=new as;w.forEach(([M,A],H)=>H?R.lineTo(M,A):R.moveTo(M,A)),R.closePath();let F=new Ws(R,{depth:.12,bevelEnabled:!0,bevelSize:.035,bevelThickness:.025,bevelSegments:1});return F.rotateX(Math.PI/2),F}let p=Object.fromEntries(["straight","swept","delta"].map(b=>[b,v(b)]));for(let b of[-1,1]){let w=new Dt;e.add(w);let R=new _t(p.straight,i(o));R.scale.x=b,R.castShadow=!0,w.add(R);let F=s(w,a,b*2.1,-.025,.12,.2,.15,.75),M=s(w,"#a4fff0",b*3.05,-.025,.22,.12,.17,.25);g.push({pivot:w,wing:R,stripe:F,light:M,side:b})}let m=new Dt;e.add(m),s(m,o,0,.15,0,2.8,.12,.7);let y=s(m,"#f1c65d",0,.64,.12,.13,1.15,.7);y.rotation.x=.3;let x=[];for(let b of[-1,1]){let w=new Dt;e.add(w);let R=new _t(new we(.23,.29,.8,12),i(c));R.rotation.x=Math.PI/2,w.add(R);let F=new _t(new In(.22,1.6,12),new de({color:"#8ae9ff",transparent:!0,opacity:.86,depthWrite:!1}));F.rotation.x=Math.PI/2,F.position.z=1,w.add(F);let M=new _t(new In(.1,1.1,10),new de({color:"#ffffff"}));M.rotation.x=Math.PI/2,M.position.z=.8,w.add(M),x.push({pod:w,flame:F,core:M,side:b})}let _={cyan:"#7ae5ff",gold:"#ffd56b",mint:"#9effcd"};function S(b){let w=b.deploy,R=b.retract;t.position.y=.045+b.height+b.squash,t.rotation.set(b.pitch,0,b.bank),h.position.y=-.22*w,d.rotation.x=w*.28,f.visible=w>.01,f.position.set(0,.7,-1.45-w*.62),f.scale.set(.65+w*.35,.1+w*.9,.6+w*.4);for(let F of u)F.pivot.position.set(F.side*(.98-R*.35),.43+R*.22,F.z),F.pivot.rotation.z=-F.side*R*Math.PI/2,F.spin.rotation.x=b.distance*2.1;for(let{pivot:F,wing:M,stripe:A,light:H,side:D}of g){M.geometry=p[b.module.wing],F.visible=w>.005,F.position.set(D*.73,.85,.05),F.scale.x=.05+.95*w,F.rotation.z=D*(1-w)*.85;let P=b.module.wing;A.position.z=P==="straight"?.04:P==="swept"?.56:.98,A.scale.z=P==="straight"?1:P==="swept"?.8:.65,H.position.z=P==="straight"?.1:P==="swept"?.8:1.32,H.scale.z=P==="delta"?.36:1}m.position.set(0,.72,1.55),m.scale.set(.3+.7*w,.05+.95*w,.3+.7*w),m.visible=w>.01;for(let{pod:F,flame:M,core:A,side:H}of x)F.visible=w>.05,F.position.set(H*(.65+w*.9),.58,.5),F.scale.setScalar(.3+.7*w),M.material.color.set(_[b.module.trail]),M.scale.y=.8+Math.sin(b.time*35)*.12,A.scale.y=M.scale.y}return{root:t,body:e,update:S,wings:g,wheels:u}}function Vd(r){let t=kd(r),e=new Dt,n=[];t.root.add(e);let i=new Mn({color:"#de4848",roughness:.38,metalness:.12}),s=new Mn({color:"#8f343a",roughness:.5}),o=new Mn({color:"#fff1cf",roughness:.5}),a=new Mn({color:"#294b55",metalness:.3,roughness:.4}),c=new Mn({color:"#a3e0dc",metalness:.35,roughness:.4}),l=[];for(let d of[-1,1]){let u=new Dt;e.add(u);let f=[[0,-3.25],[1.35,-1.3],[1.4,1.8],[0,1.8]],g=[],v=[];for(let[w,R]of f)g.push(d*w,.62,R);for(let[w,R]of f)g.push(d*w*.62,-.15,R*.9);v.push(0,1,2,0,2,3,4,6,5,4,7,6);for(let w=0;w<4;w++){let R=(w+1)%4;v.push(w,R,w+4,R,R+4,w+4)}if(d>0)for(let w=0;w<v.length;w+=3)[v[w+1],v[w+2]]=[v[w+2],v[w+1]];let p=new ie;p.setAttribute("position",new zt(g,3)),p.setIndex(v),p.computeVertexNormals(),p.addGroup(0,6,0),p.addGroup(6,v.length-6,1);let m=new _t(p,[i,s]);m.castShadow=!0,u.add(m);let y=new _t(new Te(.16,.035,1.1),o);y.position.set(d*.23,.645,-2),u.add(y);let x=new _t(new Te(.09,.11,2.6),o);x.position.set(d*1.3,.7,.28),u.add(x);let _=new Dt;_.position.set(d*.62,-.03,1.93),u.add(_);let S=new _t(new si(.25,.055,8,20),a);_.add(S);let b=new Dt;_.add(b);for(let w=0;w<3;w++){let R=new _t(new Te(.08,.4,.05),c);R.rotation.z=w*Math.PI*2/3,b.add(R)}n.push(b),l.push({part:u,side:d})}function h(d){t.update(d.kind==="flight"?d:{...d,deploy:0,retract:d.gear});let u=d.boat;if(d.kind==="water")for(let f of t.wheels)f.pivot.position.x=f.side*(.98-.63*d.gear),f.pivot.position.y=.43-.12*d.gear;e.visible=u>0;for(let{part:f,side:g}of l){let v=u*(2-u);f.scale.set(.15+.85*u,.12+.88*u,.34+.66*v),f.rotation.z=g*(1-u)*.55,f.position.set(0,.57*(1-u),0)}for(let f of n)f.rotation.z=d.time*40;t.root.position.y=.045+d.height+d.squash}return{...t,hull:e,props:n,update:h}}function Ks(r,t,e,n,i,s){let o=new _t(t,new Mn({color:e}));return o.position.set(n,i,s),r.add(o),o}function rn(r,t,e,n,i,s,o,a){return Ks(r,new Te(s,o,a),t,e,n,i)}function Gd(r,t,e,n,i,s){let o="#374f5a",a="#ffba46";for(let g of[-e+1,-n-1])rn(r,o,t+3.6,2.85,g,.44,5.7,.54),rn(r,a,t+1.8,5.7,g,4.2,.32,.5);rn(r,o,t,5.8,-(e+n)/2,.46,.52,n-e+3);let c=rn(r,s,t,-.18,-e,i*2,.32,6.2),l=rn(r,a,t,5.45,-e,1.12,.55,.95),h=rn(r,o,t,0,-e,.09,1,.09),d=new Dt;r.add(d),rn(d,o,0,0,0,1.75,.28,.64);let u=[-1,1].map(g=>{let v=new Dt;d.add(v),v.position.x=g*.75;let p=rn(v,a,g*.19,-.39,0,.24,.93,.52);p.rotation.z=g*.43,rn(v,a,g*.38,-1.05,0,.24,.64,.52),rn(v,o,g*.32,-1.36,0,.34,.3,.9);let m=Ks(v,new we(.19,.19,.62,12),o,0,0,0);return m.rotation.x=Math.PI/2,v});function f({hookY:g,jawOpen:v,transfer:p,hatchOpen:m,form:y=0}){c.position.x=t+m*(2*i+.08),l.position.z=-e-(n-e)*p,d.position.set(t,g,l.position.z);let x=Math.max(1.06*(.05+.95*y),.9*(1-.86*y));u.forEach((S,b)=>{let w=b?1:-1;S.position.x=w*(.75-(1.06-x)*(1-v)),S.rotation.z=w*.53*v});let _=l.position.y-.25;h.position.set(t,(_+g)/2,l.position.z),h.scale.y=_-g}return{update:f,claw:d,trolley:l}}function Wd(r){let t=new Dt;r.add(t),Ks(t,new Ln(1,32,18),"#db6146",0,.78,0).scale.set(1.06,.84,2.12);for(let i of[-1.1,1.1])Ks(t,new si(1,.041,6,24),"#f7cc88",0,.78,i).scale.set(.915,.728,1);for(let i of[-1,1])for(let s of[-.72,0,.72]){let o=Ks(t,new we(.25,.25,.16,16),"#395563",i*.97,.86,s);o.rotation.z=Math.PI/2;let a=Ks(t,new we(.19,.19,.14,16),"#93d8df",i*1.015,.86,s);a.rotation.z=Math.PI/2}rn(t,"#fff0c2",0,1.63,-.1,.48,.48,.85),rn(t,"#355866",0,1.99,-.13,.13,.4,.13),rn(t,"#f1c065",0,2.16,-.25,.16,.16,.38);let n=new Dt;n.position.set(0,.78,2.24),t.add(n);for(let i=0;i<3;i++){let s=rn(n,"#ecc565",0,0,0,.12,.9,.08);s.rotation.z=i*Math.PI/3}return{sub:t,rotor:n}}var Ry=r=>Math.max(0,Math.min(1,r));function on(r,t,e){let n=Ry((e-r)/(t-r));return n*n*n*(10+n*(-15+6*n))}function Oi(r,t,e){return e*(-on(r.start,r.enter,t)+on(r.leave,r.end,t))}function Cy(r,t,e=t){let n={boat:0,gear:0,spray:0,wake:0,height:0,pitch:0,bank:0,phase:"drive",label:"\u5C0F\u8F66\u884C\u9A76"};if(t>=r.start&&t<r.enter)n.phase="downhill",n.label="\u987A\u5761\u4E0B\u884C \xB7 \u63A5\u8FD1\u6C34\u9762";else if(t>=r.enter&&t<r.leave){let s=t-r.enter;n.boat=on(0,1.5,s),n.gear=on(.12,1.12,s);let o=on(0,.32,s)*(1-on(.32,1.2,s));n.pitch-=.065*o,n.spray=on(0,.26,s)*(1-on(.26,1.3,s)),n.wake=on(.04,.95,s),n.phase=s<1.5?"water-transform":"sailing",n.label=s<1.5?"\u89E6\u6C34\u6536\u8F6E \xB7 \u5C55\u5F00\u8239\u5E95":"\u673A\u68B0\u5FEB\u8247 \xB7 \u4E58\u98CE\u6ED1\u884C"}else if(t>=r.leave&&t<r.end){let s=t-r.leave;n.gear=1-on(0,.65,s),n.boat=1-on(.7,2.15,s),n.wake=1-on(0,1.2,s),n.phase="exit",n.label=s<.7?"\u7F13\u5761\u51FA\u6C34 \xB7 \u653E\u4E0B\u8F66\u8F6E":"\u8F66\u8F6E\u63A5\u5730 \xB7 \u6536\u58F3\u8FD8\u539F"}let i=on(r.enter,r.enter+1.2,t)*(1-on(r.leave,r.leave+.75,t));return n.height+=(.055+.035*Math.sin(e*2.7))*i,n.pitch+=.016*Math.sin(e*2.1)*i,n.bank=.019*Math.sin(e*1.7)*i,n}var Fn=2.8,ai=-Fn+.35;function qd(r,t,e){let n=r.end-r.leave,i=r.enter/160,s=r.leave/160,o=t<r.leave?t/160:s+(t-r.leave)/n*2.4,a=Cy({start:r.start/160,enter:i,leave:s,end:s+2.4},o,e),c=Oi(r,t,Fn);return a.height+=c,a.pitch+=Math.atan((Oi(r,t+1,Fn)-Oi(r,t-1,Fn))/.2),{...a,surface:c,slot:r}}function Dr(r,t,e){let n=wx.createCanvas();n.width=r,n.height=t,e(n.getContext("2d"),r,t);let i=new ii(n);return i.colorSpace=ke,i}function Qs(r,t,e){r.fillStyle=t,r.beginPath(),r.moveTo(...e[0]);for(let n=1;n<e.length;n++)r.lineTo(...e[n]);r.closePath(),r.fill()}function _a(r){let t=r;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Xd(){let r=Dr(2048,1024,(e,n,i)=>{let s=_a(571),o=e.createLinearGradient(0,i*.13,0,i*.58);for(let[h,d]of[[0,"#438aac"],[.42,"#86c2d1"],[.69,"#d8dcbe"],[.86,"#f9d9ae"],[1,"#f4b897"]])o.addColorStop(h,d);e.fillStyle=o,e.fillRect(0,0,n,i);let a=n*.795,c=406,l=e.createRadialGradient(a,c,5,a,c,108);l.addColorStop(0,"#fff4cbe0"),l.addColorStop(1,"#fff0b800"),e.fillStyle=l,e.fillRect(a-108,c-108,216,216),e.fillStyle="#fff0c5",e.beginPath(),e.arc(a,c,21,0,Math.PI*2),e.fill();for(let h=0;h<48;h++){let d=s()*n,u=290+s()*162,f=15+s()*77;Qs(e,"rgba(255,244,222,.72)",[[d-f,u],[d-f*.45,u-2],[d-f*.15,u-6],[d+f*.12,u-6],[d+f*.28,u-3],[d+f*.68,u-2],[d+f,u+1],[d-f*.6,u+2]])}for(let h of[{n:23,base:495,relief:68,light:"#b5b0b5",shade:"#9b9caf",snow:"#fae3c9"},{n:15,base:517,relief:77,light:"#83a4ad",shade:"#6c8fa0",snow:"#dfddd1"},{n:28,base:536,relief:36,light:"#719999",shade:"#648c90"}]){let d=n/h.n,u=Array.from({length:h.n},()=>({rise:.34+s()*.66,tip:.22+s()*.5}));for(let f=-1;f<=h.n;f++){let{rise:g,tip:v}=u[(f+h.n)%h.n],p=f*d,m=p+d*v,y=h.base-g*h.relief,x=h.base;Qs(e,h.light,[[p-d*.4,x],[m,y],[p+d*1.45,x],[p+d*1.45,i],[p-d*.4,i]]),Qs(e,h.shade,[[m,y],[m+d*.12,y+(x-y)*.48],[m+d*.06,y+(x-y)*.56],[p+d*.68,x],[p+d*1.45,x]]),h.snow&&g>.52&&Qs(e,h.snow,[[m,y],[m+(p+d*1.45-m)*.25,y+(x-y)*.25],[m+d*.09,y+(x-y)*.19],[m+d*.06,y+(x-y)*.32],[m-d*.01,y+(x-y)*.17],[m-d*.06,y+(x-y)*.26],[m-(m-p+d*.4)*.32,y+(x-y)*.32]])}}});r.wrapS=ns;let t=new _t(new Ln(175,48,24),new de({map:r,side:Oe,fog:!1,depthWrite:!1}));return t.renderOrder=-100,t}function Yd(){let r=Dr(128,256,(t,e,n)=>{let i=_a(254);t.fillStyle="#616679",t.fillRect(0,0,e,n);for(let s=0;s<2800;s++)t.fillStyle=s%2?"rgba(240,225,202,.09)":"rgba(25,27,41,.12)",t.fillRect(i()*e,i()*n,1+i()*1.5,1+i()*2.5);for(let s of[24,52,81,108]){let o=t.createLinearGradient(s-8,0,s+8,0);o.addColorStop(0,"rgba(21,27,41,0)"),o.addColorStop(.5,"rgba(21,27,41,.115)"),o.addColorStop(1,"rgba(21,27,41,0)"),t.fillStyle=o,t.fillRect(s-8,0,16,n)}});return r.wrapS=r.wrapT=ns,r}function $d(){let r=Dr(256,256,(t,e,n)=>{let i=_a(87),s=t.createLinearGradient(0,0,e,0);s.addColorStop(0,"#68c9bd"),s.addColorStop(.22,"#42b8b6"),s.addColorStop(.55,"#389fa9"),s.addColorStop(1,"#68c9bd"),t.fillStyle=s,t.fillRect(0,0,e,n);for(let o=0;o<90;o++){let a=i()*e,c=i()*n,l=2+i()*19;for(let h of[-e,0,e])Qs(t,o%4?"#69c9c188":"#ceebd9bb",[[a+h-l,c],[a+h,c-1],[a+h+l*.7,c+.3],[a+h-l*.45,c+1]])}});return r.wrapS=r.wrapT=ns,r}function Ma(r=!1){return Dr(64,64,t=>{let e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,r?"rgba(212,253,249,.14)":"rgba(255,255,255,.95)"),e.addColorStop(.72,r?"rgba(219,254,253,.36)":"rgba(255,255,255,.68)"),e.addColorStop(.88,r?"rgba(238,255,255,.95)":"rgba(255,255,255,.24)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64)})}function Zd(r,t,e,n,i){let s=_a(936),o=Dr(128,128,(h,d,u)=>{let f=h.createLinearGradient(0,0,0,u);f.addColorStop(0,"rgba(205,255,224,.22)"),f.addColorStop(.5,"rgba(170,239,220,.09)"),f.addColorStop(1,"rgba(170,239,220,0)"),h.fillStyle=f,Qs(h,f,[[48,0],[78,0],[112,u],[12,u]])}),a=new Hn(new en(3.3,8),new de({map:o,transparent:!0,depthWrite:!1,side:Pe}),9),c=new Hn(new In(1,1,4),new Pi({color:"#65bca2",flatShading:!0}),88),l=new ye;for(let h=0;h<a.count;h++)l.position.set(t+(h%2?1:-1)*(3+s()*5),-4.9,n+(s()-.5)*i),l.rotation.set(0,.12,.27),l.updateMatrix(),a.setMatrixAt(h,l.matrix);for(let h=0;h<c.count;h+=4){let d=t+(h%8?1:-1)*(3+s()*5),u=n+(s()-.5)*i;for(let f=0;f<4;f++){let g=.7+s()*1.2;l.position.set(d+(f-1.5)*.21,e+g*.45,u+s()*.45),l.rotation.set(.12,s()*3,(1.5-f)*.22),l.scale.set(.16,g,.1),l.updateMatrix(),c.setMatrixAt(h+f,l.matrix)}}r.add(a,c)}function jd(){let r=new Dt,t=[[.32,0],[.47,.48],[1.17,1.42],[1.53,2.27],[1.46,2.94],[1.08,3.53],[.39,3.85],[0,3.91]],e=14,n=[],i=[];for(let l=0;l<e;l++)for(let h=1;h<t.length;h++){let d=l*Math.PI*2/e,u=(l+1)*Math.PI*2/e,[f,g]=t[h-1],[v,p]=t[h],m=new Ft(h===2?"#f7c477":l%2?"#f6e4c4":"#de7059");for(let[y,x,_]of[[f,g,d],[v,p,d],[f,g,u],[f,g,u],[v,p,d],[v,p,u]])n.push(y*Math.cos(_),x,y*Math.sin(_)),i.push(m.r,m.g,m.b)}let s=new ie;s.setAttribute("position",new zt(n,3)),s.setAttribute("color",new zt(i,3)),s.computeVertexNormals(),r.add(new _t(s,new Pi({vertexColors:!0})));let o=new _t(new Te(.65,.43,.65),new Pi({color:"#84634e"}));o.position.y=-.75,r.add(o);let a=[];for(let l of[-.26,.26])for(let h of[-.26,.26])a.push(l,-.57,h,l*1.1,.15,h*1.1);let c=new ie;return c.setAttribute("position",new zt(a,3)),r.add(new $o(c,new rs({color:"#76624d"}))),r}function Jd(r){let t=q=>r.material(q);function e(q,tt,Mt,ht,N,ot){let J=new _t(tt,t(Mt));return J.position.set(ht,N,ot),q.add(J),J}let n=(q,tt,Mt,ht,N,ot,J,at)=>e(q,new Te(ot,J,at),tt,Mt,ht,N),i=(q,tt,Mt,ht,N,ot,J)=>e(q,new we(ot,ot,J,12),tt,Mt,ht,N),s=new Ci(1,0),o=[];function a(q){let tt=new Dt,Mt=Ae(q);return tt.position.set(Mt.x,0,Mt.z),tt.rotation.y=fn(q),r.chunkAt(q).add(tt),o.push({at:q,root:tt}),tt}function c(q,tt,Mt,ht,N,ot){let J=[],at=[],Z=Math.ceil((tt-q)/10);for(let mt=0;mt<=Z;mt++){let Tt=q+(tt-q)*mt/Z;for(let I of[Mt(Tt),ht(Tt)]){let T=Ae(Tt,I);J.push(T.x,N,T.z)}let Gt=mt*2;mt<Z&&at.push(Gt,Gt+1,Gt+2,Gt+1,Gt+3,Gt+2)}let lt=new ie;lt.setAttribute("position",new zt(J,3)),lt.setIndex(at),lt.computeVertexNormals(),r.chunkAt(q).add(new _t(lt,t(ot)))}let l=a(Ht.rock),h=new Dt;l.add(h),e(h,s,"#927c6b",13,1.3,0).scale.set(5.8,5.3,6.4);let u=e(h,s,"#866c60",0,0,0);u.scale.set(1.09,1.05,1.12);let f=[0,1,2,3].map(q=>e(h,s,"#b49172",0,0,q*.43-.6));f.forEach((q,tt)=>q.scale.setScalar(.14+tt*.035));let g=i(h,"#4c4550",3.45,.046,0,1.25,.02),v=a(Ht.truck),p=new Dt;v.add(p),n(v,"#b79d75",0,-.65,0,28,1.24,3.1),n(p,"#4a5354",0,.47,0,4.45,.36,1.42),n(p,"#d89b47",1.47,1.05,0,1.15,1.12,1.44),n(p,"#447683",1.48,1.29,0,1.19,.38,1.46);for(let q of[-.77,.77])for(let tt of[-1.48,1.48])i(p,"#303944",tt,.37,q,.37,.22).rotation.x=Math.PI/2;for(let[q,tt]of[[.86,-.33],[.86,.33],[1.38,0]]){let Mt=i(p,"#96694a",-.63,q,tt,.34,2.95);Mt.rotation.z=Math.PI/2,i(p,"#dfb078",-2.11,q,tt,.28,.021).rotation.z=Math.PI/2}n(p,"#78583d",-1.95,1.6,0,.06,1.08,.06);let m=new ie;m.setAttribute("position",new zt([0,0,0,-.96,-.27,.06,0,-.52,0],3));let y=new _t(m,new de({color:"#fa3d39",side:Pe}));y.position.set(-1.95,2.13,0),p.add(y);let x=[];for(let q of[-1,1])n(v,"#37454b",q*6.9,.83,2,.13,1.8,.13),x.push(e(v,new Ln(.27,10,6),"#ffd66e",q*6.9,1.8,2));let _=a(Ht.log),S=new Dt;_.add(S),i(S,"#895e40",0,0,0,.32,3.7).rotation.z=Math.PI/2;for(let q of[-1,1])i(S,"#e1b785",q*1.858,0,0,.28,.025).rotation.z=Math.PI/2;i(S,"#8c644b",.67,.25,0,.09,.66).rotation.z=-.57;let b=[-1,1].map(q=>{let tt=e(_,new si(.61,.025,4,22),"#a6e0d7",0,0,0);return tt.rotation.x=-Math.PI/2,{ring:tt,side:q}}),w=a(Ht.wind.start),R=new Dt;n(w,"#dcc8a2",-6.8,3.2,0,.13,6.4,.13),w.add(R),R.position.set(-6.8,6.33,0);for(let q=0;q<5;q++){let tt=e(R,new we(.54-.072*(q+1),.54-.072*q,.52,10),q%2?"#fff1c9":"#ec7656",(q+.5)*.51,0,0);tt.rotation.z=-Math.PI/2}let F=Array.from({length:12},(q,tt)=>{let Mt=e(w,s,tt%2?"#e5ae51":"#b59e53",0,0,0);return Mt.scale.set(.15,.035,.085),Mt}),M=Ht.ice;c(M.start,M.end,Fr,()=>5.78,.055,"#aad4dd");let A=q=>.3*Math.sin(Math.PI*(q-M.start)/(M.end-M.start));c(M.start,M.end,q=>Fr(q)-A(q),q=>Fr(q)+A(q),.072,"#f0f2e7");for(let q of[2.55,4.1])c(M.start,M.end,tt=>q+.3*Math.sin(tt*.018),tt=>q+.14+.3*Math.sin(tt*.018),.065,"#eaf3e7");for(let q=M.start;q<=M.end;q+=27){let tt=Ae(q,6.8);r.instance("crown","#f1f0dc",tt.x,.02,tt.z,1.05,.45,1.7,q)}let H=Ht.mine;for(let q of[H.start+46,H.end-45]){let tt=a(q),Mt=H.lane*te;n(tt,"#745742",-6.35,1.55,0,.22,3.1,.3);let ht=Mt+1.1+6.35;n(tt,"#936d4d",-6.35+ht/2,3.04,0,ht,.25,.4),n(tt,"#ffe2a0",Mt,2.86,0,.35,.13,.27)}let D=new ye;function P(q,tt,Mt){let ht=ma(q),N=Ae(q,ht.lane*te);return D.rotation.set(ht.pitch,fn(q)+ht.yaw,ht.roll,"YXZ"),D.position.set(N.x,ht.height+.14,N.z),new B(tt,Mt,0).applyQuaternion(D.quaternion).add(D.position)}let U=r.chunkAt(H.start),L=H.start-14,G=H.end+12;for(let q of[-1,1]){let tt=[];for(let ht=0;ht<=144;ht++)tt.push(P(L+(G-L)*ht/144,q*.95,-.065));let Mt=new qs(new os(tt),144,.075,8,!1);U.add(new _t(Mt,t("#c9c6b4")))}let z=Math.ceil((G-L)/12),k=new Hn(new Te(2.52,.12,.25),t("#986b4b"),z),nt=new ce;for(let q=0;q<z;q++){let tt=P(L+q*12,0,-.15);nt.makeRotationFromQuaternion(D.quaternion).setPosition(tt),k.setMatrixAt(q,nt)}U.add(k);let it=a(H.rubble);for(let q=0;q<8;q++)e(it,s,q%2?"#8d7663":"#ae9277",-2.2+Math.sin(q*4)*.57,.23,-1.55+q*.45).scale.set(.63,.56+q%3*.21,.71);let Q=new Dt;r.car.add(Q);for(let q of[-1,1]){let tt=n(Q,"#ad7954",q*.84,.89,0,.12,.68,2.28);tt.rotation.z=-q*.12,n(Q,"#d9ba88",q*.89,1.23,0,.13,.09,2.38);for(let Mt of[-.82,.82])n(Q,"#505859",q*.91,.91,Mt,.08,.71,.12)}n(Q,"#966849",0,.87,1.11,1.72,.68,.14);let Rt=[];for(let q of[-1,1])for(let tt of[-.95,1.02]){let Mt=i(Q,"#899597",q*.96,.39,tt,.32,.2);Mt.rotation.z=Math.PI/2,Rt.push(Mt),i(Q,"#49595b",q*.89,.39,tt,.37,.085).rotation.z=Math.PI/2}let X=a(Ht.jet),st=e(X,new si(.71,.13,6,18),"#539898",.22*te,-8.65,0);st.rotation.x=-Math.PI/2;let xt=new Hn(new Ci(1,1),new de({color:"#a8f2ed",wireframe:!0}),36);X.add(xt);let At=new ye;return function(tt,Mt){let ht=tt.events,N=tt.elapsed;for(let{at:Z,root:lt}of o)lt.visible=Mt>Z-800&&Mt<Z+180;let ot=Nl(ht.rockTime,1);h.scale.x=ht.side,u.position.set(ot.x,ot.y,0),u.rotation.z=ot.rotation,g.scale.setScalar(ot.shadow),f.forEach((Z,lt)=>{let mt=Yt((ht.rockTime-lt*.07)/.8,0,1);Z.position.x=10.4-5*mt,Z.position.y=.16+4.6*(1-mt*mt)}),p.position.x=Fl(ht.truckTime,ht.side),p.rotation.y=ht.side>0?Math.PI:0,y.rotation.x=Math.sin(N*14)*.16,x.forEach(Z=>Z.material=t(ht.truckTime>0&&ht.truckTime<4.2&&Math.sin(N*12)>0?"#ffb523":"#8c753f"));let J=Dl(N,ht.side);S.position.set(J.x,ai+.11+.035*Math.sin(N*2),0),S.rotation.y=J.angle;for(let{ring:Z,side:lt}of b)Z.position.set(J.x+lt*1.75*Math.cos(J.angle),ai+.035,-lt*1.75*Math.sin(J.angle)),Z.scale.setScalar(.86+.13*Math.sin(N*2+lt));R.scale.x=ht.windSide,R.rotation.z=.08*Math.sin(N*4);for(let Z=0;Z<F.length;Z++){let lt=(N*.52+Z*.217)%1;F[Z].position.set(ht.windSide*(lt*13-6.5),3+Z%5+.25*Math.sin(lt*9),-Z*2.3),F[Z].rotation.z=lt*7}let at=ht.railBlend;if(Q.visible=at>.001,Q.visible){Q.scale.set(.75+.25*at,at,.85+.15*at),Q.position.y=.21*(1-at);for(let Z of Rt)Z.rotation.y=tt.wheelDistance/.32}if(X.visible=!!(tt.subPose&&Mt<Ht.jet+120),X.visible){for(let Z=0;Z<xt.count;Z++){let lt=(N*.54+Z*.173)%1;At.position.set(.22*te+Math.sin(Z*5+lt*4)*(.24+.5*lt)-1.2*lt*lt,-8.65+5.4*lt,Math.cos(Z*3+lt*4)*(.35+lt*.45)),At.scale.setScalar(.045+.085*lt),At.updateMatrix(),xt.setMatrixAt(Z,At.matrix)}xt.instanceMatrix.needsUpdate=!0,xt.frustumCulled=!1}}}var zi=2e3;function Se(r,t,e,n,i,s,o,a){let c=new _t(new Te(s,o,a),t);return c.position.set(e,n,i),r.add(c),c}function er(r,t,e,n,i){let s=[],o=[],a=[],c=Math.ceil((t-r)/10);for(let h=0;h<=c;h++){let d=Li.lerp(r,t,h/c),u=Ae(d,e),f=Ae(d,n),g=typeof i=="function"?i(d,e):i,v=typeof i=="function"?i(d,n):i;if(s.push(u.x,g,u.z,f.x,v,f.z),o.push((e+6)/12,d*Ct/8,(n+6)/12,d*Ct/8),h<c){let p=h*2;a.push(p,p+1,p+2,p+1,p+3,p+2)}}let l=new ie;return l.setAttribute("position",new zt(s,3)),l.setAttribute("uv",new zt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function Kd(r,t,e,n){let i=new as;return i.moveTo(-r-n,0),i.lineTo(-r-n,t),i.absarc(0,t,r+n,Math.PI,0,!0),i.lineTo(r+n,0),i.lineTo(r,0),i.lineTo(r,t),i.absarc(0,t,r,0,Math.PI,!1),i.lineTo(-r,0),i.closePath(),new Ws(i,{depth:e,bevelEnabled:!1,curveSegments:24})}function Py(r){let t=[],e=[];for(let i=0;i<=24;i++){let s=i/24*Math.PI,o=6.8*Math.cos(s),a=3.2+6.8*Math.sin(s);if(t.push(o,a,0,o,a,-r),i<24){let c=i*2;e.push(c,c+1,c+2,c+1,c+3,c+2)}}let n=new ie;return n.setAttribute("position",new zt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}var Br=class{constructor({renderer:t}={}){let e=typeof WebGL2RenderingContext=="undefined"?"webgl":"webgl2",n=hn.getContext(e,{antialias:!0,alpha:!1})||hn.getContext("webgl",{antialias:!0,alpha:!1});if(!n)throw new Error("\u6B64\u8BBE\u5907\u65E0\u6CD5\u521B\u5EFA WebGL\uFF0C\u8BF7\u5728\u652F\u6301 WebGL \u7684\u5FAE\u4FE1\u7248\u672C\u4E2D\u8FD0\u884C\u3002");this.renderer=t||new is({canvas:hn,context:n,antialias:!0}),this.renderer.setPixelRatio(qn),this.renderer.setSize(be.width,be.height,!1),this.renderer.outputColorSpace=ke,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.scene=new ss,this.scene.background=new Ft("#8ddbf3"),this.scene.fog=new Xo("#8ddbf3",85,210),this.camera=new Ke(58,be.width/be.height,.12,230),this.cameraTarget=new B,this.sun=new ra("#ffe4bd",2),this.sun.position.set(-29,27,-14),this.scene.add(this.sun,new sa("#dfedfa","#8c8893",1.75)),this.sky=Xd(),this.scene.add(this.sky),this.roadSurface=new Pi({map:Yd()}),this.ripples=$d(),this.lakeSurface=new ls({map:this.ripples,shininess:48,specular:"#90c1c4"}),this.materials={},this.batches=new Map,this.trackChunks=new Map,this.makeTrack(),this.makeScenery(),this.makeTunnels(),this.makeGates(),this.makeObstacles(),this.makeCar(),this.updateCourseEventArt=Jd(this),this.makeFlightFX(),this.makeWaterFX(),this.flushBatches(),this.makeOverlay()}material(t,e=!1){let n=t+e;return this.materials[n]||(this.materials[n]=e?new de({color:t}):new ls({color:t,shininess:36,specular:"#33404b"})),this.materials[n]}instance(t,e,n,i,s,o,a,c,l=0){let h=Math.floor(-s/Ct/zi),d=t+e+h;this.batches.has(d)||this.batches.set(d,{kind:t,color:e,chunk:h,transforms:[]}),this.batches.get(d).transforms.push([n,i,s,o,a,c,l])}flushBatches(){let t=new ye,e={tree:new In(1,2,7).toNonIndexed(),crown:new Ci(1,0),box:new Te(1,1,1),shade:new we(1,1,.025,12),roof:new we(1,1,1,3).rotateY(Math.PI).rotateX(Math.PI/2)};e.tree.computeVertexNormals(),e.roof.computeVertexNormals();for(let{kind:n,color:i,chunk:s,transforms:o}of this.batches.values()){let a=e[n],c=new Hn(a,this.material(i),o.length);o.forEach(([l,h,d,u,f,g,v],p)=>{t.position.set(l,h,d),t.scale.set(u,f,g),t.rotation.y=v,t.updateMatrix(),c.setMatrixAt(p,t.matrix)}),c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),this.chunkAt(s*zi).add(c)}this.batches.clear()}chunkAt(t){let e=Math.floor(t/zi);if(!this.trackChunks.has(e)){let n=new Dt;n.userData.start=e*zi,this.trackChunks.set(e,n),this.scene.add(n)}return this.trackChunks.get(e)}makeTrack(){let t=Se(this.scene,this.material("#98b681"),0,-10,-re*Ct/2,900,1,(re+3e3)*Ct);t.name="terrain",this.waterGroups=new Map;let e=this.material("#9bb982"),n=Bt.lane*te,i=Bt.halfWidth,s=Bt.entrance-160,o=Bt.landing+70,a=o,c=(p,m,y,x)=>Se(this.scene,e,y,-1.5,-(p+m)*Ct/2,x,1,(m-p)*Ct);c(-1500,s,0,900);for(let p of[-1,1])c(s,o,p*228,444);this.recoveryBay=new Dt,this.scene.add(this.recoveryBay),this.hoist=Gd(this.recoveryBay,n,Bt.outlet*Ct,Bt.landing*Ct,i,"#424f62");let l=this.material("#507f82"),h=-(s+o)*Ct/2,d=(o-s)*Ct;Se(this.recoveryBay,l,0,-9.4,h,54,.75,d+30),Zd(this.recoveryBay,n,-9,h,d);let u=new _t(new en(50,d+30),new de({color:"#4c9b9f",side:Oe}));u.rotation.x=-Math.PI/2,u.position.set(0,-1.15,h),this.recoveryBay.add(u);let f=new Ci(1,0);for(let p=0;p<36;p++){let m=new _t(f,this.material(p%3?"#4e8584":"#60a89e"));m.position.set(n+(p%2?1:-1)*(3+p%5),-8.95,-s*Ct-p*d/36),m.scale.set(1,.5+p%3*.35,1.2),this.recoveryBay.add(m)}for(let{at:p,halfLength:m}of Bi){let y=m*Ct;for(let x of[-1,1])for(let _=0;_<8;_++){let S=(_+.5)/4-1,b=this.material(_%2?"#ffcd64":"#393c3d");Se(this.recoveryBay,b,n+S*i,.018,-p*Ct+x*(y+.1),i/4,.036,.2),Se(this.recoveryBay,b,n+x*(i+.1),.018,-p*Ct+S*y,.2,.036,y/4)}}let g=new _t(new en(i*2,i*2),new ls({color:"#3d9da9",transparent:!0,opacity:.42,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(n,-1.15,-Bt.entrance*Ct),this.recoveryBay.add(g);for(let p of nn){c(a,p.start,0,900);for(let S of[-1,1])c(p.start,p.end,S*230,440);a=p.end;let m=new Dt,y=new Dt;this.scene.add(m,y),this.waterGroups.set(p,{dry:m,wet:y});let x=S=>Oi(p,S,Fn),_=(S,b,w,R,F,M,A)=>S.add(new _t(er(b,w,R,F,M),typeof A=="string"?this.material(A):A));_(m,p.start,p.end,-10,10,-1,"#9bb982"),_(m,p.start,p.end,-6,6,0,this.roadSurface);for(let[S,b]of[[p.start,p.enter],[p.leave,p.end]])_(y,S,b,-10,10,w=>x(w)-.05,"#b9bb91"),_(y,S,b,-6,6,x,"#56606b");_(y,p.start,p.end,-10,10,ai,this.lakeSurface),_(y,p.start,p.end,-10,10,-Fn-1,"#70bd57");for(let S of[-1,1]){_(m,p.start,p.end,S*6-.12,S*6+.12,.025,"#fff4dc"),Se(y,this.material("#bdab81"),S*10,-2,-(p.start+p.end)*.05,.3,2.1,(p.end-p.start)*Ct);for(let b=p.start+12;b<p.end;b+=28){let w=Ae(b,S*2);if(Se(m,this.material("#fff3d1"),w.x,.035,w.z,.1,.035,1.25),b<p.enter||b>p.leave){let R=Se(y,this.material("#fff3d1"),w.x,x(b)+.045,w.z,.1,.035,1.25);R.rotation.x=Math.atan((x(b+1)-x(b-1))/.2)}else if(Math.floor((b-p.start)/28)%3===0){let R=new _t(new we(.19,.34,.56,8),this.material("#eb9860"));R.position.set(S*7,ai+.2,w.z),y.add(R);let F=new _t(new we(.254,.288,.12,8),this.material("#fff1cf"));R.add(F)}}}}c(a,re+1500,0,900);for(let p=-zi;p<re+600;p+=zi){let m=Math.max(-250,p),y=Math.min(re+600,p+zi),x=this.chunkAt(p),_=[...nn.flatMap(b=>[b.start,b.end]),...Bi.flatMap(({at:b,halfLength:w})=>[b-w,b+w])],S=[m,..._.filter(b=>b>m&&b<y).sort((b,w)=>b-w),y];for(let b=1;b<S.length;b++){let w=S[b-1],R=S[b];if(nn.some(A=>w>=A.start&&w<A.end))continue;let M=Bi.some(({at:A,halfLength:H})=>w>=A-H&&R<=A+H)?[[-6,n-i],[n+i,6]]:[[-6,6]];for(let[A,H]of M)x.add(new _t(er(w,R,A,H,0),this.roadSurface));for(let A of[-1,1])x.add(new _t(er(w,R,A<0?-8.5:6,A<0?-6:8.5,(H,D)=>-.04-(Math.abs(D)-6)*.39),this.material("#c3b48c"))),x.add(new _t(er(w,R,A*6-.12,A*6+.12,.025),this.material("#fff4dc")))}}for(let p=-200;p<re+550;p+=24)if(!nn.some(m=>p>=m.start&&p<=m.end))for(let m of[-1,1]){let y=Ae(p,m*2),x=Ae(p,m*6.25);(m<0||!Bi.some(_=>Math.abs(p-_.at)<_.halfLength+7))&&this.instance("box","#fff3d1",y.x,.035,y.z,.1,.035,1.25,fn(p)),this.instance("box",Math.floor(p/24)%2?"#fff2d7":"#ec725b",x.x,.015,x.z,.38,.07,2.4,fn(p))}for(let[p,m]of pa){let y=(m-p)*Ct,x=-(p+m)*Ct/2;this.scene.add(new _t(er(p,m,-80,80,-.8),this.lakeSurface)),Se(this.scene,this.material("#8894a2"),0,-.32,x,12.9,.5,y);for(let _=p;_<=m;_+=40)for(let S of[-1,1])this.instance("box","#fcebc8",S*6.5,.8,-_*Ct,.22,1.6,.22);for(let _ of[-1,1])Se(this.scene,this.material("#f8cf62"),_*6.5,1.4,x,.24,.22,y),Se(this.scene,this.material("#fcebc8"),_*6.5,.65,x,.17,.14,y)}for(let p of oi){let m=new ie;m.setAttribute("position",new zt([-4.75,.03,10,4.75,.03,10,-4.75,1.45,0,4.75,1.45,0,-4.75,.03,0,4.75,.03,0],3)),m.setIndex([0,1,2,1,3,2,0,2,4,1,5,3,4,2,3,4,3,5]),m.computeVertexNormals();let y=new _t(m,this.material("#f7b947")),x=new Dt;x.position.set($e(p),0,-p*Ct),x.rotation.y=fn(p-50),x.add(y),this.scene.add(x);let _=new Dt;_.position.set(0,1.45+.035,0),_.rotation.x=Math.atan((1.45-.03)/10),x.add(_);for(let S of[2.1,5.1,8.1])for(let b of[-1,1]){let w=Se(_,this.material("#fff3d2"),b*1.18,0,S,2.64,.027,.3);w.rotation.y=-b*.42}}let v=$e(re);for(let p=0;p<12;p++)for(let m=0;m<2;m++)Se(this.scene,this.material((p+m)%2?"#fff6e0":"#1d2b3c"),v-5.5+p,.055,-re*Ct+m,1,.05,1);this.sign("FINISH","#fff5d2","#24364f",v,5.2,-re*Ct,7,1.4);for(let p of[-1,1])Se(this.scene,this.material("#f7ca51"),v+p*5,2.7,-re*Ct,.25,5.4,.25)}makeScenery(){for(let e=-160;e<re+650;e+=47)if(!pa.some(([n,i])=>e>n-30&&e<i+30))for(let n of[-1,1]){let i=(Math.sin(e*1.72+n*9)+1)/2,s=$e(e)+n*(12+i*17),o=-e*Ct,a=1.2+i;if(this.instance("shade","#829c76",s+.8,-.98,o+.5,a*1.5,1,a),this.instance("box","#856d59",s,.25,o,.36,2.5,.36),Math.sin(e*.003+n)>.58){let l=e<6e3?"#eab464":"#d98662";this.instance("crown",l,s,1.8*a,o,a*1.35,a*1.5,a*1.22,e),this.instance("crown","#d6aa68",s-n*.9,1.25*a,o+.22,a,a,a,e*.7)}else this.instance("tree","#467f70",s,1.35*a,o,a*1.35,a*1.7,a*1.35,e),this.instance("tree","#70a088",s,2.6*a,o,a,a*1.55,a,e+.35);let c=$e(e)+n*(9.5+i*2);this.instance("crown","#86a674",c,-.87,o,1.1,.48,.76,e);for(let l=0;l<4;l++)this.instance("crown",l%2?"#ffdf91":"#fff2c6",c+Math.sin(e+l)*.78,-.52+Math.sin(l)*.11,o+Math.cos(e+l*.9)*.6,.12,.085,.12)}for(let e=280;e<re+900;e+=615){let n=Math.sin(e)>0?1:-1;for(let i=0;i<2;i++){let s=n*(23+8*i),o=-e*Ct-i*7;this.instance("box","#f3d9ad",s,.4,o,4.3,2.8,4),this.instance("roof","#b8634e",s,2.27,o,2.9,1.85,4.8),this.instance("box","#927765",s+1,2.7,o+.7,.52,1.8,.6);for(let a of[-1.2,1.2])this.instance("box","#506d73",s+a,.7,o+2.015,.67,.8,.07);this.instance("box","#a38163",s,-.13,o+2.02,.74,1.7,.08),this.instance("box","#506d73",s-n*2.16,.68,o,.07,.82,.92)}this.instance("crown","#9bad91",-n*48,-1.6,-e*Ct,17,8,19,e)}let t=jd();for(let[e,n,i,s]of[[760,-17,10,1.9],[3890,24,14,2.2],[7170,-23,13,2.1]]){let o=t.clone();o.position.set(n,i,-e*Ct),o.scale.setScalar(s),this.chunkAt(e).add(o)}}makeTunnels(){this.tunnels=[];let t=new ls({color:"#26374c",side:Pe,shininess:5}),e=Kd(6.65,3.2,.35,.18),n=Kd(6.8,3.2,1.1,.9);for(let[i,s]of bn){let o=new Dt;o.position.set($e(i),0,-i*Ct);let a=(s-i)*Ct;o.add(new _t(Py(a),t));for(let l of[-1,1])Se(o,t,l*7.1,1.6,-a/2,.6,3.2,a),Se(o,this.material("#e9bd60",!0),l*6.7,.35,-a/2,.07,.07,a);for(let l=0;l<=a;l+=6){let h=new _t(e,this.material("#496179"));h.position.z=-l,o.add(h);for(let d of[-1,1])Se(o,this.material("#fff0b9",!0),d*6.5,3,-l-.8,.13,.22,1.1)}for(let l of[0,a]){let h=new _t(n,this.material("#f4c268"));h.position.z=-l,o.add(h)}let c=new Map;o.traverse(l=>{l.isMesh&&(c.has(l.material)||c.set(l.material,l.material.clone()),l.material=c.get(l.material))}),o.userData.materials=[...c.values()],this.scene.add(o),this.tunnels.push(o)}}sign(t,e,n,i,s,o,a,c){let l=wx.createCanvas();l.width=512,l.height=128;let h=l.getContext("2d");h.fillStyle=e,h.fillRect(0,0,512,128),h.fillStyle=n,h.font="bold 48px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(t,256,64);let d=new ii(l);d.colorSpace=ke;let u=new _t(new en(a,c),new de({map:d,side:Pe}));return u.position.set(i,s,o),u.userData.sign={surface:l,label:t},this.scene.add(u),u}updateSign(t,e,n,i){let{surface:s}=t.userData.sign,o=s.getContext("2d");o.fillStyle=n,o.fillRect(0,0,s.width,s.height),o.fillStyle=i,o.font="bold 48px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(e,s.width/2,s.height/2),t.userData.sign.label=e,t.material.map.needsUpdate=!0}makeGates(){this.gateMarkers=[];let t=Ul(n=>this.material(n)),e=new ie;e.setAttribute("position",new zt([-.65,0,.3,0,0,-.4,.65,0,.3,.43,0,.48,0,0,.02,-.43,0,.48],3)),e.setIndex([0,1,4,0,4,5,1,2,3,1,3,4]);for(let n of ri){let i=$e(n.at),s=-n.at*Ct,o=[-1,1].map(l=>Se(this.scene,this.material("#f5c14e"),i+l*5.4,2.8,s,.3,5.6,.3)),a=this.sign("","#fff4d5","#287750",i,5.3,s,7,1.4),c=Js.map(l=>{let h=this.sign("","#f0d49a","#244837",i+l*te,1.5,s,2.1,.7),d=Se(this.scene,this.material("#88d47f"),i+l*te,.06,s+3,2.5,.06,9),u=new Dt;u.position.set(i+l*te,2.35,s);let f=Object.fromEntries(va.map(m=>[m.id,t[m.id].clone()])),g=new _t(er(n.at-260,n.at,l*te-1.2,l*te+1.2,.065),new de({color:"#a2f3aa",transparent:!0,opacity:.18,depthWrite:!1})),v=new Dt,p=new de({color:"#d6ffbb",transparent:!0,opacity:.8,depthWrite:!1,side:Pe});for(let m=n.at-220;m<n.at;m+=40){let y=new _t(e,p),x=Ae(m,l*te);y.position.set(x.x,.115,x.z),y.rotation.y=fn(m),v.add(y)}return this.scene.add(u,g,v),{label:h,patch:d,fruit:u,models:f,pad:g,chevrons:v,arrowMaterial:p}});this.gateMarkers.push({header:a,choices:c,posts:o,lift:0})}}updateGateGuidance(t){let e=t.state==="race"?t.upcomingGate():null;this.gateMarkers.forEach((n,i)=>{let s=t.gates[i],o=t.gateFeedback&&t.gateFeedback.index===i&&t.gateFeedback.hit,a=e===s||t.state==="race"&&o,c=Math.abs(t.lane-s.lane)<.3;n.pad.visible=n.chevrons.visible=!!a,n.pad.material.opacity=o?t.gateFeedback.time*.2:c?.23:.13,n.arrowMaterial.opacity=.7+Math.sin(t.elapsed*4)*.12,n.fruit.visible=!t.gatesDone[i]})}makeObstacles(){let t=[!1,!0].map(e=>{let n=new Dt;if(e){Se(n,this.material("#ee8358"),0,.85,0,2.4,1.25,.55);for(let s of[-.8,0,.8]){let o=Se(n,this.material("#fff1bd"),s,.85,.29,.28,1.1,.03);o.rotation.z=-.4}for(let s of[-1,1])Se(n,this.material("#344257"),s*.85,.15,0,.45,.3,.85)}else{let s=new _t(new we(.6,.7,1.3,12),this.material("#f59e47"));s.position.y=.65,n.add(s);let o=new _t(new we(.65,.65,.22,12),this.material("#fff4cf"));o.position.y=.8,n.add(o)}let i=e?.75:.65;return n.children.forEach(s=>{s.position.y-=i}),n});this.obstacleMeshes=Array.from({length:ya},()=>{let e=new Dt;return e.add(t[0].clone(),t[1].clone()),this.scene.add(e),e})}resetLayout(t,e,n){this.waters=n,this.obstacleMeshes.forEach((i,s)=>{let o=t[s],a=Ae(o.at,o.lane*te),c=n.some(l=>o.at>=l.enter&&o.at<=l.leave)?Fn:0;i.position.set(a.x,(o.big?.75:.65)-c,a.z),i.rotation.set(0,fn(o.at),0),i.userData.big=o.big,i.children[0].visible=!o.big,i.children[1].visible=o.big}),this.gateMarkers.forEach((i,s)=>{let o=e[s];i.lift=0,this.updateSign(i.header,o.fruit.english,"#fff4d5","#287750"),i.choices.forEach((a,c)=>{let l=Js[c]===o.lane;this.updateSign(a.label,o.choices[c].name,l?"#b2ec97":"#f0d49a","#244837"),a.patch.visible=l,a.pad.visible=a.chevrons.visible=!1,a.fruit.clear(),a.fruit.add(a.models[o.choices[c].id]),a.fruit.visible=!0,l&&Object.assign(i,{pad:a.pad,chevrons:a.chevrons,arrowMaterial:a.arrowMaterial,fruit:a.fruit})})})}makeCar(){this.vehicle=Vd(t=>this.material(t)),this.car=this.vehicle.root,this.submarine=Wd(this.car),this.deepColor=new Ft("#276b82"),this.chassis=new Dt,this.car.remove(this.vehicle.body),this.vehicle.body.position.y=-.65,this.chassis.position.y=.65,this.chassis.add(this.vehicle.body),this.car.add(this.chassis),this.wheels=this.vehicle.wheels.map(t=>({steering:t.pivot,spin:t.spin,front:t.z<0})),this.flames=[];for(let t of[-1,1]){let e=new _t(new In(.16,1,8),new de({color:"#ffc767",transparent:!0,opacity:.9}));e.rotation.x=Math.PI/2,e.position.set(t*.45,.45,1.9),this.vehicle.body.add(e),this.flames.push(e)}this.shadow=new _t(new en(3.3,3.3),new de({map:Ma(),color:"#293741",transparent:!0,opacity:.36,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(.8,1.45,1),this.scene.add(this.car,this.shadow)}makeFlightFX(){this.flightTrails=[-1,1].map(e=>{let n=new ie;n.setAttribute("position",new Ge(new Float32Array(72),3).setUsage(ha));let i=new Tr(n,new rs({color:"#8be8ff",transparent:!0,opacity:.6,depthWrite:!1}));return i.userData.side=e,i.frustumCulled=!1,this.scene.add(i),i});let t=new ie;t.setAttribute("position",new Ge(new Float32Array(180),3).setUsage(ha)),this.flightParticles=new Zo(t,new Ar({color:"#fff1bf",size:.13,transparent:!0,opacity:.6,depthWrite:!1})),this.bubbleSprite=Ma(!0),this.spraySprite=Ma(),this.flightParticles.material.map=this.spraySprite,this.flightParticles.frustumCulled=!1,this.scene.add(this.flightParticles)}makeWaterFX(){this.wakes=[-1,1].map(t=>{let e=new ie,n=20,i=[];for(let o=0;o<n;o++){let a=o*2;i.push(a,a+1,a+2,a+1,a+3,a+2)}e.setIndex(i),e.setAttribute("position",new Ge(new Float32Array((n+1)*6),3).setUsage(ha));let s=new _t(e,new de({color:"#dffff7",transparent:!0,depthWrite:!1,side:Pe}));return s.userData.side=t,s.frustumCulled=!1,this.scene.add(s),s})}updateWaterFX(t,e){let n=t.waterPose,i=((n==null?void 0:n.wake)||0)*Math.min(1,t.speed/130);for(let a of this.wakes){if(a.visible=i>.001,!a.visible)continue;let c=Yt(e-17,n.slot.enter,n.slot.leave),l=Math.min(130*i,c-n.slot.enter),h=a.geometry.attributes.position;for(let d=0;d<h.count;d++){let u=Math.floor(d/2)/(h.count/2-1),f=u*l*.031+d%2*(.12+u*.18),g=t.lane*te+a.userData.side*(1.1+f),v=Ae(c-u*l,g);h.setXYZ(d,v.x,ai+.045,v.z)}h.needsUpdate=!0,a.material.opacity=.38*i}if(!n||!(i||n.spray))return;let s=this.flightParticles;s.visible=!0,s.material.color.set("#f2ffff"),s.material.opacity=.65*n.spray+.25*i;let o=s.geometry.attributes.position;for(let a=0;a<o.count;a++){let c=(t.elapsed*1.3+a*.071)%1,l=a%2?1:-1,h=Ae(e+13-c*50,t.lane*te+l*(1.1+c*(1+n.spray*3)));o.setXYZ(a,h.x,ai+.12+Math.sin(c*Math.PI)*(.25+n.spray*1.8),h.z)}o.needsUpdate=!0}updateFlightFX(t,e){let n=t.flightPose,i=t.flight,s={cyan:"#8be8ff",gold:"#ffd76b",mint:"#9affcf"}[i==null?void 0:i.recipe.trail]||"#8be8ff";for(let a of this.flightTrails){if(a.visible=!!(i&&n.deploy>.1),!a.visible)continue;a.material.color.set(s),a.material.opacity=n.deploy*.58;let c=a.geometry.getAttribute("position");for(let l=0;l<24;l++){let h=Math.min(l*.025,i.elapsed),d=Ui(i.recipe,i.elapsed-h,t.speed*Ct),u=Ae(e-t.speed*h,t.lane*te+a.userData.side*(.73+3.05*d.deploy));c.setXYZ(l,u.x,d.height+.85,u.z)}c.needsUpdate=!0}let o=this.flightParticles;if(o.visible=!!(i&&(n.impact>0||n.deploy>.1)),o.visible){let a=o.geometry.getAttribute("position");o.material.color.set(n.impact>0?"#fff1bf":s),o.material.opacity=n.impact>0?n.impact*.6:n.deploy*(i.recipe.trail==="gold"?.8:.3);for(let c=0;c<60;c++){let l=(t.elapsed*1.25+c*.071)%1,h=c*2.4;if(n.impact>0){let d=(1-n.impact)*5+.6,u=Ae(e,t.lane*te+Math.cos(h)*d);a.setXYZ(c,u.x,.1+Math.sin(l*Math.PI)*n.impact*.5,u.z+Math.sin(h)*d)}else{let d=Ae(e-l*65,t.lane*te+(c%2?1:-1)*(.8+l*1.2));a.setXYZ(c,d.x,n.height+.6+Math.sin(c*3.1)*l*.4,d.z)}}a.needsUpdate=!0}}updateFlightTargets(t,e){for(let[n,i]of this.gateMarkers.entries()){if(!t.gatesDone[n]){let s=0;if(t.flightPose.airborne){let o=Math.max(0,t.gates[n].at-e)/Math.max(t.speed,1);s=Ui(t.flight.recipe,t.flight.elapsed+o).height*t.flightPose.deploy}i.lift=s}i.header.position.y=5.3+i.lift;for(let s of i.posts)s.position.y=2.8+i.lift/2,s.scale.y=1+i.lift/5.6;for(let s of i.choices)s.fruit.position.y=2.35+i.lift,s.label.position.y=1.5+i.lift}}makeOverlay(){this.overlayScene=new ss,this.overlayCamera=new Ri(-1,1,1,-1,0,2),this.overlayCamera.position.z=1,this.hudTexture=new ii(be),this.hudTexture.colorSpace=ke,this.hudTexture.minFilter=Ie,this.hudTexture.generateMipmaps=!1;let t=new _t(new en(2,2),new de({map:this.hudTexture,transparent:!0,depthTest:!1,depthWrite:!1}));t.renderOrder=2,this.overlayScene.add(t)}render(t){var v;this.renderer.outputColorSpace=ke,this.renderer.autoClear=!1;let e=Math.min(t.progress+le,re),n=t.subPose,i=(n==null?void 0:n.form)||0;this.recoveryBay.visible=e>=Bt.entrance-1800&&e<=Bt.landing+300,this.recoveryBay.visible&&this.hoist.update(n||{hookY:4.65,jawOpen:1,hatchOpen:0,transfer:t.recovered?1-Li.smoothstep(e,Bt.landing,Bt.landing+80):0});for(let p of this.trackChunks.values()){let m=p.userData.start;p.visible=m+zi>=e-400&&m<=e+2600}for(let[p,m]of this.waterGroups){let y=e>=p.start-2500&&e<=p.end+400,x=this.waters.includes(p);m.wet.visible=y&&x,m.dry.visible=y&&!x}let s=0,o=0;for(let p of oi)e>=p-100&&e<p&&(s=.03+(e-p+100)/100*(1.45-.03),o=Math.atan((1.45-.03)/10));t.flight&&(s=t.flightPose.height,o=t.flightPose.pitch);let a=t.waterPose;a&&(s=a.height,o=a.pitch),n&&(s=n.height,o=n.pitch);let c=t.events.railBlend,l=t.events.railPose;l&&(s=l.height+.14*c-.11*Math.sin(c*Math.PI)),this.vehicle.update({...t.flightPose,retract:n?i:Math.max(c,t.flightPose.retract),boat:0,...a,kind:a?"water":"flight",module:((v=t.flight)==null?void 0:v.recipe)||t.flights[0],distance:t.wheelDistance,time:t.elapsed}),this.chassis.scale.set(1-.86*i-.24*c,1-.86*i-.38*c,1-.86*i-.3*c),this.submarine.sub.visible=i>.001,this.submarine.sub.scale.setScalar(.05+.95*i),n&&(this.submarine.rotor.rotation.z=(e-Bt.entrance-(Bt.landing-Bt.outlet)*n.transfer)*Ct*2.7);let h=Ae(e,t.lane*te);this.car.position.set(h.x,s,h.z),l?(this.car.rotation.set(l.pitch,fn(e)+l.yaw,l.roll,"YXZ"),this.car.translateY(-.07*c)):this.car.rotation.set(o,fn(e)+t.motion.steerYaw,0,"XYZ"),this.chassis.position.y=.65+t.motion.heave.position,this.chassis.rotation.set(t.motion.pitch.position,0,t.motion.roll.position),this.shadow.position.set(this.car.position.x,(a?Math.max(a.surface,ai):0)+.08,this.car.position.z),this.shadow.visible=!n||n.transfer>.8,this.shadow.material.opacity=Math.max(.045,.4/(1+Math.max(0,s)*.25)),this.shadow.scale.x=.8+t.flightPose.deploy*1.5;for(let p of this.wheels)p.steering.scale.setScalar(1-.86*Math.max(i,c)),p.spin.rotation.x=-t.wheelDistance/.43,p.steering.rotation.y=p.front?t.motion.steerYaw*1.2:0;for(let p of this.flames)p.visible=t.state==="race"&&t.speed>110&&t.flightPose.deploy<.1&&!(a!=null&&a.boat)&&!n&&!c,p.scale.y=.25+t.speed/400+(t.boost>0?.8:0),p.material.color.set(t.boost>0?"#77edff":"#ffc767");let d=t.cameraRig;this.camera.position.set(d.x,4.5+d.elevation+t.motion.heave.position*.3,-e*Ct+d.distance),this.cameraTarget.set(d.lookX,1.4+d.elevation,-e*Ct-d.lookDistance);let u=Li.smoothstep(-s,.6,4.6);if(n){let p=Math.max(i,n.wide,Li.smoothstep(-s,0,1)),m=Li.lerp;this.camera.position.x=m(this.camera.position.x,h.x+2.4-n.wide*3.2,p),this.camera.position.y=m(this.camera.position.y,s+4.5-u*2.3+n.wide,p),this.camera.position.z=m(this.camera.position.z,h.z+8+n.wide*2,p),this.cameraTarget.set(m(this.cameraTarget.x,h.x,p),m(this.cameraTarget.y,s+.85+n.wide*1.15,p),m(this.cameraTarget.z,h.z-2+n.wide*2,p))}this.camera.lookAt(this.cameraTarget);let f=-this.camera.position.z/Ct,g=0;for(let[p,m]of bn)g=Math.max(g,Yt(Math.min(f-p,m-f)/35,0,1));if(this.tunnels.forEach((p,m)=>{let[y,x]=bn[m],_=Yt((550-(y-e))/80,0,1);p.visible=_>0&&e<x+200;for(let S of p.userData.materials){let b=_<1;S.transparent!==b&&(S.transparent=b,S.needsUpdate=!0),S.opacity=_}}),this.sun.intensity=2-g*1.7,this.sky.position.copy(this.camera.position),this.sky.visible=!n||this.camera.position.y>-1.15,this.ripples.offset.y=t.elapsed*.04%1,this.scene.background.set("#e2d4b9"),n&&this.scene.background.lerp(this.deepColor,u),this.scene.fog.color.copy(this.scene.background),this.scene.fog.near=Li.lerp(43,2.2,n?u:0),this.scene.fog.far=Li.lerp(175,22,n?u:0),this.obstacleMeshes.forEach((p,m)=>{let y=t.physics.bodies[m];p.position.copy(y.position),p.quaternion.copy(y.quaternion)}),this.updateGateGuidance(t),this.updateFlightTargets(t,e),this.updateFlightFX(t,e),this.updateWaterFX(t,e),this.updateCourseEventArt(t,e),this.flightParticles.material.map=n?this.bubbleSprite:this.spraySprite,n&&i>.05&&!n.docked){let p=this.flightParticles,m=p.geometry.attributes.position;p.visible=!0,p.material.color.set("#caeff3"),p.material.opacity=.6*i*Math.min(t.speed/45,1);for(let y=0;y<m.count;y++){let x=(t.elapsed*.8+y*.163)%1;m.setXYZ(y,h.x+Math.sin(y*2+x)*(.15+x*.55),s+.8+x*1.6,h.z+2+x*3)}m.needsUpdate=!0}this.hudTexture.needsUpdate=!0,this.renderer.info.reset(),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.overlayScene,this.overlayCamera)}resize(t,e){this.hudTexture.dispose(),be.width=t,be.height=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.hudTexture.needsUpdate=!0}};function Ol(){return{position:0,velocity:0}}function zl(r,t,e,n,i){r.velocity+=((t-r.position)*e-r.velocity*n)*i,r.position+=r.velocity*i}var Ur=class{constructor(){this.reset(0)}reset(t){this.roll=Ol(),this.pitch=Ol(),this.heave=Ol(),this.steerYaw=0,this.previousSpeed=t,this.lateralSpeed=0}update(t,e){var g;if(e<=0)return;let n=t.lane,i=t.targetLane,s=t.progress+le,o=t.events?ga(s,t.lane):0;if(t.events){let v=t.events,p=Nd(s,t.flightPose.airborne)*v.windSide*.42;if(v.windOffset+=(p-v.windOffset)*(1-Math.exp(-3*e)),i=Yt(i+v.windOffset,-.82,.82),o>0){let m=Yt((i-t.lane)*5,-1.4,1.4);v.iceVelocity+=(m-v.iceVelocity)*(1-Math.exp(-3.5*e))}else v.iceVelocity=Yt(this.lateralSpeed/te,-1.4,1.4)}let a=(i-t.lane)*(1-Math.exp(-18*e));t.lane=Yt(t.lane+a*(1-o)+(((g=t.events)==null?void 0:g.iceVelocity)||0)*e*o,-.82,.82),this.lateralSpeed=(t.lane-n)*te/e;let c=(t.speed-this.previousSpeed)*.1/e;this.previousSpeed=t.speed;let l=Yt(this.lateralSpeed*.025,-.13,.13),h=Yt(c*.007,-.1,.075),d=Yt(-Math.atan2(this.lateralSpeed,Math.max(8,t.speed*.1)),-.2,.2);this.steerYaw+=(d-this.steerYaw)*(1-Math.exp(-14*e));let u=Math.ceil(e/(1/120)),f=e/u;for(let v=0;v<u;v++)zl(this.roll,l,145,15,f),zl(this.pitch,h,135,13,f),zl(this.heave,0,190,11,f);this.heave.position=Yt(this.heave.position,-.17,.14)}land(){this.heave.velocity-=1.9,this.pitch.velocity-=.38}impact(t,e){let n=Yt(e/225,.35,1.3);this.roll.velocity+=t*1.5*n,this.pitch.velocity-=.9*n,this.heave.velocity-=.9*n}};var ki=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],f=n[7],g=n[8],v=i[0],p=i[1],m=i[2],y=i[3],x=i[4],_=i[5],S=i[6],b=i[7],w=i[8];return s[0]=o*v+a*y+c*S,s[1]=o*p+a*x+c*b,s[2]=o*m+a*_+c*w,s[3]=l*v+h*y+d*S,s[4]=l*p+h*x+d*b,s[5]=l*m+h*_+d*w,s[6]=u*v+f*y+g*S,s[7]=u*p+f*x+g*b,s[8]=u*m+f*_+g*w,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new E);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let c=3,l=c,h,d=4,u;do{if(o=l-c,s[o+i*o]===0){for(a=o+1;a<l;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<l;a++){let f=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*f;while(--h)}}while(--c);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=Iy,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,c=a,l,h=n,d;do{if(s=c-a,i[s+n*s]===0){for(o=s+1;o<c;o++)if(i[s+n*o]!==0){l=h;do d=h-l,i[d+n*s]+=i[d+n*o];while(--l);break}}if(i[s+n*s]!==0)for(o=s+1;o<c;o++){let u=i[s+n*o]/i[s+n*s];l=h;do d=h-l,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--l)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];l=n;do d=n-l,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--l)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];l=n;do d=n-l,i[d+n*s]=i[d+n*s]*u;while(--l)}while(s--);s=2;do{o=2;do{if(d=i[e+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,d=e*c,u=n*a,f=n*c,g=i*c,v=s*o,p=s*a,m=s*c,y=this.elements;return y[0]=1-(u+g),y[1]=h-m,y[2]=d+p,y[3]=h+m,y[4]=1-(l+g),y[5]=f-v,y[6]=d-p,y[7]=f+v,y[8]=1-(l+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},Iy=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*s-c*i,e.y=c*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ki([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Ly,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=Ny;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Qd),Qd.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var Ly=new E,Ny=new E,Qd=new E,pn=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,tf),l=tf),l.x>o.x&&(o.x=l.x),l.x<s.x&&(s.x=l.x),l.y>o.y&&(o.y=l.y),l.y<s.y&&(s.y=l.y),l.z>o.z&&(o.z=l.z),l.z<s.z&&(s.z=l.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,c=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),s.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=ef,i=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=ef,i=n[0],s=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,c,l,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(d,u));return!(g<0||f>g)}},tf=new E,ef=[new E,new E,new E,new E,new E,new E,new E,new E],Aa=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Ra=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Qe=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=Fy,i=Dy;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-s*c,e.y=i*h+o*c+s*a-n*l,e.z=s*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-s*l,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*s-c*i,d=l*i+c*n-o*s,u=l*s+o*i-a*n,f=-o*n-a*i-c*s;return e.x=h*l+f*-o+d*-c-u*-a,e.y=d*l+f*-a+u*-o-h*-c,e.z=u*l+f*-c+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,s=0),n===void 0){let d=o*o,u=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*l-2*a*c,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+s*l*h,this.y=s*l*a+c*o*h,this.z=s*o*h-c*l*a,this.w=s*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-s*l*h,this.y=s*l*a-c*o*h,this.z=s*o*h+c*l*a,this.w=s*o*a+c*l*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,d=t.w,u,f,g,v,p;return f=i*c+s*l+o*h+a*d,f<0&&(f=-f,c=-c,l=-l,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),g=Math.sin(u),v=Math.sin((1-e)*u)/g,p=Math.sin(e*u)/g):(v=1-e,p=e),n.x=v*i+p*c,n.y=v*s+p*l,n.z=v*o+p*h,n.w=v*a+p*d,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+o*h-a*l),i.y+=u*(o*d+a*c-s*h),i.z+=u*(a*d+s*l-o*c),i.w+=u*(-s*c-o*l-a*h),i}},Fy=new E,Dy=new E,By={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Et=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Et.idCounter=0;Et.types=By;var oe=class r{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new Qe,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(nf),nf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},nf=new Qe,Ca=class r extends Et{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Et.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new E,o=new E;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,c,l){let h=new E,d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let v=h.dot(o);v>u&&(u=v,d=g)}let f=[];for(let g=0;g<n.faces[d].length;g++){let v=n.vertices[n.faces[d][g]],p=new E;p.copy(v),s.vmult(p,p),i.vadd(p,p),f.push(p)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,s,o,a,c){let l=new E,h=new E,d=new E,u=new E,f=new E,g=new E,v=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let m=0;m!==p.uniqueAxes.length;m++){n.vmult(p.uniqueAxes[m],l);let y=p.testSepAxis(l,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,o.copy(l))}else{let m=a?a.length:p.faces.length;for(let y=0;y<m;y++){let x=a?a[y]:y;l.copy(p.faceNormals[x]),n.vmult(l,l);let _=p.testSepAxis(l,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,o.copy(l))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){s.vmult(t.uniqueAxes[m],h);let y=p.testSepAxis(h,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,o.copy(h))}else{let m=c?c.length:t.faces.length;for(let y=0;y<m;y++){let x=c?c[y]:y;h.copy(t.faceNormals[x]),s.vmult(h,h);let _=p.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}}for(let m=0;m!==p.uniqueEdges.length;m++){n.vmult(p.uniqueEdges[m],u);for(let y=0;y!==t.uniqueEdges.length;y++)if(s.vmult(t.uniqueEdges[y],f),u.cross(f,g),!g.almostZero()){g.normalize();let x=p.testSepAxis(g,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,o.copy(g))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,Hl),r.project(e,t,s,o,kl);let c=Hl[0],l=Hl[1],h=kl[0],d=kl[1];if(c<d||h<l)return!1;let u=c-d,f=h-l;return u<f?u:f}calculateLocalInertia(t,e){let n=new E,i=new E;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let c=new E,l=new E,h=new E,d=new E,u=new E,f=new E,g=new E,v=new E,p=this,m=[],y=i,x=m,_=-1,S=Number.MAX_VALUE;for(let M=0;M<p.faces.length;M++){c.copy(p.faceNormals[M]),n.vmult(c,c);let A=c.dot(t);A<S&&(S=A,_=M)}if(_<0)return;let b=p.faces[_];b.connectedFaces=[];for(let M=0;M<p.faces.length;M++)for(let A=0;A<p.faces[M].length;A++)b.indexOf(p.faces[M][A])!==-1&&M!==_&&b.connectedFaces.indexOf(M)===-1&&b.connectedFaces.push(M);let w=b.length;for(let M=0;M<w;M++){let A=p.vertices[b[M]],H=p.vertices[b[(M+1)%w]];A.vsub(H,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(A),n.vmult(f,f),e.vadd(f,f);let D=b.connectedFaces[M];g.copy(this.faceNormals[D]);let P=this.getPlaneConstantOfFace(D);v.copy(g),n.vmult(v,v);let U=P-v.dot(e);for(this.clipFaceAgainstPlane(y,x,v,U);y.length;)y.shift();for(;x.length;)y.push(x.shift())}g.copy(this.faceNormals[_]);let R=this.getPlaneConstantOfFace(_);v.copy(g),n.vmult(v,v);let F=R-v.dot(e);for(let M=0;M<y.length;M++){let A=v.dot(y[M])+F;if(A<=s&&(console.log(`clamped: depth=${A} to minDist=${s}`),A=s),A<=o){let H=y[M];if(A<=1e-6){let D={point:H,normal:v,depth:A};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];s=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,s<0)if(o<0){let d=new E;d.copy(l),e.push(d)}else{let d=new E;c.lerp(l,s/(s-o),d),e.push(d)}else if(o<0){let d=new E;c.lerp(l,s/(s-o),d),e.push(d),e.push(l)}c=l,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,c,l,h,d,u=new E;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(l===void 0||g.x>l)&&(l=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(c===void 0||g.z<c)&&(c=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(o,a,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new E;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new E;t.vsub(l,h);let d=c.dot(h),u=new E;o.vsub(l,u);let f=c.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=Oy,c=0,l=0,h=zy,d=t.vertices;h.setZero(),oe.vectorToLocalFrame(n,i,e,a),oe.pointToLocalFrame(n,i,h,h);let u=h.dot(a);l=c=d[0].dot(a);for(let f=1;f<o;f++){let g=d[f].dot(a);g>c&&(c=g),g<l&&(l=g)}if(l-=u,c-=u,l>c){let f=l;l=c,c=f}s[0]=c,s[1]=l}},Hl=[],kl=[],Uy=new E,Oy=new E,zy=new E,fi=class r extends Et{constructor(t){super({type:Et.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new Ca({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)Hi.set(s[o][0],s[o][1],s[o][2]),e.vmult(Hi,Hi),t.vadd(Hi,Hi),n(Hi.x,Hi.y,Hi.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;kn[0].set(s.x,s.y,s.z),kn[1].set(-s.x,s.y,s.z),kn[2].set(-s.x,-s.y,s.z),kn[3].set(-s.x,-s.y,-s.z),kn[4].set(s.x,-s.y,-s.z),kn[5].set(s.x,s.y,-s.z),kn[6].set(-s.x,s.y,-s.z),kn[7].set(s.x,-s.y,s.z);let o=kn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=kn[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},Hi=new E,kn=[new E,new E,new E,new E,new E,new E,new E,new E],eh={DYNAMIC:1,STATIC:2,KINEMATIC:4},nh={AWAKE:0,SLEEPY:1,SLEEPING:2},kt=class r extends Ra{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep!="undefined"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit!="undefined"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit!="undefined"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new Qe,this.initQuaternion=new Qe,this.previousQuaternion=new Qe,this.interpolatedQuaternion=new Qe,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new ki,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new ki,this.fixedRotation=typeof t.fixedRotation!="undefined"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping!="undefined"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new pn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new E,s=new Qe;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=Hy,o=ky,a=this.quaternion,c=this.aabb,l=Vy;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=Gy,i=Wy;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=Xy;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==r.DYNAMIC)return;let n=Yy,i=$y;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=Zy;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=jy;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==r.DYNAMIC)return;let n=Jy,i=Ky;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Qy;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),fi.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let g=d.elements,v=this.angularFactor,p=c.x*v.x,m=c.y*v.y,y=c.z*v.z;s.x+=t*(g[0]*p+g[1]*m+g[2]*y),s.y+=t*(g[3]*p+g[4]*m+g[5]*y),s.z+=t*(g[6]*p+g[7]*m+g[8]*y),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};kt.idCounter=0;kt.COLLIDE_EVENT_NAME="collide";kt.DYNAMIC=eh.DYNAMIC;kt.STATIC=eh.STATIC;kt.KINEMATIC=eh.KINEMATIC;kt.AWAKE=nh.AWAKE;kt.SLEEPY=nh.SLEEPY;kt.SLEEPING=nh.SLEEPING;kt.wakeupEvent={type:"wakeup"};kt.sleepyEvent={type:"sleepy"};kt.sleepEvent={type:"sleep"};var Hy=new E,ky=new Qe,Vy=new pn,Gy=new ki,Wy=new ki,qy=new ki,Xy=new E,Yy=new E,$y=new E,Zy=new E,jy=new E,Jy=new E,Ky=new E,Qy=new E,Pa=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&kt.STATIC)!==0||t.sleepState===kt.SLEEPING)&&((e.type&kt.STATIC)!==0||e.sleepState===kt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=t_;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=e_,i=n_,s=i_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=s[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(s[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new E;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},t_=new E;new E;new Qe;new E;var e_={keys:[]},n_=[],i_=[];new E;var Ob=new E;new E;var Xl=class extends Pa{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let c=0;c!==s;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},sr=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},mf,gf,xf,vf,yf,_f,Mf,ih={CLOSEST:1,ANY:2,ALL:4};mf=Et.types.SPHERE;gf=Et.types.PLANE;xf=Et.types.BOX;vf=Et.types.CYLINDER;yf=Et.types.CONVEXPOLYHEDRON;_f=Et.types.HEIGHTFIELD;Mf=Et.types.TRIMESH;var wn=class r{get[mf](){return this._intersectSphere}get[gf](){return this._intersectPlane}get[xf](){return this._intersectBox}get[vf](){return this._intersectConvex}get[yf](){return this._intersectConvex}get[_f](){return this._intersectHeightfield}get[Mf](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new sr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new sr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask!="undefined"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup!="undefined"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse!="undefined"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(sf),Vl.length=0,t.broadphase.aabbQuery(t,sf,Vl),this.intersectBodies(Vl),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=s_,s=r_;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(M_(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,c=this.direction,l=new E(0,0,1);e.vmult(l,l);let h=new E;o.vsub(n,h);let d=h.dot(l);a.vsub(n,h);let u=h.dot(l);if(d*u>0||o.distanceTo(a)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let g=new E,v=new E,p=new E;o.vsub(n,g);let m=-l.dot(g)/f;c.scale(m,v),o.vadd(v,p),this.reportIntersection(l,p,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=o_;o.from.copy(this.from),o.to.copy(this.to),oe.pointToLocalFrame(n,e,o.from,o.from),oe.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=a_,c,l,h,d;c=l=0,h=d=t.data.length-1;let u=new pn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=c;f<h;f++)for(let g=l;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,g,!1),oe.pointToWorldFrame(n,e,t.pillarOffset,ba),this._intersectConvex(t.pillarConvex,e,ba,i,s,rf),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),oe.pointToWorldFrame(n,e,t.pillarOffset,ba),this._intersectConvex(t.pillarConvex,e,ba,i,s,rf)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,u=h**2-4*l*d,f=c_,g=l_;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1);else{let v=(-h-Math.sqrt(u))/(2*l),p=(-h+Math.sqrt(u))/(2*l);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=h_,c=of,l=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,g=this.from,v=this.to,p=g.distanceTo(v),m=l?l.length:h.length,y=this.result;for(let x=0;!y.shouldStop&&x<m;x++){let _=l?l[x]:x,S=h[_],b=u[_],w=e,R=n;c.copy(d[S[0]]),w.vmult(c,c),c.vadd(R,c),c.vsub(g,c),w.vmult(b,a);let F=f.dot(a);if(Math.abs(F)<this.precision)continue;let M=a.dot(c)/F;if(!(M<0)){f.scale(M,an),an.vadd(g,an),Dn.copy(d[S[0]]),w.vmult(Dn,Dn),R.vadd(Dn,Dn);for(let A=1;!y.shouldStop&&A<S.length-1;A++){Vn.copy(d[S[A]]),Gn.copy(d[S[A+1]]),w.vmult(Vn,Vn),w.vmult(Gn,Gn),R.vadd(Vn,Vn),R.vadd(Gn,Gn);let H=an.distanceTo(g);!(r.pointInTriangle(an,Dn,Vn,Gn)||r.pointInTriangle(an,Vn,Dn,Gn))||H>p||this.reportIntersection(a,an,s,i,_)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=f_,c=y_,l=__,h=of,d=p_,u=m_,f=g_,g=v_,v=x_,p=t.indices;t.vertices;let m=this.from,y=this.to,x=this.direction;l.position.copy(n),l.quaternion.copy(e),oe.vectorToLocalFrame(n,e,x,d),oe.pointToLocalFrame(n,e,m,u),oe.pointToLocalFrame(n,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let _=u.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let S=0,b=c.length;!this.result.shouldStop&&S!==b;S++){let w=c[S];t.getNormal(w,a),t.getVertex(p[w*3],Dn),Dn.vsub(u,h);let R=d.dot(a),F=a.dot(h)/R;if(F<0)continue;d.scale(F,an),an.vadd(u,an),t.getVertex(p[w*3+1],Vn),t.getVertex(p[w*3+2],Gn);let M=an.distanceSquared(u);!(r.pointInTriangle(an,Vn,Dn,Gn)||r.pointInTriangle(an,Dn,Vn,Gn))||M>_||(oe.vectorToWorldFrame(e,a,v),oe.pointToWorldFrame(n,e,an,g),this.reportIntersection(v,g,s,i,w))}c.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof s!="undefined"?s:-1,this.mode){case r.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case r.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case r.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,ps),n.vsub(e,Or),t.vsub(e,Gl);let s=ps.dot(ps),o=ps.dot(Or),a=ps.dot(Gl),c=Or.dot(Or),l=Or.dot(Gl),h,d;return(h=c*a-o*l)>=0&&(d=s*l-o*a)>=0&&h+d<s*c-o*o}};wn.CLOSEST=ih.CLOSEST;wn.ANY=ih.ANY;wn.ALL=ih.ALL;var sf=new pn,Vl=[],Or=new E,Gl=new E,s_=new E,r_=new Qe,an=new E,Dn=new E,Vn=new E,Gn=new E;new E;new sr;var rf={faceList:[0]},ba=new E,o_=new wn,a_=[],c_=new E,l_=new E,h_=new E,u_=new E,d_=new E,of=new E,f_=new E,p_=new E,m_=new E,g_=new E,x_=new E,v_=new E;new pn;var y_=[],__=new oe,ps=new E,wa=new E;function M_(r,t,e){e.vsub(r,ps);let n=ps.dot(t);return t.scale(n,wa),wa.vadd(r,wa),e.distanceTo(wa)}var Ia=class r extends Pa{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,c=i+o;return s-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let l=i[a];for(c=a+1;c<s;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!r.checkBounds(l,h,o))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let g=a[f],v=g.position.x;t+=v,e+=v*v;let p=g.position.y;n+=p,i+=p*p;let m=g.position.z;s+=m,o+=m*m}let h=e-t*t*l,d=i-n*n*l,u=o-s*s*l;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},La=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Yl=class r{constructor(t,e,n){n===void 0&&(n={}),n=La.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Yl.idCounter=0;var Na=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Vr=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Na,this.jacobianElementB=new Na,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return s.scale(l,af),a.scale(h,cf),n.invInertiaWorldSolve.vmult(o,lf),i.invInertiaWorldSolve.vmult(c,hf),t.multiplyVectors(af,lf)+e.multiplyVectors(cf,hf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=s+o;return a.vmult(t.rotational,Sa),l+=Sa.dot(t.rotational),c.vmult(e.rotational,Sa),l+=Sa.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=b_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Vr.idCounter=0;var af=new E,cf=new E,lf=new E,hf=new E,Sa=new E,b_=new E,$l=class extends Vr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,c=w_,l=S_,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,f=s.angularVelocity;s.force,s.torque;let g=E_,v=this.jacobianElementA,p=this.jacobianElementB,m=this.ni;o.cross(m,c),a.cross(m,l),m.negate(v.spatial),c.negate(v.rotational),p.spatial.copy(m),p.rotational.copy(l),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let y=m.dot(g),x=this.restitution+1,_=x*u.dot(m)-x*h.dot(m)+f.dot(l)-d.dot(c),S=this.computeGiMf();return-y*e-_*n-t*S}getImpactVelocityAlongNormal(){let t=T_,e=A_,n=R_,i=C_,s=P_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},w_=new E,S_=new E,E_=new E,T_=new E,A_=new E,R_=new E,C_=new E,P_=new E;var zb=new E,Hb=new E;var kb=new E,Vb=new E;new E;new E;var Gb=new E,Wb=new E;var qb=new E,Xb=new E,Fa=class extends Vr{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=I_,o=L_,a=this.t;n.cross(a,s),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),s.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},I_=new E,L_=new E,Da=class r{constructor(t,e,n){n=La.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Da.idCounter=0;var Ba=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction!="undefined"?t.friction:-1,this.restitution=typeof t.restitution!="undefined"?t.restitution:-1}};Ba.idCounter=0;var Yb=new E,$b=new E,Zb=new E,jb=new E,Jb=new E,Kb=new E,Qb=new E,t1=new E,e1=new E,n1=new E,i1=new E;var s1=new E,r1=new E;new E;new E;new E;var o1=new E,a1=new E,c1=new E;new wn;new E;var l1=new E,h1=new E,u1=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],d1=new E;var f1=new E,p1=new E,m1=new E;var g1=new E,x1=new E,v1=new E,y1=new E;var _1=new E,M1=new E,b1=new E;var w1=new E,S1=new E;var E1=new E,T1=new E,A1=new E,R1=new E,C1=new E,P1=new E,I1=new E,Ua=class extends Ca{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,o=[],a=[],c=[],l=[],h=[],d=Math.cos,u=Math.sin;o.push(new E(-e*u(0),-n*.5,e*d(0))),l.push(0),o.push(new E(-t*u(0),n*.5,t*d(0))),h.push(1);for(let g=0;g<s;g++){let v=2*Math.PI/s*(g+1),p=2*Math.PI/s*(g+.5);g<s-1?(o.push(new E(-e*u(v),-n*.5,e*d(v))),l.push(2*g+2),o.push(new E(-t*u(v),n*.5,t*d(v))),h.push(2*g+3),c.push([2*g,2*g+1,2*g+3,2*g+2])):c.push([2*g,2*g+1,1,0]),(s%2===1||g<s/2)&&a.push(new E(-u(p),0,d(p)))}c.push(l),a.push(new E(0,1,0));let f=[];for(let g=0;g<h.length;g++)f.push(h[h.length-g-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=Et.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var Oa=class extends Et{constructor(){super({type:Et.types.PLANE}),this.worldNormal=new E,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new E),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ci.set(0,0,1),e.vmult(ci,ci);let s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),ci.x===1?i.x=t.x:ci.x===-1&&(n.x=t.x),ci.y===1?i.y=t.y:ci.y===-1&&(n.y=t.y),ci.z===1?i.z=t.z:ci.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},ci=new E;var L1=new E,N1=new E,F1=new E,D1=new E,B1=new E,U1=new E,O1=new E,z1=new E,H1=new E;var k1=new E,V1=new pn;var G1=new E,W1=new pn,q1=new E,X1=new E,Y1=new E,$1=new E,Z1=new E,j1=new E,J1=new E,K1=new pn,Q1=new E,tw=new oe,ew=new pn,Zl=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},jl=class extends Zl{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,d,u,f,g,v,p;if(a!==0)for(let _=0;_!==l;_++)c[_].updateSolveMassProperties();let m=F_,y=D_,x=N_;m.length=a,y.length=a,x.length=a;for(let _=0;_!==a;_++){let S=o[_];x[_]=0,y[_]=S.computeB(h),m[_]=1/S.computeC()}if(a!==0){for(let b=0;b!==l;b++){let w=c[b],R=w.vlambda,F=w.wlambda;R.set(0,0,0),F.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let b=0;b!==a;b++){let w=o[b];d=y[b],u=m[b],p=x[b],v=w.computeGWlambda(),f=u*(d-v-w.eps*p),p+f<w.minForce?f=w.minForce-p:p+f>w.maxForce&&(f=w.maxForce-p),x[b]+=f,g+=f>0?f:-f,w.addToWlambda(f)}if(g*g<s)break}for(let b=0;b!==l;b++){let w=c[b],R=w.velocity,F=w.angularVelocity;w.vlambda.vmul(w.linearFactor,w.vlambda),R.vadd(w.vlambda,R),w.wlambda.vmul(w.angularFactor,w.wlambda),F.vadd(w.wlambda,F)}let _=o.length,S=1/h;for(;_--;)o[_].multiplier=x[_]*S}return n}},N_=[],F_=[],D_=[];var nw=kt.STATIC;var Jl=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Kl=class extends Jl{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},pe={sphereSphere:Et.types.SPHERE,spherePlane:Et.types.SPHERE|Et.types.PLANE,boxBox:Et.types.BOX|Et.types.BOX,sphereBox:Et.types.SPHERE|Et.types.BOX,planeBox:Et.types.PLANE|Et.types.BOX,convexConvex:Et.types.CONVEXPOLYHEDRON,sphereConvex:Et.types.SPHERE|Et.types.CONVEXPOLYHEDRON,planeConvex:Et.types.PLANE|Et.types.CONVEXPOLYHEDRON,boxConvex:Et.types.BOX|Et.types.CONVEXPOLYHEDRON,sphereHeightfield:Et.types.SPHERE|Et.types.HEIGHTFIELD,boxHeightfield:Et.types.BOX|Et.types.HEIGHTFIELD,convexHeightfield:Et.types.CONVEXPOLYHEDRON|Et.types.HEIGHTFIELD,sphereParticle:Et.types.PARTICLE|Et.types.SPHERE,planeParticle:Et.types.PLANE|Et.types.PARTICLE,boxParticle:Et.types.BOX|Et.types.PARTICLE,convexParticle:Et.types.PARTICLE|Et.types.CONVEXPOLYHEDRON,cylinderCylinder:Et.types.CYLINDER,sphereCylinder:Et.types.SPHERE|Et.types.CYLINDER,planeCylinder:Et.types.PLANE|Et.types.CYLINDER,boxCylinder:Et.types.BOX|Et.types.CYLINDER,convexCylinder:Et.types.CONVEXPOLYHEDRON|Et.types.CYLINDER,heightfieldCylinder:Et.types.HEIGHTFIELD|Et.types.CYLINDER,particleCylinder:Et.types.PARTICLE|Et.types.CYLINDER,sphereTrimesh:Et.types.SPHERE|Et.types.TRIMESH,planeTrimesh:Et.types.PLANE|Et.types.TRIMESH},Ql=class{get[pe.sphereSphere](){return this.sphereSphere}get[pe.spherePlane](){return this.spherePlane}get[pe.boxBox](){return this.boxBox}get[pe.sphereBox](){return this.sphereBox}get[pe.planeBox](){return this.planeBox}get[pe.convexConvex](){return this.convexConvex}get[pe.sphereConvex](){return this.sphereConvex}get[pe.planeConvex](){return this.planeConvex}get[pe.boxConvex](){return this.boxConvex}get[pe.sphereHeightfield](){return this.sphereHeightfield}get[pe.boxHeightfield](){return this.boxHeightfield}get[pe.convexHeightfield](){return this.convexHeightfield}get[pe.sphereParticle](){return this.sphereParticle}get[pe.planeParticle](){return this.planeParticle}get[pe.boxParticle](){return this.boxParticle}get[pe.convexParticle](){return this.convexParticle}get[pe.cylinderCylinder](){return this.convexConvex}get[pe.sphereCylinder](){return this.sphereConvex}get[pe.planeCylinder](){return this.planeConvex}get[pe.boxCylinder](){return this.boxConvex}get[pe.convexCylinder](){return this.convexConvex}get[pe.heightfieldCylinder](){return this.heightfieldCylinder}get[pe.particleCylinder](){return this.particleCylinder}get[pe.sphereTrimesh](){return this.sphereTrimesh}get[pe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Kl,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new $l(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let g=this.frictionEquationPool,v=g.length?g.pop():new Fa(n,i,u*f),p=g.length?g.pop():new Fa(n,i,u*f);return v.bi=p.bi=n,v.bj=p.bj=i,v.minForce=p.minForce=-u*f,v.maxForce=p.maxForce=u*f,v.ri.copy(t.ri),v.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(v.t,p.t),v.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),p.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),v.enabled=p.enabled=t.enabled,e.push(v,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];fs.setZero(),nr.setZero(),ir.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(fs.vadd(e.ni,fs),nr.vadd(e.ri,nr),ir.vadd(e.rj,ir)):(fs.vsub(e.ni,fs),nr.vadd(e.rj,nr),ir.vadd(e.ri,ir));let o=1/t;nr.scale(o,n.ri),ir.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),fs.normalize(),fs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=O_,l=z_,h=B_,d=U_;for(let u=0,f=t.length;u!==f;u++){let g=t[u],v=e[u],p=null;g.material&&v.material&&(p=n.getContactMaterial(g.material,v.material)||null);let m=g.type&kt.KINEMATIC&&v.type&kt.STATIC||g.type&kt.STATIC&&v.type&kt.KINEMATIC||g.type&kt.KINEMATIC&&v.type&kt.KINEMATIC;for(let y=0;y<g.shapes.length;y++){g.quaternion.mult(g.shapeOrientations[y],c),g.quaternion.vmult(g.shapeOffsets[y],h),h.vadd(g.position,h);let x=g.shapes[y];for(let _=0;_<v.shapes.length;_++){v.quaternion.mult(v.shapeOrientations[_],l),v.quaternion.vmult(v.shapeOffsets[_],d),d.vadd(v.position,d);let S=v.shapes[_];if(!(x.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&x.collisionFilterGroup)||h.distanceTo(d)>x.boundingSphereRadius+S.boundingSphereRadius)continue;let b=null;x.material&&S.material&&(b=n.getContactMaterial(x.material,S.material)||null),this.currentContactMaterial=b||p||n.defaultContactMaterial;let w=x.type|S.type,R=this[w];if(R){let F=!1;x.type<S.type?F=R.call(this,x,S,h,d,c,l,g,v,x,S,m):F=R.call(this,S,x,d,h,l,c,v,g,x,S,m),F&&m&&(n.shapeOverlapKeeper.set(x.id,S.id),n.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(t,e,n,i,s,o,a,c,l,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,c,l,h,d){let u=this.createContactEquation(a,c,t,e,l,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Ea),u.ni.scale(u.ni.dot(Ea),uf),Ea.vsub(uf,u.rj),-Ea.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,g=u.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(i,g),g.vsub(c.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,c,t,e,d)}sphereBox(t,e,n,i,s,o,a,c,l,h,d){let u=this.v3pool,f=uM;n.vsub(i,Ta),e.getSideNormals(f,o);let g=t.radius,v=!1,p=fM,m=pM,y=mM,x=null,_=0,S=0,b=0,w=null;for(let L=0,G=f.length;L!==G&&v===!1;L++){let z=cM;z.copy(f[L]);let k=z.length();z.normalize();let nt=Ta.dot(z);if(nt<k+g&&nt>0){let it=lM,Q=hM;it.copy(f[(L+1)%3]),Q.copy(f[(L+2)%3]);let Rt=it.length(),X=Q.length();it.normalize(),Q.normalize();let st=Ta.dot(it),xt=Ta.dot(Q);if(st<Rt&&st>-Rt&&xt<X&&xt>-X){let At=Math.abs(nt-k-g);if((w===null||At<w)&&(w=At,S=st,b=xt,x=k,p.copy(z),m.copy(it),y.copy(Q),_++,d))return!0}}}if(_){v=!0;let L=this.createContactEquation(a,c,t,e,l,h);p.scale(-g,L.ri),L.ni.copy(p),L.ni.negate(L.ni),p.scale(x,p),m.scale(S,m),p.vadd(m,p),y.scale(b,y),p.vadd(y,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.vadd(i,L.rj),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}let R=u.get(),F=dM;for(let L=0;L!==2&&!v;L++)for(let G=0;G!==2&&!v;G++)for(let z=0;z!==2&&!v;z++)if(R.set(0,0,0),L?R.vadd(f[0],R):R.vsub(f[0],R),G?R.vadd(f[1],R):R.vsub(f[1],R),z?R.vadd(f[2],R):R.vsub(f[2],R),i.vadd(R,F),F.vsub(n,F),F.lengthSquared()<g*g){if(d)return!0;v=!0;let k=this.createContactEquation(a,c,t,e,l,h);k.ri.copy(F),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(g,k.ri),k.rj.copy(R),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.vadd(i,k.rj),k.rj.vsub(c.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}u.release(R),R=null;let M=u.get(),A=u.get(),H=u.get(),D=u.get(),P=u.get(),U=f.length;for(let L=0;L!==U&&!v;L++)for(let G=0;G!==U&&!v;G++)if(L%3!==G%3){f[G].cross(f[L],M),M.normalize(),f[L].vadd(f[G],A),H.copy(n),H.vsub(A,H),H.vsub(i,H);let z=H.dot(M);M.scale(z,D);let k=0;for(;k===L%3||k===G%3;)k++;P.copy(n),P.vsub(D,P),P.vsub(A,P),P.vsub(i,P);let nt=Math.abs(z),it=P.length();if(nt<f[k].length()&&it<g){if(d)return!0;v=!0;let Q=this.createContactEquation(a,c,t,e,l,h);A.vadd(D,Q.rj),Q.rj.copy(Q.rj),P.negate(Q.ni),Q.ni.normalize(),Q.ri.copy(Q.rj),Q.ri.vadd(i,Q.ri),Q.ri.vsub(n,Q.ri),Q.ri.normalize(),Q.ri.scale(g,Q.ri),Q.ri.vadd(n,Q.ri),Q.ri.vsub(a.position,Q.ri),Q.rj.vadd(i,Q.rj),Q.rj.vsub(c.position,Q.rj),this.result.push(Q),this.createFrictionEquationsFromContact(Q,this.frictionResult)}}u.release(M,A,H,D,P)}planeBox(t,e,n,i,s,o,a,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,c,t,e,d)}convexConvex(t,e,n,i,s,o,a,c,l,h,d,u,f){let g=PM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,u,f)){let v=[],p=IM;t.clipAgainstHull(n,s,e,i,o,g,-100,100,v);let m=0;for(let y=0;y!==v.length;y++){if(d)return!0;let x=this.createContactEquation(a,c,t,e,l,h),_=x.ri,S=x.rj;g.negate(x.ni),v[y].normal.negate(p),p.scale(v[y].depth,p),v[y].point.vadd(p,_),S.copy(v[y].point),_.vsub(n,_),S.vsub(i,S),_.vadd(n,_),_.vsub(a.position,_),S.vadd(i,S),S.vsub(c.position,S),this.result.push(x),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,s,o,a,c,l,h,d){let u=this.v3pool;n.vsub(i,gM);let f=e.faceNormals,g=e.faces,v=e.vertices,p=t.radius,m=!1;for(let y=0;y!==v.length;y++){let x=v[y],_=_M;o.vmult(x,_),i.vadd(_,_);let S=yM;if(_.vsub(n,S),S.lengthSquared()<p*p){if(d)return!0;m=!0;let b=this.createContactEquation(a,c,t,e,l,h);b.ri.copy(S),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(p,b.ri),_.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(c.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let y=0,x=g.length;y!==x&&m===!1;y++){let _=f[y],S=g[y],b=MM;o.vmult(_,b);let w=bM;o.vmult(v[S[0]],w),w.vadd(i,w);let R=wM;b.scale(-p,R),n.vadd(R,R);let F=SM;R.vsub(w,F);let M=F.dot(b),A=EM;if(n.vsub(w,A),M<0&&A.dot(b)>0){let H=[];for(let D=0,P=S.length;D!==P;D++){let U=u.get();o.vmult(v[S[D]],U),i.vadd(U,U),H.push(U)}if(aM(H,b,n)){if(d)return!0;m=!0;let D=this.createContactEquation(a,c,t,e,l,h);b.scale(-p,D.ri),b.negate(D.ni);let P=u.get();b.scale(-M,P);let U=u.get();b.scale(-p,U),n.vsub(i,D.rj),D.rj.vadd(U,D.rj),D.rj.vadd(P,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(c.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),u.release(P),u.release(U),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let L=0,G=H.length;L!==G;L++)u.release(H[L]);return}else for(let D=0;D!==S.length;D++){let P=u.get(),U=u.get();o.vmult(v[S[(D+1)%S.length]],P),o.vmult(v[S[(D+2)%S.length]],U),i.vadd(P,P),i.vadd(U,U);let L=xM;U.vsub(P,L);let G=vM;L.unit(G);let z=u.get(),k=u.get();n.vsub(P,k);let nt=k.dot(G);G.scale(nt,z),z.vadd(P,z);let it=u.get();if(z.vsub(n,it),nt>0&&nt*nt<L.lengthSquared()&&it.lengthSquared()<p*p){if(d)return!0;let Q=this.createContactEquation(a,c,t,e,l,h);z.vsub(i,Q.rj),z.vsub(n,Q.ni),Q.ni.normalize(),Q.ni.scale(p,Q.ri),Q.rj.vadd(i,Q.rj),Q.rj.vsub(c.position,Q.rj),Q.ri.vadd(n,Q.ri),Q.ri.vsub(a.position,Q.ri),this.result.push(Q),this.createFrictionEquationsFromContact(Q,this.frictionResult);for(let Rt=0,X=H.length;Rt!==X;Rt++)u.release(H[Rt]);u.release(P),u.release(U),u.release(z),u.release(it),u.release(k);return}u.release(P),u.release(U),u.release(z),u.release(it),u.release(k)}for(let D=0,P=H.length;D!==P;D++)u.release(H[D])}}}planeConvex(t,e,n,i,s,o,a,c,l,h,d){let u=TM,f=AM;f.set(0,0,1),s.vmult(f,f);let g=0,v=RM;for(let p=0;p!==e.vertices.length;p++)if(u.copy(e.vertices[p]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,v),f.dot(v)<=0){if(d)return!0;let y=this.createContactEquation(a,c,t,e,l,h),x=CM;f.scale(f.dot(v),x),u.vsub(x,x),x.vsub(n,y.ri),y.ni.copy(f),u.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,c,t,e,d)}sphereHeightfield(t,e,n,i,s,o,a,c,l,h,d){let u=e.data,f=t.radius,g=e.elementSize,v=GM,p=VM;oe.pointToLocalFrame(i,o,n,p);let m=Math.floor((p.x-f)/g)-1,y=Math.ceil((p.x+f)/g)+1,x=Math.floor((p.y-f)/g)-1,_=Math.ceil((p.y+f)/g)+1;if(y<0||_<0||m>u.length||x>u[0].length)return;m<0&&(m=0),y<0&&(y=0),x<0&&(x=0),_<0&&(_=0),m>=u.length&&(m=u.length-1),y>=u.length&&(y=u.length-1),_>=u[0].length&&(_=u[0].length-1),x>=u[0].length&&(x=u[0].length-1);let S=[];e.getRectMinMax(m,x,y,_,S);let b=S[0],w=S[1];if(p.z-f>w||p.z+f<b)return;let R=this.result;for(let F=m;F<y;F++)for(let M=x;M<_;M++){let A=R.length,H=!1;if(e.getConvexTrianglePillar(F,M,!1),oe.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(H=this.sphereConvex(t,e.pillarConvex,n,v,s,o,a,c,t,e,d)),d&&H||(e.getConvexTrianglePillar(F,M,!0),oe.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(H=this.sphereConvex(t,e.pillarConvex,n,v,s,o,a,c,t,e,d)),d&&H))return!0;if(R.length-A>2)return}}boxHeightfield(t,e,n,i,s,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,c,t,e,d)}convexHeightfield(t,e,n,i,s,o,a,c,l,h,d){let u=e.data,f=e.elementSize,g=t.boundingSphereRadius,v=HM,p=kM,m=zM;oe.pointToLocalFrame(i,o,n,m);let y=Math.floor((m.x-g)/f)-1,x=Math.ceil((m.x+g)/f)+1,_=Math.floor((m.y-g)/f)-1,S=Math.ceil((m.y+g)/f)+1;if(x<0||S<0||y>u.length||_>u[0].length)return;y<0&&(y=0),x<0&&(x=0),_<0&&(_=0),S<0&&(S=0),y>=u.length&&(y=u.length-1),x>=u.length&&(x=u.length-1),S>=u[0].length&&(S=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let b=[];e.getRectMinMax(y,_,x,S,b);let w=b[0],R=b[1];if(!(m.z-g>R||m.z+g<w))for(let F=y;F<x;F++)for(let M=_;M<S;M++){let A=!1;if(e.getConvexTrianglePillar(F,M,!1),oe.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,v,s,o,a,c,null,null,d,p,null)),d&&A||(e.getConvexTrianglePillar(F,M,!0),oe.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(A=this.convexConvex(t,e.pillarConvex,n,v,s,o,a,c,null,null,d,p,null)),d&&A))return!0}}sphereParticle(t,e,n,i,s,o,a,c,l,h,d){let u=DM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let g=this.createContactEquation(c,a,e,t,l,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,c,l,h,d){let u=LM;u.set(0,0,1),a.quaternion.vmult(u,u);let f=NM;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let v=this.createContactEquation(c,a,e,t,l,h);v.ni.copy(u),v.ni.negate(v.ni),v.ri.set(0,0,0);let p=FM;u.scale(u.dot(i),p),i.vsub(p,p),v.rj.copy(p),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,c,t,e,d)}convexParticle(t,e,n,i,s,o,a,c,l,h,d){let u=-1,f=UM,g=OM,v=null,p=BM;if(p.copy(i),p.vsub(n,p),s.conjugate(df),df.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let m=0,y=t.faces.length;m!==y;m++){let x=[t.worldVertices[t.faces[m][0]]],_=t.worldFaceNormals[m];i.vsub(x[0],ff);let S=-_.dot(ff);if(v===null||Math.abs(S)<Math.abs(v)){if(d)return!0;v=S,u=m,f.copy(_)}}if(u!==-1){let m=this.createContactEquation(c,a,e,t,l,h);f.scale(v,g),g.vadd(i,g),g.vsub(n,g),m.rj.copy(g),f.negate(m.ni),m.ri.set(0,0,0);let y=m.ri,x=m.rj;y.vadd(i,y),y.vsub(c.position,y),x.vadd(n,x),x.vsub(a.position,x),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,c,l,h,d){return this.convexHeightfield(e,t,i,n,o,s,c,a,l,h,d)}particleCylinder(t,e,n,i,s,o,a,c,l,h,d){return this.convexParticle(e,t,i,n,o,s,c,a,l,h,d)}sphereTrimesh(t,e,n,i,s,o,a,c,l,h,d){let u=Y_,f=$_,g=Z_,v=j_,p=J_,m=K_,y=nM,x=X_,_=W_,S=iM;oe.pointToLocalFrame(i,o,n,p);let b=t.radius;y.lowerBound.set(p.x-b,p.y-b,p.z-b),y.upperBound.set(p.x+b,p.y+b,p.z+b),e.getTrianglesInAABB(y,S);let w=q_,R=t.radius*t.radius;for(let D=0;D<S.length;D++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[S[D]*3+P],w),w.vsub(p,_),_.lengthSquared()<=R){if(x.copy(w),oe.pointToWorldFrame(i,o,x,w),w.vsub(n,_),d)return!0;let U=this.createContactEquation(a,c,t,e,l,h);U.ni.copy(_),U.ni.normalize(),U.ri.copy(U.ni),U.ri.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.copy(w),U.rj.vsub(c.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}for(let D=0;D<S.length;D++)for(let P=0;P<3;P++){e.getVertex(e.indices[S[D]*3+P],u),e.getVertex(e.indices[S[D]*3+(P+1)%3],f),f.vsub(u,g),p.vsub(f,m);let U=m.dot(g);p.vsub(u,m);let L=m.dot(g);if(L>0&&U<0&&(p.vsub(u,m),v.copy(g),v.normalize(),L=m.dot(v),v.scale(L,m),m.vadd(u,m),m.distanceTo(p)<t.radius)){if(d)return!0;let z=this.createContactEquation(a,c,t,e,l,h);m.vsub(p,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),oe.pointToWorldFrame(i,o,m,m),m.vsub(c.position,z.rj),oe.vectorToWorldFrame(o,z.ni,z.ni),oe.vectorToWorldFrame(o,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}let F=Q_,M=tM,A=eM,H=G_;for(let D=0,P=S.length;D!==P;D++){e.getTriangleVertices(S[D],F,M,A),e.getNormal(S[D],H),p.vsub(F,m);let U=m.dot(H);if(H.scale(U,m),p.vsub(m,m),U=m.distanceTo(p),wn.pointInTriangle(m,F,M,A)&&U<t.radius){if(d)return!0;let L=this.createContactEquation(a,c,t,e,l,h);m.vsub(p,L.ni),L.ni.normalize(),L.ni.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),oe.pointToWorldFrame(i,o,m,m),m.vsub(c.position,L.rj),oe.vectorToWorldFrame(o,L.ni,L.ni),oe.vectorToWorldFrame(o,L.ri,L.ri),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}}S.length=0}planeTrimesh(t,e,n,i,s,o,a,c,l,h,d){let u=new E,f=H_;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);let v=new E;v.copy(u),oe.pointToWorldFrame(i,o,v,u);let p=k_;if(u.vsub(n,p),f.dot(p)<=0){if(d)return!0;let y=this.createContactEquation(a,c,t,e,l,h);y.ni.copy(f);let x=V_;f.scale(p.dot(f),x),u.vsub(x,x),y.ri.copy(x),y.ri.vsub(a.position,y.ri),y.rj.copy(u),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},fs=new E,nr=new E,ir=new E,B_=new E,U_=new E,O_=new Qe,z_=new Qe,H_=new E,k_=new E,V_=new E,G_=new E,W_=new E;new E;var q_=new E,X_=new E,Y_=new E,$_=new E,Z_=new E,j_=new E,J_=new E,K_=new E,Q_=new E,tM=new E,eM=new E,nM=new pn,iM=[],Ea=new E,uf=new E,sM=new E,rM=new E,oM=new E;function aM(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=sM;r[(s+1)%i].vsub(o,a);let c=rM;a.cross(t,c);let l=oM;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Ta=new E,cM=new E,lM=new E,hM=new E,uM=[new E,new E,new E,new E,new E,new E],dM=new E,fM=new E,pM=new E,mM=new E,gM=new E,xM=new E,vM=new E,yM=new E,_M=new E,MM=new E,bM=new E,wM=new E,SM=new E,EM=new E;new E;new E;var TM=new E,AM=new E,RM=new E,CM=new E,PM=new E,IM=new E,LM=new E,NM=new E,FM=new E,DM=new E,df=new Qe,BM=new E;new E;var UM=new E,ff=new E,OM=new E,zM=new E,HM=new E,kM=[0],VM=new E,GM=new E,za=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let c=0;c<s;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||pf(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||pf(e,h)}}};function pf(r,t){r.push((t&4294901760)>>16,t&65535)}var Wl=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,th=class{constructor(){this.data={keys:[]}}get(t,e){let n=Wl(t,e);return this.data[n]}set(t,e,n){let i=Wl(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Wl(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Ha=class extends Ra{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Xl,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new jl,this.constraints=[],this.narrowphase=new Ql(this),this.collisionMatrix=new Aa,this.collisionMatrixPrevious=new Aa,this.bodyOverlapKeeper=new za,this.shapeOverlapKeeper=new za,this.contactmaterials=[],this.contactMaterialTable=new th,this.defaultMaterial=new Ba("default"),this.defaultContactMaterial=new Da(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof sr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=wn.ALL,n.from=t,n.to=e,n.callback=i,ql.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=wn.ANY,n.from=t,n.to=e,n.result=i,ql.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=wn.CLOSEST,n.from=t,n.to=e,n.result=i,ql.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof kt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Fe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Fe.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Fe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=$M,i=ZM,s=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=kt.DYNAMIC,u=-1/0,f=this.constraints,g=YM;c.length();let v=c.x,p=c.y,m=c.z,y=0;for(l&&(u=Fe.now()),y=0;y!==s;y++){let D=o[y];if(D.type===d){let P=D.force,U=D.mass;P.x+=U*v,P.y+=U*p,P.z+=U*m}}for(let D=0,P=this.subsystems.length;D!==P;D++)this.subsystems[D].update();l&&(u=Fe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Fe.now()-u);let x=f.length;for(y=0;y!==x;y++){let D=f[y];if(!D.collideConnected)for(let P=n.length-1;P>=0;P-=1)(D.bodyA===n[P]&&D.bodyB===i[P]||D.bodyB===n[P]&&D.bodyA===i[P])&&(n.splice(P,1),i.splice(P,1))}this.collisionMatrixTick(),l&&(u=Fe.now());let _=XM,S=e.length;for(y=0;y!==S;y++)_.push(e[y]);e.length=0;let b=this.frictionEquations.length;for(y=0;y!==b;y++)g.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,g),l&&(h.narrowphase=Fe.now()-u),l&&(u=Fe.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let w=e.length;for(let D=0;D!==w;D++){let P=e[D],U=P.bi,L=P.bj,G=P.si,z=P.sj,k;if(U.material&&L.material?k=this.getContactMaterial(U.material,L.material)||this.defaultContactMaterial:k=this.defaultContactMaterial,k.friction,U.material&&L.material&&(U.material.friction>=0&&L.material.friction>=0&&U.material.friction*L.material.friction,U.material.restitution>=0&&L.material.restitution>=0&&(P.restitution=U.material.restitution*L.material.restitution)),a.addEquation(P),U.allowSleep&&U.type===kt.DYNAMIC&&U.sleepState===kt.SLEEPING&&L.sleepState===kt.AWAKE&&L.type!==kt.STATIC){let nt=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),it=L.sleepSpeedLimit**2;nt>=it*2&&(U.wakeUpAfterNarrowphase=!0)}if(L.allowSleep&&L.type===kt.DYNAMIC&&L.sleepState===kt.SLEEPING&&U.sleepState===kt.AWAKE&&U.type!==kt.STATIC){let nt=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),it=U.sleepSpeedLimit**2;nt>=it*2&&(L.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(U,L,!0),this.collisionMatrixPrevious.get(U,L)||(zr.body=L,zr.contact=P,U.dispatchEvent(zr),zr.body=U,L.dispatchEvent(zr)),this.bodyOverlapKeeper.set(U.id,L.id),this.shapeOverlapKeeper.set(G.id,z.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Fe.now()-u,u=Fe.now()),y=0;y!==s;y++){let D=o[y];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(x=f.length,y=0;y!==x;y++){let D=f[y];D.update();for(let P=0,U=D.equations.length;P!==U;P++){let L=D.equations[P];a.addEquation(L)}}a.solve(t,this),l&&(h.solve=Fe.now()-u),a.removeAllEquations();let R=Math.pow;for(y=0;y!==s;y++){let D=o[y];if(D.type&d){let P=R(1-D.linearDamping,t),U=D.velocity;U.scale(P,U);let L=D.angularVelocity;if(L){let G=R(1-D.angularDamping,t);L.scale(G,L)}}}this.dispatchEvent(qM),l&&(u=Fe.now());let M=this.stepnumber%(this.quatNormalizeSkip+1)===0,A=this.quatNormalizeFast;for(y=0;y!==s;y++)o[y].integrate(t,M,A);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Fe.now()-u),this.stepnumber+=1,this.dispatchEvent(WM);let H=!0;if(this.allowSleep)for(H=!1,y=0;y!==s;y++){let D=o[y];D.sleepTick(this.time),D.sleepState!==kt.SLEEPING&&(H=!0)}this.hasActiveBodies=H}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(li,hi),t){for(let s=0,o=li.length;s<o;s+=2)Hr.bodyA=this.getBodyById(li[s]),Hr.bodyB=this.getBodyById(li[s+1]),this.dispatchEvent(Hr);Hr.bodyA=Hr.bodyB=null}if(e){for(let s=0,o=hi.length;s<o;s+=2)kr.bodyA=this.getBodyById(hi[s]),kr.bodyB=this.getBodyById(hi[s+1]),this.dispatchEvent(kr);kr.bodyA=kr.bodyB=null}li.length=hi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(li,hi),n){for(let s=0,o=li.length;s<o;s+=2){let a=this.getShapeById(li[s]),c=this.getShapeById(li[s+1]);ui.shapeA=a,ui.shapeB=c,a&&(ui.bodyA=a.body),c&&(ui.bodyB=c.body),this.dispatchEvent(ui)}ui.bodyA=ui.bodyB=ui.shapeA=ui.shapeB=null}if(i){for(let s=0,o=hi.length;s<o;s+=2){let a=this.getShapeById(hi[s]),c=this.getShapeById(hi[s+1]);di.shapeA=a,di.shapeB=c,a&&(di.bodyA=a.body),c&&(di.bodyB=c.body),this.dispatchEvent(di)}di.bodyA=di.bodyB=di.shapeA=di.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new pn;var ql=new wn,Fe=globalThis.performance||{};if(!Fe.now){let r=Date.now();Fe.timing&&Fe.timing.navigationStart&&(r=Fe.timing.navigationStart),Fe.now=()=>Date.now()-r}new E;var WM={type:"postStep"},qM={type:"preStep"},zr={type:kt.COLLIDE_EVENT_NAME,body:null,contact:null},XM=[],YM=[],$M=[],ZM=[],li=[],hi=[],Hr={type:"beginContact",bodyA:null,bodyB:null},kr={type:"endContact",bodyA:null,bodyB:null},ui={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},di={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Gr=class{constructor(){this.world=new Ha({gravity:new E(0,-9.81,0),allowSleep:!0}),this.world.broadphase=new Ia(this.world),this.world.broadphase.axisIndex=2,this.world.solver.iterations=8,this.world.defaultContactMaterial.friction=.45,this.world.defaultContactMaterial.restitution=.22;let t=new kt({mass:0,shape:new Oa});t.position.y=-9,this.waterSlabs=[],t.quaternion.setFromEuler(-Math.PI/2,0,0),this.world.addBody(t);let e=(o,a,c,l)=>{let h=new kt({mass:0,shape:new fi(new E(l/2,.5,(a-o)*Ct/2))});h.position.set(c,-1.5,-(a+o)*Ct/2),this.world.addBody(h)},n=Bt.entrance-160,i=Bt.landing+70;e(-1500,n,0,900);for(let o of[-1,1])e(n,i,o*228,444);let s=i;for(let o of nn){e(s,o.start,0,900);for(let a of[-1,1])e(o.start,o.end,a*230,440);s=o.end}e(s,Ye[Ye.length-1][0]+1500,0,900);for(let o=1;o<Ye.length;o++){let[a,c]=Ye[o-1],[l,h]=Ye[o],d=c===h?l-a:40,u=nn.flatMap(f=>[f.start,f.enter,f.leave,f.end,...Array.from({length:7},(g,v)=>f.start+(f.enter-f.start)*(v+1)/8),...Array.from({length:7},(g,v)=>f.leave+(f.end-f.leave)*(v+1)/8)]).concat(Bi.flatMap(f=>[f.at-f.halfLength,f.at+f.halfLength])).filter(f=>f>a&&f<l);for(let f=a;f<l;){let g=Math.min(f+d,l,...u.filter(S=>S>f)),v=(g-f)*Ct,p=$e(f),m=$e(g),y=Bi.find(S=>f>=S.at-S.halfLength&&g<=S.at+S.halfLength);if(y){let S=Bt.lane*te,b=Bt.halfWidth,w=[[-6.3,S-b],[S+b,6.3]];y.at===Bt.outlet&&w.push([S-b,S+b]);for(let[R,F]of w){let M=new kt({mass:0,shape:new fi(new E((F-R)/2,.15,v/2))});M.position.set((R+F)/2,-.15,-(f+g)*Ct/2),this.world.addBody(M),R===S-b&&(this.hatch=M)}f=g;continue}let x=new kt({mass:0,shape:new fi(new E(6.3,.15,Math.hypot(m-p,v)/2+.04))});x.position.set((p+m)/2,-.15,-(f+g)*Ct/2),x.quaternion.setFromEuler(0,-Math.atan2(m-p,v),0),this.world.addBody(x);let _=nn.find(S=>f>=S.start&&g<=S.end);_&&this.waterSlabs.push({slab:x,slot:_,from:f,to:g,yaw:-Math.atan2(m-p,v)}),f=g}}for(let[o,a]of bn)for(let c of[-1,1]){let l=new kt({mass:0,shape:new fi(new E(.3,1.6,(a-o)*Ct/2))});l.position.set(c*7.1,1.6,-(o+a)*Ct/2),this.world.addBody(l)}this.obstacles=[],this.bodies=Array.from({length:ya},()=>{let o=new kt({mass:0,linearDamping:.16,angularDamping:.25,sleepSpeedLimit:.22,sleepTimeLimit:1});return this.world.addBody(o),o});for(let o of this.world.bodies)o.aabbNeedsUpdate=!0}reset(t=this.obstacles,e=this.waters||[]){if(this.setHatch(0),t.length!==this.bodies.length)throw new Error("\u969C\u788D\u5E03\u5C40\u4E0E\u7269\u7406\u5BF9\u8C61\u6570\u91CF\u4E0D\u4E00\u81F4");this.obstacles=t,this.waters=e;for(let{slab:n,slot:i,from:s,to:o,yaw:a}of this.waterSlabs){let c=e.some(d=>d.start===i.start)?Fn:0,l=Oi(i,s,c),h=Oi(i,o,c);n.position.y=-.15+(l+h)/2,n.quaternion.setFromEuler(Math.atan2(h-l,(o-s)*Ct),a,0,"YXZ"),n.aabbNeedsUpdate=!0}this.stepRemainder=0,this.bodies.forEach((n,i)=>{let s=t[i];n.obstacleKind!==!!s.big&&(n.shapes.length&&n.removeShape(n.shapes[0]),n.addShape(s.big?new fi(new E(1.2,.75,.425)):new Ua(.6,.7,1.3,12)),n.obstacleKind=!!s.big),n.mass=0,n.type=kt.STATIC,n.updateMassProperties();let o=Ae(s.at,s.lane*te),a=e.some(c=>s.at>=c.enter&&s.at<=c.leave);n.position.set(o.x,(s.big?.75:.65)-(a?Fn:0),o.z),n.quaternion.setFromEuler(0,fn(s.at),0),n.previousPosition.copy(n.position),n.interpolatedPosition.copy(n.position),n.previousQuaternion.copy(n.quaternion),n.interpolatedQuaternion.copy(n.quaternion),n.velocity.setZero(),n.angularVelocity.setZero(),n.force.setZero(),n.torque.setZero(),n.aabbNeedsUpdate=!0,n.sleep()}),this.world.broadphase.dirty=!0}setHatch(t){let e=Bt.lane*te+t*(2*Bt.halfWidth+.08);this.hatch.position.x!==e&&(this.hatch.position.x=e,this.hatch.aabbNeedsUpdate=!0,this.world.broadphase.dirty=!0)}hit(t,e,n){let i=this.bodies[t];if(i.mass>0)return;let s=this.obstacles[t],o=s.lane<e?-1:1,a=Yt(n/165,.5,1.7);i.type=kt.DYNAMIC,i.mass=s.big?12:5,i.updateMassProperties(),i.wakeUp(),i.applyImpulse(new E(o*i.mass*3.8*a,i.mass*3,-i.mass*10*a),new E(-o*.22,.3,.3)),this.world.broadphase.dirty=!0}update(t){if(t>0&&this.bodies.some(e=>e.mass>0&&e.sleepState!==kt.SLEEPING)){let e=.016666666666666666;for(this.stepRemainder+=Math.min(t,e*4);this.stepRemainder+1e-10>=e;)this.world.step(e),this.stepRemainder=Math.max(0,this.stepRemainder-e)}}};var Wr=class{reset(t){var n,i,s,o;let e=Math.min(t.progress+le,re);this.x=$e(e-35)+t.lane*te*.16,this.lookDistance=18,this.lookX=$e(e+this.lookDistance/Ct),this.distance=9.5,this.elevation=(o=(s=(n=t.waterPose)==null?void 0:n.height)!=null?s:(i=t.flightPose)==null?void 0:i.height)!=null?o:0,this.airBlend=0}update(t,e){var l,h,d,u,f,g;let n=Math.min(t.progress+le,re),i=Yt((t.speed-165)/140,0,1),s=1-Math.exp(-6*e),o=1-Math.exp(-5*e),a=1-Math.exp(-3*e),c=(l=t.events)!=null&&l.railPose?t.events.railPose.height*.45:(f=(u=(h=t.waterPose)==null?void 0:h.height)!=null?u:(d=t.flightPose)==null?void 0:d.height)!=null?f:0;this.elevation+=(c-this.elevation)*(1-Math.exp(-9*e)),this.airBlend+=((((g=t.flightPose)==null?void 0:g.deploy)||0)-this.airBlend)*s,this.x+=($e(n-35)+t.lane*te*.16-this.x)*s,this.lookDistance+=(18+i*3-this.lookDistance)*a,this.lookX+=($e(n+this.lookDistance/Ct)+t.lane*te*.08-this.lookX)*o,this.distance+=(9.5+i*.7+this.airBlend*3-this.distance)*a}};function cn(r,t,e){let n=Yt((r-t)/(e-t),0,1);return n*n*(3-2*n)}var ka=-6.6,JM=2.25,sh=4.65,Sn=7.25,rh=8.8,oh=9.45,Va=11.9,qr=13.55,Ga=14.8,ah=15.35,ch=16.05;function bf(r,t,e,n,i=1){let o=1.25+(Sn-1.25)*i,a=r<1.25?r:r<o?1.25+(r-1.25)/i:Sn+(r-o),c=cn(a,0,1.5),l=Yt((a-1.25)/(Sn-1.25),0,1),h=(e-t)*6*l*(1-l)/((Sn-1.25)*i),d=cn(a,Va,qr),u=t+(e-t)*l*l*(3-2*l)+(n-e)*d,f=cn(a,oh,Va),g=cn(a,qr,Ga),v=ka*c+(1.75-ka)*f-1.75*g,p=cn(a,.22,1.65)*(1-cn(a,Va,qr)),m=-.3*Math.sin(c*Math.PI),y=cn(a,rh,oh),x=cn(a,Ga,ah),_=1-y+x,S=JM+.045,b=sh+(ka+S-sh)*cn(a,Sn,rh)+(1.75-ka)*f-1.75*g+(sh-S)*cn(a,ah,ch),w=cn(a,Sn-1.1,Sn)*(1-cn(a,qr,Ga)),R=cn(a,Sn-1,Sn)*(1-cn(a,ah,ch)),F;return a<1.65?F="\u843D\u5165\u65B9\u683C\u6D1E \xB7 \u6536\u8F6E\u95ED\u58F3":a<Sn-1?F="\u6F5C\u6C34\u822A\u884C \xB7 \u5C3E\u6868\u63A8\u8FDB":a<Sn?F="\u5BF9\u51C6\u540A\u88C5\u53E3 \xB7 \u51CF\u901F\u9760\u505C":a<rh?F="\u5DF2\u505C\u7A33 \xB7 \u5939\u722A\u4E0B\u964D":a<oh?F="\u5939\u722A\u5408\u62E2 \xB7 \u9501\u5B9A\u8247\u8EAB":a<Va?F="\u5939\u7262 \xB7 \u540A\u79BB\u6C34\u9762":a<qr?F="\u79FB\u5411\u8DEF\u9762 \xB7 \u5C55\u5F00\u8F66\u8F6E":a<Ga?F="\u4E0B\u653E\u5C0F\u8F66 \xB7 \u8F66\u8F6E\u7740\u5730":F="\u5DF2\u843D\u7A33 \xB7 \u5939\u722A\u677E\u5F00",{speed:h,progress:u,transfer:d,height:v,form:p,pitch:m,jawOpen:_,hookY:b,hatchOpen:w,wide:R,label:F,phaseAge:a,docked:a>=Sn,done:a>=ch}}function wf(r,t,e,n,i,s,o,a=0){if(!o||i<=85)return;let c=Math.max(0,Math.min(1,(i-85)/200));if(r.lineCap="round",Math.abs(a)>.03){let l=Math.sign(a);for(let h=0;h<4;h++){let d=(n*2+h*.27)%1,u=t*(l>0?.035+d*.22:.965-d*.22),f=e*(.26+.12*h),g=u-l*t*.06,v=r.createLinearGradient(g,f,u,f);v.addColorStop(0,"rgba(244,250,246,0)"),v.addColorStop(1,`rgba(244,250,246,${.36*Math.abs(a)*Math.sin(Math.PI*d)})`),r.strokeStyle=v,r.lineWidth=1.25,r.beginPath(),r.moveTo(g,f+2),r.lineTo(u,f),r.stroke()}}for(let l of[-1,1])for(let h=0;h<7;h++){let d=(n+h*.618+(l>0?.31:0))%1,u=Math.sin(d*Math.PI)**2*c*(.16+s*.1),f=t*(.5+l*(.32+.22*d)),g=e*(.2+h/6*.68)+(d-.5)*(h-3)*e*.035,v=t*(.018+c*.045+s*.018),p=f-l*v,m=g-(g-e*.5)*.09,y=r.createLinearGradient(p,m,f,g);y.addColorStop(0,"rgba(210,248,255,0)"),y.addColorStop(1,`rgba(${s>0?"160,236,249":"240,253,255"},${u})`),r.strokeStyle=y,r.lineWidth=.8+c*.5,r.beginPath(),r.moveTo(p,m),r.lineTo(f,g),r.stroke()}}function lh(r,t,e,n,i){let s=t-r,o=s>=0?e:n,a=4.6,c=o/a,l=Math.min(i,Math.max(0,Math.abs(s)-c)/o),h=(Math.abs(s)-o*l)*Math.exp(-a*(i-l));return h<.01?t:t-Math.sign(s)*h}function Sf(r,t){if(r.mode==="advanced"&&r.brake!==null)return r.boost=0,Math.max(0,r.speed-300*t);let e=r.boost>0,n=r.mode==="simple"?e?Di.simpleBoost:Di.simple:e?Di.boost:r.gas!==null?Di.advanced:0;r.waterPose&&(n*=1-.24*r.waterPose.boat);let i=r.mode==="advanced"&&!e&&r.gas===null?48:150,s=r.progress+le,o=r.flightPose.airborne?r.flight.recipe:r.flights.find((a,c)=>!r.rampsUsed[c]&&a.at>=s&&a.at-s<600);if(o&&(n=Math.min(n,Math.max(0,o.speedLimit-1)),r.speed>o.speedLimit&&(i=160)),r.collisionRecovery){let a=r.collisionRecovery,c=1-a.time/a.duration;n=Math.min(n,a.initialSpeed+(Di.simple-a.initialSpeed)*c*c)}return lh(r.speed,n,150,i,t)}var wt=be.getContext("2d");function Wa(r){return`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`}function hh(r,t,e,n,i,s){wt.fillStyle=s,wt.beginPath(),wt.moveTo(r+i,t),wt.arcTo(r+e,t,r+e,t+n,i),wt.arcTo(r+e,t+n,r,t+n,i),wt.arcTo(r,t+n,r,t,i),wt.arcTo(r,t,r+e,t,i),wt.fill()}function mn(r,t,e,n,i,s,o=s){let a=wt.createLinearGradient(r,t,r,t+n);a.addColorStop(0,s),a.addColorStop(1,o),wt.save(),wt.shadowColor="#16364b66",wt.shadowBlur=18,wt.shadowOffsetY=6,hh(r,t,e,n,i,a),wt.restore()}function me(r,t,e,n,i="#fff",s="center"){wt.fillStyle=i,wt.font=`bold ${n}px sans-serif`,wt.textAlign=s,wt.textBaseline="middle",wt.fillText(r,t,e)}var Xr=class{constructor({manual:t=!1,renderer:e}={}){this.manual=t,this.state="menu",this.mode="simple",this.music=new cr,this.scene=new Br({renderer:e}),this.motion=new Ur,this.physics=new Gr,this.cameraRig=new Wr,this.last=0,this.hidden=!1,this.startState(),t||this.bindEvents()}bindEvents(){wx.onTouchStart(t=>this.touchStart(t)),wx.onTouchMove(t=>this.touchMove(t)),wx.onTouchEnd(t=>this.touchEnd(t)),wx.onTouchCancel(t=>this.touchEnd(t)),wx.onHide(()=>{this.hidden=!0,this.steer=this.gas=this.brake=null,this.music.stop()}),wx.onShow(()=>{this.hidden=!1,this.last=0,this.state==="race"&&this.music.start()}),wx.onWindowResize&&wx.onWindowResize(({windowWidth:t,windowHeight:e})=>{this.scene.resize(t,e),this.steer=this.gas=this.brake=null}),requestAnimationFrame(t=>this.loop(t))}startState(t=zd(this.seed)){this.seed=t>>>0;let e=Hd(this.seed);this.events=Fd(this.seed),this.obstacles=e.obstacles.map(n=>({...n,hit:!1})),this.gates=e.gates,this.flights=e.flights,this.waters=e.waters,this.waterPose=null,this.dive=null,this.subPose=null,this.recovered=!1,this.wheelDistance=0,this.windPhase=0,this.flight=null,this.flightPose=Ui(null,0),this.timedOut=!1,this.progress=0,this.elapsed=0,this.lane=0,this.targetLane=0,this.speed=this.mode==="simple"?Di.simple:0,this.motion.reset(this.speed),this.physics.reset(this.obstacles,this.waters),this.scene.resetLayout(this.obstacles,this.gates,this.waters),this.cameraRig.reset(this),this.boost=0,this.bump=0,this.collisionRecovery=null,this.jump=0,this.rampsUsed=oi.map(()=>!1),this.gatesDone=ri.map(()=>!1),this.gateFeedback=null,this.fruitHits=0,this.collisions=0,this.best=null,this.steer=null,this.gas=null,this.brake=null}touchStart(t){let e=be.width,n=be.height;for(let i of t.changedTouches){if(this.state!=="race"){let s=i.clientX>=e*.3&&i.clientX<=e*.7;if(this.state==="menu"){if(!s)return;if(i.clientY>=n*.48&&i.clientY<=n*.64)this.mode="simple";else if(i.clientY>=n*.71&&i.clientY<=n*.87)this.mode="advanced";else return}else{let o=n*.72+Math.max(48,n*.16);if(i.clientY>=n*.72&&i.clientY<=o&&i.clientX>=e*.51&&i.clientX<=e*.75){this.music.stop(),this.state="menu",this.startState();return}if(i.clientY<n*.72||i.clientY>o||i.clientX<e*.25||i.clientX>e*.49)return}this.startState(),this.state="race",this.music.start();return}if(this.mode==="advanced"&&i.clientX>e*.73){let s=Math.min(8,n*.025),o=i.clientX>=e*.79-s&&i.clientX<=e*.97+s;o&&i.clientY>=n*.49-s&&i.clientY<=n*.66+s?this.gas=i.identifier:o&&i.clientY>=n*.72-s&&i.clientY<=n*.89+s&&(this.brake=i.identifier)}else!this.steer&&!this.events.onRail&&(!this.dive||this.dive.canSteer)&&(this.steer={id:i.identifier,x:i.clientX,lane:this.targetLane})}}touchMove(t){if(!(!this.steer||this.state!=="race")){for(let e of t.touches)if(e.identifier===this.steer.id){this.targetLane=Yt(this.steer.lane+(e.clientX-this.steer.x)/(be.width*.26),-.82,.82);break}}}touchEnd(t){for(let e of t.changedTouches)this.steer&&e.identifier===this.steer.id&&(this.steer=null),e.identifier===this.gas&&(this.gas=null),e.identifier===this.brake&&(this.brake=null)}update(t,e=t){var a,c;if(this.state!=="race")return;t=Math.min(t,Math.max(0,$s-this.elapsed)),this.elapsed=Math.min($s,this.elapsed+e),this.gateFeedback&&(this.gateFeedback.time-=t,this.gateFeedback.time<=0&&(this.gateFeedback=null)),this.collisionRecovery&&(this.collisionRecovery.time=Math.max(0,this.collisionRecovery.time-t),this.boost=0,this.collisionRecovery.time<1e-6&&(this.collisionRecovery=null));let n=this.progress+le;if(this.dive)this.dive.time+=t;else{let l=1;if(this.events.onRail){let{start:d,end:u}=Ht.mine,f=sn((n-d)/70)*sn((u-n)/155),g=this.events.railPace+(285-this.events.railPace)*f;this.speed=lh(this.speed,g,190,235,t),l=1/this.events.railPose.stretch}else this.speed=Sf(this,t),this.motion.update(this,t),l+=.12*ga(n,this.lane);this.progress+=this.speed*t*l,this.wheelDistance+=this.speed*t*Ct;let h=Bt.entrance-7;if(!this.flightPose.airborne&&n<h&&this.progress+le>=h&&Math.abs(this.lane-Bt.lane)*te<=Bt.halfWidth-.9){let d=this.progress+le-h;this.wheelDistance-=d*Ct,this.dive={time:d/this.speed,start:h,lane:this.lane,speed:this.speed},this.targetLane=Bt.lane,this.steer=null,this.boost=0,this.motion.reset(this.speed)}}this.dive&&this.updateSubmarine(t),this.boost=Math.max(0,this.boost-t),this.bump=Math.max(0,this.bump-t);let i=this.progress+le;this.updateRail(n,i),Dd(this.events,n,i,t);let s=this.waters.find(l=>i>=l.start&&i<l.end);this.waterPose=s?qd(s,i,this.elapsed):null,this.windPhase+=t*(.32+.38*Yt((this.speed-85)/200,0,1));let o=t;if(this.flights.forEach((l,h)=>{let{at:d}=l;!this.rampsUsed[h]&&this.progress+le>=d&&(this.rampsUsed[h]=!0,n<=d&&(!this.flight||this.flight.elapsed>=this.flight.recipe.duration)&&(o=(this.progress+le-d)/Math.max(this.speed,1),this.flight={recipe:l,elapsed:0},this.music.playCue()))}),this.flight){let l=this.flight.elapsed<this.flight.recipe.duration;this.flight.elapsed+=o,this.jump=Math.max(0,this.flight.recipe.duration-this.flight.elapsed),this.flightPose=Ui(this.flight.recipe,this.flight.elapsed,this.speed*Ct),l&&!this.flightPose.airborne&&(this.motion.land(),this.music.playCue()),this.flight.elapsed>=this.flight.recipe.duration+.85&&(this.flight=null,this.flightPose=Ui(null,0))}else this.jump=0,this.flightPose=Ui(null,0);for(let[l,h]of this.obstacles.entries())!this.dive&&!this.events.onRail&&!h.hit&&this.jump===0&&Math.abs(this.progress+le-h.at)<20&&Math.abs(this.lane-h.lane)<(h.big?.32:.27)&&(h.hit=!0,this.physics.hit(l,this.lane,this.speed),this.applyImpact(h.big,h.lane));if(!this.dive&&!this.flightPose.airborne){let l=Bd(this.events,this.lane,i,this.elapsed,(a=this.waterPose)==null?void 0:a.boat);l&&!this.events.hits.has(l.id)&&(this.events.hits.add(l.id),this.applyImpact(l.heavy,l.x/te,l.name))}if(this.physics.setHatch(((c=this.subPose)==null?void 0:c.hatchOpen)||0),this.physics.update(t),this.gates.forEach((l,h)=>{if(!this.gatesDone[h]&&this.progress+le>=l.at){this.gatesDone[h]=!0;let d=Math.abs(this.lane-l.lane)<.3,f=this.mode==="advanced"&&this.brake!==null?"brake":this.collisionRecovery?"collision":null;this.gateFeedback={index:h,hit:d,time:1.6,blockedBy:f,fruitName:l.fruit.name},d&&(this.fruitHits++,f||(this.boost=Il),this.music.playCue())}}),this.progress+le>=re||this.elapsed>=$s){this.timedOut=this.progress+le<re,this.timedOut||(this.progress=re),this.state="finish";let l=`raceBest_${Ad}_${this.mode}`,h=wx.getStorageSync(l);this.best=typeof h=="number"&&h>0?Math.min(h,this.elapsed):this.elapsed,!this.timedOut&&this.best===this.elapsed&&wx.setStorageSync(l,this.elapsed),this.music.stop(),this.music.playCue()}this.cameraRig.update(this,t)}applyImpact(t,e,n){let i=this.speed;this.collisions++,this.bump=.45,this.motion.impact(this.lane>=e?1:-1,this.speed),this.speed=Math.min(this.speed*(t?.18:.3),t?40:65);let s=t?2.6:1.8;this.collisionRecovery={time:s,duration:s,initialSpeed:this.speed,heavy:!!t,label:n,loss:i>0?Math.round((1-this.speed/i)*100):0,cancelledBoost:this.boost>0},this.boost=0,this.gateFeedback=null,this.music.playImpact(),wx.vibrateShort&&wx.vibrateShort({type:"light"})}updateRail(t,e){let n=Ht.mine,i=this.events;if(t<n.start&&e>=n.start&&!this.dive&&!this.flightPose.airborne&&Math.abs(this.lane-n.lane)<.2&&(i.onRail=!0,i.entryLane=this.lane,i.railPace=Yt(this.speed,115,205),this.motion.reset(this.speed),this.steer=null,this.music.playRail()),!i.onRail)return;let s=sn((e-n.start)/32),o=ma(e);i.railPose=o,this.lane=this.targetLane=i.entryLane+(o.lane-i.entryLane)*s,i.railBlend=Ld(e),e>=n.end&&(i.onRail=!1,i.railPose=null,this.motion.reset(this.speed))}updateSubmarine(t){var d;let e=this.dive,n=.12,i=Yt(e.time/n,0,1),s=e.speed*n*.5,o=2.55,a=bf(e.time*o,e.start+s,Bt.outlet,Bt.landing,Bt.cruiseStretch);this.speed=a.speed*o+e.speed*(1-i),this.progress=a.progress-s*(1-i)*(1-i)-le;let c=Yt(e.time/.8,0,1),l=a.phaseAge,h=this.progress+le;if(e.canSteer=l<5.85,l>=1.65&&e.canSteer){if(this.lane+=(this.targetLane-this.lane)*(1-Math.exp(-7*t)),!this.events.jetUsed&&Math.abs(h-Ht.jet)<24&&Math.abs(this.lane-.22)<.17){this.events.jetUsed=!0;let u=Yt(this.targetLane-.5,-.82,.82);this.steer&&(this.steer.lane+=u-this.targetLane),this.targetLane=u,a.label="\u501F\u55B7\u6D41\u6A2A\u79FB"}else a.label="\u6F5C\u822A \xB7 \u62D6\u52A8\u63A5\u8FD1\u6216\u7ED5\u5F00\u6C14\u6CE1\u67F1";e.returnLane=this.lane}else if(l>=5.85){let u=sn((l-5.85)/1.4);this.lane=this.targetLane=((d=e.returnLane)!=null?d:Bt.lane)*(1-u)+Bt.lane*u,this.steer=null}else this.lane=e.lane+(Bt.lane-e.lane)*c*c*(3-2*c);this.subPose=a,a.done&&(this.dive=this.subPose=null,this.recovered=!0,this.motion.reset(0))}upcomingGate(){let t=this.progress+le;return this.gates.find((e,n)=>!this.gatesDone[n]&&e.at>=t&&e.at-t<=Math.max(420,this.speed*2.8))}currentStage(){return Rd(this.progress+le)}gateNotice(){if(this.state!=="race")return null;if(this.collisionRecovery){let s=this.collisionRecovery;return{phase:"collision",direction:0,positive:!1,title:`${s.label||(s.heavy?"\u91CD\u649E\u8DEF\u969C":"\u78B0\u649E\u51CF\u901F")}${s.cancelledBoost?" \xB7 \u52A0\u901F\u4E2D\u65AD":""}`,detail:`\u901F\u5EA6 -${s.loss}% \xB7 \u6062\u590D ${s.time.toFixed(1)} s`}}if(this.gateFeedback){let s=this.gateFeedback.hit,o=this.gateFeedback.fruitName;return{phase:s?"hit":"miss",direction:0,positive:s,title:s?this.boost>0?"\u52A0\u901F\u6210\u529F":`${o}\u547D\u4E2D`:"\u9519\u8FC7\u52A0\u901F",detail:s?this.boost>0?`${o}\u547D\u4E2D \xB7 \u52A0\u901F\u5269\u4F59 ${this.boost.toFixed(1)} s`:this.gateFeedback.blockedBy==="collision"?"\u78B0\u649E\u5F71\u54CD \xB7 \u672C\u6B21\u52A0\u901F\u672A\u89E6\u53D1":"\u5239\u8F66\u4F18\u5148 \xB7 \u5DF2\u53D6\u6D88\u52A0\u901F":"\u4E0B\u6B21\u5BF9\u51C6\u7EFF\u8272\u8F66\u9053"}}let t=this.upcomingGate();if(!t)return null;let e=Math.abs(this.lane-t.lane)<.3,n=t.lane<0?"\u5DE6\u4FA7":t.lane>0?"\u53F3\u4FA7":"\u4E2D\u95F4",i=Math.ceil((t.at-this.progress-le)*Ct);return{phase:"approach",direction:Math.sign(t.lane),positive:e,title:`${e?"\u4FDD\u6301":"\u9A76\u5165"}${n} \xB7 ${t.fruit.name}\u8F66\u9053`,detail:`\u8DDD\u76EE\u6807 ${i} m \xB7 ${e?"\u5DF2\u5BF9\u51C6":"\u6CBF\u7EFF\u8272\u7BAD\u5934\u884C\u9A76"}`}}dashboard(){let t=be.height,e=Math.min(44,t*.12),n=e+14,i=e+72,s=0,o=0,a=50;wt.save(),wt.translate(n,i),wt.scale(e/a,e/a),wt.save(),wt.shadowColor="#14344c88",wt.shadowBlur=15,wt.fillStyle="#16446deb",wt.beginPath(),wt.arc(s,o,a+8,0,Math.PI*2),wt.fill(),wt.restore(),wt.fillStyle="#e8fbff",wt.beginPath(),wt.arc(s,o,a+2,0,Math.PI*2),wt.fill(),wt.fillStyle="#214c73",wt.beginPath(),wt.arc(s,o,a-3,0,Math.PI*2),wt.fill();let c=Math.PI*.75,l=Math.PI*1.5;wt.lineCap="round",wt.lineWidth=7,wt.strokeStyle="#5883a4",wt.beginPath(),wt.arc(s,o,a-11,c,c+l),wt.stroke(),wt.strokeStyle=this.speed>245?"#ff8b55":this.speed>170?"#ffd35d":"#7de2c3",wt.beginPath(),wt.arc(s,o,a-11,c,c+l*Yt(this.speed/320,0,1)),wt.stroke();for(let d=0;d<=8;d++){let u=c+l*d/8;wt.strokeStyle="#d9f1f7",wt.lineWidth=2,wt.beginPath(),wt.moveTo(s+Math.cos(u)*(a-22),o+Math.sin(u)*(a-22)),wt.lineTo(s+Math.cos(u)*(a-17),o+Math.sin(u)*(a-17)),wt.stroke()}let h=c+l*Yt(this.speed/320,0,1);wt.strokeStyle="#ffcf5b",wt.lineWidth=3,wt.beginPath(),wt.moveTo(s,o-5),wt.lineTo(s+Math.cos(h)*(a-25),o+Math.sin(h)*(a-25)),wt.stroke(),wt.fillStyle="#ffcf5b",wt.beginPath(),wt.arc(s,o-5,4,0,Math.PI*2),wt.fill(),me(`${Math.round(this.speed)}`,s,o+4,23,"#fff9d7"),me("km/h",s,o+24,10,"#bfe9f1"),wt.restore(),this.boost>0&&(mn(12,i+e+16,108,28,12,"#d9ff9d","#72d872"),me(`\u52A0\u901F ${this.boost.toFixed(1)} s`,66,i+e+30,14,"#24583b"))}hud(){let t=be.width,e=be.height;if(this.state==="race"){let a=Yt(Math.min((Il-this.boost)/.25,this.boost/.35),0,1);wf(wt,t,e,this.windPhase,this.speed,a,!0,this.events.windOffset/.42)}let n=Yt(t*.3,162,260);mn(12,12,n,42,14,"#24597ddd","#173c61dd"),me(`\u8D5B\u6BB5 ${this.currentStage().number}/${Fi.length}`,24,27,15,"#fff","left"),me(`${Math.round(this.progress/re*100)}%`,n,27,14,"#fff3ce","right"),hh(24,40,n-24,5,3,"#ffffff66"),hh(24,40,(n-24)*this.progress/re,5,3,"#ffda65"),mn(t-106,12,94,42,14,"#24597ddd","#173c61dd");let i=Math.ceil(($s-this.elapsed)*Nr);me(Wa(i),t-59,33,21,"#fff6d8"),this.dashboard();let s=this.trackHint();if(s){let a=Math.min(252,t*.5);mn(t/2-a/2,65,a,27,12,"#ddffffed","#a3d6d9ed"),me(s,t/2,79,13,"#205361")}let o=this.gateNotice();if(o){let a=t-n-142,c=Math.min(310,a),l=n+24+(a-c)/2,h=o.phase==="collision";mn(l,12,c,42,14,h?"#ffe1cf":o.positive?"#d9ffb9":"#fff5d7",h?"#ffb693":o.positive?"#9de1a3":"#ffe4a2");let d=h?"!":o.direction<0?"\u2190":o.direction>0?"\u2192":o.phase==="approach"?"\u2191":o.positive?"\u2713":"\u2014";me(d,l+23,33,25,h?"#873b26":"#24583b"),me(o.title,l+45,25,15,h?"#74311f":"#244837","left"),me(o.detail,l+45,43,11,h?"#873b26":"#365c46","left")}this.mode==="advanced"?(mn(t*.79,e*.49,t*.18,e*.17,18,this.gas!==null?"#a0ed9b":"#55bd83","#2b9869"),me("\u6CB9\u95E8",t*.88,e*.575,21),mn(t*.79,e*.72,t*.18,e*.17,18,this.brake!==null?"#ffc297":"#f49476","#d9635d"),me("\u5239\u8F66",t*.88,e*.805,21)):!this.events.onRail&&(!this.dive||this.dive.canSteer)&&(mn(14,e-49,152,34,16,"#24597dbb","#173c61bb"),me("\u2190 \u5DE6\u53F3\u62D6\u52A8 \u2192",90,e-32,15))}trackHint(){var e;let t=this.progress+le;return this.subPose?this.subPose.label:this.events.onRail?this.events.railPose.height>.25?"\u77FF\u8F66 \xB7 \u87BA\u65CB\u7A7F\u8D8A":"\u77FF\u8F66 \xB7 \u81EA\u52A8\u7275\u5F15":t>Bt.entrance-320&&t<Bt.entrance&&!this.flightPose.airborne?"\u53F3\u4FA7\u65B9\u683C\u6D1E \xB7 \u9A76\u5165\u6F5C\u6C34\u6216\u7ED5\u884C":t>Ht.mine.start-200&&t<Ht.mine.start?"\u5DE6\u4FA7\u63A5\u8F68\u53D8\u77FF\u8F66 \xB7 \u4E2D\u53F3\u4FA7\u8D70\u516C\u8DEF":t>Ht.rock-245&&t<Ht.rock+18?"\u5C71\u5761\u843D\u77F3 \xB7 \u907F\u5F00\u5730\u9762\u9634\u5F71":this.flightPose.airborne&&t>Ht.wind.start-60&&t<Ht.wind.end?this.events.windSide>0?"\u4FA7\u98CE\u5411\u53F3 \u2192 \u5411\u5DE6\u4FEE\u6B63":"\u4FA7\u98CE\u5411\u5DE6 \u2190 \u5411\u53F3\u4FEE\u6B63":t>Ht.truck-330&&t<Ht.truck+24&&this.events.truckTime<4.2?"\u8FD0\u6728\u8F66\u6A2A\u7A7F \xB7 \u4ECE\u7EA2\u5E03\u8F66\u5C3E\u7ED5\u8FC7":this.waterPose&&t>Ht.log-160&&t<Ht.log+20?"\u6C34\u9762\u6D6E\u6728 \xB7 \u7ED5\u8FC7\u65CB\u8F6C\u7684\u6728\u5934":t>Ht.ice.start-130&&t<Ht.ice.end?"\u53F3\u4FA7\u51B0\u9762\u8FD1\u8DEF \xB7 \u63D0\u524D\u6536\u65B9\u5411":this.flight?`${this.flightPose.label} \xB7 ${this.flightPose.airTime.toFixed(1)}s`:(e=this.waterPose)==null?void 0:e.label}overlay(){let t=be.width,e=be.height;if(wt.fillStyle="#102a44b8",wt.fillRect(0,0,t,e),mn(t*.22,e*.07,t*.56,e*.86,24,"#3675a8","#1c446f"),this.state==="menu")me("\u2605  \u5C0F\u5C0F\u8D5B\u8F66\u624B  \u2605",t/2,e*.21,39,"#fff4cc"),me(`${Fi.length} \u4E2A\u8D5B\u6BB5 \xB7 \u5012\u8BA1\u65F6 ${Wa($s*Nr)}`,t/2,e*.35,Math.min(18,t*.027),"#d5f5ff"),mn(t*.3,e*.48,t*.4,e*.16,20,"#ffe891","#ffc34e"),me("\u7B80\u5355\u6A21\u5F0F",t/2,e*.535,22,"#493b35"),me("\u5DE6\u53F3\u9A7E\u9A76 \xB7 \u81EA\u52A8\u52A0\u901F",t/2,e*.6,14,"#6b563a"),mn(t*.3,e*.71,t*.4,e*.16,20,"#b0f1cf","#6dd0aa"),me("\u590D\u6742\u6A21\u5F0F",t/2,e*.765,22,"#244c4a"),me("\u5DE6\u53F3\u9A7E\u9A76 \xB7 \u6CB9\u95E8 \xB7 \u5239\u8F66",t/2,e*.83,14,"#386a61");else{me(this.timedOut?"\u65F6\u95F4\u5230\uFF01":"\u2605  \u5230\u8FBE\u7EC8\u70B9\uFF01  \u2605",t/2,e*.2,36,"#fff4cc");let n=Math.floor(this.elapsed*Nr),i=Math.floor((this.best||this.elapsed)*Nr);me(`\u6BD4\u8D5B\u7528\u65F6  ${Wa(n)}`,t/2,e*.34,21,"#fff1b7"),me(`\u6C34\u679C\u547D\u4E2D  ${this.fruitHits} / ${ri.length}       \u78B0\u649E  ${this.collisions}`,t/2,e*.46,19,"#e4f9ff"),me(this.timedOut?`\u5B8C\u6210\u8FDB\u5EA6  ${Math.floor(this.progress/re*100)}%`:`\u672C\u6A21\u5F0F\u6700\u4F73  ${Wa(i)}`,t/2,e*.58,19,"#e4f9ff"),mn(t*.25,e*.72,t*.24,Math.max(48,e*.16),18,"#ffe891","#ffc34e"),me("\u518D\u73A9\u4E00\u6B21",t*.37,e*.8,19,"#4b3a35"),mn(t*.51,e*.72,t*.24,Math.max(48,e*.16),18,"#79b9d5","#4e91b9"),me("\u56DE\u5230\u4E3B\u9875",t*.63,e*.8,19)}}loop(t){let e=this.last?Math.max(0,(t-this.last)/1e3):0,n=Math.min(e,.05);this.last=t,this.hidden||(this.update(n,e),wt.clearRect(0,0,be.width,be.height),this.hud(),this.state!=="race"&&this.overlay(),this.scene.render(this)),this.manual||requestAnimationFrame(i=>this.loop(i))}};var qa=class{constructor(t){let e=t.getContext(typeof WebGL2RenderingContext=="undefined"?"webgl":"webgl2")||t.getContext("webgl");this.renderer=new is({canvas:t,context:e}),this.renderer.autoClear=!1,this.overlayScene=new ss,this.overlayCamera=new Ri(-1,1,1,-1,0,1)}resize(t,e,n){this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1)}render(){this.renderer.clear()}present(t){if(!this.texture){this.texture=new ii(t),this.texture.minFilter=Ie,this.texture.magFilter=Ie,this.texture.generateMipmaps=!1;let e=new de({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});this.overlayScene.add(new _t(new en(2,2),e))}(this.textureWidth!==t.width||this.textureHeight!==t.height)&&this.texture.dispose(),this.textureWidth=t.width,this.textureHeight=t.height,this.texture.image=t,this.texture.needsUpdate=!0,this.renderer.autoClear=!1,this.renderer.render(this.overlayScene,this.overlayCamera)}};var Yr=[{id:"race",title:"\u5C0F\u5C0F\u8D5B\u8F66\u624B",subtitle:"\u7A7F\u8FC7\u96A7\u9053\uFF0C\u8FFD\u4E0A\u98CE",detail:"\u6C34\u679C\u52A0\u901F \xB7 \u8DF3\u53F0\u98DE\u8DC3",color:"#E8763E",background:"#F6DFC5"}];function Xa(r,t,e,n,i,s,o){let a=Math.min(s,n/2,i/2);r.beginPath(),r.moveTo(t+a,e),r.arcTo(t+n,e,t+n,e+i,a),r.arcTo(t+n,e+i,t,e+i,a),r.arcTo(t,e+i,t,e,a),r.arcTo(t,e,t+n,e,a),r.closePath(),r.fillStyle=o,r.fill()}var $r=class{constructor(){var t;if(this.world=new qa(hn),this.overlay=wx.createCanvas(),this.ctx=this.overlay.getContext("2d"),this.sessions=new Map,this.activeId=null,this.hidden=!1,this.error="",this.buttons=[],this.returnTouches=new Set,this.covers=new Map,wx.createImage)for(let e of Yr){let n=wx.createImage();n.onload=()=>this.covers.set(e.id,n),n.src=`assets/hub/${e.id}.png`}this.resize();for(let e of["TouchStart","TouchMove","TouchEnd","TouchCancel"])wx["on"+e](n=>this.touch(e,n));wx.onHide(()=>{var e;this.hidden=!0,(e=this.session)==null||e.hide(),this.returnTouches.clear()}),wx.onShow(()=>{var e;this.hidden=!1,(e=this.session)==null||e.show(),this.resize()}),(t=wx.onWindowResize)==null||t.call(wx,()=>this.resize()),GameGlobal.gameHub=this,requestAnimationFrame(e=>this.loop(e))}get session(){return this.sessions.get(this.activeId)}launch(t){var e;if(Yr.some(n=>n.id===t)){(e=this.session)==null||e.hide(),this.returnTouches.clear(),this.error="";try{if(!this.sessions.has(t)){let n=new Xr({manual:!0,renderer:this.world.renderer});this.sessions.set(t,{kind:t,game:n,frame:i=>n.loop(i),touch:(i,s)=>({TouchStart:o=>n.touchStart(o),TouchMove:o=>n.touchMove(o),TouchEnd:o=>n.touchEnd(o),TouchCancel:o=>n.touchEnd(o)})[i](s),hide(){n.hidden=!0,n.steer=n.gas=n.brake=null,n.music.stop()},show(){n.hidden=!1,n.last=0,n.state==="race"&&n.music.start()},resize:()=>{n.scene.renderer.setPixelRatio(qn),n.scene.resize(this.width,this.height),n.steer=n.gas=n.brake=null},get state(){return{mode:n.state,progress:n.progress,elapsed:n.elapsed}}})}this.activeId=t,this.session.show(),this.resize()}catch(n){this.fail(n)}}}home(){var t;(t=this.session)==null||t.hide(),this.activeId=null,this.returnTouches.clear(),this.resize()}fail(t){console.error(t),this.home(),this.error="\u6682\u65F6\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u6E38\u620F\u3002"}resize(){var e;let t=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync();this.width=t.windowWidth,this.height=t.windowHeight,this.overlay.width=Math.round(this.width*qn),this.overlay.height=Math.round(this.height*qn),this.ctx.setTransform(qn,0,0,qn,0,0),this.world.resize(this.width,this.height,qn),(e=this.session)==null||e.resize()}touch(t,e){var s,o,a,c;if(this.hidden)return;if(!this.activeId){if(t!=="TouchStart")return;let l=(s=e.changedTouches)==null?void 0:s[0];if(!l)return;let h=(o=l.clientX)!=null?o:l.x,d=(a=l.clientY)!=null?a:l.y,u=this.buttons.find(f=>h>=f.x&&h<=f.x+f.w&&d>=f.y&&d<=f.y+f.h);u&&this.launch(u.id);return}let n=this.homeButton(),i=(e.changedTouches||[]).filter(l=>{var u,f;let h=(u=l.clientX)!=null?u:l.x,d=(f=l.clientY)!=null?f:l.y;return n&&t==="TouchStart"&&h>=n.x&&h<=n.x+n.w&&d>=n.y&&d<=n.y+n.h?(this.returnTouches.add(l.identifier),!1):this.returnTouches.has(l.identifier)?(t==="TouchEnd"?(this.returnTouches.delete(l.identifier),n&&h>=n.x&&h<=n.x+n.w&&d>=n.y&&d<=n.y+n.h&&this.home()):t==="TouchCancel"&&this.returnTouches.delete(l.identifier),!1):!0});i.length&&((c=this.session)==null||c.touch(t,{...e,changedTouches:i,touches:(e.touches||[]).filter(l=>!this.returnTouches.has(l.identifier))}))}homeButton(){return this.activeId!=="race"?null:{x:this.width/2-60,y:this.height-46,w:120,h:36}}label(t,e,n,i,s="#173F47",o="left"){let a=this.ctx;a.font=`bold ${i}px "Microsoft YaHei", "PingFang SC", sans-serif`,a.fillStyle=s,a.textBaseline="middle",a.textAlign=o,a.fillText(t,e,n)}drawHome(){let t=this.ctx,e=this.width,n=this.height;t.fillStyle="#FFF8E8",t.fillRect(0,0,e,n);let i=n>e,s=i||e<620?20:32;this.label("\u5C0F\u5C0F\u8D5B\u8F66\u624B",s,i?40:46,i?25:30),this.label("3:00 \u5012\u8BA1\u65F6 \xB7 \u9646\u5730\u3001\u6C34\u9762\u4E0E\u5929\u7A7A",s,i?74:82,14,"#526B67");let o=16,a=112,c=34,l=i?e-s*2:Math.min(440,e-s*2),h=i?Math.min(156,n-a-c):n-a-c;this.buttons=Yr.map((d,u)=>({id:d.id,x:(e-l)/2,y:a+(i?u*(h+o):0),w:l,h}));for(let d=0;d<Yr.length;d++){let u=Yr[d],f=this.buttons[d];Xa(t,f.x,f.y,f.w,f.h,20,"#FFFFFF");let g=i?f.h:Math.max(54,f.h-110),v=i?f.w*.36:f.w;t.save(),Xa(t,f.x,f.y,v,g,20,u.background),t.clip();let p=this.covers.get(u.id);if(p){let _=Math.max(v/p.width,g/p.height);t.drawImage(p,f.x+(v-p.width*_)/2,f.y+(g-p.height*_)/2,p.width*_,p.height*_)}else this.label(String(d+1).padStart(2,"0"),f.x+v/2,f.y+g/2,38,u.color,"center");t.restore();let m=i?f.x+v+16:f.x+16,y=i?f.y+28:f.y+g+26;this.label(u.title,m,y,i?20:Math.min(24,f.w/8)),this.label(u.detail,m,y+27,i?11:12,"#526B67");let x=f.y+f.h-38;Xa(t,m,x,i?f.w-v-32:f.w-32,28,10,u.color),this.label("\u5F00\u59CB\u73A9",i?m+(f.w-v-32)/2:f.x+f.w/2,x+14,13,"#FFFFFF","center")}this.label(this.error||"\u6A2A\u5C4F\u6E38\u73A9 \xB7 \u5DE6\u53F3\u62D6\u52A8\u8F6C\u5411",e/2,n-15,11,this.error?"#A43C20":"#526B67","center")}loop(t){if(!this.hidden)try{let e=this.ctx;if(e.clearRect(0,0,this.width,this.height),this.session){if(this.session.frame(t),this.activeId==="race"){let n=this.homeButton();Xa(e,n.x,n.y,n.w,n.h,18,"#173F47"),this.label("\u8FD4\u56DE\u5927\u5385",this.width/2,n.y+n.h/2,14,"#FFFFFF","center")}}else this.world.render(),this.drawHome();this.world.present(this.overlay)}catch(e){this.fail(e)}requestAnimationFrame(e=>this.loop(e))}};new $r;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
