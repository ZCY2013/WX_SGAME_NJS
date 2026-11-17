(()=>{var _d=Object.create;var va=Object.defineProperty;var Md=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var wd=Object.getPrototypeOf,Sd=Object.prototype.hasOwnProperty;var Ed=(s,t,e)=>t in s?va(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Qi=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);var Ad=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of bd(t))!Sd.call(s,i)&&i!==e&&va(s,i,{get:()=>t[i],enumerable:!(n=Md(t,i))||n.enumerable});return s};var Er=(s,t,e)=>(e=s!=null?_d(wd(s)):{},Ad(t||!s||!s.__esModule?va(e,"default",{value:s,enumerable:!0}):e,s));var Ar=(s,t,e)=>Ed(s,typeof t!="symbol"?t+"":t,e);var ld=Qi((W1,ca)=>{(function(s){typeof ca=="object"&&ca.exports?ca.exports=s():window.GameTouchUI=s()})(function(){return function(t,e,n,i,r){var v,b;let o=t.kind==="terrain",a=t.width,l=t.height,c=t.insets,h=c.left+12,d=a-c.right-12,u=Math.max(c.top+10,t.menuBottom+8),f=l-c.bottom-12,m=l>a,x=d-h<600,p=o?"#E6C083":"#9BF5D8",g="#102820",_="#F2F6ED",y=(z,P,C,B=14,F=_,X="left")=>{e.font=`600 ${B}px "Microsoft YaHei", "PingFang SC", sans-serif`,e.textAlign=X,e.textBaseline="middle",e.fillStyle=F,e.fillText(String(z),P,C)};function M(z,P,C,B,F="rgba(10,30,28,.88)",X=12){X=Math.min(X,C/2,B/2),e.beginPath(),e.moveTo(z+X,P),e.arcTo(z+C,P,z+C,P+B,X),e.arcTo(z+C,P+B,z,P+B,X),e.arcTo(z,P+B,z,P,X),e.arcTo(z,P,z+C,P,X),e.closePath(),e.fillStyle=F,e.fill()}function w(z,P,C,B,F=48,X=48,V=!1,G){i(z,C,B,F,X),M(C,B,F,X,V?p:"rgba(14,40,34,.94)"),e.strokeStyle=p+"88",e.lineWidth=1,e.stroke(),y(P,C+F/2,B+X/2-(G?9:0),X>60?18:13,V?g:p,"center"),G&&y(G,C+F/2,B+X/2+16,11,V?g:_,"center")}function R(z,P,C,B,F=14){let X="";e.font=`600 ${F}px "Microsoft YaHei", "PingFang SC", sans-serif`;for(let V of z)V===`
`||e.measureText(X+V).width>B?(y(X,P,C,F),C+=24,X=V===`
`?"":V):X+=V;return y(X,P,C,F),C+24}let T=t.isVisible(o?"intro":"menu"),O=T||t.isVisible(o?"pause-menu":"status"),H=h;if(!O)if(w("pause","\u83DC\u5355",H,u),H+=64,o){let z=m?h:H,P=m?u+68:u+14;M(z-6,P-14,Math.min(m?d-h:260,d-z-(m?0:100)),52,"rgba(10,30,28,.75)",10),y(t.text("stage-title"),z,P,x?13:16,p),y(`${t.text("timer")}  \u8F66\u51B5 ${t.text("condition")}  ${t.text("gate-distance")}`,z,P+25,11);let C=n.car.gear<0?"R":n.car.gear===0?"N":`${n.automatic?"D":"M"}${n.car.gear}`;M(d-(m||x?94:150),u,m||x?94:150,48,"rgba(10,30,28,.75)",10),!m&&!x?y(`${t.text("speed")} km/h   ${C}`,d,u+24,20,p,"right"):y(`${t.text("speed")} km/h`,d,u+23,18,p,"right")}else{let z=m?h:H,P=m?u+68:u+14;M(z-6,P-14,Math.min(180,d-z),52,"rgba(6,25,34,.75)",10),y(`\u62A4\u76FE ${Math.ceil(n.shield)}%`,z,P,14,n.shield<30?"#FF9788":p),y(`\u7B2C ${n.wave} \u6CE2 \xB7 \u5F97\u5206 ${n.score}`,z,P+24,12)}if(!O&&o){let z=m?124:Math.min(128,Math.max(104,l*.34)),P=h,C=f-z,B=P+z/2,F=C+z/2;i("steering",P,C,z,z),M(P,C,z,z,"rgba(10,30,28,.62)",z/2),e.save(),e.translate(B,F),e.rotate(n.car.steer*1.4),e.strokeStyle=p,e.lineWidth=6,e.beginPath(),e.arc(0,0,z*.37,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-z*.35,0),e.lineTo(z*.35,0),e.moveTo(0,0),e.lineTo(0,z*.35),e.stroke(),e.restore(),m||y("\u5DE6\u53F3\u6ED1\u52A8",B,C-13,12,_,"center");let X=m?120:Math.min(128,Math.max(104,l*.34)),V=64,G=10;for(let[ot,lt,vt,tt]of[["brake","\u5239\u8F66",d-V*2-G,n.brake],["throttle","\u6CB9\u95E8",d-V,n.throttle]])w(ot,lt,vt,f-X,V,X,tt>.05,"\u6309\u4F4F"),tt>.05&&(e.fillStyle=g+"55",e.fillRect(vt+8,f-8,V-16,-Math.max(3,(X-16)*tt)));let ct=f-X-56;if(w("reverse",n.car.gear<0?"\u5207\u524D\u8FDB D":"\u5207\u5012\u8F66 R",d-138,ct,138,48,n.car.gear<0),n.automatic?n.car.handbrake&&y("\u5DF2\u9A7B\u8F66 \xB7 \u8E29\u6CB9\u95E8\u8D77\u6B65",h+z/2,C-14,11,p,"center"):(w("gear-down","\u51CF\u6321",d-138,ct-56,64),w("gear-up","\u52A0\u6321",d-64,ct-56,64),w("handbrake","\u624B\u5239",m?h:d-220,ct,64,48,n.car.handbrake)),r("message").classes.has("visible")){let ot=Math.min(d-h,420),lt=u+(m?112:72);M((a-ot)/2,lt,ot,44),y(t.text("message"),a/2,lt+22,x?11:13,p,"center")}}if(!O&&!o){let P=h+64,C=f-128/2;i("move-stick",h,f-128,128,128),M(h,f-128,128,128,"rgba(6,30,34,.64)",128/2),e.strokeStyle=p+"88",e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(P+(((v=n.stick)==null?void 0:v.x)||0)*38,C-(((b=n.stick)==null?void 0:b.y)||0)*38,23,0,Math.PI*2),e.fillStyle=p,e.fill(),y("\u6ED1\u52A8\u673A\u52A8",P,f-128-14,12,_,"center"),w("missile-touch","\u5BFC\u5F39",d-96,f-92,96,92,n.missiles>0,`${n.missiles} \u679A \xB7 \u70B9\u51FB\u53D1\u5C04`)}if(O){e.fillStyle="rgba(4,19,19,.82)",e.fillRect(0,0,a,l),t.clearRegions();let z=Math.min(440,d-h),P=Math.min(344,f-u),C=(a-z)/2,B=u+(f-u-P)/2;M(C,B,z,P,"#102820",20);let F=t.settingsOpen?"\u6E38\u620F\u8BBE\u7F6E":T?o?"\u5C71\u5730\u9A7E\u9A76\u8BD5\u70BC":"\u96F7\u7535 \xB7 \u96F6\u53F7\u7A7A\u57DF":t.text(o?"result-title":"status-title");y(F,a/2,B+30,z<340?21:24,p,"center");let X=t.settingsOpen?o?`\u81EA\u52A8\u6321\u4F1A\u81EA\u52A8\u6362\u6321\u548C\u9A7B\u8F66\u3002
\u624B\u52A8\u6321\u4FDD\u7559\u52A0\u51CF\u6321\u4E0E\u624B\u5239\u64CD\u4F5C\u3002`:"\u673A\u70AE\u81EA\u52A8\u7784\u51C6\u5C04\u51FB\uFF0C\u4E13\u5FC3\u673A\u52A8\u4E0E\u53D1\u5C04\u5BFC\u5F39\u3002":T?n.canResume?"\u672C\u5C40\u8FDB\u5EA6\u5DF2\u4FDD\u7559\uFF0C\u968F\u65F6\u53EF\u4EE5\u7EE7\u7EED\u3002":o?`\u5DE6\u624B\u8F6C\u5411\uFF0C\u53F3\u624B\u6CB9\u95E8\u3001\u5239\u8F66\u3002
\u505C\u7A33\u53EF\u5207\u5012\u8F66\uFF1B\u81EA\u52A8\u6321\u5239\u505C\u540E\u81EA\u52A8\u9A7B\u8F66\u3002`:`\u5DE6\u624B\u6447\u6746\u673A\u52A8\uFF0C\u53F3\u624B\u70B9\u51FB\u5BFC\u5F39\u3002
\u673A\u70AE\u81EA\u52A8\u7784\u51C6\u5C04\u51FB\u3002`:t.text(o?"result-detail":"status-detail");R(X,C+20,B+66,z-40,P<280?12:14);let V=B+P-60;if(t.settingsOpen)w("sound",n.muted?"\u58F0\u97F3\uFF1A\u5173":"\u58F0\u97F3\uFF1A\u5F00",C+20,V-(o?112:56),z-40,48,!n.muted),o&&w("transmission",n.automatic?"\u81EA\u52A8\u6321 \xB7 \u70B9\u51FB\u5207\u624B\u52A8":"\u624B\u52A8\u6321 \xB7 \u70B9\u51FB\u5207\u81EA\u52A8",C+20,V-56,z-40,48,n.automatic),w("settings-back","\u8FD4\u56DE",C+20,V,z-40,48);else if(T)n.canResume&&w("resume","\u7EE7\u7EED\u6E38\u620F",C+20,V-112,z-40,48,!0),w("settings","\u8BBE\u7F6E",C+20,V-56,z-40,48),w("start",n.canResume?"\u91CD\u65B0\u5F00\u59CB":o?"\u51FA\u53D1":"\u5F00\u59CB\u4EFB\u52A1",C+20,V,z-40,48,!n.canResume);else{let G=t.isVisible("resume");w(G?"resume":"restart",G?"\u7EE7\u7EED\u6E38\u620F":"\u91CD\u65B0\u5F00\u59CB",C+20,V-112,z-40,48,!0),o&&G?(w("recover","\u8FD4\u56DE\u8DEF\u6807",C+20,V-56,(z-48)/2,48),w("settings","\u8BBE\u7F6E",C+28+(z-48)/2,V-56,(z-48)/2,48)):w("settings","\u8BBE\u7F6E",C+20,V-56,z-40,48),w("back-menu","\u8FD4\u56DE\u6E38\u620F\u9996\u9875",C+20,V,z-40,48)}t.hasHome&&T&&!t.settingsOpen&&w("home","\u5927\u5385",h,u)}}})});var hd=Qi((q1,la)=>{(function(s){typeof la=="object"&&la.exports?la.exports=s():window.GameAudio=s()})(function(){let s=(e,n,i)=>Math.max(n,Math.min(i,e)),t={shot:[.1,.24,0],missile:[.65,.45,2],hit:[.12,.25,1],explosion:[.8,.48,3],damage:[.42,.4,3],impact:[.42,.45,3],gear:[.16,.3,1],handbrake:[.19,.28,1],start:[.72,.35,2],checkpoint:[.8,.4,3],success:[1.3,.43,4],fail:[1.1,.4,4],alert:[.28,.32,2]};return function(n,i){var M;let r="game-audio-"+n,o=!1,a=!1,l=!1,c=!1;try{let w=i?(M=i.getStorageSync)==null?void 0:M.call(i,r):JSON.parse(localStorage.getItem(r)||"null");typeof(w==null?void 0:w.muted)=="boolean"&&(o=w.muted)}catch(w){}let h=[],d=new Map,u=new Map,f={active:!1,rpm:850,throttle:0},m=0;function x(w,R){var O;let T;if(i){if(!i.createInnerAudioContext)return null;T=i.createInnerAudioContext(),T.src="audio/"+w+".wav",T.obeyMuteSwitch=!0}else{let H=new Audio("wechat/audio/"+w+".wav");H.preload="auto",T={play(){H.play().catch(v=>{["NotAllowedError","AbortError"].includes(v.name)||console.warn("\u97F3\u9891\u64AD\u653E\u5931\u8D25",w,v.message)})},pause:()=>H.pause(),stop(){H.pause(),H.currentTime=0}},Object.defineProperty(T,"src",{get:()=>H.src,set:v=>{H.src="wechat/"+v}});for(let v of["volume","loop","playbackRate"])Object.defineProperty(T,v,{get:()=>H[v],set:b=>{H[v]=b}})}return T.loop=R,(O=T.onError)==null||O.call(T,H=>console.warn("\u97F3\u9891\u52A0\u8F7D\u5931\u8D25",w,H.errMsg||H.message||H)),T}function p(w,R,T,O=1){let H=d.get(w);if(!H&&R){let v=x(w,!0);if(!v)return;H={player:v,active:!1},d.set(w,H)}H&&(H.player.volume=T,H.player.playbackRate=O,R&&!H.active?(H.player.play(),H.active=!0):!R&&H.active&&(H.player.pause?H.player.pause():H.player.stop(),H.active=!1))}function g(){let w=c&&a&&!o&&!l;p("bgm",w,n==="raiden"?.32:.36),p("engine",w&&f.active,.055+f.throttle*.09,s(f.rpm/2300,.6,2)),p("brake",w&&m>.05,m*.19)}function _(){for(let w of h)w.player.stop(),w.until=0;u.clear()}let y={get muted(){return o},start(){a=!0,l=!1,c=!0,_();for(let w of d.values())w.player.stop(),w.active=!1;g(),y.effect("start")},pause(){c=!1,_(),g()},continue(){a=!0,c=!0,g()},finish(w){c=!1,_(),g(),y.effect(w?"success":"fail")},suspend(){l=!0,_(),g()},resume(){l=!1,g()},toggle(){var w;o=!o,a=!0;try{i?(w=i.setStorageSync)==null||w.call(i,r,{muted:o}):localStorage.setItem(r,JSON.stringify({muted:o}))}catch(R){}return o&&_(),g(),o},effect(w,R=1){var z;if(o||l||!a||!t[w])return;let T=Date.now()/1e3,[O,H,v]=t[w];if(T-((z=u.get(w))!=null?z:-1/0)<(w==="shot"?.075:.09))return;let b=h.find(P=>P.until<=T);if(!b&&h.length<4){let P=x(w,!1);if(!P)return;b={player:P,until:0,priority:0},h.push(b)}b||(b=h.filter(P=>P.priority<=v).sort((P,C)=>P.priority-C.priority||P.until-C.until)[0]),b&&(b.player.stop(),b.player.src="audio/"+w+".wav",b.player.volume=s(H*R,0,1),b.player.play(),b.until=T+O,b.priority=v,u.set(w,T))},engine(w,R,T){f={rpm:w,throttle:R,active:T},g()},brake(w){m=s(w,0,1),g()}};return y}})});var ud=Qi((X1,ha)=>{(function(s){typeof ha=="object"&&ha.exports?ha.exports=s(ld(),hd()):window.GamePlatform=s(window.GameTouchUI,window.GameAudio)})(function(s,t){"use strict";let e=(i,r,o)=>Math.max(r,Math.min(o,i));function n(i,r={}){var H;let o=r.wx,a=!!o,l=a?r.global:window,c=new Map,h=new Map,d=new Map,u=new Map,f=new Map,m=[],x=!1;function p(v){return u.has(v)||u.set(v,{text:"",visible:!0,style:{},attrs:{},classes:new Set}),u.get(v)}let g=v=>document.getElementById(v),_=(v,b,z={})=>{for(let P of c.get(v+":"+b)||[])P(z)};function y(v,b,z){let P=v+":"+b;c.has(P)||c.set(P,[]),c.get(P).push(z)}let M={mini:a,kind:i,host:l,width:0,height:0,pixelRatio:1,insets:{left:0,right:0,top:0,bottom:0},menuBottom:0,settingsOpen:!1,clearRegions(){m=[]},cancelTouches:R,get hidden(){return x},canvas(v){return a?(f.has(v)||f.set(v,o.createCanvas()),f.get(v)):g(v)},text(v,b){if(b===void 0)return a?p(v).text:g(v).textContent;a?p(v).text=String(b):g(v).textContent=b},visible(v,b){a?p(v).visible=b:g(v).classList.toggle("hidden",!b)},isVisible(v){return a?p(v).visible:!g(v).classList.contains("hidden")},style(v,b,z){a?p(v).style[b]=z:g(v).style[b]=z},attribute(v,b,z){a?p(v).attrs[b]=String(z):g(v).setAttribute(b,String(z))},toggle(v,b,z){if(a){let P=p(v).classes;z?P.add(b):P.delete(b)}else g(v).classList.toggle(b,z)},pedal(v,b){M.toggle(v,"active",b>.05),a||(g(v).querySelector("i").style.height=b*100+"%")},progress(v){a||document.querySelectorAll(".stage-track i").forEach((b,z)=>b.classList.toggle("active",z<=v))},selectGear(v){a||document.querySelectorAll("[data-gear]").forEach(b=>b.classList.toggle("selected",+b.dataset.gear===v))},on(v,b){a?y("app",v,b):(v==="visibilitychange"?document:window).addEventListener(v,b)},control(v,b,z){a?y(v,b,z):g(v).addEventListener(b,z)},bounds(v){if(!a)return g(v).getBoundingClientRect();let b=m.find(z=>z.id===v);return b?{...b,bottom:b.y+b.height,left:b.x,top:b.y}:null},capture(v,b){a?h.set(b,v):g(v).setPointerCapture(b)},hasCapture(v,b){return a?h.get(b)===v:g(v).hasPointerCapture(b)},click(v){a?_(v,"click"):g(v).click()},expose(v,b){Object.defineProperty(l,v,{value:b,writable:!1,configurable:!0})},raf(v){return a?(r.raf||requestAnimationFrame)(v):window.requestAnimationFrame(v)},async fullscreen(){var v;if(a){(v=o.showToast)==null||v.call(o,{title:"\u5C0F\u6E38\u620F\u5DF2\u5168\u5C4F\u663E\u793A",icon:"none"});return}document.fullscreenElement?await document.exitFullscreen():await g(i==="raiden"?"game":"app").requestFullscreen()},error(v){var b;a?(b=o.showModal)==null||b.call(o,{title:"\u65E0\u6CD5\u542F\u52A8\u6E38\u620F",content:v,showCancel:!1}):(M.text("error",v),M.visible("error",!0))},present(v,b,z){if(!a)return;let P=b||M.canvas("overlay"),C=Math.min(M.pixelRatio,2);(P.width!==Math.round(M.width*C)||P.height!==Math.round(M.height*C))&&(P.width=Math.round(M.width*C),P.height=Math.round(M.height*C));let B=P.getContext("2d");B.setTransform(C,0,0,C,0,0),b||B.clearRect(0,0,M.width,M.height),m=[],O(B,z),M.world.present(P)}};function w(){var P;let v=a?o.getWindowInfo?o.getWindowInfo():o.getSystemInfoSync():{windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:devicePixelRatio||1};M.width=v.windowWidth,M.height=v.windowHeight,M.pixelRatio=v.pixelRatio||1;let b=v.safeArea;M.insets=b?{left:e(b.left,0,M.width*.15),right:e(M.width-b.right,0,M.width*.15),top:e(b.top,0,M.height*.15),bottom:e(M.height-b.bottom,0,M.height*.15)}:{left:0,right:0,top:0,bottom:0};let z=a?(P=o.getMenuButtonBoundingClientRect)==null?void 0:P.call(o):null;M.menuBottom=z?e(z.bottom,0,M.height*.2):0}function R(){for(let[v,b]of d){let z={pointerId:v,pointerType:"touch",preventDefault(){}};_(h.get(v)||b.id,"pointercancel",z),_("app","pointercancel",z)}d.clear(),h.clear()}if(w(),a){let z=function(P,C){var B,F;for(let X of C.changedTouches||[]){let V=X.identifier,G=(B=X.clientX)!=null?B:X.x,ct=(F=X.clientY)!=null?F:X.y,ot=d.get(V);if(P==="pointerdown"&&(ot={id:b(G,ct),x:G,y:ct,moved:!1},d.set(V,ot)),!ot)continue;Math.hypot(G-ot.x,ct-ot.y)>12&&(ot.moved=!0);let lt=h.get(V)||ot.id,vt={clientX:G,clientY:ct,pointerId:V,pointerType:"touch",preventDefault(){}};_(lt,P,vt),_("app",P,vt),(P==="pointerup"||P==="pointercancel")&&(P==="pointerup"&&!ot.moved&&ot.id===b(G,ct)&&_(ot.id,"click",vt),h.delete(V),d.delete(V))}};y("settings","click",()=>{M.settingsOpen=!0,R()}),y("settings-back","click",()=>{M.settingsOpen=!1,R()});let v=P=>{R(),w(),P!=null&&P.size&&(M.width=P.size.windowWidth,M.height=P.size.windowHeight),_("app","resize")};(H=o.onWindowResize)==null||H.call(o,v);let b=(P,C)=>{for(let B=m.length-1;B>=0;B--){let F=m[B];if(P>=F.x&&P<=F.x+F.width&&C>=F.y&&C<=F.y+F.height)return F.id}return M.isVisible(i==="raiden"?"menu":"intro")||M.isVisible(i==="raiden"?"status":"pause-menu")?"modal":i==="raiden"?"world":"scene"};o.onTouchStart(P=>z("pointerdown",P)),o.onTouchMove(P=>z("pointermove",P)),o.onTouchEnd(P=>z("pointerup",P)),o.onTouchCancel(P=>z("pointercancel",P)),o.onHide(()=>{x=!0,R(),M.sound.suspend(),_("app","blur")}),o.onShow(()=>{x=!1,w(),M.sound.resume(),_("app","resize")}),M.visible("status",!1),M.visible("pause-menu",!1),M.visible("resume",!0)}else window.addEventListener("resize",w),document.addEventListener("visibilitychange",()=>{x=document.hidden});M.sound=t(i,o);function T(v,b,z,P,C){m.push({id:v,x:b,y:z,width:P,height:C})}function O(v,b){s(M,v,b,T,p)}return a&&M.expose("touchControls",{bounds:v=>M.bounds(v),get regions(){return m.map(v=>({...v}))}}),M}return{create:n}})});var dd=Qi((Y1,ua)=>{(function(s){typeof ua=="object"&&ua.exports?ua.exports=s:s(window.GamePlatform.create("raiden",window.wx?{wx:window.wx,global:window,raf:requestAnimationFrame}:{}),window.GameRenderer)})(function(s,t){"use strict";let e=s.canvas("world"),n=s.canvas("hud"),i=n.getContext("2d"),r=new t.ThreeWorld(e,{renderer:s.renderer,fov:58.66,near:.5,far:6500,fog:[120,2500]});s.world=r;let o=(S,N,k)=>Math.max(N,Math.min(k,S)),a=(S,N)=>S+Math.random()*(N-S),l=(S,N,k)=>S+(N-S)*k,c=(S,N)=>(S%N+N)%N,h=85,d={mint:"#9bf5d8",dim:"#69aaad",red:"#ff625e",yellow:"#f3ca78"},u,f,m,x,p,g=0,_="ready",y=0,M,w=[],R=[],T=[],O=[],H=[],v=0,b=1,z=0,P=0,C=0,B=0,F=0,X=0,V=0,G=!1,ct=!1,ot=s.sound.muted,lt="",vt=0,tt=s.mini,mt=null,At=null,Tt={x:0,y:0};function Dt(){mt=At=null,Tt.x=Tt.y=0,G=ct=!1,Mt.clear()}let Mt=new Set,Vt={x:0,y:0},Lt={x:0,y:18,roll:0},U={frames:0,shots:0,hits:0,missilesFired:0},ht=[];function rt(S,N,k,$){for(let st of[S,N,k])ht.push(...st,...$)}function yt(S,N,k,$,st){rt(S,N,k,st),rt(S,k,$,st)}function pt(){u=s.width,f=s.height,m=Math.min(s.pixelRatio||1,2),x=u/f,r.resize(u,f,m),n.width=Math.round(u*m),n.height=Math.round(f*m),i.setTransform(m,0,0,m,0,0),p=f*.89}s.on("resize",pt),pt();let It=Array.from({length:28},(S,N)=>({x:(N%2?1:-1)*(180+N*127%750),z:-140-N*185,r:70+N*31%135,h:25+N*23%110}));function Nt(){let S=[[-1e4,-4e3,-5900,.69,.75,.72],[1e4,-4e3,-5900,.69,.75,.72],[1e4,7e3,-5900,.09,.23,.36],[-1e4,-4e3,-5900,.69,.75,.72],[1e4,7e3,-5900,.09,.23,.36],[-1e4,7e3,-5900,.09,.23,.36]];for(let N of S)ht.push(...N);for(let N=0;N<32;N++){let k=N/32*Math.PI*2,$=(N+1)/32*Math.PI*2;rt([2300,1700,-5800],[2300+Math.cos(k)*165,1700+Math.sin(k)*165,-5800],[2300+Math.cos($)*165,1700+Math.sin($)*165,-5800],[1,.88,.61])}yt([-6e3,-55,100],[6e3,-55,100],[6e3,-55,-6e3],[-6e3,-55,-6e3],[.055,.22,.29]);for(let N=0;N<2500;N+=90){let k=-c(N-y*h,2500);for(let $=-1800;$<1800;$+=160){let st=$+Math.sin(N*.03)*35;yt([st,-54.8,k],[st+zt(N,$),-54.8,k],[st+zt(N,$),-54.8,k-1.1],[st,-54.8,k-1.1],[.12,.34,.4])}}for(let N of It){let k=-c(-N.z-y*h,5e3)-100,$=9;for(let st=0;st<$;st++){let xt=st/$*Math.PI*2,qt=(st+1)/$*Math.PI*2,oe=[N.x+Math.cos(xt)*N.r,-53,k+Math.sin(xt)*N.r],ae=[N.x+Math.cos(qt)*N.r,-53,k+Math.sin(qt)*N.r];rt(oe,ae,[N.x-15,N.h-55,k-12],st<4?[.23,.34,.29]:[.12,.24,.24]),rt(oe,ae,[N.x,-54,k],[.36,.41,.34])}}for(let N=0;N<18;N++){let k=(N-9)*290,$=-2500-N%3*650,st=180+N%4*55;rt([k-230,st,$],[k+280,st,$],[k+30,st+110,$],[.63,.74,.77])}}function zt(S,N){return 20+(Math.sin(S+N)*.5+.5)*65}function Kt(S){let N=S.heavy?5.5:3,k=(oe,ae,Se)=>{let ce=S.bank||0;return[S.x+(oe*Math.cos(ce)-ae*Math.sin(ce))*N,S.y+(oe*Math.sin(ce)+ae*Math.cos(ce))*N,S.z+Se*N]},$=[.18,.25,.29],st=[.4,.47,.48],xt=[.29,.36,.39];rt(k(0,1.1,8),k(-1.5,0,-6),k(1.5,0,-6),st),rt(k(0,-1,8),k(1.5,0,-6),k(-1.5,0,-6),$),rt(k(-1,0,3),k(-11,-.3,-4),k(-1,0,-2),xt),rt(k(1,0,3),k(1,0,-2),k(11,-.3,-4),st),rt(k(0,0,-3),k(0,4,-6),k(0,0,-7),st),rt(k(-.6,1,2),k(.6,1,2),k(0,2,0),[.22,.62,.68]);let qt=.8+Math.sin(y*40)*.2;yt(k(-1.5,-.6,-6.1),k(-.2,-.6,-6.1),k(-.2,.6,-6.1),k(-1.5,.6,-6.1),[1,.42*qt,.09]),yt(k(.2,-.6,-6.1),k(1.5,-.6,-6.1),k(1.5,.6,-6.1),k(.2,.6,-6.1),[1,.42*qt,.09]),rt(k(-1,0,-6),k(1,0,-6),k(0,0,-11-zt(S.z,1)*.06),[1,.65,.21])}function D(S,N,k=.35){let $=S.vz>0?-5:9;yt([S.x-k,S.y,S.z],[S.x+k,S.y,S.z],[S.x+k*.3,S.y,S.z+$],[S.x-k*.3,S.y,S.z+$],N),yt([S.x,S.y-k,S.z],[S.x,S.y+k,S.z],[S.x,S.y+k*.3,S.z+$],[S.x,S.y-k*.3,S.z+$],N)}function A(){ht=[],Nt(),w.forEach(Kt),R.forEach(S=>D(S,[.28,1,.85])),T.forEach(S=>D(S,[1,.25,.12],.5)),H.forEach(S=>D(S,[1,.84,.4],.8));for(let S of O){let N=S.life*S.size;rt([S.x-N,S.y-N,S.z],[S.x+N,S.y-N,S.z],[S.x,S.y+N,S.z],[1,o(S.life*.65,.15,.8),.08])}r.setDynamic(ht),r.render(Lt,null,Lt.roll)}function Q(S,N,k){let $=S-Lt.x,st=N-Lt.y,xt=Math.cos(Lt.roll),qt=Math.sin(Lt.roll);return{x:u/2+(xt*$+qt*st)*p/-k,y:f/2-(-qt*$+xt*st)*p/-k}}function K(S,N,k,$=11,st=d.mint,xt="left"){i.fillStyle=st,i.font=`${$}px "SFMono-Regular",Consolas,monospace`,i.textAlign=xt,i.fillText(S,N,k)}function ut(S,N=d.mint,k=1){i.strokeStyle=N,i.lineWidth=k,i.beginPath(),S.forEach(($,st)=>st?i.lineTo(...$):i.moveTo(...$)),i.stroke()}function gt(S,N,k,$){i.fillStyle="#071b25d9",i.fillRect(S,N,k,$),i.strokeStyle="#47778066",i.lineWidth=1,i.strokeRect(S+.5,N+.5,k,$),ut([[S,N+12],[S,N],[S+12,N]],"#82cab5",2)}function Xt(){if(i.clearRect(0,0,u,f),s.mini){Gt();return}let S=u<700,N=u/2,k=f/2,$=i.createLinearGradient(0,0,0,f);$.addColorStop(0,"#122630"),$.addColorStop(.5,"#091a23"),$.addColorStop(1,"#20323b");for(let dt of[-1,1]){let ft=dt<0?0:u,Ut=N+dt*u*.25;i.beginPath(),i.moveTo(ft,0),i.lineTo(Ut,0),i.bezierCurveTo(N+dt*u*.38,f*.13,N+dt*u*.43,f*.39,ft,f*.82),i.closePath(),i.fillStyle=$,i.fill(),i.beginPath(),i.moveTo(Ut,0),i.bezierCurveTo(N+dt*u*.38,f*.13,N+dt*u*.43,f*.39,ft,f*.82),i.strokeStyle="#79929766",i.lineWidth=2,i.stroke();for(let Et=1;Et<5;Et++)i.fillStyle="#a3b8b455",i.beginPath(),i.arc(ft-dt*u*.018*Et,f*(.69-Et*.11),2,0,7),i.fill()}let st=i.createRadialGradient(u*.82,f*.16,1,u*.82,f*.16,u*.35);st.addColorStop(0,"#ffe8b028"),st.addColorStop(1,"#ffe8b000"),i.fillStyle=st,i.fillRect(0,0,u,f*.75);let xt=S?24:65,qt=S?85:106;K("SHIELD",xt,qt,9,d.dim),K(String(Math.ceil(M.shield)).padStart(3,"0")+"%",xt+125,qt,14,d.mint,"right");for(let dt=0;dt<10;dt++)i.fillStyle=dt<M.shield/10?M.shield<30?d.red:d.mint:"#79999a33",i.fillRect(xt+dt*13,qt+10,10,5);K("SCORE "+String(v).padStart(7,"0"),xt,qt+41,11,"#d5eceb"),K("WAVE / "+String(b).padStart(2,"0"),u-xt,qt,14,d.mint,"right"),K("HOSTILES "+String(w.length).padStart(2,"0"),u-xt,qt+23,9,d.dim,"right");let oe=S?70:74;for(let dt=-3;dt<=3;dt++){let ft=N+dt*48;ut([[ft,oe+5],[ft,oe+10]],"#7fdfc28a"),K(String((90+dt*15+Math.round(M.x*.2)+360)%360).padStart(3,"0"),ft,oe-4,9,d.dim,"center")}if(ut([[N-5,oe+13],[N,oe+19],[N+5,oe+13]],d.mint),!S){for(let dt=-2;dt<=2;dt++){let ft=k+dt*42+Lt.y*.15,Ut=dt===0?45:25;ut([[N-75,ft],[N-Ut,ft]],"#8be6c66b"),ut([[N+Ut,ft],[N+75,ft]],"#8be6c66b"),K(String(-dt*10),N+85,ft+3,9,"#8be6c68c")}for(let dt of[-1,1]){let ft=N+dt*u*.25;ut([[ft,k-65],[ft,k+80]],"#84d6c27a");for(let Ut=0;Ut<6;Ut++){let Et=k-62+Ut*26;ut([[ft,Et],[ft+dt*7,Et]],"#84d6c27a"),K(String(dt<0?820-Ut*30:3500-Ut*100),ft+dt*16,Et+3,9,d.dim,dt<0?"right":"left")}K(dt<0?"SPD / KTS":"ALT / M",ft,k-90,9,d.dim,"center"),K(dt<0?"720":String(Math.round(3200+M.y*10)),ft,k+109,15,d.mint,"center")}}let ae=null,Se=1/0,ce={x:N+Vt.x*p,y:k-Vt.y*p};for(let dt of w){if(dt.z>-8)continue;let ft=Q(dt.x,dt.y,dt.z);if(ft.x<20||ft.x>u-20||ft.y<80||ft.y>f*.78)continue;let Ut=Math.hypot(ft.x-ce.x,ft.y-ce.y);Ut<Se&&(Se=Ut,ae=dt);let Et=o(950/-dt.z,9,23)*(dt.heavy?1.6:1),$t=Ut<65?d.red:"#f7b39799";ut([[ft.x-Et+5,ft.y-Et],[ft.x-Et,ft.y-Et],[ft.x-Et,ft.y-Et+5]],$t),ut([[ft.x+Et-5,ft.y-Et],[ft.x+Et,ft.y-Et],[ft.x+Et,ft.y-Et+5]],$t),ut([[ft.x-Et,ft.y+Et-5],[ft.x-Et,ft.y+Et],[ft.x-Et+5,ft.y+Et]],$t),ut([[ft.x+Et,ft.y+Et-5],[ft.x+Et,ft.y+Et],[ft.x+Et-5,ft.y+Et]],$t),K(Math.round(-dt.z)+" m",ft.x,ft.y+Et+15,9,$t,"center")}if(ae&&Se<65){let dt=Q(ae.x,ae.y,ae.z),ft=28;ut([[dt.x,dt.y-ft],[dt.x+ft,dt.y],[dt.x,dt.y+ft],[dt.x-ft,dt.y],[dt.x,dt.y-ft]],d.red,1.3),K("LOCK / E",dt.x,dt.y-ft-12,9,d.red,"center")}i.strokeStyle=d.mint,i.lineWidth=1.2,i.beginPath(),i.arc(ce.x,ce.y,12,0,7),i.stroke(),ut([[ce.x-22,ce.y],[ce.x-7,ce.y]],d.mint),ut([[ce.x+7,ce.y],[ce.x+22,ce.y]],d.mint),ut([[ce.x,ce.y-22],[ce.x,ce.y-7]],d.mint),i.fillStyle="#e3fff1",i.fillRect(ce.x-1,ce.y-1,2,2);let Te=f*.79;i.beginPath(),i.moveTo(0,f*.86),i.lineTo(u*.18,Te+18),i.lineTo(u*.39,Te),i.lineTo(u*.43,Te-18),i.lineTo(u*.57,Te-18),i.lineTo(u*.61,Te),i.lineTo(u*.82,Te+18),i.lineTo(u,f*.86),i.lineTo(u,f),i.lineTo(0,f),i.closePath();let Un=i.createLinearGradient(0,Te,0,f);Un.addColorStop(0,"#34434b"),Un.addColorStop(.045,"#14232c"),Un.addColorStop(.45,"#0b1922"),Un.addColorStop(1,"#061119"),i.fillStyle=Un,i.fill(),i.strokeStyle="#57707b",i.lineWidth=2,i.stroke(),ut([[u*.24,Te+15],[u*.39,Te+6],[u*.43,Te-11],[u*.57,Te-11],[u*.61,Te+6],[u*.76,Te+15]],"#d3c29866",2);let ri=o(f*.091,37,82),L=u*(S?.22:.25),j=Te+(f-Te)*.52;wt(L,j,ri);let nt=S?115:Math.min(200,u*.18),et=u*(S?.62:.65),Z=Te+Math.min(26,Math.max(8,(f-Te-76)/2));if(gt(et,Z,nt,Math.max(65,f*.12)),K("PULSE CANNON",et+12,Z+16,8,d.dim),K("\u221E",et+nt-12,Z+20,22,d.mint,"right"),ut([[et+10,Z+29],[et+nt-10,Z+29]],"#577b7e66"),K("MISSILES",et+12,Z+46,8,d.dim),K(String(M.missiles).padStart(2,"0"),et+nt-12,Z+52,20,M.missiles?d.mint:d.red,"right"),K("E / SEEK & DESTROY",et+12,Z+65,7,d.dim),!S){let dt=u*.15,ft=N-dt/2;gt(ft,Z-4,dt,f*.13),K("FALCON / FLIGHT VECTOR",N,Z+12,8,d.dim,"center");for(let Ut=0;Ut<5;Ut++){let Et=Z+28+Ut*10;ut([[ft+12,Et],[ft+dt-12,Et]],"#8fc2c529")}ut([[N-40,Z+50],[N-14,Z+50],[N-7,Z+58],[N,Z+40],[N+7,Z+58],[N+14,Z+50],[N+40,Z+50]],d.mint),K("ENG 01   98%  /  ENG 02   98%",N,Z+79,7,d.dim,"center");for(let Ut of[u*.075,u*.9])for(let Et=0;Et<3;Et++)gt(Ut,Z+5+Et*18,34,10),i.fillStyle=Et===1?"#d7ae67":"#74d9bf",i.fillRect(Ut+3,Z+8+Et*18,20+Et*3,4)}T.some(dt=>dt.z>-160&&Math.hypot(dt.x-M.x,dt.y-M.y)<20)&&_==="playing"&&Math.sin(y*12)>.1&&(K("\u25B3  MISSILE / INCOMING",N,k-110,12,d.red,"center"),ut([[N-110,k-129],[N+110,k-129]],d.red)),vt>0&&(K(lt,N,f*.2,S?12:16,d.yellow,"center"),K("TACTICAL COMMAND / FALCON 01",N,f*.2+20,8,d.dim,"center")),X>0&&(i.fillStyle=`rgba(255,55,32,${X*.24})`,i.fillRect(0,0,u,f));let Ft=i.createRadialGradient(N,k,f*.25,N,k,u*.7);Ft.addColorStop(0,"#0000"),Ft.addColorStop(1,"#00121a77"),i.fillStyle=Ft,i.fillRect(0,0,u,f),K("RDR / ACTIVE",L-ri,Math.min(f-7,j+ri+14),7,d.dim)}function Gt(){let S={x:u/2+Vt.x*p,y:f/2-Vt.y*p};for(let N of w){if(N.z>-8)continue;let k=Q(N.x,N.y,N.z);if(k.x<24||k.x>u-24||k.y<90||k.y>f-125)continue;let $=Math.hypot(k.x-S.x,k.y-S.y)<50,st=o(950/-N.z,12,25),xt=$?d.red:d.yellow;ut([[k.x-st,k.y-st+8],[k.x-st,k.y-st],[k.x-st+8,k.y-st]],xt,2),ut([[k.x+st-8,k.y+st],[k.x+st,k.y+st],[k.x+st,k.y+st-8]],xt,2),K($?"\u5DF2\u9501\u5B9A":Math.round(-N.z)+"\u7C73",k.x,k.y-st-10,12,xt,"center")}i.strokeStyle=d.mint,i.lineWidth=2,i.beginPath(),i.arc(S.x,S.y,13,0,Math.PI*2),i.stroke(),ut([[S.x-23,S.y],[S.x-8,S.y]],d.mint,2),ut([[S.x+8,S.y],[S.x+23,S.y]],d.mint,2),vt>0&&K(lt.replace(/^[A-Z0-9 /]+\/ /,""),u/2,f*.32,13,d.yellow,"center"),X>0&&(i.fillStyle=`rgba(255,55,32,${X*.24})`,i.fillRect(0,0,u,f))}function wt(S,N,k){i.save(),i.translate(S,N),i.fillStyle="#061d24",i.beginPath(),i.arc(0,0,k+7,0,7),i.fill(),i.strokeStyle="#70d4bc80",i.lineWidth=1;for(let st of[.33,.66,1])i.beginPath(),i.arc(0,0,k*st,0,7),i.stroke();ut([[-k,0],[k,0]],"#81d6c32e"),ut([[0,-k],[0,k]],"#81d6c32e");let $=y*1.3;i.beginPath(),i.moveTo(0,0),i.arc(0,0,k,$-.65,$),i.closePath(),i.fillStyle="#81efd426",i.fill(),ut([[0,0],[Math.cos($)*k,Math.sin($)*k]],"#a1ffe199");for(let st of w){let xt=o((st.x-M.x)/170,-1,1)*k*.8,qt=o(st.z/850,-1,1)*k*.85;i.fillStyle=st.heavy?d.yellow:d.red,i.shadowColor=i.fillStyle,i.shadowBlur=7,i.beginPath(),i.arc(xt,qt,st.heavy?3.5:2.5,0,7),i.fill(),i.shadowBlur=0}ut([[-5,8],[0,-3],[5,8],[0,5],[-5,8]],d.mint,1.4),K("N",0,-k-8,8,d.dim,"center"),i.restore()}function St(S,N=3){lt=S,vt=N}function Yt(){Dt(),M={x:0,y:18,shield:100,missiles:6},v=0,b=1,z=0,w=[],R=[],T=[],O=[],H=[],P=0,C=0,B=0,F=0,X=0,V=0,Vt.x=Vt.y=0,Lt.x=0,Lt.y=18,Lt.roll=0,U.shots=U.hits=U.missilesFired=0}function _t(S=!1,N=!1){let k=w.length;w.push({x:a(-105,105),y:a(-5,75),z:S?-220-k*90:a(-650,-400),phase:a(0,7),speed:S?0:a(23,36)+b*3,hp:N?12:3,heavy:N,bank:0,fire:a(2.5,5)})}function ge(){s.settingsOpen=!1,Yt(),_="playing",s.visible("menu",!1),s.visible("status",!1),s.text("flight-status","MISSION ACTIVE"),s.text("pause","\u2161"),s.attribute("pause","aria-label","\u6682\u505C");for(let S=0;S<4;S++)_t();St("WAVE 01 / \u6D77\u5C9B\u62E6\u622A"),s.sound.start()}function Zt(){_!=="playing"&&_!=="paused"||(s.cancelTouches(),Dt(),_==="playing"?(_="paused",G=!1,ct=!1,Mt.clear(),s.text("status-label","FLIGHT SYSTEM / STANDBY"),s.text("status-title","\u4EFB\u52A1\u6682\u505C"),s.text("status-detail","\u7A7A\u57DF\u5DF2\u51BB\u7ED3\uFF0C\u7B49\u5F85\u4F60\u7684\u6307\u4EE4\u3002"),s.visible("resume",!0),s.visible("status",!0),s.text("pause","\u25B6"),s.attribute("pause","aria-label","\u7EE7\u7EED"),s.text("flight-status","MISSION PAUSED")):(_="playing",s.settingsOpen=!1,s.visible("menu",!1),s.visible("status",!1),s.text("pause","\u2161"),s.attribute("pause","aria-label","\u6682\u505C"),s.text("flight-status","MISSION ACTIVE")),_==="playing"?s.sound.continue():s.sound.pause())}function Wt(){_==="playing"&&Zt(),s.cancelTouches(),Dt(),s.settingsOpen=!1,s.sound.pause(),s.visible("status",!1),s.visible("menu",!0)}function Ht(){if(s.settingsOpen)s.settingsOpen=!1;else if(_==="playing")Zt();else if(!s.isVisible("menu"))Wt();else return!0;return!1}function kt(){s.cancelTouches(),Dt(),_="over",G=!1,ct=!1,Mt.clear(),s.text("status-label","MISSION REPORT / SIGNAL LOST"),s.text("status-title","\u4EFB\u52A1\u7ED3\u675F"),s.text("status-detail",`\u6700\u7EC8\u5F97\u5206  ${String(v).padStart(7,"0")}
\u51FB\u843D ${z} \u67B6\u654C\u673A \xB7 \u62B5\u8FBE\u7B2C ${b} \u6CE2`),s.visible("resume",!1),s.text("restart","\u91CD\u65B0\u51FA\u51FB \u2192"),s.visible("status",!0),s.text("flight-status","SIGNAL LOST"),s.sound.finish(!1)}function te(S,N=!1){for(let k=0;k<(N?45:8);k++)O.push({x:S.x,y:S.y,z:S.z,vx:a(-20,20),vy:a(-20,20),vz:a(-15,15),life:N?a(.6,1.3):.25,size:N?a(1,4):1})}function jt(S){_==="playing"&&(M.shield=Math.max(0,M.shield-S),X=1,V=.8,s.sound.effect("damage"),M.shield<=0&&kt())}function he(S,N){w.includes(S)&&(S.hp-=N,U.hits++,te(S),S.hp<=0?(te(S,!0),w.splice(w.indexOf(S),1),v+=S.heavy?1500:250,z++,s.sound.effect("explosion")):s.sound.effect("hit"))}function W(){for(let S of[-1,1]){let N=M.x+S*2.7,k=M.y-2.8,$=-5,st=-260,xt=M.x+Vt.x*-st,qt=M.y+Vt.y*-st;R.push({x:N,y:k,z:$,vx:(xt-N)/.48,vy:(qt-k)/.48,vz:-530,life:2})}U.shots++,s.sound.effect("shot")}function Rt(){if(_!=="playing"||F>0)return;if(!M.missiles){St("\u5BFC\u5F39\u5DF2\u8017\u5C3D / \u7B49\u5F85\u4E0B\u4E00\u6CE2\u8865\u7ED9",1.5),s.sound.effect("alert");return}let S=null,N=1/0;for(let k of w){let $=Q(k.x,k.y,k.z),st=Math.hypot($.x-u/2-Vt.x*p,$.y-f/2+Vt.y*p);st<N&&k.z<-12&&(S=k,N=st)}if(!S){St("NO TARGET / \u672A\u53D1\u73B0\u53EF\u9501\u5B9A\u76EE\u6807",1.5),s.sound.effect("alert");return}M.missiles--,F=.8,U.missilesFired++,H.push({x:M.x+3,y:M.y-3,z:-7,target:S,vz:-200,life:5}),s.sound.effect("missile"),St("MISSILE AWAY / \u5BFC\u5F39\u5DF2\u53D1\u5C04",1.2)}function I(S){if(y+=S,vt-=S,X=Math.max(0,X-S*2),V=Math.max(0,V-S*3),_==="playing"){let N=s.mini?Tt.x:(Mt.has("d")||Mt.has("arrowright")?1:0)-(Mt.has("a")||Mt.has("arrowleft")?1:0),k=s.mini?Tt.y:(Mt.has("w")||Mt.has("arrowup")?1:0)-(Mt.has("s")||Mt.has("arrowdown")?1:0);if(M.x=o(M.x+N*42*S,-130,130),M.y=o(M.y+k*32*S,-20,100),Lt.roll=l(Lt.roll,-N*.065,Math.min(S*5,1)),Lt.x=l(Lt.x,M.x,Math.min(S*10,1))+Math.sin(y*53)*V*.15,Lt.y=l(Lt.y,M.y,Math.min(S*10,1))+Math.cos(y*61)*V*.15,s.mini){let $=null,st=.5;for(let qt of w){if(qt.z>=-20)continue;let oe=Q(qt.x,qt.y,qt.z),ae=Math.hypot(oe.x-u/2,oe.y-f/2)/p;ae<st&&(st=ae,$=qt)}let xt=1-Math.exp(-8*S);Vt.x=l(Vt.x,$?o(($.x-M.x)/-$.z,-.65,.65):0,xt),Vt.y=l(Vt.y,$?o(($.y-M.y)/-$.z,-.4,.45):0,xt)}B-=S,F-=S,(tt||G||ct||Mt.has(" "))&&B<=0&&(W(),B=.105),P-=S,P<=0&&w.length<4+Math.min(b,5)&&(_t(),P=Math.max(1.7,4-b*.2)),C+=S,C>28&&(b++,C=0,M.missiles=Math.min(8,M.missiles+3),M.shield=Math.min(100,M.shield+15),St(`WAVE ${String(b).padStart(2,"0")} / ${b%3===0?"\u91CD\u578B\u6218\u673A\u63A5\u8FD1":"\u654C\u65B9\u589E\u63F4\u62B5\u8FBE"} \xB7 \u62A4\u76FE\u4E0E\u5BFC\u5F39\u5DF2\u8865\u7ED9`),_t(!1,b%3===0),s.sound.effect("checkpoint"));for(let $ of[...w]){if($.z+=$.speed*S,$.x+=Math.sin(y*.7+$.phase)*S*9,$.bank=Math.sin(y*.7+$.phase)*.18,$.fire-=S,$.fire<=0&&$.z<-45){let st=110+b*4,xt=-$.z,qt=xt/st;T.push({x:$.x,y:$.y,z:$.z,vx:(M.x-$.x)/qt,vy:(M.y-$.y)/qt,vz:st,life:10}),$.fire=a(2.4,5)}$.z>5&&(w.splice(w.indexOf($),1),jt($.heavy?20:8))}for(let $ of R){let st=$.z;$.x+=$.vx*S,$.y+=$.vy*S,$.z+=$.vz*S,$.life-=S;for(let xt of w)if(xt.z<=st+7&&xt.z>=$.z-7){let qt=o((xt.z-st)/($.z-st),0,1),oe=$.x-$.vx*S*(1-qt),ae=$.y-$.vy*S*(1-qt),Se=xt.heavy?19:10;if(Math.abs(oe-xt.x)<Se&&Math.abs(ae-xt.y)<Se*.65){he(xt,1),$.life=0;break}}}R=R.filter($=>$.life>0&&$.z>-1500);for(let $ of T)$.x+=$.vx*S,$.y+=$.vy*S,$.z+=$.vz*S,$.life-=S,$.z>=-3&&(Math.hypot($.x-M.x,$.y-M.y)<7&&jt(6),$.life=0);T=T.filter($=>$.life>0);for(let $ of H){$.life-=S;let st=$.target;if(!w.includes(st)){$.life=0;continue}let xt=st.x-$.x,qt=st.y-$.y,oe=st.z-$.z,ae=Math.hypot(xt,qt,oe),Se=260*S;ae<Se+8?(he(st,8),$.life=0):($.x+=xt/ae*Se,$.y+=qt/ae*Se,$.z+=oe/ae*Se)}H=H.filter($=>$.life>0)}for(let N of O)N.x+=N.vx*S,N.y+=N.vy*S,N.z+=N.vz*S,N.life-=S;O=O.filter(N=>N.life>0)}function Y(S){let N=Math.min((S-g)/1e3||0,.04);g=S,U.frames++,_!=="paused"&&_!=="over"&&I(N),s.sound.engine(2600+Math.abs(Tt.y)*600,.45,_==="playing"),A(),Xt(),s.present(null,n,{muted:ot,missiles:M.missiles,shield:M.shield,score:v,wave:b,autoFire:tt,stick:Tt,canResume:_==="paused"}),s.raf(Y)}function J(S){_!=="playing"||s.mini||(Vt.x=o((S.clientX-u/2)/p,-.65,.65),Vt.y=o((f/2-S.clientY)/p,-.4,.45))}s.control("world","pointermove",J),s.control("world","pointerdown",S=>{_==="playing"&&(s.capture("world",S.pointerId),J(S),S.pointerType==="mouse"&&(G=!0))}),s.on("pointerup",S=>{S.pointerType==="mouse"&&(G=!1)}),s.on("pointercancel",S=>{S.pointerType==="mouse"&&(G=!1)}),s.control("world","contextmenu",S=>S.preventDefault()),s.style("world","touchAction","none"),s.mini&&s.control("back-menu","click",Wt),s.control("fire-touch","pointerdown",S=>{_!=="playing"||At!==null||(S.preventDefault(),At=S.pointerId,s.capture("fire-touch",S.pointerId),ct=!0)});for(let S of["pointerup","pointercancel","lostpointercapture"])s.control("fire-touch",S,N=>{N.pointerId===At&&(At=null,ct=!1)});function at(S){let N=s.bounds("move-stick");if(!N)return;let k=(S.clientX-N.left-N.width/2)/(N.width*.4),$=(N.top+N.height/2-S.clientY)/(N.height*.4),st=Math.hypot(k,$);if(Tt.x=st<.12?0:k/Math.max(1,st),Tt.y=st<.12?0:$/Math.max(1,st),!s.mini)for(let[xt,qt]of[["a",Tt.x<-.2],["d",Tt.x>.2],["w",Tt.y>.2],["s",Tt.y<-.2]])qt?Mt.add(xt):Mt.delete(xt)}s.control("move-stick","pointerdown",S=>{_!=="playing"||mt!==null||(S.preventDefault(),mt=S.pointerId,s.capture("move-stick",S.pointerId),at(S))}),s.control("move-stick","pointermove",S=>{S.pointerId===mt&&s.hasCapture("move-stick",S.pointerId)&&at(S)});for(let S of["pointerup","pointercancel","lostpointercapture"])s.control("move-stick",S,N=>{if(N.pointerId===mt){mt=null,Tt.x=Tt.y=0;for(let k of["w","a","s","d"])Mt.delete(k)}});s.control("missile-touch","click",Rt),s.control("start","click",ge),s.control("restart","click",ge),s.control("resume","click",Zt),s.control("pause","click",Zt);function bt(){ot=s.sound.toggle(),s.text("sound",ot?"\u58F0\u97F3 OFF":"\u58F0\u97F3 ON"),s.attribute("sound","aria-pressed",!ot),s.attribute("sound","aria-label",ot?"\u5F00\u542F\u58F0\u97F3":"\u5173\u95ED\u58F0\u97F3")}async function it(){try{await s.fullscreen()}catch(S){St("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5168\u5C4F",2)}}s.control("sound","click",bt),s.control("fullscreen","click",it),s.on("keydown",S=>{let N=S.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(N)&&S.preventDefault(),!S.repeat&&((N==="p"||N==="escape")&&Zt(),N==="e"&&Rt(),N==="m"&&bt(),N==="f"&&it(),N==="r"&&_==="over"&&ge(),Mt.add(N))}),s.on("keyup",S=>Mt.delete(S.key.toLowerCase())),s.on("blur",()=>{Mt.clear(),G=!1,ct=!1,_==="playing"&&Zt()}),s.on("visibilitychange",()=>{s.hidden&&_==="playing"&&Zt()}),s.expose("raiden",{engine:"Three.js",revision:t.revision,back:Ht,get state(){return{mode:_,score:v,wave:b,kills:z,autoFire:tt,stick:{...Tt},shield:M.shield,missiles:M.missiles,player:{x:M.x,y:M.y},enemies:w.map(S=>({x:S.x,y:S.y,z:S.z,hp:S.hp})),hostile:T.length,...U}}}),s.text("sound",ot?"\u58F0\u97F3 OFF":"\u58F0\u97F3 ON"),s.attribute("sound","aria-pressed",!ot),Yt();for(let S=0;S<5;S++)_t(!0);s.raf(Y)})});var fd=Qi(($1,da)=>{(function(s){typeof da=="object"&&da.exports?da.exports=s:s(window.GamePlatform.create("terrain",window.wx?{wx:window.wx,global:window,raf:requestAnimationFrame}:{}),window.DrivePhysics,window.GameRenderer)})(function(s,t,e){"use strict";let n=s.canvas("scene"),i=s.canvas("map"),r=i.getContext("2d");i.width=360,i.height=280;let o=new e.ThreeWorld(n,{renderer:s.renderer,fov:52,near:.2,far:1e3,background:[.72,.76,.64],fog:[90,650]});s.world=o;let a=(I,Y,J)=>Math.max(Y,Math.min(J,I)),l=(I,Y,J)=>I+(Y-I)*J,c=t.create(),h=new Set,d={throttle:0,brake:0,steer:null},u="ready",f=0,m=0,x=0,p=0,g=0,_=0,y=0,M=0,w=0,R=0,T=0,O=0,H=0,v=0,b=s.sound.muted,z=0,P=s.mini,C=0,B={throttle:null,brake:null,steering:null},F=s.width,X=s.height,V=[],G={x:0,y:8,z:26},ct={x:0,y:1,z:5},ot=[["\u8D77\u6B65 \xB7 \u9525\u6876\u901A\u9053","1 \u6321\u8D77\u6B65\uFF0C\u8F7B\u8E29\u6CB9\u95E8\uFF0C\u5728\u9525\u6876\u95F4\u627E\u51C6\u8F66\u8EAB\u4F4D\u7F6E\u3002"],["\u4F4E\u6321 \xB7 \u76D8\u5C71\u722C\u5761","\u9661\u5761\u63D0\u524D\u964D\u81F3 1\u20132 \u6321\u3002\u9AD8\u6321\u7275\u5F15\u529B\u4E0D\u8DB3\uFF0C\u677E\u5239\u8F66\u4F1A\u6E9C\u5761\u3002"],["\u7A33\u8235 \xB7 \u5CE1\u8C37\u7A84\u6865","\u6536\u6CB9\u964D\u901F\uFF0C\u4FDD\u6301\u8F66\u8EAB\u5C45\u4E2D\u3002\u7A84\u6865\u5916\u6CA1\u6709\u8DEF\uFF0C\u8C28\u614E\u4FEE\u6B63\u65B9\u5411\u3002"],["\u63A7\u901F \xB7 \u788E\u77F3\u4E0B\u5761","\u788E\u77F3\u6293\u5730\u529B\u8F83\u4F4E\u3002\u7528\u4F4E\u6321\u4E0E\u5239\u8F66\u63A7\u5236\u901F\u5EA6\uFF0C\u907F\u514D\u6025\u6253\u65B9\u5411\u3002"],["\u7275\u5F15 \xB7 \u6797\u95F4\u6CE5\u5730","\u6CE5\u5730\u963B\u529B\u5927\uFF0C\u4F7F\u7528 1\u20132 \u6321\u4FDD\u6301\u52A8\u529B\uFF0C\u7ED5\u5F00\u5CA9\u77F3\u4E0E\u6728\u6869\u3002"],["\u6536\u5C3E \xB7 \u5012\u8F66\u5165\u5E93","\u9A76\u5230\u8425\u5730\u5C3D\u5934\uFF0C\u505C\u8F66\u6302 R \u6321\uFF0C\u5012\u5165\u91D1\u8272\u8F66\u4F4D\u5E76\u62C9\u8D77\u624B\u5239\u3002"]],lt=[[0,0,12],[0,0,-65],[25,3,-117],[80,16,-155],[112,30,-133],[92,37,-85],[142,40,-45],[205,40,-45],[270,40,-45],[313,24,-105],[295,7,-180],[233,0,-222],[165,0,-233],[90,0,-230],[28,0,-205],[-28,0,-140],[-48,0,-77],[-23,0,-29],[0,0,-5],[0,0,22]],vt=[];function tt(I){return I<2?0:I<6?1:I<8?2:I<11?3:I<14?4:5}function mt(I,Y,J,at,bt){return .5*(2*Y+(-I+J)*bt+(2*I-5*Y+4*J-at)*bt*bt+(-I+3*Y-3*J+at)*bt*bt*bt)}let At=0;for(let I=0;I<lt.length-1;I++)for(let Y=0;Y<20;Y++){let J=lt[Math.max(0,I-1)],at=lt[I],bt=lt[I+1],it=lt[Math.min(lt.length-1,I+2)],S=Y/20,N={x:mt(J[0],at[0],bt[0],it[0],S),y:Math.max(0,mt(J[1],at[1],bt[1],it[1],S)),z:mt(J[2],at[2],bt[2],it[2],S),zone:tt(I),s:At},k=vt[vt.length-1];k&&(At+=Math.hypot(N.x-k.x,N.y-k.y,N.z-k.z)),N.s=At,vt.push(N)}vt.forEach((I,Y)=>{let J=vt[Math.max(0,Y-1)],at=vt[Math.min(vt.length-1,Y+1)];I.yaw=Math.atan2(at.x-J.x,-(at.z-J.z)),I.slope=(at.y-J.y)/Math.max(.01,Math.hypot(at.x-J.x,at.z-J.z)),I.width=I.zone===2?5.8:I.zone===4?11:10});let Tt=[0,1,2,3,4].map(I=>{let Y=vt.length-1;for(;Y>=0&&vt[Y].zone!==I;)Y--;return Y-3}),Dt={x:0,z:4,width:5.2,length:8.5};function Mt(I,Y){let J=1/0,at=0,bt=0;for(let N=0;N<vt.length-1;N++){let k=vt[N],$=vt[N+1],st=$.x-k.x,xt=$.z-k.z,qt=a(((I-k.x)*st+(Y-k.z)*xt)/(st*st+xt*xt),0,1),oe=(I-k.x-st*qt)**2+(Y-k.z-xt*qt)**2;oe<J&&(J=oe,at=N,bt=qt)}let it=vt[at],S=vt[at+1];return{...it,x:l(it.x,S.x,bt),y:l(it.y,S.y,bt),z:l(it.z,S.z,bt),s:l(it.s,S.s,bt),distance:Math.sqrt(J),index:at}}function Vt(I,Y){let J=Mt(I,Y);return I>174&&I<279&&Y>-68&&Y<-22?10:Math.max(-.15,J.y*Math.exp(-J.distance*J.distance/2600)-.35)}function Lt(I,Y,J,at,bt=!0){let it=1;if(bt){let S=Y.map((st,xt)=>st-I[xt]),N=J.map((st,xt)=>st-I[xt]),k=[S[1]*N[2]-S[2]*N[1],S[2]*N[0]-S[0]*N[2],S[0]*N[1]-S[1]*N[0]],$=Math.hypot(...k)||1;it=.58+.42*Math.abs((k[0]*.38+k[1]*.86+k[2]*.3)/$)}for(let S of[I,Y,J])V.push(...S,...at.map(N=>N*it))}function U(I,Y,J,at,bt,it=!0){Lt(I,Y,J,bt,it),Lt(I,J,at,bt,it)}function ht(I,Y,J,at,bt,it,S,N=0){let k=(Te,Un,ri)=>[I+Te*Math.cos(N)-ri*Math.sin(N),Y+Un,J+Te*Math.sin(N)+ri*Math.cos(N)],$=k(-at/2,0,-it/2),st=k(at/2,0,-it/2),xt=k(at/2,0,it/2),qt=k(-at/2,0,it/2),oe=k(-at/2,bt,-it/2),ae=k(at/2,bt,-it/2),Se=k(at/2,bt,it/2),ce=k(-at/2,bt,it/2);U($,st,ae,oe,S),U(st,xt,Se,ae,S),U(xt,qt,ce,Se,S),U(qt,$,oe,ce,S),U(oe,ae,Se,ce,S)}function rt(I,Y,J,at,bt,it,S=9){for(let N=0;N<S;N++){let k=N/S*Math.PI*2,$=(N+1)/S*Math.PI*2,st=[I+Math.cos(k)*at,Y,J+Math.sin(k)*at],xt=[I+Math.cos($)*at,Y,J+Math.sin($)*at];U(st,xt,[xt[0],Y+bt,xt[2]],[st[0],Y+bt,st[2]],it),Lt([I,Y+bt,J],[st[0],Y+bt,st[2]],[xt[0],Y+bt,xt[2]],it)}}let yt=[],pt=817;function It(){return pt=pt*16807%2147483647,(pt-1)/2147483646}function Nt(){let I=[];for(let it=-140;it<=410;it+=10){let S=[];for(let N=-310;N<=130;N+=10)S.push([it,Vt(it,N),N]);I.push(S)}for(let it=0;it<I.length-1;it++)for(let S=0;S<I[0].length-1;S++){let N=It()*.035;U(I[it][S],I[it+1][S],I[it+1][S+1],I[it][S+1],[.38+N,.45+N,.28+N])}U([174,10.1,-68],[279,10.1,-68],[279,10.1,-22],[174,10.1,-22],[.27,.55,.55],!1);for(let it=0;it<25;it++){let S=-66+it*1.7;U([177,10.15,S],[275,10.15,S],[275,10.15,S+.16],[177,10.15,S+.16],[.48,.67,.61],!1)}for(let it=0;it<vt.length-1;it++){let S=vt[it],N=vt[it+1],k=(st,xt,qt)=>[st.x+Math.cos(st.yaw)*xt*qt,st.y+.09,st.z+Math.sin(st.yaw)*xt*qt],$=S.zone===4?[.36,.29,.18]:S.zone===3?[.48,.47,.37]:[.27,.3,.27];if(U(k(S,-1,S.width/2),k(S,1,S.width/2),k(N,1,N.width/2),k(N,-1,N.width/2),$),it%4<2&&S.zone!==4&&U(k(S,-1,.075),k(S,1,.075),k(N,1,.075),k(N,-1,.075),[.81,.69,.42],!1),S.zone!==4)for(let st of[-1,1])U(k(S,st,S.width/2-.2),k(S,st,S.width/2-.07),k(N,st,N.width/2-.07),k(N,st,N.width/2-.2),[.74,.75,.61],!1);if(S.zone===2){ht(S.x,S.y-.5,S.z,S.width,.45,Math.hypot(N.x-S.x,N.z-S.z)+.5,[.43,.47,.39],S.yaw);for(let st of[-1,1]){let xt=k(S,st,S.width/2+.1);ht(xt[0],S.y+.2,xt[2],.2,1.05,Math.hypot(N.x-S.x,N.z-S.z)+.3,[.63,.65,.51],S.yaw)}if(it%12===0)for(let st of[-1,1]){let xt=k(S,st,1.8);ht(xt[0],10,xt[2],1.1,S.y-10,1.5,[.42,.44,.36])}}else if(S.zone===1&&it%5===0){let st=k(S,-1,S.width/2+.8);ht(st[0],S.y,st[2],.4,.9,1.2,[.75,.74,.61],S.yaw)}if(it%12===0&&S.zone!==2)for(let st of[-1,1]){let xt=k(S,st,S.width/2+1);ht(xt[0],S.y,xt[2],.12,1.2,.12,[.73,.76,.61]),ht(xt[0],S.y+.85,xt[2],.16,.23,.16,[.89,.67,.28])}}U([-23,.06,-14],[24,.06,-14],[24,.06,33],[-23,.06,33],[.37,.4,.34]),yt.push({x:21,z:13,y:0,w:15,d:24,type:"building"}),ht(21,0,13,15,8,24,[.45,.51,.4]),ht(21,8,13,16,.5,25,[.25,.32,.27]),ht(13.4,.05,10,.15,5,8,[.16,.23,.2]),ht(13.25,.1,10,.18,4.8,7.7,[.1,.17,.15]);for(let it=2;it<25;it+=5)ht(13.2,.5,it,.2,1.7,2,[.66,.65,.49]);for(let it=0;it<3;it++)yt.push({x:-17,z:6+it*6,y:0,w:5,d:4,type:"crate"}),ht(-17,0,6+it*6,5,2.7,4,[.56,.33,.2]),ht(-17,2.7,6+it*6,5.2,.12,4.2,[.69,.46,.24]);let Y=Dt.x,J=Dt.z,at=Dt.width,bt=Dt.length;for(let it of[Y-at/2,Y+at/2])U([it-.07,.1,J-bt/2],[it+.07,.1,J-bt/2],[it+.07,.1,J+bt/2],[it-.07,.1,J+bt/2],[.92,.76,.4],!1);U([Y-at/2,.1,J-bt/2],[Y+at/2,.1,J-bt/2],[Y+at/2,.1,J-bt/2+.15],[Y-at/2,.1,J-bt/2+.15],[.92,.76,.4],!1);for(let it=0;it<6;it++){let S=-22-it*7,N=Mt(0,S),k=N.x+(it%2?1:-1)*2.8;rt(k,0,S,.42,.12,[.23,.28,.23],4),rt(k,.12,S,.24,.55,[.92,.43,.16],5),rt(k,.45,S,.18,.13,[.94,.89,.68],5),yt.push({x:k,z:S,y:0,r:.45,type:"cone"})}for(let it=0;it<440;it++){let S=-115+It()*490,N=-285+It()*390,k=Mt(S,N);if(k.distance<k.width/2+5||Math.hypot(S,N-9)<37||S>171&&S<282&&N>-72&&N<-18)continue;let $=Vt(S,N),st=4+It()*8;if(It()<.76){ht(S,$,N,.35,st*.42,.35,[.29,.24,.16]);for(let xt=0;xt<3;xt++){let qt=$+st*(.22+xt*.19),oe=st*(.32-xt*.055);for(let ae=0;ae<7;ae++){let Se=ae/7*Math.PI*2,ce=(ae+1)/7*Math.PI*2;Lt([S+Math.cos(Se)*oe,qt,N+Math.sin(Se)*oe],[S+Math.cos(ce)*oe,qt,N+Math.sin(ce)*oe],[S,qt+st*.52,N],[.19+xt*.025,.32+xt*.025,.2])}}yt.push({x:S,z:N,y:$,r:.65,type:"tree"})}else ht(S,$,N,2+It()*2,1.1+It()*2,2,[.44,.45,.34],It()*3),yt.push({x:S,z:N,y:$,r:1.7,type:"rock"})}for(let it of[233,240,252]){let S=vt[it],N=S.x+Math.cos(S.yaw)*3.7,k=S.z+Math.sin(S.yaw)*3.7;ht(N,S.y,k,1.5,1.1,2.8,[.37,.31,.21],S.yaw),yt.push({x:N,z:k,y:S.y,r:1.4,type:"log"})}o.setStatic(V),V=[]}function zt(){F=s.width,X=s.height,o.resize(F,X,Math.min(s.pixelRatio||1,1.75))}function Kt(){let I=V.length;ht(0,.52,0,2.15,.65,4.4,[.17,.38,.32]),ht(0,1.12,-.12,1.92,.92,2.65,[.2,.43,.35]),ht(0,1.38,-1.47,1.72,.53,.04,[.3,.48,.46]),ht(0,1.4,1.23,1.65,.48,.04,[.23,.34,.32]);for(let at of[-1,1])ht(at*.975,1.37,-.15,.04,.55,2.12,[.29,.43,.39]),ht(at*.99,1.34,-.3,.07,.62,.1,[.15,.3,.24]),ht(at*1.13,1.3,-1.03,.3,.2,.33,[.16,.27,.23]),ht(at*1.04,.59,0,.18,.12,3.4,[.14,.2,.17]);ht(0,2.04,-.1,2,.12,2.9,[.14,.25,.2]);for(let at of[-.82,.82])ht(at,2.17,-.1,.07,.13,2.5,[.48,.52,.39]);for(let at of[-1.2,0,1.05])ht(0,2.17,at,1.65,.07,.07,[.48,.52,.39]);ht(0,2.23,.25,1.2,.33,1.1,[.52,.45,.27]),ht(0,.5,2.24,2.3,.22,.18,[.15,.21,.18]),ht(0,.55,-2.24,2.3,.22,.2,[.15,.21,.18]);for(let at of[-1,1]){ht(at*.77,.94,-2.22,.48,.22,.04,[.98,.87,.55]),ht(at*.79,.98,2.22,.35,.19,.04,T>.05||c.handbrake?[1,.2,.12]:[.54,.2,.13]);for(let bt of[-1.35,1.35]){let it=at*1.12,S=bt<0?c.steer*.48:0;ht(it,.17,bt,.38,.79,.83,[.095,.12,.105],S),ht(it+at*.2,.34,bt,.035,.43,.43,[.54,.56,.44],S)}}ht(0,1.1,2.27,.85,.85,.35,[.12,.16,.13]),ht(0,1.28,2.48,.47,.47,.03,[.5,.53,.42]);for(let at=I;at<V.length;at+=6){let[bt,it,S]=V.slice(at,at+3);it-=.5;let N=it*Math.cos(H)-S*Math.sin(H),k=it*Math.sin(H)+S*Math.cos(H),$=bt*Math.cos(v)-N*Math.sin(v),st=bt*Math.sin(v)+N*Math.cos(v);V[at]=c.x+$*Math.cos(c.yaw)-k*Math.sin(c.yaw),V[at+1]=c.y+.5+st,V[at+2]=c.z+$*Math.sin(c.yaw)+k*Math.cos(c.yaw)}let Y=Mt(c.x,c.z),J=c.y+.035;Y.distance<Y.width/2+2&&U([c.x-1.45,J,c.z-2.3],[c.x+1.45,J,c.z-2.3],[c.x+1.45,J,c.z+2.3],[c.x-1.45,J,c.z+2.3],[.17,.22,.16])}function D(){if(m<5){let I=vt[Tt[m]],Y=I.yaw;for(let at of[-1,1])ht(I.x+Math.cos(I.yaw)*at*(I.width/2+.3),I.y,I.z+Math.sin(I.yaw)*at*(I.width/2+.3),.22,4,.22,[.94,.72,.32]);ht(I.x,I.y+3.9,I.z,I.width+1,.25,.25,[.94,.72,.32],Y);let J=vt[Math.max(0,Tt[m]-8)];ht(J.x,J.y+.13,J.z,.55,.04,1.8,[.95,.75,.35],-J.yaw)}else{let I=.17+Math.sin(g*3)*.03;for(let Y of[-2.6,2.6])ht(Y,I,4,.1,.05,8.5,[.98,.79,.38])}}function A(){V=[],D(),Kt(),o.setDynamic(V),o.render(G,ct)}function Q(I,Y=3){s.text("message",I),s.toggle("message","visible",!0),y=Y}function K(I){if(u!=="playing")return;let Y=c.gear;if(!t.shift(c,I)){s.sound.effect("alert"),Q("\u8BF7\u5148\u5239\u505C\uFF0C\u518D\u5207\u6362\u524D\u8FDB / \u5012\u8F66\u6321",2);return}Y!==c.gear&&s.sound.effect("gear"),I===0&&R>.1&&Q("\u7A7A\u6321\u4E0D\u4F20\u9012\u52A8\u529B\uFF0C\u6302\u5165 1 \u6321\u8D77\u6B65",2),kt()}function ut(){Object.assign(c,t.create()),f=0,m=0,x=0,M=0,w=0,z=0,_=0,d.throttle=d.brake=0,d.steer=null,h.clear(),G.x=0,G.y=8,G.z=26,ct.x=0,ct.y=1,ct.z=5}function gt(){s.settingsOpen=!1,s.cancelTouches(),ut(),Xt(),C=0,(P||s.mini)&&t.shift(c,1),u="playing",s.sound.start(),s.visible("intro",!1),s.visible("pause-menu",!1),s.visible("resume",!0),s.text("pause","\u2161"),Q(s.mini?"\u5DF2\u6302\u524D\u8FDB\u6321 \xB7 \u5DE6\u624B\u8F6C\u5411\uFF0C\u53F3\u624B\u6309\u4F4F\u6CB9\u95E8":"\u70B9\u51FB\u524D\u8FDB 1 \u6321\uFF0C\u518D\u6309\u4F4F\u6CB9\u95E8\u3002",4),kt()}function Xt(){h.clear(),d.throttle=d.brake=0,d.steer=null,R=T=0;for(let I of Object.keys(B))B[I]=null;s.cancelTouches()}function Gt(){u==="playing"?(u="paused",s.sound.pause(),Xt(),s.visible("pause-menu",!0),s.text("result-label","TAKE A BREATH"),s.text("result-title","\u7A0D\u4F5C\u505C\u7559"),s.text("result-detail","\u65C5\u9014\u8FD8\u5728\u7EE7\u7EED\u3002\u51C6\u5907\u597D\u540E\uFF0C\u518D\u6B21\u51FA\u53D1\u3002"),s.visible("resume",!0),s.text("pause","\u25B6")):u==="paused"&&(u="playing",s.settingsOpen=!1,s.sound.continue(),s.visible("intro",!1),s.visible("pause-menu",!1),s.text("pause","\u2161"))}function wt(){u==="playing"&&Gt(),Xt(),s.settingsOpen=!1,s.sound.pause(),s.visible("pause-menu",!1),s.visible("intro",!0)}function St(){if(s.settingsOpen)s.settingsOpen=!1;else if(u==="playing")Gt();else if(!s.isVisible("intro"))wt();else return!0;return!1}function Yt(){u="finished",s.sound.finish(!0),z=f,Xt();let I=Math.max(0,Math.round(c.health*10+1500-f*2-w*150));s.text("result-label","EXPEDITION COMPLETE"),s.text("result-title","\u4ECE\u5BB9\u62B5\u8FBE"),s.text("result-detail",`\u516D\u6BB5\u8DEF\u51B5\u5168\u90E8\u5B8C\u6210
\u7528\u65F6 ${Wt(f)} \xB7 \u8F66\u51B5 ${Math.ceil(c.health)}%
\u9A7E\u9A76\u8BC4\u5206 ${I} \xB7 \u8FD4\u56DE\u8DEF\u6807 ${w} \u6B21`),s.visible("resume",!1),s.visible("pause-menu",!0)}function _t(){if(u==="paused"&&Gt(),u!=="playing")return;let I=m===0?vt[0]:vt[Tt[m-1]+2];c.x=I.x,c.z=I.z,c.y=I.y,c.yaw=I.yaw,c.speed=0,c.gear=P?1:0,c.steer=0,c.handbrake=!1,c.health=Math.min(100,c.health+15),w++,f+=10,Xt(),G.x=c.x-Math.sin(c.yaw)*13,G.z=c.z+Math.cos(c.yaw)*13,G.y=c.y+8,Q("\u5DF2\u8FD4\u56DE\u8DEF\u6807 \xB7 \u7528\u65F6 +10 \u79D2",3),s.sound.effect("checkpoint")}function ge(){u="failed",s.sound.finish(!1),Xt(),s.text("result-label","VEHICLE NEEDS RECOVERY"),s.text("result-title","\u8F66\u8F86\u53D7\u635F"),s.text("result-detail","\u8F66\u51B5\u5DF2\u8017\u5C3D\u3002\u964D\u4F4E\u901F\u5EA6\uFF0C\u7559\u610F\u8DEF\u80A9\u4E0E\u969C\u788D\uFF0C\u518D\u6765\u4E00\u6B21\u3002"),s.visible("resume",!1),s.visible("pause-menu",!0)}function Zt(I){var Y;if(u!=="paused"&&(g+=I),y>0&&(y-=I,y<=0&&s.toggle("message","visible",!1)),u==="playing"){f+=I,_=Math.max(0,_-I),R=Math.max(d.throttle,h.has("w")||h.has("arrowup")?1:0),T=Math.max(d.brake,h.has("s")||h.has("arrowdown")?1:0),T>0&&(R=0),s.mini&&P&&(R>0?c.handbrake=!1:T>0&&Math.abs(c.speed)<.12&&(c.handbrake||s.sound.effect("handbrake"),c.handbrake=!0));let J=(Y=d.steer)!=null?Y:(h.has("d")||h.has("arrowright")?1:0)-(h.has("a")||h.has("arrowleft")?1:0),at=Mt(c.x,c.z),bt=at.distance>at.width/2+.8,it=bt?"grass":at.zone===4?"mud":at.zone===3?"gravel":"asphalt";if(O=bt?at.slope*Math.cos(c.yaw-at.yaw)*.7:at.slope*Math.cos(c.yaw-at.yaw),C-=I,P&&C<=0){let xt=c.gear;t.autoShift(c,{surface:it,slope:O},R),c.gear!==xt&&s.sound.effect("gear"),C=.65}let S={x:c.x,z:c.z,speed:c.speed};t.step(c,{throttle:R,brake:T,steer:J},{surface:it,slope:O},I);let N=Mt(c.x,c.z),$=N.zone===2&&N.distance<N.width/2+.7||N.distance<N.width/2+.6?N.y:Vt(c.x,c.z);c.y-$>5&&at.zone===2?(_<=0&&(c.health=Math.max(0,c.health-25),M++,_=1,s.sound.effect("impact")),c.speed=0,c.x=at.x,c.z=at.z,c.y=at.y,Q("\u5DF2\u62E6\u505C\uFF01\u4FEE\u6B63\u65B9\u5411\uFF0C\u6216\u5728\u6682\u505C\u4E2D\u8FD4\u56DE\u8DEF\u6807\u3002",3)):c.y=l(c.y,$,Math.min(I*15,1));let st=yt.find(xt=>Math.abs(xt.y-c.y)<3&&(xt.w?Math.abs(xt.x-c.x)<xt.w/2+1.05&&Math.abs(xt.z-c.z)<xt.d/2+1.05:Math.hypot(xt.x-c.x,xt.z-c.z)<xt.r+1.05));if(st&&(c.x=S.x,c.z=S.z,c.speed=-S.speed*.12,_<=0&&Math.abs(S.speed)>.6)){let xt=st.type==="cone"?2:a(Math.abs(S.speed)*1.8,4,25);c.health=Math.max(0,c.health-xt),M++,_=.8,s.sound.effect("impact",a(Math.abs(S.speed)/7,.35,1)),Q(st.type==="cone"?"\u78B0\u5230\u9525\u6876 \xB7 \u6162\u4E00\u70B9\uFF0C\u7559\u51FA\u8F6C\u5411\u7A7A\u95F4":"\u53D1\u751F\u78B0\u649E \xB7 \u5148\u5239\u8F66\uFF0C\u518D\u5012\u8F66\u8C03\u6574",2)}if(x+=Math.hypot(c.x-S.x,c.z-S.z),m<5){let xt=vt[Tt[m]];Math.hypot(c.x-xt.x,c.z-xt.z)<9&&Math.abs(c.y-xt.y)<5&&(m++,s.sound.effect("checkpoint"),Q("\u8DEF\u6807\u5DF2\u901A\u8FC7 / "+ot[m][0],3))}m===5&&t.isParked(c,Dt)&&Yt(),c.health<=0&&ge(),(Math.abs(c.x)>430||c.x<-145||c.z>140||c.z<-320)&&(c.speed=0,Q("\u5DF2\u5230\u8FB9\u754C\uFF0C\u8BF7\u5728\u6682\u505C\u4E2D\u8FD4\u56DE\u8DEF\u6807",1),c.x=a(c.x,-144,429),c.z=a(c.z,-319,139)),H=l(H,Math.atan(O),Math.min(I*6,1)),v=l(v,-c.steer*Math.abs(c.speed)*.005,Math.min(I*5,1)),R>.2&&c.gear===0&&Math.floor(f)%8===0&&y<=0&&Q("\u5F53\u524D\u4E3A\u7A7A\u6321 N \xB7 \u70B9\u51FB\u524D\u8FDB\u6321\u518D\u8D77\u6B65",2),R>.7&&c.gear>=3&&O>.12&&Math.abs(c.speed)<3&&y<=0&&Q("\u7275\u5F15\u529B\u4E0D\u8DB3\uFF1A\u964D\u5230 1\u20132 \u6321\u518D\u722C\u5761",3)}if(u!=="paused"){let J=13+Math.abs(c.speed)*.12,at=Math.sin(c.yaw),bt=-Math.cos(c.yaw),it=1-Math.exp(-I*4);G.x=l(G.x,c.x-at*J,it),G.z=l(G.z,c.z-bt*J,it),G.y=l(G.y,c.y+7.5,it),G.y=Math.max(G.y,Vt(G.x,G.z)+2.5),ct.x=l(ct.x,c.x+at*5,it),ct.y=l(ct.y,c.y+1.1,it),ct.z=l(ct.z,c.z+bt*5,it)}s.sound.engine(c.rpm,R,u==="playing"),s.sound.brake(u==="playing"&&(T>.1||c.handbrake)&&Math.abs(c.speed)>1?Math.min(1,Math.abs(c.speed)/8):0)}function Wt(I){return`${String(Math.floor(I/60)).padStart(2,"0")}:${String(Math.floor(I%60)).padStart(2,"0")}`}function Ht(){let I=i.width,Y=i.height;r.clearRect(0,0,I,Y);let J=it=>[35+(it.x+55)/390*(I-70),24+(it.z+240)/280*(Y-48)];r.strokeStyle="#b2c29d18",r.lineWidth=1;for(let it=20;it<I;it+=35)r.beginPath(),r.moveTo(it,0),r.lineTo(it,Y),r.stroke();for(let it=10;it<Y;it+=35)r.beginPath(),r.moveTo(0,it),r.lineTo(I,it),r.stroke();if(r.beginPath(),vt.forEach((it,S)=>S?r.lineTo(...J(it)):r.moveTo(...J(it))),r.strokeStyle="#bac7a64d",r.lineWidth=5,r.lineCap="round",r.stroke(),r.beginPath(),vt.slice(0,m?Tt[Math.min(m-1,4)]+1:1).forEach((it,S)=>S?r.lineTo(...J(it)):r.moveTo(...J(it))),r.strokeStyle="#dfbf78",r.lineWidth=4,r.stroke(),m<5){let[it,S]=J(vt[Tt[m]]);r.strokeStyle="#f2d292",r.lineWidth=2,r.strokeRect(it-5,S-5,10,10)}else{let[it,S]=J(Dt);r.strokeStyle="#f2d292",r.strokeRect(it-5,S-5,10,10)}let[at,bt]=J(c);r.save(),r.translate(at,bt),r.rotate(c.yaw),r.beginPath(),r.moveTo(0,-8),r.lineTo(5,5),r.lineTo(0,2),r.lineTo(-5,5),r.closePath(),r.fillStyle="#fbe0a4",r.fill(),r.restore()}function kt(){s.text("speed",String(Math.round(Math.abs(c.speed)*3.6))),s.text("gear",c.gear===-1?"R":c.gear===0?"N":String(c.gear)),s.style("rpm-fill","width",a(c.rpm/6500*100,0,100)+"%"),s.text("stage-count",`0${m+1} / 06`),s.text("stage-title",ot[m][0]),s.text("stage-hint",ot[m][1]),s.progress(m),s.text("condition",Math.ceil(c.health)+"%"),s.style("condition","color",c.health<35?"#ef9b73":""),s.text("timer",Wt(f)),s.text("distance",Math.round(x)+" M"),s.text("elevation",Math.round(c.y));let I=Mt(c.x,c.z);s.text("surface",I.distance>I.width/2+.8?"\u8349\u5730 / \u4F4E\u6293\u5730":I.zone===4?"\u6CE5\u5730 / \u9AD8\u963B\u529B":I.zone===3?"\u788E\u77F3 / \u4F4E\u6293\u5730":I.zone===2?"\u7A84\u6865 / \u614E\u884C":"\u67CF\u6CB9\u8DEF\u9762"),s.text("weather",I.zone===4?"\u6797\u5730 / \u6E7F\u6ED1":"\u6674 / \u5E72\u71E5"),s.text("slope","\u5761\u5EA6 "+Math.round(O*100)+"%"),s.text("drive-status",c.handbrake?"\u24C5 \u624B\u5239\u5DF2\u62C9\u8D77":c.gear===0?"\u7A7A\u6321 / \u4E0D\u4F20\u9012\u52A8\u529B":c.rpm>5500?"\u5EFA\u8BAE\u5347\u6321 \u2191":c.gear>=3&&O>.12?"\u5EFA\u8BAE\u964D\u6321 \u2193":"\u624B\u52A8\u6321 / \u81EA\u52A8\u79BB\u5408"),s.style("wheel","transform",`rotate(${c.steer*135}deg)`),s.attribute("steering","aria-valuenow",String(Math.round(c.steer*100))),s.text("steer-angle",Math.round(c.steer*135)+"\xB0");for(let J of["throttle","brake"]){let at=J==="throttle"?R:T;s.pedal(J,at)}s.attribute("handbrake","aria-pressed",String(c.handbrake)),s.selectGear(c.gear);let Y=m<5?vt[Tt[m]]:Dt;s.text("gate-distance",Math.round(Math.hypot(c.x-Y.x,c.z-Y.z))+" M"),Ht()}function te(I){let Y=Math.min((I-p)/1e3||0,.04);p=I,Zt(Y),A(),kt(),s.present(null,null,{car:c,throttle:R,brake:T,muted:b,automatic:P,canResume:u==="paused"}),s.raf(te)}function jt(){u==="playing"&&(c.handbrake=!c.handbrake,s.sound.effect("handbrake"),kt())}function he(){b=s.sound.toggle(),s.text("sound",b?"\u58F0\u97F3 OFF":"\u58F0\u97F3 ON"),s.attribute("sound","aria-pressed",!b)}s.control("start","click",gt),s.control("resume","click",Gt),s.control("pause","click",Gt),s.control("restart","click",gt),s.control("recover","click",_t),s.control("handbrake","click",jt),s.control("sound","click",he);for(let I=-1;I<=5;I++)s.control("gear-"+I,"click",()=>K(I));s.mini&&(s.control("back-menu","click",wt),s.control("reverse","click",()=>K(c.gear<0?1:-1)),s.control("transmission","click",()=>{u!=="playing"&&(P=!P,Xt())}),s.control("gear-down","click",()=>K(a(c.gear-1,0,5))),s.control("gear-up","click",()=>K(a(c.gear+1,1,5)))),s.control("fullscreen","click",async()=>{try{await s.fullscreen()}catch(I){Q("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5168\u5C4F",2)}});for(let I of["throttle","brake"]){let Y=J=>{let at=s.bounds(I);d[I]=s.mini?1:a(.35+(at.bottom-J.clientY)/at.height*.8,.35,1)};s.control(I,"pointerdown",J=>{u!=="playing"||B[I]!==null||(J.preventDefault(),B[I]=J.pointerId,s.capture(I,J.pointerId),Y(J))}),s.control(I,"pointermove",J=>{J.pointerId===B[I]&&s.hasCapture(I,J.pointerId)&&Y(J)});for(let J of["pointerup","pointercancel","lostpointercapture"])s.control(I,J,at=>{at.pointerId===B[I]&&(B[I]=null,d[I]=0)})}let W=0,Rt=0;s.control("steering","pointerdown",I=>{u!=="playing"||B.steering!==null||(I.preventDefault(),B.steering=I.pointerId,s.capture("steering",I.pointerId),W=I.clientX,Rt=c.steer,d.steer=Rt)}),s.control("steering","pointermove",I=>{I.pointerId===B.steering&&s.hasCapture("steering",I.pointerId)&&(d.steer=a(Rt+(I.clientX-W)/Math.min(65,s.bounds("steering").width*.42),-1,1))});for(let I of["pointerup","pointercancel","lostpointercapture"])s.control("steering",I,Y=>{Y.pointerId===B.steering&&(B.steering=null,d.steer=null)});s.on("keydown",I=>{let Y=I.key.toLowerCase();[" ","arrowleft","arrowright","arrowup","arrowdown"].includes(Y)&&I.preventDefault(),!I.repeat&&(h.add(Y),(Y==="p"||Y==="escape")&&Gt(),Y==="c"&&_t(),Y==="m"&&he(),Y==="f"&&s.click("fullscreen"),Y===" "&&jt(),/^[1-5]$/.test(Y)&&K(+Y),Y==="n"&&K(0),Y==="r"&&K(-1),Y==="q"&&K(a(c.gear-1,-1,5)),Y==="e"&&K(a(c.gear+1,-1,5)))}),s.on("keyup",I=>h.delete(I.key.toLowerCase())),s.on("blur",()=>{Xt(),u==="playing"&&Gt()}),s.on("visibilitychange",()=>{s.hidden&&u==="playing"&&Gt()}),s.on("resize",zt),s.expose("terrainDrive",{engine:"Three.js",revision:e.revision,back:St,get route(){return vt.map(I=>({...I}))},get state(){return{mode:u,automatic:P,stage:m,elapsed:f,finishedTime:z,distance:x,collisions:M,recoveries:w,car:{...c},input:{throttle:R,brake:T,steer:c.steer},surface:s.text("surface"),grade:O,nextGate:m<5?{...vt[Tt[m]]}:{...Dt}}}}),s.text("sound",b?"\u58F0\u97F3 OFF":"\u58F0\u97F3 ON"),s.attribute("sound","aria-pressed",!b),Nt(),zt(),kt(),s.raf(te)})});var pd=Qi((Z1,fa)=>{(function(s){"use strict";let t=(h,d,u)=>Math.max(d,Math.min(u,h)),e={"-1":6.5,1:8,2:15,3:23,4:32,5:42},n={"-1":7,1:9.2,2:6,3:3.6,4:2.3,5:1.4};function i(){return{x:0,z:12,y:0,yaw:0,speed:0,steer:0,gear:0,rpm:850,health:100,handbrake:!1}}function r(h,d){return!Number.isInteger(d)||d<-1||d>5||d===-1&&h.speed>.6||d>0&&h.speed<-.6?!1:(h.gear=d,!0)}function o(h,d,u){if(h.gear<=0)return;let f=d.slope>.14||d.surface==="mud"?2:5,m=Math.abs(h.speed);h.gear>f?r(h,f):h.gear>1&&m<e[h.gear-1]*.55?r(h,h.gear-1):h.gear<f&&u>.2&&m>e[h.gear]*.8&&r(h,h.gear+1)}function a(h,d,u,f){let m=t(d.throttle,0,1),x=t(d.brake,0,1);h.steer+=(t(d.steer,-1,1)-h.steer)*Math.min(f*7,1);let p=u.surface||"asphalt",g=p==="mud"?.48:p==="gravel"?.7:p==="grass"?.65:1,_=p==="mud"?1.8:p==="grass"?.9:p==="gravel"?.42:.15,y=Math.sign(h.gear),M=e[h.gear]||1,w=h.gear?y*n[h.gear]*m*t(1-Math.max(0,h.speed*y)/M,0,1):0,R=h.gear&&h.speed*y>0?(.15+Math.max(0,Math.abs(h.speed)-M)*.7)*(1-m*.85):0,T=(_+.008*h.speed*h.speed+R)*f;h.speed=Math.sign(h.speed)*Math.max(0,Math.abs(h.speed)-T),h.speed+=(w-9.81*(u.slope||0))*f;let O=(x*12+(h.handbrake?19:0))*f;return h.speed=Math.sign(h.speed)*Math.max(0,Math.abs(h.speed)-O),h.speed=t(h.speed,-12,46),h.yaw+=h.speed/2.8*Math.tan(h.steer*.53)*g/(1+h.speed*h.speed*.003)*f,h.x+=Math.sin(h.yaw)*h.speed*f,h.z-=Math.cos(h.yaw)*h.speed*f,h.rpm=h.gear?t(850+Math.abs(h.speed)/M*4700+m*650,800,6300):850+m*4e3,h}function l(h,d){return Math.abs(h.x-d.x)<1.5&&Math.abs(h.z-d.z)<2.4&&Math.cos(h.yaw)<-.93&&Math.abs(h.speed)<.25&&h.gear===-1&&h.handbrake}let c={create:i,shift:r,autoShift:o,step:a,isParked:l,maxSpeed:e};typeof fa!="undefined"&&fa.exports?fa.exports=c:s.DrivePhysics=c})(typeof window!="undefined"?window:globalThis)});var sn=wx.createCanvas();GameGlobal.canvas=sn;var Re=wx.createCanvas(),ks=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync(),Rl=ks.windowWidth||ks.screenWidth,Cl=ks.windowHeight||ks.screenHeight,zn=Math.min(ks.pixelRatio||1,2);sn.width=Rl;sn.height=Cl;Re.width=Rl;Re.height=Cl;sn.addEventListener||(sn.addEventListener=()=>{});sn.removeEventListener||(sn.removeEventListener=()=>{});var _a,Vs=class{constructor(){Ar(this,"bgmAudio",wx.createInnerAudioContext());Ar(this,"shootAudio",wx.createInnerAudioContext());Ar(this,"boomAudio",wx.createInnerAudioContext());if(_a)return _a;_a=this,this.bgmAudio.loop=!0,this.bgmAudio.autoplay=!1,this.bgmAudio.volume=.35,this.bgmAudio.src="audio/bgm.mp3",this.shootAudio.volume=.55,this.shootAudio.src="audio/bullet.mp3",this.boomAudio.volume=.25,this.boomAudio.src="audio/boom.mp3"}start(){this.bgmAudio.play()}stop(){this.bgmAudio.pause()}playCue(){this.shootAudio.currentTime=0,this.shootAudio.play()}playImpact(){this.boomAudio.currentTime=0,this.boomAudio.play()}};var Td=0,Pl=1,Rd=2;var cu=1,Cd=2,Wn=3,xi=0,rn=1,Ke=2,pi=0,bs=1,Il=2,Ll=3,Nl=4,Pd=5,Fi=100,Id=101,Ld=102,Dl=103,Fl=104,Nd=200,Dd=201,Fd=202,Ud=203,nc=204,ic=205,Bd=206,zd=207,Od=208,kd=209,Vd=210,Hd=211,Gd=212,Wd=213,qd=214,Xd=0,Yd=1,$d=2,Qr=3,Zd=4,jd=5,Jd=6,Kd=7,Xc=0,Qd=1,tf=2,mi=0,ef=1,nf=2,sf=3,rf=4,of=5,af=6,cf=7;var lu=300,Es=301,As=302,sc=303,rc=304,Do=306,oc=1e3,wn=1001,ac=1002,Ve=1003,Ul=1004;var Hs=1005;var Ne=1006,Ma=1007;var Bi=1008;var gi=1009,lf=1010,hf=1011,Yc=1012,hu=1013,fi=1014,Rn=1015,er=1016,uu=1017,du=1018,zi=1020,uf=1021,Sn=1023,df=1024,ff=1025,Oi=1026,Ts=1027,fu=1028,pu=1029,pf=1030,mu=1031,gu=1033,ba=33776,wa=33777,Sa=33778,Ea=33779,Bl=35840,zl=35841,Ol=35842,kl=35843,xu=36196,Vl=37492,Hl=37496,Gl=37808,Wl=37809,ql=37810,Xl=37811,Yl=37812,$l=37813,Zl=37814,jl=37815,Jl=37816,Kl=37817,Ql=37818,th=37819,eh=37820,nh=37821,Aa=36492,ih=36494,sh=36495,mf=36283,rh=36284,oh=36285,ah=36286;var to=2300,eo=2301,Ta=2302,ch=2400,lh=2401,hh=2402;var gf=3200,xf=3201,yu=0,yf=1,di="",Je="srgb",In="srgb-linear",$c="display-p3",Fo="display-p3-linear",no="linear",xe="srgb",io="rec709",so="p3";var ts=7680;var uh=519,vf=512,_f=513,Mf=514,vu=515,bf=516,wf=517,Sf=518,Ef=519,dh=35044,Is=35048;var fh="300 es",cc=1035,Xn=2e3,ro=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=1234567,Zs=Math.PI/180,nr=180/Math.PI;function $i(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function He(s,t,e){return Math.max(t,Math.min(e,s))}function Zc(s,t){return(s%t+t)%t}function Af(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Tf(s,t,e){return s!==t?(e-s)/(t-s):0}function js(s,t,e){return(1-e)*s+e*t}function Rf(s,t,e,n){return js(s,t,1-Math.exp(-e*n))}function Cf(s,t=1){return t-Math.abs(Zc(s,t*2)-t)}function Pf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function If(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Lf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Nf(s,t){return s+Math.random()*(t-s)}function Df(s){return s*(.5-Math.random())}function Ff(s){s!==void 0&&(ph=s);let t=ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uf(s){return s*Zs}function Bf(s){return s*nr}function lc(s){return(s&s-1)===0&&s!==0}function zf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function oo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Of(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var _u={DEG2RAD:Zs,RAD2DEG:nr,generateUUID:$i,clamp:He,euclideanModulo:Zc,mapLinear:Af,inverseLerp:Tf,lerp:js,damp:Rf,pingpong:Cf,smoothstep:Pf,smootherstep:If,randInt:Lf,randFloat:Nf,randFloatSpread:Df,seededRandom:Ff,degToRad:Uf,radToDeg:Bf,isPowerOfTwo:lc,ceilPowerOfTwo:zf,floorPowerOfTwo:oo,setQuaternionFromProperEuler:Of,normalize:Ze,denormalize:xs},Pt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],_=i[1],y=i[4],M=i[7],w=i[2],R=i[5],T=i[8];return r[0]=o*x+a*_+l*w,r[3]=o*p+a*y+l*R,r[6]=o*g+a*M+l*T,r[1]=c*x+h*_+d*w,r[4]=c*p+h*y+d*R,r[7]=c*g+h*M+d*T,r[2]=u*x+f*_+m*w,r[5]=u*p+f*y+m*R,r[8]=u*g+f*M+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new ie;function Mu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kf(){let s=ao("canvas");return s.style.display="block",s}var mh={};function Vf(s){s in mh||(mh[s]=!0,console.warn(s))}var gh=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xh=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Tr={[In]:{transfer:no,primaries:io,toReference:s=>s,fromReference:s=>s},[Je]:{transfer:xe,primaries:io,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Fo]:{transfer:no,primaries:so,toReference:s=>s.applyMatrix3(xh),fromReference:s=>s.applyMatrix3(gh)},[$c]:{transfer:xe,primaries:so,toReference:s=>s.convertSRGBToLinear().applyMatrix3(xh),fromReference:s=>s.applyMatrix3(gh).convertLinearToSRGB()}},Hf=new Set([In,Fo]),de={enabled:!0,_workingColorSpace:In,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Hf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Tr[t].toReference,i=Tr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Tr[s].primaries},getTransfer:function(s){return s===di?no:Tr[s].transfer}};function ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ca(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var es,co=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=ao("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ws(e[n]/255)*255):e[n]=ws(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gf=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Pa(i[o].image)):r.push(Pa(i[o]))}else r=Pa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pa(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wf=0,on=class s extends yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=wn,i=wn,r=Ne,o=Bi,a=Sn,l=gi,c=s.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=$i(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oc:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oc:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=lu;on.DEFAULT_ANISOTROPY=1;var ke=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,w=(g+1)/2,R=(h+u)/4,T=(d+x)/4,O=(m+p)/4;return y>M&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=R/n,r=T/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=R/i,r=O/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=O/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uc=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let p=1-a,g=l*u+c*f+h*m+d*x,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let w=Math.sqrt(y),R=Math.atan2(w,g*_);p=Math.sin(p*R)/w,a=Math.sin(a*R)/w}let M=a*_;if(l=l*p+u*M,c=c*p+f*M,h=h*p+m*M,d=d*p+x*M,p===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new q,yh=new vi,$n=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Cr.subVectors(this.max,Gs),ns.subVectors(t.a,Gs),is.subVectors(t.b,Gs),ss.subVectors(t.c,Gs),oi.subVectors(is,ns),ai.subVectors(ss,is),Ri.subVectors(ns,ss);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ri.z,Ri.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ri.z,0,-Ri.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ri.y,Ri.x,0];return!La(e,ns,is,ss,Cr)||(e=[1,0,0,0,1,0,0,0,1],!La(e,ns,is,ss,Cr))?!1:(Pr.crossVectors(oi,ai),e=[Pr.x,Pr.y,Pr.z],La(e,ns,is,ss,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new q,new q,new q,new q,new q,new q,new q,new q],_n=new q,Rr=new $n,ns=new q,is=new q,ss=new q,oi=new q,ai=new q,Ri=new q,Gs=new q,Cr=new q,Pr=new q,Ci=new q;function La(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);let a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qf=new $n,Ws=new q,Na=new q,ki=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ws,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Na)),this.expandByPoint(Ws.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new q,Da=new q,Ir=new q,ci=new q,Fa=new q,Lr=new q,Ua=new q,dc=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Da.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Da);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=ci.dot(this.direction),l=-ci.dot(Ir),c=ci.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Da).addScaledVector(Ir,u),f}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,r){Fa.subVectors(e,t),Lr.subVectors(n,t),Ua.crossVectors(Fa,Lr);let o=this.direction.dot(Ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);let l=a*this.direction.dot(Lr.crossVectors(ci,Lr));if(l<0)return null;let c=a*this.direction.dot(Fa.cross(ci));if(c<0||l+c>o)return null;let h=-a*ci.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class s{constructor(t,e,n,i,r,o,a,l,c,h,d,u,f,m,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,u,f,m,x,p)}set(t,e,n,i,r,o,a,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,Yf)}lookAt(t,e,n){let i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(n,hn),li.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(n,hn)),li.normalize(),Nr.crossVectors(hn,li),i[0]=li.x,i[4]=Nr.x,i[8]=hn.x,i[1]=li.y,i[5]=Nr.y,i[9]=hn.y,i[2]=li.z,i[6]=Nr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],y=n[7],M=n[11],w=n[15],R=i[0],T=i[4],O=i[8],H=i[12],v=i[1],b=i[5],z=i[9],P=i[13],C=i[2],B=i[6],F=i[10],X=i[14],V=i[3],G=i[7],ct=i[11],ot=i[15];return r[0]=o*R+a*v+l*C+c*V,r[4]=o*T+a*b+l*B+c*G,r[8]=o*O+a*z+l*F+c*ct,r[12]=o*H+a*P+l*X+c*ot,r[1]=h*R+d*v+u*C+f*V,r[5]=h*T+d*b+u*B+f*G,r[9]=h*O+d*z+u*F+f*ct,r[13]=h*H+d*P+u*X+f*ot,r[2]=m*R+x*v+p*C+g*V,r[6]=m*T+x*b+p*B+g*G,r[10]=m*O+x*z+p*F+g*ct,r[14]=m*H+x*P+p*X+g*ot,r[3]=_*R+y*v+M*C+w*V,r[7]=_*T+y*b+M*B+w*G,r[11]=_*O+y*z+M*F+w*ct,r[15]=_*H+y*P+M*X+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*l*d-i*c*d-r*a*u+n*c*u+i*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-i*o*f+i*c*h-r*l*h)+p*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+g*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=d*p*c-x*u*c+x*l*f-a*p*f-d*l*g+a*u*g,y=m*u*c-h*p*c-m*l*f+o*p*f+h*l*g-o*u*g,M=h*x*c-m*d*c+m*a*f-o*x*f-h*a*g+o*d*g,w=m*d*l-h*x*l-m*a*u+o*x*u+h*a*p-o*d*p,R=e*_+n*y+i*M+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=_*T,t[1]=(x*u*r-d*p*r-x*i*f+n*p*f+d*i*g-n*u*g)*T,t[2]=(a*p*r-x*l*r+x*i*c-n*p*c-a*i*g+n*l*g)*T,t[3]=(d*l*r-a*u*r-d*i*c+n*u*c+a*i*f-n*l*f)*T,t[4]=y*T,t[5]=(h*p*r-m*u*r+m*i*f-e*p*f-h*i*g+e*u*g)*T,t[6]=(m*l*r-o*p*r-m*i*c+e*p*c+o*i*g-e*l*g)*T,t[7]=(o*u*r-h*l*r+h*i*c-e*u*c-o*i*f+e*l*f)*T,t[8]=M*T,t[9]=(m*d*r-h*x*r-m*n*f+e*x*f+h*n*g-e*d*g)*T,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*g+e*a*g)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*T,t[12]=w*T,t[13]=(h*x*i-m*d*i+m*n*u-e*x*u-h*n*p+e*d*p)*T,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*p-e*a*p)*T,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,p=o*d,g=a*d,_=l*c,y=l*h,M=l*d,w=n.x,R=n.y,T=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+M)*w,i[2]=(m-y)*w,i[3]=0,i[4]=(f-M)*R,i[5]=(1-(u+g))*R,i[6]=(p+_)*R,i[7]=0,i[8]=(m+y)*T,i[9]=(p-_)*T,i[10]=(1-(u+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=rs.set(i[0],i[1],i[2]).length(),o=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Mn.copy(this);let c=1/r,h=1/o,d=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Xn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,m;if(a===Xn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ro)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Xn){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*c,f=(n+i)*h,m,x;if(a===Xn)m=(o+r)*d,x=-2*d;else if(a===ro)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new q,Mn=new Me,Xf=new q(0,0,0),Yf=new q(1,1,1),li=new q,Nr=new q,hn=new q,vh=new Me,_h=new vi,Cn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,Mh=new q,os=new vi,Vn=new Me,Dr=new q,qs=new q,Zf=new q,jf=new vi,bh=new q(1,0,0),wh=new q(0,1,0),Sh=new q(0,0,1),Jf={type:"added"},Kf={type:"removed"},Ba={type:"childadded",child:null},za={type:"childremoved",child:null},We=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new Cn,n=new vi,i=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new ie}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(qs,Dr,this.up):Vn.lookAt(Dr,qs,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Vn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};We.DEFAULT_UP=new q(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new q,Hn=new q,Oa=new q,Gn=new q,as=new q,cs=new q,Eh=new q,ka=new q,Va=new q,Ha=new q,ys=class s{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Hn.subVectors(n,e),Oa.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Hn),l=bn.dot(Oa),c=Hn.dot(Hn),h=Hn.dot(Oa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Hn.subVectors(t,e),bn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;as.subVectors(i,n),cs.subVectors(r,n),ka.subVectors(t,n);let l=as.dot(ka),c=cs.dot(ka);if(l<=0&&c<=0)return e.copy(n);Va.subVectors(t,i);let h=as.dot(Va),d=cs.dot(Va);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(as,o);Ha.subVectors(t,r);let f=as.dot(Ha),m=cs.dot(Ha);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(cs,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Eh.subVectors(r,i),a=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Eh,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ga(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=Zc(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ga(o,r,t+1/3),this.g=Ga(o,r,t),this.b=Ga(o,r,t-1/3)}return de.toWorkingColorSpace(this,i),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return de.fromWorkingColorSpace($e.copy(this),t),Math.round(He($e.r*255,0,255))*65536+Math.round(He($e.g*255,0,255))*256+Math.round(He($e.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,r=$e.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Je){de.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Fr);let n=js(hi.h,Fr.h,e),i=js(hi.s,Fr.s,e),r=js(hi.l,Fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new se;se.NAMES=bu;var Qf=0,Vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=bs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qe=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new q,Ur=new Pt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Vf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dh&&(t.usage=this.usage),t}};var fo=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},tp=0,pn=new Me,Wa=new We,ls=new q,un=new $n,Xs=new $n,Oe=new q,Pe=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?po:fo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(un.min,Xs.min),un.expandByPoint(Oe),Oe.addVectors(un.max,Xs.max),un.expandByPoint(Oe)):(un.expandByPoint(Xs.min),un.expandByPoint(Xs.max))}un.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(t,c),Oe.add(ls)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<n.count;O++)a[O]=new q,l[O]=new q;let c=new q,h=new q,d=new q,u=new Pt,f=new Pt,m=new Pt,x=new q,p=new q;function g(O,H,v){c.fromBufferAttribute(n,O),h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,O),f.fromBufferAttribute(r,H),m.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let b=1/(f.x*m.y-m.x*f.y);isFinite(b)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(b),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(b),a[O].add(x),a[H].add(x),a[v].add(x),l[O].add(p),l[H].add(p),l[v].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let O=0,H=_.length;O<H;++O){let v=_[O],b=v.start,z=v.count;for(let P=b,C=b+z;P<C;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new q,M=new q,w=new q,R=new q;function T(O){w.fromBufferAttribute(i,O),R.copy(w);let H=a[O];y.copy(H),y.sub(w.multiplyScalar(w.dot(H))).normalize(),M.crossVectors(R,H);let b=M.dot(l[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,b)}for(let O=0,H=_.length;O<H;++O){let v=_[O],b=v.start,z=v.count;for(let P=b,C=b+z;P<C;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new De(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new Me,Pi=new dc,Br=new ki,Th=new q,hs=new q,us=new q,ds=new q,qa=new q,zr=new q,Or=new Pt,kr=new Pt,Vr=new Pt,Rh=new q,Ch=new q,Ph=new q,Hr=new q,Gr=new q,re=class extends We{constructor(t=new Pe,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(qa.fromBufferAttribute(d,t),o?zr.addScaledVector(qa,h):zr.addScaledVector(qa.sub(e),h))}e.add(zr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Br.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Br,Th)===null||Pi.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){let R=a.getX(M),T=a.getX(M+1),O=a.getX(M+2);i=Wr(this,g,t,n,c,h,d,R,T,O),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);i=Wr(this,o,t,n,c,h,d,_,y,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=y;M<w;M+=3){let R=M,T=M+1,O=M+2;i=Wr(this,g,t,n,c,h,d,R,T,O),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,y=p+1,M=p+2;i=Wr(this,o,t,n,c,h,d,_,y,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function ep(s,t,e,n,i,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===xi,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:s}}function Wr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,hs),s.getVertexPosition(l,us),s.getVertexPosition(c,ds);let h=ep(s,t,e,n,hs,us,ds,Hr);if(h){i&&(Or.fromBufferAttribute(i,a),kr.fromBufferAttribute(i,l),Vr.fromBufferAttribute(i,c),h.uv=ys.getInterpolation(Hr,hs,us,ds,Or,kr,Vr,new Pt)),r&&(Or.fromBufferAttribute(r,a),kr.fromBufferAttribute(r,l),Vr.fromBufferAttribute(r,c),h.uv1=ys.getInterpolation(Hr,hs,us,ds,Or,kr,Vr,new Pt)),o&&(Rh.fromBufferAttribute(o,a),Ch.fromBufferAttribute(o,l),Ph.fromBufferAttribute(o,c),h.normal=ys.getInterpolation(Hr,hs,us,ds,Rh,Ch,Ph,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new q,materialIndex:0};ys.getNormal(hs,us,ds,d.normal),h.face=d}return h}var _i=class s extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function m(x,p,g,_,y,M,w,R,T,O,H){let v=M/T,b=w/O,z=M/2,P=w/2,C=R/2,B=T+1,F=O+1,X=0,V=0,G=new q;for(let ct=0;ct<F;ct++){let ot=ct*b-P;for(let lt=0;lt<B;lt++){let vt=lt*v-z;G[x]=vt*_,G[p]=ot*y,G[g]=C,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[g]=R>0?1:-1,h.push(G.x,G.y,G.z),d.push(lt/T),d.push(1-ct/O),X+=1}}for(let ct=0;ct<O;ct++)for(let ot=0;ot<T;ot++){let lt=u+ot+B*ct,vt=u+ot+B*(ct+1),tt=u+(ot+1)+B*(ct+1),mt=u+(ot+1)+B*ct;l.push(lt,vt,mt),l.push(vt,tt,mt),V+=6}a.addGroup(f,V,H),f+=V,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=Rs(s[e]);for(let i in n)t[i]=n[i]}return t}function np(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wu(s){return s.getRenderTarget()===null?s.outputColorSpace:de.workingColorSpace}var ip={clone:Rs,merge:je},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mo=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new q,Ih=new Pt,Lh=new Pt,Ge=class extends mo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Lh),e.subVectors(Lh,Ih)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ps=1,fc=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(fs,ps,t,e);i.layers=this.layers,this.add(i);let r=new Ge(fs,ps,t,e);r.layers=this.layers,this.add(r);let o=new Ge(fs,ps,t,e);o.layers=this.layers,this.add(o);let a=new Ge(fs,ps,t,e);a.layers=this.layers,this.add(a);let l=new Ge(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new Ge(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},go=class extends on{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Es,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pc=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ne}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _i(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:pi});r.uniforms.tEquirect.value=e;let o=new re(i,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ne),new fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Xa=new q,op=new q,ap=new ie,qn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Xa.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ap.getNormalMatrix(t),i=this.coplanarPoint(Xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new ki,qr=new q,ir=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,o=new qn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],x=i[10],p=i[11],g=i[12],_=i[13],y=i[14],M=i[15];if(n[0].setComponents(l-r,u-c,p-f,M-g).normalize(),n[1].setComponents(l+r,u+c,p+f,M+g).normalize(),n[2].setComponents(l+o,u+h,p+m,M+_).normalize(),n[3].setComponents(l-o,u-h,p-m,M-_).normalize(),n[4].setComponents(l-a,u-d,p-x,M-y).normalize(),e===Xn)n[5].setComponents(l+a,u+d,p+x,M+y).normalize();else if(e===ro)n[5].setComponents(a,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(qr.x=i.normal.x>0?t.max.x:t.min.x,qr.y=i.normal.y>0?t.max.y:t.min.y,qr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Su(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function cp(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let d=c.array,u=c.usage,f=d.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,d,u),c.onUploadCallback();let x;if(d instanceof Float32Array)x=s.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=s.SHORT;else if(d instanceof Uint32Array)x=s.UNSIGNED_INT;else if(d instanceof Int32Array)x=s.INT;else if(d instanceof Int8Array)x=s.BYTE;else if(d instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,m=h.updateRanges;if(s.bindBuffer(d,c),f.count===-1&&m.length===0&&s.bufferSubData(d,0,u),m.length!==0){for(let x=0,p=m.length;x<p;x++){let g=m[x];e?s.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count):s.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,i(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var Zn=class s extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*u-o;for(let y=0;y<c;y++){let M=y*d-r;m.push(M,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),R=_+1+c*g;f.push(y,M,R),f.push(M,w,R)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`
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
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Jp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,cm=`struct PhysicalMaterial {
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
}`,lm=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,P0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,U0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,k0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,H0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:lp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:fp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:xp,batching_vertex:yp,begin_vertex:vp,beginnormal_vertex:_p,bsdfs:Mp,iridescence_fragment:bp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Tp,color_fragment:Rp,color_pars_fragment:Cp,color_pars_vertex:Pp,color_vertex:Ip,common:Lp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Fp,displacementmap_vertex:Up,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Op,colorspace_pars_fragment:kp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:nm,envmap_vertex:qp,fog_vertex:Xp,fog_pars_vertex:Yp,fog_fragment:$p,fog_pars_fragment:Zp,gradientmap_pars_fragment:jp,lightmap_fragment:Jp,lightmap_pars_fragment:Kp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:tm,lights_pars_begin:em,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:am,lights_physical_pars_fragment:cm,lights_fragment_begin:lm,lights_fragment_maps:hm,lights_fragment_end:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:ym,map_particle_pars_fragment:vm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:Mm,morphinstance_vertex:bm,morphcolor_vertex:wm,morphnormal_vertex:Sm,morphtarget_pars_vertex:Em,morphtarget_vertex:Am,normal_fragment_begin:Tm,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Um,opaque_fragment:Bm,packing:zm,premultiplied_alpha_fragment:Om,project_vertex:km,dithering_fragment:Vm,dithering_pars_fragment:Hm,roughnessmap_fragment:Gm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Ym,shadowmask_pars_fragment:$m,skinbase_vertex:Zm,skinning_pars_vertex:jm,skinning_vertex:Jm,skinnormal_vertex:Km,specularmap_fragment:Qm,specularmap_pars_fragment:t0,tonemapping_fragment:e0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:o0,uv_vertex:a0,worldpos_vertex:c0,background_vert:l0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distanceRGBA_vert:x0,distanceRGBA_frag:y0,equirect_vert:v0,equirect_frag:_0,linedashed_vert:M0,linedashed_frag:b0,meshbasic_vert:w0,meshbasic_frag:S0,meshlambert_vert:E0,meshlambert_frag:A0,meshmatcap_vert:T0,meshmatcap_frag:R0,meshnormal_vert:C0,meshnormal_frag:P0,meshphong_vert:I0,meshphong_frag:L0,meshphysical_vert:N0,meshphysical_frag:D0,meshtoon_vert:F0,meshtoon_frag:U0,points_vert:B0,points_frag:z0,shadow_vert:O0,shadow_frag:k0,sprite_vert:V0,sprite_frag:H0},Ct={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Tn={basic:{uniforms:je([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:je([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:je([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:je([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:je([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new se(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:je([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:je([Ct.points,Ct.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:je([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:je([Ct.common,Ct.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:je([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:je([Ct.sprite,Ct.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:je([Ct.common,Ct.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:je([Ct.lights,Ct.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Tn.physical={uniforms:je([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Xr={r:0,b:0,g:0},Li=new Cn,G0=new Me;function W0(s,t,e,n,i,r,o){let a=new se(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(p,g){let _=!1,y=g.isScene===!0?g.background:null;y&&y.isTexture&&(y=(g.backgroundBlurriness>0?e:t).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Do)?(h===void 0&&(h=new re(new _i(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Rs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(g.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Li)),h.material.toneMapped=de.getTransfer(y.colorSpace)!==xe,(d!==y||u!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new re(new Zn(2,2),new mn({name:"BackgroundMaterial",uniforms:Rs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,g){p.getRGB(Xr,wu(s)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(p,g=1){a.set(p),l=g,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:m}}function q0(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function d(C,B,F,X,V){let G=!1;if(o){let ct=x(X,F,B);c!==ct&&(c=ct,f(c.object)),G=g(C,X,F,V),G&&_(C,X,F,V)}else{let ct=B.wireframe===!0;(c.geometry!==X.id||c.program!==F.id||c.wireframe!==ct)&&(c.geometry=X.id,c.program=F.id,c.wireframe=ct,G=!0)}V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,O(C,B,F,X),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(C){return n.isWebGL2?s.bindVertexArray(C):r.bindVertexArrayOES(C)}function m(C){return n.isWebGL2?s.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,B,F){let X=F.wireframe===!0,V=a[C.id];V===void 0&&(V={},a[C.id]=V);let G=V[B.id];G===void 0&&(G={},V[B.id]=G);let ct=G[X];return ct===void 0&&(ct=p(u()),G[X]=ct),ct}function p(C){let B=[],F=[],X=[];for(let V=0;V<i;V++)B[V]=0,F[V]=0,X[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:X,object:C,attributes:{},index:null}}function g(C,B,F,X){let V=c.attributes,G=B.attributes,ct=0,ot=F.getAttributes();for(let lt in ot)if(ot[lt].location>=0){let tt=V[lt],mt=G[lt];if(mt===void 0&&(lt==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),lt==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),tt===void 0||tt.attribute!==mt||mt&&tt.data!==mt.data)return!0;ct++}return c.attributesNum!==ct||c.index!==X}function _(C,B,F,X){let V={},G=B.attributes,ct=0,ot=F.getAttributes();for(let lt in ot)if(ot[lt].location>=0){let tt=G[lt];tt===void 0&&(lt==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),lt==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor));let mt={};mt.attribute=tt,tt&&tt.data&&(mt.data=tt.data),V[lt]=mt,ct++}c.attributes=V,c.attributesNum=ct,c.index=X}function y(){let C=c.newAttributes;for(let B=0,F=C.length;B<F;B++)C[B]=0}function M(C){w(C,0)}function w(C,B){let F=c.newAttributes,X=c.enabledAttributes,V=c.attributeDivisors;F[C]=1,X[C]===0&&(s.enableVertexAttribArray(C),X[C]=1),V[C]!==B&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,B),V[C]=B)}function R(){let C=c.newAttributes,B=c.enabledAttributes;for(let F=0,X=B.length;F<X;F++)B[F]!==C[F]&&(s.disableVertexAttribArray(F),B[F]=0)}function T(C,B,F,X,V,G,ct){ct===!0?s.vertexAttribIPointer(C,B,F,V,G):s.vertexAttribPointer(C,B,F,X,V,G)}function O(C,B,F,X){if(n.isWebGL2===!1&&(C.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let V=X.attributes,G=F.getAttributes(),ct=B.defaultAttributeValues;for(let ot in G){let lt=G[ot];if(lt.location>=0){let vt=V[ot];if(vt===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){let tt=vt.normalized,mt=vt.itemSize,At=e.get(vt);if(At===void 0)continue;let Tt=At.buffer,Dt=At.type,Mt=At.bytesPerElement,Vt=n.isWebGL2===!0&&(Dt===s.INT||Dt===s.UNSIGNED_INT||vt.gpuType===hu);if(vt.isInterleavedBufferAttribute){let Lt=vt.data,U=Lt.stride,ht=vt.offset;if(Lt.isInstancedInterleavedBuffer){for(let rt=0;rt<lt.locationSize;rt++)w(lt.location+rt,Lt.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let rt=0;rt<lt.locationSize;rt++)M(lt.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let rt=0;rt<lt.locationSize;rt++)T(lt.location+rt,mt/lt.locationSize,Dt,tt,U*Mt,(ht+mt/lt.locationSize*rt)*Mt,Vt)}else{if(vt.isInstancedBufferAttribute){for(let Lt=0;Lt<lt.locationSize;Lt++)w(lt.location+Lt,vt.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Lt=0;Lt<lt.locationSize;Lt++)M(lt.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let Lt=0;Lt<lt.locationSize;Lt++)T(lt.location+Lt,mt/lt.locationSize,Dt,tt,mt*Mt,mt/lt.locationSize*Lt*Mt,Vt)}}else if(ct!==void 0){let tt=ct[ot];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(lt.location,tt);break;case 3:s.vertexAttrib3fv(lt.location,tt);break;case 4:s.vertexAttrib4fv(lt.location,tt);break;default:s.vertexAttrib1fv(lt.location,tt)}}}}R()}function H(){z();for(let C in a){let B=a[C];for(let F in B){let X=B[F];for(let V in X)m(X[V].object),delete X[V];delete B[F]}delete a[C]}}function v(C){if(a[C.id]===void 0)return;let B=a[C.id];for(let F in B){let X=B[F];for(let V in X)m(X[V].object),delete X[V];delete B[F]}delete a[C.id]}function b(C){for(let B in a){let F=a[B];if(F[C.id]===void 0)continue;let X=F[C.id];for(let V in X)m(X[V].object),delete X[V];delete F[C.id]}}function z(){P(),h=!0,c!==l&&(c=l,f(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:P,dispose:H,releaseStatesOfGeometry:v,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:M,disableUnusedAttributes:R}}function X0(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,d){s.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,m;if(i)f=s,m="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,d,u),e.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u;m++)this.render(h[m],d[m]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x];e.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Y0(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,M=o||t.has("OES_texture_float"),w=y&&M,R=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:w,maxSamples:R}}function $0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new qn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;l.value=M,M=h(m,u,y,f);for(let w=0;w!==y;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=f;y!==x;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Z0(s){let t=new WeakMap;function e(o,a){return a===sc?o.mapping=Es:a===rc&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mi=class extends mo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,Nh=[.125,.215,.35,.446,.526,.582],Ui=20,Ya=new Mi,Dh=new se,$a=null,Za=0,ja=0,Di=(1+Math.sqrt(5))/2,ms=1/Di,Fh=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,Di,ms),new q(0,Di,-ms),new q(ms,0,Di),new q(-ms,0,Di),new q(Di,ms,0),new q(-Di,ms,0)],xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){$a=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,Za,ja),t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:er,format:Sn,colorSpace:In,depthBuffer:!1},i=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(r)),this._blurMaterial=J0(r,t,e)}return i}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,n,i){let a=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Dh),h.toneMapping=mi,h.autoClear=!1;let f=new Qe({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new re(new _i,f),x=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(Dh),x=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):_===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let y=this._cubeSize;Yr(i,_*y,g>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Es||t.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ya)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Fh[(i-1)%Fh.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new re(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Ui;p>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ui}`);let g=[],_=0;for(let T=0;T<Ui;++T){let O=T/x,H=Math.exp(-O*O/2);g.push(H),T===0?_+=H:T<p&&(_+=2*H)}for(let T=0;T<g.length;T++)g[T]=g[T]/_;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let M=this._sizeLods[i],w=3*M*(i>y-vs?i-y+vs:0),R=4*(this._cubeSize-M);Yr(e,w,R,3*M,2*M),l.setRenderTarget(e),l.render(d,Ya)}};function j0(s){let t=[],e=[],n=[],i=s,r=s-vs+1+Nh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-vs?l=Nh[o-s+vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,p=2,g=1,_=new Float32Array(x*m*f),y=new Float32Array(p*m*f),M=new Float32Array(g*m*f);for(let R=0;R<f;R++){let T=R%3*2/3-1,O=R>2?0:-1,H=[T,O,0,T+2/3,O,0,T+2/3,O+1,0,T,O,0,T+2/3,O+1,0,T,O+1,0];_.set(H,x*m*R),y.set(u,p*m*R);let v=[R,R,R,R,R,R];M.set(v,g*m*R)}let w=new Pe;w.setAttribute("position",new De(_,x)),w.setAttribute("uv",new De(y,p)),w.setAttribute("faceIndex",new De(M,g)),t.push(w),i>vs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(s,t,e){let n=new Yn(s,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function J0(s,t,e){let n=new Float32Array(Ui),i=new q(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Bh(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function zh(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function K0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sc||l===rc,h=l===Es||l===As;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new xo(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new xo(s));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Q0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tg(s,t,e,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,M=_.length;y<M;y+=3){let w=_[y+0],R=_[y+1],T=_[y+2];u.push(w,R,R,T,T,w)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let w=y+0,R=y+1,T=y+2;u.push(w,R,R,T,T,w)}}else return;let p=new(Mu(u)?po:fo)(u,1);p.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function eg(s,t,e,n){let i=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,m){s.drawElements(r,m,a,f*l),e.update(m,r,1)}function d(f,m,x){if(x===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,m,a,f*l,x),e.update(m,r,x)}function u(f,m,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<x;g++)this.render(f[g]/l,m[g]);else{p.multiDrawElementsWEBGL(r,m,0,a,f,0,x);let g=0;for(let _=0;_<x;_++)g+=m[_];e.update(g,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function ng(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ig(s,t){return s[0]-t[0]}function sg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function rg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new ke,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==m){let z=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",z)};x!==void 0&&x.texture.dispose();let p=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],R=0;p===!0&&(R=1),g===!0&&(R=2),_===!0&&(R=3);let T=h.attributes.position.count*R,O=1;T>t.maxTextureSize&&(O=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let H=new Float32Array(T*O*4*m),v=new ho(H,T,O,m);v.type=Rn,v.needsUpdate=!0;let b=R*4;for(let P=0;P<m;P++){let C=y[P],B=M[P],F=w[P],X=T*O*4*P;for(let V=0;V<C.count;V++){let G=V*b;p===!0&&(o.fromBufferAttribute(C,V),H[X+G+0]=o.x,H[X+G+1]=o.y,H[X+G+2]=o.z,H[X+G+3]=0),g===!0&&(o.fromBufferAttribute(B,V),H[X+G+4]=o.x,H[X+G+5]=o.y,H[X+G+6]=o.z,H[X+G+7]=0),_===!0&&(o.fromBufferAttribute(F,V),H[X+G+8]=o.x,H[X+G+9]=o.y,H[X+G+10]=o.z,H[X+G+11]=F.itemSize===4?o.w:1)}}x={count:m,texture:v,size:new Pt(T,O)},r.set(h,x),h.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let g=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(s,"morphTargetBaseInfluence",g),d.getUniforms().setValue(s,"morphTargetInfluences",u)}d.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let f=u===void 0?0:u.length,m=n[h.id];if(m===void 0||m.length!==f){m=[];for(let y=0;y<f;y++)m[y]=[y,0];n[h.id]=m}for(let y=0;y<f;y++){let M=m[y];M[0]=y,M[1]=u[y]}m.sort(sg);for(let y=0;y<8;y++)y<f&&m[y][1]?(a[y][0]=m[y][0],a[y][1]=m[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(ig);let x=h.morphAttributes.position,p=h.morphAttributes.normal,g=0;for(let y=0;y<8;y++){let M=a[y],w=M[0],R=M[1];w!==Number.MAX_SAFE_INTEGER&&R?(x&&h.getAttribute("morphTarget"+y)!==x[w]&&h.setAttribute("morphTarget"+y,x[w]),p&&h.getAttribute("morphNormal"+y)!==p[w]&&h.setAttribute("morphNormal"+y,p[w]),i[y]=R,g+=R):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),i[y]=0)}let _=h.morphTargetsRelative?1:1-g;d.getUniforms().setValue(s,"morphTargetBaseInfluence",_),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function og(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var yo=class extends on{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=fi),n===void 0&&h===Ts&&(n=zi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Eu=new on,Au=new yo(1,1);Au.compareFunction=vu;var Tu=new ho,Ru=new uc,Cu=new go,Oh=[],kh=[],Vh=new Float32Array(16),Hh=new Float32Array(9),Gh=new Float32Array(4);function Ls(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Oh[i];if(r===void 0&&(r=new Float32Array(i),Oh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Fe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Uo(s,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ag(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function ug(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Fe(e,n))return;Gh.set(n),s.uniformMatrix2fv(this.addr,!1,Gh),Ue(e,n)}}function dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Fe(e,n))return;Hh.set(n),s.uniformMatrix3fv(this.addr,!1,Hh),Ue(e,n)}}function fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Fe(e,n))return;Vh.set(n),s.uniformMatrix4fv(this.addr,!1,Vh),Ue(e,n)}}function pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function bg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Au:Eu;e.setTexture2D(t||r,i)}function wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ru,i)}function Sg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Cu,i)}function Eg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Tu,i)}function Ag(s){switch(s){case 5126:return ag;case 35664:return cg;case 35665:return lg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return vg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Tg(s,t){s.uniform1fv(this.addr,t)}function Rg(s,t){let e=Ls(t,this.size,2);s.uniform2fv(this.addr,e)}function Cg(s,t){let e=Ls(t,this.size,3);s.uniform3fv(this.addr,e)}function Pg(s,t){let e=Ls(t,this.size,4);s.uniform4fv(this.addr,e)}function Ig(s,t){let e=Ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lg(s,t){let e=Ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ng(s,t){let e=Ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Dg(s,t){s.uniform1iv(this.addr,t)}function Fg(s,t){s.uniform2iv(this.addr,t)}function Ug(s,t){s.uniform3iv(this.addr,t)}function Bg(s,t){s.uniform4iv(this.addr,t)}function zg(s,t){s.uniform1uiv(this.addr,t)}function Og(s,t){s.uniform2uiv(this.addr,t)}function kg(s,t){s.uniform3uiv(this.addr,t)}function Vg(s,t){s.uniform4uiv(this.addr,t)}function Hg(s,t,e){let n=this.cache,i=t.length,r=Uo(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Eu,r[o])}function Gg(s,t,e){let n=this.cache,i=t.length,r=Uo(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ru,r[o])}function Wg(s,t,e){let n=this.cache,i=t.length,r=Uo(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Cu,r[o])}function qg(s,t,e){let n=this.cache,i=t.length,r=Uo(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function Xg(s){switch(s){case 5126:return Tg;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Ng;case 5124:case 35670:return Dg;case 35667:case 35671:return Fg;case 35668:case 35672:return Ug;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return Og;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return qg}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function Wh(s,t){s.seq.push(t),s.map[t.id]=t}function Yg(s,t,e){let n=s.name,i=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),o=Ja.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Wh(e,c===void 0?new mc(a,s,t):new gc(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new xc(a),Wh(e,d)),e=d}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Yg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function qh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var $g=37297,Zg=0;function jg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Jg(s){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(s),n;switch(t===e?n="":t===so&&e===io?n="LinearDisplayP3ToLinearSRGB":t===io&&e===so&&(n="LinearSRGBToLinearDisplayP3"),s){case In:case Fo:return[n,"LinearTransferOETF"];case Je:case $c:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Xh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+jg(s.getShaderSource(t),o)}else return i}function Kg(s,t){let e=Jg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Qg(s,t){let e;switch(t){case ef:e="Linear";break;case nf:e="Reinhard";break;case sf:e="OptimizedCineon";break;case rf:e="ACESFilmic";break;case af:e="AgX";break;case cf:e="Neutral";break;case of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function tx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function ex(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function nx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ix(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function _s(s){return s!==""}function Yh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(s){return s.replace(sx,ox)}var rx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ox(s,t){let e=ne[t];if(e===void 0){let n=rx.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(s){return s.replace(ax,cx)}function cx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function hx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Es:case As:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ux(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function dx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function fx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function px(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lx(e),c=hx(e),h=ux(e),d=dx(e),u=fx(e),f=e.isWebGL2?"":tx(e),m=ex(e),x=nx(r),p=i.createProgram(),g,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(_s).join(`
`),g.length>0&&(g+=`
`),_=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(_s).join(`
`),_.length>0&&(_+=`
`)):(g=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),_=[f,jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ne.tonemapping_pars_fragment:"",e.toneMapping!==mi?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Kg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),o=yc(o),o=Yh(o,e),o=$h(o,e),a=yc(a),a=Yh(a,e),a=$h(a,e),o=Zh(o),a=Zh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+g+o,w=y+_+a,R=qh(i,i.VERTEX_SHADER,M),T=qh(i,i.FRAGMENT_SHADER,w);i.attachShader(p,R),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function O(z){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(p).trim(),C=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(T).trim(),F=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,R,T);else{let V=Xh(i,R,"vertex"),G=Xh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+P+`
`+V+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(C===""||B==="")&&(X=!1);X&&(z.diagnostics={runnable:F,programLog:P,vertexShader:{log:C,prefix:g},fragmentShader:{log:B,prefix:_}})}i.deleteShader(R),i.deleteShader(T),H=new Ss(i,p),v=ix(i,p)}let H;this.getUniforms=function(){return H===void 0&&O(this),H};let v;this.getAttributes=function(){return v===void 0&&O(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(p,$g)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=T,this}var mx=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _c(t),e.set(t,n)),n}},_c=class{constructor(t){this.id=mx++,this.code=t,this.usedTimes=0}};function gx(s,t,e,n,i,r,o){let a=new uo,l=new vc,c=new Set,h=[],d=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,b,z,P,C){let B=P.fog,F=C.geometry,X=v.isMeshStandardMaterial?P.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),G=V&&V.mapping===Do?V.image.height:null,ct=x[v.type];v.precision!==null&&(m=i.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=ot!==void 0?ot.length:0,vt=0;F.morphAttributes.position!==void 0&&(vt=1),F.morphAttributes.normal!==void 0&&(vt=2),F.morphAttributes.color!==void 0&&(vt=3);let tt,mt,At,Tt;if(ct){let bt=Tn[ct];tt=bt.vertexShader,mt=bt.fragmentShader}else tt=v.vertexShader,mt=v.fragmentShader,l.update(v),At=l.getVertexShaderID(v),Tt=l.getFragmentShaderID(v);let Dt=s.getRenderTarget(),Mt=C.isInstancedMesh===!0,Vt=C.isBatchedMesh===!0,Lt=!!v.map,U=!!v.matcap,ht=!!V,rt=!!v.aoMap,yt=!!v.lightMap,pt=!!v.bumpMap,It=!!v.normalMap,Nt=!!v.displacementMap,zt=!!v.emissiveMap,Kt=!!v.metalnessMap,D=!!v.roughnessMap,A=v.anisotropy>0,Q=v.clearcoat>0,K=v.iridescence>0,ut=v.sheen>0,gt=v.transmission>0,Xt=A&&!!v.anisotropyMap,Gt=Q&&!!v.clearcoatMap,wt=Q&&!!v.clearcoatNormalMap,St=Q&&!!v.clearcoatRoughnessMap,Yt=K&&!!v.iridescenceMap,_t=K&&!!v.iridescenceThicknessMap,ge=ut&&!!v.sheenColorMap,Zt=ut&&!!v.sheenRoughnessMap,Wt=!!v.specularMap,Ht=!!v.specularColorMap,kt=!!v.specularIntensityMap,te=gt&&!!v.transmissionMap,jt=gt&&!!v.thicknessMap,he=!!v.gradientMap,W=!!v.alphaMap,Rt=v.alphaTest>0,I=!!v.alphaHash,Y=!!v.extensions,J=mi;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(J=s.toneMapping);let at={isWebGL2:d,shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:mt,defines:v.defines,customVertexShaderID:At,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Vt,instancing:Mt,instancingColor:Mt&&C.instanceColor!==null,instancingMorph:Mt&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:In,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:U,envMap:ht,envMapMode:ht&&V.mapping,envMapCubeUVHeight:G,aoMap:rt,lightMap:yt,bumpMap:pt,normalMap:It,displacementMap:f&&Nt,emissiveMap:zt,normalMapObjectSpace:It&&v.normalMapType===yf,normalMapTangentSpace:It&&v.normalMapType===yu,metalnessMap:Kt,roughnessMap:D,anisotropy:A,anisotropyMap:Xt,clearcoat:Q,clearcoatMap:Gt,clearcoatNormalMap:wt,clearcoatRoughnessMap:St,iridescence:K,iridescenceMap:Yt,iridescenceThicknessMap:_t,sheen:ut,sheenColorMap:ge,sheenRoughnessMap:Zt,specularMap:Wt,specularColorMap:Ht,specularIntensityMap:kt,transmission:gt,transmissionMap:te,thicknessMap:jt,gradientMap:he,opaque:v.transparent===!1&&v.blending===bs&&v.alphaToCoverage===!1,alphaMap:W,alphaTest:Rt,alphaHash:I,combine:v.combine,mapUv:Lt&&p(v.map.channel),aoMapUv:rt&&p(v.aoMap.channel),lightMapUv:yt&&p(v.lightMap.channel),bumpMapUv:pt&&p(v.bumpMap.channel),normalMapUv:It&&p(v.normalMap.channel),displacementMapUv:Nt&&p(v.displacementMap.channel),emissiveMapUv:zt&&p(v.emissiveMap.channel),metalnessMapUv:Kt&&p(v.metalnessMap.channel),roughnessMapUv:D&&p(v.roughnessMap.channel),anisotropyMapUv:Xt&&p(v.anisotropyMap.channel),clearcoatMapUv:Gt&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:wt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&p(v.sheenRoughnessMap.channel),specularMapUv:Wt&&p(v.specularMap.channel),specularColorMapUv:Ht&&p(v.specularColorMap.channel),specularIntensityMapUv:kt&&p(v.specularIntensityMap.channel),transmissionMapUv:te&&p(v.transmissionMap.channel),thicknessMapUv:jt&&p(v.thicknessMap.channel),alphaMapUv:W&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(It||A),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Lt||W),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:J,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===xe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ke,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Y&&v.extensions.derivatives===!0,extensionFragDepth:Y&&v.extensions.fragDepth===!0,extensionDrawBuffers:Y&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Y&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Y&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Y&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)b.push(z),b.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(y(b,v),M(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function y(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.instancingMorph&&a.enable(4),b.matcap&&a.enable(5),b.envMap&&a.enable(6),b.normalMapObjectSpace&&a.enable(7),b.normalMapTangentSpace&&a.enable(8),b.clearcoat&&a.enable(9),b.iridescence&&a.enable(10),b.alphaTest&&a.enable(11),b.vertexColors&&a.enable(12),b.vertexAlphas&&a.enable(13),b.vertexUv1s&&a.enable(14),b.vertexUv2s&&a.enable(15),b.vertexUv3s&&a.enable(16),b.vertexTangents&&a.enable(17),b.anisotropy&&a.enable(18),b.alphaHash&&a.enable(19),b.batching&&a.enable(20),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),v.push(a.mask)}function w(v){let b=x[v.type],z;if(b){let P=Tn[b];z=ip.clone(P.uniforms)}else z=v.uniforms;return z}function R(v,b){let z;for(let P=0,C=h.length;P<C;P++){let B=h[P];if(B.cacheKey===b){z=B,++z.usedTimes;break}}return z===void 0&&(z=new px(s,b,v,r),h.push(z)),z}function T(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function O(v){l.remove(v)}function H(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:w,acquireProgram:R,releaseProgram:T,releaseShaderCache:O,programs:h,dispose:H}}function xx(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function yx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Jh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Kh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,m,x,p){let g=s[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:p},s[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=x,g.group=p),t++,g}function a(d,u,f,m,x,p){let g=o(d,u,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(d,u,f,m,x,p){let g=o(d,u,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||yx),n.length>1&&n.sort(u||Jh),i.length>1&&i.sort(u||Jh)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function vx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Kh,s.set(n,[o])):i>=r.length?(o=new Kh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function _x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new se};break;case"SpotLight":e={position:new q,direction:new q,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function Mx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var bx=0;function Sx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ex(s,t){let e=new _x,n=Mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new q);let r=new q,o=new Me,a=new Me;function l(h,d){let u=0,f=0,m=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let x=0,p=0,g=0,_=0,y=0,M=0,w=0,R=0,T=0,O=0,H=0;h.sort(Sx);let v=d===!0?Math.PI:1;for(let z=0,P=h.length;z<P;z++){let C=h[z],B=C.color,F=C.intensity,X=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=B.r*F*v,f+=B.g*F*v,m+=B.b*F*v;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],F);H++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity*v),C.castShadow){let ct=C.shadow,ot=n.get(C);ot.shadowBias=ct.bias,ot.shadowNormalBias=ct.normalBias,ot.shadowRadius=ct.radius,ot.shadowMapSize=ct.mapSize,i.directionalShadow[x]=ot,i.directionalShadowMap[x]=V,i.directionalShadowMatrix[x]=C.shadow.matrix,M++}i.directional[x]=G,x++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(B).multiplyScalar(F*v),G.distance=X,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[g]=G;let ct=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,ct.updateMatrices(C),C.castShadow&&O++),i.spotLightMatrix[g]=ct.matrix,C.castShadow){let ot=n.get(C);ot.shadowBias=ct.bias,ot.shadowNormalBias=ct.normalBias,ot.shadowRadius=ct.radius,ot.shadowMapSize=ct.mapSize,i.spotShadow[g]=ot,i.spotShadowMap[g]=V,R++}g++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(B).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=G,_++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity*v),G.distance=C.distance,G.decay=C.decay,C.castShadow){let ct=C.shadow,ot=n.get(C);ot.shadowBias=ct.bias,ot.shadowNormalBias=ct.normalBias,ot.shadowRadius=ct.radius,ot.shadowMapSize=ct.mapSize,ot.shadowCameraNear=ct.camera.near,ot.shadowCameraFar=ct.camera.far,i.pointShadow[p]=ot,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=C.shadow.matrix,w++}i.point[p]=G,p++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(F*v),G.groundColor.copy(C.groundColor).multiplyScalar(F*v),i.hemi[y]=G,y++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=m;let b=i.hash;(b.directionalLength!==x||b.pointLength!==p||b.spotLength!==g||b.rectAreaLength!==_||b.hemiLength!==y||b.numDirectionalShadows!==M||b.numPointShadows!==w||b.numSpotShadows!==R||b.numSpotMaps!==T||b.numLightProbes!==H)&&(i.directional.length=x,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=R+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=H,b.directionalLength=x,b.pointLength=p,b.spotLength=g,b.rectAreaLength=_,b.hemiLength=y,b.numDirectionalShadows=M,b.numPointShadows=w,b.numSpotShadows=R,b.numSpotMaps=T,b.numLightProbes=H,i.version=bx++)}function c(h,d){let u=0,f=0,m=0,x=0,p=0,g=d.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:i}}function Qh(s,t){let e=new Ex(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ax(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Qh(s,t),e.set(r,[l])):o>=a.length?(l=new Qh(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var Mc=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Cx(s,t,e){let n=new ir,i=new Pt,r=new Pt,o=new ke,a=new Mc({depthPacking:xf}),l=new bc,c={},h=e.maxTextureSize,d={[xi]:rn,[rn]:xi,[Ke]:Ke},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Tx,fragmentShader:Rx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let g=this.type;this.render=function(R,T,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let H=s.getRenderTarget(),v=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),z=s.state;z.setBlending(pi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=g!==Wn&&this.type===Wn,C=g===Wn&&this.type!==Wn;for(let B=0,F=R.length;B<F;B++){let X=R[B],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let G=V.getFrameExtents();if(i.multiply(G),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/G.x),i.x=r.x*G.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/G.y),i.y=r.y*G.y,V.mapSize.y=r.y)),V.map===null||P===!0||C===!0){let ot=this.type!==Wn?{minFilter:Ve,magFilter:Ve}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(i.x,i.y,ot),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ct=V.getViewportCount();for(let ot=0;ot<ct;ot++){let lt=V.getViewport(ot);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),z.viewport(o),V.updateMatrices(X,ot),n=V.getFrustum(),M(T,O,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Wn&&_(V,O),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(H,v,b)};function _(R,T){let O=t.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Yn(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(T,null,O,u,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(T,null,O,f,x,null)}function y(R,T,O,H){let v=null,b=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)v=b;else if(v=O.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let z=v.uuid,P=T.uuid,C=c[z];C===void 0&&(C={},c[z]=C);let B=C[P];B===void 0&&(B=v.clone(),C[P]=B,T.addEventListener("dispose",w)),v=B}if(v.visible=T.visible,v.wireframe=T.wireframe,H===Wn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,O.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=s.properties.get(v);z.light=O}return v}function M(R,T,O,H,v){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let P=t.update(R),C=R.material;if(Array.isArray(C)){let B=P.groups;for(let F=0,X=B.length;F<X;F++){let V=B[F],G=C[V.materialIndex];if(G&&G.visible){let ct=y(R,G,H,v);R.onBeforeShadow(s,R,T,O,P,ct,V),s.renderBufferDirect(O,null,P,ct,R,V),R.onAfterShadow(s,R,T,O,P,ct,V)}}}else if(C.visible){let B=y(R,C,H,v);R.onBeforeShadow(s,R,T,O,P,B,null),s.renderBufferDirect(O,null,P,B,R,null),R.onAfterShadow(s,R,T,O,P,B,null)}}let z=R.children;for(let P=0,C=z.length;P<C;P++)M(z[P],T,O,H,v)}function w(R){R.target.removeEventListener("dispose",w);for(let O in c){let H=c[O],v=R.target.uuid;v in H&&(H[v].dispose(),delete H[v])}}}function Px(s,t,e){let n=e.isWebGL2;function i(){let W=!1,Rt=new ke,I=null,Y=new ke(0,0,0,0);return{setMask:function(J){I!==J&&!W&&(s.colorMask(J,J,J,J),I=J)},setLocked:function(J){W=J},setClear:function(J,at,bt,it,S){S===!0&&(J*=it,at*=it,bt*=it),Rt.set(J,at,bt,it),Y.equals(Rt)===!1&&(s.clearColor(J,at,bt,it),Y.copy(Rt))},reset:function(){W=!1,I=null,Y.set(-1,0,0,0)}}}function r(){let W=!1,Rt=null,I=null,Y=null;return{setTest:function(J){J?Mt(s.DEPTH_TEST):Vt(s.DEPTH_TEST)},setMask:function(J){Rt!==J&&!W&&(s.depthMask(J),Rt=J)},setFunc:function(J){if(I!==J){switch(J){case Xd:s.depthFunc(s.NEVER);break;case Yd:s.depthFunc(s.ALWAYS);break;case $d:s.depthFunc(s.LESS);break;case Qr:s.depthFunc(s.LEQUAL);break;case Zd:s.depthFunc(s.EQUAL);break;case jd:s.depthFunc(s.GEQUAL);break;case Jd:s.depthFunc(s.GREATER);break;case Kd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}I=J}},setLocked:function(J){W=J},setClear:function(J){Y!==J&&(s.clearDepth(J),Y=J)},reset:function(){W=!1,Rt=null,I=null,Y=null}}}function o(){let W=!1,Rt=null,I=null,Y=null,J=null,at=null,bt=null,it=null,S=null;return{setTest:function(N){W||(N?Mt(s.STENCIL_TEST):Vt(s.STENCIL_TEST))},setMask:function(N){Rt!==N&&!W&&(s.stencilMask(N),Rt=N)},setFunc:function(N,k,$){(I!==N||Y!==k||J!==$)&&(s.stencilFunc(N,k,$),I=N,Y=k,J=$)},setOp:function(N,k,$){(at!==N||bt!==k||it!==$)&&(s.stencilOp(N,k,$),at=N,bt=k,it=$)},setLocked:function(N){W=N},setClear:function(N){S!==N&&(s.clearStencil(N),S=N)},reset:function(){W=!1,Rt=null,I=null,Y=null,J=null,at=null,bt=null,it=null,S=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,d=new WeakMap,u={},f={},m=new WeakMap,x=[],p=null,g=!1,_=null,y=null,M=null,w=null,R=null,T=null,O=null,H=new se(0,0,0),v=0,b=!1,z=null,P=null,C=null,B=null,F=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,ct=s.getParameter(s.VERSION);ct.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ct)[1]),V=G>=1):ct.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),V=G>=2);let ot=null,lt={},vt=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),mt=new ke().fromArray(vt),At=new ke().fromArray(tt);function Tt(W,Rt,I,Y){let J=new Uint8Array(4),at=s.createTexture();s.bindTexture(W,at),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let bt=0;bt<I;bt++)n&&(W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY)?s.texImage3D(Rt,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(Rt+bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return at}let Dt={};Dt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Dt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Mt(s.DEPTH_TEST),l.setFunc(Qr),Nt(!1),zt(Pl),Mt(s.CULL_FACE),pt(pi);function Mt(W){u[W]!==!0&&(s.enable(W),u[W]=!0)}function Vt(W){u[W]!==!1&&(s.disable(W),u[W]=!1)}function Lt(W,Rt){return f[W]!==Rt?(s.bindFramebuffer(W,Rt),f[W]=Rt,n&&(W===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Rt),W===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Rt)),!0):!1}function U(W,Rt){let I=x,Y=!1;if(W){I=m.get(Rt),I===void 0&&(I=[],m.set(Rt,I));let J=W.textures;if(I.length!==J.length||I[0]!==s.COLOR_ATTACHMENT0){for(let at=0,bt=J.length;at<bt;at++)I[at]=s.COLOR_ATTACHMENT0+at;I.length=J.length,Y=!0}}else I[0]!==s.BACK&&(I[0]=s.BACK,Y=!0);if(Y)if(e.isWebGL2)s.drawBuffers(I);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(I);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ht(W){return p!==W?(s.useProgram(W),p=W,!0):!1}let rt={[Fi]:s.FUNC_ADD,[Id]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};if(n)rt[Dl]=s.MIN,rt[Fl]=s.MAX;else{let W=t.get("EXT_blend_minmax");W!==null&&(rt[Dl]=W.MIN_EXT,rt[Fl]=W.MAX_EXT)}let yt={[Nd]:s.ZERO,[Dd]:s.ONE,[Fd]:s.SRC_COLOR,[nc]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[Od]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[Ud]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[zd]:s.ONE_MINUS_DST_ALPHA,[Hd]:s.CONSTANT_COLOR,[Gd]:s.ONE_MINUS_CONSTANT_COLOR,[Wd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function pt(W,Rt,I,Y,J,at,bt,it,S,N){if(W===pi){g===!0&&(Vt(s.BLEND),g=!1);return}if(g===!1&&(Mt(s.BLEND),g=!0),W!==Pd){if(W!==_||N!==b){if((y!==Fi||R!==Fi)&&(s.blendEquation(s.FUNC_ADD),y=Fi,R=Fi),N)switch(W){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Il:s.blendFunc(s.ONE,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Il:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,w=null,T=null,O=null,H.set(0,0,0),v=0,_=W,b=N}return}J=J||Rt,at=at||I,bt=bt||Y,(Rt!==y||J!==R)&&(s.blendEquationSeparate(rt[Rt],rt[J]),y=Rt,R=J),(I!==M||Y!==w||at!==T||bt!==O)&&(s.blendFuncSeparate(yt[I],yt[Y],yt[at],yt[bt]),M=I,w=Y,T=at,O=bt),(it.equals(H)===!1||S!==v)&&(s.blendColor(it.r,it.g,it.b,S),H.copy(it),v=S),_=W,b=!1}function It(W,Rt){W.side===Ke?Vt(s.CULL_FACE):Mt(s.CULL_FACE);let I=W.side===rn;Rt&&(I=!I),Nt(I),W.blending===bs&&W.transparent===!1?pt(pi):pt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),l.setFunc(W.depthFunc),l.setTest(W.depthTest),l.setMask(W.depthWrite),a.setMask(W.colorWrite);let Y=W.stencilWrite;c.setTest(Y),Y&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),D(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):Vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(W){z!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),z=W)}function zt(W){W!==Td?(Mt(s.CULL_FACE),W!==P&&(W===Pl?s.cullFace(s.BACK):W===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Vt(s.CULL_FACE),P=W}function Kt(W){W!==C&&(V&&s.lineWidth(W),C=W)}function D(W,Rt,I){W?(Mt(s.POLYGON_OFFSET_FILL),(B!==Rt||F!==I)&&(s.polygonOffset(Rt,I),B=Rt,F=I)):Vt(s.POLYGON_OFFSET_FILL)}function A(W){W?Mt(s.SCISSOR_TEST):Vt(s.SCISSOR_TEST)}function Q(W){W===void 0&&(W=s.TEXTURE0+X-1),ot!==W&&(s.activeTexture(W),ot=W)}function K(W,Rt,I){I===void 0&&(ot===null?I=s.TEXTURE0+X-1:I=ot);let Y=lt[I];Y===void 0&&(Y={type:void 0,texture:void 0},lt[I]=Y),(Y.type!==W||Y.texture!==Rt)&&(ot!==I&&(s.activeTexture(I),ot=I),s.bindTexture(W,Rt||Dt[W]),Y.type=W,Y.texture=Rt)}function ut(){let W=lt[ot];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function gt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(W){mt.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),mt.copy(W))}function kt(W){At.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),At.copy(W))}function te(W,Rt){let I=d.get(Rt);I===void 0&&(I=new WeakMap,d.set(Rt,I));let Y=I.get(W);Y===void 0&&(Y=s.getUniformBlockIndex(Rt,W.name),I.set(W,Y))}function jt(W,Rt){let Y=d.get(Rt).get(W);h.get(Rt)!==Y&&(s.uniformBlockBinding(Rt,Y,W.__bindingPointIndex),h.set(Rt,Y))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ot=null,lt={},f={},m=new WeakMap,x=[],p=null,g=!1,_=null,y=null,M=null,w=null,R=null,T=null,O=null,H=new se(0,0,0),v=0,b=!1,z=null,P=null,C=null,B=null,F=null,mt.set(0,0,s.canvas.width,s.canvas.height),At.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Mt,disable:Vt,bindFramebuffer:Lt,drawBuffers:U,useProgram:ht,setBlending:pt,setMaterial:It,setFlipSided:Nt,setCullFace:zt,setLineWidth:Kt,setPolygonOffset:D,setScissorTest:A,activeTexture:Q,bindTexture:K,unbindTexture:ut,compressedTexImage2D:gt,compressedTexImage3D:Xt,texImage2D:Zt,texImage3D:Wt,updateUBOMapping:te,uniformBlockBinding:jt,texStorage2D:_t,texStorage3D:ge,texSubImage2D:Gt,texSubImage3D:wt,compressedTexSubImage2D:St,compressedTexSubImage3D:Yt,scissor:Ht,viewport:kt,reset:he}}function Ix(s,t,e,n,i,r,o){let a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pt,d=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(D){}function x(D,A){return m?new OffscreenCanvas(D,A):ao("canvas")}function p(D,A,Q,K){let ut=1,gt=Kt(D);if((gt.width>K||gt.height>K)&&(ut=K/Math.max(gt.width,gt.height)),ut<1||A===!0)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let Xt=A?oo:Math.floor,Gt=Xt(ut*gt.width),wt=Xt(ut*gt.height);u===void 0&&(u=x(Gt,wt));let St=Q?x(Gt,wt):u;return St.width=Gt,St.height=wt,St.getContext("2d").drawImage(D,0,0,Gt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Gt+"x"+wt+")."),St}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),D;return D}function g(D){let A=Kt(D);return lc(A.width)&&lc(A.height)}function _(D){return a?!1:D.wrapS!==wn||D.wrapT!==wn||D.minFilter!==Ve&&D.minFilter!==Ne}function y(D,A){return D.generateMipmaps&&A&&D.minFilter!==Ve&&D.minFilter!==Ne}function M(D){s.generateMipmap(D)}function w(D,A,Q,K,ut=!1){if(a===!1)return A;if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let gt=A;if(A===s.RED&&(Q===s.FLOAT&&(gt=s.R32F),Q===s.HALF_FLOAT&&(gt=s.R16F),Q===s.UNSIGNED_BYTE&&(gt=s.R8)),A===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(gt=s.R8UI),Q===s.UNSIGNED_SHORT&&(gt=s.R16UI),Q===s.UNSIGNED_INT&&(gt=s.R32UI),Q===s.BYTE&&(gt=s.R8I),Q===s.SHORT&&(gt=s.R16I),Q===s.INT&&(gt=s.R32I)),A===s.RG&&(Q===s.FLOAT&&(gt=s.RG32F),Q===s.HALF_FLOAT&&(gt=s.RG16F),Q===s.UNSIGNED_BYTE&&(gt=s.RG8)),A===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(gt=s.RG8UI),Q===s.UNSIGNED_SHORT&&(gt=s.RG16UI),Q===s.UNSIGNED_INT&&(gt=s.RG32UI),Q===s.BYTE&&(gt=s.RG8I),Q===s.SHORT&&(gt=s.RG16I),Q===s.INT&&(gt=s.RG32I)),A===s.RGBA){let Xt=ut?no:de.getTransfer(K);Q===s.FLOAT&&(gt=s.RGBA32F),Q===s.HALF_FLOAT&&(gt=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(gt=Xt===xe?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(gt=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(gt=s.RGB5_A1)}return(gt===s.R16F||gt===s.R32F||gt===s.RG16F||gt===s.RG32F||gt===s.RGBA16F||gt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function R(D,A,Q){return y(D,Q)===!0||D.isFramebufferTexture&&D.minFilter!==Ve&&D.minFilter!==Ne?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){return D===Ve||D===Ul||D===Hs?s.NEAREST:s.LINEAR}function O(D){let A=D.target;A.removeEventListener("dispose",O),v(A),A.isVideoTexture&&d.delete(A)}function H(D){let A=D.target;A.removeEventListener("dispose",H),z(A)}function v(D){let A=n.get(D);if(A.__webglInit===void 0)return;let Q=D.source,K=f.get(Q);if(K){let ut=K[A.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(D),Object.keys(K).length===0&&f.delete(Q)}n.remove(D)}function b(D){let A=n.get(D);s.deleteTexture(A.__webglTexture);let Q=D.source,K=f.get(Q);delete K[A.__cacheKey],o.memory.textures--}function z(D){let A=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ut=0;ut<A.__webglFramebuffer[K].length;ut++)s.deleteFramebuffer(A.__webglFramebuffer[K][ut]);else s.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)s.deleteFramebuffer(A.__webglFramebuffer[K]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Q=D.textures;for(let K=0,ut=Q.length;K<ut;K++){let gt=n.get(Q[K]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(Q[K])}n.remove(D)}let P=0;function C(){P=0}function B(){let D=P;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),P+=1,D}function F(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function X(D,A){let Q=n.get(D);if(D.isVideoTexture&&Nt(D),D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){let K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{At(Q,D,A);return}}e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+A)}function V(D,A){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){At(Q,D,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+A)}function G(D,A){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){At(Q,D,A);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+A)}function ct(D,A){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){Tt(Q,D,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+A)}let ot={[oc]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[ac]:s.MIRRORED_REPEAT},lt={[Ve]:s.NEAREST,[Ul]:s.NEAREST_MIPMAP_NEAREST,[Hs]:s.NEAREST_MIPMAP_LINEAR,[Ne]:s.LINEAR,[Ma]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},vt={[vf]:s.NEVER,[Ef]:s.ALWAYS,[_f]:s.LESS,[vu]:s.LEQUAL,[Mf]:s.EQUAL,[Sf]:s.GEQUAL,[bf]:s.GREATER,[wf]:s.NOTEQUAL};function tt(D,A,Q){if(A.type===Rn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ne||A.magFilter===Ma||A.magFilter===Hs||A.magFilter===Bi||A.minFilter===Ne||A.minFilter===Ma||A.minFilter===Hs||A.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(s.texParameteri(D,s.TEXTURE_WRAP_S,ot[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ot[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ot[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,lt[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,lt[A.minFilter])):(s.texParameteri(D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(A.wrapS!==wn||A.wrapT!==wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(D,s.TEXTURE_MAG_FILTER,T(A.magFilter)),s.texParameteri(D,s.TEXTURE_MIN_FILTER,T(A.minFilter)),A.minFilter!==Ve&&A.minFilter!==Ne&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ve||A.minFilter!==Hs&&A.minFilter!==Bi||A.type===Rn&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===er&&t.has("OES_texture_half_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function mt(D,A){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",O));let K=A.source,ut=f.get(K);ut===void 0&&(ut={},f.set(K,ut));let gt=F(A);if(gt!==D.__cacheKey){ut[gt]===void 0&&(ut[gt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ut[gt].usedTimes++;let Xt=ut[D.__cacheKey];Xt!==void 0&&(ut[D.__cacheKey].usedTimes--,Xt.usedTimes===0&&b(A)),D.__cacheKey=gt,D.__webglTexture=ut[gt].texture}return Q}function At(D,A,Q){let K=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=s.TEXTURE_3D);let ut=mt(D,A),gt=A.source;e.bindTexture(K,D.__webglTexture,s.TEXTURE0+Q);let Xt=n.get(gt);if(gt.version!==Xt.__version||ut===!0){e.activeTexture(s.TEXTURE0+Q);let Gt=de.getPrimaries(de.workingColorSpace),wt=A.colorSpace===di?null:de.getPrimaries(A.colorSpace),St=A.colorSpace===di||Gt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Yt=_(A)&&g(A.image)===!1,_t=p(A.image,Yt,!1,i.maxTextureSize);_t=zt(A,_t);let ge=g(_t)||a,Zt=r.convert(A.format,A.colorSpace),Wt=r.convert(A.type),Ht=w(A.internalFormat,Zt,Wt,A.colorSpace,A.isVideoTexture);tt(K,A,ge);let kt,te=A.mipmaps,jt=a&&A.isVideoTexture!==!0&&Ht!==xu,he=Xt.__version===void 0||ut===!0,W=gt.dataReady,Rt=R(A,_t,ge);if(A.isDepthTexture)Ht=s.DEPTH_COMPONENT,a?A.type===Rn?Ht=s.DEPTH_COMPONENT32F:A.type===fi?Ht=s.DEPTH_COMPONENT24:A.type===zi?Ht=s.DEPTH24_STENCIL8:Ht=s.DEPTH_COMPONENT16:A.type===Rn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Oi&&Ht===s.DEPTH_COMPONENT&&A.type!==Yc&&A.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=fi,Wt=r.convert(A.type)),A.format===Ts&&Ht===s.DEPTH_COMPONENT&&(Ht=s.DEPTH_STENCIL,A.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=zi,Wt=r.convert(A.type))),he&&(jt?e.texStorage2D(s.TEXTURE_2D,1,Ht,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,Ht,_t.width,_t.height,0,Zt,Wt,null));else if(A.isDataTexture)if(te.length>0&&ge){jt&&he&&e.texStorage2D(s.TEXTURE_2D,Rt,Ht,te[0].width,te[0].height);for(let I=0,Y=te.length;I<Y;I++)kt=te[I],jt?W&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,kt.width,kt.height,Zt,Wt,kt.data):e.texImage2D(s.TEXTURE_2D,I,Ht,kt.width,kt.height,0,Zt,Wt,kt.data);A.generateMipmaps=!1}else jt?(he&&e.texStorage2D(s.TEXTURE_2D,Rt,Ht,_t.width,_t.height),W&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t.width,_t.height,Zt,Wt,_t.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,_t.width,_t.height,0,Zt,Wt,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){jt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,Ht,te[0].width,te[0].height,_t.depth);for(let I=0,Y=te.length;I<Y;I++)kt=te[I],A.format!==Sn?Zt!==null?jt?W&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,0,kt.width,kt.height,_t.depth,Zt,kt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,I,Ht,kt.width,kt.height,_t.depth,0,kt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?W&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,0,kt.width,kt.height,_t.depth,Zt,Wt,kt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,I,Ht,kt.width,kt.height,_t.depth,0,Zt,Wt,kt.data)}else{jt&&he&&e.texStorage2D(s.TEXTURE_2D,Rt,Ht,te[0].width,te[0].height);for(let I=0,Y=te.length;I<Y;I++)kt=te[I],A.format!==Sn?Zt!==null?jt?W&&e.compressedTexSubImage2D(s.TEXTURE_2D,I,0,0,kt.width,kt.height,Zt,kt.data):e.compressedTexImage2D(s.TEXTURE_2D,I,Ht,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?W&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,kt.width,kt.height,Zt,Wt,kt.data):e.texImage2D(s.TEXTURE_2D,I,Ht,kt.width,kt.height,0,Zt,Wt,kt.data)}else if(A.isDataArrayTexture)jt?(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,Ht,_t.width,_t.height,_t.depth),W&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Zt,Wt,_t.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,_t.width,_t.height,_t.depth,0,Zt,Wt,_t.data);else if(A.isData3DTexture)jt?(he&&e.texStorage3D(s.TEXTURE_3D,Rt,Ht,_t.width,_t.height,_t.depth),W&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Zt,Wt,_t.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,_t.width,_t.height,_t.depth,0,Zt,Wt,_t.data);else if(A.isFramebufferTexture){if(he)if(jt)e.texStorage2D(s.TEXTURE_2D,Rt,Ht,_t.width,_t.height);else{let I=_t.width,Y=_t.height;for(let J=0;J<Rt;J++)e.texImage2D(s.TEXTURE_2D,J,Ht,I,Y,0,Zt,Wt,null),I>>=1,Y>>=1}}else if(te.length>0&&ge){if(jt&&he){let I=Kt(te[0]);e.texStorage2D(s.TEXTURE_2D,Rt,Ht,I.width,I.height)}for(let I=0,Y=te.length;I<Y;I++)kt=te[I],jt?W&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,Zt,Wt,kt):e.texImage2D(s.TEXTURE_2D,I,Ht,Zt,Wt,kt);A.generateMipmaps=!1}else if(jt){if(he){let I=Kt(_t);e.texStorage2D(s.TEXTURE_2D,Rt,Ht,I.width,I.height)}W&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Zt,Wt,_t)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Zt,Wt,_t);y(A,ge)&&M(K),Xt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Tt(D,A,Q){if(A.image.length!==6)return;let K=mt(D,A),ut=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Q);let gt=n.get(ut);if(ut.version!==gt.__version||K===!0){e.activeTexture(s.TEXTURE0+Q);let Xt=de.getPrimaries(de.workingColorSpace),Gt=A.colorSpace===di?null:de.getPrimaries(A.colorSpace),wt=A.colorSpace===di||Xt===Gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,Yt=A.image[0]&&A.image[0].isDataTexture,_t=[];for(let I=0;I<6;I++)!St&&!Yt?_t[I]=p(A.image[I],!1,!0,i.maxCubemapSize):_t[I]=Yt?A.image[I].image:A.image[I],_t[I]=zt(A,_t[I]);let ge=_t[0],Zt=g(ge)||a,Wt=r.convert(A.format,A.colorSpace),Ht=r.convert(A.type),kt=w(A.internalFormat,Wt,Ht,A.colorSpace),te=a&&A.isVideoTexture!==!0,jt=gt.__version===void 0||K===!0,he=ut.dataReady,W=R(A,ge,Zt);tt(s.TEXTURE_CUBE_MAP,A,Zt);let Rt;if(St){te&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,W,kt,ge.width,ge.height);for(let I=0;I<6;I++){Rt=_t[I].mipmaps;for(let Y=0;Y<Rt.length;Y++){let J=Rt[Y];A.format!==Sn?Wt!==null?te?he&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y,0,0,J.width,J.height,Wt,J.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y,kt,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y,0,0,J.width,J.height,Wt,Ht,J.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y,kt,J.width,J.height,0,Wt,Ht,J.data)}}}else{if(Rt=A.mipmaps,te&&jt){Rt.length>0&&W++;let I=Kt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,W,kt,I.width,I.height)}for(let I=0;I<6;I++)if(Yt){te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,_t[I].width,_t[I].height,Wt,Ht,_t[I].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,kt,_t[I].width,_t[I].height,0,Wt,Ht,_t[I].data);for(let Y=0;Y<Rt.length;Y++){let at=Rt[Y].image[I].image;te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y+1,0,0,at.width,at.height,Wt,Ht,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y+1,kt,at.width,at.height,0,Wt,Ht,at.data)}}else{te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,Wt,Ht,_t[I]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,kt,Wt,Ht,_t[I]);for(let Y=0;Y<Rt.length;Y++){let J=Rt[Y];te?he&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y+1,0,0,Wt,Ht,J.image[I]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y+1,kt,Wt,Ht,J.image[I])}}}y(A,Zt)&&M(s.TEXTURE_CUBE_MAP),gt.__version=ut.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Dt(D,A,Q,K,ut,gt){let Xt=r.convert(Q.format,Q.colorSpace),Gt=r.convert(Q.type),wt=w(Q.internalFormat,Xt,Gt,Q.colorSpace);if(!n.get(A).__hasExternalTextures){let Yt=Math.max(1,A.width>>gt),_t=Math.max(1,A.height>>gt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,gt,wt,Yt,_t,A.depth,0,Xt,Gt,null):e.texImage2D(ut,gt,wt,Yt,_t,0,Xt,Gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),It(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ut,n.get(Q).__webglTexture,0,pt(A)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ut,n.get(Q).__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(D,A,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer&&!A.stencilBuffer){let K=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Q||It(A)){let ut=A.depthTexture;ut&&ut.isDepthTexture&&(ut.type===Rn?K=s.DEPTH_COMPONENT32F:ut.type===fi&&(K=s.DEPTH_COMPONENT24));let gt=pt(A);It(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,K,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,K,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,D)}else if(A.depthBuffer&&A.stencilBuffer){let K=pt(A);Q&&It(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,A.width,A.height):It(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,D)}else{let K=A.textures;for(let ut=0;ut<K.length;ut++){let gt=K[ut],Xt=r.convert(gt.format,gt.colorSpace),Gt=r.convert(gt.type),wt=w(gt.internalFormat,Xt,Gt,gt.colorSpace),St=pt(A);Q&&It(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,wt,A.width,A.height):It(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,wt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,wt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Vt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let K=n.get(A.depthTexture).__webglTexture,ut=pt(A);if(A.depthTexture.format===Oi)It(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(A.depthTexture.format===Ts)It(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Lt(D){let A=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Vt(A.__webglFramebuffer,D)}else if(Q){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]=s.createRenderbuffer(),Mt(A.__webglDepthbuffer[K],D,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),Mt(A.__webglDepthbuffer,D,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function U(D,A,Q){let K=n.get(D);A!==void 0&&Dt(K.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Lt(D)}function ht(D){let A=D.texture,Q=n.get(D),K=n.get(A);D.addEventListener("dispose",H);let ut=D.textures,gt=D.isWebGLCubeRenderTarget===!0,Xt=ut.length>1,Gt=g(D)||a;if(Xt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=A.version,o.memory.textures++),gt){Q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(a&&A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[wt]=[];for(let St=0;St<A.mipmaps.length;St++)Q.__webglFramebuffer[wt][St]=s.createFramebuffer()}else Q.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let wt=0;wt<A.mipmaps.length;wt++)Q.__webglFramebuffer[wt]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Xt)if(i.drawBuffers)for(let wt=0,St=ut.length;wt<St;wt++){let Yt=n.get(ut[wt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&It(D)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let wt=0;wt<ut.length;wt++){let St=ut[wt];Q.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[wt]);let Yt=r.convert(St.format,St.colorSpace),_t=r.convert(St.type),ge=w(St.internalFormat,Yt,_t,St.colorSpace,D.isXRRenderTarget===!0),Zt=pt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,ge,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Q.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(Q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),tt(s.TEXTURE_CUBE_MAP,A,Gt);for(let wt=0;wt<6;wt++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)Dt(Q.__webglFramebuffer[wt][St],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,St);else Dt(Q.__webglFramebuffer[wt],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(A,Gt)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let wt=0,St=ut.length;wt<St;wt++){let Yt=ut[wt],_t=n.get(Yt);e.bindTexture(s.TEXTURE_2D,_t.__webglTexture),tt(s.TEXTURE_2D,Yt,Gt),Dt(Q.__webglFramebuffer,D,Yt,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),y(Yt,Gt)&&M(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?wt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(wt,K.__webglTexture),tt(wt,A,Gt),a&&A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)Dt(Q.__webglFramebuffer[St],D,A,s.COLOR_ATTACHMENT0,wt,St);else Dt(Q.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,wt,0);y(A,Gt)&&M(wt),e.unbindTexture()}D.depthBuffer&&Lt(D)}function rt(D){let A=g(D)||a,Q=D.textures;for(let K=0,ut=Q.length;K<ut;K++){let gt=Q[K];if(y(gt,A)){let Xt=D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Gt=n.get(gt).__webglTexture;e.bindTexture(Xt,Gt),M(Xt),e.unbindTexture()}}}function yt(D){if(a&&D.samples>0&&It(D)===!1){let A=D.textures,Q=D.width,K=D.height,ut=s.COLOR_BUFFER_BIT,gt=[],Xt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Gt=n.get(D),wt=A.length>1;if(wt)for(let St=0;St<A.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let St=0;St<A.length;St++){gt.push(s.COLOR_ATTACHMENT0+St),D.depthBuffer&&gt.push(Xt);let Yt=Gt.__ignoreDepthValues!==void 0?Gt.__ignoreDepthValues:!1;if(Yt===!1&&(D.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),wt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Gt.__webglColorRenderbuffer[St]),Yt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Xt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Xt])),wt){let _t=n.get(A[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,Q,K,0,0,Q,K,ut,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let St=0;St<A.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Gt.__webglColorRenderbuffer[St]);let Yt=n.get(A[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}}function pt(D){return Math.min(i.maxSamples,D.samples)}function It(D){let A=n.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Nt(D){let A=o.render.frame;d.get(D)!==A&&(d.set(D,A),D.update())}function zt(D,A){let Q=D.colorSpace,K=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===cc||Q!==In&&Q!==di&&(de.getTransfer(Q)===xe?a===!1?t.has("EXT_sRGB")===!0&&K===Sn?(D.format=cc,D.minFilter=Ne,D.generateMipmaps=!1):A=co.sRGBToLinear(A):(K!==Sn||ut!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function Kt(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=C,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=ct,this.rebindTextures=U,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=It}function Lx(s,t,e){let n=e.isWebGL2;function i(r,o=di){let a,l=de.getTransfer(o);if(r===gi)return s.UNSIGNED_BYTE;if(r===uu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===du)return s.UNSIGNED_SHORT_5_5_5_1;if(r===lf)return s.BYTE;if(r===hf)return s.SHORT;if(r===Yc)return s.UNSIGNED_SHORT;if(r===hu)return s.INT;if(r===fi)return s.UNSIGNED_INT;if(r===Rn)return s.FLOAT;if(r===er)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===uf)return s.ALPHA;if(r===Sn)return s.RGBA;if(r===df)return s.LUMINANCE;if(r===ff)return s.LUMINANCE_ALPHA;if(r===Oi)return s.DEPTH_COMPONENT;if(r===Ts)return s.DEPTH_STENCIL;if(r===cc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===fu)return s.RED;if(r===pu)return s.RED_INTEGER;if(r===pf)return s.RG;if(r===mu)return s.RG_INTEGER;if(r===gu)return s.RGBA_INTEGER;if(r===ba||r===wa||r===Sa||r===Ea)if(l===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bl||r===zl||r===Ol||r===kl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Bl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Vl||r===Hl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Vl)return l===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Hl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gl||r===Wl||r===ql||r===Xl||r===Yl||r===$l||r===Zl||r===jl||r===Jl||r===Kl||r===Ql||r===th||r===eh||r===nh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Gl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ql)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$l)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Jl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kl)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ql)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===th)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eh)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===nh)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Aa||r===ih||r===sh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Aa)return l===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ih)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mf||r===rh||r===oh||r===ah)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Aa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===rh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===oh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ah)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zi?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var wc=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new on,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new mn({extensions:{fragDepth:!0},vertexShader:Dx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new re(new Zn(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Ec=class extends yi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=new Sc,p=e.getContextAttributes(),g=null,_=null,y=[],M=[],w=new Pt,R=null,T=new Ge;T.layers.enable(1),T.viewport=new ke;let O=new Ge;O.layers.enable(2),O.viewport=new ke;let H=[T,O],v=new wc;v.layers.enable(1),v.layers.enable(2);let b=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let mt=y[tt];return mt===void 0&&(mt=new Js,y[tt]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(tt){let mt=y[tt];return mt===void 0&&(mt=new Js,y[tt]=mt),mt.getGripSpace()},this.getHand=function(tt){let mt=y[tt];return mt===void 0&&(mt=new Js,y[tt]=mt),mt.getHandSpace()};function P(tt){let mt=M.indexOf(tt.inputSource);if(mt===-1)return;let At=y[mt];At!==void 0&&(At.update(tt.inputSource,tt.frame,c||o),At.dispatchEvent({type:tt.type,data:tt.inputSource}))}function C(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",B);for(let tt=0;tt<y.length;tt++){let mt=M[tt];mt!==null&&(M[tt]=null,y[tt].disconnect(mt))}b=null,z=null,x.reset(),t.setRenderTarget(g),f=null,u=null,d=null,i=null,_=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",C),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let mt={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let mt=null,At=null,Tt=null;p.depth&&(Tt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=p.stencil?Ts:Oi,At=p.stencil?zi:fi);let Dt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Dt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Yn(u.textureWidth,u.textureHeight,{format:Sn,type:gi,depthTexture:new yo(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let Mt=t.properties.get(_);Mt.__ignoreDepthValues=u.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),vt.setContext(i),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function B(tt){for(let mt=0;mt<tt.removed.length;mt++){let At=tt.removed[mt],Tt=M.indexOf(At);Tt>=0&&(M[Tt]=null,y[Tt].disconnect(At))}for(let mt=0;mt<tt.added.length;mt++){let At=tt.added[mt],Tt=M.indexOf(At);if(Tt===-1){for(let Mt=0;Mt<y.length;Mt++)if(Mt>=M.length){M.push(At),Tt=Mt;break}else if(M[Mt]===null){M[Mt]=At,Tt=Mt;break}if(Tt===-1)break}let Dt=y[Tt];Dt&&Dt.connect(At)}}let F=new q,X=new q;function V(tt,mt,At){F.setFromMatrixPosition(mt.matrixWorld),X.setFromMatrixPosition(At.matrixWorld);let Tt=F.distanceTo(X),Dt=mt.projectionMatrix.elements,Mt=At.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),Lt=Dt[14]/(Dt[10]+1),U=(Dt[9]+1)/Dt[5],ht=(Dt[9]-1)/Dt[5],rt=(Dt[8]-1)/Dt[0],yt=(Mt[8]+1)/Mt[0],pt=Vt*rt,It=Vt*yt,Nt=Tt/(-rt+yt),zt=Nt*-rt;mt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(zt),tt.translateZ(Nt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let Kt=Vt+Nt,D=Lt+Nt,A=pt-zt,Q=It+(Tt-zt),K=U*Lt/D*Kt,ut=ht*Lt/D*Kt;tt.projectionMatrix.makePerspective(A,Q,K,ut,Kt,D),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function G(tt,mt){mt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(mt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;x.texture!==null&&(tt.near=x.depthNear,tt.far=x.depthFar),v.near=O.near=T.near=tt.near,v.far=O.far=T.far=tt.far,(b!==v.near||z!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,z=v.far,T.near=b,T.far=z,O.near=b,O.far=z,T.updateProjectionMatrix(),O.updateProjectionMatrix(),tt.updateProjectionMatrix());let mt=tt.parent,At=v.cameras;G(v,mt);for(let Tt=0;Tt<At.length;Tt++)G(At[Tt],mt);At.length===2?V(v,T,O):v.projectionMatrix.copy(T.projectionMatrix),ct(tt,v,mt)};function ct(tt,mt,At){At===null?tt.matrix.copy(mt.matrixWorld):(tt.matrix.copy(At.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(mt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(mt.projectionMatrix),tt.projectionMatrixInverse.copy(mt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=nr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null};let ot=null;function lt(tt,mt){if(h=mt.getViewerPose(c||o),m=mt,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Tt=!1;At.length!==v.cameras.length&&(v.cameras.length=0,Tt=!0);for(let Mt=0;Mt<At.length;Mt++){let Vt=At[Mt],Lt=null;if(f!==null)Lt=f.getViewport(Vt);else{let ht=d.getViewSubImage(u,Vt);Lt=ht.viewport,Mt===0&&(t.setRenderTargetTextures(_,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(_))}let U=H[Mt];U===void 0&&(U=new Ge,U.layers.enable(Mt),U.viewport=new ke,H[Mt]=U),U.matrix.fromArray(Vt.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Vt.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Mt===0&&(v.matrix.copy(U.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Tt===!0&&v.cameras.push(U)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Mt=d.getDepthInformation(At[0]);Mt&&Mt.isValid&&Mt.texture&&x.init(t,Mt,i.renderState)}}for(let At=0;At<y.length;At++){let Tt=M[At],Dt=y[At];Tt!==null&&Dt!==void 0&&Dt.update(Tt,mt,c||o)}x.render(t,v),ot&&ot(tt,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}let vt=new Su;vt.setAnimationLoop(lt),this.setAnimationLoop=function(tt){ot=tt},this.dispose=function(){}}},Ni=new Cn,Ux=new Me;function Bx(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,wu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,y,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;if(y&&(p.envMap.value=y,Ni.copy(M),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(Ni)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;let w=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*w,e(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zx(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function c(_,y){let M=i[_.id];M===void 0&&(m(_),M=h(_),i[_.id]=M,_.addEventListener("dispose",p));let w=y.program;n.updateUBOMapping(_,w);let R=t.render.frame;r[_.id]!==R&&(u(_),r[_.id]=R)}function h(_){let y=d();_.__bindingPointIndex=y;let M=s.createBuffer(),w=_.__size,R=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,M),M}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=i[_.id],M=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let R=0,T=M.length;R<T;R++){let O=Array.isArray(M[R])?M[R]:[M[R]];for(let H=0,v=O.length;H<v;H++){let b=O[H];if(f(b,R,H,w)===!0){let z=b.__offset,P=Array.isArray(b.value)?b.value:[b.value],C=0;for(let B=0;B<P.length;B++){let F=P[B],X=x(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,z+C,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,M,w){let R=_.value,T=y+"_"+M;if(w[T]===void 0)return typeof R=="number"||typeof R=="boolean"?w[T]=R:w[T]=R.clone(),!0;{let O=w[T];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return w[T]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function m(_){let y=_.uniforms,M=0,w=16;for(let T=0,O=y.length;T<O;T++){let H=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,b=H.length;v<b;v++){let z=H[v],P=Array.isArray(z.value)?z.value:[z.value];for(let C=0,B=P.length;C<B;C++){let F=P[C],X=x(F),V=M%w;V!==0&&w-V<X.boundary&&(M+=w-V),z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=X.storage}}}let R=M%w;return R>0&&(M+=w-R),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Hi=class{constructor(t={}){let{canvas:e=kf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),m=new Int32Array(4),x=null,p=null,g=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;let y=this,M=!1,w=0,R=0,T=null,O=-1,H=null,v=new ke,b=new ke,z=null,P=new se(0),C=0,B=e.width,F=e.height,X=1,V=null,G=null,ct=new ke(0,0,B,F),ot=new ke(0,0,B,F),lt=!1,vt=new ir,tt=!1,mt=!1,At=null,Tt=new Me,Dt=new Pt,Mt=new q,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Lt(){return T===null?X:1}let U=n;function ht(L,j){for(let nt=0;nt<L.length;nt++){let et=L[nt],Z=e.getContext(et,j);if(Z!==null)return Z}return null}try{let L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),U===null){let j=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&j.shift(),U=ht(j,L),U===null)throw ht(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let rt,yt,pt,It,Nt,zt,Kt,D,A,Q,K,ut,gt,Xt,Gt,wt,St,Yt,_t,ge,Zt,Wt,Ht,kt;function te(){rt=new Q0(U),yt=new Y0(U,rt,t),rt.init(yt),Wt=new Lx(U,rt,yt),pt=new Px(U,rt,yt),It=new ng(U),Nt=new xx,zt=new Ix(U,rt,pt,Nt,yt,Wt,It),Kt=new Z0(y),D=new K0(y),A=new cp(U,yt),Ht=new q0(U,rt,A,yt),Q=new tg(U,A,It,Ht),K=new og(U,Q,A,It),_t=new rg(U,yt,zt),wt=new $0(Nt),ut=new gx(y,Kt,D,rt,yt,Ht,wt),gt=new Bx(y,Nt),Xt=new vx,Gt=new Ax(rt,yt),Yt=new W0(y,Kt,D,pt,K,u,l),St=new Cx(y,K,yt),kt=new zx(U,It,yt,pt),ge=new X0(U,rt,It,yt),Zt=new eg(U,rt,It,yt),It.programs=ut.programs,y.capabilities=yt,y.extensions=rt,y.properties=Nt,y.renderLists=Xt,y.shadowMap=St,y.state=pt,y.info=It}te();let jt=new Ec(y,U);this.xr=jt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=rt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=rt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(L){L!==void 0&&(X=L,this.setSize(B,F,!1))},this.getSize=function(L){return L.set(B,F)},this.setSize=function(L,j,nt=!0){if(jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,F=j,e.width=Math.floor(L*X),e.height=Math.floor(j*X),nt===!0&&(e.style.width=L+"px",e.style.height=j+"px"),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(B*X,F*X).floor()},this.setDrawingBufferSize=function(L,j,nt){B=L,F=j,X=nt,e.width=Math.floor(L*nt),e.height=Math.floor(j*nt),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(v)},this.getViewport=function(L){return L.copy(ct)},this.setViewport=function(L,j,nt,et){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,j,nt,et),pt.viewport(v.copy(ct).multiplyScalar(X).round())},this.getScissor=function(L){return L.copy(ot)},this.setScissor=function(L,j,nt,et){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,j,nt,et),pt.scissor(b.copy(ot).multiplyScalar(X).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(L){pt.setScissorTest(lt=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(L=!0,j=!0,nt=!0){let et=0;if(L){let Z=!1;if(T!==null){let Ft=T.texture.format;Z=Ft===gu||Ft===mu||Ft===pu}if(Z){let Ft=T.texture.type,dt=Ft===gi||Ft===fi||Ft===Yc||Ft===zi||Ft===uu||Ft===du,ft=Yt.getClearColor(),Ut=Yt.getClearAlpha(),Et=ft.r,$t=ft.g,Qt=ft.b;dt?(f[0]=Et,f[1]=$t,f[2]=Qt,f[3]=Ut,U.clearBufferuiv(U.COLOR,0,f)):(m[0]=Et,m[1]=$t,m[2]=Qt,m[3]=Ut,U.clearBufferiv(U.COLOR,0,m))}else et|=U.COLOR_BUFFER_BIT}j&&(et|=U.DEPTH_BUFFER_BIT),nt&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Xt.dispose(),Gt.dispose(),Nt.dispose(),Kt.dispose(),D.dispose(),K.dispose(),Ht.dispose(),kt.dispose(),ut.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",S),jt.removeEventListener("sessionend",N),At&&(At.dispose(),At=null),k.stop()};function he(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=It.autoReset,j=St.enabled,nt=St.autoUpdate,et=St.needsUpdate,Z=St.type;te(),It.autoReset=L,St.enabled=j,St.autoUpdate=nt,St.needsUpdate=et,St.type=Z}function Rt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function I(L){let j=L.target;j.removeEventListener("dispose",I),Y(j)}function Y(L){J(L),Nt.remove(L)}function J(L){let j=Nt.get(L).programs;j!==void 0&&(j.forEach(function(nt){ut.releaseProgram(nt)}),L.isShaderMaterial&&ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,nt,et,Z,Ft){j===null&&(j=Vt);let dt=Z.isMesh&&Z.matrixWorld.determinant()<0,ft=Te(L,j,nt,et,Z);pt.setMaterial(et,dt);let Ut=nt.index,Et=1;if(et.wireframe===!0){if(Ut=Q.getWireframeAttribute(nt),Ut===void 0)return;Et=2}let $t=nt.drawRange,Qt=nt.attributes.position,Ce=$t.start*Et,ln=($t.start+$t.count)*Et;Ft!==null&&(Ce=Math.max(Ce,Ft.start*Et),ln=Math.min(ln,(Ft.start+Ft.count)*Et)),Ut!==null?(Ce=Math.max(Ce,0),ln=Math.min(ln,Ut.count)):Qt!=null&&(Ce=Math.max(Ce,0),ln=Math.min(ln,Qt.count));let ze=ln-Ce;if(ze<0||ze===1/0)return;Ht.setup(Z,et,ft,nt,Ut);let Bn,Ee=ge;if(Ut!==null&&(Bn=A.get(Ut),Ee=Zt,Ee.setIndex(Bn)),Z.isMesh)et.wireframe===!0?(pt.setLineWidth(et.wireframeLinewidth*Lt()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(Z.isLine){let ee=et.linewidth;ee===void 0&&(ee=1),pt.setLineWidth(ee*Lt()),Z.isLineSegments?Ee.setMode(U.LINES):Z.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else Z.isPoints?Ee.setMode(U.POINTS):Z.isSprite&&Ee.setMode(U.TRIANGLES);if(Z.isBatchedMesh)Ee.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)Ee.renderInstances(Ce,ze,Z.count);else if(nt.isInstancedBufferGeometry){let ee=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,ma=Math.min(nt.instanceCount,ee);Ee.renderInstances(Ce,ze,ma)}else Ee.render(Ce,ze)};function at(L,j,nt){L.transparent===!0&&L.side===Ke&&L.forceSinglePass===!1?(L.side=rn,L.needsUpdate=!0,ae(L,j,nt),L.side=xi,L.needsUpdate=!0,ae(L,j,nt),L.side=Ke):ae(L,j,nt)}this.compile=function(L,j,nt=null){nt===null&&(nt=L),p=Gt.get(nt),p.init(),_.push(p),nt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),L!==nt&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights(y._useLegacyLights);let et=new Set;return L.traverse(function(Z){let Ft=Z.material;if(Ft)if(Array.isArray(Ft))for(let dt=0;dt<Ft.length;dt++){let ft=Ft[dt];at(ft,nt,Z),et.add(ft)}else at(Ft,nt,Z),et.add(Ft)}),_.pop(),p=null,et},this.compileAsync=function(L,j,nt=null){let et=this.compile(L,j,nt);return new Promise(Z=>{function Ft(){if(et.forEach(function(dt){Nt.get(dt).currentProgram.isReady()&&et.delete(dt)}),et.size===0){Z(L);return}setTimeout(Ft,10)}rt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let bt=null;function it(L){bt&&bt(L)}function S(){k.stop()}function N(){k.start()}let k=new Su;k.setAnimationLoop(it),typeof self!="undefined"&&k.setContext(self),this.setAnimationLoop=function(L){bt=L,jt.setAnimationLoop(L),L===null?k.stop():k.start()},jt.addEventListener("sessionstart",S),jt.addEventListener("sessionend",N),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(j),j=jt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,j,T),p=Gt.get(L,_.length),p.init(),_.push(p),Tt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),vt.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,mt),x=Xt.get(L,g.length),x.init(),g.push(x),$(L,j,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(V,G),this.info.render.frame++,tt===!0&&wt.beginShadows();let nt=p.state.shadowsArray;if(St.render(nt,L,j),tt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(jt.enabled===!1||jt.isPresenting===!1||jt.hasDepthSensing()===!1)&&Yt.render(x,L),p.setupLights(y._useLegacyLights),j.isArrayCamera){let et=j.cameras;for(let Z=0,Ft=et.length;Z<Ft;Z++){let dt=et[Z];st(x,L,dt,dt.viewport)}}else st(x,L,j);T!==null&&(zt.updateMultisampleRenderTarget(T),zt.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(y,L,j),Ht.resetDefaultState(),O=-1,H=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function $(L,j,nt,et){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||vt.intersectsSprite(L)){et&&Mt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Tt);let dt=K.update(L),ft=L.material;ft.visible&&x.push(L,dt,ft,nt,Mt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||vt.intersectsObject(L))){let dt=K.update(L),ft=L.material;if(et&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Mt.copy(L.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Mt.copy(dt.boundingSphere.center)),Mt.applyMatrix4(L.matrixWorld).applyMatrix4(Tt)),Array.isArray(ft)){let Ut=dt.groups;for(let Et=0,$t=Ut.length;Et<$t;Et++){let Qt=Ut[Et],Ce=ft[Qt.materialIndex];Ce&&Ce.visible&&x.push(L,dt,Ce,nt,Mt.z,Qt)}}else ft.visible&&x.push(L,dt,ft,nt,Mt.z,null)}}let Ft=L.children;for(let dt=0,ft=Ft.length;dt<ft;dt++)$(Ft[dt],j,nt,et)}function st(L,j,nt,et){let Z=L.opaque,Ft=L.transmissive,dt=L.transparent;p.setupLightsView(nt),tt===!0&&wt.setGlobalState(y.clippingPlanes,nt),Ft.length>0&&xt(Z,Ft,j,nt),et&&pt.viewport(v.copy(et)),Z.length>0&&qt(Z,j,nt),Ft.length>0&&qt(Ft,j,nt),dt.length>0&&qt(dt,j,nt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function xt(L,j,nt,et){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;let Ft=yt.isWebGL2;At===null&&(At=new Yn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?er:gi,minFilter:Bi,samples:Ft?4:0})),y.getDrawingBufferSize(Dt),Ft?At.setSize(Dt.x,Dt.y):At.setSize(oo(Dt.x),oo(Dt.y));let dt=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(P),C=y.getClearAlpha(),C<1&&y.setClearColor(16777215,.5),y.clear();let ft=y.toneMapping;y.toneMapping=mi,qt(L,nt,et),zt.updateMultisampleRenderTarget(At),zt.updateRenderTargetMipmap(At);let Ut=!1;for(let Et=0,$t=j.length;Et<$t;Et++){let Qt=j[Et],Ce=Qt.object,ln=Qt.geometry,ze=Qt.material,Bn=Qt.group;if(ze.side===Ke&&Ce.layers.test(et.layers)){let Ee=ze.side;ze.side=rn,ze.needsUpdate=!0,oe(Ce,nt,et,ln,ze,Bn),ze.side=Ee,ze.needsUpdate=!0,Ut=!0}}Ut===!0&&(zt.updateMultisampleRenderTarget(At),zt.updateRenderTargetMipmap(At)),y.setRenderTarget(dt),y.setClearColor(P,C),y.toneMapping=ft}function qt(L,j,nt){let et=j.isScene===!0?j.overrideMaterial:null;for(let Z=0,Ft=L.length;Z<Ft;Z++){let dt=L[Z],ft=dt.object,Ut=dt.geometry,Et=et===null?dt.material:et,$t=dt.group;ft.layers.test(nt.layers)&&oe(ft,j,nt,Ut,Et,$t)}}function oe(L,j,nt,et,Z,Ft){L.onBeforeRender(y,j,nt,et,Z,Ft),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(y,j,nt,et,L,Ft),Z.transparent===!0&&Z.side===Ke&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,y.renderBufferDirect(nt,j,et,Z,L,Ft),Z.side=xi,Z.needsUpdate=!0,y.renderBufferDirect(nt,j,et,Z,L,Ft),Z.side=Ke):y.renderBufferDirect(nt,j,et,Z,L,Ft),L.onAfterRender(y,j,nt,et,Z,Ft)}function ae(L,j,nt){j.isScene!==!0&&(j=Vt);let et=Nt.get(L),Z=p.state.lights,Ft=p.state.shadowsArray,dt=Z.state.version,ft=ut.getParameters(L,Z.state,Ft,j,nt),Ut=ut.getProgramCacheKey(ft),Et=et.programs;et.environment=L.isMeshStandardMaterial?j.environment:null,et.fog=j.fog,et.envMap=(L.isMeshStandardMaterial?D:Kt).get(L.envMap||et.environment),et.envMapRotation=et.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,Et===void 0&&(L.addEventListener("dispose",I),Et=new Map,et.programs=Et);let $t=Et.get(Ut);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===dt)return ce(L,ft),$t}else ft.uniforms=ut.getUniforms(L),L.onBuild(nt,ft,y),L.onBeforeCompile(ft,y),$t=ut.acquireProgram(ft,Ut),Et.set(Ut,$t),et.uniforms=ft.uniforms;let Qt=et.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Qt.clippingPlanes=wt.uniform),ce(L,ft),et.needsLights=ri(L),et.lightsStateVersion=dt,et.needsLights&&(Qt.ambientLightColor.value=Z.state.ambient,Qt.lightProbe.value=Z.state.probe,Qt.directionalLights.value=Z.state.directional,Qt.directionalLightShadows.value=Z.state.directionalShadow,Qt.spotLights.value=Z.state.spot,Qt.spotLightShadows.value=Z.state.spotShadow,Qt.rectAreaLights.value=Z.state.rectArea,Qt.ltc_1.value=Z.state.rectAreaLTC1,Qt.ltc_2.value=Z.state.rectAreaLTC2,Qt.pointLights.value=Z.state.point,Qt.pointLightShadows.value=Z.state.pointShadow,Qt.hemisphereLights.value=Z.state.hemi,Qt.directionalShadowMap.value=Z.state.directionalShadowMap,Qt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Qt.spotShadowMap.value=Z.state.spotShadowMap,Qt.spotLightMatrix.value=Z.state.spotLightMatrix,Qt.spotLightMap.value=Z.state.spotLightMap,Qt.pointShadowMap.value=Z.state.pointShadowMap,Qt.pointShadowMatrix.value=Z.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function Se(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=Ss.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function ce(L,j){let nt=Nt.get(L);nt.outputColorSpace=j.outputColorSpace,nt.batching=j.batching,nt.instancing=j.instancing,nt.instancingColor=j.instancingColor,nt.instancingMorph=j.instancingMorph,nt.skinning=j.skinning,nt.morphTargets=j.morphTargets,nt.morphNormals=j.morphNormals,nt.morphColors=j.morphColors,nt.morphTargetsCount=j.morphTargetsCount,nt.numClippingPlanes=j.numClippingPlanes,nt.numIntersection=j.numClipIntersection,nt.vertexAlphas=j.vertexAlphas,nt.vertexTangents=j.vertexTangents,nt.toneMapping=j.toneMapping}function Te(L,j,nt,et,Z){j.isScene!==!0&&(j=Vt),zt.resetTextureUnits();let Ft=j.fog,dt=et.isMeshStandardMaterial?j.environment:null,ft=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:In,Ut=(et.isMeshStandardMaterial?D:Kt).get(et.envMap||dt),Et=et.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,$t=!!nt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Qt=!!nt.morphAttributes.position,Ce=!!nt.morphAttributes.normal,ln=!!nt.morphAttributes.color,ze=mi;et.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ze=y.toneMapping);let Bn=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ee=Bn!==void 0?Bn.length:0,ee=Nt.get(et),ma=p.state.lights;if(tt===!0&&(mt===!0||L!==H)){let fn=L===H&&et.id===O;wt.setState(et,L,fn)}let ve=!1;et.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==ma.state.version||ee.outputColorSpace!==ft||Z.isBatchedMesh&&ee.batching===!1||!Z.isBatchedMesh&&ee.batching===!0||Z.isInstancedMesh&&ee.instancing===!1||!Z.isInstancedMesh&&ee.instancing===!0||Z.isSkinnedMesh&&ee.skinning===!1||!Z.isSkinnedMesh&&ee.skinning===!0||Z.isInstancedMesh&&ee.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ee.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ee.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ee.instancingMorph===!1&&Z.morphTexture!==null||ee.envMap!==Ut||et.fog===!0&&ee.fog!==Ft||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==wt.numPlanes||ee.numIntersection!==wt.numIntersection)||ee.vertexAlphas!==Et||ee.vertexTangents!==$t||ee.morphTargets!==Qt||ee.morphNormals!==Ce||ee.morphColors!==ln||ee.toneMapping!==ze||yt.isWebGL2===!0&&ee.morphTargetsCount!==Ee)&&(ve=!0):(ve=!0,ee.__version=et.version);let Ai=ee.currentProgram;ve===!0&&(Ai=ae(et,j,Z));let Al=!1,Os=!1,ga=!1,Xe=Ai.getUniforms(),Ti=ee.uniforms;if(pt.useProgram(Ai.program)&&(Al=!0,Os=!0,ga=!0),et.id!==O&&(O=et.id,Os=!0),Al||H!==L){Xe.setValue(U,"projectionMatrix",L.projectionMatrix),Xe.setValue(U,"viewMatrix",L.matrixWorldInverse);let fn=Xe.map.cameraPosition;fn!==void 0&&fn.setValue(U,Mt.setFromMatrixPosition(L.matrixWorld)),yt.logarithmicDepthBuffer&&Xe.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Xe.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,Os=!0,ga=!0)}if(Z.isSkinnedMesh){Xe.setOptional(U,Z,"bindMatrix"),Xe.setOptional(U,Z,"bindMatrixInverse");let fn=Z.skeleton;fn&&(yt.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Xe.setValue(U,"boneTexture",fn.boneTexture,zt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(Xe.setOptional(U,Z,"batchingTexture"),Xe.setValue(U,"batchingTexture",Z._matricesTexture,zt));let xa=nt.morphAttributes;if((xa.position!==void 0||xa.normal!==void 0||xa.color!==void 0&&yt.isWebGL2===!0)&&_t.update(Z,nt,Ai),(Os||ee.receiveShadow!==Z.receiveShadow)&&(ee.receiveShadow=Z.receiveShadow,Xe.setValue(U,"receiveShadow",Z.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Ti.envMap.value=Ut,Ti.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Os&&(Xe.setValue(U,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&Un(Ti,ga),Ft&&et.fog===!0&&gt.refreshFogUniforms(Ti,Ft),gt.refreshMaterialUniforms(Ti,et,X,F,At),Ss.upload(U,Se(ee),Ti,zt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ss.upload(U,Se(ee),Ti,zt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Xe.setValue(U,"center",Z.center),Xe.setValue(U,"modelViewMatrix",Z.modelViewMatrix),Xe.setValue(U,"normalMatrix",Z.normalMatrix),Xe.setValue(U,"modelMatrix",Z.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let fn=et.uniformsGroups;for(let ya=0,vd=fn.length;ya<vd;ya++)if(yt.isWebGL2){let Tl=fn[ya];kt.update(Tl,Ai),kt.bind(Tl,Ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ai}function Un(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function ri(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,j,nt){Nt.get(L.texture).__webglTexture=j,Nt.get(L.depthTexture).__webglTexture=nt;let et=Nt.get(L);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=nt===void 0,et.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,j){let nt=Nt.get(L);nt.__webglFramebuffer=j,nt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,nt=0){T=L,w=j,R=nt;let et=!0,Z=null,Ft=!1,dt=!1;if(L){let Ut=Nt.get(L);Ut.__useDefaultFramebuffer!==void 0?(pt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1):Ut.__webglFramebuffer===void 0?zt.setupRenderTarget(L):Ut.__hasExternalTextures&&zt.rebindTextures(L,Nt.get(L.texture).__webglTexture,Nt.get(L.depthTexture).__webglTexture);let Et=L.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(dt=!0);let $t=Nt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[j])?Z=$t[j][nt]:Z=$t[j],Ft=!0):yt.isWebGL2&&L.samples>0&&zt.useMultisampledRTT(L)===!1?Z=Nt.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[nt]:Z=$t,v.copy(L.viewport),b.copy(L.scissor),z=L.scissorTest}else v.copy(ct).multiplyScalar(X).floor(),b.copy(ot).multiplyScalar(X).floor(),z=lt;if(pt.bindFramebuffer(U.FRAMEBUFFER,Z)&&yt.drawBuffers&&et&&pt.drawBuffers(L,Z),pt.viewport(v),pt.scissor(b),pt.setScissorTest(z),Ft){let Ut=Nt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,nt)}else if(dt){let Ut=Nt.get(L.texture),Et=j||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,nt||0,Et)}O=-1},this.readRenderTargetPixels=function(L,j,nt,et,Z,Ft,dt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Nt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&dt!==void 0&&(ft=ft[dt]),ft){pt.bindFramebuffer(U.FRAMEBUFFER,ft);try{let Ut=L.texture,Et=Ut.format,$t=Ut.type;if(Et!==Sn&&Wt.convert(Et)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=$t===er&&(rt.has("EXT_color_buffer_half_float")||yt.isWebGL2&&rt.has("EXT_color_buffer_float"));if($t!==gi&&Wt.convert($t)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===Rn&&(yt.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-et&&nt>=0&&nt<=L.height-Z&&U.readPixels(j,nt,et,Z,Wt.convert(Et),Wt.convert($t),Ft)}finally{let Ut=T!==null?Nt.get(T).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(L,j,nt=0){let et=Math.pow(2,-nt),Z=Math.floor(j.image.width*et),Ft=Math.floor(j.image.height*et);zt.setTexture2D(j,0),U.copyTexSubImage2D(U.TEXTURE_2D,nt,0,0,L.x,L.y,Z,Ft),pt.unbindTexture()},this.copyTextureToTexture=function(L,j,nt,et=0){let Z=j.image.width,Ft=j.image.height,dt=Wt.convert(nt.format),ft=Wt.convert(nt.type);zt.setTexture2D(nt,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,nt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,nt.unpackAlignment),j.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,et,L.x,L.y,Z,Ft,dt,ft,j.image.data):j.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,et,L.x,L.y,j.mipmaps[0].width,j.mipmaps[0].height,dt,j.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,et,L.x,L.y,dt,ft,j.image),et===0&&nt.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),pt.unbindTexture()},this.copyTextureToTexture3D=function(L,j,nt,et,Z=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=Math.round(L.max.x-L.min.x),dt=Math.round(L.max.y-L.min.y),ft=L.max.z-L.min.z+1,Ut=Wt.convert(et.format),Et=Wt.convert(et.type),$t;if(et.isData3DTexture)zt.setTexture3D(et,0),$t=U.TEXTURE_3D;else if(et.isDataArrayTexture||et.isCompressedArrayTexture)zt.setTexture2DArray(et,0),$t=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,et.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,et.unpackAlignment);let Qt=U.getParameter(U.UNPACK_ROW_LENGTH),Ce=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ln=U.getParameter(U.UNPACK_SKIP_PIXELS),ze=U.getParameter(U.UNPACK_SKIP_ROWS),Bn=U.getParameter(U.UNPACK_SKIP_IMAGES),Ee=nt.isCompressedTexture?nt.mipmaps[Z]:nt.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,L.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,L.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,L.min.z),nt.isDataTexture||nt.isData3DTexture?U.texSubImage3D($t,Z,j.x,j.y,j.z,Ft,dt,ft,Ut,Et,Ee.data):et.isCompressedArrayTexture?U.compressedTexSubImage3D($t,Z,j.x,j.y,j.z,Ft,dt,ft,Ut,Ee.data):U.texSubImage3D($t,Z,j.x,j.y,j.z,Ft,dt,ft,Ut,Et,Ee),U.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ln),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bn),Z===0&&et.generateMipmaps&&U.generateMipmap($t),pt.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?zt.setTextureCube(L,0):L.isData3DTexture?zt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?zt.setTexture2DArray(L,0):zt.setTexture2D(L,0),pt.unbindTexture()},this.resetState=function(){w=0,R=0,T=null,pt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===$c?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===Fo?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ac=class extends Hi{};Ac.prototype.isWebGL1Renderer=!0;var Cs=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Tc=class extends on{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ve,h=Ve,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Me,tu=new Me,$r=[],eu=new $n,Ox=new Me,Ys=new re,$s=new ki,_o=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),eu.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),$s.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),tu.multiplyMatrices(n,gs),Ys.matrixWorld=tu,Ys.raycast(t,$r);for(let o=0,a=$r.length;o<a;o++){let l=$r[o];l.instanceId=r,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(i*this.count),i,this.count,fu,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Gi=class extends on{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new q,i=[],r=[],o=[],a=new q,l=new Me;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(He(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(He(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends gn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends sr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Zr=new q,Ka=new Jc,Qa=new Jc,tc=new Jc,rr=class extends gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new q){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Zr.subVectors(i[0],i[1]).add(i[0]),c=Zr);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Zr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Ka.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,p),Qa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,p),tc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Qa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),tc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ka.calc(l),Qa.calc(l),tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function kx(s,t){let e=1-s;return e*e*t}function Vx(s,t){return 2*(1-s)*s*t}function Hx(s,t){return s*s*t}function Ks(s,t,e,n){return kx(s,t)+Vx(s,e)+Hx(s,n)}function Gx(s,t){let e=1-s;return e*e*e*t}function Wx(s,t){let e=1-s;return 3*e*e*s*t}function qx(s,t){return 3*(1-s)*s*s*t}function Xx(s,t){return s*s*s*t}function Qs(s,t,e,n,i){return Gx(s,t)+Wx(s,e)+qx(s,n)+Xx(s,i)}var Mo=class extends gn{constructor(t=new Pt,e=new Pt,n=new Pt,i=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,i.x,r.x,o.x,a.x),Qs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends gn{constructor(t=new q,e=new q,n=new q,i=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,i.x,r.x,o.x,a.x),Qs(t,i.y,r.y,o.y,a.y),Qs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends gn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends gn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends gn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,i.x,r.x,o.x),Ks(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends gn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,i.x,r.x,o.x),Ks(t,i.y,r.y,o.y),Ks(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(nu(a,l.x,c.x,h.x,d.x),nu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Pt().fromArray(i))}return this}},Ao=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:rr,CubicBezierCurve:Mo,CubicBezierCurve3:Cc,EllipseCurve:sr,LineCurve:bo,LineCurve3:Pc,QuadraticBezierCurve:wo,QuadraticBezierCurve3:So,SplineCurve:Eo}),Ic=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ao[i.type]().fromJSON(i))}return this}},To=class extends Ic{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bo(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new wo(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Mo(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new sr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ro=class s extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new q,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class s extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],p=n/2,g=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function _(){let M=new q,w=new q,R=0,T=(e-t)/n;for(let O=0;O<=r;O++){let H=[],v=O/r,b=v*(e-t)+t;for(let z=0;z<=i;z++){let P=z/i,C=P*l+a,B=Math.sin(C),F=Math.cos(C);w.x=b*B,w.y=-v*n+p,w.z=b*F,d.push(w.x,w.y,w.z),M.set(B,T,F).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-v),H.push(m++)}x.push(H)}for(let O=0;O<i;O++)for(let H=0;H<r;H++){let v=x[H][O],b=x[H+1][O],z=x[H+1][O+1],P=x[H][O+1];h.push(v,b,P),h.push(b,z,P),R+=6}c.addGroup(g,R,0),g+=R}function y(M){let w=m,R=new Pt,T=new q,O=0,H=M===!0?t:e,v=M===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,p*v,0),u.push(0,v,0),f.push(.5,.5),m++;let b=m;for(let z=0;z<=i;z++){let C=z/i*l+a,B=Math.cos(C),F=Math.sin(C);T.x=H*F,T.y=p*v,T.z=H*B,d.push(T.x,T.y,T.z),u.push(0,v,0),R.x=B*.5+.5,R.y=F*.5*v+.5,f.push(R.x,R.y),m++}for(let z=0;z<i;z++){let P=w+z,C=b+z;M===!0?h.push(C,C+1,P):h.push(C+1,C,P),O+=3}c.addGroup(g,O,M===!0?1:2),g+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},or=class s extends Pn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ar=class extends To{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new To().fromJSON(i))}return this}},Yx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Pu(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=Kx(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)d=s[m],u=s[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return cr(r,o,e,a,l,f,0),o}};function Pu(s,t,e,n,i){let r,o;if(i===ly(s,t,e,n)>0)for(r=t;r<e;r+=n)o=iu(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=iu(r,s[r],s[r+1],o);return o&&Bo(o,o.next)&&(hr(o),o=o.next),o}function Wi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Bo(e,e.next)||Ae(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&iy(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Zx(s,n,i,r):$x(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),hr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=jx(Wi(s),t,e),cr(s,t,e,n,i,r,2)):o===2&&Jx(s,t,e,n,i,r):cr(Wi(s),t,e,n,i,r,1);break}}}function $x(s){let t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ms(i,a,r,l,o,c,m.x,m.y)&&Ae(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zx(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ae(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,g=Lc(f,m,t,e,n),_=Lc(x,p,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==i&&y!==o&&Ms(a,h,l,d,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==i&&M!==o&&Ms(a,h,l,d,c,u,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==i&&y!==o&&Ms(a,h,l,d,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==i&&M!==o&&Ms(a,h,l,d,c,u,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Bo(i,r)&&Iu(i,n,n.next,r)&&lr(i,r)&&lr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),hr(n),hr(n.next),n=s=r),n=n.next}while(n!==s);return Wi(n)}function Jx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&oy(o,a)){let l=Lu(o,a);o=Wi(o,o.next),l=Wi(l,l.next),cr(o,t,e,n,i,r,0),cr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Kx(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Pu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ry(c));for(i.sort(Qx),r=0;r<i.length;r++)e=ty(i[r],e);return e}function Qx(s,t){return s.x-t.x}function ty(s,t){let e=ey(s,t);if(!e)return t;let n=Lu(e,s);return Wi(n,n.next),Wi(e,e.next)}function ey(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ms(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),lr(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&ny(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function ny(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function iy(s,t,e,n){let i=s;do i.z===0&&(i.z=Lc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,sy(i)}function sy(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Lc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ry(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ms(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function oy(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ay(s,t)&&(lr(s,t)&&lr(t,s)&&cy(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Bo(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Bo(s,t){return s.x===t.x&&s.y===t.y}function Iu(s,t,e,n){let i=Jr(Ae(s,t,e)),r=Jr(Ae(s,t,n)),o=Jr(Ae(e,n,s)),a=Jr(Ae(e,n,t));return!!(i!==r&&o!==a||i===0&&jr(s,e,t)||r===0&&jr(s,n,t)||o===0&&jr(e,s,n)||a===0&&jr(e,t,n))}function jr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Jr(s){return s>0?1:s<0?-1:0}function ay(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Iu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function lr(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function cy(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Lu(s,t){let e=new Nc(s.i,s.x,s.y),n=new Nc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function iu(s,t,e,n){let i=new Nc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Nc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ly(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var tr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];su(t),ru(n,t);let o=t.length;e.forEach(su);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ru(n,e[l]);let a=Yx.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function su(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ru(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Co=class s extends Pe{constructor(t=new ar([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(i,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:hy,y,M=!1,w,R,T,O;g&&(y=g.getSpacedPoints(h),M=!0,u=!1,w=g.computeFrenetFrames(h,!1),R=new q,T=new q,O=new q),u||(p=0,f=0,m=0,x=0);let H=a.extractPoints(c),v=H.shape,b=H.holes;if(!tr.isClockWise(v)){v=v.reverse();for(let U=0,ht=b.length;U<ht;U++){let rt=b[U];tr.isClockWise(rt)&&(b[U]=rt.reverse())}}let P=tr.triangulateShape(v,b),C=v;for(let U=0,ht=b.length;U<ht;U++){let rt=b[U];v=v.concat(rt)}function B(U,ht,rt){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(ht,rt)}let F=v.length,X=P.length;function V(U,ht,rt){let yt,pt,It,Nt=U.x-ht.x,zt=U.y-ht.y,Kt=rt.x-U.x,D=rt.y-U.y,A=Nt*Nt+zt*zt,Q=Nt*D-zt*Kt;if(Math.abs(Q)>Number.EPSILON){let K=Math.sqrt(A),ut=Math.sqrt(Kt*Kt+D*D),gt=ht.x-zt/K,Xt=ht.y+Nt/K,Gt=rt.x-D/ut,wt=rt.y+Kt/ut,St=((Gt-gt)*D-(wt-Xt)*Kt)/(Nt*D-zt*Kt);yt=gt+Nt*St-U.x,pt=Xt+zt*St-U.y;let Yt=yt*yt+pt*pt;if(Yt<=2)return new Pt(yt,pt);It=Math.sqrt(Yt/2)}else{let K=!1;Nt>Number.EPSILON?Kt>Number.EPSILON&&(K=!0):Nt<-Number.EPSILON?Kt<-Number.EPSILON&&(K=!0):Math.sign(zt)===Math.sign(D)&&(K=!0),K?(yt=-zt,pt=Nt,It=Math.sqrt(A)):(yt=Nt,pt=zt,It=Math.sqrt(A/2))}return new Pt(yt/It,pt/It)}let G=[];for(let U=0,ht=C.length,rt=ht-1,yt=U+1;U<ht;U++,rt++,yt++)rt===ht&&(rt=0),yt===ht&&(yt=0),G[U]=V(C[U],C[rt],C[yt]);let ct=[],ot,lt=G.concat();for(let U=0,ht=b.length;U<ht;U++){let rt=b[U];ot=[];for(let yt=0,pt=rt.length,It=pt-1,Nt=yt+1;yt<pt;yt++,It++,Nt++)It===pt&&(It=0),Nt===pt&&(Nt=0),ot[yt]=V(rt[yt],rt[It],rt[Nt]);ct.push(ot),lt=lt.concat(ot)}for(let U=0;U<p;U++){let ht=U/p,rt=f*Math.cos(ht*Math.PI/2),yt=m*Math.sin(ht*Math.PI/2)+x;for(let pt=0,It=C.length;pt<It;pt++){let Nt=B(C[pt],G[pt],yt);Tt(Nt.x,Nt.y,-rt)}for(let pt=0,It=b.length;pt<It;pt++){let Nt=b[pt];ot=ct[pt];for(let zt=0,Kt=Nt.length;zt<Kt;zt++){let D=B(Nt[zt],ot[zt],yt);Tt(D.x,D.y,-rt)}}}let vt=m+x;for(let U=0;U<F;U++){let ht=u?B(v[U],lt[U],vt):v[U];M?(T.copy(w.normals[0]).multiplyScalar(ht.x),R.copy(w.binormals[0]).multiplyScalar(ht.y),O.copy(y[0]).add(T).add(R),Tt(O.x,O.y,O.z)):Tt(ht.x,ht.y,0)}for(let U=1;U<=h;U++)for(let ht=0;ht<F;ht++){let rt=u?B(v[ht],lt[ht],vt):v[ht];M?(T.copy(w.normals[U]).multiplyScalar(rt.x),R.copy(w.binormals[U]).multiplyScalar(rt.y),O.copy(y[U]).add(T).add(R),Tt(O.x,O.y,O.z)):Tt(rt.x,rt.y,d/h*U)}for(let U=p-1;U>=0;U--){let ht=U/p,rt=f*Math.cos(ht*Math.PI/2),yt=m*Math.sin(ht*Math.PI/2)+x;for(let pt=0,It=C.length;pt<It;pt++){let Nt=B(C[pt],G[pt],yt);Tt(Nt.x,Nt.y,d+rt)}for(let pt=0,It=b.length;pt<It;pt++){let Nt=b[pt];ot=ct[pt];for(let zt=0,Kt=Nt.length;zt<Kt;zt++){let D=B(Nt[zt],ot[zt],yt);M?Tt(D.x,D.y+y[h-1].y,y[h-1].x+rt):Tt(D.x,D.y,d+rt)}}}tt(),mt();function tt(){let U=i.length/3;if(u){let ht=0,rt=F*ht;for(let yt=0;yt<X;yt++){let pt=P[yt];Dt(pt[2]+rt,pt[1]+rt,pt[0]+rt)}ht=h+p*2,rt=F*ht;for(let yt=0;yt<X;yt++){let pt=P[yt];Dt(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let ht=0;ht<X;ht++){let rt=P[ht];Dt(rt[2],rt[1],rt[0])}for(let ht=0;ht<X;ht++){let rt=P[ht];Dt(rt[0]+F*h,rt[1]+F*h,rt[2]+F*h)}}n.addGroup(U,i.length/3-U,0)}function mt(){let U=i.length/3,ht=0;At(C,ht),ht+=C.length;for(let rt=0,yt=b.length;rt<yt;rt++){let pt=b[rt];At(pt,ht),ht+=pt.length}n.addGroup(U,i.length/3-U,1)}function At(U,ht){let rt=U.length;for(;--rt>=0;){let yt=rt,pt=rt-1;pt<0&&(pt=U.length-1);for(let It=0,Nt=h+p*2;It<Nt;It++){let zt=F*It,Kt=F*(It+1),D=ht+yt+zt,A=ht+pt+zt,Q=ht+pt+Kt,K=ht+yt+Kt;Mt(D,A,Q,K)}}}function Tt(U,ht,rt){l.push(U),l.push(ht),l.push(rt)}function Dt(U,ht,rt){Vt(U),Vt(ht),Vt(rt);let yt=i.length/3,pt=_.generateTopUV(n,i,yt-3,yt-2,yt-1);Lt(pt[0]),Lt(pt[1]),Lt(pt[2])}function Mt(U,ht,rt,yt){Vt(U),Vt(ht),Vt(yt),Vt(ht),Vt(rt),Vt(yt);let pt=i.length/3,It=_.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);Lt(It[0]),Lt(It[1]),Lt(It[3]),Lt(It[1]),Lt(It[2]),Lt(It[3])}function Vt(U){i.push(l[U*3+0]),i.push(l[U*3+1]),i.push(l[U*3+2])}function Lt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return uy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ao[i.type]().fromJSON(i)),new s(n,t.options)}},hy={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],m=t[i*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-d),new Pt(u,1-m),new Pt(x,1-g)]:[new Pt(a,1-l),new Pt(h,1-d),new Pt(f,1-m),new Pt(p,1-g)]}};function uy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qi=class s extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new q,u=new q,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let R=w/e;d.x=-t*Math.cos(i+R*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(i+R*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(R+M,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],w=h[g+1][_],R=h[g+1][_+1];(g!==0||o>0)&&f.push(y,M,R),(g!==n-1||l<Math.PI)&&f.push(M,w,R)}this.setIndex(f),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Po=class s extends Pe{constructor(t=new So(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new Pt,h=new q,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),_(),g()}function p(y){h=t.getPointAt(y/e,h);let M=o.normals[y],w=o.binormals[y];for(let R=0;R<=i;R++){let T=R/i*Math.PI*2,O=Math.sin(T),H=-Math.cos(T);l.x=H*M.x+O*w.x,l.y=H*M.y+O*w.y,l.z=H*M.z+O*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let w=(i+1)*(y-1)+(M-1),R=(i+1)*y+(M-1),T=(i+1)*y+M,O=(i+1)*(y-1)+M;m.push(w,R,O),m.push(R,T,O)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ao[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ur=class extends Vi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new se(16777215),this.specular=new se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function dy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=t,a=2*e-n;break;case hh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:o=t,l=2*n-e;break;case hh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*p+(1.5+f)*x+.5*m,M=f*p-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+_*o[c+w]+y*o[l+w]+M*o[d+w];return r}},Fc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Uc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&dy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=eo;var Xi=class extends En{};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=to;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends En{};Bc.prototype.ValueTypeName="color";var zc=class extends En{};zc.prototype.ValueTypeName="number";var Oc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},dr=class extends En{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.DefaultInterpolation=eo;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends En{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=to;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends En{};kc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},fy=new Vc,Hc=class{constructor(t){this.manager=t!==void 0?t:fy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Lo=class extends Io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new Me,ou=new q,au=new q,Gc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wc=class extends Gc{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Kc="\\[\\]\\.:\\/",py=new RegExp("["+Kc+"]","g"),Qc="[^"+Kc+"]",my="[^"+Kc.replace("\\.","")+"]",gy=/((?:WC+[\/:])*)/.source.replace("WC",Qc),xy=/(WCOD+)?/.source.replace("WCOD",my),yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),_y=new RegExp("^"+gy+xy+yy+vy+"$"),My=["material","materials","bones","map"],qc=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(py,"")}static parseTrackName(t){let e=_y.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);My.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=qc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Jn=[{at:1050},{at:3750}],be=48e3,Nu="endurance-random-v2",Ns=6e3,jn=["\u8D77\u6B65\u70ED\u8EAB","\u8FDE\u5F2F\u7EC3\u4E60","\u6865\u6881\u7A7F\u884C","\u96A7\u9053\u8282\u594F","\u6362\u9053\u6311\u6218","\u8DF3\u53F0\u8FDE\u7EBF","\u7EFC\u5408\u6311\u6218","\u7EC8\u70B9\u51B2\u523A"].map((s,t)=>({name:s,number:t+1,start:t*Ns,end:(t+1)*Ns})),Zi={simple:165,simpleBoost:260,advanced:225,boost:320},tn=100,zo=3,Kn=[480,3100],Oo=[[1380,1720],[4e3,4320]],xn=[[2160,2760],[4580,5180]],le=.1,qe=5.8,pe=(s,t,e)=>Math.max(t,Math.min(e,s)),an=[[-300,-2.8],[320,4],[xn[0][0]-1250,0],[xn[0][1]+100,0],[3095,-1.8],[xn[1][0]-1250,0],[Ns,0]],by=[700,850,600,900,750,850,700];for(let s=1;s<jn.length;s++){let t=s*Ns,e=s%2?-1:1,n=t+3400,i=n+by[s-1];Jn.push({at:t+1350},{at:t+5500}),Kn.push(t+450,t+4650),Oo.push([t+1750,t+2150]),xn.push([n,i]),an.push([t+450,e*(2.8+s%3*.35)],[t+1050,0],[i+100,0],[t+4850,-e*2.8],[t+5350,0],[t+Ns,0])}an.push([be+700,0]);function Du(s){return jn[pe(Math.floor(s/Ns),0,jn.length-1)]}function Fu(s){for(let t=1;t<an.length;t++)if(s<=an[t][0])return[an[t-1],an[t]];return[an[an.length-2],an[an.length-1]]}function en(s){let[[t,e],[n,i]]=Fu(s),r=pe((s-t)/(n-t),0,1),o=r*r*r*(10+r*(-15+6*r));return e+(i-e)*o}function Uu(s){let[[t,e],[n,i]]=Fu(s),r=pe((s-t)/(n-t),0,1);return(i-e)*30*r*r*(1-r)*(1-r)/((n-t)*le)}var Qn=s=>-Math.atan(Uu(s));function Ln(s,t=0){let e=Uu(s),n=1/Math.hypot(1,e);return{x:en(s)+t*n,z:-s*le+t*e*n}}var Ds=[-.55,0,.55],el=5,Ho=jn.length*el,Bu=420,Vo=[{id:"watermelon",name:"\u897F\u74DC",english:"watermelon"},{id:"apple",name:"\u82F9\u679C",english:"apple"},{id:"banana",name:"\u9999\u8549",english:"banana"},{id:"grapes",name:"\u8461\u8404",english:"grapes"},{id:"orange",name:"\u6A59\u5B50",english:"orange"}];function zu(s){let t=(Math.floor(Math.random()*4294967296)^Date.now())>>>0;return t===s?t+1>>>0:t}function wy(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ko(s,t){let e=s.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function Sy(s){return s>=tn+640&&s<=be-200&&!Kn.some(t=>s>=t-160&&s<=t+640)&&!Jn.some(t=>s>=t.at-450&&s<=t.at+260)&&!xn.some(([t,e])=>Math.abs(s-t)<=160||Math.abs(s-e)<=160)}function Ou(s){let t=wy(s),e=[];for(let a of jn){let l=[],c=e.length?e[e.length-1].at:-1/0;for(let x=a.start+160;x<=a.end-160;x+=20)Sy(x)&&x-c>=Bu&&l.push(x);let h=0,d=l.map(x=>{for(;h<l.length&&l[h]<x+Bu;)h++;return h}),u=new Array(l.length+1).fill(0);for(let x=l.length-1;x>=0;x--)u[x]=Math.max(u[x+1],1+u[d[x]]);if(u[0]<el)throw new Error("\u8D5B\u6BB5\u6CA1\u6709\u8DB3\u591F\u7684\u5B89\u5168\u969C\u788D\u4F4D\u7F6E");let f=ko([!1,!1,!0,!0,!0],t),m=0;for(let x=el;x>0;x--){let p=[];for(let _=m;_<l.length;_++)u[d[_]]>=x-1&&p.push(_);let g=p[Math.floor(t()*p.length)];e.push({at:l[g],lane:Ds[Math.floor(t()*Ds.length)],big:f.pop()}),m=d[g]}}let n=[],i=[],r=null,o=Jn.map(a=>{n.length||(n=ko(Vo,t),n[n.length-1].id===r&&([n[0],n[n.length-1]]=[n[n.length-1],n[0]])),i.length||(i=ko([0,1,2],t));let l=n.pop(),c=i.pop(),h=ko(Vo.filter(d=>d.id!==l.id),t).slice(0,2);return h.splice(c,0,l),r=l.id,{at:a.at,lane:Ds[c],fruit:l,choices:h}});return{obstacles:e,gates:o}}function nl(s){let t={},e=new qi(1,12,8),n=(u,f,m,x,p,g,_=g,y=g)=>{let M=new re(e,s(f));return M.position.set(m,x,p),M.scale.set(g,_,y),u.add(M),M},i=u=>{let f=new Le;return f.name=`fruit-${u}`,t[u]=f,f},r=(u,f)=>{let m=new re(new Pn(.035,.045,.18,6),s("#73553a"));m.position.y=f,u.add(m);let x=n(u,"#398d43",.15,f+.04,0,.22,.045,.1);x.rotation.z=.35},o=i("watermelon");n(o,"#69b745",0,0,0,.56,.49,.56);for(let u=0;u<8;u++){let f=new re(new qi(1,3,8,u*Math.PI/4,.13),s("#237342"));f.scale.set(.565,.495,.565),o.add(f)}let a=i("apple");n(a,"#ed4b43",0,0,0,.48,.44,.48),r(a,.47);let l=i("orange");n(l,"#ffa52b",0,0,0,.47),r(l,.48);let c=i("grapes");for(let[u,f,m]of[[-.2,.22,0],[.2,.22,0],[0,.27,-.21],[0,.13,.24],[-.15,-.1,0],[.15,-.1,.16],[0,-.36,.07]])n(c,"#9555c7",u,f,m,.205);r(c,.56);let h=i("banana"),d=new rr([new q(-.47,.22,0),new q(-.3,-.1,0),new q(0,-.22,0),new q(.3,-.1,0),new q(.47,.22,0)]);return h.add(new re(new Po(d,12,.13,7,!1),s("#ffdb4d"))),n(h,"#79633b",-.47,.22,0,.075),n(h,"#79633b",.47,.22,0,.075),t}var wi=2e3;function me(s,t,e,n,i,r,o,a){let l=new re(new _i(r,o,a),t);return l.position.set(e,n,i),s.add(l),l}function il(s,t,e,n,i){let r=[],o=[],a=Math.ceil((t-s)/10);for(let c=0;c<=a;c++){let h=_u.lerp(s,t,c/a),d=Ln(h,e),u=Ln(h,n);if(r.push(d.x,i,d.z,u.x,i,u.z),c<a){let f=c*2;o.push(f,f+1,f+2,f+1,f+3,f+2)}}let l=new Pe;return l.setAttribute("position",new fe(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function ku(s,t,e,n){let i=new ar;return i.moveTo(-s-n,0),i.lineTo(-s-n,t),i.absarc(0,t,s+n,Math.PI,0,!0),i.lineTo(s+n,0),i.lineTo(s,0),i.lineTo(s,t),i.absarc(0,t,s,0,Math.PI,!1),i.lineTo(-s,0),i.closePath(),new Co(i,{depth:e,bevelEnabled:!1,curveSegments:24})}function Ey(s){let t=[],e=[];for(let i=0;i<=24;i++){let r=i/24*Math.PI,o=6.8*Math.cos(r),a=3.2+6.8*Math.sin(r);if(t.push(o,a,0,o,a,-s),i<24){let l=i*2;e.push(l,l+1,l+2,l+1,l+3,l+2)}}let n=new Pe;return n.setAttribute("position",new fe(t,3)),n.setIndex(e),n.computeVertexNormals(),n}var fr=class{constructor({renderer:t}={}){let e=typeof WebGL2RenderingContext=="undefined"?"webgl":"webgl2",n=sn.getContext(e,{antialias:!0,alpha:!1})||sn.getContext("webgl",{antialias:!0,alpha:!1});if(!n)throw new Error("\u6B64\u8BBE\u5907\u65E0\u6CD5\u521B\u5EFA WebGL\uFF0C\u8BF7\u5728\u652F\u6301 WebGL \u7684\u5FAE\u4FE1\u7248\u672C\u4E2D\u8FD0\u884C\u3002");this.renderer=t||new Hi({canvas:sn,context:n,antialias:!0}),this.renderer.setPixelRatio(zn),this.renderer.setSize(Re.width,Re.height,!1),this.renderer.outputColorSpace=Je,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.scene=new bi,this.scene.background=new se("#8ddbf3"),this.scene.fog=new Cs("#8ddbf3",85,210),this.camera=new Ge(58,Re.width/Re.height,.12,230),this.cameraTarget=new q,this.sun=new No("#fff3d6",2.1),this.sun.position.set(-20,35,12),this.scene.add(this.sun,new Lo("#c4eeff","#526849",2.2)),this.materials={},this.batches=new Map,this.trackChunks=new Map,this.makeTrack(),this.makeScenery(),this.makeTunnels(),this.makeGates(),this.makeObstacles(),this.makeCar(),this.flushBatches(),this.makeOverlay()}material(t,e=!1){let n=t+e;return this.materials[n]||(this.materials[n]=e?new Qe({color:t}):new ur({color:t,shininess:36,specular:"#33404b"})),this.materials[n]}instance(t,e,n,i,r,o,a,l,c=0){let h=Math.floor(-r/le/wi),d=t+e+h;this.batches.has(d)||this.batches.set(d,{kind:t,color:e,chunk:h,transforms:[]}),this.batches.get(d).transforms.push([n,i,r,o,a,l,c])}flushBatches(){let t=new We,e={tree:new or(1,2,7),hill:new qi(1,10,7),box:new _i(1,1,1)};for(let{kind:n,color:i,chunk:r,transforms:o}of this.batches.values()){let a=e[n],l=new _o(a,this.material(i),o.length);o.forEach(([c,h,d,u,f,m,x],p)=>{t.position.set(c,h,d),t.scale.set(u,f,m),t.rotation.y=x,t.updateMatrix(),l.setMatrixAt(p,t.matrix)}),l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),this.chunkAt(r*wi).add(l)}this.batches.clear()}chunkAt(t){let e=Math.floor(t/wi);if(!this.trackChunks.has(e)){let n=new Le;n.userData.start=e*wi,this.trackChunks.set(e,n),this.scene.add(n)}return this.trackChunks.get(e)}makeTrack(){let t=me(this.scene,this.material("#70bd57"),0,-1.5,-be*le/2,900,1,(be+3e3)*le);t.name="terrain";for(let n=-wi;n<be+600;n+=wi){let i=Math.max(-250,n),r=Math.min(be+600,n+wi),o=this.chunkAt(n);o.add(new re(il(i,r,-6,6,0),this.material("#424f62")));for(let a of[-1,1])o.add(new re(il(i,r,a*6-.12,a*6+.12,.025),this.material("#fff4dc")))}for(let n=-200;n<be+550;n+=24)for(let i of[-1,1]){let r=Ln(n,i*2),o=Ln(n,i*6.25);this.instance("box","#fff3d1",r.x,.035,r.z,.1,.035,1.25,Qn(n)),this.instance("box",Math.floor(n/24)%2?"#fff2d7":"#ec725b",o.x,.015,o.z,.38,.07,2.4,Qn(n))}for(let[n,i]of Oo){let r=(i-n)*le,o=-(n+i)*le/2;me(this.scene,this.material("#49b9d5"),0,-.8,o,160,.05,r),me(this.scene,this.material("#8894a2"),0,-.32,o,12.9,.5,r);for(let a=n;a<=i;a+=40)for(let l of[-1,1])this.instance("box","#fcebc8",l*6.5,.8,-a*le,.22,1.6,.22);for(let a of[-1,1])me(this.scene,this.material("#f8cf62"),a*6.5,1.4,o,.24,.22,r),me(this.scene,this.material("#fcebc8"),a*6.5,.65,o,.17,.14,r)}for(let n of Kn){let i=new Pe;i.setAttribute("position",new fe([-4.75,.03,5,4.75,.03,5,-4.75,.85,0,4.75,.85,0,-4.75,.03,0,4.75,.03,0],3)),i.setIndex([0,1,2,1,3,2,0,2,4,1,5,3,4,2,3,4,3,5]),i.computeVertexNormals();let r=new re(i,this.material("#f7b947")),o=new Le;o.position.set(en(n),0,-n*le),o.rotation.y=Qn(n-25),o.add(r),this.scene.add(o);for(let a of[-1,0,1]){let l=me(o,this.material("#fff0b3"),a*2.5,.46,2.5,.25,.025,2.6);l.rotation.x=Math.atan(.82/5)}}let e=en(be);for(let n=0;n<12;n++)for(let i=0;i<2;i++)me(this.scene,this.material((n+i)%2?"#fff6e0":"#1d2b3c"),e-5.5+n,.055,-be*le+i,1,.05,1);this.sign("FINISH","#fff5d2","#24364f",e,5.2,-be*le,7,1.4);for(let n of[-1,1])me(this.scene,this.material("#f7ca51"),e+n*5,2.7,-be*le,.25,5.4,.25)}makeScenery(){for(let t=-160;t<be+650;t+=52)if(!Oo.some(([e,n])=>t>e-30&&t<n+30))for(let e of[-1,1]){let n=(Math.sin(t*1.72+e*9)+1)/2,i=en(t)+e*(11+n*10),r=-t*le,o=1.2+n;this.instance("box","#8a6346",i,.8,r,.3,2,.3),this.instance("tree","#268b5c",i,2.2*o,r,o,o*1.7,o),this.instance("tree","#63b95c",i,3*o,r,o*.8,o*1.2,o*.8),t%104===0&&this.instance("hill","#85c57b",e*(33+n*28),0,r,14,10+n*8,20)}for(let t=-100;t<be+1e3;t+=350)for(let e of[-1,1])this.instance("hill","#80b3b3",e*85,6,-t*le,28,28,32),this.instance("hill","#e9f7f7",e*65,38,-t*le,8,2,3)}makeTunnels(){this.tunnels=[];let t=new ur({color:"#26374c",side:Ke,shininess:5}),e=ku(6.65,3.2,.35,.18),n=ku(6.8,3.2,1.1,.9);for(let[i,r]of xn){let o=new Le;o.position.set(en(i),0,-i*le);let a=(r-i)*le;o.add(new re(Ey(a),t));for(let c of[-1,1])me(o,t,c*7.1,1.6,-a/2,.6,3.2,a),me(o,this.material("#e9bd60",!0),c*6.7,.35,-a/2,.07,.07,a);for(let c=0;c<=a;c+=6){let h=new re(e,this.material("#496179"));h.position.z=-c,o.add(h);for(let d of[-1,1])me(o,this.material("#fff0b9",!0),d*6.5,3,-c-.8,.13,.22,1.1)}for(let c of[0,a]){let h=new re(n,this.material("#f4c268"));h.position.z=-c,o.add(h)}let l=new Map;o.traverse(c=>{c.isMesh&&(l.has(c.material)||l.set(c.material,c.material.clone()),c.material=l.get(c.material))}),o.userData.materials=[...l.values()],this.scene.add(o),this.tunnels.push(o)}}sign(t,e,n,i,r,o,a,l){let c=wx.createCanvas();c.width=512,c.height=128;let h=c.getContext("2d");h.fillStyle=e,h.fillRect(0,0,512,128),h.fillStyle=n,h.font="bold 48px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(t,256,64);let d=new Gi(c);d.colorSpace=Je;let u=new re(new Zn(a,l),new Qe({map:d,side:Ke}));return u.position.set(i,r,o),u.userData.sign={surface:c,label:t},this.scene.add(u),u}updateSign(t,e,n,i){let{surface:r}=t.userData.sign,o=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,r.width,r.height),o.fillStyle=i,o.font="bold 48px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(e,r.width/2,r.height/2),t.userData.sign.label=e,t.material.map.needsUpdate=!0}makeGates(){this.gateMarkers=[];let t=nl(n=>this.material(n)),e=new Pe;e.setAttribute("position",new fe([-.65,0,.3,0,0,-.4,.65,0,.3,.43,0,.48,0,0,.02,-.43,0,.48],3)),e.setIndex([0,1,4,0,4,5,1,2,3,1,3,4]);for(let n of Jn){let i=en(n.at),r=-n.at*le;for(let l of[-1,1])me(this.scene,this.material("#f5c14e"),i+l*5.4,2.8,r,.3,5.6,.3);let o=this.sign("","#fff4d5","#287750",i,5.3,r,7,1.4),a=Ds.map(l=>{let c=this.sign("","#f0d49a","#244837",i+l*qe,1.5,r,2.1,.7),h=me(this.scene,this.material("#88d47f"),i+l*qe,.06,r+3,2.5,.06,9),d=new Le;d.position.set(i+l*qe,2.35,r);let u=Object.fromEntries(Vo.map(p=>[p.id,t[p.id].clone()])),f=new re(il(n.at-260,n.at,l*qe-1.2,l*qe+1.2,.065),new Qe({color:"#a2f3aa",transparent:!0,opacity:.18,depthWrite:!1})),m=new Le,x=new Qe({color:"#d6ffbb",transparent:!0,opacity:.8,depthWrite:!1,side:Ke});for(let p=n.at-220;p<n.at;p+=40){let g=new re(e,x),_=Ln(p,l*qe);g.position.set(_.x,.115,_.z),g.rotation.y=Qn(p),m.add(g)}return this.scene.add(d,f,m),{label:c,patch:h,fruit:d,models:u,pad:f,chevrons:m,arrowMaterial:x}});this.gateMarkers.push({header:o,choices:a})}}updateGateGuidance(t){let e=t.state==="race"?t.upcomingGate():null;this.gateMarkers.forEach((n,i)=>{let r=t.gates[i],o=t.gateFeedback&&t.gateFeedback.index===i&&t.gateFeedback.hit,a=e===r||t.state==="race"&&o,l=Math.abs(t.lane-r.lane)<.3;n.pad.visible=n.chevrons.visible=!!a,n.pad.material.opacity=o?t.gateFeedback.time*.2:l?.23:.13,n.arrowMaterial.opacity=.7+Math.sin(t.elapsed*4)*.12,n.fruit.visible=!t.gatesDone[i]})}makeObstacles(){let t=[!1,!0].map(e=>{let n=new Le;if(e){me(n,this.material("#ee8358"),0,.85,0,2.4,1.25,.55);for(let r of[-.8,0,.8]){let o=me(n,this.material("#fff1bd"),r,.85,.29,.28,1.1,.03);o.rotation.z=-.4}for(let r of[-1,1])me(n,this.material("#344257"),r*.85,.15,0,.45,.3,.85)}else{let r=new re(new Pn(.6,.7,1.3,12),this.material("#f59e47"));r.position.y=.65,n.add(r);let o=new re(new Pn(.65,.65,.22,12),this.material("#fff4cf"));o.position.y=.8,n.add(o)}let i=e?.75:.65;return n.children.forEach(r=>{r.position.y-=i}),n});this.obstacleMeshes=Array.from({length:Ho},()=>{let e=new Le;return e.add(t[0].clone(),t[1].clone()),this.scene.add(e),e})}resetLayout(t,e){this.obstacleMeshes.forEach((n,i)=>{let r=t[i],o=Ln(r.at,r.lane*qe);n.position.set(o.x,r.big?.75:.65,o.z),n.rotation.set(0,Qn(r.at),0),n.userData.big=r.big,n.children[0].visible=!r.big,n.children[1].visible=r.big}),this.gateMarkers.forEach((n,i)=>{let r=e[i];this.updateSign(n.header,r.fruit.english,"#fff4d5","#287750"),n.choices.forEach((o,a)=>{let l=Ds[a]===r.lane;this.updateSign(o.label,r.choices[a].name,l?"#b2ec97":"#f0d49a","#244837"),o.patch.visible=l,o.pad.visible=o.chevrons.visible=!1,o.fruit.clear(),o.fruit.add(o.models[r.choices[a].id]),o.fruit.visible=!0,l&&Object.assign(n,{pad:o.pad,chevrons:o.chevrons,arrowMaterial:o.arrowMaterial,fruit:o.fruit})})})}makeCar(){this.car=new Le,this.chassis=new Le,this.car.add(this.chassis);let t=this.material("#e84646");me(this.chassis,t,0,.65,0,1.8,.5,3.2),me(this.chassis,t,0,.9,-.85,1.7,.25,1.35),me(this.chassis,this.material("#243d53"),0,1.15,0,1.35,.65,1.35),me(this.chassis,t,0,1.52,.05,1.45,.13,1.25);for(let e of[-1,1])me(this.chassis,this.material("#fff0ce"),e*.24,1.035,-.9,.18,.025,1.3),me(this.chassis,this.material("#fff0ce"),e*.24,1.6,.05,.18,.025,1.25),me(this.chassis,this.material("#fff0ce"),e*.24,.92,1.15,.18,.025,.85),me(this.chassis,this.material("#fc5550",!0),e*.61,.78,1.62,.38,.18,.06),me(this.chassis,this.material("#fff8c5",!0),e*.62,.85,-1.62,.3,.15,.05),me(this.chassis,this.material("#26364a"),e*.62,1.12,1.25,.1,.45,.1);me(this.chassis,t,0,1.36,1.3,2,.12,.5),this.wheels=[];for(let e of[-.98,.98])for(let n of[-.95,1.02]){let i=new Le;i.position.set(e,.43,n);let r=new Le;i.add(r),this.car.add(i);let o=new re(new Pn(.43,.43,.32,14),this.material("#202c3b"));o.rotation.z=Math.PI/2,r.add(o);let a=new re(new Pn(.23,.23,.34,10),this.material("#e6c76b"));a.rotation.z=Math.PI/2,r.add(a),this.wheels.push({steering:i,spin:r,front:n<0})}this.flames=[];for(let e of[-1,1]){let n=new re(new or(.16,1,8),new Qe({color:"#ffc767",transparent:!0,opacity:.9}));n.rotation.x=Math.PI/2,n.position.set(e*.45,.45,1.9),this.chassis.add(n),this.flames.push(n)}this.chassis.children.forEach(e=>{e.position.y-=.65}),this.chassis.position.y=.65,this.shadow=new re(new Ro(1.5,24),new Qe({color:"#1b3029",transparent:!0,opacity:.25,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(.8,1.45,1),this.scene.add(this.car,this.shadow)}makeOverlay(){this.overlayScene=new bi,this.overlayCamera=new Mi(-1,1,1,-1,0,2),this.overlayCamera.position.z=1,this.hudTexture=new Gi(Re),this.hudTexture.colorSpace=Je,this.hudTexture.minFilter=Ne,this.hudTexture.generateMipmaps=!1;let t=new re(new Zn(2,2),new Qe({map:this.hudTexture,transparent:!0,depthTest:!1,depthWrite:!1}));t.renderOrder=2,this.overlayScene.add(t),this.windPositions=new Float32Array(324),this.windColors=new Float32Array(432);let e=new Pe;e.setAttribute("position",new De(this.windPositions,3).setUsage(Is)),e.setAttribute("tint",new De(this.windColors,4).setUsage(Is)),this.wind=new re(e,new mn({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec4 tint; varying vec4 vTint; void main(){ vTint=tint; gl_Position=vec4(position,1.0); }",fragmentShader:"varying vec4 vTint; void main(){ gl_FragColor=vTint; }"})),this.wind.frustumCulled=!1,this.wind.renderOrder=1,this.overlayScene.add(this.wind)}updateWind(t,e){let n=pe((t.speed-90)/185,0,1);if(this.wind.visible=t.state==="race"&&n>0,!this.wind.visible)return;let i=pe(Math.min((zo-t.boost)/.16,t.boost/.32),0,1),r=0;for(let o of[-1,1])for(let a=0;a<9;a++){let l=(t.progress/(118+a*11)+a*.618+(o>0?.31:0))%1,c=l*(.32+.68*l),h=o*(.56+c*.57),d=Math.sin(a*2.4+o)*1.25,u=d*Math.abs(h),f=o*Math.max(.56,Math.abs(h)-(.06+n*.13+i*.1)),m=d*Math.abs(f),x=(.002+n*.003)*c,p=pe((n+i*.18-a*.1)*4,0,1)*pe(Math.min(l/.2,(1-l)/.15),0,1)*(.25+n*.45)*(1-e*.3);for(let[g,_,y]of[[f,m,0],[h,u-x,p],[h,u+x,p],[f,m,0],[h,u+x,p],[f,m,0]])this.windPositions.set([g,_,0],r*3),this.windColors.set([1-i*.35,.96,1,y],r*4),r++}this.wind.geometry.attributes.position.needsUpdate=!0,this.wind.geometry.attributes.tint.needsUpdate=!0}render(t){this.renderer.outputColorSpace=Je,this.renderer.autoClear=!1;let e=Math.min(t.progress+tn,be);for(let c of this.trackChunks.values()){let h=c.userData.start;c.visible=h+wi>=e-400&&h<=e+2600}let n=0,i=0;for(let c of Kn)e>=c-50&&e<c&&(n=.03+(e-c+50)/50*.82,i=Math.atan(.82/5));if(t.jump>0){let c=1-t.jump/1.15;n=Math.sin(Math.PI*c)*2.5+.85*(1-c),i=Math.cos(Math.PI*c)*.15}let r=Ln(e,t.lane*qe);this.car.position.set(r.x,n,r.z),this.car.rotation.y=Qn(e)+t.motion.steerYaw,this.car.rotation.x=i,this.chassis.position.y=.65+t.motion.heave.position,this.chassis.rotation.set(t.motion.pitch.position,0,t.motion.roll.position),this.shadow.position.set(this.car.position.x,.08,this.car.position.z),this.shadow.material.opacity=.25-n*.045;for(let c of this.wheels)c.spin.rotation.x=-t.progress*le/.43,c.steering.rotation.y=c.front?t.motion.steerYaw*1.2:0;for(let c of this.flames)c.visible=t.state==="race"&&t.speed>110,c.scale.y=.25+t.speed/400+(t.boost>0?.8:0),c.material.color.set(t.boost>0?"#77edff":"#ffc767");let o=t.cameraRig;this.camera.position.set(o.x,4.5+t.motion.heave.position*.3,-e*le+o.distance),this.cameraTarget.set(o.lookX,1.4,-e*le-o.lookDistance),this.camera.lookAt(this.cameraTarget);let a=-this.camera.position.z/le,l=0;for(let[c,h]of xn)l=Math.max(l,pe(Math.min(a-c,h-a)/35,0,1));this.tunnels.forEach((c,h)=>{let[d,u]=xn[h],f=pe((550-(d-e))/80,0,1);c.visible=f>0&&e<u+200;for(let m of c.userData.materials){let x=f<1;m.transparent!==x&&(m.transparent=x,m.needsUpdate=!0),m.opacity=f}}),this.sun.intensity=2.1-l*1.8,this.scene.background.set("#8ddbf3"),this.scene.fog.color.copy(this.scene.background),this.obstacleMeshes.forEach((c,h)=>{let d=t.physics.bodies[h];c.position.copy(d.position),c.quaternion.copy(d.quaternion)}),this.updateGateGuidance(t),this.updateWind(t,l),this.hudTexture.needsUpdate=!0,this.renderer.info.reset(),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.overlayScene,this.overlayCamera)}resize(t,e){this.hudTexture.dispose(),Re.width=t,Re.height=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.hudTexture.needsUpdate=!0}};function sl(){return{position:0,velocity:0}}function rl(s,t,e,n,i){s.velocity+=((t-s.position)*e-s.velocity*n)*i,s.position+=s.velocity*i}var pr=class{constructor(){this.reset(0)}reset(t){this.roll=sl(),this.pitch=sl(),this.heave=sl(),this.steerYaw=0,this.previousSpeed=t,this.lateralSpeed=0}update(t,e){if(e<=0)return;let n=t.lane;t.lane+=(t.targetLane-t.lane)*(1-Math.exp(-18*e)),this.lateralSpeed=(t.lane-n)*qe/e;let i=(t.speed-this.previousSpeed)*.1/e;this.previousSpeed=t.speed;let r=pe(this.lateralSpeed*.025,-.13,.13),o=pe(i*.007,-.1,.075),a=pe(-Math.atan2(this.lateralSpeed,Math.max(8,t.speed*.1)),-.2,.2);this.steerYaw+=(a-this.steerYaw)*(1-Math.exp(-14*e));let l=Math.ceil(e/(1/120)),c=e/l;for(let h=0;h<l;h++)rl(this.roll,r,145,15,c),rl(this.pitch,o,135,13,c),rl(this.heave,0,190,11,c);this.heave.position=pe(this.heave.position,-.17,.14)}land(){this.heave.velocity-=1.9,this.pitch.velocity-=.38}impact(t,e){let n=pe(e/225,.35,1.3);this.roll.velocity+=t*1.5*n,this.pitch.velocity-=.9*n,this.heave.velocity-=.9*n}};var Ei=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new E);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new E);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],m=n[8],x=i[0],p=i[1],g=i[2],_=i[3],y=i[4],M=i[5],w=i[6],R=i[7],T=i[8];return r[0]=o*x+a*_+l*w,r[1]=o*p+a*y+l*R,r[2]=o*g+a*M+l*T,r[3]=c*x+h*_+d*w,r[4]=c*p+h*y+d*R,r[5]=c*g+h*M+d*T,r[6]=u*x+f*_+m*w,r[7]=u*p+f*y+m*R,r[8]=u*g+f*M+m*T,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new E);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,d=4,u;do{if(o=c-l,r[o+i*o]===0){for(a=o+1;a<c;a++)if(r[o+i*a]!==0){h=d;do u=d-h,r[u+i*o]+=r[u+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<c;a++){let f=r[o+i*a]/r[o+i*o];h=d;do u=d-h,r[u+i*a]=u<=o?0:r[u+i*a]-r[u+i*o]*f;while(--h)}}while(--l);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=Ay,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,d;do{if(r=l-a,i[r+n*r]===0){for(o=r+1;o<l;o++)if(i[r+n*o]!==0){c=h;do d=h-c,i[d+n*r]+=i[d+n*o];while(--c);break}}if(i[r+n*r]!==0)for(o=r+1;o<l;o++){let u=i[r+n*o]/i[r+n*r];c=h;do d=h-c,i[d+n*o]=d<=r?0:i[d+n*o]-i[d+n*r]*u;while(--c)}}while(--a);r=2;do{o=r-1;do{let u=i[r+n*o]/i[r+n*r];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*r]*u;while(--c)}while(o--)}while(--r);r=2;do{let u=1/i[r+n*r];c=n;do d=n-c,i[d+n*r]=i[d+n*r]*u;while(--c)}while(r--);r=2;do{o=2;do{if(d=i[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,f=n*l,m=i*l,x=r*o,p=r*a,g=r*l,_=this.elements;return _[0]=1-(u+m),_[1]=h-g,_[2]=d+p,_[3]=h+g,_[4]=1-(c+m),_[5]=f-x,_[6]=d-p,_[7]=f+x,_[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},Ay=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],E=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*i,e.y=l*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ei([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=Ty,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=Ry;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Vu),Vu.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);var Ty=new E,Ry=new E,Vu=new E,dn=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new E,this.upperBound=new E,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Hu),c=Hu),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Gu,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Gu,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(m<0||f>m)}},Hu=new E,Gu=[new E,new E,new E,new E,new E,new E,new E,new E],$o=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Zo=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},nn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new E),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=Cy,i=Py;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-r*l,e.y=i*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-r*c,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new E);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*i,d=c*i+l*n-o*r,u=c*r+o*i-a*n,f=-o*n-a*i-l*r;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,r=0),n===void 0){let d=o*o,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,m,x,p;return f=i*l+r*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),m=Math.sin(u),x=Math.sin((1-e)*u)/m,p=Math.sin(e*u)/m):(x=1-e,p=e),n.x=x*i+p*l,n.y=x*r+p*c,n.z=x*o+p*h,n.w=x*a+p*d,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(r*d+o*h-a*c),i.y+=u*(o*d+a*l-r*h),i.z+=u*(a*d+r*c-o*l),i.w+=u*(-r*l-o*c-a*h),i}},Cy=new E,Py=new E,Iy={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ot=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ot.idCounter=0;Ot.types=Iy;var ue=class s{constructor(t){t===void 0&&(t={}),this.position=new E,this.quaternion=new nn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),n.vsub(t,i),e.conjugate(Wu),Wu.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new E),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new E),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new E),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Wu=new nn,jo=class s extends Ot{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Ot.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new E;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new E;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new E,o=new E;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,l,c){let h=new E,d=-1,u=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let x=h.dot(o);x>u&&(u=x,d=m)}let f=[];for(let m=0;m<n.faces[d].length;m++){let x=n.vertices[n.faces[d][m]],p=new E;p.copy(x),r.vmult(p,p),i.vadd(p,p),f.push(p)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,r,o,a,l){let c=new E,h=new E,d=new E,u=new E,f=new E,m=new E,x=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let g=0;g!==p.uniqueAxes.length;g++){n.vmult(p.uniqueAxes[g],c);let _=p.testSepAxis(c,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(c))}else{let g=a?a.length:p.faces.length;for(let _=0;_<g;_++){let y=a?a[_]:_;c.copy(p.faceNormals[y]),n.vmult(c,c);let M=p.testSepAxis(c,t,e,n,i,r);if(M===!1)return!1;M<x&&(x=M,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){r.vmult(t.uniqueAxes[g],h);let _=p.testSepAxis(h,t,e,n,i,r);if(_===!1)return!1;_<x&&(x=_,o.copy(h))}else{let g=l?l.length:t.faces.length;for(let _=0;_<g;_++){let y=l?l[_]:_;h.copy(t.faceNormals[y]),r.vmult(h,h);let M=p.testSepAxis(h,t,e,n,i,r);if(M===!1)return!1;M<x&&(x=M,o.copy(h))}}for(let g=0;g!==p.uniqueEdges.length;g++){n.vmult(p.uniqueEdges[g],u);for(let _=0;_!==t.uniqueEdges.length;_++)if(r.vmult(t.uniqueEdges[_],f),u.cross(f,m),!m.almostZero()){m.normalize();let y=p.testSepAxis(m,t,e,n,i,r);if(y===!1)return!1;y<x&&(x=y,o.copy(m))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,ol),s.project(e,t,r,o,al);let l=ol[0],c=ol[1],h=al[0],d=al[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let n=new E,i=new E;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let l=new E,c=new E,h=new E,d=new E,u=new E,f=new E,m=new E,x=new E,p=this,g=[],_=i,y=g,M=-1,w=Number.MAX_VALUE;for(let v=0;v<p.faces.length;v++){l.copy(p.faceNormals[v]),n.vmult(l,l);let b=l.dot(t);b<w&&(w=b,M=v)}if(M<0)return;let R=p.faces[M];R.connectedFaces=[];for(let v=0;v<p.faces.length;v++)for(let b=0;b<p.faces[v].length;b++)R.indexOf(p.faces[v][b])!==-1&&v!==M&&R.connectedFaces.indexOf(v)===-1&&R.connectedFaces.push(v);let T=R.length;for(let v=0;v<T;v++){let b=p.vertices[R[v]],z=p.vertices[R[(v+1)%T]];b.vsub(z,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[M]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(b),n.vmult(f,f),e.vadd(f,f);let P=R.connectedFaces[v];m.copy(this.faceNormals[P]);let C=this.getPlaneConstantOfFace(P);x.copy(m),n.vmult(x,x);let B=C-x.dot(e);for(this.clipFaceAgainstPlane(_,y,x,B);_.length;)_.shift();for(;y.length;)_.push(y.shift())}m.copy(this.faceNormals[M]);let O=this.getPlaneConstantOfFace(M);x.copy(m),n.vmult(x,x);let H=O-x.dot(e);for(let v=0;v<_.length;v++){let b=x.dot(_[v])+H;if(b<=r&&(console.log(`clamped: depth=${b} to minDist=${r}`),b=r),b<=o){let z=_[v];if(b<=1e-6){let P={point:z,normal:x,depth:b};a.push(P)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,r<0)if(o<0){let d=new E;d.copy(c),e.push(d)}else{let d=new E;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){let d=new E;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new E);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,l,c,h,d,u=new E;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);let m=u;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(d===void 0||m.z>d)&&(d=m.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new E);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new E;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new E;t.vsub(c,h);let d=l.dot(h),u=new E;o.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=Ny,l=0,c=0,h=Dy,d=t.vertices;h.setZero(),ue.vectorToLocalFrame(n,i,e,a),ue.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let m=d[f].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},ol=[],al=[],Ly=new E,Ny=new E,Dy=new E,Ki=class s extends Ot{constructor(t){super({type:Ot.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=E,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new jo({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new E),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Si.set(r[o][0],r[o][1],r[o][2]),e.vmult(Si,Si),t.vadd(Si,Si),n(Si.x,Si.y,Si.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Nn[0].set(r.x,r.y,r.z),Nn[1].set(-r.x,r.y,r.z),Nn[2].set(-r.x,-r.y,r.z),Nn[3].set(-r.x,-r.y,-r.z),Nn[4].set(r.x,-r.y,-r.z),Nn[5].set(r.x,r.y,-r.z),Nn[6].set(-r.x,r.y,-r.z),Nn[7].set(r.x,-r.y,r.z);let o=Nn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Nn[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},Si=new E,Nn=[new E,new E,new E,new E,new E,new E,new E,new E],Ml={DYNAMIC:1,STATIC:2,KINEMATIC:4},bl={AWAKE:0,SLEEPY:1,SLEEPING:2},Jt=class s extends Zo{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new E,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new E,this.force=new E;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep!="undefined"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit!="undefined"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit!="undefined"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new nn,this.initQuaternion=new nn,this.previousQuaternion=new nn,this.interpolatedQuaternion=new nn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new E,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new Ei,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new Ei,this.fixedRotation=typeof t.fixedRotation!="undefined"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping!="undefined"?t.angularDamping:.01,this.linearFactor=new E(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new E(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new dn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new E),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new E),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new E),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new E,r=new nn;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=Fy,o=Uy,a=this.quaternion,l=this.aabb,c=By;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=zy,i=Oy;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=Vy;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;let n=Hy,i=Gy;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=Wy;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=qy;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new E),this.type!==s.DYNAMIC)return;let n=Xy,i=Yy;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=$y;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ki.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new E;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let m=d.elements,x=this.angularFactor,p=l.x*x.x,g=l.y*x.y,_=l.z*x.z;r.x+=t*(m[0]*p+m[1]*g+m[2]*_),r.y+=t*(m[3]*p+m[4]*g+m[5]*_),r.z+=t*(m[6]*p+m[7]*g+m[8]*_),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Jt.idCounter=0;Jt.COLLIDE_EVENT_NAME="collide";Jt.DYNAMIC=Ml.DYNAMIC;Jt.STATIC=Ml.STATIC;Jt.KINEMATIC=Ml.KINEMATIC;Jt.AWAKE=bl.AWAKE;Jt.SLEEPY=bl.SLEEPY;Jt.SLEEPING=bl.SLEEPING;Jt.wakeupEvent={type:"wakeup"};Jt.sleepyEvent={type:"sleepy"};Jt.sleepEvent={type:"sleep"};var Fy=new E,Uy=new nn,By=new dn,zy=new Ei,Oy=new Ei,ky=new Ei,Vy=new E,Hy=new E,Gy=new E,Wy=new E,qy=new E,Xy=new E,Yy=new E,$y=new E,Jo=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Jt.STATIC)!==0||t.sleepState===Jt.SLEEPING)&&((e.type&Jt.STATIC)!==0||e.sleepState===Jt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=Zy;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=jy,i=Jy,r=Ky,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new E;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Zy=new E;new E;new nn;new E;var jy={keys:[]},Jy=[],Ky=[];new E;var hM=new E;new E;var dl=class extends Jo{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Bs=class{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},nd,id,sd,rd,od,ad,cd,wl={CLOSEST:1,ANY:2,ALL:4};nd=Ot.types.SPHERE;id=Ot.types.PLANE;sd=Ot.types.BOX;rd=Ot.types.CYLINDER;od=Ot.types.CONVEXPOLYHEDRON;ad=Ot.types.HEIGHTFIELD;cd=Ot.types.TRIMESH;var yn=class s{get[nd](){return this._intersectSphere}get[id](){return this._intersectPlane}get[sd](){return this._intersectBox}get[rd](){return this._intersectConvex}get[od](){return this._intersectConvex}get[ad](){return this._intersectHeightfield}get[cd](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new E),e===void 0&&(e=new E),this.from=t.clone(),this.to=e.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Bs,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Bs,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask!="undefined"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup!="undefined"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse!="undefined"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(qu),cl.length=0,t.broadphase.aabbQuery(t,qu,cl),this.intersectBodies(cl),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Qy,r=tv;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(gv(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,l=this.direction,c=new E(0,0,1);e.vmult(c,c);let h=new E;o.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let m=new E,x=new E,p=new E;o.vsub(n,m);let g=-c.dot(m)/f;l.scale(g,x),o.vadd(x,p),this.reportIntersection(c,p,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=ev;o.from.copy(this.from),o.to.copy(this.to),ue.pointToLocalFrame(n,e,o.from,o.from),ue.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=nv,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new dn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let m=c;m<d;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),ue.pointToWorldFrame(n,e,t.pillarOffset,Go),this._intersectConvex(t.pillarConvex,e,Go,i,r,Xu),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),ue.pointToWorldFrame(n,e,t.pillarOffset,Go),this._intersectConvex(t.pillarConvex,e,Go,i,r,Xu)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,f=iv,m=sv;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let x=(-h-Math.sqrt(u))/(2*c),p=(-h+Math.sqrt(u))/(2*c);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=rv,l=Yu,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,m=this.from,x=this.to,p=m.distanceTo(x),g=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<g;y++){let M=c?c[y]:y,w=h[M],R=u[M],T=e,O=n;l.copy(d[w[0]]),T.vmult(l,l),l.vadd(O,l),l.vsub(m,l),T.vmult(R,a);let H=f.dot(a);if(Math.abs(H)<this.precision)continue;let v=a.dot(l)/H;if(!(v<0)){f.scale(v,cn),cn.vadd(m,cn),An.copy(d[w[0]]),T.vmult(An,An),O.vadd(An,An);for(let b=1;!_.shouldStop&&b<w.length-1;b++){Dn.copy(d[w[b]]),Fn.copy(d[w[b+1]]),T.vmult(Dn,Dn),T.vmult(Fn,Fn),O.vadd(Dn,Dn),O.vadd(Fn,Fn);let z=cn.distanceTo(m);!(s.pointInTriangle(cn,An,Dn,Fn)||s.pointInTriangle(cn,Dn,An,Fn))||z>p||this.reportIntersection(a,cn,r,i,M)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=cv,l=pv,c=mv,h=Yu,d=lv,u=hv,f=uv,m=fv,x=dv,p=t.indices;t.vertices;let g=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),ue.vectorToLocalFrame(n,e,y,d),ue.pointToLocalFrame(n,e,g,u),ue.pointToLocalFrame(n,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let M=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let w=0,R=l.length;!this.result.shouldStop&&w!==R;w++){let T=l[w];t.getNormal(T,a),t.getVertex(p[T*3],An),An.vsub(u,h);let O=d.dot(a),H=a.dot(h)/O;if(H<0)continue;d.scale(H,cn),cn.vadd(u,cn),t.getVertex(p[T*3+1],Dn),t.getVertex(p[T*3+2],Fn);let v=cn.distanceSquared(u);!(s.pointInTriangle(cn,Dn,An,Fn)||s.pointInTriangle(cn,An,Dn,Fn))||v>M||(ue.vectorToWorldFrame(e,a,x),ue.pointToWorldFrame(n,e,cn,m),this.reportIntersection(x,m,r,i,T))}l.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r!="undefined"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ji),n.vsub(e,mr),t.vsub(e,ll);let r=Ji.dot(Ji),o=Ji.dot(mr),a=Ji.dot(ll),l=mr.dot(mr),c=mr.dot(ll),h,d;return(h=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&h+d<r*l-o*o}};yn.CLOSEST=wl.CLOSEST;yn.ANY=wl.ANY;yn.ALL=wl.ALL;var qu=new dn,cl=[],mr=new E,ll=new E,Qy=new E,tv=new nn,cn=new E,An=new E,Dn=new E,Fn=new E;new E;new Bs;var Xu={faceList:[0]},Go=new E,ev=new yn,nv=[],iv=new E,sv=new E,rv=new E,ov=new E,av=new E,Yu=new E,cv=new E,lv=new E,hv=new E,uv=new E,dv=new E,fv=new E;new dn;var pv=[],mv=new ue,Ji=new E,Wo=new E;function gv(s,t,e){e.vsub(s,Ji);let n=Ji.dot(t);return t.scale(n,Wo),Wo.vadd(s,Wo),e.distanceTo(Wo)}var Ko=class s extends Jo{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=i[a];for(l=a+1;l<r;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let m=a[f],x=m.position.x;t+=x,e+=x*x;let p=m.position.y;n+=p,i+=p*p;let g=m.position.z;r+=g,o+=g*g}let h=e-t*t*c,d=i-n*n*c,u=o-r*r*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Qo=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},fl=class s{constructor(t,e,n){n===void 0&&(n={}),n=Qo.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};fl.idCounter=0;var ta=class{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},vr=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new ta,this.jacobianElementB=new ta,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return r.scale(c,$u),a.scale(h,Zu),n.invInertiaWorldSolve.vmult(o,ju),i.invInertiaWorldSolve.vmult(l,Ju),t.multiplyVectors($u,ju)+e.multiplyVectors(Zu,Ju)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,qo),c+=qo.dot(t.rotational),l.vmult(e.rotational,qo),c+=qo.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=xv;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};vr.idCounter=0;var $u=new E,Zu=new E,ju=new E,Ju=new E,qo=new E,xv=new E,pl=class extends vr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,l=yv,c=vv,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=_v,x=this.jacobianElementA,p=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(x.spatial),l.negate(x.rotational),p.spatial.copy(g),p.rotational.copy(c),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let _=g.dot(m),y=this.restitution+1,M=y*u.dot(g)-y*h.dot(g)+f.dot(c)-d.dot(l),w=this.computeGiMf();return-_*e-M*n-t*w}getImpactVelocityAlongNormal(){let t=Mv,e=bv,n=wv,i=Sv,r=Ev;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},yv=new E,vv=new E,_v=new E,Mv=new E,bv=new E,wv=new E,Sv=new E,Ev=new E;var uM=new E,dM=new E;var fM=new E,pM=new E;new E;new E;var mM=new E,gM=new E;var xM=new E,yM=new E,ea=class extends vr{constructor(t,e,n){super(t,e,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=Av,o=Tv,a=this.t;n.cross(a,r),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},Av=new E,Tv=new E,na=class s{constructor(t,e,n){n=Qo.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};na.idCounter=0;var ia=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction!="undefined"?t.friction:-1,this.restitution=typeof t.restitution!="undefined"?t.restitution:-1}};ia.idCounter=0;var vM=new E,_M=new E,MM=new E,bM=new E,wM=new E,SM=new E,EM=new E,AM=new E,TM=new E,RM=new E,CM=new E;var PM=new E,IM=new E;new E;new E;new E;var LM=new E,NM=new E,DM=new E;new yn;new E;var FM=new E,UM=new E,BM=[new E(1,0,0),new E(0,1,0),new E(0,0,1)],zM=new E;var OM=new E,kM=new E,VM=new E;var HM=new E,GM=new E,WM=new E,qM=new E;var XM=new E,YM=new E,$M=new E;var ZM=new E,jM=new E;var JM=new E,KM=new E,QM=new E,t1=new E,e1=new E,n1=new E,i1=new E,sa=class extends jo{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;o.push(new E(-e*u(0),-n*.5,e*d(0))),c.push(0),o.push(new E(-t*u(0),n*.5,t*d(0))),h.push(1);for(let m=0;m<r;m++){let x=2*Math.PI/r*(m+1),p=2*Math.PI/r*(m+.5);m<r-1?(o.push(new E(-e*u(x),-n*.5,e*d(x))),c.push(2*m+2),o.push(new E(-t*u(x),n*.5,t*d(x))),h.push(2*m+3),l.push([2*m,2*m+1,2*m+3,2*m+2])):l.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new E(-u(p),0,d(p)))}l.push(c),a.push(new E(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=Ot.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var ra=class extends Ot{constructor(){super({type:Ot.types.PLANE}),this.worldNormal=new E,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new E),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){ti.set(0,0,1),e.vmult(ti,ti);let r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),ti.x===1?i.x=t.x:ti.x===-1&&(n.x=t.x),ti.y===1?i.y=t.y:ti.y===-1&&(n.y=t.y),ti.z===1?i.z=t.z:ti.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},ti=new E;var s1=new E,r1=new E,o1=new E,a1=new E,c1=new E,l1=new E,h1=new E,u1=new E,d1=new E;var f1=new E,p1=new dn;var m1=new E,g1=new dn,x1=new E,y1=new E,v1=new E,_1=new E,M1=new E,b1=new E,w1=new E,S1=new dn,E1=new E,A1=new ue,T1=new dn,ml=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},gl=class extends ml{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,d,u,f,m,x,p;if(a!==0)for(let M=0;M!==c;M++)l[M].updateSolveMassProperties();let g=Cv,_=Pv,y=Rv;g.length=a,_.length=a,y.length=a;for(let M=0;M!==a;M++){let w=o[M];y[M]=0,_[M]=w.computeB(h),g[M]=1/w.computeC()}if(a!==0){for(let R=0;R!==c;R++){let T=l[R],O=T.vlambda,H=T.wlambda;O.set(0,0,0),H.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let R=0;R!==a;R++){let T=o[R];d=_[R],u=g[R],p=y[R],x=T.computeGWlambda(),f=u*(d-x-T.eps*p),p+f<T.minForce?f=T.minForce-p:p+f>T.maxForce&&(f=T.maxForce-p),y[R]+=f,m+=f>0?f:-f,T.addToWlambda(f)}if(m*m<r)break}for(let R=0;R!==c;R++){let T=l[R],O=T.velocity,H=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),O.vadd(T.vlambda,O),T.wlambda.vmul(T.angularFactor,T.wlambda),H.vadd(T.wlambda,H)}let M=o.length,w=1/h;for(;M--;)o[M].multiplier=y[M]*w}return n}},Rv=[],Cv=[],Pv=[];var R1=Jt.STATIC;var xl=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},yl=class extends xl{constructor(){super(...arguments),this.type=E}constructObject(){return new E}},ye={sphereSphere:Ot.types.SPHERE,spherePlane:Ot.types.SPHERE|Ot.types.PLANE,boxBox:Ot.types.BOX|Ot.types.BOX,sphereBox:Ot.types.SPHERE|Ot.types.BOX,planeBox:Ot.types.PLANE|Ot.types.BOX,convexConvex:Ot.types.CONVEXPOLYHEDRON,sphereConvex:Ot.types.SPHERE|Ot.types.CONVEXPOLYHEDRON,planeConvex:Ot.types.PLANE|Ot.types.CONVEXPOLYHEDRON,boxConvex:Ot.types.BOX|Ot.types.CONVEXPOLYHEDRON,sphereHeightfield:Ot.types.SPHERE|Ot.types.HEIGHTFIELD,boxHeightfield:Ot.types.BOX|Ot.types.HEIGHTFIELD,convexHeightfield:Ot.types.CONVEXPOLYHEDRON|Ot.types.HEIGHTFIELD,sphereParticle:Ot.types.PARTICLE|Ot.types.SPHERE,planeParticle:Ot.types.PLANE|Ot.types.PARTICLE,boxParticle:Ot.types.BOX|Ot.types.PARTICLE,convexParticle:Ot.types.PARTICLE|Ot.types.CONVEXPOLYHEDRON,cylinderCylinder:Ot.types.CYLINDER,sphereCylinder:Ot.types.SPHERE|Ot.types.CYLINDER,planeCylinder:Ot.types.PLANE|Ot.types.CYLINDER,boxCylinder:Ot.types.BOX|Ot.types.CYLINDER,convexCylinder:Ot.types.CONVEXPOLYHEDRON|Ot.types.CYLINDER,heightfieldCylinder:Ot.types.HEIGHTFIELD|Ot.types.CYLINDER,particleCylinder:Ot.types.PARTICLE|Ot.types.CYLINDER,sphereTrimesh:Ot.types.SPHERE|Ot.types.TRIMESH,planeTrimesh:Ot.types.PLANE|Ot.types.TRIMESH},vl=class{get[ye.sphereSphere](){return this.sphereSphere}get[ye.spherePlane](){return this.spherePlane}get[ye.boxBox](){return this.boxBox}get[ye.sphereBox](){return this.sphereBox}get[ye.planeBox](){return this.planeBox}get[ye.convexConvex](){return this.convexConvex}get[ye.sphereConvex](){return this.sphereConvex}get[ye.planeConvex](){return this.planeConvex}get[ye.boxConvex](){return this.boxConvex}get[ye.sphereHeightfield](){return this.sphereHeightfield}get[ye.boxHeightfield](){return this.boxHeightfield}get[ye.convexHeightfield](){return this.convexHeightfield}get[ye.sphereParticle](){return this.sphereParticle}get[ye.planeParticle](){return this.planeParticle}get[ye.boxParticle](){return this.boxParticle}get[ye.convexParticle](){return this.convexParticle}get[ye.cylinderCylinder](){return this.convexConvex}get[ye.sphereCylinder](){return this.sphereConvex}get[ye.planeCylinder](){return this.planeConvex}get[ye.boxCylinder](){return this.boxConvex}get[ye.convexCylinder](){return this.convexConvex}get[ye.heightfieldCylinder](){return this.heightfieldCylinder}get[ye.particleCylinder](){return this.particleCylinder}get[ye.sphereTrimesh](){return this.sphereTrimesh}get[ye.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new yl,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new pl(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,x=m.length?m.pop():new ea(n,i,u*f),p=m.length?m.pop():new ea(n,i,u*f);return x.bi=p.bi=n,x.bj=p.bj=i,x.minForce=p.minForce=-u*f,x.maxForce=p.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(x.t,p.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),p.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=p.enabled=t.enabled,e.push(x,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];ji.setZero(),Fs.setZero(),Us.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(ji.vadd(e.ni,ji),Fs.vadd(e.ri,Fs),Us.vadd(e.rj,Us)):(ji.vsub(e.ni,ji),Fs.vadd(e.rj,Fs),Us.vadd(e.ri,Us));let o=1/t;Fs.scale(o,n.ri),Us.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),ji.normalize(),ji.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=Nv,c=Dv,h=Iv,d=Lv;for(let u=0,f=t.length;u!==f;u++){let m=t[u],x=e[u],p=null;m.material&&x.material&&(p=n.getContactMaterial(m.material,x.material)||null);let g=m.type&Jt.KINEMATIC&&x.type&Jt.STATIC||m.type&Jt.STATIC&&x.type&Jt.KINEMATIC||m.type&Jt.KINEMATIC&&x.type&Jt.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],l),m.quaternion.vmult(m.shapeOffsets[_],h),h.vadd(m.position,h);let y=m.shapes[_];for(let M=0;M<x.shapes.length;M++){x.quaternion.mult(x.shapeOrientations[M],c),x.quaternion.vmult(x.shapeOffsets[M],d),d.vadd(x.position,d);let w=x.shapes[M];if(!(y.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(d)>y.boundingSphereRadius+w.boundingSphereRadius)continue;let R=null;y.material&&w.material&&(R=n.getContactMaterial(y.material,w.material)||null),this.currentContactMaterial=R||p||n.defaultContactMaterial;let T=y.type|w.type,O=this[T];if(O){let H=!1;y.type<w.type?H=O.call(this,y,w,h,d,l,c,m,x,y,w,g):H=O.call(this,w,y,d,h,c,l,x,m,y,w,g),H&&g&&(n.shapeOverlapKeeper.set(y.id,w.id),n.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Xo),u.ni.scale(u.ni.dot(Xo),Ku),Xo.vsub(Ku,u.rj),-Xo.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,m=u.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(l.position,m),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,d)}sphereBox(t,e,n,i,r,o,a,l,c,h,d){let u=this.v3pool,f=o_;n.vsub(i,Yo),e.getSideNormals(f,o);let m=t.radius,x=!1,p=c_,g=l_,_=h_,y=null,M=0,w=0,R=0,T=null;for(let F=0,X=f.length;F!==X&&x===!1;F++){let V=i_;V.copy(f[F]);let G=V.length();V.normalize();let ct=Yo.dot(V);if(ct<G+m&&ct>0){let ot=s_,lt=r_;ot.copy(f[(F+1)%3]),lt.copy(f[(F+2)%3]);let vt=ot.length(),tt=lt.length();ot.normalize(),lt.normalize();let mt=Yo.dot(ot),At=Yo.dot(lt);if(mt<vt&&mt>-vt&&At<tt&&At>-tt){let Tt=Math.abs(ct-G-m);if((T===null||Tt<T)&&(T=Tt,w=mt,R=At,y=G,p.copy(V),g.copy(ot),_.copy(lt),M++,d))return!0}}}if(M){x=!0;let F=this.createContactEquation(a,l,t,e,c,h);p.scale(-m,F.ri),F.ni.copy(p),F.ni.negate(F.ni),p.scale(y,p),g.scale(w,g),p.vadd(g,p),_.scale(R,_),p.vadd(_,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.vadd(i,F.rj),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}let O=u.get(),H=a_;for(let F=0;F!==2&&!x;F++)for(let X=0;X!==2&&!x;X++)for(let V=0;V!==2&&!x;V++)if(O.set(0,0,0),F?O.vadd(f[0],O):O.vsub(f[0],O),X?O.vadd(f[1],O):O.vsub(f[1],O),V?O.vadd(f[2],O):O.vsub(f[2],O),i.vadd(O,H),H.vsub(n,H),H.lengthSquared()<m*m){if(d)return!0;x=!0;let G=this.createContactEquation(a,l,t,e,c,h);G.ri.copy(H),G.ri.normalize(),G.ni.copy(G.ri),G.ri.scale(m,G.ri),G.rj.copy(O),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),G.rj.vadd(i,G.rj),G.rj.vsub(l.position,G.rj),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}u.release(O),O=null;let v=u.get(),b=u.get(),z=u.get(),P=u.get(),C=u.get(),B=f.length;for(let F=0;F!==B&&!x;F++)for(let X=0;X!==B&&!x;X++)if(F%3!==X%3){f[X].cross(f[F],v),v.normalize(),f[F].vadd(f[X],b),z.copy(n),z.vsub(b,z),z.vsub(i,z);let V=z.dot(v);v.scale(V,P);let G=0;for(;G===F%3||G===X%3;)G++;C.copy(n),C.vsub(P,C),C.vsub(b,C),C.vsub(i,C);let ct=Math.abs(V),ot=C.length();if(ct<f[G].length()&&ot<m){if(d)return!0;x=!0;let lt=this.createContactEquation(a,l,t,e,c,h);b.vadd(P,lt.rj),lt.rj.copy(lt.rj),C.negate(lt.ni),lt.ni.normalize(),lt.ri.copy(lt.rj),lt.ri.vadd(i,lt.ri),lt.ri.vsub(n,lt.ri),lt.ri.normalize(),lt.ri.scale(m,lt.ri),lt.ri.vadd(n,lt.ri),lt.ri.vsub(a.position,lt.ri),lt.rj.vadd(i,lt.rj),lt.rj.vsub(l.position,lt.rj),this.result.push(lt),this.createFrictionEquationsFromContact(lt,this.frictionResult)}}u.release(v,b,z,P,C)}planeBox(t,e,n,i,r,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,l,t,e,d)}convexConvex(t,e,n,i,r,o,a,l,c,h,d,u,f){let m=E_;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,u,f)){let x=[],p=A_;t.clipAgainstHull(n,r,e,i,o,m,-100,100,x);let g=0;for(let _=0;_!==x.length;_++){if(d)return!0;let y=this.createContactEquation(a,l,t,e,c,h),M=y.ri,w=y.rj;m.negate(y.ni),x[_].normal.negate(p),p.scale(x[_].depth,p),x[_].point.vadd(p,M),w.copy(x[_].point),M.vsub(n,M),w.vsub(i,w),M.vadd(n,M),M.vsub(a.position,M),w.vadd(i,w),w.vsub(l.position,w),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,i,r,o,a,l,c,h,d){let u=this.v3pool;n.vsub(i,u_);let f=e.faceNormals,m=e.faces,x=e.vertices,p=t.radius,g=!1;for(let _=0;_!==x.length;_++){let y=x[_],M=m_;o.vmult(y,M),i.vadd(M,M);let w=p_;if(M.vsub(n,w),w.lengthSquared()<p*p){if(d)return!0;g=!0;let R=this.createContactEquation(a,l,t,e,c,h);R.ri.copy(w),R.ri.normalize(),R.ni.copy(R.ri),R.ri.scale(p,R.ri),M.vsub(i,R.rj),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),R.rj.vadd(i,R.rj),R.rj.vsub(l.position,R.rj),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult);return}}for(let _=0,y=m.length;_!==y&&g===!1;_++){let M=f[_],w=m[_],R=g_;o.vmult(M,R);let T=x_;o.vmult(x[w[0]],T),T.vadd(i,T);let O=y_;R.scale(-p,O),n.vadd(O,O);let H=v_;O.vsub(T,H);let v=H.dot(R),b=__;if(n.vsub(T,b),v<0&&b.dot(R)>0){let z=[];for(let P=0,C=w.length;P!==C;P++){let B=u.get();o.vmult(x[w[P]],B),i.vadd(B,B),z.push(B)}if(n_(z,R,n)){if(d)return!0;g=!0;let P=this.createContactEquation(a,l,t,e,c,h);R.scale(-p,P.ri),R.negate(P.ni);let C=u.get();R.scale(-v,C);let B=u.get();R.scale(-p,B),n.vsub(i,P.rj),P.rj.vadd(B,P.rj),P.rj.vadd(C,P.rj),P.rj.vadd(i,P.rj),P.rj.vsub(l.position,P.rj),P.ri.vadd(n,P.ri),P.ri.vsub(a.position,P.ri),u.release(C),u.release(B),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult);for(let F=0,X=z.length;F!==X;F++)u.release(z[F]);return}else for(let P=0;P!==w.length;P++){let C=u.get(),B=u.get();o.vmult(x[w[(P+1)%w.length]],C),o.vmult(x[w[(P+2)%w.length]],B),i.vadd(C,C),i.vadd(B,B);let F=d_;B.vsub(C,F);let X=f_;F.unit(X);let V=u.get(),G=u.get();n.vsub(C,G);let ct=G.dot(X);X.scale(ct,V),V.vadd(C,V);let ot=u.get();if(V.vsub(n,ot),ct>0&&ct*ct<F.lengthSquared()&&ot.lengthSquared()<p*p){if(d)return!0;let lt=this.createContactEquation(a,l,t,e,c,h);V.vsub(i,lt.rj),V.vsub(n,lt.ni),lt.ni.normalize(),lt.ni.scale(p,lt.ri),lt.rj.vadd(i,lt.rj),lt.rj.vsub(l.position,lt.rj),lt.ri.vadd(n,lt.ri),lt.ri.vsub(a.position,lt.ri),this.result.push(lt),this.createFrictionEquationsFromContact(lt,this.frictionResult);for(let vt=0,tt=z.length;vt!==tt;vt++)u.release(z[vt]);u.release(C),u.release(B),u.release(V),u.release(ot),u.release(G);return}u.release(C),u.release(B),u.release(V),u.release(ot),u.release(G)}for(let P=0,C=z.length;P!==C;P++)u.release(z[P])}}}planeConvex(t,e,n,i,r,o,a,l,c,h,d){let u=M_,f=b_;f.set(0,0,1),r.vmult(f,f);let m=0,x=w_;for(let p=0;p!==e.vertices.length;p++)if(u.copy(e.vertices[p]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,x),f.dot(x)<=0){if(d)return!0;let _=this.createContactEquation(a,l,t,e,c,h),y=S_;f.scale(f.dot(x),y),u.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(f),u.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,r,o,a,l,c,h,d){let u=e.data,f=t.radius,m=e.elementSize,x=z_,p=B_;ue.pointToLocalFrame(i,o,n,p);let g=Math.floor((p.x-f)/m)-1,_=Math.ceil((p.x+f)/m)+1,y=Math.floor((p.y-f)/m)-1,M=Math.ceil((p.y+f)/m)+1;if(_<0||M<0||g>u.length||y>u[0].length)return;g<0&&(g=0),_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),g>=u.length&&(g=u.length-1),_>=u.length&&(_=u.length-1),M>=u[0].length&&(M=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);let w=[];e.getRectMinMax(g,y,_,M,w);let R=w[0],T=w[1];if(p.z-f>T||p.z+f<R)return;let O=this.result;for(let H=g;H<_;H++)for(let v=y;v<M;v++){let b=O.length,z=!1;if(e.getConvexTrianglePillar(H,v,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,l,t,e,d)),d&&z||(e.getConvexTrianglePillar(H,v,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,l,t,e,d)),d&&z))return!0;if(O.length-b>2)return}}boxHeightfield(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,r,o,a,l,c,h,d){let u=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=F_,p=U_,g=D_;ue.pointToLocalFrame(i,o,n,g);let _=Math.floor((g.x-m)/f)-1,y=Math.ceil((g.x+m)/f)+1,M=Math.floor((g.y-m)/f)-1,w=Math.ceil((g.y+m)/f)+1;if(y<0||w<0||_>u.length||M>u[0].length)return;_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),w<0&&(w=0),_>=u.length&&(_=u.length-1),y>=u.length&&(y=u.length-1),w>=u[0].length&&(w=u[0].length-1),M>=u[0].length&&(M=u[0].length-1);let R=[];e.getRectMinMax(_,M,y,w,R);let T=R[0],O=R[1];if(!(g.z-m>O||g.z+m<T))for(let H=_;H<y;H++)for(let v=M;v<w;v++){let b=!1;if(e.getConvexTrianglePillar(H,v,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(b=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,l,null,null,d,p,null)),d&&b||(e.getConvexTrianglePillar(H,v,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(b=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,l,null,null,d,p,null)),d&&b))return!0}}sphereParticle(t,e,n,i,r,o,a,l,c,h,d){let u=P_;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let m=this.createContactEquation(l,a,e,t,c,h);u.normalize(),m.rj.copy(u),m.rj.scale(t.radius,m.rj),m.ni.copy(u),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,l,c,h,d){let u=T_;u.set(0,0,1),a.quaternion.vmult(u,u);let f=R_;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let p=C_;u.scale(u.dot(i),p),i.vsub(p,p),x.rj.copy(p),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,l,t,e,d)}convexParticle(t,e,n,i,r,o,a,l,c,h,d){let u=-1,f=L_,m=N_,x=null,p=I_;if(p.copy(i),p.vsub(n,p),r.conjugate(Qu),Qu.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let g=0,_=t.faces.length;g!==_;g++){let y=[t.worldVertices[t.faces[g][0]]],M=t.worldFaceNormals[g];i.vsub(y[0],td);let w=-M.dot(td);if(x===null||Math.abs(w)<Math.abs(x)){if(d)return!0;x=w,u=g,f.copy(M)}}if(u!==-1){let g=this.createContactEquation(l,a,e,t,c,h);f.scale(x,m),m.vadd(i,m),m.vsub(n,m),g.rj.copy(m),f.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,y=g.rj;_.vadd(i,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(a.position,y),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,r,l,a,c,h,d)}particleCylinder(t,e,n,i,r,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,r,l,a,c,h,d)}sphereTrimesh(t,e,n,i,r,o,a,l,c,h,d){let u=Hv,f=Gv,m=Wv,x=qv,p=Xv,g=Yv,_=Jv,y=Vv,M=Ov,w=Kv;ue.pointToLocalFrame(i,o,n,p);let R=t.radius;_.lowerBound.set(p.x-R,p.y-R,p.z-R),_.upperBound.set(p.x+R,p.y+R,p.z+R),e.getTrianglesInAABB(_,w);let T=kv,O=t.radius*t.radius;for(let P=0;P<w.length;P++)for(let C=0;C<3;C++)if(e.getVertex(e.indices[w[P]*3+C],T),T.vsub(p,M),M.lengthSquared()<=O){if(y.copy(T),ue.pointToWorldFrame(i,o,y,T),T.vsub(n,M),d)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(M),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(T),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let P=0;P<w.length;P++)for(let C=0;C<3;C++){e.getVertex(e.indices[w[P]*3+C],u),e.getVertex(e.indices[w[P]*3+(C+1)%3],f),f.vsub(u,m),p.vsub(f,g);let B=g.dot(m);p.vsub(u,g);let F=g.dot(m);if(F>0&&B<0&&(p.vsub(u,g),x.copy(m),x.normalize(),F=g.dot(x),x.scale(F,g),g.vadd(u,g),g.distanceTo(p)<t.radius)){if(d)return!0;let V=this.createContactEquation(a,l,t,e,c,h);g.vsub(p,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),ue.pointToWorldFrame(i,o,g,g),g.vsub(l.position,V.rj),ue.vectorToWorldFrame(o,V.ni,V.ni),ue.vectorToWorldFrame(o,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}let H=$v,v=Zv,b=jv,z=zv;for(let P=0,C=w.length;P!==C;P++){e.getTriangleVertices(w[P],H,v,b),e.getNormal(w[P],z),p.vsub(H,g);let B=g.dot(z);if(z.scale(B,g),p.vsub(g,g),B=g.distanceTo(p),yn.pointInTriangle(g,H,v,b)&&B<t.radius){if(d)return!0;let F=this.createContactEquation(a,l,t,e,c,h);g.vsub(p,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),ue.pointToWorldFrame(i,o,g,g),g.vsub(l.position,F.rj),ue.vectorToWorldFrame(o,F.ni,F.ni),ue.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,i,r,o,a,l,c,h,d){let u=new E,f=Fv;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,u);let x=new E;x.copy(u),ue.pointToWorldFrame(i,o,x,u);let p=Uv;if(u.vsub(n,p),f.dot(p)<=0){if(d)return!0;let _=this.createContactEquation(a,l,t,e,c,h);_.ni.copy(f);let y=Bv;f.scale(p.dot(f),y),u.vsub(y,y),_.ri.copy(y),_.ri.vsub(a.position,_.ri),_.rj.copy(u),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},ji=new E,Fs=new E,Us=new E,Iv=new E,Lv=new E,Nv=new nn,Dv=new nn,Fv=new E,Uv=new E,Bv=new E,zv=new E,Ov=new E;new E;var kv=new E,Vv=new E,Hv=new E,Gv=new E,Wv=new E,qv=new E,Xv=new E,Yv=new E,$v=new E,Zv=new E,jv=new E,Jv=new dn,Kv=[],Xo=new E,Ku=new E,Qv=new E,t_=new E,e_=new E;function n_(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=Qv;s[(r+1)%i].vsub(o,a);let l=t_;a.cross(t,l);let c=e_;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Yo=new E,i_=new E,s_=new E,r_=new E,o_=[new E,new E,new E,new E,new E,new E],a_=new E,c_=new E,l_=new E,h_=new E,u_=new E,d_=new E,f_=new E,p_=new E,m_=new E,g_=new E,x_=new E,y_=new E,v_=new E,__=new E;new E;new E;var M_=new E,b_=new E,w_=new E,S_=new E,E_=new E,A_=new E,T_=new E,R_=new E,C_=new E,P_=new E,Qu=new nn,I_=new E;new E;var L_=new E,td=new E,N_=new E,D_=new E,F_=new E,U_=[0],B_=new E,z_=new E,oa=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||ed(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||ed(e,h)}}};function ed(s,t){s.push((t&4294901760)>>16,t&65535)}var hl=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,_l=class{constructor(){this.data={keys:[]}}get(t,e){let n=hl(t,e);return this.data[n]}set(t,e,n){let i=hl(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=hl(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},aa=class extends Zo{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new dl,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new gl,this.constraints=[],this.narrowphase=new vl(this),this.collisionMatrix=new $o,this.collisionMatrixPrevious=new $o,this.bodyOverlapKeeper=new oa,this.shapeOverlapKeeper=new oa,this.contactmaterials=[],this.contactMaterialTable=new _l,this.defaultMaterial=new ia("default"),this.defaultContactMaterial=new na(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Bs?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.ALL,n.from=t,n.to=e,n.callback=i,ul.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.ANY,n.from=t,n.to=e,n.result=i,ul.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.CLOSEST,n.from=t,n.to=e,n.result=i,ul.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Jt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Be.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Be.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Be.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=G_,i=W_,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=Jt.DYNAMIC,u=-1/0,f=this.constraints,m=H_;l.length();let x=l.x,p=l.y,g=l.z,_=0;for(c&&(u=Be.now()),_=0;_!==r;_++){let P=o[_];if(P.type===d){let C=P.force,B=P.mass;C.x+=B*x,C.y+=B*p,C.z+=B*g}}for(let P=0,C=this.subsystems.length;P!==C;P++)this.subsystems[P].update();c&&(u=Be.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Be.now()-u);let y=f.length;for(_=0;_!==y;_++){let P=f[_];if(!P.collideConnected)for(let C=n.length-1;C>=0;C-=1)(P.bodyA===n[C]&&P.bodyB===i[C]||P.bodyB===n[C]&&P.bodyA===i[C])&&(n.splice(C,1),i.splice(C,1))}this.collisionMatrixTick(),c&&(u=Be.now());let M=V_,w=e.length;for(_=0;_!==w;_++)M.push(e[_]);e.length=0;let R=this.frictionEquations.length;for(_=0;_!==R;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,M,this.frictionEquations,m),c&&(h.narrowphase=Be.now()-u),c&&(u=Be.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let T=e.length;for(let P=0;P!==T;P++){let C=e[P],B=C.bi,F=C.bj,X=C.si,V=C.sj,G;if(B.material&&F.material?G=this.getContactMaterial(B.material,F.material)||this.defaultContactMaterial:G=this.defaultContactMaterial,G.friction,B.material&&F.material&&(B.material.friction>=0&&F.material.friction>=0&&B.material.friction*F.material.friction,B.material.restitution>=0&&F.material.restitution>=0&&(C.restitution=B.material.restitution*F.material.restitution)),a.addEquation(C),B.allowSleep&&B.type===Jt.DYNAMIC&&B.sleepState===Jt.SLEEPING&&F.sleepState===Jt.AWAKE&&F.type!==Jt.STATIC){let ct=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),ot=F.sleepSpeedLimit**2;ct>=ot*2&&(B.wakeUpAfterNarrowphase=!0)}if(F.allowSleep&&F.type===Jt.DYNAMIC&&F.sleepState===Jt.SLEEPING&&B.sleepState===Jt.AWAKE&&B.type!==Jt.STATIC){let ct=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),ot=B.sleepSpeedLimit**2;ct>=ot*2&&(F.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,F,!0),this.collisionMatrixPrevious.get(B,F)||(gr.body=F,gr.contact=C,B.dispatchEvent(gr),gr.body=B,F.dispatchEvent(gr)),this.bodyOverlapKeeper.set(B.id,F.id),this.shapeOverlapKeeper.set(X.id,V.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Be.now()-u,u=Be.now()),_=0;_!==r;_++){let P=o[_];P.wakeUpAfterNarrowphase&&(P.wakeUp(),P.wakeUpAfterNarrowphase=!1)}for(y=f.length,_=0;_!==y;_++){let P=f[_];P.update();for(let C=0,B=P.equations.length;C!==B;C++){let F=P.equations[C];a.addEquation(F)}}a.solve(t,this),c&&(h.solve=Be.now()-u),a.removeAllEquations();let O=Math.pow;for(_=0;_!==r;_++){let P=o[_];if(P.type&d){let C=O(1-P.linearDamping,t),B=P.velocity;B.scale(C,B);let F=P.angularVelocity;if(F){let X=O(1-P.angularDamping,t);F.scale(X,F)}}}this.dispatchEvent(k_),c&&(u=Be.now());let v=this.stepnumber%(this.quatNormalizeSkip+1)===0,b=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(t,v,b);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Be.now()-u),this.stepnumber+=1,this.dispatchEvent(O_);let z=!0;if(this.allowSleep)for(z=!1,_=0;_!==r;_++){let P=o[_];P.sleepTick(this.time),P.sleepState!==Jt.SLEEPING&&(z=!0)}this.hasActiveBodies=z}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(ei,ni),t){for(let r=0,o=ei.length;r<o;r+=2)xr.bodyA=this.getBodyById(ei[r]),xr.bodyB=this.getBodyById(ei[r+1]),this.dispatchEvent(xr);xr.bodyA=xr.bodyB=null}if(e){for(let r=0,o=ni.length;r<o;r+=2)yr.bodyA=this.getBodyById(ni[r]),yr.bodyB=this.getBodyById(ni[r+1]),this.dispatchEvent(yr);yr.bodyA=yr.bodyB=null}ei.length=ni.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ei,ni),n){for(let r=0,o=ei.length;r<o;r+=2){let a=this.getShapeById(ei[r]),l=this.getShapeById(ei[r+1]);ii.shapeA=a,ii.shapeB=l,a&&(ii.bodyA=a.body),l&&(ii.bodyB=l.body),this.dispatchEvent(ii)}ii.bodyA=ii.bodyB=ii.shapeA=ii.shapeB=null}if(i){for(let r=0,o=ni.length;r<o;r+=2){let a=this.getShapeById(ni[r]),l=this.getShapeById(ni[r+1]);si.shapeA=a,si.shapeB=l,a&&(si.bodyA=a.body),l&&(si.bodyB=l.body),this.dispatchEvent(si)}si.bodyA=si.bodyB=si.shapeA=si.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new dn;var ul=new yn,Be=globalThis.performance||{};if(!Be.now){let s=Date.now();Be.timing&&Be.timing.navigationStart&&(s=Be.timing.navigationStart),Be.now=()=>Date.now()-s}new E;var O_={type:"postStep"},k_={type:"preStep"},gr={type:Jt.COLLIDE_EVENT_NAME,body:null,contact:null},V_=[],H_=[],G_=[],W_=[],ei=[],ni=[],xr={type:"beginContact",bodyA:null,bodyB:null},yr={type:"endContact",bodyA:null,bodyB:null},ii={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},si={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var _r=class{constructor(){this.world=new aa({gravity:new E(0,-9.81,0),allowSleep:!0}),this.world.broadphase=new Ko(this.world),this.world.broadphase.axisIndex=2,this.world.solver.iterations=8,this.world.defaultContactMaterial.friction=.45,this.world.defaultContactMaterial.restitution=.22;let t=new Jt({mass:0,shape:new ra});t.position.y=-1,t.quaternion.setFromEuler(-Math.PI/2,0,0),this.world.addBody(t);for(let e=1;e<an.length;e++){let[n,i]=an[e-1],[r,o]=an[e],a=i===o?r-n:40;for(let l=n;l<r;l+=a){let c=Math.min(l+a,r),h=(c-l)*le,d=en(l),u=en(c),f=new Jt({mass:0,shape:new Ki(new E(6.3,.15,Math.hypot(u-d,h)/2+.04))});f.position.set((d+u)/2,-.15,-(l+c)*le/2),f.quaternion.setFromEuler(0,-Math.atan2(u-d,h),0),this.world.addBody(f)}}for(let[e,n]of xn)for(let i of[-1,1]){let r=new Jt({mass:0,shape:new Ki(new E(.3,1.6,(n-e)*le/2))});r.position.set(i*7.1,1.6,-(e+n)*le/2),this.world.addBody(r)}this.obstacles=[],this.bodies=Array.from({length:Ho},()=>{let e=new Jt({mass:0,linearDamping:.16,angularDamping:.25,sleepSpeedLimit:.22,sleepTimeLimit:1});return this.world.addBody(e),e})}reset(t=this.obstacles){if(t.length!==this.bodies.length)throw new Error("\u969C\u788D\u5E03\u5C40\u4E0E\u7269\u7406\u5BF9\u8C61\u6570\u91CF\u4E0D\u4E00\u81F4");this.obstacles=t,this.world.accumulator=0,this.bodies.forEach((e,n)=>{let i=t[n];e.obstacleKind!==!!i.big&&(e.shapes.length&&e.removeShape(e.shapes[0]),e.addShape(i.big?new Ki(new E(1.2,.75,.425)):new sa(.6,.7,1.3,12)),e.obstacleKind=!!i.big),e.mass=0,e.type=Jt.STATIC,e.updateMassProperties();let r=Ln(i.at,i.lane*qe);e.position.set(r.x,i.big?.75:.65,r.z),e.quaternion.setFromEuler(0,Qn(i.at),0),e.previousPosition.copy(e.position),e.interpolatedPosition.copy(e.position),e.previousQuaternion.copy(e.quaternion),e.interpolatedQuaternion.copy(e.quaternion),e.velocity.setZero(),e.angularVelocity.setZero(),e.force.setZero(),e.torque.setZero(),e.aabbNeedsUpdate=!0,e.sleep()}),this.world.broadphase.dirty=!0}hit(t,e,n){let i=this.bodies[t];if(i.mass>0)return;let r=this.obstacles[t],o=r.lane<e?-1:1,a=pe(n/165,.5,1.7);i.type=Jt.DYNAMIC,i.mass=r.big?12:5,i.updateMassProperties(),i.wakeUp(),i.applyImpulse(new E(o*i.mass*3.8*a,i.mass*3,-i.mass*10*a),new E(-o*.22,.3,.3)),this.world.broadphase.dirty=!0}update(t){t>0&&this.bodies.some(e=>e.mass>0&&e.sleepState!==Jt.SLEEPING)&&this.world.step(1/60,t,4)}};var Mr=class{reset(t){let e=Math.min(t.progress+tn,be);this.x=en(e-35)+t.lane*qe*.16,this.lookDistance=18,this.lookX=en(e+this.lookDistance/le),this.distance=9.5}update(t,e){let n=Math.min(t.progress+tn,be),i=pe((t.speed-165)/140,0,1),r=1-Math.exp(-6*e),o=1-Math.exp(-5*e),a=1-Math.exp(-3*e);this.x+=(en(n-35)+t.lane*qe*.16-this.x)*r,this.lookDistance+=(18+i*3-this.lookDistance)*a,this.lookX+=(en(n+this.lookDistance/le)+t.lane*qe*.08-this.lookX)*o,this.distance+=(9.5+i*.7-this.distance)*a}};var Bt=Re.getContext("2d");function Sl(s,t,e,n,i,r){Bt.fillStyle=r,Bt.beginPath(),Bt.moveTo(s+i,t),Bt.arcTo(s+e,t,s+e,t+n,i),Bt.arcTo(s+e,t+n,s,t+n,i),Bt.arcTo(s,t+n,s,t,i),Bt.arcTo(s,t,s+e,t,i),Bt.fill()}function vn(s,t,e,n,i,r,o=r){let a=Bt.createLinearGradient(s,t,s,t+n);a.addColorStop(0,r),a.addColorStop(1,o),Bt.save(),Bt.shadowColor="#16364b66",Bt.shadowBlur=18,Bt.shadowOffsetY=6,Sl(s,t,e,n,i,a),Bt.restore()}function we(s,t,e,n,i="#fff",r="center"){Bt.fillStyle=i,Bt.font=`bold ${n}px sans-serif`,Bt.textAlign=r,Bt.textBaseline="middle",Bt.fillText(s,t,e)}var br=class{constructor({manual:t=!1,renderer:e}={}){this.manual=t,this.state="menu",this.mode="simple",this.music=new Vs,this.scene=new fr({renderer:e}),this.motion=new pr,this.physics=new _r,this.cameraRig=new Mr,this.last=0,this.hidden=!1,this.startState(),t||this.bindEvents()}bindEvents(){wx.onTouchStart(t=>this.touchStart(t)),wx.onTouchMove(t=>this.touchMove(t)),wx.onTouchEnd(t=>this.touchEnd(t)),wx.onTouchCancel(t=>this.touchEnd(t)),wx.onHide(()=>{this.hidden=!0,this.steer=this.gas=this.brake=null,this.music.stop()}),wx.onShow(()=>{this.hidden=!1,this.last=0,this.state==="race"&&this.music.start()}),wx.onWindowResize&&wx.onWindowResize(({windowWidth:t,windowHeight:e})=>{this.scene.resize(t,e),this.steer=this.gas=this.brake=null}),requestAnimationFrame(t=>this.loop(t))}startState(t=zu(this.seed)){this.seed=t>>>0;let e=Ou(this.seed);this.obstacles=e.obstacles.map(n=>({...n,hit:!1})),this.gates=e.gates,this.progress=0,this.elapsed=0,this.lane=0,this.targetLane=0,this.speed=this.mode==="simple"?Zi.simple:0,this.motion.reset(this.speed),this.physics.reset(this.obstacles),this.scene.resetLayout(this.obstacles,this.gates),this.cameraRig.reset(this),this.boost=0,this.bump=0,this.collisionRecovery=null,this.jump=0,this.rampsUsed=Kn.map(()=>!1),this.gatesDone=Jn.map(()=>!1),this.gateFeedback=null,this.fruitHits=0,this.collisions=0,this.best=null,this.steer=null,this.gas=null,this.brake=null}touchStart(t){let e=Re.width,n=Re.height;for(let i of t.changedTouches){if(this.state!=="race"){let r=i.clientX>=e*.3&&i.clientX<=e*.7;if(this.state==="menu"){if(!r)return;if(i.clientY>=n*.48&&i.clientY<=n*.64)this.mode="simple";else if(i.clientY>=n*.71&&i.clientY<=n*.87)this.mode="advanced";else return}else{let o=n*.72+Math.max(48,n*.16);if(i.clientY>=n*.72&&i.clientY<=o&&i.clientX>=e*.51&&i.clientX<=e*.75){this.music.stop(),this.state="menu",this.startState();return}if(i.clientY<n*.72||i.clientY>o||i.clientX<e*.25||i.clientX>e*.49)return}this.startState(),this.state="race",this.music.start();return}if(this.mode==="advanced"&&i.clientX>e*.73){let r=Math.min(8,n*.025),o=i.clientX>=e*.79-r&&i.clientX<=e*.97+r;o&&i.clientY>=n*.49-r&&i.clientY<=n*.66+r?this.gas=i.identifier:o&&i.clientY>=n*.72-r&&i.clientY<=n*.89+r&&(this.brake=i.identifier)}else this.steer||(this.steer={id:i.identifier,x:i.clientX,lane:this.targetLane})}}touchMove(t){if(!(!this.steer||this.state!=="race")){for(let e of t.touches)if(e.identifier===this.steer.id){this.targetLane=pe(this.steer.lane+(e.clientX-this.steer.x)/(Re.width*.26),-.82,.82);break}}}touchEnd(t){for(let e of t.changedTouches)this.steer&&e.identifier===this.steer.id&&(this.steer=null),e.identifier===this.gas&&(this.gas=null),e.identifier===this.brake&&(this.brake=null)}update(t){if(this.state!=="race")return;if(this.elapsed+=t,this.gateFeedback&&(this.gateFeedback.time-=t,this.gateFeedback.time<=0&&(this.gateFeedback=null)),this.collisionRecovery&&(this.collisionRecovery.time=Math.max(0,this.collisionRecovery.time-t),this.boost=0,this.collisionRecovery.time<1e-6&&(this.collisionRecovery=null)),this.mode==="simple"){let n=this.boost>0?Zi.simpleBoost:Zi.simple;this.speed+=(n-this.speed)*Math.min(1,t*2.8)}else this.brake!==null?(this.boost=0,this.speed=Math.max(0,this.speed-300*t)):(this.speed+=(this.gas!==null?150:-48)*t,this.speed=pe(this.speed,0,this.boost>0?Zi.boost:Zi.advanced),this.boost>0&&(this.speed=Math.max(this.speed,245)));if(this.collisionRecovery){let n=this.collisionRecovery,i=1-n.time/n.duration,r=n.initialSpeed+(Zi.simple-n.initialSpeed)*i*i;this.speed=Math.min(this.speed,r)}this.boost=Math.max(0,this.boost-t),this.bump=Math.max(0,this.bump-t),this.motion.update(this,t),this.progress+=this.speed*t,Kn.forEach((n,i)=>{!this.rampsUsed[i]&&this.progress+tn>=n&&(this.rampsUsed[i]=!0,this.jump=1.15,!this.collisionRecovery&&(this.mode!=="advanced"||this.brake===null)&&(this.speed=Math.max(this.speed,210)),this.music.playCue())});let e=this.jump>0;this.jump=Math.max(0,this.jump-t),e&&this.jump===0&&(this.motion.land(),this.music.playCue());for(let[n,i]of this.obstacles.entries())if(!i.hit&&this.jump===0&&Math.abs(this.progress+tn-i.at)<20&&Math.abs(this.lane-i.lane)<(i.big?.32:.27)){i.hit=!0,this.collisions++,this.bump=.45,this.physics.hit(n,this.lane,this.speed),this.motion.impact(this.lane>=i.lane?1:-1,this.speed);let r=this.speed;this.speed=Math.min(this.speed*(i.big?.18:.3),i.big?40:65);let o=i.big?2.6:1.8;this.collisionRecovery={time:o,duration:o,initialSpeed:this.speed,heavy:!!i.big,loss:r>0?Math.round((1-this.speed/r)*100):0,cancelledBoost:this.boost>0},this.boost=0,this.gateFeedback=null,this.music.playImpact(),wx.vibrateShort&&wx.vibrateShort({type:"light"})}if(this.physics.update(t),this.gates.forEach((n,i)=>{if(!this.gatesDone[i]&&this.progress+tn>=n.at){this.gatesDone[i]=!0;let r=Math.abs(this.lane-n.lane)<.3,a=this.mode==="advanced"&&this.brake!==null?"brake":this.collisionRecovery?"collision":null;this.gateFeedback={index:i,hit:r,time:1.6,blockedBy:a,fruitName:n.fruit.name},r&&(this.fruitHits++,a||(this.boost=zo,this.speed=Math.max(this.speed,250)),this.music.playCue())}}),this.progress+tn>=be){this.progress=be,this.state="finish";let n=`raceBest_${Nu}_${this.mode}`,i=wx.getStorageSync(n);this.best=typeof i=="number"&&i>0?Math.min(i,this.elapsed):this.elapsed,this.best===this.elapsed&&wx.setStorageSync(n,this.elapsed),this.music.stop(),this.music.playCue()}this.cameraRig.update(this,t)}upcomingGate(){let t=this.progress+tn;return this.gates.find((e,n)=>!this.gatesDone[n]&&e.at>=t&&e.at-t<=Math.max(420,this.speed*2.8))}currentStage(){return Du(this.progress+tn)}gateNotice(){if(this.state!=="race")return null;if(this.collisionRecovery){let r=this.collisionRecovery;return{phase:"collision",direction:0,positive:!1,title:`${r.heavy?"\u91CD\u649E\u8DEF\u969C":"\u78B0\u649E\u51CF\u901F"}${r.cancelledBoost?" \xB7 \u52A0\u901F\u4E2D\u65AD":""}`,detail:`\u901F\u5EA6 -${r.loss}% \xB7 \u6062\u590D ${r.time.toFixed(1)} s`}}if(this.gateFeedback){let r=this.gateFeedback.hit,o=this.gateFeedback.fruitName;return{phase:r?"hit":"miss",direction:0,positive:r,title:r?this.boost>0?"\u52A0\u901F\u6210\u529F":`${o}\u547D\u4E2D`:"\u9519\u8FC7\u52A0\u901F",detail:r?this.boost>0?`${o}\u547D\u4E2D \xB7 \u52A0\u901F\u5269\u4F59 ${this.boost.toFixed(1)} s`:this.gateFeedback.blockedBy==="collision"?"\u78B0\u649E\u5F71\u54CD \xB7 \u672C\u6B21\u52A0\u901F\u672A\u89E6\u53D1":"\u5239\u8F66\u4F18\u5148 \xB7 \u5DF2\u53D6\u6D88\u52A0\u901F":"\u4E0B\u6B21\u5BF9\u51C6\u7EFF\u8272\u8F66\u9053"}}let t=this.upcomingGate();if(!t)return null;let e=Math.abs(this.lane-t.lane)<.3,n=t.lane<0?"\u5DE6\u4FA7":t.lane>0?"\u53F3\u4FA7":"\u4E2D\u95F4",i=Math.ceil((t.at-this.progress-tn)*le);return{phase:"approach",direction:Math.sign(t.lane),positive:e,title:`${e?"\u4FDD\u6301":"\u9A76\u5165"}${n} \xB7 ${t.fruit.name}\u8F66\u9053`,detail:`\u8DDD\u76EE\u6807 ${i} m \xB7 ${e?"\u5DF2\u5BF9\u51C6":"\u6CBF\u7EFF\u8272\u7BAD\u5934\u884C\u9A76"}`}}dashboard(){let t=Re.height,e=Math.min(44,t*.12),n=e+14,i=e+72,r=0,o=0,a=50;Bt.save(),Bt.translate(n,i),Bt.scale(e/a,e/a),Bt.save(),Bt.shadowColor="#14344c88",Bt.shadowBlur=15,Bt.fillStyle="#16446deb",Bt.beginPath(),Bt.arc(r,o,a+8,0,Math.PI*2),Bt.fill(),Bt.restore(),Bt.fillStyle="#e8fbff",Bt.beginPath(),Bt.arc(r,o,a+2,0,Math.PI*2),Bt.fill(),Bt.fillStyle="#214c73",Bt.beginPath(),Bt.arc(r,o,a-3,0,Math.PI*2),Bt.fill();let l=Math.PI*.75,c=Math.PI*1.5;Bt.lineCap="round",Bt.lineWidth=7,Bt.strokeStyle="#5883a4",Bt.beginPath(),Bt.arc(r,o,a-11,l,l+c),Bt.stroke(),Bt.strokeStyle=this.speed>245?"#ff8b55":this.speed>170?"#ffd35d":"#7de2c3",Bt.beginPath(),Bt.arc(r,o,a-11,l,l+c*pe(this.speed/320,0,1)),Bt.stroke();for(let d=0;d<=8;d++){let u=l+c*d/8;Bt.strokeStyle="#d9f1f7",Bt.lineWidth=2,Bt.beginPath(),Bt.moveTo(r+Math.cos(u)*(a-22),o+Math.sin(u)*(a-22)),Bt.lineTo(r+Math.cos(u)*(a-17),o+Math.sin(u)*(a-17)),Bt.stroke()}let h=l+c*pe(this.speed/320,0,1);Bt.strokeStyle="#ffcf5b",Bt.lineWidth=3,Bt.beginPath(),Bt.moveTo(r,o-5),Bt.lineTo(r+Math.cos(h)*(a-25),o+Math.sin(h)*(a-25)),Bt.stroke(),Bt.fillStyle="#ffcf5b",Bt.beginPath(),Bt.arc(r,o-5,4,0,Math.PI*2),Bt.fill(),we(`${Math.round(this.speed)}`,r,o+4,23,"#fff9d7"),we("km/h",r,o+24,10,"#bfe9f1"),Bt.restore(),this.boost>0&&(vn(12,i+e+16,108,28,12,"#d9ff9d","#72d872"),we(`\u52A0\u901F ${this.boost.toFixed(1)} s`,66,i+e+30,14,"#24583b"))}hud(){let t=Re.width,e=Re.height,n=pe(t*.3,162,260);vn(12,12,n,42,14,"#24597ddd","#173c61dd"),we(`\u8D5B\u6BB5 ${this.currentStage().number}/${jn.length}`,24,27,15,"#fff","left"),we(`${Math.round(this.progress/be*100)}%`,n,27,14,"#fff3ce","right"),Sl(24,40,n-24,5,3,"#ffffff66"),Sl(24,40,(n-24)*this.progress/be,5,3,"#ffda65"),vn(t-106,12,94,42,14,"#24597ddd","#173c61dd");let i=Math.floor(this.elapsed);we(`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,t-59,33,21,"#fff6d8"),this.dashboard();let r=this.gateNotice();if(r){let o=t-n-142,a=Math.min(310,o),l=n+24+(o-a)/2,c=r.phase==="collision";vn(l,12,a,42,14,c?"#ffe1cf":r.positive?"#d9ffb9":"#fff5d7",c?"#ffb693":r.positive?"#9de1a3":"#ffe4a2");let h=c?"!":r.direction<0?"\u2190":r.direction>0?"\u2192":r.phase==="approach"?"\u2191":r.positive?"\u2713":"\u2014";we(h,l+23,33,25,c?"#873b26":"#24583b"),we(r.title,l+45,25,15,c?"#74311f":"#244837","left"),we(r.detail,l+45,43,11,c?"#873b26":"#365c46","left")}this.mode==="advanced"?(vn(t*.79,e*.49,t*.18,e*.17,18,this.gas!==null?"#a0ed9b":"#55bd83","#2b9869"),we("\u6CB9\u95E8",t*.88,e*.575,21),vn(t*.79,e*.72,t*.18,e*.17,18,this.brake!==null?"#ffc297":"#f49476","#d9635d"),we("\u5239\u8F66",t*.88,e*.805,21)):(vn(14,e-49,152,34,16,"#24597dbb","#173c61bb"),we("\u2190 \u5DE6\u53F3\u62D6\u52A8 \u2192",90,e-32,15))}overlay(){let t=Re.width,e=Re.height;if(Bt.fillStyle="#102a44b8",Bt.fillRect(0,0,t,e),vn(t*.22,e*.07,t*.56,e*.86,24,"#3675a8","#1c446f"),this.state==="menu")we("\u2605  \u5C0F\u5C0F\u8D5B\u8F66\u624B  \u2605",t/2,e*.21,39,"#fff4cc"),we(`${jn.length} \u4E2A\u8D5B\u6BB5 \xB7 \u5B8C\u6574\u4E00\u5C40 3 \u5206\u949F\u4EE5\u4E0A`,t/2,e*.35,Math.min(18,t*.027),"#d5f5ff"),vn(t*.3,e*.48,t*.4,e*.16,20,"#ffe891","#ffc34e"),we("\u7B80\u5355\u6A21\u5F0F",t/2,e*.535,22,"#493b35"),we("\u5DE6\u53F3\u9A7E\u9A76 \xB7 \u81EA\u52A8\u52A0\u901F",t/2,e*.6,14,"#6b563a"),vn(t*.3,e*.71,t*.4,e*.16,20,"#b0f1cf","#6dd0aa"),we("\u590D\u6742\u6A21\u5F0F",t/2,e*.765,22,"#244c4a"),we("\u5DE6\u53F3\u9A7E\u9A76 \xB7 \u6CB9\u95E8 \xB7 \u5239\u8F66",t/2,e*.83,14,"#386a61");else{we("\u2605  \u5230\u8FBE\u7EC8\u70B9\uFF01  \u2605",t/2,e*.2,36,"#fff4cc");let n=Math.floor(this.elapsed),i=Math.floor(this.best||this.elapsed);we(`\u5B8C\u6210\u65F6\u95F4  ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,t/2,e*.34,21,"#fff1b7"),we(`\u6C34\u679C\u547D\u4E2D  ${this.fruitHits} / ${Jn.length}       \u78B0\u649E  ${this.collisions}`,t/2,e*.46,19,"#e4f9ff"),we(`\u672C\u6A21\u5F0F\u6700\u4F73  ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,t/2,e*.58,19,"#e4f9ff"),vn(t*.25,e*.72,t*.24,Math.max(48,e*.16),18,"#ffe891","#ffc34e"),we("\u518D\u73A9\u4E00\u6B21",t*.37,e*.8,19,"#4b3a35"),vn(t*.51,e*.72,t*.24,Math.max(48,e*.16),18,"#79b9d5","#4e91b9"),we("\u56DE\u5230\u4E3B\u9875",t*.63,e*.8,19)}}loop(t){let e=this.last?pe((t-this.last)/1e3,0,.05):0;this.last=t,this.hidden||(this.update(e),Bt.clearRect(0,0,Re.width,Re.height),this.hud(),this.state!=="race"&&this.overlay(),this.scene.render(this)),this.manual||requestAnimationFrame(n=>this.loop(n))}};var zs=class{constructor(t,e={}){this.canvas=t,t.addEventListener||(t.addEventListener=()=>{}),t.removeEventListener||(t.removeEventListener=()=>{});let n=e.renderer?null:t.getContext(typeof WebGL2RenderingContext=="undefined"?"webgl":"webgl2",{antialias:!0,alpha:!1})||t.getContext("webgl",{antialias:!0,alpha:!1});if(!e.renderer&&!n)throw new Error("\u6B64\u8BBE\u5907\u65E0\u6CD5\u521B\u5EFA WebGL \u753B\u5E03\u3002");this.renderer=e.renderer||new Hi({canvas:t,context:n,antialias:!0}),this.renderer.autoClear=!1,this.scene=new bi;let i=e.background||[.37,.56,.65];this.scene.background=new se(...i),e.fog&&(this.scene.fog=new Cs(this.scene.background,...e.fog)),this.camera=new Ge(e.fov||58.66,1,e.near||.5,e.far||6500),this.material=new Qe({vertexColors:!0,side:Ke,toneMapped:!1}),this.dynamic=this.makeMesh(),this.fixed=this.makeMesh(),this.overlayScene=new bi,this.overlayCamera=new Mi(-1,1,1,-1,0,1),this.texture=null}makeMesh(){let t=new re(new Pe,this.material);return t.frustumCulled=!1,t.visible=!1,this.scene.add(t),t}geometry(t,e,n){let i=e.length/6;if(!i){t.visible=!1;return}t.visible=!0;let r=t.geometry.getAttribute("position"),o=t.geometry.getAttribute("color");if(!r||r.count<i){t.geometry.dispose(),t.geometry=new Pe;let a=n?Math.max(256,2**Math.ceil(Math.log2(i))):i;r=new De(new Float32Array(a*3),3),o=new De(new Float32Array(a*3),3),n&&(r.setUsage(Is),o.setUsage(Is)),t.geometry.setAttribute("position",r),t.geometry.setAttribute("color",o)}for(let a=0;a<i;a++){let l=a*6,c=a*3;for(let h=0;h<3;h++)r.array[c+h]=e[l+h],o.array[c+h]=e[l+h+3]}r.needsUpdate=o.needsUpdate=!0,t.geometry.setDrawRange(0,i)}setStatic(t){this.geometry(this.fixed,t,!1)}setDynamic(t){this.geometry(this.dynamic,t,!0)}resize(t,e,n=1){this.renderer.setPixelRatio(Math.min(n,2)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}render(t={x:0,y:0,z:0},e,n=0){this.camera.position.set(t.x,t.y,t.z||0),e?this.camera.lookAt(e.x,e.y,e.z):this.camera.rotation.set(0,0,n),this.renderer.resetState(),this.renderer.outputColorSpace=In,this.renderer.autoClear=!1,this.renderer.clear(),this.renderer.render(this.scene,this.camera)}present(t){if(!this.texture){this.texture=new Gi(t),this.texture.minFilter=Ne,this.texture.magFilter=Ne,this.texture.generateMipmaps=!1;let e=new Qe({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1});this.overlayScene.add(new re(new Zn(2,2),e))}(this.textureWidth!==t.width||this.textureHeight!==t.height)&&this.texture.dispose(),this.textureWidth=t.width,this.textureHeight=t.height,this.texture.image=t,this.texture.needsUpdate=!0,this.renderer.autoClear=!1,this.renderer.render(this.overlayScene,this.overlayCamera)}},El="162";var md=Er(ud()),gd=Er(dd()),xd=Er(fd()),yd=Er(pd()),wr=[{id:"race",title:"\u5C0F\u5C0F\u8D5B\u8F66\u624B",subtitle:"\u7A7F\u8FC7\u96A7\u9053\uFF0C\u8FFD\u4E0A\u98CE",detail:"\u6C34\u679C\u52A0\u901F \xB7 \u8DF3\u53F0\u98DE\u8DC3",color:"#E8763E",background:"#F6DFC5"},{id:"raiden",title:"\u96F6\u53F7\u7A7A\u57DF",subtitle:"\u98DE\u8FC7\u6D77\u5C9B\uFF0C\u5B88\u62A4\u5929\u7A7A",detail:"\u6447\u6746\u673A\u52A8 \xB7 \u81EA\u52A8\u5C04\u51FB",color:"#226E83",background:"#CBE3E8"},{id:"terrain",title:"\u9A6D\u5883",subtitle:"\u6CBF\u7740\u5C71\u8DEF\uFF0C\u5F00\u5F80\u8425\u5730",detail:"\u89E6\u5C4F\u9A7E\u9A76 \xB7 \u81EA\u52A8\u6362\u6321",color:"#358064",background:"#D9E5D4"}];function pa(s,t,e,n,i,r,o){let a=Math.min(r,n/2,i/2);s.beginPath(),s.moveTo(t+a,e),s.arcTo(t+n,e,t+n,e+i,a),s.arcTo(t+n,e+i,t,e+i,a),s.arcTo(t,e+i,t,e,a),s.arcTo(t,e,t+n,e,a),s.closePath(),s.fillStyle=o,s.fill()}function Y_(s,t,e){let n={},i={},r=!0,o,a={createCanvas(){return r?(r=!1,t):wx.createCanvas()},getWindowInfo:()=>wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync(),getMenuButtonBoundingClientRect:()=>{var c;return(c=wx.getMenuButtonBoundingClientRect)==null?void 0:c.call(wx)},getStorageSync:c=>{var h;return(h=wx.getStorageSync)==null?void 0:h.call(wx,c)},setStorageSync:(c,h)=>{var d;return(d=wx.setStorageSync)==null?void 0:d.call(wx,c,h)},createInnerAudioContext(){let c=wx.createInnerAudioContext(),h={};for(let d of["play","pause","stop","destroy","onError"])h[d]=(...u)=>{var f;return(f=c[d])==null?void 0:f.call(c,...u)};for(let d of["src","loop","volume","playbackRate","obeyMuteSwitch"])Object.defineProperty(h,d,{get:()=>c[d],set:u=>{c[d]=d==="src"?u.replace(/^audio\//,`audio/cloud/${s}/`):u}});return h},showModal({content:c}){throw new Error(c)},showToast:c=>{var h;return(h=wx.showToast)==null?void 0:h.call(wx,c)}};for(let c of["TouchStart","TouchMove","TouchEnd","TouchCancel","Hide","Show","WindowResize"])a["on"+c]=h=>{n[c]=h};let l=md.default.create(s,{wx:a,global:i,raf:c=>(o=c,1)});return l.renderer=e,l.hasHome=!0,s==="raiden"?(0,gd.default)(l,{ThreeWorld:zs,revision:El}):(0,xd.default)(l,yd.default,{ThreeWorld:zs,revision:El}),{kind:s,platform:l,host:i,frame(c){let h=o;o=null,h==null||h(c)},touch(c,h){var d;(d=n[c])==null||d.call(n,h)},hide(){var c;(c=n.Hide)==null||c.call(n)},show(){var c;(c=n.Show)==null||c.call(n)},resize(){var c;(c=n.WindowResize)==null||c.call(n)},get state(){return(i.raiden||i.terrainDrive).state}}}var Sr=class{constructor(){var t;if(this.world=new zs(sn,{background:[1,.973,.91]}),this.overlay=wx.createCanvas(),this.ctx=this.overlay.getContext("2d"),this.sessions=new Map,this.activeId=null,this.hidden=!1,this.error="",this.buttons=[],this.returnTouches=new Set,this.covers=new Map,wx.createImage)for(let e of wr){let n=wx.createImage();n.onload=()=>this.covers.set(e.id,n),n.src=`assets/hub/${e.id}.png`}this.resize();for(let e of["TouchStart","TouchMove","TouchEnd","TouchCancel"])wx["on"+e](n=>this.touch(e,n));wx.onHide(()=>{var e;this.hidden=!0,(e=this.session)==null||e.hide(),this.returnTouches.clear()}),wx.onShow(()=>{var e;this.hidden=!1,(e=this.session)==null||e.show(),this.resize()}),(t=wx.onWindowResize)==null||t.call(wx,()=>this.resize()),GameGlobal.gameHub=this,requestAnimationFrame(e=>this.loop(e))}get session(){return this.sessions.get(this.activeId)}launch(t){var e;if(wr.some(n=>n.id===t)){(e=this.session)==null||e.hide(),this.returnTouches.clear(),this.error="";try{if(!this.sessions.has(t))if(t==="race"){let n=new br({manual:!0,renderer:this.world.renderer});this.sessions.set(t,{kind:t,game:n,frame:i=>n.loop(i),touch:(i,r)=>({TouchStart:o=>n.touchStart(o),TouchMove:o=>n.touchMove(o),TouchEnd:o=>n.touchEnd(o),TouchCancel:o=>n.touchEnd(o)})[i](r),hide(){n.hidden=!0,n.steer=n.gas=n.brake=null,n.music.stop()},show(){n.hidden=!1,n.last=0,n.state==="race"&&n.music.start()},resize:()=>{n.scene.renderer.setPixelRatio(zn),n.scene.resize(this.width,this.height),n.steer=n.gas=n.brake=null},get state(){return{mode:n.state,progress:n.progress,elapsed:n.elapsed}}})}else this.sessions.set(t,Y_(t,sn,this.world.renderer));this.activeId=t,this.session.show(),this.resize()}catch(n){this.fail(n)}}}home(){var t;(t=this.session)==null||t.hide(),this.activeId=null,this.returnTouches.clear(),this.resize()}fail(t){console.error(t),this.home(),this.error="\u6682\u65F6\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u6E38\u620F\u3002"}resize(){var e;let t=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync();this.width=t.windowWidth,this.height=t.windowHeight,this.overlay.width=Math.round(this.width*zn),this.overlay.height=Math.round(this.height*zn),this.ctx.setTransform(zn,0,0,zn,0,0),this.world.resize(this.width,this.height,zn),(e=this.session)==null||e.resize()}touch(t,e){var r,o,a,l;if(this.hidden)return;if(!this.activeId){if(t!=="TouchStart")return;let c=(r=e.changedTouches)==null?void 0:r[0];if(!c)return;let h=(o=c.clientX)!=null?o:c.x,d=(a=c.clientY)!=null?a:c.y,u=this.buttons.find(f=>h>=f.x&&h<=f.x+f.w&&d>=f.y&&d<=f.y+f.h);u&&this.launch(u.id);return}let n=this.homeButton(),i=(e.changedTouches||[]).filter(c=>{var u,f;let h=(u=c.clientX)!=null?u:c.x,d=(f=c.clientY)!=null?f:c.y;return n&&t==="TouchStart"&&h>=n.x&&h<=n.x+n.w&&d>=n.y&&d<=n.y+n.h?(this.returnTouches.add(c.identifier),!1):this.returnTouches.has(c.identifier)?(t==="TouchEnd"?(this.returnTouches.delete(c.identifier),n&&h>=n.x&&h<=n.x+n.w&&d>=n.y&&d<=n.y+n.h&&this.home()):t==="TouchCancel"&&this.returnTouches.delete(c.identifier),!1):!0});i.length&&((l=this.session)==null||l.touch(t,{...e,changedTouches:i,touches:(e.touches||[]).filter(c=>!this.returnTouches.has(c.identifier))}))}homeButton(){var e,n;let t=(n=(e=this.session)==null?void 0:e.platform)==null?void 0:n.bounds("home");return t?{x:t.x,y:t.y,w:t.width,h:t.height}:this.activeId!=="race"?null:{x:this.width/2-60,y:this.height-46,w:120,h:36}}label(t,e,n,i,r="#173F47",o="left"){let a=this.ctx;a.font=`bold ${i}px "Microsoft YaHei", "PingFang SC", sans-serif`,a.fillStyle=r,a.textBaseline="middle",a.textAlign=o,a.fillText(t,e,n)}drawHome(){let t=this.ctx,e=this.width,n=this.height;t.fillStyle="#FFF8E8",t.fillRect(0,0,e,n);let i=n>e,r=i||e<620?20:32;this.label("\u4ECA\u5929\uFF0C\u60F3\u53BB\u54EA\u91CC\u73A9\uFF1F",r,i?40:46,i?25:30),this.label("\u9009\u4E00\u4E2A\u4E16\u754C\uFF0C\u5F00\u59CB\u4E00\u6BB5\u5C0F\u5192\u9669\u3002",r,i?74:82,14,"#526B67");let o=16,a=112,l=34,c=i?e-r*2:(e-r*2-o*2)/3,h=i?Math.min(156,(n-a-l-o*2)/3):n-a-l;this.buttons=wr.map((d,u)=>({id:d.id,x:r+(i?0:u*(c+o)),y:a+(i?u*(h+o):0),w:c,h}));for(let d=0;d<wr.length;d++){let u=wr[d],f=this.buttons[d];pa(t,f.x,f.y,f.w,f.h,20,"#FFFFFF");let m=i?f.h:Math.max(54,f.h-110),x=i?f.w*.36:f.w;t.save(),pa(t,f.x,f.y,x,m,20,u.background),t.clip();let p=this.covers.get(u.id);if(p){let M=Math.max(x/p.width,m/p.height);t.drawImage(p,f.x+(x-p.width*M)/2,f.y+(m-p.height*M)/2,p.width*M,p.height*M)}else this.label(String(d+1).padStart(2,"0"),f.x+x/2,f.y+m/2,38,u.color,"center");t.restore();let g=i?f.x+x+16:f.x+16,_=i?f.y+28:f.y+m+26;this.label(u.title,g,_,i?20:Math.min(24,f.w/8)),this.label(u.detail,g,_+27,i?11:12,"#526B67");let y=f.y+f.h-38;pa(t,g,y,i?f.w-x-32:f.w-32,28,10,u.color),this.label("\u5F00\u59CB\u73A9",i?g+(f.w-x-32)/2:f.x+f.w/2,y+14,13,"#FFFFFF","center")}this.label(this.error||"\u968F\u65F6\u53EF\u4EE5\u8FD4\u56DE\u5927\u5385\uFF0C\u6362\u4E00\u4E2A\u4E16\u754C\u3002",e/2,n-15,11,this.error?"#A43C20":"#526B67","center")}loop(t){if(!this.hidden)try{let e=this.ctx;if(e.clearRect(0,0,this.width,this.height),this.session){if(this.session.frame(t),this.activeId==="race"){let n=this.homeButton();pa(e,n.x,n.y,n.w,n.h,18,"#173F47"),this.label("\u8FD4\u56DE\u5927\u5385",this.width/2,n.y+n.h/2,14,"#FFFFFF","center")}}else this.world.render(),this.drawHome();this.world.present(this.overlay)}catch(e){this.fail(e)}requestAnimationFrame(e=>this.loop(e))}};new Sr;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
