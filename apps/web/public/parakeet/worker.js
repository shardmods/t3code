var Pv=Object.defineProperty;var Lt=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Dv=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}};var Bp=(e,t)=>{for(var r in t)Pv(e,r,{get:t[r],enumerable:!0})};var R_={};Bp(R_,{InferenceSession:()=>_c,TRACE:()=>ja,TRACE_EVENT_BEGIN:()=>mn,TRACE_EVENT_END:()=>gn,TRACE_FUNC_BEGIN:()=>Ir,TRACE_FUNC_END:()=>or,Tensor:()=>Er,default:()=>W2,env:()=>nt,registerBackend:()=>Qn});async function bh(e={}){var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&self.name?.startsWith("em-pthread");t.mountExternalData=(l,h)=>{l.startsWith("./")&&(l=l.substring(2)),(t.Zc||(t.Zc=new Map)).set(l,h)},t.unmountExternalData=()=>{delete t.Zc},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,ae:!0}).buffer.constructor;let a=l=>async(...h)=>{try{if(t.$c)throw Error("Session already started");let b=t.$c={Nd:h[0],errors:[]},v=await l(...h);if(t.$c!==b)throw Error("Session mismatch");t.gd?.flush();let C=b.errors;if(0<C.length){let N=await Promise.all(C);if(N=N.filter(U=>U),0<N.length)throw Error(N.join(`
`))}return v}finally{t.$c=null}};t.jsepInit=(l,h)=>{if(l==="webgpu"){[t.gd,t.Dd,t.Hd,t.jd,t.Gd,t.ac,t.Id,t.Kd,t.Ed,t.Fd,t.Jd]=h;let b=t.gd;t.jsepRegisterBuffer=(v,C,N,U)=>b.registerBuffer(v,C,N,U),t.jsepGetBuffer=v=>b.getBuffer(v),t.jsepCreateDownloader=(v,C,N)=>b.createDownloader(v,C,N),t.jsepOnCreateSession=v=>{b.onCreateSession(v)},t.jsepOnReleaseSession=v=>{b.onReleaseSession(v)},t.jsepOnRunStart=v=>b.onRunStart(v),t.Ld=(v,C)=>{b.upload(v,C)}}else if(l==="webnn"){let b=h[0];[t.Zd,t.vd,t.webnnEnsureTensor,t.xd,t.webnnDownloadTensor,t.Yd,t.webnnEnableTraceEvent]=h.slice(1),t.webnnReleaseTensorId=t.vd,t.webnnUploadTensor=t.xd,t.webnnRegisterMLContext=t.Yd,t.webnnOnRunStart=v=>b.onRunStart(v),t.webnnOnRunEnd=b.onRunEnd.bind(b),t.webnnOnReleaseSession=v=>{b.onReleaseSession(v)},t.webnnCreateMLTensorDownloader=(v,C)=>b.createMLTensorDownloader(v,C),t.webnnRegisterMLTensor=(v,C,N,U)=>b.registerMLTensor(v,C,N,U),t.webnnCreateMLContext=v=>b.createMLContext(v),t.webnnRegisterMLConstant=(v,C,N,U,H,ae)=>b.registerMLConstant(v,C,N,U,H,t.Zc,ae),t.webnnRegisterGraphInput=b.registerGraphInput.bind(b),t.webnnIsGraphInput=b.isGraphInput.bind(b),t.webnnRegisterGraphOutput=b.registerGraphOutput.bind(b),t.webnnIsGraphOutput=b.isGraphOutput.bind(b),t.webnnCreateTemporaryTensor=b.createTemporaryTensor.bind(b),t.webnnIsGraphInputOutputTypeSupported=b.isGraphInputOutputTypeSupported.bind(b)}};let s=()=>{let l=h=>(...b)=>{let v=ft;return b=h(...b),ft!=v?new Promise((C,N)=>{kn={resolve:C,reject:N}}):b};(()=>{for(let h of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[h]=l(t[h])})(),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s?.()};var o,u,c=(l,h)=>{throw h},f=import.meta.url,m="";if(r||n){try{m=new URL(".",f).href}catch{}n&&(u=l=>{var h=new XMLHttpRequest;return h.open("GET",l,!1),h.responseType="arraybuffer",h.send(null),new Uint8Array(h.response)}),o=async l=>{if(T(l))return new Promise((b,v)=>{var C=new XMLHttpRequest;C.open("GET",l,!0),C.responseType="arraybuffer",C.onload=()=>{C.status==200||C.status==0&&C.response?b(C.response):v(C.status)},C.onerror=v,C.send(null)});var h=await fetch(l,{credentials:"same-origin"});if(h.ok)return h.arrayBuffer();throw Error(h.status+" : "+h.url)}}var g,_,$,S,A,k,x=console.log.bind(console),R=console.error.bind(console),z=x,M=R,P=!1,T=l=>l.startsWith("file://");function E(){kt.buffer!=J.buffer&&ne()}if(i){let l=function(h){try{var b=h.data,v=b.Uc;if(v==="load"){let C=[];self.onmessage=N=>C.push(N),k=()=>{postMessage({Uc:"loaded"});for(let N of C)l(N);self.onmessage=l};for(let N of b.Ad)t[N]&&!t[N].proxy||(t[N]=(...U)=>{postMessage({Uc:"callHandler",zd:N,args:U})},N=="print"&&(z=t[N]),N=="printErr"&&(M=t[N]));kt=b.Vd,ne(),_=b.Wd,it(),Bn()}else if(v==="run"){(function(C){var N=(E(),K)[C+52>>>2>>>0];C=(E(),K)[C+56>>>2>>>0],Ji(N,N-C),Te(N)})(b.Tc),Qi(b.Tc,0,0,1,0,0),en(),xn(b.Tc),Z||(Yi(),Z=!0);try{Ar(b.Pd,b.dd)}catch(C){if(C!="unwind")throw C}}else b.target!=="setimmediate"&&(v==="checkMailbox"?Z&&Lr():v&&(M(`worker: received unknown command ${v}`),M(b)))}catch(C){throw Xa(),C}};var V=l,Z=!1;self.onunhandledrejection=h=>{throw h.reason||h},self.onmessage=l}var J,Q,te,W,O,K,Y,re,se,ue,q,X=!1;function ne(){var l=kt.buffer;t.HEAP8=J=new Int8Array(l),te=new Int16Array(l),t.HEAPU8=Q=new Uint8Array(l),W=new Uint16Array(l),t.HEAP32=O=new Int32Array(l),t.HEAPU32=K=new Uint32Array(l),Y=new Float32Array(l),re=new Float64Array(l),se=new BigInt64Array(l),ue=new BigUint64Array(l)}function le(){X=!0,i?k():gr.tb()}function _e(l){throw M(l="Aborted("+l+")"),P=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),A?.(l),l}function Ve(){return{a:{ma:rl,hb:tl,g:Ii,J:tn,f:ye,o:pt,h:Gt,ha:Br,b:Be,T:_t,Ia:Xe,n:oi,_:Vt,Ya:qt,Ea:dr,Ga:cr,Za:pr,Wa:fr,Pa:nn,Va:gt,ka:an,Fa:Nr,Ca:hr,Xa:bn,Da:_n,cb:Ci,ea:jo,xa:Ko,va:Xo,da:Qo,O:Jo,H:eu,wa:tu,Z:uu,ya:lu,Sa:du,Aa:pu,Ja:fu,ta:hu,fa:mu,Ra:xn,$a:gu,R:_u,s:Su,c:vn,ib:ku,y:Eu,M:Iu,D:Cu,m:Au,t:Di,jb:Ou,I:zu,S:Mu,j:Ru,v:Bu,r:Nu,l:Pu,Ma:Du,Na:Lu,Oa:Uu,Ka:Fi,La:Gi,ua:Vi,eb:Fu,bb:qu,u:Hu,aa:ju,ga:Ku,ab:Gu,V:Zu,_a:Xu,Ba:Yu,F:Wu,U:Qu,la:Cn,za:Ju,gb:ui,fb:li,Ta:Vr,Ua:mt,Ha:ct,$:Zi,ja:nr,Qa:An,ia:he,lb:ke,na:Xs,mb:_a,oa:wa,G:js,d:Bs,q:il,w:nl,B:Ws,pb:Mn,K:Vs,x:Ps,pa:ya,X:Ys,ba:ga,nb:eo,ob:Js,ra:Ks,qa:ma,qb:fa,N:qs,Y:Zs,e:Ns,A:pa,k:al,kb:Rn,p:Dt,z:qr,C:fi,E:Ds,L:Fs,rb:Hs,Q:Qs,ca:Gs,W:ba,sb:Us,sa:Ls,P:ha,i:Xi,a:kt,db:Cr}}}async function it(){function l(v,C){var N=gr=v.exports;v={};for(let[U,H]of Object.entries(N))typeof H=="function"?(N=yu(H),v[U]=N):v[U]=H;return gr=v,gr=(function(){var U=gr,H=oe=>we=>oe(we)>>>0,ae=oe=>()=>oe()>>>0;return(U=Object.assign({},U)).ub=H(U.ub),U.Yb=ae(U.Yb),U._b=H(U._b),U.mc=H(U.mc),U.nc=ae(U.nc),U.rc=H(U.rc),U})(),er.push(gr.$b),On=(v=gr).ub,Yi=v.vb,t._OrtInit=v.wb,t._OrtGetLastError=v.xb,t._OrtCreateSessionOptions=v.yb,t._OrtAppendExecutionProvider=v.zb,t._OrtAddFreeDimensionOverride=v.Ab,t._OrtAddSessionConfigEntry=v.Bb,t._OrtReleaseSessionOptions=v.Cb,t._OrtCreateSession=v.Db,t._OrtReleaseSession=v.Eb,t._OrtGetInputOutputCount=v.Fb,t._OrtGetInputOutputMetadata=v.Gb,t._OrtFree=v.Hb,t._OrtCreateTensor=v.Ib,t._OrtGetTensorData=v.Jb,t._OrtReleaseTensor=v.Kb,t._OrtCreateRunOptions=v.Lb,t._OrtAddRunConfigEntry=v.Mb,t._OrtReleaseRunOptions=v.Nb,t._OrtCreateBinding=v.Ob,t._OrtBindInput=v.Pb,t._OrtBindOutput=v.Qb,t._OrtClearBoundOutputs=v.Rb,t._OrtReleaseBinding=v.Sb,t._OrtRunWithBinding=v.Tb,t._OrtRun=v.Ub,t._OrtEndProfiling=v.Vb,t._JsepOutput=v.Wb,t._JsepGetNodeName=v.Xb,It=v.Yb,ir=t._free=v.Zb,on=t._malloc=v._b,Qi=v.bc,Xa=v.cc,Ya=v.dc,Qa=v.ec,di=v.fc,Ja=v.gc,es=v.hc,Ce=v.ic,zn=v.jc,Ji=v.kc,Te=v.lc,ea=v.mc,Se=v.nc,ts=v.oc,ta=v.pc,rs=v.qc,ns=v.rc,is=v.sc,ra=v.tc,as=v.uc,ss=v.vc,os=v.wc,us=v.xc,ls=v.yc,ds=v.zc,cs=v.Ac,ps=v.Bc,fs=v.Cc,ci=v.Dc,pi=v.Ec,na=v.Fc,ia=v.Gc,aa=v.Hc,sa=v.Ic,oa=v.Jc,ua=v.Kc,la=v.Lc,hs=v.Mc,da=v.Nc,ms=v.Oc,gs=v.Pc,ys=v.Rc,ws=v.Sc,bs=v.bd,_s=v.cd,vs=v.hd,$s=v.kd,xs=v.ld,Ts=v.md,Ss=v.nd,ks=v.od,Es=v.pd,Is=v.qd,Cs=v.rd,As=v.wd,Os=v.Rd,zs=v.Sd,Ms=v.Td,Rs=v.Ud,_=C,gr}var h,b=Ve();return t.instantiateWasm?new Promise(v=>{t.instantiateWasm(b,(C,N)=>{v(l(C,N))})}):i?l(new WebAssembly.Instance(_,Ve()),_):(q??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",m):m+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href,h=await(async function(v){var C=q;if(!g&&!T(C))try{var N=fetch(C,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(N,v)}catch(U){M(`wasm streaming compile failed: ${U}`),M("falling back to ArrayBuffer instantiation")}return(async function(U,H){try{var ae=await(async function(oe){if(!g)try{var we=await o(oe);return new Uint8Array(we)}catch{}if(oe==q&&g)oe=new Uint8Array(g);else{if(!u)throw"both async and sync fetching of the wasm failed";oe=u(oe)}return oe})(U);return await WebAssembly.instantiate(ae,H)}catch(oe){M(`failed to asynchronously prepare wasm: ${oe}`),_e(oe)}})(C,v)})(b),l(h.instance,h.module))}class Je{name="ExitStatus";constructor(h){this.message=`Program terminated with exit(${h})`,this.status=h}}var Me=l=>{l.terminate(),l.onmessage=()=>{}},Oe=[],Ee=0,De=null,$e=l=>{et.length==0&&(St(),Ft(et[0]));var h=et.pop();if(!h)return 6;Ut.push(h),Wt[l.Tc]=h,h.Tc=l.Tc;var b={Uc:"run",Pd:l.Od,dd:l.dd,Tc:l.Tc};return h.postMessage(b,l.ud),0},xe=0,Le=(l,h,...b)=>{var v,C=16*b.length,N=Se(),U=ea(C),H=U>>>3;for(v of b)typeof v=="bigint"?((E(),se)[H++>>>0]=1n,(E(),se)[H++>>>0]=v):((E(),se)[H++>>>0]=0n,(E(),re)[H++>>>0]=v);return l=Ya(l,0,C,U,h),Te(N),l};function Cr(l){if(i)return Le(0,1,l);if($=l,!(0<xe)){for(var h of Ut)Me(h);for(h of et)Me(h);et=[],Ut=[],Wt={},P=!0}c(0,new Je(l))}function bt(l){if(i)return Le(1,0,l);ct(l)}var ct=l=>{if($=l,i)throw bt(l),"unwind";Cr(l)},et=[],Ut=[],er=[],Wt={},Jr=l=>{var h=l.Tc;delete Wt[h],et.push(l),Ut.splice(Ut.indexOf(l),1),l.Tc=0,Qa(h)};function en(){er.forEach(l=>l())}var Ft=l=>new Promise(h=>{l.onmessage=C=>{var N=C.data;if(C=N.Uc,N.ad&&N.ad!=It()){var U=Wt[N.ad];U?U.postMessage(N,N.ud):M(`Internal error! Worker sent a message "${C}" to target pthread ${N.ad}, but that thread no longer exists!`)}else C==="checkMailbox"?Lr():C==="spawnThread"?$e(N):C==="cleanupThread"?ht(()=>{Jr(Wt[N.Qd])}):C==="loaded"?(l.loaded=!0,h(l)):N.target==="setimmediate"?l.postMessage(N):C==="uncaughtException"?l.onerror(N.error):C==="callHandler"?t[N.zd](...N.args):C&&M(`worker sent an unknown command ${C}`)},l.onerror=C=>{throw M(`worker sent an error! ${C.filename}:${C.lineno}: ${C.message}`),C};var b,v=[];for(b of[])t.propertyIsEnumerable(b)&&v.push(b);l.postMessage({Uc:"load",Ad:v,Vd:kt,Wd:_})});function St(){var l=new Worker((()=>{let h=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new h("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});et.push(l)}var kt,Ar=(l,h)=>{xe=0,l=ra(l,h),0<xe?$=l:di(l)},Nt=[],Ke=0;function Ii(l){var h=new Ie(l>>>=0);return(E(),J)[h.Vc+12>>>0]==0&&(tr(h,!0),Ke--),ce(h,!1),Nt.push(h),ns(l)}var Ot=0,tn=()=>{Ce(0,0);var l=Nt.pop();ts(l.ed),Ot=0};function tr(l,h){h=h?1:0,(E(),J)[l.Vc+12>>>0]=h}function ce(l,h){h=h?1:0,(E(),J)[l.Vc+13>>>0]=h}class Ie{constructor(h){this.ed=h,this.Vc=h-24}}var Ze=l=>{var h=Ot;if(!h)return zn(0),0;var b=new Ie(h);(E(),K)[b.Vc+16>>>2>>>0]=h;var v=(E(),K)[b.Vc+4>>>2>>>0];if(!v)return zn(0),h;for(var C of l){if(C===0||C===v)break;if(rs(C,v,b.Vc+16))return zn(C),h}return zn(v),h};function ye(){return Ze([])}function pt(l){return Ze([l>>>0])}function Gt(l,h,b,v){return Ze([l>>>0,h>>>0,b>>>0,v>>>0])}var Br=()=>{var l=Nt.pop();l||_e("no exception to throw");var h=l.ed;throw(E(),J)[l.Vc+13>>>0]==0&&(Nt.push(l),ce(l,!0),tr(l,!1),Ke++),ta(h),Ot=h};function Be(l,h,b){var v=new Ie(l>>>=0);throw h>>>=0,b>>>=0,(E(),K)[v.Vc+16>>>2>>>0]=0,(E(),K)[v.Vc+4>>>2>>>0]=h,(E(),K)[v.Vc+8>>>2>>>0]=b,ta(l),Ke++,Ot=l}var _t=()=>Ke;function Or(l,h,b,v){return i?Le(2,1,l,h,b,v):Xe(l,h,b,v)}function Xe(l,h,b,v){if(l>>>=0,h>>>=0,b>>>=0,v>>>=0,!globalThis.SharedArrayBuffer)return 6;var C=[];return i&&C.length===0?Or(l,h,b,v):(l={Od:b,Tc:l,dd:v,ud:C},i?(l.Uc="spawnThread",postMessage(l,C),0):$e(l))}function oi(l){throw Ot||=l>>>0,Ot}var lr=globalThis.TextDecoder&&new TextDecoder,rn=(l,h,b,v)=>{if(b=h+b,v)return b;for(;l[h]&&!(h>=b);)++h;return h},ot=(l,h=0,b,v)=>{if(16<(b=rn(l,h>>>=0,b,v))-h&&l.buffer&&lr)return lr.decode(l.buffer instanceof ArrayBuffer?l.subarray(h,b):l.slice(h,b));for(v="";h<b;){var C=l[h++];if(128&C){var N=63&l[h++];if((224&C)==192)v+=String.fromCharCode((31&C)<<6|N);else{var U=63&l[h++];65536>(C=(240&C)==224?(15&C)<<12|N<<6|U:(7&C)<<18|N<<12|U<<6|63&l[h++])?v+=String.fromCharCode(C):(C-=65536,v+=String.fromCharCode(55296|C>>10,56320|1023&C))}}else v+=String.fromCharCode(C)}return v},Ne=(l,h,b)=>(l>>>=0)?ot((E(),Q),l,h,b):"";function Vt(l,h,b){return i?Le(3,1,l,h,b):0}function qt(l,h){if(i)return Le(4,1,l,h)}function dr(l,h){if(i)return Le(5,1,l,h)}function cr(l,h,b){if(i)return Le(6,1,l,h,b)}function pr(l,h,b){return i?Le(7,1,l,h,b):0}function fr(l,h){if(i)return Le(8,1,l,h)}function nn(l,h,b){if(i)return Le(9,1,l,h,b)}function gt(l,h,b,v){if(i)return Le(10,1,l,h,b,v)}function an(l,h,b,v){if(i)return Le(11,1,l,h,b,v)}function Nr(l,h,b,v){if(i)return Le(12,1,l,h,b,v)}function hr(l){if(i)return Le(13,1,l)}function bn(l,h){if(i)return Le(14,1,l,h)}function _n(l,h,b){if(i)return Le(15,1,l,h,b)}var Ci=()=>_e(""),ut=l=>{l>>>=0;for(var h="";;){var b=(E(),Q)[l++>>>0];if(!b)return h;h+=String.fromCharCode(b)}},Pr={},Dr={},Ai={},Ht=class extends Error{constructor(l){super(l),this.name="BindingError"}};function yt(l,h,b={}){return(function(v,C,N={}){var U=C.name;if(!v)throw new Ht(`type "${U}" must have a positive integer typeid pointer`);if(Dr.hasOwnProperty(v)){if(N.Bd)return;throw new Ht(`Cannot register type '${U}' twice`)}Dr[v]=C,delete Ai[v],Pr.hasOwnProperty(v)&&(C=Pr[v],delete Pr[v],C.forEach(H=>H()))})(l,h,b)}var Oi=(l,h,b)=>{switch(h){case 1:return b?v=>(E(),J)[v>>>0]:v=>(E(),Q)[v>>>0];case 2:return b?v=>(E(),te)[v>>>1>>>0]:v=>(E(),W)[v>>>1>>>0];case 4:return b?v=>(E(),O)[v>>>2>>>0]:v=>(E(),K)[v>>>2>>>0];case 8:return b?v=>(E(),se)[v>>>3>>>0]:v=>(E(),ue)[v>>>3>>>0];default:throw new TypeError(`invalid integer width (${h}): ${l}`)}};function jo(l,h,b,v,C){l>>>=0,b>>>=0,h=ut(h>>>0);let N=U=>U;if(v=v===0n){let U=8*b;N=H=>BigInt.asUintN(U,H),C=N(C)}yt(l,{name:h,Qc:N,Xc:(U,H)=>(typeof H=="number"&&(H=BigInt(H)),H),Wc:Oi(h,b,!v),Yc:null})}function Ko(l,h,b,v){yt(l>>>=0,{name:h=ut(h>>>0),Qc:function(C){return!!C},Xc:function(C,N){return N?b:v},Wc:function(C){return this.Qc((E(),Q)[C>>>0])},Yc:null})}var zi=[],zt=[0,1,,1,null,1,!0,1,!1,1];function vn(l){9<(l>>>=0)&&--zt[l+1]==0&&(zt[l]=void 0,zi.push(l))}var at=l=>{if(!l)throw new Ht(`Cannot use deleted val. handle = ${l}`);return zt[l]},lt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let h=zi.pop()||zt.length;return zt[h]=l,zt[h+1]=1,h}};function $n(l){return this.Qc((E(),K)[l>>>2>>>0])}var Zo={name:"emscripten::val",Qc:l=>{var h=at(l);return vn(l),h},Xc:(l,h)=>lt(h),Wc:$n,Yc:null};function Xo(l){return yt(l>>>0,Zo)}var Yo=(l,h)=>{switch(h){case 4:return function(b){return this.Qc((E(),Y)[b>>>2>>>0])};case 8:return function(b){return this.Qc((E(),re)[b>>>3>>>0])};default:throw new TypeError(`invalid float width (${h}): ${l}`)}};function Qo(l,h,b){b>>>=0,yt(l>>>=0,{name:h=ut(h>>>0),Qc:v=>v,Xc:(v,C)=>C,Wc:Yo(h,b),Yc:null})}function Jo(l,h,b,v,C){l>>>=0,b>>>=0,h=ut(h>>>0);let N=H=>H;if(v===0){var U=32-8*b;N=H=>H<<U>>>U,C=N(C)}yt(l,{name:h,Qc:N,Xc:(H,ae)=>ae,Wc:Oi(h,b,v!==0),Yc:null})}function eu(l,h,b){function v(N){var U=(E(),K)[N>>>2>>>0];return N=(E(),K)[N+4>>>2>>>0],new C((E(),J).buffer,N,U)}var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][h];yt(l>>>=0,{name:b=ut(b>>>0),Qc:v,Wc:v},{Bd:!0})}var vt=(l,h,b)=>{var v=(E(),Q);if(h>>>=0,0<b){var C=h;b=h+b-1;for(var N=0;N<l.length;++N){var U=l.codePointAt(N);if(127>=U){if(h>=b)break;v[h++>>>0]=U}else if(2047>=U){if(h+1>=b)break;v[h++>>>0]=192|U>>6,v[h++>>>0]=128|63&U}else if(65535>=U){if(h+2>=b)break;v[h++>>>0]=224|U>>12,v[h++>>>0]=128|U>>6&63,v[h++>>>0]=128|63&U}else{if(h+3>=b)break;v[h++>>>0]=240|U>>18,v[h++>>>0]=128|U>>12&63,v[h++>>>0]=128|U>>6&63,v[h++>>>0]=128|63&U,N++}}v[h>>>0]=0,l=h-C}else l=0;return l},Pt=l=>{for(var h=0,b=0;b<l.length;++b){var v=l.charCodeAt(b);127>=v?h++:2047>=v?h+=2:55296<=v&&57343>=v?(h+=4,++b):h+=3}return h};function tu(l,h){yt(l>>>=0,{name:h=ut(h>>>0),Qc(b){var v=(E(),K)[b>>>2>>>0];return v=Ne(b+4,v,!0),ir(b),v},Xc(b,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var C=typeof v=="string";if(!(C||ArrayBuffer.isView(v)&&v.BYTES_PER_ELEMENT==1))throw new Ht("Cannot pass non-string to std::string");var N=C?Pt(v):v.length,U=on(4+N+1),H=U+4;return(E(),K)[U>>>2>>>0]=N,C?vt(v,H,N+1):(E(),Q).set(v,H>>>0),b!==null&&b.push(ir,U),U},Wc:$n,Yc(b){ir(b)}})}var Mi=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ru=(l,h,b)=>{if(l>>>=1,16<(h=rn((E(),W),l,h/2,b))-l&&Mi)return Mi.decode((E(),W).slice(l,h));for(b="";l<h;++l){var v=(E(),W)[l>>>0];b+=String.fromCharCode(v)}return b},nu=(l,h,b)=>{if(b??=2147483647,2>b)return 0;var v=h;b=(b-=2)<2*l.length?b/2:l.length;for(var C=0;C<b;++C){var N=l.charCodeAt(C);(E(),te)[h>>>1>>>0]=N,h+=2}return(E(),te)[h>>>1>>>0]=0,h-v},iu=l=>2*l.length,au=(l,h,b)=>{var v="";l>>>=2;for(var C=0;!(C>=h/4);C++){var N=(E(),K)[l+C>>>0];if(!N&&!b)break;v+=String.fromCodePoint(N)}return v},su=(l,h,b)=>{if(h>>>=0,b??=2147483647,4>b)return 0;var v=h;b=v+b-4;for(var C=0;C<l.length;++C){var N=l.codePointAt(C);if(65535<N&&C++,(E(),O)[h>>>2>>>0]=N,(h+=4)+4>b)break}return(E(),O)[h>>>2>>>0]=0,h-v},ou=l=>{for(var h=0,b=0;b<l.length;++b)65535<l.codePointAt(b)&&b++,h+=4;return h};function uu(l,h,b){if(l>>>=0,h>>>=0,b=ut(b>>>=0),h===2)var v=ru,C=nu,N=iu;else v=au,C=su,N=ou;yt(l,{name:b,Qc:U=>{var H=(E(),K)[U>>>2>>>0];return H=v(U+4,H*h,!0),ir(U),H},Xc:(U,H)=>{if(typeof H!="string")throw new Ht(`Cannot pass non-string to C++ string type ${b}`);var ae=N(H),oe=on(4+ae+h);return(E(),K)[oe>>>2>>>0]=ae/h,C(H,oe+4,ae+h),U!==null&&U.push(ir,oe),oe},Wc:$n,Yc(U){ir(U)}})}function lu(l,h){yt(l>>>=0,{Cd:!0,name:h=ut(h>>>0),Qc:()=>{},Xc:()=>{}})}function du(l){Qi(l>>>0,!n,1,!r,131072,!1),en()}var ht=l=>{if(!P)try{if(l(),!(0<xe))try{i?It()&&di($):ct($)}catch(h){h instanceof Je||h=="unwind"||c(0,h)}}catch(h){h instanceof Je||h=="unwind"||c(0,h)}},cu=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function xn(l){l>>>=0,cu||(Atomics.waitAsync((E(),O),l>>>2,l).value.then(Lr),l+=128,Atomics.store((E(),O),l>>>2,1))}var Lr=()=>ht(()=>{var l=It();l&&(xn(l),es())});function pu(l,h){(l>>>=0)==h>>>0?setTimeout(Lr):i?postMessage({ad:l,Uc:"checkMailbox"}):(l=Wt[l])&&l.postMessage({Uc:"checkMailbox"})}var Tn=[];function fu(l,h,b,v,C){for(h>>>=0,C>>>=0,Tn.length=0,b=C>>>3,v=C+v>>>3;b<v;){var N;N=(E(),se)[b++>>>0]?(E(),se)[b++>>>0]:(E(),re)[b++>>>0],Tn.push(N)}return(h?ca[h]:el[l])(...Tn)}var hu=()=>{xe=0};function mu(l){l>>>=0,i?postMessage({Uc:"cleanupThread",Qd:l}):Jr(Wt[l])}function gu(l){}var Ur=l=>{try{l()}catch(h){_e(h)}};function yu(l){var h=(...b)=>{Wr.push(l);try{return l(...b)}finally{P||(Wr.pop(),ft&&Et===1&&Wr.length===0&&(Et=0,xe+=1,Ur(zs),typeof Fibers<"u"&&Fibers.ce()))}};return Ni.set(l,h),h}var Et=0,ft=null,Ri=0,Wr=[],Sn=new Map,Bi=new Map,Ni=new Map,wu=0,kn=null,bu=[],Pi=l=>(function(h){if(!P){if(Et===0){var b=!1,v=!1;h((C=0)=>{if(!P&&(Ri=C,b=!0,v)){Et=2,Ur(()=>Ms(ft)),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.resume(),C=!1;try{var N=(function(){var ae=(E(),O)[ft+8>>>2>>>0];return ae=Bi.get(ae),ae=Ni.get(ae),--xe,ae()})()}catch(ae){N=ae,C=!0}var U=!1;if(!ft){var H=kn;H&&(kn=null,(C?H.reject:H.resolve)(N),U=!0)}if(C&&!U)throw N}}),v=!0,b||(Et=1,ft=(function(){var C=on(65548),N=C+12;if((E(),K)[C>>>2>>>0]=N,(E(),K)[C+4>>>2>>>0]=N+65536,N=Wr[0],!Sn.has(N)){var U=wu++;Sn.set(N,U),Bi.set(U,N)}return N=Sn.get(N),(E(),O)[C+8>>>2>>>0]=N,C})(),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.pause(),Ur(()=>Os(ft)))}else Et===2?(Et=0,Ur(Rs),ir(ft),ft=null,bu.forEach(ht)):_e(`invalid state: ${Et}`);return Ri}})(h=>{l().then(h)});function _u(l){return l>>>=0,Pi(async()=>{var h=await at(l);return lt(h)})}var En=[],vu=l=>{var h=En.length;return En.push(l),h},$u=(l,h)=>{for(var b=Array(l),v=0;v<l;++v){var C=v,N=(E(),K)[h+4*v>>>2>>>0],U=Dr[N];if(U===void 0)throw l=`parameter ${v}`,N=On(N),h=ut(N),ir(N),new Ht(`${l} has unknown type ${h}`);b[C]=U}return b},xu=(l,h,b)=>{var v=[];return l=l(v,b),v.length&&((E(),K)[h>>>2>>>0]=lt(v)),l},Tu={},Fr=l=>{var h=Tu[l];return h===void 0?ut(l):h};function Su(l,h,b){var[v,...C]=$u(l,h>>>0);h=v.Xc.bind(v);var N=C.map(ae=>ae.Wc.bind(ae));l--;var U={toValue:at};switch(l=N.map((ae,oe)=>{var we=`argFromPtr${oe}`;return U[we]=ae,`${we}(args${oe?"+"+8*oe:""})`}),b){case 0:var H="toValue(handle)";break;case 2:H="new (toValue(handle))";break;case 3:H="";break;case 1:U.getStringOrSymbol=Fr,H="toValue(handle)[getStringOrSymbol(methodName)]"}return H+=`(${l})`,v.Cd||(U.toReturnWire=h,U.emval_returnValue=xu,H=`return emval_returnValue(toReturnWire, destructorsRef, ${H})`),H=`return function (handle, methodName, destructorsRef, args) {
  ${H}
  }`,b=new Function(Object.keys(U),H)(...Object.values(U)),H=`methodCaller<(${C.map(ae=>ae.name)}) => ${v.name}>`,vu(Object.defineProperty(b,"name",{value:H}))}function ku(l,h){return h>>>=0,(l=at(l>>>0))==at(h)}function Eu(l){return(l>>>=0)?(l=Fr(l),lt(globalThis[l])):lt(globalThis)}function Iu(l){return l=Fr(l>>>0),lt(t[l])}function Cu(l,h){return h>>>=0,l=at(l>>>0),h=at(h),lt(l[h])}function Au(l){9<(l>>>=0)&&(zt[l+1]+=1)}function Di(l,h,b,v,C){return En[l>>>0](h>>>0,b>>>0,v>>>0,C>>>0)}function Ou(l,h,b,v,C){return Di(l>>>0,h>>>0,b>>>0,v>>>0,C>>>0)}function zu(){return lt([])}function Mu(l){l=at(l>>>0);for(var h=Array(l.length),b=0;b<l.length;b++)h[b]=l[b];return lt(h)}function Ru(l){return lt(Fr(l>>>0))}function Bu(){return lt({})}function Nu(l){for(var h=at(l>>>=0);h.length;){var b=h.pop();h.pop()(b)}vn(l)}function Pu(l,h,b){h>>>=0,b>>>=0,l=at(l>>>0),h=at(h),b=at(b),l[h]=b}function Du(l,h){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),h>>>=0,l=new Date(1e3*l),(E(),O)[h>>>2>>>0]=l.getUTCSeconds(),(E(),O)[h+4>>>2>>>0]=l.getUTCMinutes(),(E(),O)[h+8>>>2>>>0]=l.getUTCHours(),(E(),O)[h+12>>>2>>>0]=l.getUTCDate(),(E(),O)[h+16>>>2>>>0]=l.getUTCMonth(),(E(),O)[h+20>>>2>>>0]=l.getUTCFullYear()-1900,(E(),O)[h+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(E(),O)[h+28>>>2>>>0]=l}var Li=l=>l%4==0&&(l%100!=0||l%400==0),Ui=[0,31,60,91,121,152,182,213,244,274,305,335],Wi=[0,31,59,90,120,151,181,212,243,273,304,334];function Lu(l,h){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),h>>>=0,l=new Date(1e3*l),(E(),O)[h>>>2>>>0]=l.getSeconds(),(E(),O)[h+4>>>2>>>0]=l.getMinutes(),(E(),O)[h+8>>>2>>>0]=l.getHours(),(E(),O)[h+12>>>2>>>0]=l.getDate(),(E(),O)[h+16>>>2>>>0]=l.getMonth(),(E(),O)[h+20>>>2>>>0]=l.getFullYear()-1900,(E(),O)[h+24>>>2>>>0]=l.getDay();var b=(Li(l.getFullYear())?Ui:Wi)[l.getMonth()]+l.getDate()-1|0;(E(),O)[h+28>>>2>>>0]=b,(E(),O)[h+36>>>2>>>0]=-60*l.getTimezoneOffset(),b=new Date(l.getFullYear(),6,1).getTimezoneOffset();var v=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(b!=v&&l.getTimezoneOffset()==Math.min(v,b)),(E(),O)[h+32>>>2>>>0]=l}function Uu(l){l>>>=0;var h=new Date((E(),O)[l+20>>>2>>>0]+1900,(E(),O)[l+16>>>2>>>0],(E(),O)[l+12>>>2>>>0],(E(),O)[l+8>>>2>>>0],(E(),O)[l+4>>>2>>>0],(E(),O)[l>>>2>>>0],0),b=(E(),O)[l+32>>>2>>>0],v=h.getTimezoneOffset(),C=new Date(h.getFullYear(),6,1).getTimezoneOffset(),N=new Date(h.getFullYear(),0,1).getTimezoneOffset(),U=Math.min(N,C);return 0>b?(E(),O)[l+32>>>2>>>0]=+(C!=N&&U==v):0<b!=(U==v)&&(C=Math.max(N,C),h.setTime(h.getTime()+6e4*((0<b?U:C)-v))),(E(),O)[l+24>>>2>>>0]=h.getDay(),b=(Li(h.getFullYear())?Ui:Wi)[h.getMonth()]+h.getDate()-1|0,(E(),O)[l+28>>>2>>>0]=b,(E(),O)[l>>>2>>>0]=h.getSeconds(),(E(),O)[l+4>>>2>>>0]=h.getMinutes(),(E(),O)[l+8>>>2>>>0]=h.getHours(),(E(),O)[l+12>>>2>>>0]=h.getDate(),(E(),O)[l+16>>>2>>>0]=h.getMonth(),(E(),O)[l+20>>>2>>>0]=h.getYear(),l=h.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Fi(l,h,b,v,C,N,U){return i?Le(16,1,l,h,b,v,C,N,U):-52}function Gi(l,h,b,v,C,N){if(i)return Le(17,1,l,h,b,v,C,N)}var mr={},Wu=()=>performance.timeOrigin+performance.now();function Vi(l,h){if(i)return Le(18,1,l,h);if(mr[l]&&(clearTimeout(mr[l].id),delete mr[l]),!h)return 0;var b=setTimeout(()=>{delete mr[l],ht(()=>Ja(l,performance.timeOrigin+performance.now()))},h);return mr[l]={id:b,be:h},0}function Fu(l,h,b,v){l>>>=0,h>>>=0,b>>>=0,v>>>=0;var C=new Date().getFullYear(),N=new Date(C,0,1).getTimezoneOffset();C=new Date(C,6,1).getTimezoneOffset();var U=Math.max(N,C);(E(),K)[l>>>2>>>0]=60*U,(E(),O)[h>>>2>>>0]=+(N!=C),l=(h=H=>{var ae=Math.abs(H);return`UTC${0<=H?"-":"+"}${String(Math.floor(ae/60)).padStart(2,"0")}${String(ae%60).padStart(2,"0")}`})(N),h=h(C),C<N?(vt(l,b,17),vt(h,v,17)):(vt(l,v,17),vt(h,b,17))}var Gu=()=>Date.now(),Vu=1;function qu(l,h,b){if(b>>>=0,!(0<=l&&3>=l))return 28;if(l===0)l=Date.now();else{if(!Vu)return 52;l=performance.timeOrigin+performance.now()}return l=Math.round(1e6*l),(E(),se)[b>>>3>>>0]=BigInt(l),0}var In=[],qi=(l,h)=>{In.length=0;for(var b;b=(E(),Q)[l++>>>0];){var v=b!=105;h+=(v&=b!=112)&&h%8?4:0,In.push(b==112?(E(),K)[h>>>2>>>0]:b==106?(E(),se)[h>>>3>>>0]:b==105?(E(),O)[h>>>2>>>0]:(E(),re)[h>>>3>>>0]),h+=v?8:4}return In};function Hu(l,h,b){return l>>>=0,h=qi(h>>>0,b>>>0),ca[l](...h)}function ju(l,h,b){return l>>>=0,h=qi(h>>>0,b>>>0),ca[l](...h)}var Ku=()=>{};function Zu(l,h){return M(Ne(l>>>0,h>>>0))}var Xu=()=>{throw xe+=1,"unwind"};function Yu(){return 4294901760}var Qu=()=>navigator.hardwareConcurrency,Gr={},rr=l=>{var h;return(h=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+h[1]:(h=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+h[1]:0},Hi=l=>{for(var h of l)(l=rr(h))&&(Gr[l]=h)};function ui(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),Hi(l),Gr.sd=rr(l[3]),Gr.Md=l,Gr.sd}function Cn(l){if(!(l=Gr[l>>>0]))return 0;var h;if(h=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=h[1];else if(h=/^\s+at (.*) \(.*\)$/.exec(l))l=h[1];else{if(!(h=/^(.+?)@/.exec(l)))return 0;l=h[1]}ir(Cn.td??0),h=Pt(l)+1;var b=on(h);return b&&vt(l,b,h),Cn.td=b,Cn.td}function Ju(l){l>>>=0;var h=(E(),Q).length;if(l<=h||4294901760<l)return!1;for(var b=1;4>=b;b*=2){var v=h*(1+.2/b);v=Math.min(v,l+100663296);e:{v=(Math.min(4294901760,65536*Math.ceil(Math.max(l,v)/65536))-kt.buffer.byteLength+65535)/65536|0;try{kt.grow(v),ne();var C=1;break e}catch{}C=void 0}if(C)return!0}return!1}function li(l,h,b){if(l>>>=0,h>>>=0,Gr.sd==l)var v=Gr.Md;else(v=Error().stack.toString().split(`
`))[0]=="Error"&&v.shift(),Hi(v);for(var C=3;v[C]&&rr(v[C])!=l;)++C;for(l=0;l<b&&v[l+C];++l)(E(),O)[h+4*l>>>2>>>0]=rr(v[l+C]);return l}var ji,Ki={},jt=()=>{if(!ji){var l,h={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in Ki)Ki[l]===void 0?delete h[l]:h[l]=Ki[l];var b=[];for(l in h)b.push(`${l}=${h[l]}`);ji=b}return ji};function Vr(l,h){if(i)return Le(19,1,l,h);l>>>=0,h>>>=0;var b,v=0,C=0;for(b of jt()){var N=h+v;(E(),K)[l+C>>>2>>>0]=N,v+=vt(b,N,1/0)+1,C+=4}return 0}function mt(l,h){if(i)return Le(20,1,l,h);l>>>=0,h>>>=0;var b=jt();for(var v of((E(),K)[l>>>2>>>0]=b.length,l=0,b))l+=Pt(v)+1;return(E(),K)[h>>>2>>>0]=l,0}function Zi(l){return i?Le(21,1,l):52}function nr(l,h,b,v){return i?Le(22,1,l,h,b,v):52}function An(l,h,b,v){return i?Le(23,1,l,h,b,v):70}var sn=[null,[],[]];function he(l,h,b,v){if(i)return Le(24,1,l,h,b,v);h>>>=0,b>>>=0,v>>>=0;for(var C=0,N=0;N<b;N++){var U=(E(),K)[h>>>2>>>0],H=(E(),K)[h+4>>>2>>>0];h+=8;for(var ae=0;ae<H;ae++){var oe=l,we=(E(),Q)[U+ae>>>0],Pe=sn[oe];we===0||we===10?((oe===1?z:M)(ot(Pe)),Pe.length=0):Pe.push(we)}C+=H}return(E(),K)[v>>>2>>>0]=C,0}function Xi(l){return l>>>0}i||(function(){for(var l=t.numThreads-1;l--;)St();Oe.push(async()=>{var h=(async function(){if(!i)return Promise.all(et.map(Ft))})();Ee++,await h,--Ee==0&&De&&(h=De,De=null,h())})})(),i||(kt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ne()),t.wasmBinary&&(g=t.wasmBinary),t.stackSave=()=>Se(),t.stackRestore=l=>Te(l),t.stackAlloc=l=>ea(l),t.setValue=function(l,h,b="i8"){switch(b.endsWith("*")&&(b="*"),b){case"i1":case"i8":(E(),J)[l>>>0]=h;break;case"i16":(E(),te)[l>>>1>>>0]=h;break;case"i32":(E(),O)[l>>>2>>>0]=h;break;case"i64":(E(),se)[l>>>3>>>0]=BigInt(h);break;case"float":(E(),Y)[l>>>2>>>0]=h;break;case"double":(E(),re)[l>>>3>>>0]=h;break;case"*":(E(),K)[l>>>2>>>0]=h;break;default:_e(`invalid type for setValue: ${b}`)}},t.getValue=function(l,h="i8"){switch(h.endsWith("*")&&(h="*"),h){case"i1":case"i8":return(E(),J)[l>>>0];case"i16":return(E(),te)[l>>>1>>>0];case"i32":return(E(),O)[l>>>2>>>0];case"i64":return(E(),se)[l>>>3>>>0];case"float":return(E(),Y)[l>>>2>>>0];case"double":return(E(),re)[l>>>3>>>0];case"*":return(E(),K)[l>>>2>>>0];default:_e(`invalid type for getValue: ${h}`)}},t.UTF8ToString=Ne,t.stringToUTF8=vt,t.lengthBytesUTF8=Pt;var On,Yi,It,ir,on,Qi,Xa,Ya,Qa,di,Ja,es,Ce,zn,Ji,Te,ea,Se,ts,ta,rs,ns,is,ra,as,ss,os,us,ls,ds,cs,ps,fs,ci,pi,na,ia,aa,sa,oa,ua,la,hs,da,ms,gs,ys,ws,bs,_s,vs,$s,xs,Ts,Ss,ks,Es,Is,Cs,As,Os,zs,Ms,Rs,gr,el=[Cr,bt,Or,Vt,qt,dr,cr,pr,fr,nn,gt,an,Nr,hr,bn,_n,Fi,Gi,Vi,Vr,mt,Zi,nr,An,he],ca={927244:(l,h,b,v,C)=>{if(t===void 0||!t.Zc)return 1;if((l=Ne(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.Zc.get(l)))return 2;if(h=Number(h>>>0),b=Number(b>>>0),v=Number(v>>>0),h+b>l.byteLength)return 3;try{let N=l.subarray(h,h+b);switch(C){case 0:(E(),Q).set(N,v>>>0);break;case 1:t.Xd?t.Xd(v,N):t.Ld(v,N);break;default:return 4}return 0}catch{return 4}},928068:(l,h,b)=>{t.xd(l,(E(),Q).subarray(h>>>0,h+b>>>0))},928132:()=>t.Zd(),928174:l=>{t.vd(l)},928211:()=>{t.Ed()},928242:()=>{t.Fd()},928271:()=>{t.Jd()},928296:l=>t.Dd(l),928329:l=>t.Hd(l),928361:(l,h,b)=>{t.jd(Number(l),Number(h),Number(b),!0)},928424:(l,h,b)=>{t.jd(Number(l),Number(h),Number(b))},928481:()=>typeof wasmOffsetConverter<"u",928538:l=>{t.ac("Abs",l,void 0)},928589:l=>{t.ac("Neg",l,void 0)},928640:l=>{t.ac("Floor",l,void 0)},928693:l=>{t.ac("Ceil",l,void 0)},928745:l=>{t.ac("Reciprocal",l,void 0)},928803:l=>{t.ac("Sqrt",l,void 0)},928855:l=>{t.ac("Exp",l,void 0)},928906:l=>{t.ac("Erf",l,void 0)},928957:l=>{t.ac("Sigmoid",l,void 0)},929012:(l,h,b)=>{t.ac("HardSigmoid",l,{alpha:h,beta:b})},929091:l=>{t.ac("Log",l,void 0)},929142:l=>{t.ac("Sin",l,void 0)},929193:l=>{t.ac("Cos",l,void 0)},929244:l=>{t.ac("Tan",l,void 0)},929295:l=>{t.ac("Asin",l,void 0)},929347:l=>{t.ac("Acos",l,void 0)},929399:l=>{t.ac("Atan",l,void 0)},929451:l=>{t.ac("Sinh",l,void 0)},929503:l=>{t.ac("Cosh",l,void 0)},929555:l=>{t.ac("Asinh",l,void 0)},929608:l=>{t.ac("Acosh",l,void 0)},929661:l=>{t.ac("Atanh",l,void 0)},929714:l=>{t.ac("Tanh",l,void 0)},929766:l=>{t.ac("Not",l,void 0)},929817:(l,h,b)=>{t.ac("Clip",l,{min:h,max:b})},929886:l=>{t.ac("Clip",l,void 0)},929938:(l,h)=>{t.ac("Elu",l,{alpha:h})},929996:l=>{t.ac("Gelu",l,void 0)},930048:l=>{t.ac("Relu",l,void 0)},930100:(l,h)=>{t.ac("LeakyRelu",l,{alpha:h})},930164:(l,h)=>{t.ac("ThresholdedRelu",l,{alpha:h})},930234:(l,h)=>{t.ac("Cast",l,{to:h})},930292:l=>{t.ac("Add",l,void 0)},930343:l=>{t.ac("Sub",l,void 0)},930394:l=>{t.ac("Mul",l,void 0)},930445:l=>{t.ac("Div",l,void 0)},930496:l=>{t.ac("Pow",l,void 0)},930547:l=>{t.ac("Equal",l,void 0)},930600:l=>{t.ac("Greater",l,void 0)},930655:l=>{t.ac("GreaterOrEqual",l,void 0)},930717:l=>{t.ac("Less",l,void 0)},930769:l=>{t.ac("LessOrEqual",l,void 0)},930828:(l,h,b,v,C)=>{t.ac("ReduceMean",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},931003:(l,h,b,v,C)=>{t.ac("ReduceMax",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},931177:(l,h,b,v,C)=>{t.ac("ReduceMin",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},931351:(l,h,b,v,C)=>{t.ac("ReduceProd",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},931526:(l,h,b,v,C)=>{t.ac("ReduceSum",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},931700:(l,h,b,v,C)=>{t.ac("ReduceL1",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},931873:(l,h,b,v,C)=>{t.ac("ReduceL2",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},932046:(l,h,b,v,C)=>{t.ac("ReduceLogSum",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},932223:(l,h,b,v,C)=>{t.ac("ReduceSumSquare",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},932403:(l,h,b,v,C)=>{t.ac("ReduceLogSumExp",l,{keepDims:!!h,noopWithEmptyAxes:!!b,axes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},932583:l=>{t.ac("Where",l,void 0)},932636:(l,h,b)=>{t.ac("Transpose",l,{perm:h?Array.from((E(),O).subarray(Number(h)>>>0,Number(b)>>>0)):[]})},932760:(l,h,b,v)=>{t.ac("DepthToSpace",l,{blocksize:h,mode:Ne(b),format:v?"NHWC":"NCHW"})},932893:(l,h,b,v)=>{t.ac("DepthToSpace",l,{blocksize:h,mode:Ne(b),format:v?"NHWC":"NCHW"})},933026:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe,yr)=>{t.ac("ConvTranspose",l,{format:ae?"NHWC":"NCHW",autoPad:h,dilations:[b],group:v,kernelShape:[C],pads:[N,U],strides:[H],wIsConst:()=>!!(E(),J)[oe>>>0],outputPadding:we?Array.from((E(),O).subarray(Number(we)>>>0,Number(Pe)>>>0)):[],outputShape:He?Array.from((E(),O).subarray(Number(He)>>>0,Number(Qe)>>>0)):[],activation:Ne(yr)})},933459:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe)=>{t.ac("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:h,dilations:Array.from((E(),O).subarray(Number(b)>>>0,2+(Number(b)>>>0)>>>0)),group:v,kernelShape:Array.from((E(),O).subarray(Number(C)>>>0,2+(Number(C)>>>0)>>>0)),pads:Array.from((E(),O).subarray(Number(N)>>>0,4+(Number(N)>>>0)>>>0)),strides:Array.from((E(),O).subarray(Number(U)>>>0,2+(Number(U)>>>0)>>>0)),wIsConst:()=>!!(E(),J)[ae>>>0],outputPadding:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],outputShape:Pe?Array.from((E(),O).subarray(Number(Pe)>>>0,Number(He)>>>0)):[],activation:Ne(Qe)})},934120:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe,yr)=>{t.ac("ConvTranspose",l,{format:ae?"NHWC":"NCHW",autoPad:h,dilations:[b],group:v,kernelShape:[C],pads:[N,U],strides:[H],wIsConst:()=>!!(E(),J)[oe>>>0],outputPadding:we?Array.from((E(),O).subarray(Number(we)>>>0,Number(Pe)>>>0)):[],outputShape:He?Array.from((E(),O).subarray(Number(He)>>>0,Number(Qe)>>>0)):[],activation:Ne(yr)})},934553:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe)=>{t.ac("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:h,dilations:Array.from((E(),O).subarray(Number(b)>>>0,2+(Number(b)>>>0)>>>0)),group:v,kernelShape:Array.from((E(),O).subarray(Number(C)>>>0,2+(Number(C)>>>0)>>>0)),pads:Array.from((E(),O).subarray(Number(N)>>>0,4+(Number(N)>>>0)>>>0)),strides:Array.from((E(),O).subarray(Number(U)>>>0,2+(Number(U)>>>0)>>>0)),wIsConst:()=>!!(E(),J)[ae>>>0],outputPadding:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],outputShape:Pe?Array.from((E(),O).subarray(Number(Pe)>>>0,Number(He)>>>0)):[],activation:Ne(Qe)})},935214:(l,h)=>{t.ac("GlobalAveragePool",l,{format:h?"NHWC":"NCHW"})},935305:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe)=>{t.ac("AveragePool",l,{format:Qe?"NHWC":"NCHW",auto_pad:h,ceil_mode:b,count_include_pad:v,storage_order:C,dilations:N?Array.from((E(),O).subarray(Number(N)>>>0,Number(U)>>>0)):[],kernel_shape:H?Array.from((E(),O).subarray(Number(H)>>>0,Number(ae)>>>0)):[],pads:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],strides:Pe?Array.from((E(),O).subarray(Number(Pe)>>>0,Number(He)>>>0)):[]})},935784:(l,h)=>{t.ac("GlobalAveragePool",l,{format:h?"NHWC":"NCHW"})},935875:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe)=>{t.ac("AveragePool",l,{format:Qe?"NHWC":"NCHW",auto_pad:h,ceil_mode:b,count_include_pad:v,storage_order:C,dilations:N?Array.from((E(),O).subarray(Number(N)>>>0,Number(U)>>>0)):[],kernel_shape:H?Array.from((E(),O).subarray(Number(H)>>>0,Number(ae)>>>0)):[],pads:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],strides:Pe?Array.from((E(),O).subarray(Number(Pe)>>>0,Number(He)>>>0)):[]})},936354:(l,h)=>{t.ac("GlobalMaxPool",l,{format:h?"NHWC":"NCHW"})},936441:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe)=>{t.ac("MaxPool",l,{format:Qe?"NHWC":"NCHW",auto_pad:h,ceil_mode:b,count_include_pad:v,storage_order:C,dilations:N?Array.from((E(),O).subarray(Number(N)>>>0,Number(U)>>>0)):[],kernel_shape:H?Array.from((E(),O).subarray(Number(H)>>>0,Number(ae)>>>0)):[],pads:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],strides:Pe?Array.from((E(),O).subarray(Number(Pe)>>>0,Number(He)>>>0)):[]})},936916:(l,h)=>{t.ac("GlobalMaxPool",l,{format:h?"NHWC":"NCHW"})},937003:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe)=>{t.ac("MaxPool",l,{format:Qe?"NHWC":"NCHW",auto_pad:h,ceil_mode:b,count_include_pad:v,storage_order:C,dilations:N?Array.from((E(),O).subarray(Number(N)>>>0,Number(U)>>>0)):[],kernel_shape:H?Array.from((E(),O).subarray(Number(H)>>>0,Number(ae)>>>0)):[],pads:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],strides:Pe?Array.from((E(),O).subarray(Number(Pe)>>>0,Number(He)>>>0)):[]})},937478:(l,h,b,v,C)=>{t.ac("Gemm",l,{alpha:h,beta:b,transA:v,transB:C})},937582:l=>{t.ac("MatMul",l,void 0)},937636:(l,h,b,v)=>{t.ac("ArgMax",l,{keepDims:!!h,selectLastIndex:!!b,axis:v})},937744:(l,h,b,v)=>{t.ac("ArgMin",l,{keepDims:!!h,selectLastIndex:!!b,axis:v})},937852:(l,h)=>{t.ac("Softmax",l,{axis:h})},937915:(l,h)=>{t.ac("Concat",l,{axis:h})},937975:(l,h,b,v,C)=>{t.ac("Split",l,{axis:h,numOutputs:b,splitSizes:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},938131:l=>{t.ac("Expand",l,void 0)},938185:(l,h)=>{t.ac("Gather",l,{axis:Number(h)})},938256:(l,h)=>{t.ac("GatherElements",l,{axis:Number(h)})},938335:(l,h)=>{t.ac("GatherND",l,{batch_dims:Number(h)})},938414:(l,h,b,v,C,N,U,H,ae,oe,we)=>{t.ac("Resize",l,{antialias:h,axes:b?Array.from((E(),O).subarray(Number(b)>>>0,Number(v)>>>0)):[],coordinateTransformMode:Ne(C),cubicCoeffA:N,excludeOutside:U,extrapolationValue:H,keepAspectRatioPolicy:Ne(ae),mode:Ne(oe),nearestMode:Ne(we)})},938776:(l,h,b,v,C,N,U)=>{t.ac("Slice",l,{starts:h?Array.from((E(),O).subarray(Number(h)>>>0,Number(b)>>>0)):[],ends:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[],axes:N?Array.from((E(),O).subarray(Number(N)>>>0,Number(U)>>>0)):[]})},939040:l=>{t.ac("Tile",l,void 0)},939092:(l,h,b)=>{t.ac("InstanceNormalization",l,{epsilon:h,format:b?"NHWC":"NCHW"})},939206:(l,h,b)=>{t.ac("InstanceNormalization",l,{epsilon:h,format:b?"NHWC":"NCHW"})},939320:l=>{t.ac("Range",l,void 0)},939373:(l,h)=>{t.ac("Einsum",l,{equation:Ne(h)})},939454:(l,h,b,v,C)=>{t.ac("Pad",l,{mode:h,value:b,pads:v?Array.from((E(),O).subarray(Number(v)>>>0,Number(C)>>>0)):[]})},939597:(l,h,b,v,C,N)=>{t.ac("BatchNormalization",l,{epsilon:h,momentum:b,spatial:!!C,trainingMode:!!v,format:N?"NHWC":"NCHW"})},939766:(l,h,b,v,C,N)=>{t.ac("BatchNormalization",l,{epsilon:h,momentum:b,spatial:!!C,trainingMode:!!v,format:N?"NHWC":"NCHW"})},939935:(l,h,b)=>{t.ac("CumSum",l,{exclusive:Number(h),reverse:Number(b)})},940032:(l,h,b)=>{t.ac("DequantizeLinear",l,{axis:h,blockSize:b})},940122:(l,h,b,v,C)=>{t.ac("GridSample",l,{align_corners:h,mode:Ne(b),padding_mode:Ne(v),format:C?"NHWC":"NCHW"})},940292:(l,h,b,v,C)=>{t.ac("GridSample",l,{align_corners:h,mode:Ne(b),padding_mode:Ne(v),format:C?"NHWC":"NCHW"})},940462:(l,h)=>{t.ac("ScatterND",l,{reduction:Ne(h)})},940547:(l,h,b,v,C,N,U,H,ae)=>{t.ac("Attention",l,{numHeads:h,isUnidirectional:b,maskFilterValue:v,scale:C,doRotary:N,qkvHiddenSizes:U?Array.from((E(),O).subarray(Number(H)>>>0,Number(H)+U>>>0)):[],pastPresentShareBuffer:!!ae})},940819:l=>{t.ac("BiasAdd",l,void 0)},940874:l=>{t.ac("BiasSplitGelu",l,void 0)},940935:l=>{t.ac("FastGelu",l,void 0)},940991:(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe,yr,hi)=>{t.ac("Conv",l,{format:Pe?"NHWC":"NCHW",auto_pad:h,dilations:b?Array.from((E(),O).subarray(Number(b)>>>0,Number(v)>>>0)):[],group:C,kernel_shape:N?Array.from((E(),O).subarray(Number(N)>>>0,Number(U)>>>0)):[],pads:H?Array.from((E(),O).subarray(Number(H)>>>0,Number(ae)>>>0)):[],strides:oe?Array.from((E(),O).subarray(Number(oe)>>>0,Number(we)>>>0)):[],w_is_const:()=>!!(E(),J)[Number(He)>>>0],activation:Ne(Qe),activation_params:yr?Array.from((E(),Y).subarray(Number(yr)>>>0,Number(hi)>>>0)):[]})},941575:l=>{t.ac("Gelu",l,void 0)},941627:(l,h,b,v,C,N,U,H,ae)=>{t.ac("GroupQueryAttention",l,{numHeads:h,kvNumHeads:b,scale:v,softcap:C,doRotary:N,rotaryInterleaved:U,smoothSoftmax:H,localWindowSize:ae})},941844:(l,h,b,v)=>{t.ac("LayerNormalization",l,{axis:h,epsilon:b,simplified:!!v})},941955:(l,h,b,v)=>{t.ac("LayerNormalization",l,{axis:h,epsilon:b,simplified:!!v})},942066:(l,h,b,v,C,N)=>{t.ac("MatMulNBits",l,{k:h,n:b,accuracyLevel:v,bits:C,blockSize:N})},942193:(l,h,b,v,C,N)=>{t.ac("MultiHeadAttention",l,{numHeads:h,isUnidirectional:b,maskFilterValue:v,scale:C,doRotary:N})},942352:(l,h)=>{t.ac("QuickGelu",l,{alpha:h})},942416:(l,h,b,v,C)=>{t.ac("RotaryEmbedding",l,{interleaved:!!h,numHeads:b,rotaryEmbeddingDim:v,scale:C})},942555:(l,h,b)=>{t.ac("SkipLayerNormalization",l,{epsilon:h,simplified:!!b})},942657:(l,h,b)=>{t.ac("SkipLayerNormalization",l,{epsilon:h,simplified:!!b})},942759:(l,h,b,v)=>{t.ac("GatherBlockQuantized",l,{gatherAxis:h,quantizeAxis:b,blockSize:v})},942880:l=>{t.Id(l)},942914:(l,h)=>t.Kd(Number(l),Number(h),t.$c.Nd,t.$c.errors)};function tl(l,h,b){return Pi(async()=>{await t.Gd(Number(l),Number(h),Number(b))})}function rl(){return typeof wasmOffsetConverter<"u"}function nl(l,h,b,v){var C=Se();try{return ps(l,h,b,v)}catch(N){if(Te(C),N!==N+0)throw N;Ce(1,0)}}function il(l,h,b){var v=Se();try{return us(l,h,b)}catch(C){if(Te(v),C!==C+0)throw C;Ce(1,0)}}function al(l,h,b){var v=Se();try{is(l,h,b)}catch(C){if(Te(v),C!==C+0)throw C;Ce(1,0)}}function Bs(l,h){var b=Se();try{return ra(l,h)}catch(v){if(Te(b),v!==v+0)throw v;Ce(1,0)}}function Ns(l){var h=Se();try{as(l)}catch(b){if(Te(h),b!==b+0)throw b;Ce(1,0)}}function Ps(l,h,b,v,C,N,U){var H=Se();try{return ds(l,h,b,v,C,N,U)}catch(ae){if(Te(H),ae!==ae+0)throw ae;Ce(1,0)}}function pa(l,h){var b=Se();try{fs(l,h)}catch(v){if(Te(b),v!==v+0)throw v;Ce(1,0)}}function fi(l,h,b,v,C,N){var U=Se();try{ss(l,h,b,v,C,N)}catch(H){if(Te(U),H!==H+0)throw H;Ce(1,0)}}function Dt(l,h,b,v){var C=Se();try{cs(l,h,b,v)}catch(N){if(Te(C),N!==N+0)throw N;Ce(1,0)}}function qr(l,h,b,v,C){var N=Se();try{os(l,h,b,v,C)}catch(U){if(Te(N),U!==U+0)throw U;Ce(1,0)}}function Ds(l,h,b,v,C,N,U){var H=Se();try{pi(l,h,b,v,C,N,U)}catch(ae){if(Te(H),ae!==ae+0)throw ae;Ce(1,0)}}function Ls(l,h,b,v,C,N,U){var H=Se();try{na(l,h,b,v,C,N,U)}catch(ae){if(Te(H),ae!==ae+0)throw ae;Ce(1,0)}}function Us(l,h,b,v,C,N,U,H){var ae=Se();try{oa(l,h,b,v,C,N,U,H)}catch(oe){if(Te(ae),oe!==oe+0)throw oe;Ce(1,0)}}function Ws(l,h,b,v,C){var N=Se();try{return ci(l,h,b,v,C)}catch(U){if(Te(N),U!==U+0)throw U;Ce(1,0)}}function Fs(l,h,b,v,C,N,U,H){var ae=Se();try{ua(l,h,b,v,C,N,U,H)}catch(oe){if(Te(ae),oe!==oe+0)throw oe;Ce(1,0)}}function Gs(l,h,b,v,C,N,U,H,ae,oe,we,Pe){var He=Se();try{ia(l,h,b,v,C,N,U,H,ae,oe,we,Pe)}catch(Qe){if(Te(He),Qe!==Qe+0)throw Qe;Ce(1,0)}}function Vs(l,h,b,v,C,N){var U=Se();try{return aa(l,h,b,v,C,N)}catch(H){if(Te(U),H!==H+0)throw H;Ce(1,0)}}function qs(l,h,b){var v=Se();try{return la(l,h,b)}catch(C){if(Te(v),C!==C+0)throw C;return Ce(1,0),0n}}function Hs(l,h,b,v,C,N,U,H,ae){var oe=Se();try{ls(l,h,b,v,C,N,U,H,ae)}catch(we){if(Te(oe),we!==we+0)throw we;Ce(1,0)}}function js(l){var h=Se();try{return hs(l)}catch(b){if(Te(h),b!==b+0)throw b;Ce(1,0)}}function Ks(l,h,b){var v=Se();try{return da(l,h,b)}catch(C){if(Te(v),C!==C+0)throw C;Ce(1,0)}}function fa(l,h){var b=Se();try{return As(l,h)}catch(v){if(Te(b),v!==v+0)throw v;return Ce(1,0),0n}}function ha(l,h,b,v,C){var N=Se();try{ms(l,h,b,v,C)}catch(U){if(Te(N),U!==U+0)throw U;Ce(1,0)}}function ma(l){var h=Se();try{return gs(l)}catch(b){if(Te(h),b!==b+0)throw b;return Ce(1,0),0n}}function ga(l,h,b,v,C,N){var U=Se();try{return $s(l,h,b,v,C,N)}catch(H){if(Te(U),H!==H+0)throw H;Ce(1,0)}}function Mn(l,h,b,v,C,N){var U=Se();try{return xs(l,h,b,v,C,N)}catch(H){if(Te(U),H!==H+0)throw H;Ce(1,0)}}function ya(l,h,b,v,C,N,U,H){var ae=Se();try{return sa(l,h,b,v,C,N,U,H)}catch(oe){if(Te(ae),oe!==oe+0)throw oe;Ce(1,0)}}function Zs(l,h,b,v,C){var N=Se();try{return Ts(l,h,b,v,C)}catch(U){if(Te(N),U!==U+0)throw U;return Ce(1,0),0n}}function wa(l,h,b,v){var C=Se();try{return Ss(l,h,b,v)}catch(N){if(Te(C),N!==N+0)throw N;Ce(1,0)}}function Xs(l,h,b,v){var C=Se();try{return ks(l,h,b,v)}catch(N){if(Te(C),N!==N+0)throw N;Ce(1,0)}}function Ys(l,h,b,v,C,N,U,H,ae,oe,we,Pe){var He=Se();try{return Es(l,h,b,v,C,N,U,H,ae,oe,we,Pe)}catch(Qe){if(Te(He),Qe!==Qe+0)throw Qe;Ce(1,0)}}function Qs(l,h,b,v,C,N,U,H,ae,oe,we){var Pe=Se();try{_s(l,h,b,v,C,N,U,H,ae,oe,we)}catch(He){if(Te(Pe),He!==He+0)throw He;Ce(1,0)}}function ba(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe,yr,hi){var to=Se();try{vs(l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe,yr,hi)}catch(mi){if(Te(to),mi!==mi+0)throw mi;Ce(1,0)}}function Js(l,h,b,v){var C=Se();try{return Is(l,h,b,v)}catch(N){if(Te(C),N!==N+0)throw N;Ce(1,0)}}function eo(l,h,b,v,C){var N=Se();try{return Cs(l,h,b,v,C)}catch(U){if(Te(N),U!==U+0)throw U;Ce(1,0)}}function _a(l,h,b){var v=Se();try{return ys(l,h,b)}catch(C){if(Te(v),C!==C+0)throw C;Ce(1,0)}}function ke(l,h,b){var v=Se();try{return ws(l,h,b)}catch(C){if(Te(v),C!==C+0)throw C;Ce(1,0)}}function Rn(l,h,b,v){var C=Se();try{bs(l,h,b,v)}catch(N){if(Te(C),N!==N+0)throw N;Ce(1,0)}}function Bn(){if(0<Ee)De=Bn;else if(i)S?.(t),le();else{for(var l=Oe;0<l.length;)l.shift()(t);0<Ee?De=Bn:(t.calledRun=!0,P||(le(),S?.(t)))}}return i||(gr=await it(),Bn()),t.PTR_SIZE=4,X?t:new Promise((l,h)=>{S=l,A=h})}var wc,$1,x1,T1,S1,ee,ki,k1,Ha,Aa,pn,Qn,wh,Y0,Q0,E1,J0,I1,sd,xt,ey,nt,C1,ty,ry,A1,wo,ny,iy,ay,sy,oy,O1,Zn,Wa,od,uy,z1,ly,dy,M1,Qt,bc,Er,cy,ja,ud,Ir,or,mn,gn,py,fy,R1,_c,B1,N1,P1,D1,L1,my,ur,vc,gy,ld,dd,yy,U1,wy,by,_h,W1,cd,rc,vh,Yt,_y,bo,$h,xh,pd,Th,fd,vy,hd,$y,$c,md,_o,Oa,gd,Sh,kh,Eh,xc,rt,ri,kr,Mo,je,Tc,xy,F1,Ih,Ch,Ah,za,Oh,Ty,G1,Xn,Yr,Yn,Uo,Ro,Sc,kc,nc,ge,Ec,Sy,zh,Mh,Rh,Bh,Ic,Nh,Ue,Qr,Ph,Ti,G,Bo,ky,Ey,Iy,be,Cc,Cy,yd,ic,wd,Dh,bd,Lh,_d,vd,$d,Uh,Ay,V1,Ma,Wh,Oy,q1,Ac,xd,vo,$o,Fh,Gh,Td,ac,Vh,zy,H1,qh,qe,dt,Si,xo,wt,At,me,st,sc,xi,yn,fe,Ra,j,pe,My,Oc,Hh,Ry,ve,jh,Sd,Kh,Zh,Xh,Yh,Jt,By,Ny,wn,Qh,Jh,em,tm,rm,nm,im,am,sm,om,vr,Py,Dy,Ly,Uy,Wy,Fy,Gy,Vy,qy,Hy,j1,$r,um,No,oc,xr,lm,dm,cm,pm,fm,hm,mm,gm,ym,wm,Tr,jy,Ky,Zy,Xy,Yy,Qy,Jy,ew,tw,rw,zc,kd,nw,iw,uc,K1,bm,To,_m,vm,$m,Ka,xm,aw,Mc,Tm,Sm,km,sw,Z1,Em,Im,ow,X1,Cm,Ge,uw,lw,dw,cw,pw,fw,hw,mw,gw,Am,yw,ww,bw,_w,Ga,vw,zo,$w,xw,Tw,Sw,kw,Ew,Iw,Cw,Aw,Ow,zw,Mw,Rw,Bw,Nw,Pw,Ed,Dw,lc,dc,Lw,Uw,Ww,Om,zm,Fw,Rc,Mm,Rm,Gw,Y1,Bm,Nm,Sr,Vw,qw,Hw,jw,Kw,Zw,Xw,Yw,Qw,Jw,Q1,Pm,Dm,Lm,Um,eb,tb,J1,Jn,ei,ti,Bc,ni,Tt,rb,Nc,nb,e2,qa,Pc,Dc,Wm,Fm,cc,Id,Gm,pc,Vm,Po,Lc,qm,ib,t2,Hm,Cd,Ba,jm,Ad,Km,ab,sb,r2,ob,ub,n2,Zm,So,Xm,ko,fc,Od,Ym,Qm,hc,i2,lb,a2,Jm,eg,tg,zd,db,rg,Md,ng,cb,s2,ig,pb,fb,o2,ag,sg,og,hb,mb,u2,Eo,Na,Rd,ug,lg,dg,cg,Bd,pg,gb,yb,l2,fg,Nd,hg,mg,wb,d2,gg,bb,c2,yg,wg,_b,vb,p2,bg,$b,xb,f2,_g,vg,Tb,Sb,h2,$g,xg,kb,Eb,m2,Tg,Sg,Ib,Cb,g2,Rr,Xr,qn,Hn,kg,Eg,Ig,Cg,Ag,Og,zg,Mg,Ab,Ob,y2,Bt,Rg,zb,Pd,Bg,Va,Mb,Rb,Ng,Pg,Dg,Lg,mc,Bb,Nb,Pb,Ug,Do,Db,Lb,Wg,Fg,Dd,Gg,Ub,w2,Ld,Vg,qg,Wb,b2,Hg,jg,Fb,_2,Kg,Gb,v2,Zg,Xg,Yg,Vb,qb,$2,Qg,Jg,e0,t0,r0,n0,i0,a0,Hb,x2,Pa,Ud,Wd,Fd,Gd,s0,o0,Vd,qd,jb,Kb,Hd,Zb,Xb,jd,Yb,Qb,Jb,e_,T2,u0,l0,t_,r_,S2,d0,c0,n_,k2,p0,f0,i_,a_,E2,h0,m0,g0,Kd,y0,w0,b0,_0,v0,$0,x0,T0,Zd,S0,k0,E0,I0,C0,s_,o_,I2,A0,O0,u_,C2,z0,Da,M0,Xd,R0,B0,l_,d_,A2,N0,P0,c_,p_,O2,Yd,D0,L0,U0,f_,z2,W0,F0,h_,M2,m_,R2,g_,B2,y_,G0,V0,q0,w_,N2,b_,Io,H0,__,P2,j0,Uc,Wc,fn,K0,Qd,Lo,Fc,Gc,Jd,Vc,qc,Hc,$_,hn,sr,$i,La,Ua,Co,ec,Ao,jn,Kn,Z0,x_,T_,S_,k_,E_,I_,C_,A_,tc,X0,O_,D2,z_,gc,yc,M_,L2,U2,W2,B_=Dv(()=>{/*!
 * ONNX Runtime Web v1.24.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */wc=Object.defineProperty,$1=Object.getOwnPropertyDescriptor,x1=Object.getOwnPropertyNames,T1=Object.prototype.hasOwnProperty,S1=(e=>typeof Lt<"u"?Lt:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof Lt<"u"?Lt:t)[r]}):e)(function(e){if(typeof Lt<"u")return Lt.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),ee=(e,t)=>()=>(e&&(t=e(e=0)),t),ki=(e,t)=>{for(var r in t)wc(e,r,{get:t[r],enumerable:!0})},k1=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of x1(t))!T1.call(e,i)&&i!==r&&wc(e,i,{get:()=>t[i],enumerable:!(n=$1(t,i))||n.enumerable});return e},Ha=e=>k1(wc({},"__esModule",{value:!0}),e),Q0=ee(()=>{"use strict";Aa=new Map,pn=[],Qn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=Aa.get(e);if(n===void 0)Aa.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=pn.indexOf(e);i!==-1&&pn.splice(i,1);for(let a=0;a<pn.length;a++)if(Aa.get(pn[a]).priority<=r){pn.splice(a,0,e);return}pn.push(e)}return}throw new TypeError("not a valid backend")},wh=async e=>{let t=Aa.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Y0=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?pn:r,i,a=[],s=new Set;for(let u of n){let c=await wh(u);typeof c=="string"?a.push({name:u,err:c}):(i||(i=c),i===c&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:c}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${c}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,c)=>c==="executionProviders"?o:Reflect.get(u,c)})]}}),E1=ee(()=>{"use strict";Q0()}),I1=ee(()=>{"use strict";J0="1.24.1"}),ey=ee(()=>{"use strict";I1(),sd="warning",xt={wasm:{},webgl:{},webgpu:{},versions:{common:J0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);sd=e}},get logLevel(){return sd}},Object.defineProperty(xt,"logLevel",{enumerable:!0})}),C1=ee(()=>{"use strict";ey(),nt=xt}),A1=ee(()=>{"use strict";ty=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,c;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let f=a*i,m=0,g=f,_=f*2,$=-1;s==="RGBA"?(m=0,g=f,_=f*2,$=f*3):s==="RGB"?(m=0,g=f,_=f*2):s==="RBG"&&(m=0,_=f,g=f*2);for(let S=0;S<a;S++)for(let A=0;A<i;A++){let k=(e.data[m++]-c[0])*u[0],x=(e.data[g++]-c[1])*u[1],R=(e.data[_++]-c[2])*u[2],z=$===-1?255:(e.data[$++]-c[3])*u[3];n.fillStyle="rgba("+k+","+x+","+R+","+z+")",n.fillRect(A,S,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},ry=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,c,f;u===void 0||u.mean===void 0?c=[255,255,255,255]:typeof u.mean=="number"?c=[u.mean,u.mean,u.mean,u.mean]:(c=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(c[3]=u.mean[3])),u===void 0||u.bias===void 0?f=[0,0,0,0]:typeof u.bias=="number"?f=[u.bias,u.bias,u.bias,u.bias]:(f=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(f[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,_=0,$=1,S=2,A=3,k=0,x=m,R=m*2,z=-1;o==="RGBA"?(k=0,x=m,R=m*2,z=m*3):o==="RGB"?(k=0,x=m,R=m*2):o==="RBG"&&(k=0,R=m,x=m*2),n=r.createImageData(i,a);for(let M=0;M<a*i;_+=g,$+=g,S+=g,A+=g,M++)n.data[_]=(e.data[k++]-f[0])*c[0],n.data[$]=(e.data[x++]-f[1])*c[1],n.data[S]=(e.data[R++]-f[2])*c[2],n.data[A]=z===-1?255:(e.data[z++]-f[3])*c[3]}else throw new Error("Can not access image data");return n}}),O1=ee(()=>{"use strict";bc(),wo=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*n,f=u==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,_=1,$=2,S=3,A=0,k=c,x=c*2,R=-1;o==="RGB"&&(m=3,g=0,_=1,$=2,S=-1),u==="RGBA"?R=c*3:u==="RBG"?(A=0,x=c,k=c*2):u==="BGR"&&(x=0,k=c,A=c*2);for(let z=0;z<c;z++,g+=m,$+=m,_+=m,S+=m)f[A++]=(e[g]+s[0])/a[0],f[k++]=(e[_]+s[1])/a[1],f[x++]=(e[$]+s[2])/a[2],R!==-1&&S!==-1&&(f[R++]=(e[S]+s[3])/a[3]);return u==="RGBA"?new Qt("float32",f,[1,4,r,n]):new Qt("float32",f,[1,3,r,n])},ny=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=u();f.width=e.width,f.height=e.height;let m=c(f);if(m!=null){let g=e.height,_=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,_=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=_}else o.tensorFormat="RGBA",o.height=g,o.width=_;m.drawImage(e,0,0),s=m.getImageData(0,0,_,g).data}else throw new Error("Can not access image data")}else if(n){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=m,t!==void 0){let g=u();g.width=m,g.height=f;let _=c(g);if(_!=null)_.putImageData(e,0,0),s=_.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=u();f.width=e.width,f.height=e.height;let m=c(f);if(m!=null){let g=e.height,_=e.width;return m.drawImage(e,0,0,_,g),s=m.getImageData(0,0,_,g).data,o.height=g,o.width=_,wo(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((f,m)=>{let g=u(),_=c(g);if(!e||!_)return m();let $=new Image;$.crossOrigin="Anonymous",$.src=e,$.onload=()=>{g.width=$.width,g.height=$.height,_.drawImage($,0,0,g.width,g.height);let S=_.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,f(wo(S.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return wo(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},iy=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Qt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},ay=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Qt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},sy=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Qt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},oy=(e,t,r)=>new Qt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),z1=ee(()=>{"use strict";Zn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Wa=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),od=!1,uy=()=>{if(!od){od=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(Zn.set("int64",BigInt64Array),Wa.set(BigInt64Array,"int64")),t&&(Zn.set("uint64",BigUint64Array),Wa.set(BigUint64Array,"uint64")),n?(Zn.set("float16",r),Wa.set(r,"float16")):Zn.set("float16",Uint16Array)}}}),M1=ee(()=>{"use strict";bc(),ly=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},dy=(e,t)=>{switch(e.location){case"cpu":return new Qt(e.type,e.data,t);case"cpu-pinned":return new Qt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Qt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Qt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Qt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),bc=ee(()=>{"use strict";A1(),O1(),z1(),M1(),Qt=class{constructor(e,t,r){uy();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=Zn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=Zn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Wa.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=ly(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return ny(e,t)}static fromTexture(e,t){return iy(e,t)}static fromGpuBuffer(e,t){return ay(e,t)}static fromMLTensor(e,t){return sy(e,t)}static fromPinnedBuffer(e,t,r){return oy(e,t,r)}toDataURL(e){return ty(this,e)}toImageData(e){return ry(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return dy(this,e)}}}),cy=ee(()=>{"use strict";bc(),Er=Qt}),py=ee(()=>{"use strict";ey(),ja=(e,t)=>{(typeof xt.trace>"u"?!xt.wasm.trace:!xt.trace)||console.timeStamp(`${e}::ORT::${t}`)},ud=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],n=!1;for(let i=0;i<r.length;i++){if(n&&!r[i].includes("TRACE_FUNC")){let a=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(a+=`::${t}`),ja("CPU",a);return}r[i].includes("TRACE_FUNC")&&(n=!0)}},Ir=e=>{(typeof xt.trace>"u"?!xt.wasm.trace:!xt.trace)||ud("BEGIN",e)},or=e=>{(typeof xt.trace>"u"?!xt.wasm.trace:!xt.trace)||ud("END",e)},mn=e=>{(typeof xt.trace>"u"?!xt.wasm.trace:!xt.trace)||console.time(`ORT::${e}`)},gn=e=>{(typeof xt.trace>"u"?!xt.wasm.trace:!xt.trace)||console.timeEnd(`ORT::${e}`)}}),R1=ee(()=>{"use strict";Q0(),cy(),py(),fy=class hy{constructor(t){this.handler=t}async run(t,r,n){Ir(),mn("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof Er||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Er)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let c of r){if(typeof c!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(c)===-1)throw new RangeError(`'fetches' contains invalid output name: ${c}.`);i[c]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let c=!1,f=Object.getOwnPropertyNames(r);for(let m of this.outputNames)if(f.indexOf(m)!==-1){let g=r[m];(g===null||g instanceof Er)&&(c=!0,s=!1,i[m]=g)}if(c){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let c of this.inputNames)if(typeof t[c]>"u")throw new Error(`input '${c}' is missing in 'feeds'.`);if(s)for(let c of this.outputNames)i[c]=null;let o=await this.handler.run(t,i,a),u={};for(let c in o)if(Object.hasOwnProperty.call(o,c)){let f=o[c];f instanceof Er?u[c]=f:u[c]=new Er(f.type,f.data,f.dims)}return gn("InferenceSession.run"),or(),u}async release(){return this.handler.dispose()}static async create(t,r,n,i){Ir(),mn("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(f,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Y0(s),c=await o.createInferenceSessionHandler(a,u);return gn("InferenceSession.create"),or(),new hy(c)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),B1=ee(()=>{"use strict";R1(),_c=fy}),N1=ee(()=>{"use strict"}),P1=ee(()=>{"use strict"}),D1=ee(()=>{"use strict"}),L1=ee(()=>{"use strict"}),my={};ki(my,{InferenceSession:()=>_c,TRACE:()=>ja,TRACE_EVENT_BEGIN:()=>mn,TRACE_EVENT_END:()=>gn,TRACE_FUNC_BEGIN:()=>Ir,TRACE_FUNC_END:()=>or,Tensor:()=>Er,env:()=>nt,registerBackend:()=>Qn});ur=ee(()=>{"use strict";E1(),C1(),B1(),cy(),N1(),P1(),py(),D1(),L1()}),vc=ee(()=>{"use strict"}),gy={};ki(gy,{default:()=>yy});U1=ee(()=>{"use strict";$_(),ri(),$c(),ld="ort-wasm-proxy-worker",dd=globalThis.self?.name===ld,dd&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":xc(r.wasm).then(()=>{Uc(r).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})})},n=>{postMessage({type:t,err:n})});break;case"init-ep":{let{epName:n,env:i}=r;Wc(i,n).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})});break}case"copy-from":{let{buffer:n}=r,i=Lo(n);postMessage({type:t,out:i});break}case"create":{let{model:n,options:i}=r;Fc(n,i).then(a=>{postMessage({type:t,out:a})},a=>{postMessage({type:t,err:a})});break}case"release":Gc(r),postMessage({type:t});break;case"run":{let{sessionId:n,inputIndices:i,inputs:a,outputIndices:s,options:o}=r;Vc(n,i,a,s,new Array(s.length).fill(null),o).then(u=>{u.some(c=>c[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},Hc([...a,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":qc(r),postMessage({type:t});break;default:}}catch(n){postMessage({type:t,err:n})}}),yy=dd?null:e=>new Worker(e??Yt,{type:"module",name:ld})}),wy={};ki(wy,{default:()=>by});W1=ee(()=>{"use strict";by=bh,_h=globalThis.self?.name?.startsWith("em-pthread"),_h&&bh()}),$c=ee(()=>{"use strict";vc(),cd=typeof location>"u"?void 0:location.origin,rc=import.meta.url>"file:"&&import.meta.url<"file;",vh=()=>{if(rc){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,cd).href}return import.meta.url},Yt=vh(),_y=()=>{if(Yt&&!Yt.startsWith("blob:"))return Yt.substring(0,Yt.lastIndexOf("/")+1)},bo=(e,t)=>{try{let r=t??Yt;return(r?new URL(e,r):new URL(e)).origin===cd}catch{return!1}},$h=(e,t)=>{let r=t??Yt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},xh=(e,t)=>`${t??"./"}${e}`,pd=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Th=async e=>(await import(e)).default,fd=(U1(),Ha(gy)).default,vy=async()=>{if(!Yt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(bo(Yt))return[void 0,fd()];let e=await pd(Yt);return[e,fd(e)]},hd=(W1(),Ha(wy)).default,$y=async(e,t,r,n)=>{let i=hd&&!(e||t);if(i)if(Yt)i=bo(Yt);else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,hd];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??$h(a,t),o=r&&s&&!bo(s,t),u=o?await pd(s):s??xh(a,t);return[o?u:void 0,await Th(u)]}}}),ri=ee(()=>{"use strict";$c(),_o=!1,Oa=!1,gd=!1,Sh=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},kh=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Eh=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},xc=async e=>{if(_o)return Promise.resolve();if(Oa)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(gd)throw new Error("previous call to 'initializeWebAssembly()' failed.");Oa=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Eh())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!kh())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=Sh();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i?.mjs,o=s?.href??s,u=i?.wasm,c=u?.href??u,f=e.wasmBinary,[m,g]=await $y(o,a,r>1,!!f||!!c),_=!1,$=[];if(t>0&&$.push(new Promise(S=>{setTimeout(()=>{_=!0,S()},t)})),$.push(new Promise((S,A)=>{let k={numThreads:r};if(f)k.wasmBinary=f;else if(c||a)k.locateFile=x=>c??a+x;else if(o&&o.indexOf("blob:")!==0)k.locateFile=x=>new URL(x,o).href;else if(m){let x=_y();x&&(k.locateFile=R=>x+R)}g(k).then(x=>{Oa=!1,_o=!0,md=x,S(),m&&URL.revokeObjectURL(m)},x=>{Oa=!1,gd=!0,A(x)})})),await Promise.race($),_)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},rt=()=>{if(_o&&md)return md;throw new Error("WebAssembly is not initialized yet.")}}),Tc=ee(()=>{"use strict";ri(),kr=(e,t)=>{let r=rt(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},Mo=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")Mo(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},je=e=>{let t=rt(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),F1=ee(()=>{"use strict";ri(),Tc(),xy=e=>{let t=rt(),r=0,n=[],i=e||{};try{if(e?.logSeverityLevel===void 0)i.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)i.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(i.terminate=!1);let a=0;return e?.tag!==void 0&&(a=kr(e.tag,n)),r=t._OrtCreateRunOptions(i.logSeverityLevel,i.logVerbosityLevel,!!i.terminate,a),r===0&&je("Can't create run options."),e?.extra!==void 0&&Mo(e.extra,"",new WeakSet,(s,o)=>{let u=kr(s,n),c=kr(o,n);t._OrtAddRunConfigEntry(r,u,c)!==0&&je(`Can't set a run config entry: ${s} - ${o}.`)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseRunOptions(r),n.forEach(s=>t._free(s)),a}}}),G1=ee(()=>{"use strict";ri(),Tc(),Ih=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ch=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Ah=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},za=(e,t,r,n)=>{let i=kr(t,n),a=kr(r,n);rt()._OrtAddSessionConfigEntry(e,i,a)!==0&&je(`Can't set a session config entry: ${t} - ${r}.`)},Oh=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[];switch(a){case"webnn":if(a="WEBNN",typeof i!="string"){let m=i?.deviceType;m&&za(e,"deviceType",m,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let m=i;if(m?.preferredLayout){if(m.preferredLayout!=="NCHW"&&m.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${m.preferredLayout}`);za(e,"preferredLayout",m.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let o=kr(a,r),u=s.length,c=0,f=0;if(u>0){c=rt()._malloc(u*rt().PTR_SIZE),r.push(c),f=rt()._malloc(u*rt().PTR_SIZE),r.push(f);for(let m=0;m<u;m++)rt().setValue(c+m*rt().PTR_SIZE,s[m][0],"*"),rt().setValue(f+m*rt().PTR_SIZE,s[m][1],"*")}await rt()._OrtAppendExecutionProvider(e,o,c,f,u)!==0&&je(`Can't append execution provider: ${a}.`)}},Ty=async e=>{let t=rt(),r=0,n=[],i=e||{};Ah(i);try{let a=Ih(i.graphOptimizationLevel??"all"),s=Ch(i.executionMode??"sequential"),o=typeof i.logId=="string"?kr(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let f=typeof i.optimizedModelFilePath=="string"?kr(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,c,f),r===0&&je("Can't create session options."),i.executionProviders&&await Oh(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);za(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let _=kr(m,n);t._OrtAddFreeDimensionOverride(r,_,g)!==0&&je(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&Mo(i.extra,"",new WeakSet,(m,g)=>{za(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&je("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),ge=ee(()=>{"use strict";Xn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Yr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Yn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Uo=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Ro=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Sc=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",kc=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",nc=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Sy=ee(()=>{"use strict";vc(),Ec=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let c=u.byteLength;new Uint8Array(a,s,c).set(u),s+=c}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Qr=ee(()=>{"use strict";ge(),zh=["V","I","W","E","F"],Mh=(e,t)=>{console.log(`[${zh[e]},${new Date().toISOString()}]${t}`)},Ic=(e,t)=>{Rh=e,Bh=t},Nh=(e,t)=>{let r=Ro(e),n=Ro(Rh);r>=n&&Mh(r,typeof t=="function"?t():t)},Ue=(...e)=>{Bh&&Nh(...e)}}),be=ee(()=>{"use strict";Ph=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Ti=class{static calcShape(e,t,r=!1){let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(n<2||i<2)return;let o=Ph.calcMatMulShape([e[n-2],e[n-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=n-o<0?1:e[n-o],c=i-o<0?1:t[i-o];if(u!==c&&u>1&&c>1)return;let f=Math.max(u,c);if(u&&c)s[a-o]=Math.max(u,c);else{if(f>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,n=t.length;if(r>n)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[n-i])return!1;return!0}},G=class Oo{static size(t){return Oo.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let n=t.length;if(n===0)return[];let i=new Array(n),a=n-1;for(;a>=0;){if(t[a]%r===0){i[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,r/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Oo.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Oo.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,n){let i=1;for(let a=r;a<n;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let n=new Array(r);n[r-1]=1,n[r-2]=t[r-1];for(let i=r-3;i>=0;--i)n[i]=n[i+1]*t[i+1];return n}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(n=>this.normalizeAxis(n,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(n=>t[n]):t.slice().reverse()}static padShape(t,r){let n=t.length;return t.map((i,a)=>i+r[a]+r[a+n])}static areEqual(t,r){return t.length!==r.length?!1:t.every((n,i)=>n===r[i])}},Bo=class Fa{static adjustPoolAttributes(t,r,n,i,a,s){if(!t&&n.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=n.length?n.push(r[o+2]):n[o]=r[o+2];for(let o=0;o<n.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<n.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<n.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<n.length;o++){if(n[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=n[o]||s[o+n.length]>=n[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,n,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Fa.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],n[u],i[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,n,i,a,s,o){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let u=[r[0],r[1]];return Fa.computeShapeHelper(t,r,u,n,i,a,s,o),u}static computeConvOutputShape(t,r,n,i,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Fa.computeShapeHelper(!1,t,u,n,i,a,s,o),u}static computeShapeHelper(t,r,n,i,a,s,o,u){if(t)for(let c=0;c<r.length-2;c++)n.push(1);else for(let c=0;c<r.length-2;c++)n.push(Fa.adjustPadAndReturnShape(r[c+2],i[c],a[c],s[c],o,c,c+r.length-2,u))}static adjustPadAndReturnShape(t,r,n,i,a,s,o,u){let c=n*(i-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,Math.floor((t-c)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(n!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+i-t;return a[s]=Math.floor(u==="SAME_LOWER"?(f+1)/2:f/2),a[o]=f-a[s],Math.floor((t+f-i)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+a[s]+a[o]-c)/r+1)}},ky=class{static getShapeOfGemmResult(e,t,r,n,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(n?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!Ti.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},Ey=-34028234663852886e22,Iy=34028234663852886e22}),Cy=ee(()=>{"use strict";ge(),Cc=(e,t)=>new(Uo(t))(e)}),V1=ee(()=>{"use strict";ge(),Qr(),yd=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ic=(e,t)=>{if(t==="int32")return e;let r=yd.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Uo(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},wd=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Dh=1,bd=()=>Dh++,Lh=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),_d=(e,t)=>{let r=yd.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},vd=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return _d(this.dataType,this.tensorShape)}destroy(){Ue("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=wd(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},$d=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!a?.input.dataTypes.includes(t)){if(s=Lh.get(t),!s||a?.input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);Ue("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==_d(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=ic(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Ue("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?wd(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Uh=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=bd();return this.tensorTrackersById.set(e,new $d(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){Ue("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Ue("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=bd(),s=new vd({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new $d(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[c,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){Ue("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(c,1)[0];return m.sessionId=e,m}Ue("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new vd({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Ay=(...e)=>new Uh(...e)}),q1=ee(()=>{"use strict";ge(),ri(),Cy(),V1(),Qr(),Ma=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Wh=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},Oy=class{constructor(e){this.tensorManager=Ay(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Ic(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Ue("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Ue("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Ue("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>Wh(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Ue("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=Ma.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){Ue("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=Ma.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!rt().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Ue("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Cc(r,t)}}registerMLTensor(e,t,r,n){let i=Ma.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return Ue("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerMLConstant(e,t,r,n,i,a,s=!1){if(!a)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let u=a.get(o);if(!u)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>u.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let c=u.slice(t,t+r).buffer,f;switch(i.dataType){case"float32":f=new Float32Array(c);break;case"float16":f=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(c):new Uint16Array(c);break;case"int32":f=new Int32Array(c);break;case"uint32":f=new Uint32Array(c);break;case"int64":if(s){let m=ic(new Uint8Array(c),"int64");f=new Int32Array(m.buffer),i.dataType="int32"}else f=new BigInt64Array(c);break;case"uint64":f=new BigUint64Array(c);break;case"int8":f=new Int8Array(c);break;case"int4":case"uint4":case"uint8":f=new Uint8Array(c);break;default:throw new Error(`Unsupported data type: ${i.dataType} in creating WebNN Constant from external data.`)}return Ue("verbose",()=>`[WebNN] registerMLConstant {dataType: ${i.dataType}, shape: ${i.shape}}} ${s?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),n.constant(i,f)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=Ma.get(Xn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!i?.input.dataTypes.includes(n):!!i?.output.dataTypes.includes(n)}flush(){}}}),Ac=ee(()=>{"use strict"}),H1=ee(()=>{"use strict";Qr(),Ac(),xd=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),vo=[],$o=e=>Math.ceil(Number(e)/16)*16,Fh=e=>{for(let t=0;t<vo.length;t++){let r=vo[t];if(e<=r)return r}return Math.ceil(e/16)*16},Gh=1,Td=()=>Gh++,ac=async(e,t,r,n)=>{let i=$o(r),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(n){let u=n();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},Vh=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of xd)vo.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,n=t.byteOffset,i=t.byteLength,a=$o(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:a,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),u=o.getMappedRange();new Uint8Array(u).set(new Uint8Array(r,n,i)),o.unmap();let c=this.backend.device.createCommandEncoder();c.copyBufferToBuffer(o,0,s.gpuData.buffer,0,a),this.backend.device.queue.submit([c.finish()]),o.destroy(),Ue("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let n=this.storageCache.get(t);if(!n)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==n.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=$o(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,n.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let n;if(r){if(n=r[0],e===r[1])return Ue("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, buffer is the same, skip.`),n;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else n=Td();return this.storageCache.set(n,{gpuData:{id:n,type:0,buffer:e},originalSize:t}),Ue("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, registered.`),n}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),Ue("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Fh(e),n,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?n=o.pop():n=this.backend.device.createBuffer({size:r,usage:t}):n=this.backend.device.createBuffer({size:r,usage:t})}else n=this.backend.device.createBuffer({size:r,usage:t});let s={id:Td(),type:0,buffer:n};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),Ue("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return Ue("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await ac(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=xd.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(Ue("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},zy=(...e)=>new Vh(...e)}),dt=ee(()=>{"use strict";qh=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},qe=e=>new qh(e)}),ve=ee(()=>{"use strict";ge(),be(),Si=64,xo=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},wt=(e,t=1)=>{let r=xo(e,t);return typeof r=="string"?r:r[0]},At=(e,t=1)=>{let r=xo(e,t);return typeof r=="string"?r:r[1]},me=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:G.computeStrides(r)})}),t},st=e=>e%4===0?4:e%2===0?2:1,sc=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,xi=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,yn=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,fe=(e,t,r,n)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?n==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:n==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Ra=(e,t,r,n,i)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,c=xo(t,i),f=typeof c=="string"?c:c[1],m=typeof c=="string"?c:c[0],g={indices:u,value:f,storage:m,tensor:t},_=q=>typeof q=="string"?q:`${q}u`,$={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},S=a?"uniforms.":"",A=`${S}${e}_shape`,k=`${S}${e}_strides`,x="";for(let q=0;q<s-1;q++)x+=`
    let dim${q} = current / ${fe(k,q,s)};
    let rest${q} = current % ${fe(k,q,s)};
    indices[${q}] = dim${q};
    current = rest${q};
    `;x+=`indices[${s-1}] = current;`;let R=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${x}
    return indices;
  }`,z=q=>($.offsetToIndices=!0,s<2?q:`o2i_${e}(${q})`),M=[];if(s>=2)for(let q=s-1;q>=0;q--)M.push(`${fe(k,q,s)} * (indices[${q}])`);let P=s<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${M.join("+")};
  }`,T=q=>($.indicesToOffset=!0,s<2?q:`i2o_${e}(${q})`),E=(...q)=>s===0?"0u":`${g.indices}(${q.map(_).join(",")})`,V=(q,X)=>s<2?`${q}`:`${fe(q,X,s)}`,Z=(q,X,ne)=>s<2?`${q}=${ne};`:`${fe(q,X,s)}=${ne};`,J={},Q=(q,X)=>{$.broadcastedIndicesToOffset=!0;let ne=`${X.name}broadcastedIndicesTo${e}Offset`;if(ne in J)return`${ne}(${q})`;let le=[];for(let _e=s-1;_e>=0;_e--){let Ve=X.indicesGet("outputIndices",_e+X.rank-s);le.push(`${V(k,_e)} * (${Ve} % ${V(A,_e)})`)}return J[ne]=`fn ${ne}(outputIndices: ${X.type.indices}) -> u32 {
             return ${le.length>0?le.join("+"):"0u"};
           }`,`${ne}(${q})`},te=(q,X)=>(()=>{if(g.storage===g.value)return`${e}[${q}]=${X};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${q}]=vec2<u32>(u32(${X}), select(0u, 0xFFFFFFFFu, ${X} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${q}]=vec2<u32>(u32(${X}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${q}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${X}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),W=q=>(()=>{if(g.storage===g.value)return`${e}[${q}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${q}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${q}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${q}] & 0xFFu), bool(${e}[${q}] & 0xFF00u), bool(${e}[${q}] & 0xFF0000u), bool(${e}[${q}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),O=s<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${f} {
    return ${W(`i2o_${e}(indices)`)};
  }`,K=s<2?"":(()=>{let q=o.map(ne=>`d${ne}: u32`).join(", "),X=o.map(ne=>`d${ne}`).join(", ");return`
  fn get_${e}(${q}) -> ${f} {
    return get_${e}ByIndices(${E(X)});
  }`})(),Y=(...q)=>{if(q.length!==s)throw new Error(`indices length must be ${s}`);let X=q.map(_).join(",");return s===0?W("0u"):s===1?W(X[0]):($.get=!0,$.getByIndices=!0,$.indicesToOffset=!0,`get_${e}(${X})`)},re=q=>s<2?W(q):($.getByIndices=!0,$.indicesToOffset=!0,`get_${e}ByIndices(${q})`),se=s<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${f}) {
    ${te(`i2o_${e}(indices)`,"value")}
  }`,ue=s<2?"":(()=>{let q=o.map(ne=>`d${ne}: u32`).join(", "),X=o.map(ne=>`d${ne}`).join(", ");return`
  fn set_${e}(${q}, value: ${f}) {
    set_${e}ByIndices(${E(X)}, value);
  }`})();return{impl:()=>{let q=[],X=!1;return $.offsetToIndices&&(q.push(R),X=!0),$.indicesToOffset&&(q.push(P),X=!0),$.broadcastedIndicesToOffset&&(Object.values(J).forEach(ne=>q.push(ne)),X=!0),$.set&&(q.push(ue),X=!0),$.setByIndices&&(q.push(se),X=!0),$.get&&(q.push(K),X=!0),$.getByIndices&&(q.push(O),X=!0),!a&&X&&q.unshift(`const ${A} = ${g.indices}(${r.join(",")});`,`const ${k} = ${g.indices}(${G.computeStrides(r).join(",")});`),q.join(`
`)},type:g,offsetToIndices:z,indicesToOffset:T,broadcastedIndicesToOffset:Q,indices:E,indicesGet:V,indicesSet:Z,set:(...q)=>{if(q.length!==s+1)throw new Error(`indices length must be ${s}`);let X=q[s];if(typeof X!="string")throw new Error("value must be string");let ne=q.slice(0,s).map(_).join(",");return s===0?te("0u",X):s===1?te(ne[0],X):($.set=!0,$.setByIndices=!0,$.indicesToOffset=!0,`set_${e}(${ne}, ${X})`)},setByOffset:te,setByIndices:(q,X)=>s<2?te(q,X):($.setByIndices=!0,$.indicesToOffset=!0,`set_${e}ByIndices(${q}, ${X});`),get:Y,getByOffset:W,getByIndices:re,usage:n,name:e,strides:k,shape:A,rank:s}},j=(e,t,r,n=1)=>Ra(e,t,r,"input",n),pe=(e,t,r,n=1)=>Ra(e,t,r,"output",n),My=(e,t,r)=>Ra(e,t,r,"atomicOutput",1),Oc=(e,t,r,n=1)=>Ra(e,t,r,"internal",n),Hh=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Si){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],n=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||n>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*n>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*n}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${n})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",n=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${n}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:n}of this.uniforms)if(n&&n>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(n/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(n/4)}>`);else{let i=n==null||n===1?r:`vec${n}<${r}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Ry=(e,t)=>new Hh(e,t)}),wn=ee(()=>{"use strict";ge(),be(),dt(),ve(),jh=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Sd=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Kh=(e,t)=>G.sortBasedOnPerm(e,Sd(e.length,t)),Zh=(e,t,r,n)=>{let i=`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},Xh=(e,t)=>{let r=[],n=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&n.push(t[i]);return{newShape:r,newPerm:n}},Yh=(e,t)=>{let r=0;for(let n=0;n<e.length;++n)if(t[e[n]]!==1){if(e[n]<r)return!1;r=e[n]}return!0},Jt=(e,t)=>{let r=e.dataType,n=e.dims.length,i=Sd(n,t),a=Kh(e.dims,i),s=e.dims,o=a,u=n<2||Yh(i,e.dims),c;if(u)return c=$=>{let S=j("input",r,s,4),A=pe("output",r,o,4);return`
  ${$.registerUniform("output_size","u32").declareVariables(S,A)}
  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=G.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil($/64/4)},programUniforms:[{type:12,data:Math.ceil($/4)}]}},getShaderSource:c};let{newShape:f,newPerm:m}=Xh(e.dims,i),g=G.areEqual(m,[2,3,1]),_=G.areEqual(m,[3,1,2]);if(f.length===2||g||_){s=g?[f[0],f[1]*f[2]]:_?[f[0]*f[1],f[2]]:f,o=[s[1],s[0]];let $=16;return c=S=>{let A=j("a",r,s.length),k=pe("output",r,o.length);return`
  ${S.registerUniform("output_size","u32").declareVariables(A,k)}
  var<workgroup> tile : array<array<${k.type.value}, ${$+1}>, ${$}>;
  ${S.mainStart([$,$,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${$} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${$}u + local_id.x;
    let input_row = workgroup_id_x * ${$}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${A.getByIndices(`${A.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${$}u + local_id.x;
    let output_row = workgroup_id_y * ${$}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${k.setByIndices(`${k.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let S=G.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/$),y:Math.ceil(o[0]/$)},programUniforms:[{type:12,data:S},...me(s,o)]}},getShaderSource:c}}return c=$=>{let S=j("a",r,s.length),A=pe("output",r,o.length);return`
  ${$.registerUniform("output_size","u32").declareVariables(S,A)}

  ${Zh(i,n,S,A)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${A.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${A.setByOffset("global_idx",S.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let $=G.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...me(s,o)]}},getShaderSource:c}},By=(e,t)=>{jh(e.inputs,t.perm),e.compute(Jt(e.inputs[0],t.perm))},Ny=e=>qe({perm:e.perm})}),j1=ee(()=>{"use strict";ge(),be(),ve(),zc(),wn(),Qh={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Jh={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},em={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},tm={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},rm=(e,t)=>{let r=[];for(let n=t-e;n<t;++n)r.push(n);return r},nm=(e,t)=>{let r=[],n=e.length;for(let a=0;a<n;a++)t.indexOf(a)===-1&&r.push(e[a]);let i=t.map(a=>e[a]);return[r,i]},im=(e,t)=>{let r=e.length+t.length,n=[],i=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?n.push(e[i++]):n.push(1);return n},am=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},sm=(e,t)=>{let r=[];if(!am(e,t)){for(let n=0;n<t;++n)e.indexOf(n)===-1&&r.push(n);e.forEach(n=>r.push(n))}return r},om=(e,t,r,n,i,a,s)=>{let o=r[0].dims,u=G.size(a),c=G.size(s),f=j("_A",r[0].dataType,o),m=pe("output",i,a),g=64;u===1&&(g=256);let _=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,$=S=>`
        ${S.registerUniform("reduceSize","u32").declareVariables(f,m)}
        ${_}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${S.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${em[n]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${Qh[n]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Jh[n]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${n==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${tm[n]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:u},programUniforms:[{type:12,data:c}]})}},vr=(e,t,r,n)=>{let i=e.inputs.length===1?r:oc(e.inputs,r),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((_,$)=>$));let s=G.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],c=sm(o,e.inputs[0].dims.length);c.length>0&&(u=e.compute(Jt(e.inputs[0],c),{inputs:[0],outputs:[-1]})[0],o=rm(o.length,u.dims.length));let[f,m]=nm(u.dims,o),g=f;i.keepDims&&(g=im(f,s)),e.compute(om(t,i.cacheKey,[u],n,e.inputs[0].dataType,g,m),{inputs:[u]})},Py=(e,t)=>{vr(e,"ReduceMeanShared",t,"mean")},Dy=(e,t)=>{vr(e,"ReduceL1Shared",t,"l1")},Ly=(e,t)=>{vr(e,"ReduceL2Shared",t,"l2")},Uy=(e,t)=>{vr(e,"ReduceLogSumExpShared",t,"logSumExp")},Wy=(e,t)=>{vr(e,"ReduceMaxShared",t,"max")},Fy=(e,t)=>{vr(e,"ReduceMinShared",t,"min")},Gy=(e,t)=>{vr(e,"ReduceProdShared",t,"prod")},Vy=(e,t)=>{vr(e,"ReduceSumShared",t,"sum")},qy=(e,t)=>{vr(e,"ReduceSumSquareShared",t,"sumSquare")},Hy=(e,t)=>{vr(e,"ReduceLogSumShared",t,"logSum")}}),zc=ee(()=>{"use strict";ge(),be(),dt(),ve(),j1(),$r=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},um=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],No=(e,t,r,n,i,a,s=!1,o=!1)=>{let u=[],c=r[0].dims,f=c.length,m=G.normalizeAxes(i,f),g=!o&&m.length===0;c.forEach((S,A)=>{g||m.indexOf(A)>=0?s&&u.push(1):u.push(S)});let _=u.length,$=G.size(u);return{name:e,shaderCache:t,getShaderSource:S=>{let A=[],k=j("_A",r[0].dataType,f),x=pe("output",a,_),R=n(k,x,m),z=R[2];for(let M=0,P=0;M<f;M++)g||m.indexOf(M)>=0?(s&&P++,z=`for(var j${M}: u32 = 0; j${M} < ${c[M]}; j${M}++) {
                  ${R[2].includes("last_index")?`let last_index = j${M};`:""}
                  ${k.indicesSet("input_indices",M,`j${M}`)}
                  ${z}
                }`):(A.push(`${k.indicesSet("input_indices",M,x.indicesGet("output_indices",P))};`),P++);return`

        ${S.registerUniform("output_size","u32").declareVariables(k,x)}

        ${S.mainStart()}
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${k.type.indices};
          let output_indices = ${x.offsetToIndices("global_idx")};

          ${A.join(`
`)}
          ${R[0]}       // init ops for reduce max/min
          ${R[1]}
          ${z}
          ${R[3]}
          ${R.length===4?x.setByOffset("global_idx","value"):R.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...me(c,u)]})}},oc=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),qe({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},xr=(e,t,r,n)=>{let i=e.inputs,a=i.length===1?r:oc(i,r);e.compute(No(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?um:n,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},lm=(e,t)=>{$r(e.inputs),xr(e,"ReduceLogSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},dm=(e,t)=>{$r(e.inputs),xr(e,"ReduceL1",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},cm=(e,t)=>{$r(e.inputs),xr(e,"ReduceL2",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},pm=(e,t)=>{$r(e.inputs),xr(e,"ReduceLogSumExp",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},fm=(e,t)=>{$r(e.inputs),xr(e,"ReduceMax",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},hm=(e,t)=>{$r(e.inputs),xr(e,"ReduceMean",t,(r,n,i)=>{let a=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${n.type.value}(sum / ${a});`]})},mm=(e,t)=>{$r(e.inputs),xr(e,"ReduceMin",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},gm=(e,t)=>{$r(e.inputs),xr(e,"ReduceProd",t,(r,n)=>[`var value = ${n.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},ym=(e,t)=>{$r(e.inputs),xr(e,"ReduceSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},wm=(e,t)=>{$r(e.inputs),xr(e,"ReduceSumSquare",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Tr=(e,t,r)=>{if(t.length===0)return r;let n=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?n*=e[a]:i*=e[a];return i<32&&n>1024},jy=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hm(e,t):Py(e,t)},Ky=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dm(e,t):Dy(e,t)},Zy=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cm(e,t):Ly(e,t)},Xy=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?pm(e,t):Uy(e,t)},Yy=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?fm(e,t):Wy(e,t)},Qy=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?mm(e,t):Fy(e,t)},Jy=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?gm(e,t):Gy(e,t)},ew=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ym(e,t):Vy(e,t)},tw=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?wm(e,t):qy(e,t)},rw=(e,t)=>{Tr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lm(e,t):Hy(e,t)}}),K1=ee(()=>{"use strict";ge(),dt(),zc(),kd=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},nw=(e,t)=>{kd(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(No("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},iw=(e,t)=>{kd(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(No("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},uc=e=>qe(e)}),Mc=ee(()=>{"use strict";ge(),be(),Ac(),ve(),bm=(e,t)=>{let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],c=r.dims[1],f=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(n.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(n.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==n.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=i.dims[0]/3,g=m,_=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let R of t.qkvHiddenSizes)if(R%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],_=t.qkvHiddenSizes[2]}let $=c;if(m!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==m+g+_)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let S=0;if(s){if(g!==_)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(S=s.dims[3])}let A=$+S,k=-1,x=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==c||o.dims[3]!==A)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:c,pastSequenceLength:S,kvSequenceLength:$,totalSequenceLength:A,maxSequenceLength:k,inputHiddenSize:f,hiddenSize:m,vHiddenSize:_,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(_/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},To=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,_m=(e,t,r,n,i,a,s,o)=>{let u=st(s?1:a),c=64,f=a/u;f<c&&(c=32);let m=Math.ceil(a/u/c),g=[{type:12,data:t},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:f},{type:12,data:m}],_=wt(e.dataType,u),$=At(1,u),S=["type"];s&&S.push("type"),o&&S.push("type");let A=k=>{let x=pe("x",e.dataType,e.dims,u),R=[x],z=s?j("seq_lens",s.dataType,s.dims):void 0;z&&R.push(z);let M=o?j("total_sequence_length_input",o.dataType,o.dims):void 0;M&&R.push(M);let P=At(e.dataType),T=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${k.registerUniforms(T).declareVariables(...R)}
  ${k.mainStart([c,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${To(z,M,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${c}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${$}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${$}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${c}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${$}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${$}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${c}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${x.type.value}(${P}(1.0) / ${P}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${$}(x[offset + i]);
        x[offset + i] = ${x.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${x.type.value}(${P}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${c};${_};${u}`,inputDependencies:S},getShaderSource:A,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:g})}},vm=(e,t,r,n,i,a,s,o,u)=>{let c=s+a.kvSequenceLength,f=[a.batchSize,a.numHeads,a.sequenceLength,c],m=e>1&&n,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,_=m?[a.batchSize,g,c,a.headSize]:void 0,$=a.nReps?a.nReps:1,S=a.scale===0?1/Math.sqrt(a.headSize):a.scale,A=st(a.headSize),k=a.headSize/A,x=12,R={x:Math.ceil(c/x),y:Math.ceil(a.sequenceLength/x),z:a.batchSize*a.numHeads},z=[{type:12,data:a.sequenceLength},{type:12,data:k},{type:12,data:c},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:S},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:$}],M=m&&n&&G.size(n.dims)>0,P=["type","type"];M&&P.push("type"),i&&P.push("type"),o&&P.push("type"),u&&P.push("type");let T=[{dims:f,dataType:t.dataType,gpuDataType:0}];m&&T.push({dims:_,dataType:t.dataType,gpuDataType:0});let E=V=>{let Z=j("q",t.dataType,t.dims,A),J=j("key",r.dataType,r.dims,A),Q=[Z,J];if(M){let se=j("past_key",n.dataType,n.dims,A);Q.push(se)}i&&Q.push(j("attention_bias",i.dataType,i.dims));let te=o?j("seq_lens",o.dataType,o.dims):void 0;te&&Q.push(te);let W=u?j("total_sequence_length_input",u.dataType,u.dims):void 0;W&&Q.push(W);let O=pe("output",t.dataType,f),K=[O];m&&K.push(pe("present_key",t.dataType,_,A));let Y=At(1,A),re=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${x}u;

  var<workgroup> tileQ: array<${Z.type.storage}, ${x*x}>;
  var<workgroup> tileK: array<${Z.type.storage}, ${x*x}>;
  ${V.registerUniforms(re).declareVariables(...Q,...K)}
  ${V.mainStart([x,x,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${$===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${$===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${To(te,W,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${M&&m?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${m?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${Y}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${M&&m?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${m?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${Y}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(A){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${A}`)}})()};
        output[outputIdx] = ${O.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${A};${i!==void 0};${n!==void 0};${e}`,inputDependencies:P},getRunData:()=>({outputs:T,dispatchGroup:R,programUniforms:z}),getShaderSource:E}},$m=(e,t,r,n,i,a,s=void 0,o=void 0)=>{let u=a+i.kvSequenceLength,c=i.nReps?i.nReps:1,f=i.vHiddenSize*c,m=e>1&&n,g=i.kvNumHeads?i.kvNumHeads:i.numHeads,_=m?[i.batchSize,g,u,i.headSize]:void 0,$=[i.batchSize,i.sequenceLength,f],S=12,A={x:Math.ceil(i.vHeadSize/S),y:Math.ceil(i.sequenceLength/S),z:i.batchSize*i.numHeads},k=[{type:12,data:i.sequenceLength},{type:12,data:u},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:f},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:c}],x=m&&n&&G.size(n.dims)>0,R=["type","type"];x&&R.push("type"),s&&R.push("type"),o&&R.push("type");let z=[{dims:$,dataType:t.dataType,gpuDataType:0}];m&&z.push({dims:_,dataType:t.dataType,gpuDataType:0});let M=P=>{let T=j("probs",t.dataType,t.dims),E=j("v",r.dataType,r.dims),V=[T,E];x&&V.push(j("past_value",n.dataType,n.dims));let Z=s?j("seq_lens",s.dataType,s.dims):void 0;s&&V.push(Z);let J=o?j("total_sequence_length_input",o.dataType,o.dims):void 0;o&&V.push(J);let Q=[pe("output",t.dataType,$)];m&&Q.push(pe("present_value",t.dataType,_));let te=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${S}u;
  var<workgroup> tileQ: array<${T.type.value}, ${S*S}>;
  var<workgroup> tileV: array<${T.type.value}, ${S*S}>;
  ${P.registerUniforms(te).declareVariables(...V,...Q)}
  ${P.mainStart([S,S,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${To(Z,J,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${x&&m?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${m?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${T.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${x&&m?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${m?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${n!==void 0};${e}`,inputDependencies:R},getRunData:()=>({outputs:z,dispatchGroup:A,programUniforms:k}),getShaderSource:M}},Ka=(e,t,r,n,i,a,s,o,u,c,f=void 0,m=void 0)=>{let g=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),_=g>1?c.pastSequenceLength:0,$=_+c.kvSequenceLength,S=u&&G.size(u.dims)>0?u:void 0,A=[t,r];g>1&&s&&G.size(s.dims)>0&&A.push(s),S&&A.push(S),f&&A.push(f),m&&A.push(m);let k=e.compute(vm(g,t,r,s,S,c,_,f,m),{inputs:A,outputs:g>1?[-1,1]:[-1]})[0];e.compute(_m(k,c.batchSize,c.numHeads,_,c.sequenceLength,$,f,m),{inputs:f&&m?[k,f,m]:[k],outputs:[]});let x=[k,n];g>1&&o&&G.size(o.dims)>0&&x.push(o),f&&x.push(f),m&&x.push(m),e.compute($m(g,k,n,o,c,_,f,m),{inputs:x,outputs:g>1?[0,2]:[0]})},xm=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],n=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=m=>{let g=pe("output_q",u[0].dataType,r),_=pe("output_k",u[0].dataType,r),$=pe("output_v",u[0].dataType,r),S=j("input",u[0].dataType,u[0].dims),A=j("weight",u[1].dataType,u[1].dims),k=j("bias",u[2].dataType,u[2].dims),x=S.type.storage,R=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${x}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${x}, ${s*s}>;
  var<workgroup> tileWeightK: array<${x}, ${s*s}>;
  var<workgroup> tileWeightV: array<${x}, ${s*s}>;
  ${m.registerUniforms(R).declareVariables(S,A,k,g,_,$)}
  ${m.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${x}(0);
    var valueK = ${x}(0);
    var valueV = ${x}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:c}),getShaderSource:f},{inputs:u,outputs:[-1,-1,-1]})},aw=(e,t)=>{let r=bm(e.inputs,t),[n,i,a]=xm(e,r);return Ka(e,n,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Z1=ee(()=>{"use strict";ur(),ge(),be(),dt(),ve(),Tm=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(n,i,a)=>{let s=i.length;if(s!==n.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,u)=>{if(o!==n[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let n=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,n,"Invalid input scale"),r(e[2].dims,n,"Invalid input B"),r(e[3].dims,n,"Invalid input mean"),r(e[4].dims,n,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Sm=(e,t)=>{let{epsilon:r,spatial:n,format:i}=t,a=e[0].dims,s=n?st(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,u=G.size(a)/s,c=n,f=c?a.length:a,m=j("x",e[0].dataType,e[0].dims,s),g=j("scale",e[1].dataType,e[1].dims,o),_=j("bias",e[2].dataType,e[2].dims,o),$=j("inputMean",e[3].dataType,e[3].dims,o),S=j("inputVar",e[4].dataType,e[4].dims,o),A=pe("y",e[0].dataType,f,s),k=()=>{let R="";if(n)R=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")R=`
            ${A.indicesSet("outputIndices","0","0")}
            let cOffset = ${A.indicesToOffset("outputIndices")};`;else{R=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let z=1;z<g.rank;z++)R+=`cIndices[${z}] = outputIndices[${z}];`;R+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return R},x=R=>`
  const epsilon = ${r};
  ${R.registerUniform("outputSize","u32").declareVariables(m,g,_,$,S,A)}
  ${R.mainStart()}
  ${R.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${A.offsetToIndices(`global_idx * ${s}`)};
    ${k()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${_.getByOffset("cOffset")};
    let inputMean = ${$.getByOffset("cOffset")};
    let inputVar = ${S.getByOffset("cOffset")};
    let x = ${m.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${A.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${n}_${s}`,inputDependencies:c?["rank","type","type","type","type"]:void 0},getShaderSource:x,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c?[{type:12,data:u},...me(a)]:[{type:12,data:u}]})}},km=e=>qe(e),sw=(e,t)=>{let{inputs:r,outputCount:n}=e,i=km({...t,outputCount:n});if(nt.webgpu.validateInputContent&&Tm(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Sm(r,i))}}),X1=ee(()=>{"use strict";be(),ve(),Em=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Im=e=>{let t=e[0].dims,r=e[0].dims[2],n=G.size(t)/4,i=e[0].dataType,a=j("input",i,t,4),s=j("bias",i,[r],4),o=j("residual",i,t,4),u=pe("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:c=>`
  const channels = ${r}u / 4;
  ${c.declareVariables(a,s,o,u)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},ow=e=>{Em(e.inputs),e.compute(Im(e.inputs))}}),Rc=ee(()=>{"use strict";ge(),be(),dt(),ve(),Cm=(e,t,r,n,i,a,s)=>{let o=Math.ceil(t/4),u="";typeof i=="string"?u=`${i}(a)`:u=i("a");let c=j("inputData",r,[o],4),f=pe("outputData",n,[o],4),m=[{name:"vec_size",type:"u32"}];return s&&m.push(...s),`
      ${e.registerUniforms(m).declareVariables(c,f)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",u)}
  }`},Ge=(e,t,r,n,i,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(G.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:c=>Cm(c,G.size(e.dims),e.dataType,a,r,n,o),getRunData:c=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(G.size(c[0].dims)/64/4)},programUniforms:u})}},uw=e=>{e.compute(Ge(e.inputs[0],"Abs","abs"))},lw=e=>{e.compute(Ge(e.inputs[0],"Acos","acos"))},dw=e=>{e.compute(Ge(e.inputs[0],"Acosh","acosh"))},cw=e=>{e.compute(Ge(e.inputs[0],"Asin","asin"))},pw=e=>{e.compute(Ge(e.inputs[0],"Asinh","asinh"))},fw=e=>{e.compute(Ge(e.inputs[0],"Atan","atan"))},hw=e=>{e.compute(Ge(e.inputs[0],"Atanh","atanh"))},mw=e=>qe(e),gw=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Ge(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Am=e=>{let t,r,n=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=n?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=n?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return qe({min:t,max:r})},yw=(e,t)=>{let r=t||Am(e.inputs),n=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${n}>(uniforms.min), vec4<${n}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:n},{name:"max",type:n}]),{inputs:[0]})},ww=e=>{e.compute(Ge(e.inputs[0],"Ceil","ceil"))},bw=e=>{e.compute(Ge(e.inputs[0],"Cos","cos"))},_w=e=>{e.compute(Ge(e.inputs[0],"Cosh","cosh"))},Ga=e=>qe(e),vw=(e,t)=>{let r=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"Elu",n=>`elu_vf32(${n})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},zo=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,$w=e=>{let t=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,zo(t)))},xw=e=>{e.compute(Ge(e.inputs[0],"Exp","exp"))},Tw=e=>{e.compute(Ge(e.inputs[0],"Floor","floor"))},Sw=e=>{let t=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,zo(t)))},kw=(e,t)=>{let r=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"LeakyRelu",n=>`select(leaky_relu_alpha_ * ${n}, ${n}, ${n} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Ew=e=>{e.compute(Ge(e.inputs[0],"Not",t=>`!${t}`))},Iw=e=>{e.compute(Ge(e.inputs[0],"Neg",t=>`-${t}`))},Cw=e=>{e.compute(Ge(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Aw=e=>{let t=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Ow=e=>{e.compute(Ge(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},zw=e=>qe(e),Mw=(e,t)=>{let r=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"HardSigmoid",n=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${n} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Rw=e=>{e.compute(Ge(e.inputs[0],"Sin","sin"))},Bw=e=>{e.compute(Ge(e.inputs[0],"Sinh","sinh"))},Nw=e=>{e.compute(Ge(e.inputs[0],"Sqrt","sqrt"))},Pw=e=>{e.compute(Ge(e.inputs[0],"Tan","tan"))},Ed=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Dw=e=>{e.compute(Ge(e.inputs[0],"Tanh",Ed))},lc=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Ed("v")};
}
`,dc=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Lw=e=>{let t=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"FastGelu",dc,lc(t),void 0,e.inputs[0].dataType))},Uw=(e,t)=>{let r=At(e.inputs[0].dataType);return e.compute(Ge(e.inputs[0],"ThresholdedRelu",n=>`select(vec4<${r}>(0.0), ${n}, ${n} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Ww=e=>{e.compute(Ge(e.inputs[0],"Log","log"))},Om=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,zm=e=>`quick_gelu_impl(${e})`,Fw=(e,t)=>{let r=At(e.inputs[0].dataType);e.compute(Ge(e.inputs[0],"QuickGelu",zm,Om(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Y1=ee(()=>{"use strict";be(),ve(),Rc(),Mm=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Rm=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=j("input",e[0].dataType,e[0].dims,4),n=j("bias",e[0].dataType,[e[0].dims[2]],4),i=pe("output",e[0].dataType,t,4),a=G.size(t)/4,s=wt(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,n,i)}

  ${zo(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Gw=e=>{Mm(e.inputs),e.compute(Rm(e.inputs))}}),Q1=ee(()=>{"use strict";ge(),be(),ve(),Bm=(e,t,r,n,i,a,s,o,u,c,f,m)=>{let g,_;typeof o=="string"?g=_=(x,R)=>`${o}((${x}),(${R}))`:typeof o=="function"?g=_=o:(g=o.scalar,_=o.vector);let $=pe("outputData",f,n.length,4),S=j("aData",u,t.length,4),A=j("bData",c,r.length,4),k;if(i)if(a){let x=G.size(t)===1,R=G.size(r)===1,z=t.length>0&&t[t.length-1]%4===0,M=r.length>0&&r[r.length-1]%4===0;x||R?k=$.setByOffset("global_idx",_(x?`${S.type.value}(${S.getByOffset("0")}.x)`:S.getByOffset("global_idx"),R?`${A.type.value}(${A.getByOffset("0")}.x)`:A.getByOffset("global_idx"))):k=`
            let outputIndices = ${$.offsetToIndices("global_idx * 4u")};
            let offsetA = ${S.broadcastedIndicesToOffset("outputIndices",$)};
            let offsetB = ${A.broadcastedIndicesToOffset("outputIndices",$)};
            ${$.setByOffset("global_idx",_(s||z?S.getByOffset("offsetA / 4u"):`${S.type.value}(${S.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||M?A.getByOffset("offsetB / 4u"):`${A.type.value}(${A.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else k=$.setByOffset("global_idx",_(S.getByOffset("global_idx"),A.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let x=(R,z,M="")=>{let P=`aData[indexA${z}][componentA${z}]`,T=`bData[indexB${z}][componentB${z}]`;return`
            let outputIndices${z} = ${$.offsetToIndices(`global_idx * 4u + ${z}u`)};
            let offsetA${z} = ${S.broadcastedIndicesToOffset(`outputIndices${z}`,$)};
            let offsetB${z} = ${A.broadcastedIndicesToOffset(`outputIndices${z}`,$)};
            let indexA${z} = offsetA${z} / 4u;
            let indexB${z} = offsetB${z} / 4u;
            let componentA${z} = offsetA${z} % 4u;
            let componentB${z} = offsetB${z} % 4u;
            ${R}[${z}] = ${M}(${g(P,T)});
          `};f===9?k=`
            var data = vec4<u32>(0);
            ${x("data",0,"u32")}
            ${x("data",1,"u32")}
            ${x("data",2,"u32")}
            ${x("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:k=`
            ${x("outputData[global_idx]",0)}
            ${x("outputData[global_idx]",1)}
            ${x("outputData[global_idx]",2)}
            ${x("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(S,A,$)}

        ${m??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${k}
      }`},Nm=(e,t,r,n,i,a,s=r.dataType)=>{let o=r.dims.map(Number),u=n.dims.map(Number),c=!G.areEqual(o,u),f=o,m=G.size(o),g=!1,_=!1,$=[c];if(c){let S=Ti.calcShape(o,u,!1);if(!S)throw new Error("Can't perform binary op on the given tensors");f=S.slice(),m=G.size(f);let A=G.size(o)===1,k=G.size(u)===1,x=o.length>0&&o[o.length-1]%4===0,R=u.length>0&&u[u.length-1]%4===0;$.push(A),$.push(k),$.push(x),$.push(R);let z=1;for(let M=1;M<f.length;M++){let P=o[o.length-M],T=u[u.length-M];if(P===T)z*=P;else break}z%4===0?(_=!0,g=!0):(A||k||x||R)&&(g=!0)}else g=!0;return $.push(g),{name:e,shaderCache:{hint:t+$.map(S=>S.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:S=>Bm(S,o,u,f,g,c,_,i,r.dataType,n.dataType,s,a),getRunData:()=>({outputs:[{dims:f,dataType:s}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(G.size(f)/4)},...me(o,u,f)]})}},Sr=(e,t,r,n,i,a)=>{e.compute(Nm(t,i??"",e.inputs[0],e.inputs[1],r,n,a))},Vw=e=>{Sr(e,"Add",(t,r)=>`${t}+${r}`)},qw=e=>{Sr(e,"Div",(t,r)=>`${t}/${r}`)},Hw=e=>{Sr(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},jw=e=>{Sr(e,"Mul",(t,r)=>`${t}*${r}`)},Kw=e=>{let t=j("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Sr(e,"Pow",{scalar:(r,n)=>`pow_custom(${r},${n})`,vector:(r,n)=>`pow_vector_custom(${r},${n})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Zw=e=>{Sr(e,"Sub",(t,r)=>`${t}-${r}`)},Xw=e=>{Sr(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Yw=e=>{Sr(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Qw=e=>{Sr(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Jw=e=>{Sr(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),J1=ee(()=>{"use strict";ge(),be(),dt(),ve(),Pm=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,n=e[r],i=n.dataType,a=n.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,c)=>{if(c!==t&&u!==n.dims[c])throw new Error("non concat dimensions must match")})}})},Dm=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Lm=(e,t)=>{let r=e.length,n=[];for(let i=0;i<r;++i){let a=t.setByOffset("global_idx",e[i].getByIndices("indices"));r===1?n.push(a):i===0?n.push(`if (inputIndex == ${i}u) { ${a} }`):i===r-1?n.push(`else { ${a} }`):n.push(`else if (inputIndex == ${i}) { ${a} }`)}return n.join(`
`)},Um=(e,t,r,n)=>{let i=G.size(r),a=new Array(e.length),s=new Array(e.length),o=0,u=[],c=[],f=[{type:12,data:i}];for(let S=0;S<e.length;++S)o+=e[S].dims[t],a[S]=o,c.push(e[S].dims.length),s[S]=j(`input${S}`,n,c[S]),u.push("rank"),f.push({type:12,data:a[S]});for(let S=0;S<e.length;++S)f.push(...me(e[S].dims));f.push(...me(r));let m=pe("output",n,r.length),g=m.indicesGet("indices",t),_=Array.from(Array(a.length).keys()).map(S=>`uniforms.sizeInConcatAxis${S}`).join(","),$=S=>`

  ${(()=>{S.registerUniform("outputSize","u32");for(let A=0;A<e.length;A++)S.registerUniform(`sizeInConcatAxis${A}`,"u32");return S.declareVariables(...s,m)})()}

  ${Dm(a.length,_)}

  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${m.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${g});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${a.length}u>(${_});
      ${g} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Lm(s,m)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:n}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}),getShaderSource:$}},eb=(e,t)=>{let r=e.inputs,n=r[0].dims,i=G.normalizeAxis(t.axis,n.length);Pm(r,i);let a=n.slice();a[i]=r.reduce((o,u)=>o+(u.dims.length>i?u.dims[i]:0),0);let s=r.filter(o=>G.size(o.dims)>0);e.compute(Um(s,i,a,r[0].dataType),{inputs:s})},tb=e=>qe({axis:e.axis})}),ni=ee(()=>{"use strict";ge(),be(),Jn=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},ei=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},ti=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Bc=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,n]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:n}}else if(t==="Clip"){let[r,n]=e?.activation_params||[Ey,Iy];return{activation:t,clipMax:n,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Nc=ee(()=>{"use strict";Tt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},rb=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),e2=ee(()=>{"use strict";nb=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Dc=ee(()=>{"use strict";ge(),be(),ve(),ni(),qa=(e,t,r,n,i)=>{let a=n-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${fe(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,fe(i,o+a,n))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Pc=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],c=o[o.length-1],f=s[s.length-1],m=st(c),g=st(f),_=st(u),$=G.size(r)/m/_,S=e.length>2,A=n?n.slice(0,-2):r.slice(0,-2),k=[G.size(A),u,c],x=[{type:12,data:$},{type:12,data:u},{type:12,data:c},{type:12,data:f}];ei(t,x),x.push(...me(A,s,o)),S&&x.push(...me(e[2].dims)),x.push(...me(k));let R=z=>{let M=Oc("batch_dims",e[0].dataType,A.length),P=j("a",e[0].dataType,s.length,g),T=j("b",e[1].dataType,o.length,m),E=pe("output",e[0].dataType,k.length,m),V=wt(E.type.tensor),Z=Jn(t,E.type.value,V),J=[P,T],Q="";if(S){let O=i?m:1;J.push(j("bias",e[2].dataType,e[2].dims.length,O)),Q=`${i?`value += bias[col / ${O}];`:`value += ${E.type.value}(bias[row + i]);`}`}let te=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];ti(t,te);let W=()=>{let O=`var a_data: ${P.type.value};`;for(let K=0;K<g;K++)O+=`
              let b_data${K} = b[(b_offset + (k + ${K}) * uniforms.N + col) / ${m}];`;for(let K=0;K<_;K++){O+=`a_data = a[(a_offset + (row + ${K}) * uniforms.K + k) / ${g}];`;for(let Y=0;Y<g;Y++)O+=`
            values[${K}] = fma(${T.type.value}(a_data${g===1?"":`[${Y}]`}), b_data${Y}, values[${K}]);
`}return O};return`
  ${z.registerUniforms(te).registerInternalVariables(M).declareVariables(...J,E)}
  ${z.mainStart()}
    ${z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${_};
    let row = (index1 % stride1) * ${_};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${M.offsetToIndices("batch")};`}

    var a_indices: ${P.type.indices};
    ${qa("a_indices",P,P.rank-2,M.rank,"batch_indices")}
    ${P.indicesSet("a_indices",P.rank-2,0)}
    ${P.indicesSet("a_indices",P.rank-1,0)}
    let a_offset = ${P.indicesToOffset("a_indices")};

    var b_indices: ${T.type.indices};
    ${qa("b_indices",T,T.rank-2,M.rank,"batch_indices")}
    ${T.indicesSet("b_indices",T.rank-2,0)}
    ${T.indicesSet("b_indices",T.rank-1,0)}
    let b_offset = ${T.indicesToOffset("b_indices")};
    var values: array<${E.type.value}, ${_}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${W()}
    }
    for (var i = 0u; i < ${_}u; i++) {
      var value = values[i];
      ${Q}
      ${Z}
      let cur_indices = ${E.type.indices}(batch, row + i, col);
      let offset = ${E.indicesToOffset("cur_indices")};
      ${E.setByOffset(`offset / ${m}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${g};${_};${i}`,inputDependencies:S?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:x}),getShaderSource:R}}}),Lc=ee(()=>{"use strict";ge(),be(),ve(),ni(),Dc(),Nc(),Wm=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Fm=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,cc=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],c=t[0]*e[0],f=i?u:a,m=i?a:u,g=f/t[0],_=a/t[1];if(!((i&&g===4&&e[1]===4||!i&&(g===3||g===4))&&f%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${f/g}>, ${m}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${c/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${g};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${_};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Wm(i,n)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${n?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${g===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Fm(i,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Id=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Gm=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",pc=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32,u=!1)=>{let c=e[1]*t[1],f=e[0]*t[0],m=i?c:a,g=i?a:c;if(!(g%t[1]===0&&m%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let _=g/t[1],$=m/t[0],S=a/t[1],A=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${Id(i,n)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${n?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${c};

let tileRowA = i32(localId.y) * ${_};
let tileColA = i32(localId.x) * ${$};
let tileRowB = i32(localId.y) * ${S};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${$}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Id(i,n)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${S}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${n?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Gm(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${m}>, ${g}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${A}
  }
`},Vm=(e,t,r,n,i=!1)=>{let[a,s,o,u]=n,c=wt(n[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Tt(e,c)} {
      var value = ${Tt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${qa("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Tt(e,c)} {
      var value = ${Tt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${qa("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Tt(e,c)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${Tt(e,c)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Po=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),c=o.slice(0,-2),f=n?n.slice(0,-2):r.slice(0,-2),m=G.size(f),g=s[s.length-2],_=s[s.length-1],$=o[o.length-1],S=_%4===0&&$%4===0,A=g<=8?[4,1,1]:[4,4,1],k=[8,8,1],x=[Math.ceil($/k[0]/A[0]),Math.ceil(g/k[1]/A[1]),Math.ceil(m/k[2]/A[2])],R=S?4:1,z=[...u,g,_/R],M=z.length,P=[...c,_,$/R],T=P.length,E=[m,g,$/R],V=[{type:6,data:g},{type:6,data:$},{type:6,data:_}];ei(t,V),V.push(...me(f,z,P));let Z=["rank","rank"],J=e.length>2;J&&(V.push(...me(e[2].dims)),Z.push("rank")),V.push(...me(E));let Q=te=>{let W=f.length,O=Oc("batchDims",e[0].dataType,W,1),K=wt(e[0].dataType),Y=j("a",e[0].dataType,M,R),re=j("b",e[1].dataType,T,R),se=pe("result",e[0].dataType,E.length,R),ue=[Y,re];if(J){let _e=i?R:1;ue.push(j("bias",e[2].dataType,e[2].dims.length,_e))}let q=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];ti(t,q);let X=wt(se.type.tensor),ne=Jn(t,se.type.value,X),le=Vm(R,J,ne,[O,Y,re,se],i);return`
  ${te.registerUniforms(q).registerInternalVariables(O).declareVariables(...ue,se)}
  ${le}
  ${S?cc(A,k,K,O):pc(A,k,K,O)}
                   `};return{name:"MatMul",shaderCache:{hint:`${A};${t.activation};${S};${i}`,inputDependencies:Z},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:V}),getShaderSource:Q}}}),t2=ee(()=>{"use strict";ge(),Qr(),ve(),ni(),Nc(),e2(),Lc(),qm=(e,t,r,n,i=!1,a,s=4,o=4,u=4,c="f32")=>{let f=V=>{switch(V){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${V} is not supported.`)}},m=V=>{switch(V){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${V} is not supported.`)}},g=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,_=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,$=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",S=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",A=e?"row":"col",k=e?"col":"row",x=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${A} / outWidth;
    let outCol = ${A} % outWidth;

    let WRow = ${k} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${k} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${k} % inChannels;
    var resData = ${Tt(s,c)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${$} && xCol >= 0 && xCol < ${S}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(s)}
    }
    return resData;`,R=e?t&&n?`
    let col = colIn * ${s};
    ${x}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${x}
    }
    return ${Tt(s,c)}(0.0);`:n&&r?`
    let col = colIn * ${s};
    ${x}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${x}
    }
    return ${Tt(s,c)}(0.0);`,z=e?n&&r?m(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m(o)}
    }
    return ${Tt(o,c)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${m(o)}
    }
    return ${Tt(o,c)}(0.0);`,M=Tt(u,c),P=Tt(e?s:o,c),T=Tt(e?o:s,c),E=Jn(a,M,c);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${P} {
      ${e?R:z}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${T} {
      ${e?z:R}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${M}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${_}
      ${rb(i)}
      ${E}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},ib=(e,t,r,n,i,a,s,o,u)=>{let c=t.format==="NHWC",f=c?e[0].dims[3]:e[0].dims[1],m=r[0],g=c?r[2]:r[3],_=c?r[1]:r[2],$=c?r[3]:r[1],S=c&&(f%4===0||f%3===0)&&$%4===0,A=c?$:g*_,k=c?g*_:$,x=[8,8,1],R=n<=8?[4,1,1]:[4,4,1],z=[Math.ceil(A/x[0]/R[0]),Math.ceil(k/x[1]/R[1]),Math.ceil(m/x[2]/R[2])];Ue("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${z}`);let M=S?c&&f%4!==0?3:4:1,P=x[1]*R[1],T=x[0]*R[0],E=Math.max(x[0]*M,x[1]),V=n%P===0,Z=i%T===0,J=a%E===0,Q=S?[M,4,4]:[1,1,1],te=[{type:6,data:n},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];ei(t,te),te.push(...me(e[0].dims,e[1].dims));let W=["rank","rank"];s&&(te.push(...me(e[2].dims)),W.push("rank")),te.push(...me(r));let O=K=>{let Y=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];ti(t,Y);let re=S?4:1,se=wt(e[0].dataType),ue=`
      fn setOutputAtIndex(flatIndex : i32, value : ${S?`vec4<${se}>`:se}) {
        result[flatIndex] = ${S?`vec4<${se}>`:se}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${S?`vec4<${se}>`:se}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${S?"/ 4":""}, value);
      }`,q=j("x",e[0].dataType,e[0].dims.length,M===3?1:M),X=j("w",e[1].dataType,e[1].dims.length,re),ne=[q,X],le=pe("result",e[0].dataType,r.length,re);if(s){let _e=j("bias",e[2].dataType,e[2].dims.length,re);ne.push(_e),ue+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${S?`vec4<${se}>`:se} {
          return bias[coords.${c?"w":"y"}${S?"/ 4":""}];
        }`}return`
        ${nb("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${K.registerUniforms(Y).declareVariables(...ne,le)}
        ${ue}
        ${qm(c,V,Z,J,s,t,Q[0],Q[1],Q[2],se)}
        ${S?cc(R,x,se,void 0,!c,E):pc(R,x,se,void 0,!c,E,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${M};${S};${V};${Z};${J};${P};${T};${E}`,inputDependencies:W},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:z[0],y:z[1],z:z[2]},programUniforms:te}),getShaderSource:O}}}),r2=ee(()=>{"use strict";ge(),Qr(),be(),ve(),ni(),Nc(),Hm=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Cd=e=>typeof e=="number"?[e,e,e]:e,Ba=(e,t)=>t<=1?e:e+(e-1)*(t-1),jm=(e,t,r,n=1)=>{let i=Ba(t,n);return Math.floor((e[0]*(r-1)-r+i)/2)},Ad=(e,t,r,n,i)=>{i==null&&(i=jm(e,t[0],n[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/n[s]+1));return a},Km=(e,t,r,n,i,a,s,o,u,c)=>{let f,m,g,_;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let $=Ad([t,r,n,1],[o,u,c],1,[i,a,s],e);m=$[0],g=$[1],_=$[2]}else if(Array.isArray(e)){if(!e.every((S,A,k)=>S===k[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let $=Ad([t,r,n,1],[o,u,c],1,[i,a,s],e[0]);m=$[0],g=$[1],_=$[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/i),g=Math.ceil(r/a),_=Math.ceil(n/s);let $=(m-1)*i+o-t,S=(g-1)*a+u-r,A=(_-1)*s+c-n,k=Math.floor($/2),x=$-k,R=Math.floor(S/2),z=S-R,M=Math.floor(A/2),P=A-M;f={top:R,bottom:z,left:M,right:P,front:k,back:x}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:m,outHeight:g,outWidth:_}},ab=(e,t,r,n,i,a=!1,s="channelsLast")=>{let o,u,c,f,m;if(s==="channelsLast")[o,u,c,f,m]=e;else if(s==="channelsFirst")[o,m,u,c,f]=e;else throw new Error(`Unknown dataFormat ${s}`);let[g,,_,$,S]=t,[A,k,x]=Cd(r),[R,z,M]=Cd(n),P=Ba(_,R),T=Ba($,z),E=Ba(S,M),{padInfo:V,outDepth:Z,outHeight:J,outWidth:Q}=Km(i,u,c,f,A,k,x,P,T,E),te=a?g*m:g,W=[0,0,0,0,0];return s==="channelsFirst"?W=[o,te,Z,J,Q]:s==="channelsLast"&&(W=[o,Z,J,Q,te]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:c,inWidth:f,inChannels:m,outDepth:Z,outHeight:J,outWidth:Q,outChannels:te,padInfo:V,strideDepth:A,strideHeight:k,strideWidth:x,filterDepth:_,filterHeight:$,filterWidth:S,effectiveFilterDepth:P,effectiveFilterHeight:T,effectiveFilterWidth:E,dilationDepth:R,dilationHeight:z,dilationWidth:M,inShape:e,outShape:W,filterShape:t}},sb=(e,t,r,n,i,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,c=[64,1,1],f={x:r.map((x,R)=>R)},m=[Math.ceil(Hm(f.x.map(x=>r[x]))/c[0]),1,1];Ue("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${m}`);let g=u?s&&o%4!==0?3:4:1,_=G.size(r),$=[{type:12,data:_},{type:12,data:n},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];ei(t,$),$.push(...me(e[0].dims,e[1].dims));let S=["rank","rank"],A=e.length===3;A&&($.push(...me(e[2].dims)),S.push("rank")),$.push(...me(r));let k=x=>{let R=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:n.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];ti(t,R);let z=u?4:1,M=wt(e[0].dataType),P=j("x",e[0].dataType,e[0].dims.length,g===3?1:g),T=j("W",e[1].dataType,e[1].dims.length,z),E=[P,T],V=pe("result",e[0].dataType,r.length,z),Z="";if(A){let te=j("bias",e[2].dataType,e[2].dims.length,z);E.push(te),Z+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${M}>`:M} {
          return bias[${s?fe("coords",4,5):fe("coords",1,5)}${u?"/ 4":""}];
        }`}let J=Tt(g,M),Q=Jn(t,J,M);return`
            ${Z}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${P.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
          ${x.registerUniforms(R).declareVariables(...E,V)}
          ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${V.offsetToIndices("global_idx")};
              let batch = ${fe("coords",0,P.rank)};
              let d2 = ${s?fe("coords",P.rank-1,P.rank):fe("coords",1,P.rank)};
              let xFRCCorner = vec3<u32>(${s?fe("coords",1,P.rank):fe("coords",2,P.rank)},
              ${s?fe("coords",2,P.rank):fe("coords",3,P.rank)},
              ${s?fe("coords",3,P.rank):fe("coords",4,P.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?fe("uniforms.x_shape",1,P.rank):fe("uniforms.x_shape",2,P.rank)};
              let xShapeZ = ${s?fe("uniforms.x_shape",2,P.rank):fe("uniforms.x_shape",3,P.rank)};
              let xShapeW = ${s?fe("uniforms.x_shape",3,P.rank):fe("uniforms.x_shape",4,P.rank)};
              let xShapeU = ${s?fe("uniforms.x_shape",4,P.rank):fe("uniforms.x_shape",1,P.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${A?"value = value + getBiasByOutputCoords(coords)":""};
              ${Q}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${g};${A}`,inputDependencies:S},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:$}),getShaderSource:k}}}),n2=ee(()=>{"use strict";ge(),be(),ve(),ni(),ob=(e,t,r,n)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",c=u?r[3]:r[1],f=c/t.group,m=u&&f>=4?st(c):1,g=G.size(r)/m,_=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];ei(t,_),_.push(...me(s,[o[0],o[1],o[2],o[3]/m]));let $=i?["rank","rank","rank"]:["rank","rank"];_.push(...me([r[0],r[1],r[2],r[3]/m]));let S=A=>{let k=pe("output",e[0].dataType,r.length,m),x=wt(k.type.tensor),R=Jn(t,k.type.value,x),z=j("x",e[0].dataType,s.length),M=j("w",e[1].dataType,o.length,m),P=[z,M];i&&P.push(j("b",e[2].dataType,e[2].dims,m));let T=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];ti(t,T);let E=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${z.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${M.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${z.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${M.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${A.registerUniforms(T).declareVariables(...P,k)}

  ${A.mainStart()}
    ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${k.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${m} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${k.type.value} = ${k.type.value}(0);
    ${E}
    ${a}
    ${R}
    ${k.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:S}},ub=(e,t,r,n)=>{let i=e.length>2,a=st(r[3]),s=st(r[2]),o=G.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],c=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],f=[r[0],r[1],r[2],r[3]/a],m=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];ei(t,m),m.push(...me(u,c,f));let g=(s-1)*t.strides[1]+c[1],_=$=>{let S=pe("output",e[0].dataType,f.length,a),A=wt(S.type.tensor),k=Jn(t,S.type.value,A),x=j("x",e[0].dataType,u.length,a),R=j("w",e[1].dataType,c.length,a),z=[x,R];i&&z.push(j("b",e[2].dataType,e[2].dims,a));let M=i?"value += b[output_channel];":"",P=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return ti(t,P),`
  ${$.registerUniforms(P).declareVariables(...z,S)}
  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${x.type.value}, ${g}>;
    var values: array<${S.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${c[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${g}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${x.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${x.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${c[1]}; w_width++) {
          let w_val = ${R.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${M}
      ${k}
      ${S.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${g};${c[0]};${c[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:m}),getShaderSource:_}}}),i2=ee(()=>{"use strict";be(),t2(),r2(),Lc(),n2(),ni(),Dc(),wn(),Zm=(e,t,r,n,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,c=t[0],f=t.slice(2).map((g,_)=>g+(g-1)*(r[_]-1)),m=o.map((g,_)=>g+n[_]+n[_+u]).map((g,_)=>Math.floor((g-f[_]+i[_])/i[_]));return m.splice(0,0,s),m.splice(a?3:1,0,c),m},So=[2,3,1,0],Xm=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[1]*t.group;if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},ko=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let n=e.pads.slice();Bo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,n,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:n}),i},fc=e=>{let t=Bc(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,c=e.w_is_const();return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,pads:o,strides:u,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},Od=(e,t,r,n)=>{let i=r.format==="NHWC",a=Zm(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let P=[t[0]];if(i){let T=e.kernelCustomData.wT??e.compute(Jt(t[1],So),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=T),P.push(T)}else P.push(t[1]);t.length===3&&P.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(ub(P,r,a,n),{inputs:P}):e.compute(ob(P,r,a,n),{inputs:P});return}let s=t.length===3,o=t[0].dims[i?1:2],u=t[0].dims[i?2:3],c=t[0].dims[i?3:1],f=t[1].dims[2],m=t[1].dims[3],g=a[i?1:2],_=a[i?2:3],$=a[i?3:1],S=i&&f===o&&m===u&&r.pads[0]===0&&r.pads[1]===0;if(S||f===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let P=a[0],T,E,V,Z=[];if(i){let te=e.kernelCustomData.wT??e.compute(Jt(t[1],So),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=te),S){let W=o*u*c;T=t[0].reshape([1,P,W]),E=te.reshape([1,W,$]),V=[1,P,$]}else T=t[0].reshape([P,o*u,c]),E=te.reshape([1,c,$]),V=[P,g*_,$];Z.push(T),Z.push(E)}else T=t[0].reshape([P,c,o*u]),E=t[1].reshape([1,$,c]),V=[P,$,g*_],Z.push(E),Z.push(T);s&&Z.push(t[2]);let J=V[2],Q=Z[0].dims[Z[0].dims.length-1];J<8&&Q<8?e.compute(Pc(Z,r,a,V,i,n),{inputs:Z}):e.compute(Po(Z,r,a,V,i,n),{inputs:Z});return}let A=!0,k=e.kernelCustomData.wT??e.compute(Jt(t[1],So),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=k);let x=[t[0],k];s&&x.push(t[2]);let R=i?g*_:$,z=i?$:g*_,M=f*m*c;e.compute(ib(x,r,a,R,z,M,s,A,n),{inputs:x})},Ym=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=ko({...t,pads:i,strides:a,dilations:s,kernelShape:o},n);Od(e,n,u,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},Qm=(e,t,r)=>{let n=r.format==="NHWC"?"channelsLast":"channelsFirst",i=ko(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=ab(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,n);e.compute(sb(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],n))},hc=(e,t)=>{if(Xm(e.inputs,t),e.inputs[0].dims.length===3)Ym(e,t);else if(e.inputs[0].dims.length===5)Qm(e,e.inputs,t);else{let r=ko(t,e.inputs);Od(e,e.inputs,r)}}}),a2=ee(()=>{"use strict";ge(),Qr(),be(),ve(),lb=(e,t,r)=>{let n=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,c=o[3],f=a?st(u):1,m=a&&c===1&&u>=4,g=m?Math.floor(u/4)*4:Math.floor(u/f)*f,_=u-g,$=a?st(c):1,S=a?c===1?f:$:1,A=G.size(i)/$,k=[Math.ceil(A/64),1,1];Ue("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${k}`);let x=["rank","rank"],R=[t.strides[0],t.strides[1]],z=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],M=[t.dilations[0],t.dilations[1]],P=[z[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),z[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],T=[P[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),P[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],E=[{type:12,data:A},{type:12,data:R},{type:12,data:z},{type:12,data:M},{type:12,data:P},{type:6,data:T},{type:12,data:g},{type:12,data:u},{type:12,data:c},...me(e[0].dims,e[1].dims)];n&&(E.push(...me(e[2].dims)),x.push("rank")),E.push(...me(i));let V=Z=>{let J=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:R.length},{name:"filter_dims",type:"u32",length:z.length},{name:"dilations",type:"u32",length:z.length},{name:"effective_filter_dims",type:"u32",length:P.length},{name:"pads",type:"i32",length:T.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],Q=wt(e[0].dataType),te=a?1:2,W=a?2:3,O=a?3:1,K=j("W",e[1].dataType,e[1].dims.length,S),Y=j("Dy",e[0].dataType,e[0].dims.length,f),re=[Y,K];n&&re.push(j("bias",e[2].dataType,[i[O]].length,$));let se=pe("result",e[0].dataType,i.length,$),ue=()=>{let ne="";if(m)f===4?ne+=`
        let xValue = ${Y.getByOffset("x_offset")};
        let wValue = ${K.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?ne+=`
          dotProd = dotProd + dot(vec4<${Q}>(${Y.getByOffset("x_offset")}, ${Y.getByOffset("x_offset + 1u")}), vec4<${Q}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(ne+=`
          dotProd = dotProd + dot(vec4<${Q}>(${Y.getByOffset("x_offset")}, ${Y.getByOffset("x_offset + 1u")}, ${Y.getByOffset("x_offset + 2u")}, ${Y.getByOffset("x_offset + 3u")}), vec4<${Q}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}, ${K.getByOffset("w_offset + 2u")}, ${K.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ne+=`
                  let xValue = ${a?Y.getByOffset(`${Y.indicesToOffset(`${Y.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):Y.get("batch","inputChannel","idyR","idyC")};
        `,f===1)ne+=`
          let w_offset = ${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${K.getByOffset(`w_offset / ${S}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let le=0;le<f;le++)ne+=`
            let wValue${le} = ${K.getByOffset(`${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${le}, wOutChannel)`)} / ${S}`)};
            dotProd = dotProd + xValue[${le}] * wValue${le};`;return ne},q=()=>{if(_===0)return"";if(!m)throw new Error(`packInputAs4 ${m} is not true.`);let ne="";if(f===1){ne+="dotProd = dotProd";for(let le=0;le<_;le++)ne+=`
            + ${Y.getByOffset(`x_offset + ${le}`)} * ${K.getByOffset(`w_offset + ${le}`)}`;ne+=";"}else if(f===2){if(_!==2)throw new Error(`Invalid inputChannelsRemainder ${_}.`);ne+=`
          let xValue = ${Y.getByOffset("x_offset")};
          let wValue = ${K.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ne},X=`
            let outputIndices = ${se.offsetToIndices(`global_idx * ${$}`)};
            let batch = ${se.indicesGet("outputIndices",0)};
            let d1 = ${se.indicesGet("outputIndices",O)};
            let r = ${se.indicesGet("outputIndices",te)};
            let c = ${se.indicesGet("outputIndices",W)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${se.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${Q}(dyRCorner) + ${Q}(wR)) / ${Q}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${Q}(uniforms.Dy_shape[${te}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${Q}(dyCCorner) + ${Q}(wC)) / ${Q}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${Q}(uniforms.Dy_shape[${W}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${m?`
                var x_offset = ${Y.indicesToOffset(`${Y.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${K.indicesToOffset(`${K.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${S};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${m?4:f}) {
                  ${ue()}
                  inputChannel = inputChannel + ${m?4:f};
                }
                ${q()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${n?` + bias[d1 / ${$}]`:""};
            ${se.setByOffset("global_idx","value")};
          `;return`
    ${Z.registerUniforms(J).declareVariables(...re,se)}
      ${Z.mainStart()}
      ${Z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${X}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${S}${$}${m}${_}`,inputDependencies:x},getRunData:()=>({dispatchGroup:{x:k[0],y:k[1],z:k[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:E}),getShaderSource:V}}}),s2=ee(()=>{"use strict";a2(),ni(),wn(),Jm=(e,t,r,n,i,a)=>(e-1)*t+r+(n-1)*i+1-a,eg=(e,t,r,n,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[n]=a,r[i]=e-a):t==="SAME_LOWER"&&(r[n]=e-a,r[i]=a)},tg=(e,t,r,n,i,a,s,o,u,c)=>{let f=e.length-2,m=c.length===0;u.length<f&&u.push(...Array(f-u.length).fill(0));let g=e[0],_=t[o?3:1]*i;for(let $=0,S=e.length-f-(o?1:0);$<f;++$,++S){let A=e[S],k=m?A*s[$]:c[$],x=Jm(A,s[$],a[$],t[S],r[$],k);eg(x,n,a,$,$+f),m&&c.push(s[$]*(A-1)+u[$]+(t[S]-1)*r[$]+1-a[$]-a[$+f])}c.splice(0,0,g),c.splice(o?3:1,0,_)},zd=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,g)=>m*g,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let n=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(n?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;u=new Array(m).fill(1)}let c=e.strides.slice();if(c.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;c=new Array(m).fill(1)}tg(o,r,u,e.autoPad,e.group,i,c,n,s,a);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:i,outputPadding:s,outputShape:a,dilations:u,strides:c}),f},db=e=>{let t=Bc(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group,s=e.kernelShape,o=e.pads,u=e.strides,c=e.wIsConst(),f=e.outputPadding,m=e.outputShape;return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,outputPadding:f,outputShape:m,pads:o,strides:u,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},rg=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[0];if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Md=(e,t,r,n)=>{let i=e.kernelCustomData.wT??e.compute(Jt(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(lb(a,r,n),{inputs:a})},ng=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let u=t.outputPadding;u=[0].concat(u);let c=zd({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:u},n);Md(e,n,c,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},cb=(e,t)=>{if(rg(e.inputs,t),e.inputs[0].dims.length===3)ng(e,t);else{let r=zd(t,e.inputs);Md(e,e.inputs,r)}}}),o2=ee(()=>{"use strict";ge(),be(),dt(),ve(),ig=(e,t,r,n)=>{let i=G.size(t),a=t.length,s=j("input",e,a),o=pe("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),c=G.normalizeAxis(u,a),f=m=>{let g=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,_=fe("uniforms.input_shape","uniforms.axis",a),$=n.reverse?g+(n.exclusive?" + 1":""):"0",S=n.reverse?_:g+(n.exclusive?"":" + 1");return`
                ${m.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${m.mainStart()}
                  ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${$};
                  let last : i32 = ${S};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:n.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:c},...me(t,t)]}),getShaderSource:f}},pb=(e,t)=>{let r=e.inputs[0].dims,n=e.inputs[0].dataType,i=e.inputs[1];e.compute(ig(n,r,i,t),{inputs:[0]})},fb=e=>{let t=e.exclusive===1,r=e.reverse===1;return qe({exclusive:t,reverse:r})}}),u2=ee(()=>{"use strict";ge(),be(),dt(),ve(),ag=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},sg=(e,t,r,n)=>{let i=[];i.push(`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)i.push(r.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},og=(e,t)=>{let r,n,i,a,s,o,u=t.format==="NHWC",c=t.blocksize,f=t.mode==="DCR";u?([r,n,i,a]=e.dims,s=f?[r,n,i,c,c,a/c**2]:[r,n,i,a/c**2,c,c],o=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,n,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=f?[r,c,c,a/c**2,n,i]:[r,a/c**2,c,c,n,i],o=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(s),g=m.dims.length,_=e.dataType,$=j("a",_,g),S=pe("output",_,g),A=k=>`
  ${k.registerUniform("output_size","u32").declareVariables($,S)}

  ${sg(o,g,$,S)}

  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${S.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${S.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:k=>{let x=u?[r,n*c,i*c,a/c**2]:[r,a/c**2,n*c,i*c],R=G.size(x),z=m.dims,M=G.sortBasedOnPerm(z,o);return{outputs:[{dims:x,dataType:k[0].dataType}],dispatchGroup:{x:Math.ceil(R/64)},programUniforms:[{type:12,data:R},...me(z,M)]}},getShaderSource:A}},hb=(e,t)=>{ag(e.inputs),e.compute(og(e.inputs[0],t))},mb=e=>qe({blocksize:e.blocksize,mode:e.mode,format:e.format})}),l2=ee(()=>{"use strict";ge(),be(),dt(),ve(),Eo="[a-zA-Z]|\\.\\.\\.",Na="("+Eo+")+",Rd="^"+Na+"$",ug="("+Na+",)*"+Na,lg="^"+ug+"$",dg=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},cg=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,n]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(lg)))throw new Error("Invalid LHS term");if(r.split(",").forEach((i,a)=>{let s=e[a].dims.slice();if(!i.match(RegExp(Rd)))throw new Error("Invalid LHS term");let o=this.processTerm(i,!0,s,a);this.lhs.push(o)}),n==="")n+=[...this.symbolToInfo.entries()].filter(([i,a])=>a.count===1||i==="...").map(([i])=>i).join("");else if(!n.match(RegExp(Na)))throw new Error("Invalid RHS");n.match(RegExp(Eo,"g"))?.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(i);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(n,!1,this.outputDims)}addSymbol(e,t,r){let n=this.symbolToInfo.get(e);if(n!==void 0){if(n.dimValue!==t&&n.count!==1)throw new Error("Dimension mismatch");n.count++,n.inputIndices.push(r)}else n={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,n)}processTerm(e,t,r,n=-1){let i=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(Rd))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(Eo,"g")),c=new dg(n);return u?.forEach((f,m)=>{if(f==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let g=i-u.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+g),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let _=0;_<s.length;_++){let $=String.fromCharCode(48+_);c.addSymbol($,m+_),this.addSymbol($,r[o++],n)}}else c.addSymbol(f,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[o++],n)}),c}},Bd=e=>e+"_max",pg=(e,t,r,n)=>{let i=e.map(c=>c.length).map((c,f)=>j(`input${f}`,t,c)),a=G.size(n),s=pe("output",t,n.length),o=[...r.symbolToInfo.keys()].filter(c=>!r.rhs.symbolToIndices.has(c)),u=c=>{let f=[],m="var prod = 1.0;",g="var sum = 0.0;",_="sum += prod;",$=[],S=[],A=[],k=[],x=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((z,M)=>{if(r.rhs.symbolToIndices.has(M)){let P=r.rhs.symbolToIndices.get(M)?.[0];P!==void 0&&r.lhs.forEach((T,E)=>{if(z.inputIndices.includes(E)){let V=T.symbolToIndices.get(M);if(V===void 0)throw new Error("Invalid symbol error");V.forEach(Z=>{f.push(`${i[E].indicesSet(`input${E}Indices`,Z,s.indicesGet("outputIndices",P))}`)})}})}else r.lhs.forEach((P,T)=>{if(z.inputIndices.includes(T)){let E=P.symbolToIndices.get(M);if(E===void 0)throw new Error("Invalid symbol error");E.forEach(V=>{$.push(`${i[T].indicesSet(`input${T}Indices`,V,`${M}`)}`)}),k.push(`prod *= ${i[T].getByIndices(`input${T}Indices`)};`)}}),S.push(`for(var ${M}: u32 = 0; ${M} < uniforms.${Bd(M)}; ${M}++) {`),A.push("}")});let R=x?[...f,`let sum = ${i.map((z,M)=>z.getByIndices(`input${M}Indices`)).join(" * ")};`]:[...f,g,...S,...$,m,...k,_,...A];return`
            ${c.registerUniforms(o.map(z=>({name:`${Bd(z)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((z,M)=>`var input${M}Indices: ${i[M].type.indices};`).join(`
`)}
            ${R.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let c=o.filter(m=>r.symbolToInfo.has(m)).map(m=>({type:12,data:r.symbolToInfo.get(m)?.dimValue||0}));c.push({type:12,data:a});let f=e.map((m,g)=>[...me(m)]).reduce((m,g)=>m.concat(g),c);return f.push(...me(n)),{outputs:[{dims:n,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:f}},getShaderSource:u}},gb=(e,t)=>{let r=new cg(e.inputs,t.equation),n=r.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(pg(i,e.inputs[0].dataType,r,n))},yb=e=>{let t=e.equation.replace(/\s+/g,"");return qe({equation:t})}}),d2=ee(()=>{"use strict";ge(),be(),ve(),fg=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;n<r.length&&i<t.length;++n,++i)if(r[n]!==t[i]&&r[n]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Nd=(e,t)=>{let r=e.length-t.length,n=[];for(let i=0;i<r;++i)n.push(e[i]);for(let i=0;i<t.length;++i)n.push(t[i]===1?e[i+r]:t[i]);return n},hg=(e,t)=>e.length>t.length?Nd(e,t):Nd(t,e),mg=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=hg(t,r),i=e[0].dataType,a=i===9||G.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||n.length>0&&n[n.length-1]%4===0?4:1,u=Math.ceil(G.size(n)/o),c=m=>{let g=j("input",i,t.length,s),_=pe("output",i,n.length,o),$;if(i===9){let S=(A,k,x="")=>`
          let outputIndices${k} = ${_.offsetToIndices(`outputOffset + ${k}u`)};
          let offset${k} = ${g.broadcastedIndicesToOffset(`outputIndices${k}`,_)};
          let index${k} = offset${k} / 4u;
          let component${k} = offset${k} % 4u;
          ${A}[${k}] = ${x}(${g.getByOffset(`index${k}`)}[component${k}]);
        `;$=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${S("data",0,"u32")}
        ${S("data",1,"u32")}
        ${S("data",2,"u32")}
        ${S("data",3,"u32")}
        ${_.setByOffset("global_idx","data")}
      }`}else $=`
        let outputIndices = ${_.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",_)};
        let data = ${_.type.value}(${g.getByOffset(`inputOffset / ${s}`)});
        ${_.setByOffset("global_idx","data")}
      }`;return`
    ${m.registerUniform("vec_size","u32").declareVariables(g,_)}
    ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${$}`},f=[{type:12,data:u},...me(t,n)];return{name:"Expand",shaderCache:{hint:`${n.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f})}},wb=e=>{fg(e.inputs),e.compute(mg(e.inputs),{inputs:[0]})}}),c2=ee(()=>{"use strict";ge(),be(),ve(),Rc(),gg=e=>{let t=e[0].dataType,r=G.size(e[0].dims),n=G.size(e[1].dims),i=n%4===0,a=s=>{let o=j("x",t,[1],4),u=j("bias",t,[1],4),c=pe("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=_=>`
      let bias${_}_offset: u32 = (global_idx * 4 + ${_}) % uniforms.bias_size;
      let bias${_} = ${u.getByOffset(`bias${_}_offset / 4`)}[bias${_}_offset % 4];`,g=i?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(f).declareVariables(o,u,c)}

    ${lc(At(t))}

    ${s.mainStart(Si)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${c.setByOffset("global_idx",dc("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:n}],dispatchGroup:{x:Math.ceil(r/Si/4)}})}},bb=e=>{e.inputs.length<2||G.size(e.inputs[1].dims)===0?Lw(e):e.compute(gg(e.inputs))}}),p2=ee(()=>{"use strict";ge(),be(),dt(),ve(),yg=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},wg=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=G.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(a,1,...n);let o=r[a],u=e[0].dataType===9?4:1,c=Math.ceil(G.size(s)/u),f=[{type:12,data:c},{type:6,data:o},{type:12,data:a},...me(e[0].dims,e[1].dims,s)],m=g=>{let _=j("data",e[0].dataType,e[0].dims.length,u),$=j("inputIndices",e[1].dataType,e[1].dims.length),S=pe("output",e[0].dataType,s.length,u),A=x=>{let R=n.length,z=`var indicesIndices${x}  = ${$.type.indices}(0);`;for(let M=0;M<R;M++)z+=`${R>1?`indicesIndices${x}[${M}]`:`indicesIndices${x}`} = ${s.length>1?`outputIndices${x}[uniforms.axis + ${M}]`:`outputIndices${x}`};`;z+=`
          var idx${x} = ${$.getByIndices(`indicesIndices${x}`)};
          if (idx${x} < 0) {
            idx${x} = idx${x} + uniforms.axisDimLimit;
          }
          var dataIndices${x} : ${_.type.indices};
        `;for(let M=0,P=0;M<i;M++)M===a?(z+=`${i>1?`dataIndices${x}[${M}]`:`dataIndices${x}`} = u32(idx${x});`,P+=R):(z+=`${i>1?`dataIndices${x}[${M}]`:`dataIndices${x}`} = ${s.length>1?`outputIndices${x}[${P}]`:`outputIndices${x}`};`,P++);return z},k;if(e[0].dataType===9){let x=(R,z,M="")=>`
          let outputIndices${z} = ${S.offsetToIndices(`outputOffset + ${z}u`)};
          ${A(z)};
          let offset${z} = ${_.indicesToOffset(`dataIndices${z}`)};
          let index${z} = offset${z} / 4u;
          let component${z} = offset${z} % 4u;
          ${R}[${z}] = ${M}(${_.getByOffset(`index${z}`)}[component${z}]);
        `;k=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${x("value",0,"u32")}
        ${x("value",1,"u32")}
        ${x("value",2,"u32")}
        ${x("value",3,"u32")}
        ${S.setByOffset("global_idx","value")}
      `}else k=`
      let outputIndices = ${S.offsetToIndices("global_idx")};
      ${A("")};
      let value = ${_.getByIndices("dataIndices")};
      ${S.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(_,$,S)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${k}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:m}},_b=e=>qe({axis:e.axis}),vb=(e,t)=>{let r=e.inputs;yg(r),e.compute(wg(e.inputs,t))}}),f2=ee(()=>{"use strict";ge(),be(),ve(),bg=(e,t,r,n,i,a,s,o,u)=>{let c=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],f=[a];c.push(...me(t.dims,f));let m=g=>{let _=j("indices_data",t.dataType,t.dims.length),$=pe("input_slice_offsets_data",12,1,1),S=[_,$],A=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(A).declareVariables(...S)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},$b=(e,t)=>{let r=e.inputs,n=r[0].dims,i=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=G.sizeToDimension(a,a.length-1),u=G.sizeFromDimension(n,t.batchDims+s),c=G.sizeToDimension(n,t.batchDims),f=G.sizeFromDimension(n,t.batchDims),m=o/c,g=new Array(s),_=u;for(let z=0;z<s;++z)g[s-1-z]=_,_*=n[t.batchDims+s-1-z];let $=bg(e,r[1],g,t.batchDims,n,o,m,f,s),S=t.batchDims+s;if(S>n.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let A=a.slice(0,-1).concat(n.slice(S)),k=G.size(A),x=[{type:12,data:k},{type:12,data:u},...me(r[0].dims,$.dims,A)],R=z=>{let M=j("data",r[0].dataType,r[0].dims.length),P=j("slice_offsets",12,$.dims.length),T=pe("output",r[0].dataType,A.length);return`
          ${z.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(M,P,T)}
            ${z.mainStart()}
            ${z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:A,dataType:i}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:x}),getShaderSource:R},{inputs:[r[0],$]})},xb=e=>({batchDims:e.batch_dims,cacheKey:""})}),h2=ee(()=>{"use strict";ge(),be(),dt(),ve(),_g=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=G.normalizeAxis(t.quantizeAxis,e[0].dims.length),n=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,u)=>u===r?Math.ceil(o/n)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},vg=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=G.normalizeAxis(t.gatherAxis,i),s=G.normalizeAxis(t.quantizeAxis,i),o=r.slice(0);o.splice(a,1,...n);let u=G.size(o),c=e[2].dataType,f=e[0].dataType===22,m=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...me(...e.map((_,$)=>_.dims),o)],g=_=>{let $=j("data",e[0].dataType,e[0].dims.length),S=j("inputIndices",e[1].dataType,e[1].dims.length),A=j("scales",e[2].dataType,e[2].dims.length),k=e.length>3?j("zeroPoint",e[3].dataType,e[3].dims.length):void 0,x=pe("output",c,o.length),R=[$,S,A];k&&R.push(k);let z=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${_.registerUniforms(z).declareVariables(...R,x)}
        ${_.mainStart()}
        let output_indices = ${x.offsetToIndices("global_idx")};
        var indices_indices = ${S.type.indices}(0);
        ${n.length>1?`
          for (var i: u32 = 0; i < ${n.length}; i++) {
            let index = ${x.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${S.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${x.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${$.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${x.indicesGet("output_indices","i")};
          ${$.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${S.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[a]};
        }
        ${$.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${x.indicesGet("output_indices",`i + ${n.length} - 1`)};
          ${$.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${$.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${$.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${A.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${A.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${A.getByIndices("scale_indices")};
        ${k?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${k.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${k.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${At(c)}(quantized_data - zero_point) * scale;
        ${x.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((_,$)=>$!==1).map(_=>_.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(_,$)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:c}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:g}},Tb=(e,t)=>{let r=e.inputs;_g(r,t),e.compute(vg(e.inputs,t))},Sb=e=>qe({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),m2=ee(()=>{"use strict";ge(),be(),dt(),ve(),$g=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},xg=(e,t)=>{let r=e[0].dims,n=e[0].dataType,i=r.length,a=e[1].dims,s=e[1].dataType,o=G.normalizeAxis(t.axis,i),u=r[o],c=a.slice(0),f=G.size(c),m=j("input",n,i),g=j("indicesInput",s,a.length),_=pe("output",n,c.length),$=[{type:12,data:f},{type:6,data:u},{type:12,data:o}];return $.push(...me(r,a,c)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:$}),getShaderSource:S=>`
      ${S.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,g,_)}
      ${S.mainStart()}
      ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${_.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${m.type.indices}(outputIndices);
      ${m.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${m.getByIndices("inputIndices")};

      ${_.setByOffset("global_idx","value")};
  }`}},kb=e=>qe({axis:e.axis}),Eb=(e,t)=>{let r=e.inputs;$g(r),e.compute(xg(e.inputs,t))}}),g2=ee(()=>{"use strict";ge(),be(),ve(),Tg=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Sg=(e,t)=>{let r=e[0].dims.slice(),n=e[1].dims.slice(),[i,a,s]=ky.getShapeOfGemmResult(r,t.transA,n,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,c=Math.ceil(a/u),f=Math.ceil(i/u),m=!0,g=G.size(o),_=[{type:12,data:m?c:g},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],$=["type","type"];e.length===3&&(_.push(...me(e[2].dims)),$.push("rank")),_.push(...me(o));let S=k=>{let x="";t.transA&&t.transB?x="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?x="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?x="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(x="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let R=t.alpha===1?"":"value *= uniforms.alpha;",z=j("a",e[0].dataType,e[0].dims),M=j("b",e[1].dataType,e[1].dims),P=z.type.value,T=null,E=[z,M];e.length===3&&(T=j("c",e[2].dataType,e[2].dims.length),E.push(T));let V=pe("output",e[0].dataType,o.length);E.push(V);let Z=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${k.registerUniforms(Z).declareVariables(...E)}

  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${P}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${x}
    }

    ${R}
    ${T!=null?`let cOffset = ${T.broadcastedIndicesToOffset("vec2(m, n)",V)}; value += ${P}(uniforms.beta) * ${T.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},A=k=>{let x=j("a",e[0].dataType,e[0].dims),R=j("b",e[1].dataType,e[1].dims),z=null,M=[x,R];e.length===3&&(z=j("c",e[2].dataType,e[2].dims.length),M.push(z));let P=pe("output",e[0].dataType,o.length);M.push(P);let T=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],E="",V="";t.transA&&t.transB?(V=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${R.type.value}(0);
      }
      `,E="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(V=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${R.type.value}(0);
      }
      `,E="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(V=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${R.type.value}(0);
      }
      `,E="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(V=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${R.type.value}(0);
      }
      `,E="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let Z=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${k.registerUniforms(T).declareVariables(...M)}
  var<workgroup> tile_a: array<array<${x.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${R.type.storage}, ${u}>, ${u}>;
  ${k.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${P.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${V}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${E}
      }
      workgroupBarrier();
    }

    ${Z}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",P)}; value += ${P.type.value}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:c*f},programUniforms:_}),getShaderSource:A}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:S}},Ib=e=>{let t=e.transA,r=e.transB,n=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:n,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Cb=(e,t)=>{Tg(e.inputs),e.compute(Sg(e.inputs,t))}}),y2=ee(()=>{"use strict";ge(),be(),dt(),ve(),[Rr,Xr,qn,Hn]=[0,1,2,3],kg=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Eg=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Ig=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Cg=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Ag=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Og=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Rr}] = batch;
     indices[${Xr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${qn}] = u32(r);
            indices[${Hn}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${qn}] = u32(clamp(r, 0, H - 1));
          indices[${Hn}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${qn}] = gs_reflect(r, border[1], border[3]);
          indices[${Hn}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,zg=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Rr}], indices[${Xr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Rr}], indices[${Xr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Rr}], indices[${Xr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Rr}], indices[${Xr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Rr}], indices[${Xr}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Rr}], indices[${Xr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Mg=(e,t)=>{let r=j("x",e[0].dataType,e[0].dims.length),n=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=j("grid",e[1].dataType,n.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Rr,Xr,qn,Hn]=[0,3,1,2]);let s=pe("output",e[0].dataType,a.length),o=r.type.value,u=G.size(a),c=[{type:12,data:u},...me(e[0].dims,n,a)],f=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${Eg}
  ${Ig(o)}
  ${Cg(t)}
  ${Ag(t)}
  ${Og(r,o,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${qn}]);
      let W_in = i32(uniforms.x_shape[${Hn}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Rr}], indices[${qn}], indices[${Hn}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${zg(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let g=G.size(a);return{outputs:[{dims:a,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:c}},getShaderSource:f}},Ab=(e,t)=>{kg(e.inputs),e.compute(Mg(e.inputs,t))},Ob=e=>qe({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Rb=ee(()=>{"use strict";ge(),be(),dt(),Ac(),Mc(),ve(),wn(),Bt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Rg=(e,t)=>{let r=e[0],n=Bt(e,1),i=Bt(e,2),a=Bt(e,3),s=Bt(e,4),o=Bt(e,5),u=Bt(e,6),c=Bt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],m=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],_=m,$=0,S=0,A=Math.floor(g/t.numHeads);if(u&&c&&G.size(u.dims)&&G.size(c.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[3]!==A)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(c.dims[0]!==f||c.dims[1]!==t.numHeads||c.dims[3]!==A)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==c.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(c.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');$=u.dims[2],S=u.dims[2]}else if(u&&G.size(u.dims)||c&&G.size(c.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let k;if(n&&G.size(n.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(n.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');k=2,_=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==A)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');k=5,_=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==A)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');k=0,_=n.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');k=3}if(a&&G.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(n&&n.dims.length===5&&n.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let x=$+_,R=0;if(s&&G.size(s.dims)>0){R=8;let T=s.dims;throw T.length===1?T[0]===f?R=1:T[0]===3*f+2&&(R=3):T.length===2&&T[0]===f&&T[1]===x&&(R=5),R===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let z=!1,M=g;if(i&&G.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(_!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');M=i.dims[2]}else{if(_!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');M=i.dims[1]*i.dims[3],z=!0}}let P=!1;if(s&&G.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&G.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==f||o.dims[1]!==t.numHeads||o.dims[2]!==m||o.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:m,pastSequenceLength:$,kvSequenceLength:_,totalSequenceLength:x,maxSequenceLength:S,inputHiddenSize:0,hiddenSize:g,vHiddenSize:M,headSize:A,vHeadSize:Math.floor(M/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:R,scale:t.scale,broadcastResPosBias:P,passPastInKv:z,qkvFormat:k}},zb=e=>qe({...e}),Pd=qe({perm:[0,2,1,3]}),Bg=(e,t,r,n,i,a,s)=>{let o=[n,i,a],u=G.size(o),c=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],f=m=>{let g=pe("qkv_with_bias",t.dataType,o),_=j("qkv",t.dataType,o),$=j("bias",r.dataType,o),S=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(S).declareVariables(_,$,g)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},Va=(e,t,r,n,i,a,s,o)=>{let u=a;if(s&&G.size(s.dims)>0){if(n===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Bg(e,a,s,t,n,r*i,o),u=u.reshape([t,n,r,i]),r===1||n===1?u:e.compute(Jt(u,Pd.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,n,r,i])),r===1||n===1?u:e.compute(Jt(u,Pd.perm),{inputs:[u],outputs:[-1]})[0]},Mb=(e,t)=>{let r=Rg(e.inputs,t),n=e.inputs[0],i=Bt(e.inputs,1),a=Bt(e.inputs,2),s=Bt(e.inputs,3),o=Bt(e.inputs,4),u=Bt(e.inputs,5),c=Bt(e.inputs,6),f=Bt(e.inputs,7);if(n.dims.length===5)throw new Error("Packed QKV is not implemented");if(i?.dims.length===5)throw new Error("Packed KV is not implemented");let m=i&&a&&i.dims.length===4&&a.dims.length===4,g=Va(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,n,s,0);if(m)return Ka(e,g,i,a,o,void 0,c,f,u,r);if(!i||!a)throw new Error("key and value must be provided");let _=Va(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),$=Va(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);Ka(e,g,_,$,o,void 0,c,f,u,r)}}),Pb=ee(()=>{"use strict";ge(),be(),dt(),ve(),Ng=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Pg=(e,t)=>{let r=[],n=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),n=r.length),qe({numOutputs:n,axis:t.axis,splitSizes:r})},Dg=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${fe("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Lg=e=>{let t=e.length,r=[];for(let n=0;n<t;++n){let i=e[n].setByIndices("indices","input[global_idx]");t===1?r.push(i):n===0?r.push(`if (output_number == ${n}u) { ${i} }`):n===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${n}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},mc=(e,t)=>{let r=e[0].dims,n=G.size(r),i=e[0].dataType,a=G.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=j("input",i,r.length),u=new Array(t.numOutputs),c=[],f=[],m=0,g=[{type:12,data:n}];for(let $=0;$<t.numOutputs;$++){m+=t.splitSizes[$],u[$]=m;let S=r.slice();S[a]=t.splitSizes[$],f.push(S),s[$]=pe(`output${$}`,i,S.length),c.push({dims:f[$],dataType:e[0].dataType})}g.push({type:12,data:u},...me(r,...f));let _=$=>`
  ${$.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${Dg(u.length)}
  ${Lg(s)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${fe("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:c,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:g})}},Bb=(e,t)=>{Ng(e.inputs);let r=e.inputs.length===1?t:Pg(e.inputs,t);e.compute(mc(e.inputs,r),{inputs:[0]})},Nb=e=>{let t=e.axis,r=e.splitSizes,n=e.numOutputs<0?r.length:e.numOutputs;if(n!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return qe({axis:t,numOutputs:n,splitSizes:r})}}),Lb=ee(()=>{"use strict";ge(),be(),dt(),ve(),Ug=(e,t)=>{let[r,n,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!G.areEqual(n.dims,[])&&!G.areEqual(n.dims,[1])&&n.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!G.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],c=r.dims[r.dims.length-2],f=i.dims[0],m=G.sizeFromDimension(r.dims,1)/c,g=o===0?i.dims[1]*2:m/s;if(o>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(n.dims.length===2){if(u!==n.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${n.dims[0]}`);if(c!==n.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${n.dims[1]}`)}if(g/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`);if(c>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},Do=(e,t)=>{let{interleaved:r,numHeads:n,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=G.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],c=o/u,f=e[2].dims[1],m=i===0?f*2:c/n,g=new Array(s,u,c/m,m-f),_=G.computeStrides(g),$=[{type:1,data:a},{type:12,data:g},{type:12,data:_},...e[0].dims.length===3?new Array({type:12,data:[o,c,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,m,u*m,1]}):[],...me(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],S=A=>{let k=j("input",e[0].dataType,e[0].dims.length),x=j("position_ids",e[1].dataType,e[1].dims.length),R=j("cos_cache",e[2].dataType,e[2].dims.length),z=j("sin_cache",e[3].dataType,e[3].dims.length),M=pe("output",e[0].dataType,e[0].dims.length);return A.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:_.length},{name:"input_output_strides",type:"u32",length:_.length}]),`
        ${A.declareVariables(k,x,R,z,M)}

        ${A.mainStart(Si)}
          let half_rotary_emb_dim = uniforms.${R.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${A.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${x.broadcastedIndicesToOffset("bsnh.xy",pe("",x.type.tensor,2))};
            let position_id =
                u32(${x.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${k.getByOffset("i")} * ${R.get("position_id","bsnh[3]")} -
                ${k.getByOffset("j")} * ${z.get("position_id","bsnh[3]")};
            ${M.setByOffset("i","re")}
            let im = ${k.getByOffset("i")} * ${z.get("position_id","bsnh[3]")} +
                ${k.getByOffset("j")} * ${R.get("position_id","bsnh[3]")};
            ${M.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${M.setByOffset("k",k.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:qe({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:S,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(G.size(g)/Si)},programUniforms:$})}},Db=(e,t)=>{Ug(e.inputs,t),e.compute(Do(e.inputs,t))}}),w2=ee(()=>{"use strict";dt(),ge(),Mc(),Rb(),Pb(),wn(),Lb(),ve(),Wg=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],c=r.dims[1],f=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=c,g=0,_=!n||n.dims.length===0,$=Math.floor(_?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);_&&(f=$*t.numHeads);let S=a&&a.dims.length!==0,A=s&&s.dims.length!==0;if(S&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===$)throw new Error("BSNH pastKey/pastValue is not supported");if(S&&A){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=a.dims[2]}else if(S||A)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let k=1;if(n&&n.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(r.dims[2]%n.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==$)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');m=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==$)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=n.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');k=3}let x=0,R=!1,z=t.kvNumHeads?$*t.kvNumHeads:f;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(m!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');z=i.dims[2]}else{if(m!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');z=i.dims[1]*i.dims[3],R=!0}}let M=e.length>4?e[5]:void 0;if(M&&M.dims.length!==1&&M.dims[0]!==u)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:u,sequenceLength:c,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:z,headSize:$,vHeadSize:Math.floor(z/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:R,qkvFormat:k}},Fg=qe({perm:[0,2,1,3]}),Dd=(e,t,r)=>{let n=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(n=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),n=e.compute(Jt(n,Fg.perm),{inputs:[n],outputs:[-1]})[0]),n},Gg=(e,t,r,n)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],c=f=>{let m=j("seq_lens",r.dataType,r.dims),g=j("total_seq_lens",n.dataType,n.dims),_=pe("pos_ids",i,s),$=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${f.registerUniforms($).declareVariables(m,g,_)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${g.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${m.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${_.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${_.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${_.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:c}},Ub=(e,t)=>{let r=Wg(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let n=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,c=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=qe({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[g,_,$]=!i&&!a?e.compute(mc([n],m),{inputs:[n],outputs:[-1,-1,-1]}):[n,i,a],S,A;if(t.doRotary){let z=e.compute(Gg(r.batchSize,r.sequenceLength,u,c),{inputs:[u,c],outputs:[-1]})[0],M=e.inputs[7],P=e.inputs[8],T=qe({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),E=[g,z,M,P],V=[-1];S=e.compute(Do(E,T),{inputs:E,outputs:V})[0],E.splice(0,1,_);let Z=qe({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});A=e.compute(Do(E,Z),{inputs:E,outputs:V})[0]}let k=Va(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?S:g,void 0,0),x=Dd(e,t.doRotary?A:_,r),R=Dd(e,$,r);Ka(e,k,x,R,void 0,void 0,s,o,void 0,r,u,c)}}),b2=ee(()=>{"use strict";ge(),be(),wn(),ve(),Ld=(e,t,r,n,i,a,s,o)=>{let u=st(a),c=u===1?"f32":`vec${u}f`,f=u===1?"vec2f":`mat2x${u}f`,m=i*s,g=64;m===1&&(g=256);let _=[i,s,a/u],$=[i,s,2],S=["rank","type","type"],A=[];A.push(...me(_,$));let k=x=>{let R=j("x",t.dataType,3,u),z=j("scale",r.dataType,r.dims),M=j("bias",n.dataType,n.dims),P=pe("output",1,3,2),T=[R,z,M,P];return`
  var<workgroup> workgroup_shared : array<${f}, ${g}>;
  const workgroup_size = ${g}u;
  ${x.declareVariables(...T)}
  ${x.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${c}(0);
    var squared_sum = ${c}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${c}(${R.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${yn("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${yn("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${g}`,inputDependencies:S},getRunData:()=>({outputs:[{dims:$,dataType:1}],dispatchGroup:{x:m},programUniforms:A}),getShaderSource:k},{inputs:[t,r,n],outputs:[-1]})[0]},Vg=(e,t,r)=>{let n=t[0].dims,i=n,a=2,s=n[0],o=n[1],u=G.sizeFromDimension(n,a),c=st(u),f=G.size(i)/c,m=Ld(e,t[0],t[1],t[2],s,u,o,r.epsilon),g=[s,o,u/c],_=[s,o],$=["type","none"],S=A=>{let k=j("x",t[0].dataType,g.length,c),x=j("scale_shift",1,_.length,2),R=pe("output",t[0].dataType,g.length,c),z=[k,x,R];return`
  ${A.registerUniform("output_size","u32").declareVariables(...z)}
  ${A.mainStart()}
  ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${R.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${x.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${k.getByOffset("global_idx")} * ${R.type.value}(scale_shift.x) + ${R.type.value}(scale_shift.y);
      ${R.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${c}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...me(g,_,g)]}),getShaderSource:S},{inputs:[t[0],m]})},qg=(e,t,r)=>{let n=t[0].dims,i=n,a=n[0],s=n[n.length-1],o=G.sizeFromDimension(n,1)/s,u=st(s),c=G.size(i)/u,f=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],m=["type","type"],g=!1,_=[0,n.length-1];for(let k=0;k<n.length-2;k++)g=g||n[k+1]!==1,_.push(k+1);g=g&&n[n.length-1]!==1;let $=g?e.compute(Jt(e.inputs[0],_),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:n.length},(k,x)=>n[_[x]])),S=Ld(e,$,t[1],t[2],a,o,s,r.epsilon),A=k=>{let x=wt(t[0].dataType),R=u===1?"vec2f":`mat${u}x2f`,z=T=>{let E=T===0?"x":"y",V=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${x}(${V}(scale.${E}))`;case 2:return`vec2<${x}>(${V}(scale[0].${E}, scale[1].${E}))`;case 4:return`vec4<${x}>(${V}(scale[0].${E}, scale[1].${E}, scale[2].${E}, scale[3].${E}))`;default:throw new Error(`Not supported compoents ${u}`)}},M=j("input",t[0].dataType,t[0].dims,u),P=pe("output",t[0].dataType,i,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${M.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${R}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${P.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${k.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${z(0)}, ${z(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:A},{inputs:[t[0],S]})},Wb=(e,t)=>{t.format==="NHWC"?qg(e,e.inputs,t):Vg(e,e.inputs,t)}}),_2=ee(()=>{"use strict";ge(),be(),ve(),Hg=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},jg=(e,t,r)=>{let n=t.simplified,i=e[0].dims,a=e[1],s=!n&&e[2],o=i,u=G.normalizeAxis(t.axis,i.length),c=G.sizeToDimension(i,u),f=G.sizeFromDimension(i,u),m=G.size(a.dims),g=s?G.size(s.dims):0;if(m!==f||s&&g!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${g}`);let _=[];for(let M=0;M<i.length;++M)M<u?_.push(i[M]):_.push(1);let $=st(f),S=["type","type"],A=[{type:12,data:c},{type:1,data:f},{type:12,data:Math.floor(f/$)},{type:1,data:t.epsilon}];s&&S.push("type");let k=r>1,x=r>2,R=M=>{let P=wt(e[0].dataType),T=[j("x",e[0].dataType,e[0].dims,$),j("scale",a.dataType,a.dims,$)];s&&T.push(j("bias",s.dataType,s.dims,$)),T.push(pe("output",e[0].dataType,o,$)),k&&T.push(pe("mean_data_output",1,_)),x&&T.push(pe("inv_std_output",1,_));let E=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${M.registerUniforms(E).declareVariables(...T)}
  ${M.mainStart()}
    ${M.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${sc("f32",$)};
    var mean_square_vector = ${sc("f32",$)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${xi(P,$,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${yn("mean_vector",$)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${yn("mean_square_vector",$)} / uniforms.norm_size ${n?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${xi(P,$,"x[j + offset]")};
      let f32scale = ${xi(P,$,"scale[j]")};
      output[j + offset] = ${T[0].type.value}((f32input ${n?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${xi(P,$,"bias[j]")}`:""}
      );
    }

    ${k?"mean_data_output[global_idx] = mean":""};
    ${x?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},z=[{dims:o,dataType:e[0].dataType}];return k&&z.push({dims:_,dataType:1}),x&&z.push({dims:_,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${$};${r};${n}`,inputDependencies:S},getRunData:()=>({outputs:z,dispatchGroup:{x:Math.ceil(c/64)},programUniforms:A}),getShaderSource:R}},Fb=(e,t)=>{Hg(e.inputs),e.compute(jg(e.inputs,t,e.outputCount))}}),v2=ee(()=>{"use strict";be(),Dc(),Lc(),Kg=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Gb=e=>{Kg(e.inputs);let t=Ti.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],n=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&n<8)e.compute(Pc(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=G.size(e.inputs[0].dims.slice(0,-2)),s=G.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,n]),u=e.inputs[1].reshape([1,n,r]),c=[1,a,r],f=[o,u];e.compute(Po(f,{activation:""},t,c),{inputs:f})}else e.compute(Po(e.inputs,{activation:""},t))}}}),$2=ee(()=>{"use strict";ge(),be(),dt(),ve(),Zg=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],n=r.dims.length;if(r.dims[n-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!G.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(G.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,c=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(G.size(u)!==c)throw new Error("zeroPoints input size error.")}},Xg=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=G.size(o),c=e[1].dims[2]/4,f=e[0].dataType,m=st(t.k),g=st(c),_=st(s),$=o.concat([i,s]),S=i>1&&s/_%2===0?2:1,A=G.size($)/_/S,k=64,x=[],R=[u,i,a/m],z=G.convertShape(e[1].dims).slice();z.splice(-1,1,c/g),x.push(...me(R)),x.push(...me(z)),x.push(...me(e[2].dims)),e.length===4&&x.push(...me(G.convertShape(e[3].dims)));let M=[u,i,s/_];x.push(...me(M));let P=T=>{let E=R.length,V=j("a",e[0].dataType,E,m),Z=j("b",12,z.length,g),J=j("scales",e[2].dataType,e[2].dims.length),Q=[V,Z,J],te=e.length===4?j("zero_points",12,e[3].dims.length):void 0;te&&Q.push(te);let W=M.length,O=pe("output",e[0].dataType,W,_),K=wt(e[0].dataType),Y=(()=>{switch(m){case 1:return`array<${K}, 8>`;case 2:return`mat4x2<${K}>`;case 4:return`mat2x4<${K}>`;default:throw new Error(`${m}-component is not supported.`)}})(),re=()=>{let q=`
          // reuse a data
            var input_offset = ${V.indicesToOffset(`${V.type.indices}(batch, row, word_offset)`)};
            var a_data: ${Y};
            for (var j: u32 = 0; j < ${8/m}; j++) {
              a_data[j] = ${V.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let X=0;X<_*S;X++)q+=`
            b_value = ${g===1?`b${X}_data`:`b${X}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${Y}(${Array.from({length:4},(ne,le)=>`${K}(b_value_lower[${le}]), ${K}(b_value_upper[${le}])`).join(", ")});
            b_dequantized_values = ${m===1?`${Y}(${Array.from({length:8},(ne,le)=>`(b_quantized_values[${le}] - ${te?`zero_point${X}`:"zero_point"}) * scale${X}`).join(", ")});`:`(b_quantized_values - ${Y}(${Array(8).fill(`${te?`zero_point${X}`:"zero_point"}`).join(",")})) * scale${X};`};
            workgroup_shared[local_id.x * ${S} + ${Math.floor(X/_)}]${_>1?`[${X%_}]`:""} += ${Array.from({length:8/m},(ne,le)=>`${m===1?`a_data[${le}] * b_dequantized_values[${le}]`:`dot(a_data[${le}], b_dequantized_values[${le}])`}`).join(" + ")};
          `;return q},se=()=>{let q=`
            var col_index = col * ${_};
            ${te?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${K}(8);`}
            `;for(let X=0;X<_*S;X++)q+=`
            let scale${X} = ${J.getByOffset("col_index * nBlocksPerCol + block")};
            ${te?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${te.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${X} = ${K}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return q},ue=()=>{let q=`col_index = col * ${_};`;for(let X=0;X<_*S;X++)q+=`
            let b${X}_data = ${Z.getByIndices(`${Z.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return q+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${Y};
            var b_dequantized_values: ${Y};`,q};return`
        var<workgroup> workgroup_shared: array<${O.type.value}, ${S*k}>;
        ${T.declareVariables(...Q,O)}
        ${T.mainStart([k,1,1])}
          let output_indices = ${O.offsetToIndices(`(global_idx / ${k}) * ${S}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${k}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/m};
            ${se()}
            for (var word: u32 = 0; word < ${c}; word += ${g}) {
              ${ue()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${re()}
                word_offset += ${8/m};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${S}) {
            var output_value: ${O.type.value} = ${O.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${k}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${S};
            }
            ${O.setByIndices(`${O.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${g};${_};${S};${k}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:$,dataType:f}],dispatchGroup:{x:A},programUniforms:x}),getShaderSource:P}},Yg=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=G.size(o),c=e[1].dims[2]/4,f=e[0].dataType,m=st(t.k),g=st(c),_=o.concat([i,s]),$=128,S=s%8===0?8:s%4===0?4:1,A=$/S,k=A*g*8,x=k/m,R=k/t.blockSize,z=G.size(_)/S,M=[],P=[u,i,a/m],T=G.convertShape(e[1].dims).slice();T.splice(-1,1,c/g),M.push(...me(P)),M.push(...me(T)),M.push(...me(e[2].dims)),e.length===4&&M.push(...me(G.convertShape(e[3].dims)));let E=[u,i,s];M.push(...me(E));let V=Z=>{let J=P.length,Q=j("a",e[0].dataType,J,m),te=j("b",12,T.length,g),W=j("scales",e[2].dataType,e[2].dims.length),O=[Q,te,W],K=e.length===4?j("zero_points",12,e[3].dims.length):void 0;K&&O.push(K);let Y=E.length,re=pe("output",e[0].dataType,Y),se=wt(e[0].dataType),ue=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${se}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${se}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${se}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${se}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${m}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${Q.type.value}, ${x}>;
        var<workgroup> inter_results: array<array<${re.type.value}, ${A}>, ${S}>;
        ${Z.declareVariables(...O,re)}
        ${Z.mainStart([A,S,1])}
          let output_indices = ${re.offsetToIndices(`workgroup_index * ${S}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${R} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${x};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${x}; a_offset += ${$})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${Q.getByIndices(`${Q.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${Q.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${R} + local_id.x;
            ${K?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${K.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${se}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${se}(8);`}
            let scale = ${W.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${te.getByIndices(`${te.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/m};
            for (var i: u32 = 0; i < ${g}; i++) {
              ${ue()}
              let b_value = ${g===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${se}>(${Array.from({length:4},(q,X)=>`${se}(b_value_lower[${X}]), ${se}(b_value_upper[${X}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${se}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(q,X)=>`${`dot(a_data${X}, b_dequantized_values[${X}])`}`).join(" + ")};
              word_offset += ${8/m};
            }
            workgroupBarrier();
          }

          if (local_idx < ${S}) {
            var output_value: ${re.type.value} = ${re.type.value}(0);
            for (var b = 0u; b < ${A}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${re.setByIndices(`${re.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${g};${A};${S}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x:z},programUniforms:M}),getShaderSource:V}},Vb=(e,t)=>{Zg(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Yg(e.inputs,t)):e.compute(Xg(e.inputs,t))},qb=e=>qe(e)}),x2=ee(()=>{"use strict";ge(),be(),ve(),Qg=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Jg=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
            k = i32(${e.indicesGet("indices",i)}) - ${fe("uniforms.pads",i,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${fe("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${fe("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${n}
            value = x[offset];
          }
      `},e0=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${fe("uniforms.pads",i,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${fe("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${fe("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${fe("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},t0=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${fe("uniforms.pads",i,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${fe("uniforms.x_shape",i,t)})) {
                  k = i32(${fe("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${fe("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},r0=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${fe("uniforms.pads",i,r)};
                if (k < 0)  {
                  k += i32(${fe("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${fe("uniforms.x_shape",i,t)})) {
                  k -= i32(${fe("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${fe("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},n0=(e,t,r)=>{switch(r.mode){case 0:return Jg(e,t,r.pads.length);case 1:return e0(e,t,r.pads.length);case 2:return t0(e,t,r.pads.length);case 3:return r0(e,t,r.pads.length);default:throw new Error("Invalid mode")}},i0=(e,t)=>{let r=G.padShape(e[0].dims.slice(),t.pads),n=e[0].dims,i=G.size(r),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...me(e[0].dims,r));let o=["rank"],u=c=>{let f=pe("output",e[0].dataType,r.length),m=j("x",e[0].dataType,n.length),g=m.type.value,_=n0(f,n.length,t),$=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&$.push({name:"constant_value",type:s?g:"f32"}),`
            ${c.registerUniforms($).declareVariables(m,f)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${_}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(G.size(r)/64)},programUniforms:a}),getShaderSource:u}},a0=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),n=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+i]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:n,pads:s}}else return t},Hb=(e,t)=>{Qg(e.inputs);let r=a0(e.inputs,t);e.compute(i0(e.inputs,r),{inputs:[0]})}}),T2=ee(()=>{"use strict";ur(),ge(),be(),ve(),Pa=e=>{if(nt.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Ud=(e,t,r)=>{let n=t.format==="NHWC",i=e.dims.slice();n&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],c=t.pads.slice();Bo.adjustPoolAttributes(r,i,s,o,u,c);let f=Bo.computePoolOutputShape(r,i,o,u,s,c,t.autoPad),m=Object.assign({},t);a?Object.assign(m,{kernelShape:s,strides:o,pads:c,dilations:u,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:s,strides:o,pads:c,cacheKey:t.cacheKey});let g=f.slice();return g.push(g.splice(1,1)[0]),[m,n?g:f]},Wd=(e,t)=>{let r=t.format==="NHWC",n=G.size(e),i=G.size(t.kernelShape),a=[{type:12,data:n},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],m=!!(c+f);a.push({type:12,data:o},{type:12,data:u},{type:12,data:c},{type:12,data:f}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let _=t.kernelShape[t.kernelShape.length-2],$=t.strides[t.strides.length-2],S=t.pads[t.pads.length/2-2],A=t.pads[t.pads.length-2];g=!!(S+A),a.push({type:12,data:_},{type:12,data:$},{type:12,data:S},{type:12,data:A}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,m,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=G.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((c,f)=>c+f);return[a,s,!!u,!1,!1]}},Fd=(e,t,r,n,i,a,s,o,u,c,f,m)=>{let g=i.format==="NHWC",_=t.type.value,$=pe("output",t.type.tensor,n);if(i.kernelShape.length<=2){let S="",A="",k="",x=r-(g?2:1);if(f?S=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${x}] = indices[${x}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${x}] < 0 || xIndices[${x}]
                      >= uniforms.x_shape[${x}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:S=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${x}] = indices[${x}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,i.kernelShape.length===2){let R=r-(g?3:2);m?A=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${R}] = indices[${R}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${R}] < 0 || xIndices[${R}] >= uniforms.x_shape[${R}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:A=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${R}] = indices[${R}] * uniforms.sh - uniforms.phStart + j;
                `,k=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,$)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${$.offsetToIndices("global_idx")};
              var xIndices = ${$.offsetToIndices("global_idx")};

              var value = ${_}(${o});
              var pad = 0;
              ${A}
              ${S}
              ${k}
              ${s}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let S=i.kernelShape.length,A=i.pads.length,k="";return c?k=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:k=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(u).declareVariables(t,$)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${$.offsetToIndices("global_idx")};
              var xIndices = ${$.offsetToIndices("global_idx")};

              var offsets: array<u32, ${S}>;

              var value = ${_}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${S-1}u; j++) {
                  offsets[j] = offset / ${fe("uniforms.kernelStrides","j",S)};
                  offset -= offsets[j] * ${fe("uniforms.kernelStrides","j",S)};
                }
                offsets[${S-1}] = offset;

                isPad = false;
                for (var j = ${r-S}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${fe("uniforms.strides",`j - ${r-S}u`,S)}
                    + offsets[j - ${r-S}u] - ${fe("uniforms.pads","j - 2u",A)};
                  ${k}
              }
              ${s}

              output[global_idx] = value;
            }`}},Gd=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,s0=e=>`${Gd(e)};${e.countIncludePad}`,o0=e=>`${Gd(e)};${e.storageOrder};${e.dilations}`,Vd=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),qd=(e,t,r,n)=>{let[i,a]=Ud(t,n,r),s=j("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",c="";i.countIncludePad?c+=`value /= ${o}(uniforms.kernelSize);`:c+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[f,m,g,_,$]=Wd(a,i);f.push(...me(t.dims,a));let S=["rank"];return{name:e,shaderCache:{hint:`${n.cacheKey};${g};${_};${$}`,inputDependencies:S},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(G.size(a)/64)},programUniforms:f}),getShaderSource:A=>Fd(A,s,t.dims.length,a.length,i,u,c,0,m,g,_,$)}},jb=e=>{let t=e.count_include_pad!==0,r=Vd(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let n={countIncludePad:t,...r,cacheKey:""};return{...n,cacheKey:s0(n)}},Kb=(e,t)=>{Pa(e.inputs),e.compute(qd("AveragePool",e.inputs[0],!1,t))},Hd={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Zb=e=>{let t=e.format;return{format:t,...Hd,cacheKey:t}},Xb=(e,t)=>{Pa(e.inputs),e.compute(qd("GlobalAveragePool",e.inputs[0],!0,t))},jd=(e,t,r,n)=>{let[i,a]=Ud(t,n,r),s=`
      value = max(x_val, value);
    `,o="",u=j("x",t.dataType,t.dims.length),c=["rank"],[f,m,g,_,$]=Wd(a,i);return f.push(...me(t.dims,a)),{name:e,shaderCache:{hint:`${n.cacheKey};${g};${_};${$}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(G.size(a)/64)},programUniforms:f}),getShaderSource:S=>Fd(S,u,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,m,g,_,$)}},Yb=(e,t)=>{Pa(e.inputs),e.compute(jd("MaxPool",e.inputs[0],!1,t))},Qb=e=>{let t=e.storage_order,r=e.dilations,n=Vd(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let i={storageOrder:t,dilations:r,...n,cacheKey:""};return{...i,cacheKey:o0(i)}},Jb=e=>{let t=e.format;return{format:t,...Hd,cacheKey:t}},e_=(e,t)=>{Pa(e.inputs),e.compute(jd("GlobalMaxPool",e.inputs[0],!0,t))}}),S2=ee(()=>{"use strict";ge(),be(),dt(),ve(),u0=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,n)=>r===e[2].dims[n]).reduce((r,n)=>r&&n,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],n=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/n)||t.blockSize>Math.ceil(r/(n-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},l0=(e,t)=>{let r=G.normalizeAxis(t.axis,e[0].dims.length),n=e[0].dataType,i=n===3,a=e[0].dims,s=e[1].dataType,o=G.size(a),u=n===3||n===2,c=u?[Math.ceil(G.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,m=e.length>2?e[2]:void 0,g=m?u?[Math.ceil(G.size(m.dims)/4)]:m.dims:void 0,_=f.length===0||f.length===1&&f[0]===1,$=_===!1&&f.length===1,S=st(o),A=_&&(!u||S===4),k=A?S:1,x=A&&!u?S:1,R=j("input",u?12:n,c.length,x),z=j("scale",s,f.length),M=m?j("zero_point",u?12:n,g.length):void 0,P=pe("output",s,a.length,k),T=[R,z];M&&T.push(M);let E=[c,f];m&&E.push(g);let V=[{type:12,data:o/k},{type:12,data:r},{type:12,data:t.blockSize},...me(...E,a)],Z=J=>{let Q=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${J.registerUniforms(Q).declareVariables(...T,P)}
      ${J.mainStart()}
          ${J.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${P.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${R.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${k===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${R.getByOffset("global_idx")};`};

          // Set scale input
          ${_?`let scale_value= ${z.getByOffset("0")}`:$?`
            let scale_index = ${P.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${z.getByOffset("scale_index")};`:`
            var scale_indices: ${z.type.indices} = output_indices;
            let index = ${z.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${z.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${z.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${M?_?u?`
                let zero_point_input = ${M.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${M.getByOffset("0")}`:$?u?`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${M.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${P.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${M.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${z.indicesToOffset("scale_indices")};
                let zero_point_input = ${M.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${M.getByIndices("scale_indices")};`:`let zero_point_value = ${u?i?"i32":"u32":R.type.value}(0);`};
      // Compute and write output
      ${P.setByOffset("global_idx",`${P.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:M?["rank","rank","rank"]:["rank","rank"]},getShaderSource:Z,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/k/64),y:1,z:1},programUniforms:V})}},t_=(e,t)=>{u0(e.inputs,t),e.compute(l0(e.inputs,t))},r_=e=>qe({axis:e.axis,blockSize:e.blockSize})}),k2=ee(()=>{"use strict";ur(),ge(),ve(),d0=(e,t,r)=>{let n=e===t,i=e<t&&r<0,a=e>t&&r>0;if(n||i||a)throw new Error("Range these inputs' contents are invalid.")},c0=(e,t,r,n)=>{let i=Math.abs(Math.ceil((t-e)/r)),a=[i],s=i,o=[{type:12,data:s},{type:n,data:e},{type:n,data:r},...me(a)],u=c=>{let f=pe("output",n,a.length),m=f.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${c.registerUniforms(g).declareVariables(f)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${n}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},n_=e=>{let t=0,r=0,n=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],n=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],n=e.inputs[2].getFloat32Array()[0]),nt.webgpu.validateInputContent&&d0(t,r,n),e.compute(c0(t,r,n,e.inputs[0].dataType),{inputs:[]})}}),E2=ee(()=>{"use strict";ge(),be(),dt(),ve(),p0=(e,t,r,n)=>{if(e!=="none"&&n!=="i32"&&n!=="u32"&&n!=="f32")throw new Error(`Input ${n} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return n==="i32"||n==="u32"?`atomicAdd(&${t}, bitcast<${n}>(${r}));`:`
              ${i}bitcast<${n}>(oldValue) + (${r})${a}`;case"max":return n==="i32"||n==="u32"?`atomicMax(&${t}, bitcast<${n}>(${r}));`:`
                ${i}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return n==="i32"||n==="u32"?`atomicMin(&${t}, bitcast<${n}>(${r}));`:`${i}min(bitcast<${n}>(oldValue), (${r}))${a}`;case"mul":return`${i}(bitcast<${n}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},f0=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r,a=1,s=Math.ceil(G.sizeToDimension(n,n.length-1)/a),o=n[n.length-1],u=G.sizeFromDimension(r,o),c=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...me(e[1].dims,e[2].dims,i)],f=m=>{let g=j("indices",e[1].dataType,e[1].dims.length),_=j("updates",e[2].dataType,e[2].dims.length,a),$=t.reduction!=="none"&&t.reduction!==""?My("output",e[0].dataType,i.length):pe("output",e[0].dataType,i.length,a);return`
      ${m.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,_,$)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${p0(t.reduction,"output[data_offset + i]","value",$.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}),getShaderSource:f}},i_=e=>qe({reduction:e.reduction}),a_=(e,t)=>{e.compute(f0(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),I2=ee(()=>{"use strict";ge(),be(),dt(),ve(),h0=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},m0=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let n=new Array(r).fill(1);return t.forEach((i,a)=>n[i]=e[a]),n},g0=(e,t,r,n,i,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],c=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(f=>a.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(f=>n.push(f)),n.length!==0&&n.length!==c&&r>=18&&n.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");h0(n,t),t.axes.length>0&&m0(n,t.axes,c).forEach((f,m)=>n[m]=f)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(f=>i.push(Number(f))),i.length!==0&&i.length!==c&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof n<"u"&&typeof i<"u"&&n.length>0&&i.length>c)throw new Error("Resize requires only of scales or sizes to be specified")},Kd=(e,t,r,n)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${n}(big / (${r}));
  let fract = ${n}(big % (${r})) / ${n}(${r});
  return whole + fract;
`,y0=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Kd("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Kd("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",w0=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",b0=(e,t,r)=>{let n=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?n:e.slice();return t.length>0?(t.forEach((a,s)=>{n[a]=i[s],n[s+r]=i[t.length+s]}),n):i},_0=(e,t,r,n)=>{let i=[];if(r.length>0)if(n.length>0){if(e.forEach(a=>i.push(a)),Math.max(...n)>e.length)throw new Error("axes is out of bound");n.forEach((a,s)=>i[a]=r[s])}else r.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},v0=(e,t,r)=>{let n=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=n),r.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(n,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},$0=(e,t,r,n,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${fe("uniforms.scales","i",n)};
        var roi_low = ${fe("uniforms.roi","i",i)};
        var roi_hi = ${fe("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${fe("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${fe("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,x0=(e,t,r,n,i,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${fe("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${fe("uniforms.roi","i",a)};
          var roi_hi = ${fe("uniforms.roi",`i + ${r.length}`,a)};
          var input_shape_i = ${fe("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${fe("uniforms.output_shape","i",n.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,T0=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${fe("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Zd=(e,t,r,n)=>e.rank>n?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",S0=(e,t,r,n,i)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Zd(e,u,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${c} = originalIndices[${s}];
      var col:${c} = originalIndices[${o}];
      ${n?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${c} = getInputValue(batch, channel, row1, col1);
      var x12: ${c} = getInputValue(batch, channel, row1, col2);
      var x21: ${c} = getInputValue(batch, channel, row2, col1);
      var x22: ${c} = getInputValue(batch, channel, row2, col2);
      var dx1: ${c} = abs(row - ${c}(row1));
      var dx2: ${c} = abs(${c}(row2) - row);
      var dy1: ${c} = abs(col - ${c}(col1));
      var dy2: ${c} = abs(${c}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},k0=(e,t,r,n,i,a,s,o,u,c)=>{let f=r.length===2,m=!0,[g,_]=f?[0,1]:m?[2,3]:[1,2],$=e.type.value,S=A=>{let k=A===g?"row":"col";return`
      fn ${k}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${$} {
        var output_index = ${t.indicesGet("output_indices",A)};
        var originalIdx: ${$} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[A]},
        ${n[A]}, ${r[A]}, ${a[A]}, ${a[A]} + ${r.length});
        var fractOriginalIdx: ${$} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[A]} - 1))) {
          return ${u};
        }
        var data: array<${$}, 4> = array<${$}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${k}: ${$} = originalIdx + ${$}(i);
          if (${k} < 0 || ${k} >= ${r[A]}) {
            ${c?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${k} = max(0, min(${k}, ${r[A]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",A,`u32(${k})`)};
          data[i + 1] = ${A===g?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${S(g)};
    ${S(_)};
  fn getCubicInterpolationCoefs(s: ${$}) -> array<${$}, 4> {
    var absS = abs(s);
    var coeffs: array<${$}, 4> = array<${$}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${$} = 1.0 - absS;
    var twoMinusAbsS: ${$} = 2.0 - absS;
    var onePlusAbsS: ${$} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${$}, 4>, coefs: array<${$}, 4>) -> ${$} {
    var coefsSum: ${$} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${$} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},E0=(e,t,r,n,i)=>{let[a,s,o,u,c]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Zd(e,c,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${s}];
      var height:${f} = originalIndices[${o}];
      var width:${f} = originalIndices[${u}];
      ${n?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${c}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},I0=(e,t,r,n,i,a)=>{let s=e.dims,o=b0(a,t.axes,s.length),u=_0(s,n,i,t.axes),c=n.slice();n.length===0&&(c=s.map((x,R)=>x===0?1:u[R]/x),t.keepAspectRatioPolicy!=="stretch"&&(u=v0(s,c,t)));let f=pe("output",e.dataType,u.length),m=j("input",e.dataType,s.length),g=G.size(u),_=s.length===u.length&&s.every((x,R)=>x===u[R]),$=t.coordinateTransformMode==="tf_crop_and_resize",S=t.extrapolationValue,A=m.type.value,k=x=>`
      ${_?"":`
      ${y0(t.coordinateTransformMode,A)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${T0(m,s)};
              ${w0(t.nearestMode,r,A)};
              ${x0(m,f,s,u,c.length,o.length,$)};
              `;case"linear":return`
              ${$0(f,s,u,c.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${S0(m,f,s,$,S)}`;if(s.length===3||s.length===5)return`${E0(m,f,s,$,S)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${k0(m,f,s,u,c,o,t.cubicCoeffA,$,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${x.registerUniform("output_size","u32").registerUniform("scales","f32",c.length).registerUniform("roi","f32",o.length).declareVariables(m,f)}
      ${x.mainStart()}
        ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${_?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${m.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${m.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${c.length>0?t.mode==="cubic"?c:c.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${_}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:k,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:c},{type:1,data:o},...me(s,u)]})}},C0=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},s_=(e,t)=>{let r=[],n=[],i=[],a=C0(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");g0(e.inputs,t,a,r,n,i),e.compute(I0(e.inputs[0],t,a,r,n,i),{inputs:[0]})},o_=e=>{let t=e.antialias,r=e.axes,n=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,c=e.nearestMode===""?"simple":e.nearestMode;return qe({antialias:t,axes:r,coordinateTransformMode:n,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:c})}}),C2=ee(()=>{"use strict";ge(),be(),ve(),A0=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],n=e[2];if(t.dataType!==r.dataType||t.dataType!==n.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(n.dims.length!==1)throw new Error("Gamma must be 1D");if(n.dims[n.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},O0=(e,t,r,n)=>{let i=t.simplified,a=e[0].dims,s=G.size(a),o=a,u=s,c=a.slice(-1)[0],f=n?a.slice(0,-1).concat(1):[],m=!i&&e.length>3,g=e.length>4,_=n&&r>1,$=n&&r>2,S=r>3,A=64,k=st(c),x=[{type:12,data:u},{type:12,data:k},{type:12,data:c},{type:1,data:t.epsilon}],R=M=>{let P=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],T=[j("x",e[0].dataType,e[0].dims,k),j("skip",e[1].dataType,e[1].dims,k),j("gamma",e[2].dataType,e[2].dims,k)];m&&T.push(j("beta",e[3].dataType,e[3].dims,k)),g&&T.push(j("bias",e[4].dataType,e[4].dims,k)),T.push(pe("output",e[0].dataType,o,k)),_&&T.push(pe("mean_output",1,f)),$&&T.push(pe("inv_std_output",1,f)),S&&T.push(pe("input_skip_bias_sum",e[0].dataType,o,k));let E=wt(e[0].dataType),V=wt(1,k);return`

      ${M.registerUniforms(P).declareVariables(...T)}
      var<workgroup> sum_shared : array<${V}, ${A}>;
      var<workgroup> sum_squared_shared : array<${V}, ${A}>;

      ${M.mainStart([A,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${A};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${A};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${A-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${g?"bias[offset1d + i]":E+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${S?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${xi(E,k,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${A};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${yn("sum",k)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${yn("square_sum",k)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${_?"mean_output[global_idx] = mean;":""}
        ${$?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${E}(mean)`}) *
            ${E}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},z=[{dims:o,dataType:e[0].dataType}];return r>1&&z.push({dims:f,dataType:1}),r>2&&z.push({dims:f,dataType:1}),r>3&&z.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${k};${_};${$};${S}`,inputDependencies:e.map((M,P)=>"type")},getShaderSource:R,getRunData:()=>({outputs:z,dispatchGroup:{x:Math.ceil(u/c)},programUniforms:x})}},u_=(e,t)=>{A0(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(O0(e.inputs,t,e.outputCount,!1),{outputs:r})}}),A2=ee(()=>{"use strict";ge(),be(),dt(),ve(),z0=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw new Error(`Input ${n} must be an array of int32 or int64`)})},Da=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(n=>r.push(Number(n)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(n=>r.push(Number(n)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},M0=(e,t)=>{if(e.length>1){let r=Da(e,1),n=Da(e,2),i=Da(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),qe({starts:r,ends:n,axes:i})}else return t},Xd=(e,t,r,n,i)=>{let a=e;return e<0&&(a+=r[n[t]]),i[t]<0?Math.max(0,Math.min(a,r[n[t]]-1)):Math.max(0,Math.min(a,r[n[t]]))},R0=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${fe("uniforms.input_shape","i",r.length)};
            let steps_i = ${fe("uniforms.steps","i",r.length)};
            let signs_i = ${fe("uniforms.signs","i",r.length)};
            let starts_i = ${fe("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,B0=(e,t)=>{let r=e[0].dims,n=G.size(r),i=t.axes.length>0?G.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=Da(e,4);a.forEach(k=>k!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((k,x)=>Xd(k,x,r,i,a)),o=t.ends.map((k,x)=>Xd(k,x,r,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let k=0;k<r.length;++k)i.includes(k)||(s.splice(k,0,0),o.splice(k,0,r[k]),a.splice(k,0,1));let u=a.map(k=>Math.sign(k));a.forEach((k,x,R)=>{if(k<0){let z=(o[x]-s[x])/k,M=s[x],P=M+z*a[x];s[x]=P,o[x]=M,R[x]=-k}});let c=r.slice(0);i.forEach((k,x)=>{c[k]=Math.ceil((o[k]-s[k])/a[k])});let f={dims:c,dataType:e[0].dataType},m=pe("output",e[0].dataType,c.length),g=j("input",e[0].dataType,e[0].dims.length),_=G.size(c),$=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],S=[{type:12,data:_},{type:12,data:s},{type:6,data:u},{type:12,data:a},...me(e[0].dims,c)],A=k=>`
      ${k.registerUniforms($).declareVariables(g,m)}
        ${R0(g,m,r)}
        ${k.mainStart()}
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:A,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:S})}},l_=(e,t)=>{z0(e.inputs,t);let r=M0(e.inputs,t);e.compute(B0(e.inputs,r),{inputs:[0]})},d_=e=>{let t=e.starts,r=e.ends,n=e.axes;return qe({starts:t,ends:r,axes:n})}}),O2=ee(()=>{"use strict";ge(),be(),dt(),wn(),ve(),N0=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},P0=(e,t)=>{let r=e.inputs[0],n=r.dims,i=G.size(n),a=n.length,s=G.normalizeAxis(t.axis,a),o=s<n.length-1,u,c=[];o?(c=Array.from({length:a},(T,E)=>E),c[s]=a-1,c[a-1]=s,u=e.compute(Jt(r,c),{inputs:[r],outputs:[-1]})[0]):u=r;let f=u.dims,m=f[a-1],g=i/m,_=st(m),$=m/_,S=64;g===1&&(S=256);let A=(T,E)=>E===4?`max(max(${T}.x, ${T}.y), max(${T}.z, ${T}.w))`:E===2?`max(${T}.x, ${T}.y)`:E===3?`max(max(${T}.x, ${T}.y), ${T}.z)`:T,k=j("x",u.dataType,u.dims,_),x=pe("result",u.dataType,u.dims,_),R=k.type.value,z=wt(u.dataType)==="f32"?`var threadMax = ${R}(-3.4028234663852886e+38f);`:`var threadMax = ${R}(-65504.0h);`,M=T=>`
      var<workgroup> rowMaxShared : ${R};
      var<workgroup> rowSumShared : ${R};
      var<workgroup> threadShared : array<${R}, ${S}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${R} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${R}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${T.registerUniform("packedCols","i32").declareVariables(k,x)}
      ${T.mainStart(S)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${S};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${z}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${R}(${A("threadShared[0]",_)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${R}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${R}(${yn("threadShared[0]",_)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${R}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,P=e.compute({name:"Softmax",shaderCache:{hint:`${_};${S}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:u.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:$}]}),getShaderSource:M},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Jt(P,c),{inputs:[P]})},c_=(e,t)=>{N0(e.inputs),P0(e,t)},p_=e=>qe({axis:e.axis})}),z2=ee(()=>{"use strict";ge(),be(),ve(),Yd=e=>Array.from(e.getBigInt64Array(),Number),D0=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Yd(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},L0=(e,t)=>{let r=[];for(let n=0;n<e.length;++n)r.push(e[n]*t[n]);return r},U0=(e,t)=>{let r=e[0].dims,n=t??Yd(e[1]),i=L0(r,n),a=G.size(i),s=e[0].dataType,o=j("input",s,r.length),u=pe("output",s,i.length),c=f=>`
      const inputShape = ${o.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(o,u)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...me(e[0].dims,i)]}),getShaderSource:c}},f_=e=>{D0(e.inputs),e.compute(U0(e.inputs),{inputs:[0]})}}),M2=ee(()=>{"use strict";ge(),be(),ve(),W0=(e,t,r,n,i)=>{let a=pe("output_data",i,r.length,4),s=j("a_data",t[1].dataType,t[1].dims.length,4),o=j("b_data",t[2].dataType,t[2].dims.length,4),u=j("c_data",t[0].dataType,t[0].dims.length,4),c,f=(m,g,_)=>`select(${g}, ${m}, ${_})`;if(!n)c=a.setByOffset("global_idx",f(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let m=(g,_,$="")=>{let S=`a_data[index_a${_}][component_a${_}]`,A=`b_data[index_b${_}][component_b${_}]`,k=`bool(c_data[index_c${_}] & (0xffu << (component_c${_} * 8)))`;return`
            let output_indices${_} = ${a.offsetToIndices(`global_idx * 4u + ${_}u`)};
            let offset_a${_} = ${s.broadcastedIndicesToOffset(`output_indices${_}`,a)};
            let offset_b${_} = ${o.broadcastedIndicesToOffset(`output_indices${_}`,a)};
            let offset_c${_} = ${u.broadcastedIndicesToOffset(`output_indices${_}`,a)};
            let index_a${_} = offset_a${_} / 4u;
            let index_b${_} = offset_b${_} / 4u;
            let index_c${_} = offset_c${_} / 4u;
            let component_a${_} = offset_a${_} % 4u;
            let component_b${_} = offset_b${_} % 4u;
            let component_c${_} = offset_c${_} % 4u;
            ${g}[${_}] = ${$}(${f(S,A,k)});
          `};i===9?c=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:c=`
            ${m("output_data[global_idx]",0)}
            ${m("output_data[global_idx]",1)}
            ${m("output_data[global_idx]",2)}
            ${m("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${c}
      }`},F0=e=>{let t=e[1].dims,r=e[2].dims,n=e[0].dims,i=e[1].dataType,a=!(G.areEqual(t,r)&&G.areEqual(r,n)),s=t,o=G.size(t);if(a){let c=Ti.calcShape(Ti.calcShape(t,r,!1),n,!1);if(!c)throw new Error("Can't perform where op on the given tensors");s=c,o=G.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:c=>W0(c,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...me(n,t,r,s)]})}},h_=e=>{e.compute(F0(e.inputs))}}),R2=ee(()=>{"use strict";K1(),Mc(),Z1(),X1(),Y1(),Q1(),J1(),i2(),s2(),o2(),u2(),l2(),d2(),c2(),p2(),f2(),h2(),m2(),g2(),y2(),w2(),b2(),_2(),v2(),$2(),Rb(),x2(),T2(),S2(),k2(),E2(),zc(),I2(),Lb(),C2(),A2(),O2(),Pb(),z2(),wn(),Rc(),M2(),m_=new Map([["Abs",[uw]],["Acos",[lw]],["Acosh",[dw]],["Add",[Vw]],["ArgMax",[iw,uc]],["ArgMin",[nw,uc]],["Asin",[cw]],["Asinh",[pw]],["Atan",[fw]],["Atanh",[hw]],["Attention",[aw]],["AveragePool",[Kb,jb]],["BatchNormalization",[sw]],["BiasAdd",[ow]],["BiasSplitGelu",[Gw]],["Cast",[gw,mw]],["Ceil",[ww]],["Clip",[yw]],["Concat",[eb,tb]],["Conv",[hc,fc]],["ConvTranspose",[cb,db]],["Cos",[bw]],["Cosh",[_w]],["CumSum",[pb,fb]],["DepthToSpace",[hb,mb]],["DequantizeLinear",[t_,r_]],["Div",[qw]],["Einsum",[gb,yb]],["Elu",[vw,Ga]],["Equal",[Hw]],["Erf",[$w]],["Exp",[xw]],["Expand",[wb]],["FastGelu",[bb]],["Floor",[Tw]],["FusedConv",[hc,fc]],["Gather",[vb,_b]],["GatherElements",[Eb,kb]],["GatherBlockQuantized",[Tb,Sb]],["GatherND",[$b,xb]],["Gelu",[Sw]],["Gemm",[Cb,Ib]],["GlobalAveragePool",[Xb,Zb]],["GlobalMaxPool",[e_,Jb]],["Greater",[Xw]],["GreaterOrEqual",[Qw]],["GridSample",[Ab,Ob]],["GroupQueryAttention",[Ub]],["HardSigmoid",[Mw,zw]],["InstanceNormalization",[Wb]],["LayerNormalization",[Fb]],["LeakyRelu",[kw,Ga]],["Less",[Yw]],["LessOrEqual",[Jw]],["Log",[Ww]],["MatMul",[Gb]],["MatMulNBits",[Vb,qb]],["MaxPool",[Yb,Qb]],["Mul",[jw]],["MultiHeadAttention",[Mb,zb]],["Neg",[Iw]],["Not",[Ew]],["Pad",[Hb]],["Pow",[Kw]],["QuickGelu",[Fw,Ga]],["Range",[n_]],["Reciprocal",[Cw]],["ReduceMin",[Qy]],["ReduceMean",[jy]],["ReduceMax",[Yy]],["ReduceSum",[ew]],["ReduceProd",[Jy]],["ReduceL1",[Ky]],["ReduceL2",[Zy]],["ReduceLogSum",[rw]],["ReduceLogSumExp",[Xy]],["ReduceSumSquare",[tw]],["Relu",[Aw]],["Resize",[s_,o_]],["RotaryEmbedding",[Db]],["ScatterND",[a_,i_]],["Sigmoid",[Ow]],["Sin",[Rw]],["Sinh",[Bw]],["Slice",[l_,d_]],["SkipLayerNormalization",[u_]],["Split",[Bb,Nb]],["Sqrt",[Nw]],["Softmax",[c_,p_]],["Sub",[Zw]],["Tan",[Pw]],["Tanh",[Dw]],["ThresholdedRelu",[Uw,Ga]],["Tile",[f_]],["Transpose",[By,Ny]],["Where",[h_]]])}),B2=ee(()=>{"use strict";ur(),Qr(),ve(),g_=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,n,i){Ir(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let c of t)o.push({binding:o.length,resource:{buffer:c.buffer}});for(let c of r)o.push({binding:o.length,resource:{buffer:c.buffer}});i&&o.push({binding:o.length,resource:i});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let c={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:n};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...n),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),or(e.programInfo.name)}dispose(){}build(e,t){Ir(e.name);let r=this.backend.device,n=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(c=>{r.features.has(c.feature)&&n.push(`enable ${c.extension};`)});let i=Ry(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${n.join(`
`)}
${i.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});Ue("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return or(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,n=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&n<=i)return[t,r,n];let a=t*r*n,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),y_={};ki(y_,{WebGpuBackend:()=>w_});N2=ee(()=>{"use strict";ur(),ge(),Qr(),Cy(),H1(),R2(),B2(),G0=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let n=0;n<e.length;++n){let i=e[n].dataType;switch(t[n]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let a=e[n].dims.length;r.push(`${i};${a}`);break}case"dims":{let a=e[n].dims.join(",");r.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[n]}`)}}return r.join("|")},V0=(e,t,r)=>{let n=e.name;return e.shaderCache?.hint&&(n+="["+e.shaderCache.hint+"]"),n+=":"+r+`:${G0(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,n},q0=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},w_=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],n={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=a=>t.features.has(a)&&r.push(a)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(n),this.adapterInfo=new q0(t.info||await t.requestAdapterInfo()),this.gpuDataManager=zy(this),this.programManager=new g_(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Ic(e.logLevel,!!e.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Ir(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let n=0;n<t.length/2;n++){let i=r[n],a=i.kernelId,s=this.kernels.get(a),o=s.kernelType,u=s.kernelName,c=i.programName,f=i.inputTensorViews,m=i.outputTensorViews,g=t[n*2],_=t[n*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=g);let $=Number(g-this.queryTimeBase),S=Number(_-this.queryTimeBase);if(!Number.isSafeInteger($)||!Number.isSafeInteger(S))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:f.map(A=>({dims:A.dims,dataType:Yr(A.dataType)})),outputsMetadata:m.map(A=>({dims:A.dims,dataType:Yr(A.dataType)})),kernelId:a,kernelType:o,kernelName:u,programName:c,startTime:$,endTime:S});else{let A="";f.forEach((x,R)=>{A+=`input[${R}]: [${x.dims}] | ${Yr(x.dataType)}, `});let k="";m.forEach((x,R)=>{k+=`output[${R}]: [${x.dims}] | ${Yr(x.dataType)}, `}),console.log(`[profiling] kernel "${a}|${o}|${u}|${c}" ${A}${k}start time: ${$} ns, execution time: ${S-$} ns`)}ja("GPU",`${c}::${g}::${_}`)}e.unmap(),this.pendingQueries.delete(e)}),or()}run(e,t,r,n,i,a){Ir(e.name);let s=[];for(let x=0;x<t.length;++x){let R=t[x].data;if(R===0)continue;let z=this.gpuDataManager.get(R);if(!z)throw new Error(`no GPU data for input: ${R}`);s.push(z)}let{outputs:o,dispatchGroup:u,programUniforms:c}=e.getRunData(t),f=r.length===0?o.map((x,R)=>R):r;if(f.length!==o.length)throw new Error(`Output size ${f.length} must be equal to ${o.length}.`);let m=[],g=[];for(let x=0;x<o.length;++x){if(!Number.isInteger(f[x])||f[x]<-3||f[x]>=a)throw new Error(`Invalid output index: ${f[x]}`);if(f[x]===-3)continue;let R=f[x]===-1,z=f[x]===-2,M=R||z?i(o[x].dataType,o[x].dims):n(f[x],o[x].dataType,o[x].dims);if(m.push(M),M.data===0)continue;let P=this.gpuDataManager.get(M.data);if(!P)throw new Error(`no GPU data for output: ${M.data}`);if(R&&this.temporaryData.push(P),z){let T=this.kernelPersistentData.get(this.currentKernelId);T||(T=[],this.kernelPersistentData.set(this.currentKernelId,T)),T.push(P)}g.push(P)}if(s.length!==t.length||g.length!==m.length){if(g.length===0)return or(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let _;if(c){let x=0,R=[];c.forEach(T=>{let E=typeof T.data=="number"?[T.data]:T.data;if(E.length===0)return;let V=T.type===10?2:4,Z,J;T.type===10?(J=E.length>4?16:E.length>2?8:E.length*V,Z=E.length>4?16:V*E.length):(J=E.length<=2?E.length*V:16,Z=16),x=Math.ceil(x/J)*J,R.push(x);let Q=T.type===10?8:4;x+=E.length>4?Math.ceil(E.length/Q)*Z:E.length*V});let z=16;x=Math.ceil(x/z)*z;let M=new ArrayBuffer(x);c.forEach((T,E)=>{let V=R[E],Z=typeof T.data=="number"?[T.data]:T.data;if(T.type===6)new Int32Array(M,V,Z.length).set(Z);else if(T.type===12)new Uint32Array(M,V,Z.length).set(Z);else if(T.type===10)new Uint16Array(M,V,Z.length).set(Z);else if(T.type===1)new Float32Array(M,V,Z.length).set(Z);else throw new Error(`Unsupported uniform type: ${Yr(T.type)}`)});let P=this.gpuDataManager.create(x,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(P.buffer,0,M,0,x),this.gpuDataManager.release(P.id),_={offset:0,size:x,buffer:P.buffer}}let $=this.programManager.normalizeDispatchGroupSize(u),S=$[1]===1&&$[2]===1,A=V0(e,t,S),k=this.programManager.getArtifact(A);if(k||(k=this.programManager.build(e,$),this.programManager.setArtifact(A,k),Ue("info",()=>`[artifact] key: ${A}, programName: ${e.name}`)),c&&k.uniformVariablesInfo){if(c.length!==k.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${k.uniformVariablesInfo.length}, got ${c.length} in program "${k.programInfo.name}".`);for(let x=0;x<c.length;x++){let R=c[x],z=R.type,M=typeof R.data=="number"?1:R.data.length,[P,T]=k.uniformVariablesInfo[x];if(z!==P||M!==T)throw new Error(`Uniform variable ${x} mismatch: expect type ${P} with size ${T}, got type ${z} with size ${M} in program "${k.programInfo.name}".`)}}if(Ue("info",()=>`[ProgramManager] run "${e.name}" (key=${A}) with ${$[0]}x${$[1]}x${$[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let x={kernelId:this.currentKernelId,programName:k.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push(x),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(x)}return this.programManager.run(k,s,g,$,_),or(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,n){let i=m_.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:n,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let n=this.kernels.get(e);if(!n)throw new Error(`kernel not created: ${e}`);let i=n.kernelType,a=n.kernelName,s=n.kernelEntry,o=n.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),Ue("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(c){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${c}`)),1}finally{u&&r.push(this.device.popErrorScope().then(c=>c?`GPU validation error for kernel "[${i}] ${a}": ${c.message}`:null));for(let c of this.temporaryData)this.gpuDataManager.release(c.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,n){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,n,a);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let n=await ac(this,e,t);return Cc(n.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){Ue("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){Ue("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){Ue("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let n=0;n<r;n++){let i=this.getComputePassEncoder(),a=e[n];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[n]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),b_={};ki(b_,{init:()=>__});P2=ee(()=>{"use strict";ge(),Qr(),be(),q1(),Io=class v_{constructor(t,r,n,i){this.module=t,this.dataType=r,this.data=n,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=G.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=G.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=G.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=G.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(G.size(t)!==G.size(this.dims))throw new Error("Invalid new shape");return new v_(this.module,this.dataType,this.data,t)}},H0=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let n=e.PTR_SIZE,i=r/e.PTR_SIZE,a=n===4?"i32":"i64";this.opKernelContext=Number(e.getValue(n*i++,a));let s=Number(e.getValue(n*i++,a));this.outputCount=Number(e.getValue(n*i++,a)),this.customDataOffset=Number(e.getValue(n*i++,"*")),this.customDataSize=Number(e.getValue(n*i++,a));let o=[];for(let u=0;u<s;u++){let c=Number(e.getValue(n*i++,a)),f=Number(e.getValue(n*i++,"*")),m=Number(e.getValue(n*i++,a)),g=[];for(let _=0;_<m;_++)g.push(Number(e.getValue(n*i++,a)));o.push(new Io(e,c,f,g))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,n=t?.outputs??[],i=(s,o,u)=>new Io(this.module,o,this.output(s,u),u),a=(s,o)=>{let u=Yn(s,o);if(!u)throw new Error(`Unsupported data type: ${s}`);let c=u>0?this.backend.gpuDataManager.create(u).id:0;return new Io(this.module,s,c,o)};return this.backend.run(e,r,n,i,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let n=this.module.PTR_SIZE,i=n===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*n);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+n*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(n){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(r)}}},__=async(e,t,r,n)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(N2(),Ha(y_)).WebGpuBackend,s=new a;await s.initialize(r,n),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,c,f=!1)=>{if(f)Ue("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(c)}`),s.memcpy(Number(o),Number(u));else{Ue("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(c)}`);let m=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(c));s.upload(Number(u),m)}},async(o,u,c)=>{Ue("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${c}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+c)>>>0))},(o,u,c)=>s.createKernel(o,Number(u),c,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,c,f)=>{Ue("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${c}, kernel=${o}, contextDataOffset=${u}`);let m=new H0(t,s,Number(u));return s.computeKernel(Number(o),m,f)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new Oy(r);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,c,f)=>a.ensureTensor(s,o,u,c,f),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),$_=ee(()=>{"use strict";ur(),F1(),G1(),ge(),ri(),Tc(),Sy(),j0=(e,t)=>{rt()._OrtInit(e,t)!==0&&je("Can't initialize onnxruntime.")},Uc=async e=>{j0(e.wasm.numThreads,Ro(e.logLevel))},Wc=async(e,t)=>{rt().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:i}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let n=(P2(),Ha(b_)).init;t==="webgpu"&&await n("webgpu",rt(),e,r),t==="webnn"&&await n("webnn",rt(),e)}},fn=new Map,K0=e=>{let t=rt(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&je("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Qd=(e,t)=>{let r=rt(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&je("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let c=r.HEAPU32[i/4+1],f=[];for(let m=0;m<c;m++){let g=Number(r.getValue(i+8+m*a,"*"));f.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+c)*a,"*")))}return[o,u,f]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Lo=e=>{let t=rt(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Fc=async(e,t)=>{let r,n,i=rt();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Lo(e);let a=0,s=0,o=0,u=[],c=[],f=[];try{if([s,u]=await Ty(t),t?.externalData&&i.mountExternalData){let z=[];for(let M of t.externalData){let P=typeof M=="string"?M:M.path;z.push(Ec(typeof M=="string"?M:M.data).then(T=>{i.mountExternalData(P,T)}))}await Promise.all(z)}for(let z of t?.executionProviders??[])if((typeof z=="string"?z:z.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof z!="string"){let M=z,P=M?.context,T=M?.gpuDevice,E=M?.deviceType,V=M?.powerPreference;P?i.currentContext=P:T?i.currentContext=await i.webnnCreateMLContext(T):i.currentContext=await i.webnnCreateMLContext({deviceType:E,powerPreference:V})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),i.webgpuOnCreateSession?.(a),a===0&&je("Can't create a session."),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[m,g]=K0(a),_=!!t?.enableGraphCapture,$=[],S=[],A=[],k=[],x=[];for(let z=0;z<m;z++){let[M,P,T]=Qd(a,z);M===0&&je("Can't get an input name."),c.push(M);let E=i.UTF8ToString(M);$.push(E),A.push(P===0?{name:E,isTensor:!1}:{name:E,isTensor:!0,type:Yr(P),shape:T})}for(let z=0;z<g;z++){let[M,P,T]=Qd(a,z+m);M===0&&je("Can't get an output name."),f.push(M);let E=i.UTF8ToString(M);S.push(E),k.push(P===0?{name:E,isTensor:!1}:{name:E,isTensor:!0,type:Yr(P),shape:T});{if(_&&t?.preferredOutputLocation===void 0){x.push("gpu-buffer");continue}let V=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[E]??"cpu",Z=i.webnnIsGraphOutput;if(V==="cpu"&&Z&&Z(a,E)){x.push("ml-tensor-cpu-output");continue}if(V!=="cpu"&&V!=="cpu-pinned"&&V!=="gpu-buffer"&&V!=="ml-tensor")throw new Error(`Not supported preferred output location: ${V}.`);if(_&&V!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${V}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);x.push(V)}}let R=null;return x.some(z=>z==="gpu-buffer"||z==="ml-tensor"||z==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&je("Can't create IO binding."),R={handle:o,outputPreferredLocations:x,outputPreferredLocationsEncoded:x.map(z=>z==="ml-tensor-cpu-output"?"ml-tensor":z).map(z=>nc(z))}),fn.set(a,[a,c,f,R,_,!1]),[a,$,S,A,k]}catch(m){throw c.forEach(g=>i._OrtFree(g)),f.forEach(g=>i._OrtFree(g)),o!==0&&i._OrtReleaseBinding(o)!==0&&je("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&je("Can't release session."),m}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&je("Can't release session options."),u.forEach(m=>i._free(m)),i.unmountExternalData?.()}},Gc=e=>{let t=rt(),r=fn.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&je("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&je("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(u=>t._OrtFree(u)),a.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(n)!==0&&je("Can't release session."),fn.delete(e)},Jd=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=rt(),u=o.PTR_SIZE,c=e[0],f=e[1],m=e[3],g=m,_,$;if(c==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let k=e[2].gpuBuffer;$=Yn(Xn(c),f);{let x=o.jsepRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');_=x(n,a,k,$)}}else if(m==="ml-tensor"){let k=e[2].mlTensor;$=Yn(Xn(c),f);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');_=x(n,k,Xn(c),f)}else{let k=e[2];if(Array.isArray(k)){$=u*k.length,_=o._malloc($),r.push(_);for(let x=0;x<k.length;x++){if(typeof k[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(_+x*u,kr(k[x],r),"*")}}else{let x=o.webnnIsGraphInput,R=o.webnnIsGraphOutput;if(c!=="string"&&x&&R){let z=o.UTF8ToString(i);if(x(n,z)||R(n,z)){let M=Xn(c);$=Yn(M,f),g="ml-tensor";let P=o.webnnCreateTemporaryTensor,T=o.webnnUploadTensor;if(!P||!T)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let E=await P(n,M,f);T(E,new Uint8Array(k.buffer,k.byteOffset,k.byteLength)),_=E}else $=k.byteLength,_=o._malloc($),r.push(_),o.HEAPU8.set(new Uint8Array(k.buffer,k.byteOffset,$),_)}else $=k.byteLength,_=o._malloc($),r.push(_),o.HEAPU8.set(new Uint8Array(k.buffer,k.byteOffset,$),_)}}let S=o.stackSave(),A=o.stackAlloc(4*f.length);try{f.forEach((x,R)=>o.setValue(A+R*u,x,u===4?"i32":"i64"));let k=o._OrtCreateTensor(Xn(c),_,$,A,f.length,nc(g));k===0&&je(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(k)}finally{o.stackRestore(S)}},Vc=async(e,t,r,n,i,a)=>{let s=rt(),o=s.PTR_SIZE,u=fn.get(e);if(!u)throw new Error(`cannot run inference. invalid session id: ${e}`);let c=u[0],f=u[1],m=u[2],g=u[3],_=u[4],$=u[5],S=t.length,A=n.length,k=0,x=[],R=[],z=[],M=[],P=[],T=s.stackSave(),E=s.stackAlloc(S*o),V=s.stackAlloc(S*o),Z=s.stackAlloc(A*o),J=s.stackAlloc(A*o);try{[k,x]=xy(a),mn("wasm prepareInputOutputTensor");for(let O=0;O<S;O++)await Jd(r[O],R,M,e,f[t[O]],t[O],_);for(let O=0;O<A;O++)await Jd(i[O],z,M,e,m[n[O]],S+n[O],_);gn("wasm prepareInputOutputTensor");for(let O=0;O<S;O++)s.setValue(E+O*o,R[O],"*"),s.setValue(V+O*o,f[t[O]],"*");for(let O=0;O<A;O++)s.setValue(Z+O*o,z[O],"*"),s.setValue(J+O*o,m[n[O]],"*");if(g&&!$){let{handle:O,outputPreferredLocations:K,outputPreferredLocationsEncoded:Y}=g;if(f.length!==S)throw new Error(`input count from feeds (${S}) is expected to be always equal to model's input count (${f.length}).`);mn("wasm bindInputsOutputs");for(let re=0;re<S;re++){let se=t[re];await s._OrtBindInput(O,f[se],R[re])!==0&&je(`Can't bind input[${re}] for session=${e}.`)}for(let re=0;re<A;re++){let se=n[re];i[re]?.[3]?(P.push(z[re]),s._OrtBindOutput(O,m[se],z[re],0)!==0&&je(`Can't bind pre-allocated output[${re}] for session=${e}.`)):s._OrtBindOutput(O,m[se],0,Y[se])!==0&&je(`Can't bind output[${re}] to ${K[re]} for session=${e}.`)}gn("wasm bindInputsOutputs"),fn.set(e,[c,f,m,g,_,!0])}s.jsepOnRunStart?.(c),s.webnnOnRunStart?.(c);let Q;g?Q=await s._OrtRunWithBinding(c,g.handle,A,Z,k):Q=await s._OrtRun(c,V,E,S,J,A,Z,k),Q!==0&&je("failed to call OrtRun().");let te=[],W=[];mn("wasm ProcessOutputTensor");for(let O=0;O<A;O++){let K=Number(s.getValue(Z+O*o,"*"));if(K===z[O]||P.includes(z[O])){te.push(i[O]),K!==z[O]&&s._OrtReleaseTensor(K)!==0&&je("Can't release tensor.");continue}let Y=s.stackSave(),re=s.stackAlloc(4*o),se=!1,ue,q=0;try{s._OrtGetTensorData(K,re,re+o,re+2*o,re+3*o)!==0&&je(`Can't access output tensor data on index ${O}.`);let X=o===4?"i32":"i64",ne=Number(s.getValue(re,X));q=s.getValue(re+o,"*");let le=s.getValue(re+o*2,"*"),_e=Number(s.getValue(re+o*3,X)),Ve=[];for(let Me=0;Me<_e;Me++)Ve.push(Number(s.getValue(le+Me*o,X)));s._OrtFree(le)!==0&&je("Can't free memory for tensor dims.");let it=Ve.reduce((Me,Oe)=>Me*Oe,1);ue=Yr(ne);let Je=g?.outputPreferredLocations[n[O]];if(ue==="string"){if(Je==="gpu-buffer"||Je==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Me=[];for(let Oe=0;Oe<it;Oe++){let Ee=s.getValue(q+Oe*o,"*"),De=s.getValue(q+(Oe+1)*o,"*"),$e=Oe===it-1?void 0:De-Ee;Me.push(s.UTF8ToString(Ee,$e))}te.push([ue,Ve,Me,"cpu"])}else if(Je==="gpu-buffer"&&it>0){let Me=s.jsepGetBuffer;if(!Me)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Oe=Me(q),Ee=Yn(ne,it);if(Ee===void 0||!Sc(ue))throw new Error(`Unsupported data type: ${ue}`);se=!0,te.push([ue,Ve,{gpuBuffer:Oe,download:s.jsepCreateDownloader(Oe,Ee,ue),dispose:()=>{s._OrtReleaseTensor(K)!==0&&je("Can't release tensor.")}},"gpu-buffer"])}else if(Je==="ml-tensor"&&it>0){let Me=s.webnnEnsureTensor,Oe=s.webnnIsGraphInputOutputTypeSupported;if(!Me||!Oe)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Yn(ne,it)===void 0||!kc(ue))throw new Error(`Unsupported data type: ${ue}`);if(!Oe(e,ue,!1))throw new Error(`preferredLocation "ml-tensor" for ${ue} output is not supported by current WebNN Context.`);let Ee=await Me(e,q,ne,Ve,!1);se=!0,te.push([ue,Ve,{mlTensor:Ee,download:s.webnnCreateMLTensorDownloader(q,ue),dispose:()=>{s.webnnReleaseTensorId(q),s._OrtReleaseTensor(K)}},"ml-tensor"])}else if(Je==="ml-tensor-cpu-output"&&it>0){let Me=s.webnnCreateMLTensorDownloader(q,ue)(),Oe=te.length;se=!0,W.push((async()=>{let Ee=[Oe,await Me];return s.webnnReleaseTensorId(q),s._OrtReleaseTensor(K),Ee})()),te.push([ue,Ve,[],"cpu"])}else{let Me=Uo(ue),Oe=new Me(it);new Uint8Array(Oe.buffer,Oe.byteOffset,Oe.byteLength).set(s.HEAPU8.subarray(q,q+Oe.byteLength)),te.push([ue,Ve,Oe,"cpu"])}}finally{s.stackRestore(Y),ue==="string"&&q&&s._free(q),se||s._OrtReleaseTensor(K)}}g&&!_&&(s._OrtClearBoundOutputs(g.handle)!==0&&je("Can't clear bound outputs."),fn.set(e,[c,f,m,g,_,!1]));for(let[O,K]of await Promise.all(W))te[O][2]=K;return gn("wasm ProcessOutputTensor"),te}finally{s.webnnOnRunEnd?.(c),s.stackRestore(T),R.forEach(Q=>s._OrtReleaseTensor(Q)),z.forEach(Q=>s._OrtReleaseTensor(Q)),M.forEach(Q=>s._free(Q)),k!==0&&s._OrtReleaseRunOptions(k),x.forEach(Q=>s._free(Q))}},qc=e=>{let t=rt(),r=fn.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&je("Can't get an profile file name."),t._OrtFree(i)},Hc=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),A_=ee(()=>{"use strict";ur(),$_(),ri(),$c(),hn=()=>!!nt.wasm.proxy&&typeof document<"u",$i=!1,La=!1,Ua=!1,Ao=new Map,jn=(e,t)=>{let r=Ao.get(e);r?r.push(t):Ao.set(e,[t])},Kn=()=>{if($i||!La||Ua||!sr)throw new Error("worker not ready")},Z0=e=>{switch(e.data.type){case"init-wasm":$i=!1,e.data.err?(Ua=!0,ec[1](e.data.err)):(La=!0,ec[0]()),Co&&(URL.revokeObjectURL(Co),Co=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Ao.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},x_=async()=>{if(!La){if($i)throw new Error("multiple calls to 'initWasm()' detected.");if(Ua)throw new Error("previous call to 'initWasm()' failed.");if($i=!0,hn())return new Promise((e,t)=>{sr?.terminate(),vy().then(([r,n])=>{try{sr=n,sr.onerror=a=>t(a),sr.onmessage=Z0,ec=[e,t];let i={type:"init-wasm",in:nt};!i.in.wasm.wasmPaths&&(r||rc)&&(i.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href}),sr.postMessage(i),Co=r}catch(i){t(i)}},t)});try{await xc(nt.wasm),await Uc(nt),La=!0}catch(e){throw Ua=!0,e}finally{$i=!1}}},T_=async e=>{if(hn())return Kn(),new Promise((t,r)=>{jn("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:nt}};sr.postMessage(n)});await Wc(nt,e)},S_=async e=>hn()?(Kn(),new Promise((t,r)=>{jn("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};sr.postMessage(n,[e.buffer])})):Lo(e),k_=async(e,t)=>{if(hn()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Kn(),new Promise((r,n)=>{jn("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),sr.postMessage(i,a)})}else return Fc(e,t)},E_=async e=>{if(hn())return Kn(),new Promise((t,r)=>{jn("release",[t,r]);let n={type:"release",in:e};sr.postMessage(n)});Gc(e)},I_=async(e,t,r,n,i,a)=>{if(hn()){if(r.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return Kn(),new Promise((s,o)=>{jn("run",[s,o]);let u=r,c={type:"run",in:{sessionId:e,inputIndices:t,inputs:u,outputIndices:n,options:a}};sr.postMessage(c,Hc(u))})}else return Vc(e,t,r,n,i,a)},C_=async e=>{if(hn())return Kn(),new Promise((t,r)=>{jn("end-profiling",[t,r]);let n={type:"end-profiling",in:e};sr.postMessage(n)});qc(e)}}),D2=ee(()=>{"use strict";ur(),A_(),ge(),vc(),Sy(),tc=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},X0=e=>{switch(e[3]){case"cpu":return new Er(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Sc(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return Er.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!kc(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return Er.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},O_=class{async fetchModelAndCopyToWasmMemory(e){return S_(await Ec(e))}async loadModel(e,t){Ir();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await k_(r,t),or()}async dispose(){return E_(this.sessionId)}async run(e,t,r){Ir();let n=[],i=[];Object.entries(e).forEach(m=>{let g=m[0],_=m[1],$=this.inputNames.indexOf(g);if($===-1)throw new Error(`invalid input '${g}'`);n.push(_),i.push($)});let a=[],s=[];Object.entries(t).forEach(m=>{let g=m[0],_=m[1],$=this.outputNames.indexOf(g);if($===-1)throw new Error(`invalid output '${g}'`);a.push(_),s.push($)});let o=n.map((m,g)=>tc(m,()=>`input "${this.inputNames[i[g]]}"`)),u=a.map((m,g)=>m?tc(m,()=>`output "${this.outputNames[s[g]]}"`):null),c=await I_(this.sessionId,i,o,s,u,r),f={};for(let m=0;m<c.length;m++)f[this.outputNames[s[m]]]=a[m]??X0(c[m]);return or(),f}startProfiling(){}endProfiling(){C_(this.sessionId)}}}),z_={};ki(z_,{OnnxruntimeWebAssemblyBackend:()=>yc,initializeFlags:()=>gc,wasmBackend:()=>M_});L2=ee(()=>{"use strict";ur(),A_(),D2(),gc=()=>{(typeof nt.wasm.initTimeout!="number"||nt.wasm.initTimeout<0)&&(nt.wasm.initTimeout=0);let e=nt.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),nt.wasm.simd=!1),typeof nt.wasm.proxy!="boolean"&&(nt.wasm.proxy=!1),typeof nt.wasm.trace!="boolean"&&(nt.wasm.trace=!1),typeof nt.wasm.numThreads!="number"||!Number.isInteger(nt.wasm.numThreads)||nt.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)nt.wasm.numThreads=1;else{let t=typeof navigator>"u"?S1("node:os").cpus().length:navigator.hardwareConcurrency;nt.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},yc=class{async init(e){gc(),await x_(),await T_(e)}async createInferenceSessionHandler(e,t){let r=new O_;return await r.loadModel(e,t),r}},M_=new yc});ur();ur();ur();U2="1.24.1",W2=my;{let e=(L2(),Ha(z_)).wasmBackend;Qn("webgpu",e,5),Qn("webnn",e,5),Qn("cpu",e,10),Qn("wasm",e,10)}Object.defineProperty(nt.versions,"web",{value:U2,enumerable:!0});/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */});var rd={};Bp(rd,{InferenceSession:()=>_i,LoraAdapter:()=>Ll,TRACE:()=>co,TRACE_EVENT_BEGIN:()=>ln,TRACE_EVENT_END:()=>dn,TRACE_FUNC_BEGIN:()=>Kr,TRACE_FUNC_END:()=>Zr,Tensor:()=>wr,default:()=>m1,env:()=>tt,registerBackend:()=>Gn});/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Rl=Object.defineProperty,Lv=Object.getOwnPropertyDescriptor,Uv=Object.getOwnPropertyNames,Wv=Object.prototype.hasOwnProperty,Fv=(e=>typeof Lt<"u"?Lt:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof Lt<"u"?Lt:t)[r]}):e)(function(e){if(typeof Lt<"u")return Lt.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),ze=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},Ia=(e,t)=>{for(var r in t)Rl(e,r,{get:t[r],enumerable:!0})},Gv=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Uv(t))!Wv.call(e,i)&&i!==r&&Rl(e,i,{get:()=>t[i],enumerable:!(n=Lv(t,i))||n.enumerable});return e},lo=e=>Gv(Rl({},"__esModule",{value:!0}),e),gi,jr,ol,Gn,ul,ff,hf,Bl=ze(()=>{"use strict";gi=new Map,jr=[],ol=new WeakMap,Gn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=gi.get(e);if(n===void 0)gi.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=jr.indexOf(e);i!==-1&&jr.splice(i,1);for(let a=0;a<jr.length;a++)if(gi.get(jr[a]).priority<=r){jr.splice(a,0,e);return}jr.push(e)}return}throw new TypeError("not a valid backend")},ul=async e=>{let t=gi.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=ol.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),ol.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},ff=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?jr:r,i,a=[],s=new Set;for(let u of n){let c=await ul(u);typeof c=="string"?a.push({name:u,err:c}):(i||(i=c),i===c&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:c}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${c}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,c)=>c==="executionProviders"?o:Reflect.get(u,c)})]},hf=async()=>{let e=[];for(let r of jr){if(typeof gi.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await ul(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),Vv=ze(()=>{"use strict";Bl()}),mf,qv=ze(()=>{"use strict";mf="1.31.1"}),ll,$t,gf=ze(()=>{"use strict";qv(),ll="warning",$t={wasm:{},webgl:{},webgpu:{},versions:{common:mf},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);ll=e}},get logLevel(){return ll}},Object.defineProperty($t,"logLevel",{enumerable:!0})}),tt,Hv=ze(()=>{"use strict";gf(),tt=$t}),co,dl,Kr,Zr,ln,dn,Nl=ze(()=>{"use strict";gf(),co=(e,t)=>{(typeof $t.trace>"u"?!$t.wasm.trace:!$t.trace)||console.timeStamp(`${e}::ORT::${t}`)},dl=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],n=!1;for(let i=0;i<r.length;i++){if(n&&!r[i].includes("TRACE_FUNC")){let a=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(a+=`::${t}`),co("CPU",a);return}r[i].includes("TRACE_FUNC")&&(n=!0)}},Kr=e=>{(typeof $t.trace>"u"?!$t.wasm.trace:!$t.trace)||dl("BEGIN",e)},Zr=e=>{(typeof $t.trace>"u"?!$t.wasm.trace:!$t.trace)||dl("END",e)},ln=e=>{(typeof $t.trace>"u"?!$t.wasm.trace:!$t.trace)||console.time(`ORT::${e}`)},dn=e=>{(typeof $t.trace>"u"?!$t.wasm.trace:!$t.trace)||console.timeEnd(`ORT::${e}`)}}),Pl,yf=ze(()=>{"use strict";Bl(),Nl(),Pl=class wf{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Kr(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await hf(),n=await r.createLoraAdapterHandler(t);return Zr(),new wf(r,n)}async release(){return this.handler.dispose()}}}),bf,_f,jv=ze(()=>{"use strict";bf=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,c;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let f=a*i,m=0,g=f,_=f*2,$=-1;s==="RGBA"?(m=0,g=f,_=f*2,$=f*3):s==="RGB"?(m=0,g=f,_=f*2):s==="RBG"&&(m=0,_=f,g=f*2);for(let S=0;S<a;S++)for(let A=0;A<i;A++){let k=(e.data[m++]-c[0])*u[0],x=(e.data[g++]-c[1])*u[1],R=(e.data[_++]-c[2])*u[2],z=$===-1?255:(e.data[$++]-c[3])*u[3];n.fillStyle="rgba("+k+","+x+","+R+","+z+")",n.fillRect(A,S,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},_f=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,c,f;u===void 0||u.mean===void 0?c=[255,255,255,255]:typeof u.mean=="number"?c=[u.mean,u.mean,u.mean,u.mean]:(c=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(c[3]=u.mean[3])),u===void 0||u.bias===void 0?f=[0,0,0,0]:typeof u.bias=="number"?f=[u.bias,u.bias,u.bias,u.bias]:(f=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(f[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,_=0,$=1,S=2,A=3,k=0,x=m,R=m*2,z=-1;o==="RGBA"?(k=0,x=m,R=m*2,z=m*3):o==="RGB"?(k=0,x=m,R=m*2):o==="RBG"&&(k=0,R=m,x=m*2),n=r.createImageData(i,a);for(let M=0;M<a*i;_+=g,$+=g,S+=g,A+=g,M++)n.data[_]=(e.data[k++]-f[0])*c[0],n.data[$]=(e.data[x++]-f[1])*c[1],n.data[S]=(e.data[R++]-f[2])*c[2],n.data[A]=z===-1?255:(e.data[z++]-f[3])*c[3]}else throw new Error("Can not access image data");return n}}),no,vf,$f,xf,Tf,Sf,Kv=ze(()=>{"use strict";Dl(),no=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*n,f=u==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,_=1,$=2,S=3,A=0,k=c,x=c*2,R=-1;o==="RGB"&&(m=3,g=0,_=1,$=2,S=-1),u==="RGBA"?R=c*3:u==="RBG"?(A=0,x=c,k=c*2):u==="BGR"&&(x=0,k=c,A=c*2);for(let z=0;z<c;z++,g+=m,$+=m,_+=m,S+=m)f[A++]=(e[g]+s[0])/a[0],f[k++]=(e[_]+s[1])/a[1],f[x++]=(e[$]+s[2])/a[2],R!==-1&&S!==-1&&(f[R++]=(e[S]+s[3])/a[3]);return u==="RGBA"?new Xt("float32",f,[1,4,r,n]):new Xt("float32",f,[1,3,r,n])},vf=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=u();f.width=e.width,f.height=e.height;let m=c(f);if(m!=null){let g=e.height,_=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,_=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=_}else o.tensorFormat="RGBA",o.height=g,o.width=_;m.drawImage(e,0,0),s=m.getImageData(0,0,_,g).data}else throw new Error("Can not access image data")}else if(n){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=m,t!==void 0){let g=u();g.width=m,g.height=f;let _=c(g);if(_!=null)_.putImageData(e,0,0),s=_.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=u();f.width=e.width,f.height=e.height;let m=c(f);if(m!=null){let g=e.height,_=e.width;return m.drawImage(e,0,0,_,g),s=m.getImageData(0,0,_,g).data,o.height=g,o.width=_,no(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((f,m)=>{let g=u(),_=c(g);if(!e||!_)return m();let $=new Image;$.crossOrigin="Anonymous",$.src=e,$.onload=()=>{g.width=$.width,g.height=$.height,_.drawImage($,0,0,g.width,g.height);let S=_.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,f(no(S.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return no(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},$f=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Xt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},xf=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Xt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},Tf=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Xt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},Sf=(e,t,r)=>new Xt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Wn,ka,cl,kf,Zv=ze(()=>{"use strict";Wn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),ka=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),cl=!1,kf=()=>{if(!cl){cl=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(Wn.set("int64",BigInt64Array),ka.set(BigInt64Array,"int64")),t&&(Wn.set("uint64",BigUint64Array),ka.set(BigUint64Array,"uint64")),n?(Wn.set("float16",r),ka.set(r,"float16")):Wn.set("float16",Uint16Array)}}}),Ef,If,Xv=ze(()=>{"use strict";Dl(),Ef=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},If=(e,t)=>{switch(e.location){case"cpu":return new Xt(e.type,e.data,t);case"cpu-pinned":return new Xt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Xt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Xt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Xt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Xt,Dl=ze(()=>{"use strict";jv(),Kv(),Zv(),Xv(),Xt=class{constructor(e,t,r){kf();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=Wn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=Wn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=ka.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=Ef(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return vf(e,t)}static fromTexture(e,t){return $f(e,t)}static fromGpuBuffer(e,t){return xf(e,t)}static fromMLTensor(e,t){return Tf(e,t)}static fromPinnedBuffer(e,t,r){return Sf(e,t,r)}toDataURL(e){return bf(this,e)}toImageData(e){return _f(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return If(this,e)}}}),wr,Cf=ze(()=>{"use strict";Dl(),wr=Xt}),Af,Yv=ze(()=>{"use strict";Bl(),yf(),Cf(),Nl(),Af=class Of{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){Kr(),ln("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof wr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof wr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let f of r){if(typeof f!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(f)===-1)throw new RangeError(`'fetches' contains invalid output name: ${f}.`);i[f]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let f=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let _=r[g];(_===null||_ instanceof wr)&&(f=!0,s=!1,i[g]=_)}if(f){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let f of this.inputNames)if(typeof t[f]>"u")throw new Error(`input '${f}' is missing in 'feeds'.`);if(s)for(let f of this.outputNames)i[f]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(f=>{if(!(f instanceof Pl))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(f.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return f.handler})}let u=await this.handler.run(t,i,a,o),c={};for(let f in u)if(Object.hasOwnProperty.call(u,f)){let m=u[f];m instanceof wr?c[f]=m:c[f]=new wr(m.type,m.data,m.dims)}return dn("InferenceSession.run"),Zr(),c}async release(){return this.handler.dispose()}static async create(t,r,n,i){Kr(),ln("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(f,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await ff(s),c=await o.createInferenceSessionHandler(a,u);return dn("InferenceSession.create"),Zr(),new Of(c,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),_i,Qv=ze(()=>{"use strict";Yv(),_i=Af}),Ll,Jv=ze(()=>{"use strict";yf(),Ll=Pl}),e1=ze(()=>{"use strict"}),t1=ze(()=>{"use strict"}),r1=ze(()=>{"use strict"}),n1=ze(()=>{"use strict"}),zf={};Ia(zf,{InferenceSession:()=>_i,LoraAdapter:()=>Ll,TRACE:()=>co,TRACE_EVENT_BEGIN:()=>ln,TRACE_EVENT_END:()=>dn,TRACE_FUNC_BEGIN:()=>Kr,TRACE_FUNC_END:()=>Zr,Tensor:()=>wr,env:()=>tt,registerBackend:()=>Gn});var cn=ze(()=>{"use strict";Vv(),Hv(),Qv(),Jv(),Cf(),e1(),t1(),Nl(),r1(),n1()}),Ul=ze(()=>{"use strict"}),Mf={};Ia(Mf,{default:()=>Rf});var pl,fl,Rf,i1=ze(()=>{"use strict";Xf(),Vn(),Wl(),pl="ort-wasm-proxy-worker",fl=globalThis.self?.name===pl,fl&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":Fl(r.wasm).then(()=>{jl(r).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})})},n=>{postMessage({type:t,err:n})});break;case"init-ep":{let{epName:n,env:i}=r;Kl(i,n).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})});break}case"copy-from":{let{buffer:n}=r,i=ho(n);postMessage({type:t,out:i});break}case"create":{let{model:n,options:i}=r;Zl(n,i).then(a=>{postMessage({type:t,out:a})},a=>{postMessage({type:t,err:a})});break}case"release":Xl(r),postMessage({type:t});break;case"run":{let{sessionId:n,inputIndices:i,inputs:a,outputIndices:s,options:o}=r;Yl(n,i,a,s,new Array(s.length).fill(null),o).then(u=>{u.some(c=>c[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},Jl([...a,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":Ql(r),postMessage({type:t});break;default:}}catch(n){postMessage({type:t,err:n})}}),Rf=fl?null:e=>new Worker(e??Kt,{type:"module",name:pl})}),Bf={};Ia(Bf,{default:()=>Nf});async function Np(e={}){var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&self.name?.startsWith("em-pthread");t.mountExternalData=(d,p)=>{d.startsWith("./")&&(d=d.substring(2)),(t.md||(t.md=new Map)).set(d,p)},t.unmountExternalData=()=>{delete t.md,delete t.af,delete t.$e,delete t.bf},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=()=>{let d=p=>(...y)=>{let w=ft;return y=p(...y),ft!=w?new Promise((I,B)=>{kn={resolve:I,reject:B}}):y};(p=>{for(let y of p)t[y]=d(t[y])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),typeof jsepRunAsync<"u"&&(t._OrtRun=jsepRunAsync(t._OrtRun),t._OrtRunWithBinding=jsepRunAsync(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a?.()};var s,o,u=(d,p)=>{throw p},c=import.meta.url,f="";if(r||n){try{f=new URL(".",c).href}catch{}n&&(o=d=>{var p=new XMLHttpRequest;return p.open("GET",d,!1),p.responseType="arraybuffer",p.send(null),new Uint8Array(p.response)}),s=async d=>{if(P(d))return new Promise((y,w)=>{var I=new XMLHttpRequest;I.open("GET",d,!0),I.responseType="arraybuffer",I.onload=()=>{I.status==200||I.status==0&&I.response?y(I.response):w(I.status)},I.onerror=w,I.send(null)});var p=await fetch(d,{credentials:"same-origin"});if(p.ok)return p.arrayBuffer();throw Error(p.status+" : "+p.url)}}var m,g,_,$,S,A,k=console.log.bind(console),x=console.error.bind(console),R=k,z=x,M=!1,P=d=>d.startsWith("file://");function T(){St.buffer!=Z.buffer&&X()}if(i){let d=function(p){try{var y=p.data,w=y.gd;if(w==="load"){let I=[];self.onmessage=B=>I.push(B),A=()=>{postMessage({gd:"loaded"});for(let B of I)d(B);self.onmessage=d};for(let B of y.Ce)t[B]&&!t[B].proxy||(t[B]=(...L)=>{postMessage({gd:"callHandler",Be:B,args:L})},B=="print"&&(R=t[B]),B=="printErr"&&(z=t[B]));St=y.Ue,X(),g=y.Ve,Ve(),ro()}else if(w==="run"){(function(I){var B=(T(),O)[I+52>>>2>>>0];I=(T(),O)[I+56>>>2>>>0],Bn(B,B-I),l(B)})(y.cd),wa(y.cd,0,0,1,0,0),Jr(),xn(y.cd),V||(Ns(),V=!0);try{kt(y.He,y.rd)}catch(I){if(I!="unwind")throw I}}else y.target!=="setimmediate"&&(w==="checkMailbox"?V&&Lr():w&&(z(`worker: received unknown command ${w}`),z(y)))}catch(I){throw Xs(),I}};var E=d,V=!1;self.onunhandledrejection=p=>{throw p.reason||p},self.onmessage=d}var Z,J,Q,te,W,O,K,Y,re,se,ue,q=!1;function X(){var d=St.buffer;t.HEAP8=Z=new Int8Array(d),Q=new Int16Array(d),t.HEAPU8=J=new Uint8Array(d),te=new Uint16Array(d),t.HEAP32=W=new Int32Array(d),t.HEAPU32=O=new Uint32Array(d),K=new Float32Array(d),Y=new Float64Array(d),re=new BigInt64Array(d),se=new BigUint64Array(d)}function ne(){q=!0,i?A():Hr.ic()}function le(d){throw z(d="Aborted("+d+")"),M=!0,d=new WebAssembly.RuntimeError(d+". Build with -sASSERTIONS for more info."),S?.(d),d}function _e(){return{a:{qa:X_,f:Ii,E:tn,j:ye,p:pt,l:Gt,fa:Br,b:Be,da:_t,hc:Xe,r:oi,ea:Vt,Wa:qt,dc:dr,fc:cr,Xa:pr,Ua:fr,Na:nn,Ta:gt,oa:an,ec:Nr,bc:hr,Va:bn,cc:_n,ab:Ci,Da:jo,Yb:Ko,Wb:Xo,Ca:Qo,O:Jo,K:eu,Xb:tu,ka:uu,Zb:lu,Qa:du,$b:pu,Ga:fu,Ub:hu,Ea:mu,Pa:xn,Za:gu,V:_u,n:Su,c:vn,sb:ku,w:Eu,N:Iu,B:Cu,k:Au,o:Di,tb:Ou,J:zu,T:Mu,g:Ru,u:Bu,m:Nu,i:Pu,Ka:Du,La:Lu,Ma:Uu,Ia:Fi,Ja:Gi,Vb:Vi,cb:Fu,$a:qu,U:Hu,rb:ju,Fa:Ku,_a:Gu,Z:Zu,Ya:Xu,ac:Yu,I:Wu,fb:Qu,$:Gr,pa:li,_b:ji,eb:Ju,db:Ki,nb:ta,A:rs,sa:ns,ra:is,pb:ra,_:as,v:ss,mb:os,lb:us,kb:ls,ob:ds,ib:cs,hb:ps,gb:fs,Ra:ia,Sa:aa,gc:bt,Y:sa,Ha:oa,ma:ua,Oa:la,la:da,Hb:Bv,va:Cv,Ib:Rv,wa:Iv,H:mv,e:ev,s:Q_,x:Y_,D:cv,Kb:Sv,W:Tv,z:iv,xa:kv,ba:Av,ha:xv,Lb:$v,Ba:rv,za:yv,Nb:bv,ya:vv,Ob:wv,ua:Mv,ca:Ev,d:J_,C:nv,q:tv,Gb:Nv,t:sv,y:fv,F:av,G:ov,L:hv,Pb:gv,R:Ov,ia:dv,aa:zv,Rb:lv,Aa:uv,Mb:_v,Qb:pv,h:ms,a:St,bb:Le,Jb:gs,X:ys,M:ws,na:bs,Fb:_s,ja:vs,S:$s,Cb:xs,Db:Ts,xb:Ss,yb:ks,P:Es,zb:Is,Ab:Cs,ta:As,Tb:Os,qb:zs,Q:Ms,jb:Rs,Eb:gr,ub:el,vb:tl,wb:rl,ga:nl,Bb:il,Sb:al}}}async function Ve(){function d(w,I){var B=Hr=w.exports;w={};for(let[L,D]of Object.entries(B))typeof D=="function"?(B=yu(D),w[L]=B):w[L]=D;return Hr=w,Hr=(function(){var L=Hr,D=ie=>Ae=>ie(Ae)>>>0,F=ie=>()=>ie()>>>0;return(L=Object.assign({},L)).jc=D(L.jc),L.Uc=F(L.Uc),L.Wc=D(L.Wc),L.Id=(ie=>(Ae,Re)=>ie(Ae,Re)>>>0)(L.Id),L.Nd=D(L.Nd),L.Od=F(L.Od),L.Sd=D(L.Sd),L})(),Ut.push(Hr.zd),Bs=(w=Hr).jc,Ns=w.kc,t._OrtInit=w.lc,t._OrtGetLastError=w.mc,t._OrtCreateSessionOptions=w.nc,t._OrtAppendExecutionProvider=w.oc,t._OrtGetEpDevices=w.pc,t._OrtEpDevice_EpName=w.qc,t._OrtAppendExecutionProviderV2=w.rc,t._OrtAddFreeDimensionOverride=w.sc,t._OrtAddSessionConfigEntry=w.tc,t._OrtReleaseSessionOptions=w.uc,t._OrtCreateSession=w.vc,t._OrtReleaseSession=w.wc,t._OrtGetInputOutputCount=w.xc,t._OrtGetInputOutputMetadata=w.yc,t._OrtFree=w.zc,t._OrtCreateTensor=w.Ac,t._OrtGetTensorData=w.Bc,t._OrtReleaseTensor=w.Cc,t._OrtCreateLoraAdapter=w.Dc,t._OrtReleaseLoraAdapter=w.Ec,t._OrtCreateRunOptions=w.Fc,t._OrtAddRunConfigEntry=w.Gc,t._OrtRunOptionsAddActiveLoraAdapter=w.Hc,t._OrtReleaseRunOptions=w.Ic,t._OrtCreateBinding=w.Jc,t._OrtBindInput=w.Kc,t._OrtBindOutput=w.Lc,t._OrtClearBoundOutputs=w.Mc,t._OrtReleaseBinding=w.Nc,t._OrtRunWithBinding=w.Oc,t._OrtRun=w.Pc,t._OrtEndProfiling=w.Qc,Ps=t._OrtCreateWebGpuInstance=w.Rc,t._wgpuCreateInstance=w.Sc,pa=t._OrtGetWebGpuDevice=w.Tc,fi=w.Uc,Dt=t._free=w.Vc,qr=t._malloc=w.Wc,Ds=t._wgpuBufferRelease=w.Xc,Ls=w.Yc,Us=w.Zc,Ws=w._c,Fs=w.$c,Gs=w.ad,Vs=w.dd,qs=w.ed,Hs=w.od,js=w.pd,Ks=w.qd,fa=w.sd,ha=w.td,ma=w.ud,ga=w.vd,Mn=w.wd,ya=w.xd,Zs=w.yd,wa=w.Bd,Xs=w.Cd,Ys=w.Dd,Qs=w.Ed,ba=w.Fd,Js=w.Gd,eo=w.Hd,_a=w.Id,ke=w.Jd,Rn=w.Kd,Bn=w.Ld,l=w.Md,h=w.Nd,b=w.Od,v=w.Pd,C=w.Qd,N=w.Rd,U=w.Sd,H=w.Td,ae=w.Ud,oe=w.Vd,we=w.Wd,Pe=w.Xd,He=w.Yd,Qe=w.Zd,yr=w._d,hi=w.$d,to=w.ae,mi=w.be,rp=w.ce,np=w.de,ip=w.ee,ap=w.fe,sp=w.ge,op=w.he,up=w.ie,lp=w.je,dp=w.ke,cp=w.le,pp=w.me,fp=w.oe,hp=w.pe,mp=w.qe,gp=w.re,yp=w.se,wp=w.te,bp=w.ue,_p=w.Ie,vp=w.Je,$p=w.Ke,xp=w.Le,Tp=w.Me,Sp=w.Ne,kp=w.Oe,Ep=w.Pe,Ip=w.Qe,Cp=w.Re,Ap=w.Te,Op=w.vf,zp=w.wf,Mp=w.xf,Rp=w.yf,g=I,Hr}var p,y=_e();return t.instantiateWasm?new Promise(w=>{t.instantiateWasm(y,(I,B)=>{w(d(I,B))})}):i?d(new WebAssembly.Instance(g,_e()),g):(ue??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.asyncify.wasm",f):f+"ort-wasm-simd-threaded.asyncify.wasm":new URL("ort-wasm-simd-threaded.asyncify.wasm",import.meta.url).href,p=await(async function(w){var I=ue;if(!m&&!P(I))try{var B=fetch(I,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(B,w)}catch(L){z(`wasm streaming compile failed: ${L}`),z("falling back to ArrayBuffer instantiation")}return(async function(L,D){try{var F=await(async function(ie){if(!m)try{var Ae=await s(ie);return new Uint8Array(Ae)}catch{}if(ie==ue&&m)ie=new Uint8Array(m);else{if(!o)throw"both async and sync fetching of the wasm failed";ie=o(ie)}return ie})(L);return await WebAssembly.instantiate(F,D)}catch(ie){z(`failed to asynchronously prepare wasm: ${ie}`),le(ie)}})(I,w)})(y),d(p.instance,p.module))}class it{name="ExitStatus";constructor(p){this.message=`Program terminated with exit(${p})`,this.status=p}}var Je=d=>{d.terminate(),d.onmessage=()=>{}},Me=[],Oe=0,Ee=null,De=d=>{ct.length==0&&(Ft(),en(ct[0]));var p=ct.pop();if(!p)return 6;et.push(p),er[d.cd]=p,p.cd=d.cd;var y={gd:"run",He:d.Ge,rd:d.rd,cd:d.cd};return p.postMessage(y,d.we),0},$e=0,xe=(d,p,...y)=>{var w,I=16*y.length,B=b(),L=h(I),D=L>>>3;for(w of y)typeof w=="bigint"?((T(),re)[D++>>>0]=1n,(T(),re)[D++>>>0]=w):((T(),re)[D++>>>0]=0n,(T(),Y)[D++>>>0]=w);return d=Ys(d,0,I,L,p),l(B),d};function Le(d){if(i)return xe(0,1,d);if(_=d,!(0<$e)){for(var p of et)Je(p);for(p of ct)Je(p);ct=[],et=[],er={},M=!0}u(0,new it(d))}function Cr(d){if(i)return xe(1,0,d);bt(d)}var bt=d=>{if(_=d,i)throw Cr(d),"unwind";Le(d)},ct=[],et=[],Ut=[],er={},Wt=d=>{var p=d.cd;delete er[p],ct.push(d),et.splice(et.indexOf(d),1),d.cd=0,Qs(p)};function Jr(){Ut.forEach(d=>d())}var en=d=>new Promise(p=>{d.onmessage=I=>{var B=I.data;if(I=B.gd,B.nd&&B.nd!=fi()){var L=er[B.nd];L?L.postMessage(B,B.we):z(`Internal error! Worker sent a message "${I}" to target pthread ${B.nd}, but that thread no longer exists!`)}else I==="checkMailbox"?Lr():I==="spawnThread"?De(B):I==="cleanupThread"?ht(()=>{Wt(er[B.Se])}):I==="loaded"?(d.loaded=!0,p(d)):B.target==="setimmediate"?d.postMessage(B):I==="uncaughtException"?d.onerror(B.error):I==="callHandler"?t[B.Be](...B.args):I&&z(`worker sent an unknown command ${I}`)},d.onerror=I=>{throw z(`worker sent an error! ${I.filename}:${I.lineno}: ${I.message}`),I};var y,w=[];for(y of[])t.propertyIsEnumerable(y)&&w.push(y);d.postMessage({gd:"load",Ce:w,Ue:St,Ve:g})});function Ft(){var d=new Worker((()=>{let p=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new p("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ct.push(d)}var St,kt=(d,p)=>{$e=0,d=ae(d,p),0<$e?_=d:ba(d)},Ar=[],Nt=0,Ke=d=>-9007199254740992>d||9007199254740992<d?NaN:Number(d);function Ii(d){var p=new Ie(d>>>=0);return(T(),Z)[p.hd+12>>>0]==0&&(tr(p,!0),Nt--),ce(p,!1),Ar.push(p),U(d)}var Ot=0,tn=()=>{ke(0,0);var d=Ar.pop();v(d.Ad),Ot=0};function tr(d,p){p=p?1:0,(T(),Z)[d.hd+12>>>0]=p}function ce(d,p){p=p?1:0,(T(),Z)[d.hd+13>>>0]=p}class Ie{constructor(p){this.Ad=p,this.hd=p-24}}var Ze=d=>{var p=Ot;if(!p)return Rn(0),0;var y=new Ie(p);(T(),O)[y.hd+16>>>2>>>0]=p;var w=(T(),O)[y.hd+4>>>2>>>0];if(!w)return Rn(0),p;for(var I of d){if(I===0||I===w)break;if(N(I,w,y.hd+16))return Rn(I),p}return Rn(w),p};function ye(){return Ze([])}function pt(d){return Ze([d>>>0])}function Gt(d,p,y,w){return Ze([d>>>0,p>>>0,y>>>0,w>>>0])}var Br=()=>{var d=Ar.pop();d||le("no exception to throw");var p=d.Ad;throw(T(),Z)[d.hd+13>>>0]==0&&(Ar.push(d),ce(d,!0),tr(d,!1),Nt++),C(p),Ot=p};function Be(d,p,y){var w=new Ie(d>>>=0);throw p>>>=0,y>>>=0,(T(),O)[w.hd+16>>>2>>>0]=0,(T(),O)[w.hd+4>>>2>>>0]=p,(T(),O)[w.hd+8>>>2>>>0]=y,C(d),Nt++,Ot=d}var _t=()=>Nt;function Or(d,p,y,w){return i?xe(2,1,d,p,y,w):Xe(d,p,y,w)}function Xe(d,p,y,w){if(d>>>=0,p>>>=0,y>>>=0,w>>>=0,!globalThis.SharedArrayBuffer)return 6;var I=[];return i&&I.length===0?Or(d,p,y,w):(d={Ge:y,cd:d,rd:w,we:I},i?(d.gd="spawnThread",postMessage(d,I),0):De(d))}function oi(d){throw Ot||=d>>>0,Ot}var lr=globalThis.TextDecoder&&new TextDecoder,rn=(d,p,y,w)=>{if(y=p+y,w)return y;for(;d[p]&&!(p>=y);)++p;return p},ot=(d,p=0,y,w)=>{if(16<(y=rn(d,p>>>=0,y,w))-p&&d.buffer&&lr)return lr.decode(d.buffer instanceof ArrayBuffer?d.subarray(p,y):d.slice(p,y));for(w="";p<y;){var I=d[p++];if(128&I){var B=63&d[p++];if((224&I)==192)w+=String.fromCharCode((31&I)<<6|B);else{var L=63&d[p++];65536>(I=(240&I)==224?(15&I)<<12|B<<6|L:(7&I)<<18|B<<12|L<<6|63&d[p++])?w+=String.fromCharCode(I):(I-=65536,w+=String.fromCharCode(55296|I>>10,56320|1023&I))}}else w+=String.fromCharCode(I)}return w},Ne=(d,p,y)=>(d>>>=0)?ot((T(),J),d,p,y):"";function Vt(d,p,y){return i?xe(3,1,d,p,y):0}function qt(d,p){if(i)return xe(4,1,d,p)}function dr(d,p){if(i)return xe(5,1,d,p)}function cr(d,p,y){if(i)return xe(6,1,d,p,y)}function pr(d,p,y){return i?xe(7,1,d,p,y):0}function fr(d,p){if(i)return xe(8,1,d,p)}function nn(d,p,y){if(i)return xe(9,1,d,p,y)}function gt(d,p,y,w){if(i)return xe(10,1,d,p,y,w)}function an(d,p,y,w){if(i)return xe(11,1,d,p,y,w)}function Nr(d,p,y,w){if(i)return xe(12,1,d,p,y,w)}function hr(d){if(i)return xe(13,1,d)}function bn(d,p){if(i)return xe(14,1,d,p)}function _n(d,p,y){if(i)return xe(15,1,d,p,y)}var Ci=()=>le(""),ut=d=>{d>>>=0;for(var p="";;){var y=(T(),J)[d++>>>0];if(!y)return p;p+=String.fromCharCode(y)}},Pr={},Dr={},Ai={},Ht=class extends Error{constructor(d){super(d),this.name="BindingError"}};function yt(d,p,y={}){return(function(w,I,B={}){var L=I.name;if(!w)throw new Ht(`type "${L}" must have a positive integer typeid pointer`);if(Dr.hasOwnProperty(w)){if(B.De)return;throw new Ht(`Cannot register type '${L}' twice`)}Dr[w]=I,delete Ai[w],Pr.hasOwnProperty(w)&&(I=Pr[w],delete Pr[w],I.forEach(D=>D()))})(d,p,y)}var Oi=(d,p,y)=>{switch(p){case 1:return y?w=>(T(),Z)[w>>>0]:w=>(T(),J)[w>>>0];case 2:return y?w=>(T(),Q)[w>>>1>>>0]:w=>(T(),te)[w>>>1>>>0];case 4:return y?w=>(T(),W)[w>>>2>>>0]:w=>(T(),O)[w>>>2>>>0];case 8:return y?w=>(T(),re)[w>>>3>>>0]:w=>(T(),se)[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${p}): ${d}`)}};function jo(d,p,y,w,I){d>>>=0,y>>>=0,p=ut(p>>>0);let B=L=>L;if(w=w===0n){let L=8*y;B=D=>BigInt.asUintN(L,D),I=B(I)}yt(d,{name:p,bd:B,kd:(L,D)=>(typeof D=="number"&&(D=BigInt(D)),D),jd:Oi(p,y,!w),ld:null})}function Ko(d,p,y,w){yt(d>>>=0,{name:p=ut(p>>>0),bd:function(I){return!!I},kd:function(I,B){return B?y:w},jd:function(I){return this.bd((T(),J)[I>>>0])},ld:null})}var zi=[],zt=[0,1,,1,null,1,!0,1,!1,1];function vn(d){9<(d>>>=0)&&--zt[d+1]===0&&(zt[d]=void 0,zi.push(d))}var at=d=>{if(!d)throw new Ht(`Cannot use deleted val. handle = ${d}`);return zt[d]},lt=d=>{switch(d){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let p=zi.pop()||zt.length;return zt[p]=d,zt[p+1]=1,p}};function $n(d){return this.bd((T(),O)[d>>>2>>>0])}var Zo={name:"emscripten::val",bd:d=>{var p=at(d);return vn(d),p},kd:(d,p)=>lt(p),jd:$n,ld:null};function Xo(d){return yt(d>>>0,Zo)}var Yo=(d,p)=>{switch(p){case 4:return function(y){return this.bd((T(),K)[y>>>2>>>0])};case 8:return function(y){return this.bd((T(),Y)[y>>>3>>>0])};default:throw new TypeError(`invalid float width (${p}): ${d}`)}};function Qo(d,p,y){y>>>=0,yt(d>>>=0,{name:p=ut(p>>>0),bd:w=>w,kd:(w,I)=>I,jd:Yo(p,y),ld:null})}function Jo(d,p,y,w,I){d>>>=0,y>>>=0,p=ut(p>>>0);let B=D=>D;if(w===0){var L=32-8*y;B=D=>D<<L>>>L,I=B(I)}yt(d,{name:p,bd:B,kd:(D,F)=>F,jd:Oi(p,y,w!==0),ld:null})}function eu(d,p,y){function w(B){var L=(T(),O)[B>>>2>>>0];return B=(T(),O)[B+4>>>2>>>0],new I((T(),Z).buffer,B,L)}var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][p];yt(d>>>=0,{name:y=ut(y>>>0),bd:w,jd:w},{De:!0})}var vt=(d,p,y)=>{var w=(T(),J);if(p>>>=0,0<y){var I=p;y=p+y-1;for(var B=0;B<d.length;++B){var L=d.codePointAt(B);if(127>=L){if(p>=y)break;w[p++>>>0]=L}else if(2047>=L){if(p+1>=y)break;w[p++>>>0]=192|L>>6,w[p++>>>0]=128|63&L}else if(65535>=L){if(p+2>=y)break;w[p++>>>0]=224|L>>12,w[p++>>>0]=128|L>>6&63,w[p++>>>0]=128|63&L}else{if(p+3>=y)break;w[p++>>>0]=240|L>>18,w[p++>>>0]=128|L>>12&63,w[p++>>>0]=128|L>>6&63,w[p++>>>0]=128|63&L,B++}}w[p>>>0]=0,d=p-I}else d=0;return d},Pt=d=>{for(var p=0,y=0;y<d.length;++y){var w=d.charCodeAt(y);127>=w?p++:2047>=w?p+=2:55296<=w&&57343>=w?(p+=4,++y):p+=3}return p};function tu(d,p){yt(d>>>=0,{name:p=ut(p>>>0),bd(y){var w=(T(),O)[y>>>2>>>0];return w=Ne(y+4,w,!0),Dt(y),w},kd(y,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var I=typeof w=="string";if(!(I||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1))throw new Ht("Cannot pass non-string to std::string");var B=I?Pt(w):w.length,L=qr(4+B+1),D=L+4;return(T(),O)[L>>>2>>>0]=B,I?vt(w,D,B+1):(T(),J).set(w,D>>>0),y!==null&&y.push(Dt,L),L},jd:$n,ld(y){Dt(y)}})}var Mi=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ru=(d,p,y)=>{if(d>>>=1,16<(p=rn((T(),te),d,p/2,y))-d&&Mi)return Mi.decode((T(),te).slice(d,p));for(y="";d<p;++d){var w=(T(),te)[d>>>0];y+=String.fromCharCode(w)}return y},nu=(d,p,y)=>{if(y??=2147483647,2>y)return 0;var w=p;y=(y-=2)<2*d.length?y/2:d.length;for(var I=0;I<y;++I){var B=d.charCodeAt(I);(T(),Q)[p>>>1>>>0]=B,p+=2}return(T(),Q)[p>>>1>>>0]=0,p-w},iu=d=>2*d.length,au=(d,p,y)=>{var w="";d>>>=2;for(var I=0;!(I>=p/4);I++){var B=(T(),O)[d+I>>>0];if(!B&&!y)break;w+=String.fromCodePoint(B)}return w},su=(d,p,y)=>{if(p>>>=0,y??=2147483647,4>y)return 0;var w=p;y=w+y-4;for(var I=0;I<d.length;++I){var B=d.codePointAt(I);if(65535<B&&I++,(T(),W)[p>>>2>>>0]=B,(p+=4)+4>y)break}return(T(),W)[p>>>2>>>0]=0,p-w},ou=d=>{for(var p=0,y=0;y<d.length;++y)65535<d.codePointAt(y)&&y++,p+=4;return p};function uu(d,p,y){if(d>>>=0,p>>>=0,y=ut(y>>>=0),p===2)var w=ru,I=nu,B=iu;else w=au,I=su,B=ou;yt(d,{name:y,bd:L=>{var D=(T(),O)[L>>>2>>>0];return D=w(L+4,D*p,!0),Dt(L),D},kd:(L,D)=>{if(typeof D!="string")throw new Ht(`Cannot pass non-string to C++ string type ${y}`);var F=B(D),ie=qr(4+F+p);return(T(),O)[ie>>>2>>>0]=F/p,I(D,ie+4,F+p),L!==null&&L.push(Dt,ie),ie},jd:$n,ld(L){Dt(L)}})}function lu(d,p){yt(d>>>=0,{Ee:!0,name:p=ut(p>>>0),bd:()=>{},kd:()=>{}})}function du(d){wa(d>>>0,!n,1,!r,131072,!1),Jr()}var ht=d=>{if(!M)try{if(d(),!(0<$e))try{i?fi()&&ba(_):bt(_)}catch(p){p instanceof it||p=="unwind"||u(0,p)}}catch(p){p instanceof it||p=="unwind"||u(0,p)}},cu=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function xn(d){d>>>=0,cu||(Atomics.waitAsync((T(),W),d>>>2,d).value.then(Lr),d+=128,Atomics.store((T(),W),d>>>2,1))}var Lr=()=>ht(()=>{var d=fi();d&&(xn(d),eo())});function pu(d,p){(d>>>=0)==p>>>0?setTimeout(Lr):i?postMessage({nd:d,gd:"checkMailbox"}):(d=er[d])&&d.postMessage({gd:"checkMailbox"})}var Tn=[];function fu(d,p,y,w,I){for(p>>>=0,I>>>=0,Tn.length=0,y=I>>>3,w=I+w>>>3;y<w;){var B;B=(T(),re)[y++>>>0]?(T(),re)[y++>>>0]:(T(),Y)[y++>>>0],Tn.push(B)}return(p?sl[p]:Z_[d])(...Tn)}var hu=()=>{$e=0};function mu(d){d>>>=0,i?postMessage({gd:"cleanupThread",Se:d}):Wt(er[d])}function gu(d){}var Ur=d=>{try{d()}catch(p){le(p)}};function yu(d){var p=(...y)=>{Wr.push(d);try{return d(...y)}finally{M||(Wr.pop(),ft&&Et===1&&Wr.length===0&&(Et=0,$e+=1,Ur(zp),typeof Fibers<"u"&&Fibers.df()))}};return Ni.set(d,p),p}var Et=0,ft=null,Ri=0,Wr=[],Sn=new Map,Bi=new Map,Ni=new Map,wu=0,kn=null,bu=[],Pi=d=>(function(p){if(!M){if(Et===0){var y=!1,w=!1;p((I=0)=>{if(!M&&(Ri=I,y=!0,w)){Et=2,Ur(()=>Mp(ft)),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.resume(),I=!1;try{var B=(function(){var F=(T(),W)[ft+8>>>2>>>0];return F=Bi.get(F),F=Ni.get(F),--$e,F()})()}catch(F){B=F,I=!0}var L=!1;if(!ft){var D=kn;D&&(kn=null,(I?D.reject:D.resolve)(B),L=!0)}if(I&&!L)throw B}}),w=!0,y||(Et=1,ft=(function(){var I=qr(65548),B=I+12;if((T(),O)[I>>>2>>>0]=B,(T(),O)[I+4>>>2>>>0]=B+65536,B=Wr[0],!Sn.has(B)){var L=wu++;Sn.set(B,L),Bi.set(L,B)}return B=Sn.get(B),(T(),W)[I+8>>>2>>>0]=B,I})(),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.pause(),Ur(()=>Op(ft)))}else Et===2?(Et=0,Ur(Rp),Dt(ft),ft=null,bu.forEach(ht)):le(`invalid state: ${Et}`);return Ri}})(p=>{d().then(p)});function _u(d){return d>>>=0,Pi(async()=>{var p=await at(d);return lt(p)})}var En=[],vu=d=>{var p=En.length;return En.push(d),p},$u=(d,p)=>{for(var y=Array(d),w=0;w<d;++w){var I=w,B=(T(),O)[p+4*w>>>2>>>0],L=Dr[B];if(L===void 0)throw d=`parameter ${w}`,B=Bs(B),p=ut(B),Dt(B),new Ht(`${d} has unknown type ${p}`);y[I]=L}return y},xu=(d,p,y)=>{var w=[];return d=d(w,y),w.length&&((T(),O)[p>>>2>>>0]=lt(w)),d},Tu={},Fr=d=>{var p=Tu[d];return p===void 0?ut(d):p};function Su(d,p,y){var[w,...I]=$u(d,p>>>0);p=w.kd.bind(w);var B=I.map(F=>F.jd.bind(F));d--;var L={toValue:at};switch(d=B.map((F,ie)=>{var Ae=`argFromPtr${ie}`;return L[Ae]=F,`${Ae}(args${ie?"+"+8*ie:""})`}),y){case 0:var D="toValue(handle)";break;case 2:D="new (toValue(handle))";break;case 3:D="";break;case 1:L.getStringOrSymbol=Fr,D="toValue(handle)[getStringOrSymbol(methodName)]"}return D+=`(${d})`,w.Ee||(L.toReturnWire=p,L.emval_returnValue=xu,D=`return emval_returnValue(toReturnWire, destructorsRef, ${D})`),D=`return function (handle, methodName, destructorsRef, args) {
  ${D}
  }`,y=new Function(Object.keys(L),D)(...Object.values(L)),D=`methodCaller<(${I.map(F=>F.name)}) => ${w.name}>`,vu(Object.defineProperty(y,"name",{value:D}))}function ku(d,p){return p>>>=0,(d=at(d>>>0))==at(p)}function Eu(d){return(d>>>=0)?(d=Fr(d),lt(globalThis[d])):lt(globalThis)}function Iu(d){return d=Fr(d>>>0),lt(t[d])}function Cu(d,p){return p>>>=0,d=at(d>>>0),p=at(p),lt(d[p])}function Au(d){9<(d>>>=0)&&(zt[d+1]+=1)}function Di(d,p,y,w,I){return En[d>>>0](p>>>0,y>>>0,w>>>0,I>>>0)}function Ou(d,p,y,w,I){return Di(d>>>0,p>>>0,y>>>0,w>>>0,I>>>0)}function zu(){return lt([])}function Mu(d){d=at(d>>>0);for(var p=Array(d.length),y=0;y<d.length;y++)p[y]=d[y];return lt(p)}function Ru(d){return lt(Fr(d>>>0))}function Bu(){return lt({})}function Nu(d){for(var p=at(d>>>=0);p.length;){var y=p.pop();p.pop()(y)}vn(d)}function Pu(d,p,y){p>>>=0,y>>>=0,d=at(d>>>0),p=at(p),y=at(y),d[p]=y}function Du(d,p){d=Ke(d),p>>>=0,d=new Date(1e3*d),(T(),W)[p>>>2>>>0]=d.getUTCSeconds(),(T(),W)[p+4>>>2>>>0]=d.getUTCMinutes(),(T(),W)[p+8>>>2>>>0]=d.getUTCHours(),(T(),W)[p+12>>>2>>>0]=d.getUTCDate(),(T(),W)[p+16>>>2>>>0]=d.getUTCMonth(),(T(),W)[p+20>>>2>>>0]=d.getUTCFullYear()-1900,(T(),W)[p+24>>>2>>>0]=d.getUTCDay(),d=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(T(),W)[p+28>>>2>>>0]=d}var Li=d=>d%4==0&&(d%100!=0||d%400==0),Ui=[0,31,60,91,121,152,182,213,244,274,305,335],Wi=[0,31,59,90,120,151,181,212,243,273,304,334];function Lu(d,p){d=Ke(d),p>>>=0,d=new Date(1e3*d),(T(),W)[p>>>2>>>0]=d.getSeconds(),(T(),W)[p+4>>>2>>>0]=d.getMinutes(),(T(),W)[p+8>>>2>>>0]=d.getHours(),(T(),W)[p+12>>>2>>>0]=d.getDate(),(T(),W)[p+16>>>2>>>0]=d.getMonth(),(T(),W)[p+20>>>2>>>0]=d.getFullYear()-1900,(T(),W)[p+24>>>2>>>0]=d.getDay();var y=(Li(d.getFullYear())?Ui:Wi)[d.getMonth()]+d.getDate()-1|0;(T(),W)[p+28>>>2>>>0]=y,(T(),W)[p+36>>>2>>>0]=-60*d.getTimezoneOffset(),y=new Date(d.getFullYear(),6,1).getTimezoneOffset();var w=new Date(d.getFullYear(),0,1).getTimezoneOffset();d=0|(y!=w&&d.getTimezoneOffset()==Math.min(w,y)),(T(),W)[p+32>>>2>>>0]=d}function Uu(d){d>>>=0;var p=new Date((T(),W)[d+20>>>2>>>0]+1900,(T(),W)[d+16>>>2>>>0],(T(),W)[d+12>>>2>>>0],(T(),W)[d+8>>>2>>>0],(T(),W)[d+4>>>2>>>0],(T(),W)[d>>>2>>>0],0),y=(T(),W)[d+32>>>2>>>0],w=p.getTimezoneOffset(),I=new Date(p.getFullYear(),6,1).getTimezoneOffset(),B=new Date(p.getFullYear(),0,1).getTimezoneOffset(),L=Math.min(B,I);return 0>y?(T(),W)[d+32>>>2>>>0]=+(I!=B&&L==w):0<y!=(L==w)&&(I=Math.max(B,I),p.setTime(p.getTime()+6e4*((0<y?L:I)-w))),(T(),W)[d+24>>>2>>>0]=p.getDay(),y=(Li(p.getFullYear())?Ui:Wi)[p.getMonth()]+p.getDate()-1|0,(T(),W)[d+28>>>2>>>0]=y,(T(),W)[d>>>2>>>0]=p.getSeconds(),(T(),W)[d+4>>>2>>>0]=p.getMinutes(),(T(),W)[d+8>>>2>>>0]=p.getHours(),(T(),W)[d+12>>>2>>>0]=p.getDate(),(T(),W)[d+16>>>2>>>0]=p.getMonth(),(T(),W)[d+20>>>2>>>0]=p.getYear(),d=p.getTime(),BigInt(isNaN(d)?-1:d/1e3)}function Fi(d,p,y,w,I,B,L){return i?xe(16,1,d,p,y,w,I,B,L):-52}function Gi(d,p,y,w,I,B){if(i)return xe(17,1,d,p,y,w,I,B)}var mr={},Wu=()=>performance.timeOrigin+performance.now();function Vi(d,p){if(i)return xe(18,1,d,p);if(mr[d]&&(clearTimeout(mr[d].id),delete mr[d]),!p)return 0;var y=setTimeout(()=>{delete mr[d],ht(()=>Js(d,performance.timeOrigin+performance.now()))},p);return mr[d]={id:y,cf:p},0}function Fu(d,p,y,w){d>>>=0,p>>>=0,y>>>=0,w>>>=0;var I=new Date().getFullYear(),B=new Date(I,0,1).getTimezoneOffset();I=new Date(I,6,1).getTimezoneOffset();var L=Math.max(B,I);(T(),O)[d>>>2>>>0]=60*L,(T(),W)[p>>>2>>>0]=+(B!=I),d=(p=D=>{var F=Math.abs(D);return`UTC${0<=D?"-":"+"}${String(Math.floor(F/60)).padStart(2,"0")}${String(F%60).padStart(2,"0")}`})(B),p=p(I),I<B?(vt(d,y,17),vt(p,w,17)):(vt(d,w,17),vt(p,y,17))}var Gu=()=>Date.now(),Vu=1;function qu(d,p,y){if(y>>>=0,!(0<=d&&3>=d))return 28;if(d===0)d=Date.now();else{if(!Vu)return 52;d=performance.timeOrigin+performance.now()}return d=Math.round(1e6*d),(T(),re)[y>>>3>>>0]=BigInt(d),0}var In=[],qi=(d,p)=>{In.length=0;for(var y;y=(T(),J)[d++>>>0];){var w=y!=105;p+=(w&=y!=112)&&p%8?4:0,In.push(y==112?(T(),O)[p>>>2>>>0]:y==106?(T(),re)[p>>>3>>>0]:y==105?(T(),W)[p>>>2>>>0]:(T(),Y)[p>>>3>>>0]),p+=w?8:4}return In};function Hu(d,p,y){return d>>>=0,p=qi(p>>>0,y>>>0),sl[d](...p)}function ju(d,p,y){return d>>>=0,p=qi(p>>>0,y>>>0),sl[d](...p)}var Ku=()=>{};function Zu(d,p){return z(Ne(d>>>0,p>>>0))}var Xu=()=>{throw $e+=1,"unwind"};function Yu(){return 4294901760}var Qu=()=>1,Gr=()=>navigator.hardwareConcurrency,rr={},Hi=d=>{var p=Pt(d)+1,y=qr(p);return y&&vt(d,y,p),y},ui=d=>{var p;return(p=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(d))?+p[1]:(p=/:(\d+):\d+(?:\)|$)/.exec(d))?2147483648|+p[1]:0},Cn=d=>{for(var p of d)(d=ui(p))&&(rr[d]=p)};function Ju(){var d=Error().stack.toString().split(`
`);return d[0]=="Error"&&d.shift(),Cn(d),rr.ne=ui(d[3]),rr.Fe=d,rr.ne}function li(d){if(!(d=rr[d>>>0]))return 0;var p;if(p=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(d))d=p[1];else if(p=/^\s+at (.*) \(.*\)$/.exec(d))d=p[1];else{if(!(p=/^(.+?)@/.exec(d)))return 0;d=p[1]}return Dt(li.ve??0),li.ve=Hi(d),li.ve}function ji(d){d>>>=0;var p=(T(),J).length;if(d<=p||4294901760<d)return!1;for(var y=1;4>=y;y*=2){var w=p*(1+.2/y);w=Math.min(w,d+100663296);e:{w=(Math.min(4294901760,65536*Math.ceil(Math.max(d,w)/65536))-St.buffer.byteLength+65535)/65536|0;try{St.grow(w),X();var I=1;break e}catch{}I=void 0}if(I)return!0}return!1}function Ki(d,p,y){if(d>>>=0,p>>>=0,rr.ne==d)var w=rr.Fe;else(w=Error().stack.toString().split(`
`))[0]=="Error"&&w.shift(),Cn(w);for(var I=3;w[I]&&ui(w[I])!=d;)++I;for(d=0;d<y&&w[d+I];++d)(T(),W)[p+4*d>>>2>>>0]=ui(w[d+I]);return d}var jt=d=>{var p=Pt(d)+1,y=h(p);return vt(d,y,p),y},Vr=d=>(T(),O)[d>>>2>>>0]+4294967296*(T(),W)[d+4>>>2>>>0],mt=[],Zi=(d,p)=>{mt[d>>>0]=p},nr=[],An=[],sn=(d,p)=>{An[d]=new Promise(y=>p.finally(()=>y(d)))},he=d=>{if(d)return mt[d>>>0]},Xi=(d,p)=>{for(d=(T(),O)[d>>>2>>>0];d;d=(T(),O)[d>>>2>>>0])p[(T(),W)[d+4>>>2>>>0]](d)},On=(d,p,y)=>{(T(),O)[d>>>2>>>0]=p,(T(),O)[d+4>>>2>>>0]=y},Yi=d=>{var p=(T(),O)[d>>>2>>>0];return d=(T(),O)[d+4>>>2>>>0],Ne(p,d)},It=d=>{var p=(T(),O)[d>>>2>>>0];return d=(T(),O)[d+4>>>2>>>0],p?Ne(p,d):d===0?"":void 0},ir=d=>{var p=It(d+4),y=(y=(T(),O)[d+12>>>2>>>0])?he(y):"auto";if(d+=16){var w=he((T(),O)[d+4>>>2>>>0]),I=(T(),O)[d+16>>>2>>>0],B=(T(),O)[d+20>>>2>>>0];if(I){for(var L={},D=0;D<I;++D){var F=B+24*D;L[Yi(F+4)]=(T(),Y)[F+16>>>3>>>0]}I=L}else I=void 0;d={module:w,constants:I,entryPoint:It(d+8)}}else d=void 0;return{label:p,layout:y,compute:d}},on=(d,p)=>{function y(B,L,D,F=0){B=d[B]??F,(T(),O)[L+D>>>2>>>0]=B}function w(B,L,D,F=0){L+=D,B=d[B]??F,(T(),O)[L>>>2>>>0]=B,F=(T(),O)[L>>>2>>>0],(T(),O)[L+4>>>2>>>0]=(B-F)/4294967296}var I=(T(),O)[p>>>2>>>0];y("maxTextureDimension1D",p,4),y("maxTextureDimension2D",p,8),y("maxTextureDimension3D",p,12),y("maxTextureArrayLayers",p,16),y("maxBindGroups",p,20),y("maxBindGroupsPlusVertexBuffers",p,24),y("maxBindingsPerBindGroup",p,28),y("maxDynamicUniformBuffersPerPipelineLayout",p,32),y("maxDynamicStorageBuffersPerPipelineLayout",p,36),y("maxSampledTexturesPerShaderStage",p,40),y("maxSamplersPerShaderStage",p,44),y("maxStorageBuffersPerShaderStage",p,48),y("maxStorageTexturesPerShaderStage",p,52),y("maxUniformBuffersPerShaderStage",p,56),y("minUniformBufferOffsetAlignment",p,80),y("minStorageBufferOffsetAlignment",p,84),w("maxUniformBufferBindingSize",p,64),w("maxStorageBufferBindingSize",p,72),y("maxVertexBuffers",p,88),w("maxBufferSize",p,96),y("maxVertexAttributes",p,104),y("maxVertexBufferArrayStride",p,108),y("maxInterStageShaderVariables",p,112),y("maxColorAttachments",p,116),y("maxColorAttachmentBytesPerSample",p,120),y("maxComputeWorkgroupStorageSize",p,124),y("maxComputeInvocationsPerWorkgroup",p,128),y("maxComputeWorkgroupSizeX",p,132),y("maxComputeWorkgroupSizeY",p,136),y("maxComputeWorkgroupSizeZ",p,140),y("maxComputeWorkgroupsPerDimension",p,144),y("maxImmediateSize",p,148),I!==0&&(T(),y("maxStorageBuffersInVertexStage",I,8,d.maxStorageBuffersPerShaderStage),y("maxStorageBuffersInFragmentStage",I,16,d.maxStorageBuffersPerShaderStage),y("maxStorageTexturesInVertexStage",I,12,d.maxStorageTexturesPerShaderStage),y("maxStorageTexturesInFragmentStage",I,20,d.maxStorageTexturesPerShaderStage))},Qi=(d,p)=>{(T(),O)[p+52>>>2>>>0]=d.subgroupMinSize,(T(),O)[p+56>>>2>>>0]=d.subgroupMaxSize;var y=Hi(d.vendor+d.architecture+d.device+d.description),w=Pt(d.vendor);On(p+4,y,w),y+=w,w=Pt(d.architecture),On(p+12,y,w),y+=w,w=Pt(d.device),On(p+20,y,w),y+=w,w=Pt(d.description),On(p+28,y,w),y+=w,(T(),W)[p+36>>>2>>>0]=2,y=d.isFallbackAdapter?3:4,(T(),W)[p+40>>>2>>>0]=y,(T(),O)[p+44>>>2>>>0]=0,(T(),O)[p+48>>>2>>>0]=0,Xi(p,{327739:I=>{let B=0,L=0;if(d.subgroupMatrixConfigs){B=d.subgroupMatrixConfigs.length,L=qr(20*B);for(let[D,F]of d.subgroupMatrixConfigs.entries()){let ie=L+20*D,Ae=Ji.indexOf(F.componentType),Re=Ji.indexOf(F.resultComponentType);(T(),W)[ie>>>2>>>0]=Ae,(T(),W)[ie+4>>>2>>>0]=Re,(T(),O)[ie+8>>>2>>>0]=F.M,(T(),O)[ie+12>>>2>>>0]=F.N,(T(),O)[ie+16>>>2>>>0]=F.K}}(T(),O)[I+12>>>2>>>0]=L,(T(),O)[I+8>>>2>>>0]=B}})},Xa=[,,"uniform","storage","read-only-storage"],Ya=[,"validation","out-of-memory","internal"],Qa=[,"compatibility","core"],di={1:"core-features-and-limits",2:"depth-clip-control",3:"depth32float-stencil8",4:"texture-compression-bc",5:"texture-compression-bc-sliced-3d",6:"texture-compression-etc2",7:"texture-compression-astc",8:"texture-compression-astc-sliced-3d",9:"timestamp-query",10:"indirect-first-instance",11:"shader-f16",12:"rg11b10ufloat-renderable",13:"bgra8unorm-storage",14:"float32-filterable",15:"float32-blendable",16:"clip-distances",17:"dual-source-blending",18:"subgroups",19:"texture-formats-tier1",20:"texture-formats-tier2",21:"primitive-index",22:"texture-component-swizzle",23:"subgroup-size-control",327692:"chromium-experimental-unorm16-texture-formats",327729:"chromium-experimental-multi-draw-indirect",327732:"chromium-experimental-subgroup-matrix"},Ja=[,"low-power","high-performance"],es=[,"occlusion","timestamp"],Ce=[,,"filtering","non-filtering","comparison"],zn=[,,"write-only","read-only","read-write"],Ji=[,"f32","f16","u32","i32","u8","i8"],Te=[,"r8unorm","r8snorm","r8uint","r8sint","r16unorm","r16snorm","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32float","r32uint","r32sint","rg16unorm","rg16snorm","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rgb9e5ufloat","rg32float","rg32uint","rg32sint","rgba16unorm","rgba16snorm","rgba16uint","rgba16sint","rgba16float","rgba32float","rgba32uint","rgba32sint","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],ea=[,,"float","unfilterable-float","depth","sint","uint"],Se=[,"1d","2d","2d-array","cube","cube-array","3d"],ts={undefined:1,unknown:1,destroyed:2};function ta(d,p,y,w,I,B){p=Ke(p),y=Ke(y),w>>>=0,I>>>=0,B>>>=0;var L=he(d>>>0);if(d={},B){var D=(T(),O)[B+12>>>2>>>0];if(D){var F=(T(),O)[B+16>>>2>>>0];d.requiredFeatures=Array.from((T(),O).subarray(F>>>2>>>0,F+4*D>>>2>>>0),de=>di[de])}if(D=(T(),O)[B+20>>>2>>>0]){let de=function(Mt,Ct,Nn,Pn=!1){Ct+=Nn,(Ct=(T(),O)[Ct>>>2>>>0])==4294967295||Pn&&Ct==0||(Re[Mt]=Ct)},Ye=function(Mt,Ct,Nn){Ct+=Nn,Nn=(T(),O)[Ct>>>2>>>0];var Pn=(T(),O)[Ct+4>>>2>>>0];Nn==4294967295&&Pn==4294967295||(Re[Mt]=Vr(Ct))};var ie=de,Ae=Ye;F=(T(),O)[D>>>2>>>0];var Re={};de("maxTextureDimension1D",D,4),de("maxTextureDimension2D",D,8),de("maxTextureDimension3D",D,12),de("maxTextureArrayLayers",D,16),de("maxBindGroups",D,20),de("maxBindGroupsPlusVertexBuffers",D,24),de("maxBindingsPerBindGroup",D,28),de("maxDynamicUniformBuffersPerPipelineLayout",D,32),de("maxDynamicStorageBuffersPerPipelineLayout",D,36),de("maxSampledTexturesPerShaderStage",D,40),de("maxSamplersPerShaderStage",D,44),de("maxStorageBuffersPerShaderStage",D,48),de("maxStorageTexturesPerShaderStage",D,52),de("maxUniformBuffersPerShaderStage",D,56),de("minUniformBufferOffsetAlignment",D,80),de("minStorageBufferOffsetAlignment",D,84),Ye("maxUniformBufferBindingSize",D,64),Ye("maxStorageBufferBindingSize",D,72),de("maxVertexBuffers",D,88),Ye("maxBufferSize",D,96),de("maxVertexAttributes",D,104),de("maxVertexBufferArrayStride",D,108),de("maxInterStageShaderVariables",D,112),de("maxColorAttachments",D,116),de("maxColorAttachmentBytesPerSample",D,120),de("maxComputeWorkgroupStorageSize",D,124),de("maxComputeInvocationsPerWorkgroup",D,128),de("maxComputeWorkgroupSizeX",D,132),de("maxComputeWorkgroupSizeY",D,136),de("maxComputeWorkgroupSizeZ",D,140),de("maxComputeWorkgroupsPerDimension",D,144),de("maxImmediateSize",D,148,!0),F!==0&&(T(),"maxStorageBuffersInVertexStage"in GPUSupportedLimits.prototype&&(de("maxStorageBuffersInVertexStage",F,8),de("maxStorageTexturesInVertexStage",F,12),de("maxStorageBuffersInFragmentStage",F,16),de("maxStorageTexturesInFragmentStage",F,20))),d.requiredLimits=Re}(D=(T(),O)[B+24>>>2>>>0])&&(D={label:It(D+4)},d.defaultQueue=D),d.label=It(B+4)}$e+=1,sn(p,L.requestDevice(d).then(de=>{--$e,ht(()=>{mt[I>>>0]=de.queue,mt[w>>>0]=de,$e+=1,sn(y,de.lost.then(Ye=>{ht(()=>{de.onuncapturederror=()=>{};var Mt=b(),Ct=jt(Ye.message);ha(y,ts[Ye.reason],Ct),l(Mt)}),--$e})),de.onuncapturederror=Ye=>{var Mt=5;Ye.error instanceof GPUValidationError?Mt=2:Ye.error instanceof GPUOutOfMemoryError?Mt=3:Ye.error instanceof GPUInternalError&&(Mt=4);var Ct=b();Ye=jt(Ye.error.message),Zs(w,Mt,Ye),l(Ct)},"adapterInfo"in de||(de.adapterInfo=L.info),ya(p,1,w,0)})},de=>{--$e,ht(()=>{var Ye=b(),Mt=jt(de.message);ya(p,3,w,Mt),y&&ha(y,4,Mt),l(Ye)})}))}function rs(d){var p=he(d>>>=0),y=nr[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete nr[d]}p.destroy()}function ns(d,p,y){y>>>=0;var w=he(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(p>>>0,y)}catch{return 0}var B=_a(16,I.byteLength);return(T(),J).set(new Uint8Array(I),B>>>0),nr[d].push(()=>Dt(B)),B}function is(d,p,y){y>>>=0;var w=he(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(p>>>0,y)}catch{return 0}var B=_a(16,I.byteLength);return(T(),J).fill(0,B,I.byteLength),nr[d].push(()=>{new Uint8Array(I).set((T(),J).subarray(B>>>0,B+I.byteLength>>>0)),Dt(B)}),B}function ra(d,p,y,w,I){d>>>=0,p=Ke(p),y=Ke(y),I>>>=0;var B=he(d);nr[d]=[],I==4294967295&&(I=void 0),$e+=1,sn(p,B.mapAsync(y,w>>>0,I).then(()=>{--$e,ht(()=>{ma(p,1,0)})},L=>{--$e,ht(()=>{b();var D=jt(L.message);ma(p,L.name==="AbortError"?4:L.name==="OperationError"?3:0,D),delete nr[d]})}))}function as(d){var p=he(d>>>=0),y=nr[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete nr[d],p.unmap()}}function ss(d){delete mt[d>>>0]}function os(d,p,y){d>>>=0,p>>>=0,y>>>=0;var w=!!(T(),O)[p+32>>>2>>>0];p={label:It(p+4),usage:(T(),O)[p+16>>>2>>>0],size:Vr(p+24),mappedAtCreation:w},d=he(d);try{var I=d.createBuffer(p)}catch{return!1}return mt[y>>>0]=I,w&&(nr[y]=[]),!0}function us(d,p,y,w){d>>>=0,p=Ke(p),w>>>=0,y=ir(y>>>0),d=he(d),$e+=1,sn(p,d.createComputePipelineAsync(y).then(I=>{--$e,ht(()=>{mt[w>>>0]=I,fa(p,1,w,0)})},I=>{--$e,ht(()=>{var B=b(),L=jt(I.message);fa(p,I.reason==="validation"?3:I.reason==="internal"?4:0,w,L),l(B)})}))}function ls(d,p,y){d>>>=0,p>>>=0,y>>>=0;var w=(T(),O)[p>>>2>>>0],I=(T(),W)[w+4>>>2>>>0];p={label:It(p+4),code:""},I===2&&(p.code=Yi(w+8)),d=he(d).createShaderModule(p),mt[y>>>0]=d}var ds=d=>{(d=he(d)).onuncapturederror=null,d.destroy()};function cs(d,p){p=Ke(p),d=he(d>>>0),$e+=1,sn(p,d.popErrorScope().then(y=>{--$e,ht(()=>{var w=5;y?y instanceof GPUValidationError?w=2:y instanceof GPUOutOfMemoryError?w=3:y instanceof GPUInternalError&&(w=4):w=1;var I=b(),B=y?jt(y.message):0;ga(p,1,w,B),l(I)})},y=>{--$e,ht(()=>{var w=b(),I=jt(y.message);ga(p,1,5,I),l(w)})}))}function ps(d,p,y,w){if(p=Ke(p),w>>>=0,y>>>=0){var I={featureLevel:Qa[(T(),W)[y+4>>>2>>>0]],powerPreference:Ja[(T(),W)[y+8>>>2>>>0]],forceFallbackAdapter:!!(T(),O)[y+12>>>2>>>0]};(d=(T(),O)[y>>>2>>>0])!==0&&(T(),I.ff=!!(T(),O)[d+8>>>2>>>0])}"gpu"in navigator?($e+=1,sn(p,navigator.gpu.requestAdapter(I).then(B=>{--$e,ht(()=>{if(B)mt[w>>>0]=B,Mn(p,1,w,0);else{var L=b(),D=jt("WebGPU not available on this browser (requestAdapter returned null)");Mn(p,3,w,D),l(L)}})},B=>{--$e,ht(()=>{var L=b(),D=jt(B.message);Mn(p,4,w,D),l(L)})}))):(I=b(),d=jt("WebGPU not available on this browser (navigator.gpu is not available)"),Mn(p,3,w,d),l(I))}function fs(d,p,y){return d>>>=0,p>>>=0,y>>>=0,Pi(async()=>{var w=[];if(y){var I=(T(),W)[y>>>2>>>0];w.length=p+1,w[p]=new Promise(D=>setTimeout(D,I,0))}else w.length=p;for(var B=0;B<p;++B){var L=Vr(d+8*B);if(!(L in An))return L;w[B]=An[L]}return w=await Promise.race(w),delete An[w],w})}var ci,pi={},na=()=>{if(!ci){var d,p={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(d in pi)pi[d]===void 0?delete p[d]:p[d]=pi[d];var y=[];for(d in p)y.push(`${d}=${p[d]}`);ci=y}return ci};function ia(d,p){if(i)return xe(19,1,d,p);d>>>=0,p>>>=0;var y,w=0,I=0;for(y of na()){var B=p+w;(T(),O)[d+I>>>2>>>0]=B,w+=vt(y,B,1/0)+1,I+=4}return 0}function aa(d,p){if(i)return xe(20,1,d,p);d>>>=0,p>>>=0;var y=na();for(var w of((T(),O)[d>>>2>>>0]=y.length,d=0,y))d+=Pt(w)+1;return(T(),O)[p>>>2>>>0]=d,0}function sa(d){return i?xe(21,1,d):52}function oa(d,p,y,w,I){return i?xe(22,1,d,p,y,w,I):52}function ua(d,p,y,w){return i?xe(23,1,d,p,y,w):52}function la(d,p,y,w){return i?xe(24,1,d,p,y,w):70}var hs=[null,[],[]];function da(d,p,y,w){if(i)return xe(25,1,d,p,y,w);p>>>=0,y>>>=0,w>>>=0;for(var I=0,B=0;B<y;B++){var L=(T(),O)[p>>>2>>>0],D=(T(),O)[p+4>>>2>>>0];p+=8;for(var F=0;F<D;F++){var ie=d,Ae=(T(),J)[L+F>>>0],Re=hs[ie];Ae===0||Ae===10?((ie===1?R:z)(ot(Re)),Re.length=0):Re.push(Ae)}I+=D}return(T(),O)[w>>>2>>>0]=I,0}function ms(d){return d>>>0}function gs(d,p){return on(he(d>>>0).limits,p>>>0),1}function ys(d,p){return he(d>>>0).features.has(di[p])}function ws(d){return BigInt(he(d>>>0).size)}function bs(d){return BigInt(he(d>>>0).usage)}function _s(d,p){if(d>>>=0,p>>>=0){var y=It(p+4);y={label:y,timestampWrites:p=(p=(T(),O)[p+12>>>2>>>0])!==0?{querySet:he((T(),O)[p+4>>>2>>>0]),beginningOfPassWriteIndex:(T(),O)[p+8>>>2>>>0],endOfPassWriteIndex:(T(),O)[p+12>>>2>>>0]}:void 0}}return p=he(d),d=Gs(0),y=p.beginComputePass(y),mt[d>>>0]=y,d}function vs(d,p,y,w){y=Ke(y),(w=Ke(w))==-1&&(w=void 0),(d=he(d>>>0)).clearBuffer(he(p>>>0),y,w)}function $s(d,p,y,w,I,B){y=Ke(y),I=Ke(I),B=Ke(B),he(d>>>0).copyBufferToBuffer(he(p>>>0),y,he(w>>>0),I,B)}function xs(d){var p=he(d>>>0);return d=Ws(0),p=p.finish(),mt[d>>>0]=p,d}function Ts(d,p,y,w,I,B){B=Ke(B),he(d>>>0).resolveQuerySet(he(p>>>0),y,w,he(I>>>0),B)}function Ss(d,p,y,w){he(d>>>0).dispatchWorkgroups(p,y,w)}function ks(d,p,y){y=Ke(y),he(d>>>0).dispatchWorkgroupsIndirect(he(p>>>0),y)}function Es(d){he(d>>>0).end()}function Is(d,p,y,w,I){w>>>=0,I>>>=0,d=he(d>>>0),y=he(y>>>0),w==0?d.setBindGroup(p,y):d.setBindGroup(p,y,(T(),O),I>>>2,w)}function Cs(d,p){he(d>>>0).setPipeline(he(p>>>0))}function As(d,p,y){he(d>>>0).ef(he(p>>>0),y)}function Os(d,p){function y(I){var B=(T(),O)[I+8>>>2>>>0],L=(T(),O)[I+32>>>2>>>0],D=(T(),O)[I+36>>>2>>>0],F=0;return Xi(I,{14:ie=>{F=(T(),O)[ie+8>>>2>>>0]}}),B?((L=Vr(I+24))==-1&&(L=void 0),B={buffer:he(B),offset:Vr(I+16),size:L}):B=he(L||D||F),{binding:(T(),O)[I+4>>>2>>>0],resource:B}}d>>>=0,p={label:It((p>>>=0)+4),layout:he((T(),O)[p+12>>>2>>>0]),entries:(function(I,B){for(var L=[],D=0;D<I;++D)L.push(y(B+40*D));return L})((T(),O)[p+16>>>2>>>0],(T(),O)[p+20>>>2>>>0])},d=he(d);var w=Ls(0);return Zi(w,d.createBindGroup(p)),w}function zs(d,p){function y(F){var ie=(T(),O)[F+4>>>2>>>0];if(ie)return{type:Xa[ie],hasDynamicOffset:!!(T(),O)[F+8>>>2>>>0],minBindingSize:Vr(F+16)}}function w(F){if(F=(T(),O)[F+4>>>2>>>0])return{type:Ce[F]}}function I(F){var ie=(T(),O)[F+4>>>2>>>0];if(ie)return{sampleType:ea[ie],viewDimension:Se[(T(),W)[F+8>>>2>>>0]],multisampled:!!(T(),O)[F+12>>>2>>>0]}}function B(F){var ie=(T(),O)[F+4>>>2>>>0];if(ie)return{access:zn[ie],format:Te[(T(),W)[F+8>>>2>>>0]],viewDimension:Se[(T(),W)[F+12>>>2>>>0]]}}function L(F){var ie={binding:(T(),O)[F+4>>>2>>>0],visibility:(T(),O)[F+8>>>2>>>0],buffer:y(F+24),sampler:w(F+48),texture:I(F+56),storageTexture:B(F+72)};return Xi(F,{13:()=>{ie.externalTexture={}}}),ie}d>>>=0,p={label:It((p>>>=0)+4),entries:(function(F,ie){for(var Ae=[],Re=0;Re<F;++Re)Ae.push(L(ie+88*Re));return Ae})((T(),O)[p+12>>>2>>>0],(T(),O)[p+16>>>2>>>0])},d=he(d);var D=Us(0);return Zi(D,d.createBindGroupLayout(p)),D}function Ms(d,p){var y;return d>>>=0,(p>>>=0)&&(y={label:It(p+4)}),p=he(d),d=Fs(0),y=p.createCommandEncoder(y),mt[d>>>0]=y,d}function Rs(d,p){d>>>=0,p>>>=0;for(var y=(T(),O)[p+12>>>2>>>0],w=(T(),O)[p+16>>>2>>>0],I=[],B=0;B<y;++B)I.push(he((T(),O)[w+4*B>>>2>>>0]));return p={label:It(p+4),bindGroupLayouts:I,immediateSize:(T(),O)[p+20>>>2>>>0]},y=he(d),d=Vs(0),p=y.createPipelineLayout(p),mt[d>>>0]=p,d}function gr(d,p){d>>>=0,p>>>=0,p={type:es[(T(),W)[p+12>>>2>>>0]],count:(T(),O)[p+16>>>2>>>0]};var y=he(d);return d=qs(0),p=y.createQuerySet(p),mt[d>>>0]=p,d}function el(d,p){return Qi(he(d>>>0).adapterInfo,p>>>0),1}var ca={"core-features-and-limits":1,"depth-clip-control":2,"depth32float-stencil8":3,"texture-compression-bc":4,"texture-compression-bc-sliced-3d":5,"texture-compression-etc2":6,"texture-compression-astc":7,"texture-compression-astc-sliced-3d":8,"timestamp-query":9,"indirect-first-instance":10,"shader-f16":11,"rg11b10ufloat-renderable":12,"bgra8unorm-storage":13,"float32-filterable":14,"float32-blendable":15,"clip-distances":16,"dual-source-blending":17,subgroups:18,"texture-formats-tier1":19,"texture-formats-tier2":20,"primitive-index":21,"texture-component-swizzle":22,"subgroup-size-control":23,"chromium-experimental-unorm16-texture-formats":327692,"chromium-experimental-multi-draw-indirect":327729,"chromium-experimental-subgroup-matrix":327732};function tl(d,p){p>>>=0;var y=he(d>>>0);d=qr(4*y.features.size);var w=0,I=0;for(let B of y.features)0<=(y=ca[B])&&((T(),W)[d+w>>>2>>>0]=y,w+=4,I++);(T(),O)[p+4>>>2>>>0]=d,(T(),O)[p>>>2>>>0]=I}function rl(d,p){return on(he(d>>>0).limits,p>>>0),1}function nl(d,p){he(d>>>0).pushErrorScope(Ya[p])}function il(d,p,y){p>>>=0,y>>>=0,d=he(d>>>0),p=Array.from((T(),W).subarray(y>>>2>>>0,y+4*p>>>2>>>0),w=>he(w)),d.submit(p)}function al(d,p,y,w,I){y=Ke(y),w>>>=0,I>>>=0,d=he(d>>>0),p=he(p>>>0),w=(T(),J).subarray(w>>>0,w+I>>>0),d.writeBuffer(p,y,w,0,I)}i||(function(){for(var d=t.numThreads-1;d--;)Ft();Me.push(async()=>{var p=(async function(){if(!i)return Promise.all(ct.map(en))})();Oe++,await p,--Oe==0&&Ee&&(p=Ee,Ee=null,p())})})(),i||(St=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),X()),t.wasmBinary&&(m=t.wasmBinary),t.stackSave=()=>b(),t.stackRestore=d=>l(d),t.stackAlloc=d=>h(d),t.setValue=function(d,p,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":(T(),Z)[d>>>0]=p;break;case"i16":(T(),Q)[d>>>1>>>0]=p;break;case"i32":(T(),W)[d>>>2>>>0]=p;break;case"i64":(T(),re)[d>>>3>>>0]=BigInt(p);break;case"float":(T(),K)[d>>>2>>>0]=p;break;case"double":(T(),Y)[d>>>3>>>0]=p;break;case"*":(T(),O)[d>>>2>>>0]=p;break;default:le(`invalid type for setValue: ${y}`)}},t.getValue=function(d,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":return(T(),Z)[d>>>0];case"i16":return(T(),Q)[d>>>1>>>0];case"i32":return(T(),W)[d>>>2>>>0];case"i64":return(T(),re)[d>>>3>>>0];case"float":return(T(),K)[d>>>2>>>0];case"double":return(T(),Y)[d>>>3>>>0];case"*":return(T(),O)[d>>>2>>>0];default:le(`invalid type for getValue: ${p}`)}},t.UTF8ToString=Ne,t.stringToUTF8=vt,t.lengthBytesUTF8=Pt;var Bs,Ns,Ps,pa,fi,Dt,qr,Ds,Ls,Us,Ws,Fs,Gs,Vs,qs,Hs,js,Ks,fa,ha,ma,ga,Mn,ya,Zs,wa,Xs,Ys,Qs,ba,Js,eo,_a,ke,Rn,Bn,l,h,b,v,C,N,U,H,ae,oe,we,Pe,He,Qe,yr,hi,to,mi,rp,np,ip,ap,sp,op,up,lp,dp,cp,pp,fp,hp,mp,gp,yp,wp,bp,_p,vp,$p,xp,Tp,Sp,kp,Ep,Ip,Cp,Ap,Op,zp,Mp,Rp,Hr,Z_=[Le,Cr,Or,Vt,qt,dr,cr,pr,fr,nn,gt,an,Nr,hr,bn,_n,Fi,Gi,Vi,ia,aa,sa,oa,ua,la,da],sl={1428092:(d,p,y,w,I)=>{if(t===void 0||!t.md)return 1;if((d=Ne(Number(d>>>0))).startsWith("./")&&(d=d.substring(2)),!(d=t.md.get(d)))return 2;if(p=Number(p>>>0),y=Number(y>>>0),w=Number(w>>>0),p+y>d.byteLength)return 3;try{let B=d.subarray(p,p+y);switch(I){case 0:(T(),J).set(B,w>>>0);break;case 1:t.xe?t.xe(w,B):t.Ze(w,B);break;default:return 4}return 0}catch{return 4}},1428916:()=>typeof navigator<"u"&&navigator.gpu?1:0,1428988:(d,p,y)=>{t.ze(d,(T(),J).subarray(p>>>0,p+y>>>0))},1429052:()=>t.Xe(),1429094:d=>{t.ye(d)},1429131:()=>typeof wasmOffsetConverter<"u"};function X_(){return typeof wasmOffsetConverter<"u"}function Y_(d,p,y,w){var I=b();try{return rp(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function Q_(d,p,y){var w=b();try{return to(d,p,y)}catch(I){if(l(w),I!==I+0)throw I;ke(1,0)}}function J_(d){var p=b();try{Qe(d)}catch(y){if(l(p),y!==y+0)throw y;ke(1,0)}}function ev(d,p){var y=b();try{return ae(d,p)}catch(w){if(l(y),w!==w+0)throw w;ke(1,0)}}function tv(d,p,y){var w=b();try{H(d,p,y)}catch(I){if(l(w),I!==I+0)throw I;ke(1,0)}}function rv(d,p,y,w){var I=b();try{return op(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function nv(d,p){var y=b();try{np(d,p)}catch(w){if(l(y),w!==w+0)throw w;ke(1,0)}}function iv(d,p,y,w,I,B,L){var D=b();try{return hi(d,p,y,w,I,B,L)}catch(F){if(l(D),F!==F+0)throw F;ke(1,0)}}function av(d,p,y,w,I,B){var L=b();try{oe(d,p,y,w,I,B)}catch(D){if(l(L),D!==D+0)throw D;ke(1,0)}}function sv(d,p,y,w){var I=b();try{Pe(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function ov(d,p,y,w,I,B,L){var D=b();try{ap(d,p,y,w,I,B,L)}catch(F){if(l(D),F!==F+0)throw F;ke(1,0)}}function uv(d,p,y,w,I,B,L){var D=b();try{sp(d,p,y,w,I,B,L)}catch(F){if(l(D),F!==F+0)throw F;ke(1,0)}}function lv(d,p,y,w,I,B,L,D){var F=b();try{gp(d,p,y,w,I,B,L,D)}catch(ie){if(l(F),ie!==ie+0)throw ie;ke(1,0)}}function dv(d,p,y,w,I,B,L,D,F,ie,Ae,Re){var de=b();try{up(d,p,y,w,I,B,L,D,F,ie,Ae,Re)}catch(Ye){if(l(de),Ye!==Ye+0)throw Ye;ke(1,0)}}function cv(d,p,y,w,I){var B=b();try{return ip(d,p,y,w,I)}catch(L){if(l(B),L!==L+0)throw L;ke(1,0)}}function pv(d,p,y,w,I,B){var L=b();try{yp(d,p,y,w,I,B)}catch(D){if(l(L),D!==D+0)throw D;ke(1,0)}}function fv(d,p,y,w,I){var B=b();try{yr(d,p,y,w,I)}catch(L){if(l(B),L!==L+0)throw L;ke(1,0)}}function hv(d,p,y,w,I,B,L,D){var F=b();try{mi(d,p,y,w,I,B,L,D)}catch(ie){if(l(F),ie!==ie+0)throw ie;ke(1,0)}}function mv(d){var p=b();try{return wp(d)}catch(y){if(l(p),y!==y+0)throw y;ke(1,0)}}function gv(d,p,y,w,I,B,L,D,F){var ie=b();try{we(d,p,y,w,I,B,L,D,F)}catch(Ae){if(l(ie),Ae!==Ae+0)throw Ae;ke(1,0)}}function yv(d,p,y){var w=b();try{return He(d,p,y)}catch(I){if(l(w),I!==I+0)throw I;ke(1,0)}}function wv(d,p){var y=b();try{return Cp(d,p)}catch(w){if(l(y),w!==w+0)throw w;return ke(1,0),0n}}function bv(d,p,y,w){var I=b();try{return bp(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function _v(d,p,y,w,I,B,L){var D=b();try{Ap(d,p,y,w,I,B,L)}catch(F){if(l(D),F!==F+0)throw F;ke(1,0)}}function vv(d){var p=b();try{return lp(d)}catch(y){if(l(p),y!==y+0)throw y;return ke(1,0),0n}}function $v(d,p,y,w,I){var B=b();try{return _p(d,p,y,w,I)}catch(L){if(l(B),L!==L+0)throw L;ke(1,0)}}function xv(d,p,y,w,I,B){var L=b();try{return vp(d,p,y,w,I,B)}catch(D){if(l(L),D!==D+0)throw D;ke(1,0)}}function Tv(d,p,y,w,I,B){var L=b();try{return hp(d,p,y,w,I,B)}catch(D){if(l(L),D!==D+0)throw D;ke(1,0)}}function Sv(d,p,y,w,I,B){var L=b();try{return $p(d,p,y,w,I,B)}catch(D){if(l(L),D!==D+0)throw D;ke(1,0)}}function kv(d,p,y,w,I,B,L,D){var F=b();try{return mp(d,p,y,w,I,B,L,D)}catch(ie){if(l(F),ie!==ie+0)throw ie;ke(1,0)}}function Ev(d,p,y,w,I){var B=b();try{return xp(d,p,y,w,I)}catch(L){if(l(B),L!==L+0)throw L;return ke(1,0),0n}}function Iv(d,p,y,w){var I=b();try{return Tp(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function Cv(d,p,y,w){var I=b();try{return Sp(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function Av(d,p,y,w,I,B,L,D,F,ie,Ae,Re){var de=b();try{return kp(d,p,y,w,I,B,L,D,F,ie,Ae,Re)}catch(Ye){if(l(de),Ye!==Ye+0)throw Ye;ke(1,0)}}function Ov(d,p,y,w,I,B,L,D,F,ie,Ae){var Re=b();try{Ep(d,p,y,w,I,B,L,D,F,ie,Ae)}catch(de){if(l(Re),de!==de+0)throw de;ke(1,0)}}function zv(d,p,y,w,I,B,L,D,F,ie,Ae,Re,de,Ye,Mt,Ct){var Nn=b();try{Ip(d,p,y,w,I,B,L,D,F,ie,Ae,Re,de,Ye,Mt,Ct)}catch(Pn){if(l(Nn),Pn!==Pn+0)throw Pn;ke(1,0)}}function Mv(d,p,y){var w=b();try{return cp(d,p,y)}catch(I){if(l(w),I!==I+0)throw I;return ke(1,0),0n}}function Rv(d,p,y){var w=b();try{return dp(d,p,y)}catch(I){if(l(w),I!==I+0)throw I;ke(1,0)}}function Bv(d,p,y){var w=b();try{return pp(d,p,y)}catch(I){if(l(w),I!==I+0)throw I;ke(1,0)}}function Nv(d,p,y,w){var I=b();try{fp(d,p,y,w)}catch(B){if(l(I),B!==B+0)throw B;ke(1,0)}}function ro(){if(0<Oe)Ee=ro;else if(i)$?.(t),ne();else{for(var d=Me;0<d.length;)d.shift()(t);0<Oe?Ee=ro:(t.calledRun=!0,M||(ne(),$?.(t)))}}return i||(Hr=await Ve(),ro()),t.PTR_SIZE=4,t.webgpuInit=d=>{let p=new WeakMap,y,w,I=1;t.webgpuRegisterDevice=D=>{if(w!==void 0)throw Error("another WebGPU EP inference session is being created.");if(D){var F=p.get(D);if(!F){let ie=((Ae,Re=0)=>{var de=Ks(Re);return Re=js(Re,de),mt[de>>>0]=Ae.queue,mt[Re>>>0]=Ae,Re})(D,F=Ps());F=[I++,F,ie],p.set(D,F)}return y=D,w=F[0],F}y=void 0,w=0};let B=new Map;t.webgpuOnCreateSession=D=>{if(w!==void 0){var F=w;if(w=void 0,D){let ie=pa(F);B.set(D,ie),F===0&&d(y??he(ie))}y=void 0}},t.webgpuOnReleaseSession=D=>{B.delete(D)};let L=Symbol("gpuBufferMetadata");t.webgpuRegisterBuffer=(D,F,ie)=>{if(ie)return D[L]=[ie,NaN],ie;if(ie=D[L])return ie[1]++,ie[0];if((F=B.get(F))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");return F=((Ae,Re=0)=>(Ae.mapState==="unmapped"||le(),Re=Hs(Re),mt[Re>>>0]=Ae,Re))(D,F),D[L]=[F,1],F},t.webgpuUnregisterBuffer=D=>{let F=D[L];if(!F)throw Error("Buffer is not registered");F[1]--,F[1]===0&&(Ds(F[0]),delete D[L])},t.webgpuGetBuffer=D=>he(D),t.webgpuCreateDownloader=(D,F,ie)=>{if((ie=B.get(ie))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");let Ae=he(ie),Re=16*Math.ceil(Number(F)/16);return async()=>{let de=Ae.createBuffer({size:Re,usage:9});try{let Ye=Ae.createCommandEncoder();return Ye.copyBufferToBuffer(D,0,de,0,Re),Ae.queue.submit([Ye.finish()]),await de.mapAsync(GPUMapMode.READ),de.getMappedRange().slice(0,F)}finally{de.destroy()}}},t.xe=(D,F)=>{var ie=F.buffer;let Ae=F.byteOffset,Re=F.byteLength;if(F=16*Math.ceil(Number(Re)/16),D=he(D),!y){var de=pa(w);y=he(de)}let Ye=(de=y.createBuffer({mappedAtCreation:!0,size:F,usage:6})).getMappedRange();new Uint8Array(Ye).set(new Uint8Array(ie,Ae,Re)),de.unmap(),(ie=y.createCommandEncoder()).copyBufferToBuffer(de,0,D,0,F),y.queue.submit([ie.finish()]),de.destroy()}},t.webnnInit=d=>{let p=d[0];[t.Xe,t.ye,t.webnnEnsureTensor,t.ze,t.webnnDownloadTensor,t.We,t.webnnEnableTraceEvent]=d.slice(1),t.webnnReleaseTensorId=t.ye,t.webnnUploadTensor=t.ze,t.webnnRegisterMLContext=t.We,t.webnnOnRunStart=y=>p.onRunStart(y),t.webnnOnRunEnd=p.onRunEnd.bind(p),t.webnnOnReleaseSession=y=>{p.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,w)=>p.createMLTensorDownloader(y,w),t.webnnRegisterMLTensor=(y,w,I,B)=>p.registerMLTensor(y,w,I,B),t.webnnCreateMLContext=y=>p.createMLContext(y),t.webnnRegisterGraphInput=p.registerGraphInput.bind(p),t.webnnIsGraphInput=p.isGraphInput.bind(p),t.webnnRegisterGraphOutput=p.registerGraphOutput.bind(p),t.webnnIsGraphOutput=p.isGraphOutput.bind(p),t.webnnCreateTemporaryTensor=p.createTemporaryTensor.bind(p),t.webnnIsGraphInputOutputTypeSupported=p.isGraphInputOutputTypeSupported.bind(p)},q?t:new Promise((d,p)=>{$=d,S=p})}var Nf,Pp,a1=ze(()=>{"use strict";Nf=Np,Pp=globalThis.self?.name?.startsWith("em-pthread"),Pp&&Np()}),hl,Al,Dp,Kt,Pf,io,Lp,Up,ml,Wp,gl,Df,yl,Lf,Wl=ze(()=>{"use strict";Ul(),hl=typeof location>"u"?void 0:location.origin,Al=import.meta.url>"file:"&&import.meta.url<"file;",Dp=()=>{if(Al){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,hl).href}return import.meta.url},Kt=Dp(),Pf=()=>{if(Kt&&!Kt.startsWith("blob:"))return Kt.substring(0,Kt.lastIndexOf("/")+1)},io=(e,t)=>{try{let r=t??Kt;return(r?new URL(e,r):new URL(e)).origin===hl}catch{return!1}},Lp=(e,t)=>{let r=t??Kt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Up=(e,t)=>`${t??"./"}${e}`,ml=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Wp=async e=>(await import(e)).default,gl=(i1(),lo(Mf)).default,Df=async()=>{if(!Kt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(io(Kt))return[void 0,gl()];let e=await ml(Kt);return[e,gl(e)]},yl=(a1(),lo(Bf)).default,Lf=async(e,t,r,n)=>{let i=yl&&!(e||t);if(i)if(Kt)i=io(Kt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,yl];{let a="ort-wasm-simd-threaded.asyncify.mjs",s=e??Lp(a,t),o=r&&s&&!io(s,t),u=o?await ml(s):s??Up(a,t);return[o?u:void 0,await Wp(u)]}}}),wl,ao,va,bl,Fp,Gp,Vp,Fl,Fe,Vn=ze(()=>{"use strict";Wl(),ao=!1,va=!1,bl=!1,Fp=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Gp=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Vp=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Fl=async e=>{if(ao)return Promise.resolve();if(va)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(bl)throw new Error("previous call to 'initializeWebAssembly()' failed.");va=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Vp())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Gp())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=Fp();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i?.mjs,o=s?.href??s,u=i?.wasm,c=u?.href??u,f=e.wasmBinary,[m,g]=await Lf(o,a,r>1,!!f||!!c),_=!1,$=[];if(t>0&&$.push(new Promise(S=>{setTimeout(()=>{_=!0,S()},t)})),$.push(new Promise((S,A)=>{let k={numThreads:r};if(f)k.wasmBinary=f,k.locateFile=x=>x;else if(c||a)k.locateFile=x=>c??a+x;else if(o&&o.indexOf("blob:")!==0)k.locateFile=x=>new URL(x,o).href;else if(m){let x=Pf();x&&(k.locateFile=R=>x+R)}g(k).then(x=>{va=!1,ao=!0,wl=x,S(),m&&URL.revokeObjectURL(m)},x=>{va=!1,bl=!0,A(x)})})),await Promise.race($),_)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Fe=()=>{if(ao&&wl)return wl;throw new Error("WebAssembly is not initialized yet.")}}),Zt,po,We,Gl=ze(()=>{"use strict";Vn(),Zt=(e,t)=>{let r=Fe(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},po=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")po(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},We=e=>{let t=Fe(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),Uf,s1=ze(()=>{"use strict";Vn(),Gl(),Uf=(e,t)=>{let r=Fe(),n=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let s=0;e?.tag!==void 0&&(s=Zt(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&We("Can't create run options."),e?.extra!==void 0&&po(e.extra,"",new WeakSet,(o,u)=>{let c=Zt(o,i),f=Zt(u,i);r._OrtAddRunConfigEntry(n,c,f)!==0&&We(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&We("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),qp,Hp,jp,yi,zr,Kp,Zp,Xp,Wf,o1=ze(()=>{"use strict";Vn(),Gl(),qp=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Hp=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},jp=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},yi=(e,t,r,n)=>{let i=Zt(t,n),a=Zt(r,n);Fe()._OrtAddSessionConfigEntry(e,i,a)!==0&&We(`Can't set a session config entry: ${t} - ${r}.`)},zr=(e,t,r,n)=>{let i=Zt(t,n),a=Zt(r,n);e.push([i,a])},Kp=9,Zp=()=>{let e=Fe(),t=e.stackSave();try{let r=e.stackAlloc(e.PTR_SIZE),n=e.stackAlloc(e.PTR_SIZE),i=e._OrtGetEpDevices(r,n);if(i===Kp)return;i!==0&&We("Can't get execution provider devices.");let a=Number(e.getValue(r,"*")),s=Number(e.getValue(n,"*")),o=new Map;for(let u=0;u<s;u++){let c=Number(e.getValue(a+u*e.PTR_SIZE,"*")),f=e.UTF8ToString(e._OrtEpDevice_EpName(c)),m=o.get(f);m?m.push(c):o.set(f,[c])}return o}finally{e.stackRestore(t)}},Xp=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",yi(e,"session.disable_quant_qdq","1",r),yi(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i?.deviceType;g&&yi(e,"deviceType",g,r)}break;case"webgpu":{a="WebGPU";let g=Zp();if(g!==void 0&&(a="WebGpuExecutionProvider",o=g.get(a),o===void 0)){let S=[...g.keys()].join(", ")||"(none)";throw new Error(`no execution provider device is registered for: ${a}. registered: ${S}.`)}let _;if(typeof i!="string"){let S=i;if(S.device)if(typeof GPUDevice<"u"&&S.device instanceof GPUDevice)_=S.device;else throw new Error("Invalid GPU device set in WebGPU EP options.");let{enableGraphCapture:A}=t;if(typeof A=="boolean"&&A&&zr(s,"enableGraphCapture","1",r),typeof S.preferredLayout=="string"&&zr(s,"preferredLayout",S.preferredLayout,r),S.forceCpuNodeNames){let k=Array.isArray(S.forceCpuNodeNames)?S.forceCpuNodeNames:[S.forceCpuNodeNames];zr(s,"forceCpuNodeNames",k.join(`
`),r)}S.validationMode&&zr(s,"validationMode",S.validationMode,r),typeof S.enableMatmulFp32Accumulation=="boolean"&&zr(s,"enableMatmulFp32Accumulation",S.enableMatmulFp32Accumulation?"1":"0",r);for(let k of["storageBufferCacheMode","uniformBufferCacheMode","queryResolveBufferCacheMode","defaultBufferCacheMode"]){let x=S[k];if(x){if(x!=="disabled"&&x!=="lazyRelease"&&x!=="simple"&&x!=="bucket")throw new Error(`${k} must be one of 'disabled', 'lazyRelease', 'simple' or 'bucket': ${x}`);zr(s,k,x,r)}}}let $=Fe().webgpuRegisterDevice(_);if($){let[S,A,k]=$;zr(s,"deviceId",S.toString(),r),zr(s,"webgpuInstance",A.toString(),r),zr(s,"webgpuDevice",k.toString(),r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,c=0,f=0;if(u>0){c=Fe()._malloc(u*Fe().PTR_SIZE),r.push(c),f=Fe()._malloc(u*Fe().PTR_SIZE),r.push(f);for(let g=0;g<u;g++)Fe().setValue(c+g*Fe().PTR_SIZE,s[g][0],"*"),Fe().setValue(f+g*Fe().PTR_SIZE,s[g][1],"*")}let m;if(o!==void 0){let g=Fe()._malloc(Fe().PTR_SIZE);r.push(g),Fe().setValue(g,o[0],"*"),m=await Fe()._OrtAppendExecutionProviderV2(e,g,1,c,f,u)}else{let g=Zt(a,r);m=await Fe()._OrtAppendExecutionProvider(e,g,c,f,u)}m!==0&&We(`Can't append execution provider: ${a}.`)}},Wf=async e=>{let t=Fe(),r=0,n=[],i=e||{};jp(i);try{let a=qp(i.graphOptimizationLevel??"all"),s=Hp(i.executionMode??"sequential"),o=typeof i.logId=="string"?Zt(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let f=typeof i.optimizedModelFilePath=="string"?Zt(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,c,f),r===0&&We("Can't create session options."),i.executionProviders&&await Xp(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);yi(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let _=Zt(m,n);t._OrtAddFreeDimensionOverride(r,_,g)!==0&&We(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&po(i.extra,"",new WeakSet,(m,g)=>{yi(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&We("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),Fn,uo,bi,Ea,fo,Vl,ql,Ol,vi=ze(()=>{"use strict";Fn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},uo=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},bi=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Ea=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},fo=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Vl=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",ql=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ol=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),mo,Hl=ze(()=>{"use strict";Ul(),mo=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let c=u.byteLength;new Uint8Array(a,s,c).set(u),s+=c}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Ff,u1=ze(()=>{"use strict";vi(),Ff=(e,t)=>new(Ea(t))(e)}),Yp,Qp,Jp,ef,Gf,tf,Rt,Vf=ze(()=>{"use strict";vi(),Yp=["V","I","W","E","F"],Qp=(e,t)=>{console.log(`[${Yp[e]},${new Date().toISOString()}]${t}`)},Gf=(e,t)=>{Jp=e,ef=t},tf=(e,t)=>{let r=fo(e),n=fo(Jp);r>=n&&Qp(r,typeof t=="function"?t():t)},Rt=(...e)=>{ef&&tf(...e)}}),_l,rf,vl,nf,$l,af,xl,Tl,Sl,sf,qf,l1=ze(()=>{"use strict";vi(),Vf(),_l=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),rf=(e,t)=>{if(t==="int32")return e;let r=_l.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Ea(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},vl=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},nf=1,$l=()=>nf++,af=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),xl=(e,t)=>{let r=_l.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Tl=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return xl(this.dataType,this.tensorShape)}destroy(){Rt("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=vl(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Sl=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!a?.input.dataTypes.includes(t)){if(s=af.get(t),!s||!a?.input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);Rt("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==xl(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=rf(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Rt("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?vl(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},sf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=$l();return this.tensorTrackersById.set(e,new Sl(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){Rt("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Rt("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=$l(),s=new Tl({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Sl(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[c,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){Rt("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(c,1)[0];return m.sessionId=e,m}Rt("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Tl({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},qf=(...e)=>new sf(...e)}),Hf={};Ia(Hf,{WebNNBackend:()=>jf});var $a,of,jf,d1=ze(()=>{"use strict";vi(),Vn(),u1(),l1(),Vf(),$a=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),of=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},jf=class{constructor(e){this.tensorManager=qf(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Gf(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Rt("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Rt("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Rt("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>of(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Rt("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=$a.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){Rt("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=$a.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!Fe().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Rt("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Ff(r,t)}}registerMLTensor(e,t,r,n){let i=$a.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return Rt("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=$a.get(Fn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!i?.input.dataTypes.includes(n):!!i?.output.dataTypes.includes(n)}flush(){}}}),uf,jl,Kl,un,lf,kl,ho,Zl,Xl,xa,df,Dn,Kf,Zf,El,Yl,Ql,Jl,Xf=ze(()=>{"use strict";cn(),s1(),o1(),vi(),Vn(),Gl(),Hl(),uf=(e,t)=>{Fe()._OrtInit(e,t)!==0&&We("Can't initialize onnxruntime.")},jl=async e=>{uf(e.wasm.numThreads,fo(e.logLevel))},Kl=async(e,t)=>{Fe().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let n=e.webgpu.powerPreference;if(n!==void 0&&n!=="low-power"&&n!=="high-performance")throw new Error(`Invalid powerPreference setting: "${n}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:n,forceFallbackAdapter:i}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");if(t==="webgpu"&&Fe().webgpuInit(n=>{e.webgpu.device=n}),t==="webnn"){let n=new(d1(),lo(Hf)).WebNNBackend(e);Fe().webnnInit([n,()=>n.reserveTensorId(),i=>n.releaseTensorId(i),async(i,a,s,o,u)=>n.ensureTensor(i,a,s,o,u),(i,a)=>{n.uploadTensor(i,a)},async(i,a)=>n.downloadTensor(i,a),(i,a)=>n.registerMLContext(i,a),!!e.trace])}},un=new Map,lf=e=>{let t=Fe(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&We("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},kl=(e,t)=>{let r=Fe(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&We("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let c=r.HEAPU32[i/4+1],f=[];for(let m=0;m<c;m++){let g=Number(r.getValue(i+8+m*a,"*"));f.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+c)*a,"*")))}return[o,u,f]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},ho=e=>{let t=Fe(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Zl=async(e,t)=>{let r,n,i=Fe();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=ho(e);let a=0,s=0,o=0,u=[],c=[],f=[];try{if([s,u]=await Wf(t),t?.externalData&&i.mountExternalData){let z=[];for(let M of t.externalData){let P=typeof M=="string"?M:M.path,T=typeof M=="string"?M:M.data;z.push(mo(T).then(E=>{i.mountExternalData(P,E)}))}await Promise.all(z)}for(let z of t?.executionProviders??[])if((typeof z=="string"?z:z.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof z!="string"){let M=z,P=M?.context,T=M?.gpuDevice,E=M?.deviceType,V=M?.powerPreference;P?i.currentContext=P:T?i.currentContext=await i.webnnCreateMLContext(T):i.currentContext=await i.webnnCreateMLContext({deviceType:E,powerPreference:V})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),i.webgpuOnCreateSession?.(a),a===0&&We("Can't create a session."),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[m,g]=lf(a),_=!!t?.enableGraphCapture,$=[],S=[],A=[],k=[],x=[];for(let z=0;z<m;z++){let[M,P,T]=kl(a,z);M===0&&We("Can't get an input name."),c.push(M);let E=i.UTF8ToString(M);$.push(E),A.push(P===0?{name:E,isTensor:!1}:{name:E,isTensor:!0,type:uo(P),shape:T})}for(let z=0;z<g;z++){let[M,P,T]=kl(a,z+m);M===0&&We("Can't get an output name."),f.push(M);let E=i.UTF8ToString(M);S.push(E),k.push(P===0?{name:E,isTensor:!1}:{name:E,isTensor:!0,type:uo(P),shape:T});{if(_&&t?.preferredOutputLocation===void 0){x.push("gpu-buffer");continue}let V=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[E]??"cpu",Z=i.webnnIsGraphOutput;if(V==="cpu"&&Z&&Z(a,E)){x.push("ml-tensor-cpu-output");continue}if(V!=="cpu"&&V!=="cpu-pinned"&&V!=="gpu-buffer"&&V!=="ml-tensor")throw new Error(`Not supported preferred output location: ${V}.`);if(_&&V!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${V}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);x.push(V)}}let R=null;return x.some(z=>z==="gpu-buffer"||z==="ml-tensor"||z==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&We("Can't create IO binding."),R={handle:o,outputPreferredLocations:x,outputPreferredLocationsEncoded:x.map(z=>z==="ml-tensor-cpu-output"?"ml-tensor":z).map(z=>Ol(z))}),un.set(a,[a,c,f,R,_,!1]),[a,$,S,A,k]}catch(m){throw c.forEach(g=>i._OrtFree(g)),f.forEach(g=>i._OrtFree(g)),o!==0&&i._OrtReleaseBinding(o)!==0&&We("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&We("Can't release session."),m}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&We("Can't release session options."),u.forEach(m=>i._free(m)),i.unmountExternalData?.()}},Xl=e=>{let t=Fe(),r=un.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&We("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&We("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(u=>t._OrtFree(u)),a.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(n)!==0&&We("Can't release session."),un.delete(e)},xa=new Map,df=1,Dn=new Map,Kf=e=>{let t=Fe(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&We("Can't create a LoRA adapter.");let i=df++;return xa.set(i,n),i}finally{t._free(r)}},Zf=e=>{let t=Fe(),r=xa.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(Dn.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&We("Can't release LoRA adapter."),xa.delete(e)},El=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=Fe(),u=o.PTR_SIZE,c=e[0],f=e[1],m=e[3],g=m,_,$;if(c==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let k=e[2].gpuBuffer;$=bi(Fn(c),f);{let x=o.webgpuRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');_=x(k,n)}}else if(m==="ml-tensor"){let k=e[2].mlTensor;$=bi(Fn(c),f);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');_=x(n,k,Fn(c),f)}else{let k=e[2];if(Array.isArray(k)){$=u*k.length,_=o._malloc($),r.push(_);for(let x=0;x<k.length;x++){if(typeof k[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(_+x*u,Zt(k[x],r),"*")}}else{let x=o.webnnIsGraphInput,R=o.webnnIsGraphOutput;if(c!=="string"&&x&&R){let z=o.UTF8ToString(i);if(x(n,z)||R(n,z)){let M=Fn(c);$=bi(M,f),g="ml-tensor";let P=o.webnnCreateTemporaryTensor,T=o.webnnUploadTensor;if(!P||!T)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let E=await P(n,M,f);T(E,new Uint8Array(k.buffer,k.byteOffset,k.byteLength)),_=E}else $=k.byteLength,_=o._malloc($),r.push(_),o.HEAPU8.set(new Uint8Array(k.buffer,k.byteOffset,$),_)}else $=k.byteLength,_=o._malloc($),r.push(_),o.HEAPU8.set(new Uint8Array(k.buffer,k.byteOffset,$),_)}}let S=o.stackSave(),A=o.stackAlloc(4*f.length);try{f.forEach((x,R)=>o.setValue(A+R*u,x,u===4?"i32":"i64"));let k=o._OrtCreateTensor(Fn(c),_,$,A,f.length,Ol(g));k===0&&We(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(k)}finally{o.stackRestore(S)}},Yl=async(e,t,r,n,i,a,s=[])=>{let o=Fe(),u=o.PTR_SIZE,c=un.get(e);if(!c)throw new Error(`cannot run inference. invalid session id: ${e}`);let f=c[0],m=c[1],g=c[2],_=c[3],$=c[4],S=c[5],A=[];if(s.length>0){if(_)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let W of s){let O=xa.get(W);if(O===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${W}`);A.push(O)}}let k=t.length,x=n.length,R=0,z=[],M=[],P=[],T=[],E=[],V=o.stackSave(),Z=o.stackAlloc(k*u),J=o.stackAlloc(k*u),Q=o.stackAlloc(x*u),te=o.stackAlloc(x*u);try{for(let Y of s)Dn.set(Y,(Dn.get(Y)??0)+1);[R,z]=Uf(a,A),ln("wasm prepareInputOutputTensor");for(let Y=0;Y<k;Y++)await El(r[Y],M,T,e,m[t[Y]],t[Y],$);for(let Y=0;Y<x;Y++)await El(i[Y],P,T,e,g[n[Y]],k+n[Y],$);dn("wasm prepareInputOutputTensor");for(let Y=0;Y<k;Y++)o.setValue(Z+Y*u,M[Y],"*"),o.setValue(J+Y*u,m[t[Y]],"*");for(let Y=0;Y<x;Y++)o.setValue(Q+Y*u,P[Y],"*"),o.setValue(te+Y*u,g[n[Y]],"*");if(_&&!S){let{handle:Y,outputPreferredLocations:re,outputPreferredLocationsEncoded:se}=_;if(m.length!==k)throw new Error(`input count from feeds (${k}) is expected to be always equal to model's input count (${m.length}).`);ln("wasm bindInputsOutputs");for(let ue=0;ue<k;ue++){let q=t[ue];await o._OrtBindInput(Y,m[q],M[ue])!==0&&We(`Can't bind input[${ue}] for session=${e}.`)}for(let ue=0;ue<x;ue++){let q=n[ue];i[ue]?.[3]?(E.push(P[ue]),o._OrtBindOutput(Y,g[q],P[ue],0)!==0&&We(`Can't bind pre-allocated output[${ue}] for session=${e}.`)):o._OrtBindOutput(Y,g[q],0,se[q])!==0&&We(`Can't bind output[${ue}] to ${re[ue]} for session=${e}.`)}dn("wasm bindInputsOutputs"),un.set(e,[f,m,g,_,$,!0])}o.jsepOnRunStart?.(f),o.webnnOnRunStart?.(f);let W;_?W=await o._OrtRunWithBinding(f,_.handle,x,Q,R):W=await o._OrtRun(f,J,Z,k,te,x,Q,R),W!==0&&We("failed to call OrtRun().");let O=[],K=[];ln("wasm ProcessOutputTensor");for(let Y=0;Y<x;Y++){let re=Number(o.getValue(Q+Y*u,"*"));if(re===P[Y]||E.includes(P[Y])){O.push(i[Y]),re!==P[Y]&&o._OrtReleaseTensor(re)!==0&&We("Can't release tensor.");continue}let se=o.stackSave(),ue=o.stackAlloc(4*u),q=!1,X,ne=0;try{o._OrtGetTensorData(re,ue,ue+u,ue+2*u,ue+3*u)!==0&&We(`Can't access output tensor data on index ${Y}.`);let le=u===4?"i32":"i64",_e=Number(o.getValue(ue,le));ne=o.getValue(ue+u,"*");let Ve=o.getValue(ue+u*2,"*"),it=Number(o.getValue(ue+u*3,le)),Je=[];for(let Ee=0;Ee<it;Ee++)Je.push(Number(o.getValue(Ve+Ee*u,le)));o._OrtFree(Ve)!==0&&We("Can't free memory for tensor dims.");let Me=Je.reduce((Ee,De)=>Ee*De,1);X=uo(_e);let Oe=_?.outputPreferredLocations[n[Y]];if(X==="string"){if(Oe==="gpu-buffer"||Oe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ee=[];for(let De=0;De<Me;De++){let $e=o.getValue(ne+De*u,"*"),xe=o.getValue(ne+(De+1)*u,"*"),Le=De===Me-1?void 0:xe-$e;Ee.push(o.UTF8ToString($e,Le))}O.push([X,Je,Ee,"cpu"])}else if(Oe==="gpu-buffer"&&Me>0){let Ee=o.webgpuGetBuffer;if(!Ee)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let De=Ee(ne),$e=bi(_e,Me);if($e===void 0||!Vl(X))throw new Error(`Unsupported data type: ${X}`);q=!0;{o.webgpuRegisterBuffer(De,e,ne);let xe=o.webgpuCreateDownloader(De,$e,e);O.push([X,Je,{gpuBuffer:De,download:async()=>{let Le=await xe();return new(Ea(X))(Le)},dispose:()=>{o._OrtReleaseTensor(re)!==0&&We("Can't release tensor.")}},"gpu-buffer"])}}else if(Oe==="ml-tensor"&&Me>0){let Ee=o.webnnEnsureTensor,De=o.webnnIsGraphInputOutputTypeSupported;if(!Ee||!De)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(bi(_e,Me)===void 0||!ql(X))throw new Error(`Unsupported data type: ${X}`);if(!De(e,X,!1))throw new Error(`preferredLocation "ml-tensor" for ${X} output is not supported by current WebNN Context.`);let $e=await Ee(e,ne,_e,Je,!1);q=!0,O.push([X,Je,{mlTensor:$e,download:o.webnnCreateMLTensorDownloader(ne,X),dispose:()=>{o.webnnReleaseTensorId(ne),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(Oe==="ml-tensor-cpu-output"&&Me>0){let Ee=o.webnnCreateMLTensorDownloader(ne,X)(),De=O.length;q=!0,K.push((async()=>{let $e=[De,await Ee];return o.webnnReleaseTensorId(ne),o._OrtReleaseTensor(re),$e})()),O.push([X,Je,[],"cpu"])}else{let Ee=Ea(X),De=new Ee(Me);new Uint8Array(De.buffer,De.byteOffset,De.byteLength).set(o.HEAPU8.subarray(ne,ne+De.byteLength)),O.push([X,Je,De,"cpu"])}}finally{o.stackRestore(se),X==="string"&&ne&&o._free(ne),q||o._OrtReleaseTensor(re)}}_&&!$&&(o._OrtClearBoundOutputs(_.handle)!==0&&We("Can't clear bound outputs."),un.set(e,[f,m,g,_,$,!1]));for(let[Y,re]of await Promise.all(K))O[Y][2]=re;return dn("wasm ProcessOutputTensor"),O}finally{o.webnnOnRunEnd?.(f),o.stackRestore(V),r.forEach(W=>{W&&W[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(W[2].gpuBuffer)}),i.forEach(W=>{W&&W[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(W[2].gpuBuffer)}),M.forEach(W=>o._OrtReleaseTensor(W)),P.forEach(W=>o._OrtReleaseTensor(W)),T.forEach(W=>o._free(W)),R!==0&&o._OrtReleaseRunOptions(R),z.forEach(W=>o._free(W));for(let W of s){let O=Dn.get(W)-1;O===0?Dn.delete(W):Dn.set(W,O)}}},Ql=e=>{let t=Fe(),r=un.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&We("Can't get an profile file name."),t._OrtFree(i)},Jl=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),Mr,ar,wi,Ta,Sa,so,Il,oo,Ln,Un,cf,Yf,Qf,Jf,eh,th,rh,nh,ih,ah,ed=ze(()=>{"use strict";cn(),Xf(),Vn(),Wl(),Hl(),Mr=()=>!!tt.wasm.proxy&&typeof document<"u",wi=!1,Ta=!1,Sa=!1,oo=new Map,Ln=(e,t)=>{let r=oo.get(e);r?r.push(t):oo.set(e,[t])},Un=()=>{if(wi||!Ta||Sa||!ar)throw new Error("worker not ready")},cf=e=>{switch(e.data.type){case"init-wasm":wi=!1,e.data.err?(Sa=!0,Il[1](e.data.err)):(Ta=!0,Il[0]()),so&&(URL.revokeObjectURL(so),so=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=oo.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Yf=async()=>{if(!Ta){if(wi)throw new Error("multiple calls to 'initWasm()' detected.");if(Sa)throw new Error("previous call to 'initWasm()' failed.");if(wi=!0,Mr())return new Promise((e,t)=>{ar?.terminate(),Df().then(([r,n])=>{try{ar=n,ar.onerror=a=>t(a),ar.onmessage=cf,Il=[e,t];let i={type:"init-wasm",in:tt};!i.in.wasm.wasmPaths&&(r||Al)&&(i.in.wasm.wasmPaths={wasm:new URL("ort-wasm-simd-threaded.asyncify.wasm",import.meta.url).href}),ar.postMessage(i),so=r}catch(i){t(i)}},t)});try{await Fl(tt.wasm),await jl(tt),Ta=!0}catch(e){throw Sa=!0,e}finally{wi=!1}}},Qf=async e=>{if(Mr())return Un(),new Promise((t,r)=>{Ln("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:tt}};ar.postMessage(n)});await Kl(tt,e)},Jf=async e=>Mr()?(Un(),new Promise((t,r)=>{Ln("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};ar.postMessage(n,[e.buffer])})):ho(e),eh=async(e,t)=>{if(Mr()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Un(),new Promise((r,n)=>{Ln("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),ar.postMessage(i,a)})}else return Zl(e,t)},th=async e=>{if(Mr())return Un(),new Promise((t,r)=>{Ln("release",[t,r]);let n={type:"release",in:e};ar.postMessage(n)});Xl(e)},rh=async e=>{if(Mr())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await mo(e):e;return Kf(t)},nh=async e=>{if(Mr())throw new Error("LoRA adapter is not supported for proxy.");Zf(e)},ih=async(e,t,r,n,i,a,s)=>{if(Mr()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Un(),new Promise((o,u)=>{Ln("run",[o,u]);let c=r,f={type:"run",in:{sessionId:e,inputIndices:t,inputs:c,outputIndices:n,options:a}};ar.postMessage(f,Jl(c))})}else return Yl(e,t,r,n,i,a,s)},ah=async e=>{if(Mr())return Un(),new Promise((t,r)=>{Ln("end-profiling",[t,r]);let n={type:"end-profiling",in:e};ar.postMessage(n)});Ql(e)}}),td,sh=ze(()=>{"use strict";cn(),ed(),td=class{async loadAdapter(e){Kr(),this.adapterId=await rh(e),Zr()}async dispose(){return nh(this.adapterId)}}}),Cl,pf,oh,c1=ze(()=>{"use strict";cn(),sh(),ed(),vi(),Ul(),Hl(),Cl=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},pf=e=>{switch(e[3]){case"cpu":return new wr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Vl(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return wr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!ql(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return wr.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},oh=class{async fetchModelAndCopyToWasmMemory(e){return Jf(await mo(e))}async loadModel(e,t){Kr();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await eh(r,t),Zr()}async dispose(){return th(this.sessionId)}async run(e,t,r,n=[]){Kr();let i=n.map(_=>{if(!(_ instanceof td))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return _.adapterId}),a=[],s=[];Object.entries(e).forEach(_=>{let $=_[0],S=_[1],A=this.inputNames.indexOf($);if(A===-1)throw new Error(`invalid input '${$}'`);a.push(S),s.push(A)});let o=[],u=[];Object.entries(t).forEach(_=>{let $=_[0],S=_[1],A=this.outputNames.indexOf($);if(A===-1)throw new Error(`invalid output '${$}'`);o.push(S),u.push(A)});let c=a.map((_,$)=>Cl(_,()=>`input "${this.inputNames[s[$]]}"`)),f=o.map((_,$)=>_?Cl(_,()=>`output "${this.outputNames[u[$]]}"`):null),m=await ih(this.sessionId,s,c,u,f,r,i),g={};for(let _=0;_<m.length;_++)g[this.outputNames[u[_]]]=o[_]??pf(m[_]);return Zr(),g}startProfiling(){}endProfiling(){ah(this.sessionId)}}}),uh,p1=ze(()=>{"use strict";uh=e=>{if(e?.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),lh={};Ia(lh,{OnnxruntimeWebAssemblyBackend:()=>Ml,initializeFlags:()=>zl,wasmBackend:()=>dh});var zl,Ml,dh,f1=ze(()=>{"use strict";cn(),sh(),ed(),c1(),p1(),zl=()=>{(typeof tt.wasm.initTimeout!="number"||tt.wasm.initTimeout<0)&&(tt.wasm.initTimeout=0);let e=tt.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),tt.wasm.simd=!1),typeof tt.wasm.proxy!="boolean"&&(tt.wasm.proxy=!1),typeof tt.wasm.trace!="boolean"&&(tt.wasm.trace=!1),typeof tt.wasm.numThreads!="number"||!Number.isInteger(tt.wasm.numThreads)||tt.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)tt.wasm.numThreads=1;else{let t=typeof navigator>"u"?Fv("node:os").cpus().length:navigator.hardwareConcurrency;tt.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Ml=class{async init(e){zl(),await Yf(),await Qf(e)}async createInferenceSessionHandler(e,t){uh(t);let r=new oh;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new td;return await t.loadAdapter(e),t}},dh=new Ml});cn();cn();cn();var h1="1.31.1",m1=zf;{let e=(f1(),lo(lh)).wasmBackend;Gn("webgpu",e,5),Gn("webnn",e,5),Gn("cpu",e,10),Gn("wasm",e,10)}Object.defineProperty(tt.versions,"web",{value:h1,enumerable:!0});var mh=5960464477539063e-23,br=257,go=Math.SQRT1_2,ch=new Map,ph=new Map,nd=null,ad=200/3,yo=1e3,id=yo/ad,gh=Math.log(6.4)/27;function fh(e){return e>=yo?id+Math.log(e/yo)/gh:e/ad}function g1(e){return e>=id?yo*Math.exp(gh*(e-id)):e*ad}function y1(e){let n=new Float64Array(br);for(let f=0;f<br;f++)n[f]=8e3*f/(br-1);let i=fh(0),a=fh(8e3),s=e+2,o=new Float64Array(s);for(let f=0;f<s;f++)o[f]=g1(i+(a-i)*f/(s-1));let u=new Float64Array(s-1);for(let f=0;f<s-1;f++)u[f]=o[f+1]-o[f];let c=new Float32Array(e*br);for(let f=0;f<e;f++){let m=2/(o[f+2]-o[f]),g=f*br;for(let _=0;_<br;_++){let $=(n[_]-o[f])/u[f],S=(o[f+2]-n[_])/u[f+1];c[g+_]=Math.max(0,Math.min($,S))*m}}return c}function w1(e){let t=ch.get(e);return t||(t=y1(e),ch.set(e,t)),t}function b1(){let e=new Float64Array(512),t=56;for(let r=0;r<400;r++)e[t+r]=.5*(1-Math.cos(2*Math.PI*r/399));return e}function _1(){return nd||(nd=b1()),nd}function hh(e){let t=ph.get(e);if(t)return t;let r=Math.log2(e);if(1<<r!==e)throw new Error(`FFT size must be power-of-two. Received: ${e}`);let n=e>>1,i=new Float64Array(n),a=new Float64Array(n);for(let u=0;u<n;u++){let c=-2*Math.PI*u/e;i[u]=Math.cos(c),a[u]=Math.sin(c)}let s=new Uint32Array(e);for(let u=0;u<e;u++){let c=u,f=0;for(let m=0;m<r;m++)f=f<<1|c&1,c>>=1;s[u]=f}let o={cos:i,sin:a,bitrev:s};return ph.set(e,o),o}function v1(e,t,r,n){if(n.bitrev&&n.bitrev.length===r){let i=n.bitrev;for(let a=0;a<r;a++){let s=i[a];if(a<s){let o=e[a];e[a]=e[s],e[s]=o,o=t[a],t[a]=t[s],t[s]=o}}}else{let i=0;for(let a=0;a<r-1;a++){if(a<i){let o=e[a];e[a]=e[i],e[i]=o,o=t[a],t[a]=t[i],t[i]=o}let s=r>>1;for(;s<=i;)i-=s,s>>=1;i+=s}}if(r>=2)for(let i=0;i<r;i+=2){let a=i,s=i+1,o=e[s],u=t[s];e[s]=e[a]-o,t[s]=t[a]-u,e[a]+=o,t[a]+=u}if(r>=4)for(let i=0;i<r;i+=4){let a=i,s=i+2,o=e[s],u=t[s];e[s]=e[a]-o,t[s]=t[a]-u,e[a]+=o,t[a]+=u;let c=i+1,f=i+3,m=t[f],g=-e[f];e[f]=e[c]-m,t[f]=t[c]-g,e[c]+=m,t[c]+=g}if(r>=8)for(let i=0;i<r;i+=8){{let a=i,s=i+4,o=e[s],u=t[s];e[s]=e[a]-o,t[s]=t[a]-u,e[a]+=o,t[a]+=u}{let a=go,s=-go,o=i+1,u=o+4,c=e[u]*a-t[u]*s,f=e[u]*s+t[u]*a;e[u]=e[o]-c,t[u]=t[o]-f,e[o]+=c,t[o]+=f}{let a=i+2,s=a+4,o=t[s],u=-e[s];e[s]=e[a]-o,t[s]=t[a]-u,e[a]+=o,t[a]+=u}{let a=-go,s=-go,o=i+3,u=o+4,c=e[u]*a-t[u]*s,f=e[u]*s+t[u]*a;e[u]=e[o]-c,t[u]=t[o]-f,e[o]+=c,t[o]+=f}}for(let i=16;i<=r;i<<=1){let a=i>>1,s=r/i;for(let o=0;o<r;o+=i)for(let u=0;u<a;u++){let c=u*s,f=n.cos[c],m=n.sin[c],g=o+u,_=g+a,$=e[_]*f-t[_]*m,S=e[_]*m+t[_]*f;e[_]=e[g]-$,t[_]=t[g]-S,e[g]+=$,t[g]+=S}}}var _r=class{constructor(t={}){this.nMels=t.nMels||128,this.melFilterbank=w1(this.nMels),this.hannWindow=_1(),this.twiddles=hh(512),this.twiddlesHalf=hh(256),this._fftRe=new Float64Array(256),this._fftIm=new Float64Array(256),this._powerBuf=new Float32Array(br),this._paddedBuffer=null,this.fbBounds=new Int32Array(this.nMels*2);for(let r=0;r<this.nMels;r++){let n=r*br,i=-1,a=-1;for(let s=0;s<br;s++)this.melFilterbank[n+s]>0&&(i===-1&&(i=s),a=s);i===-1&&(i=0,a=-1),this.fbBounds[r*2]=i,this.fbBounds[r*2+1]=a+1}}process(t){let{rawMel:r,nFrames:n,featuresLen:i}=this.computeRawMel(t);return i===0?{features:new Float32Array(0),length:0}:{features:this.normalizeFeatures(r,n,i),length:i}}computeRawMel(t,r=0,n=null){let i=t.length;if(i===0)return{rawMel:n?n.subarray(0,0):new Float32Array(0),nFrames:0,featuresLen:0};let a=256,s=i+2*a,o=!1;if(!this._paddedBuffer||this._paddedBuffer.length<s){let E=Math.ceil(s*1.2);this._paddedBuffer=new Float64Array(E),o=!0}let u=this._paddedBuffer;u[a]=Math.fround(t[0]);for(let E=1;E<i;E++)u[a+E]=Math.fround(t[E]-.97*t[E-1]);o||u.fill(0,a+i,s);let c=Math.floor((s-512)/160)+1,f=Math.floor(i/160);if(f===0)return{rawMel:new Float32Array(0),nFrames:0,featuresLen:0};let m=this.nMels*c,g;if(n&&n.length>=m){if(g=n.subarray(0,m),r>0)for(let E=0;E<this.nMels;E++)g.fill(0,E*c,E*c+r)}else g=new Float32Array(m);let _=this._fftRe,$=this._fftIm,S=this._powerBuf,A=this.hannWindow,k=this.melFilterbank,x=this.nMels,R=this.twiddles,z=this.twiddlesHalf,M=this.fbBounds,P=256,T=P>>1;for(let E=r;E<c;E++){let V=E*160;for(let W=0;W<P;W++){let O=W<<1;_[W]=u[V+O]*A[O],$[W]=u[V+O+1]*A[O+1]}v1(_,$,P,z);let Z=_[0],J=$[0];S[0]=(Z+J)*(Z+J),S[P]=(Z-J)*(Z-J);for(let W=1;W<T;W++){let O=_[W],K=$[W],Y=_[P-W],re=$[P-W],se=.5*(O+Y),ue=.5*(K-re),q=.5*(K+re),X=-.5*(O-Y),ne=R.cos[W],le=R.sin[W],_e=q*ne-X*le,Ve=q*le+X*ne,it=se+_e,Je=ue+Ve;S[W]=it*it+Je*Je;let Me=se-_e,Oe=ue-Ve;S[P-W]=Me*Me+Oe*Oe}let Q=_[T],te=$[T];S[T]=Q*Q+te*te;for(let W=0;W<x;W++){let O=0,K=W*br,Y=M[W*2],re=M[W*2+1];for(let se=Y;se<re;se++)O+=S[se]*k[K+se];g[W*c+E]=Math.log(O+mh)}}return{rawMel:g,nFrames:c,featuresLen:f}}normalizeFeatures(t,r,n,i=null){let a=this.nMels,s=a*n,o;i&&i.length>=s?o=i.subarray(0,s):o=new Float32Array(s);for(let u=0;u<a;u++){let c=u*r,f=u*n,m=0;for(let S=0;S<n;S++)m+=t[c+S];let g=m/n,_=0;for(let S=0;S<n;S++){let A=t[c+S]-g;_+=A*A}let $=n>1?1/(Math.sqrt(_/(n-1))+1e-5):0;for(let S=0;S<n;S++)o[f+S]=(t[c+S]-g)*$}return o}},Ca=class{constructor(t={}){this.preprocessor=new _r({nMels:t.nMels||128}),this.nMels=this.preprocessor.nMels,this.boundaryFrames=t.boundaryFrames||3,this._cachedRawMel=null,this._cachedNFrames=0,this._cachedAudioLen=0,this._cachedFeaturesLen=0,this._rawBuffers=[null,null],this._bufIdx=0,this._featuresBuffer=null}reset(){this._cachedRawMel=null,this._cachedNFrames=0,this._cachedAudioLen=0,this._cachedFeaturesLen=0,this._bufIdx=0}process(t,r=0){let n=t.length;if(n===0)return{features:new Float32Array(0),length:0,cached:!1,cachedFrames:0,newFrames:0};let i=r>0&&this._cachedRawMel!==null&&r<=this._cachedAudioLen,a=Math.floor(n/160)+1,s=this.nMels*a,o=this._rawBuffers[this._bufIdx];if(!o||o.length<s){let A=Math.ceil(s*1.2);o=new Float32Array(A),this._rawBuffers[this._bufIdx]=o}let u=Math.floor(n/160),c=this.nMels*u;if(!this._featuresBuffer||this._featuresBuffer.length<c){let A=Math.ceil(c*1.2);this._featuresBuffer=new Float32Array(A)}if(!i){let{rawMel:A,nFrames:k,featuresLen:x}=this.preprocessor.computeRawMel(t,0,o),R=this.preprocessor.normalizeFeatures(A,k,x,this._featuresBuffer);return this._cachedRawMel=A,this._cachedNFrames=k,this._cachedAudioLen=n,this._cachedFeaturesLen=x,this._bufIdx^=1,{features:new Float32Array(R),length:x,cached:!1,cachedFrames:0,newFrames:x}}let f=Math.floor(r/160),m=Math.max(0,Math.min(f-this.boundaryFrames,this._cachedFeaturesLen)),{rawMel:g,nFrames:_,featuresLen:$}=this.preprocessor.computeRawMel(t,m,o);if(m>0&&this._cachedRawMel)for(let A=0;A<this.nMels;A++){let k=A*this._cachedNFrames,x=A*_;g.set(this._cachedRawMel.subarray(k,k+m),x)}let S=this.preprocessor.normalizeFeatures(g,_,$,this._featuresBuffer);return this._cachedRawMel=g,this._cachedNFrames=_,this._cachedAudioLen=n,this._cachedFeaturesLen=$,this._bufIdx^=1,{features:new Float32Array(S),length:$,cached:!0,cachedFrames:m,newFrames:$-m}}clear(){this.reset()}},yh={SAMPLE_RATE:16e3,N_FFT:512,WIN_LENGTH:400,HOP_LENGTH:160,PREEMPH:.97,LOG_ZERO_GUARD:mh,N_FREQ_BINS:br};async function Wo({backend:e="webgpu",wasmPaths:t,numThreads:r}={}){let n;try{let i=await Promise.resolve().then(()=>(B_(),R_));n=i.default||i,console.log("[Parakeet.js] ORT structure:",{hasDefault:!!i.default,hasEnv:!!n.env,hasWasm:!!n.env?.wasm,hasWebgpu:!!n.env?.webgpu,keys:Object.keys(n).slice(0,10)}),n.env||(console.log("[Parakeet.js] Trying alternative access patterns..."),console.log("[Parakeet.js] ortModule keys:",Object.keys(i)),i.ort&&(n=i.ort,console.log("[Parakeet.js] Found ort in ortModule.ort")))}catch(i){throw console.error("[Parakeet.js] Failed to import onnxruntime-web:",i),new Error("Failed to load ONNX Runtime Web. Please check your network connection.")}if(!n||!n.env)throw new Error("ONNX Runtime Web loaded but env is not available. This might be a bundling issue.");if(!n.env.wasm.wasmPaths){let a=n.env.versions?.common||"1.24.1";n.env.versions?.common||console.warn("Parakeet.js: Could not auto-detect onnxruntime-web version. Using fallback version; set ort.env.wasm.wasmPaths manually for best results."),n.env.wasm.wasmPaths=`https://cdn.jsdelivr.net/npm/onnxruntime-web@${a}/dist/`}if((e==="wasm"||e==="webgpu")&&(typeof SharedArrayBuffer<"u"?(n.env.wasm.numThreads=r||navigator.hardwareConcurrency||4,n.env.wasm.simd=!0,console.log(`[Parakeet.js] WASM configured with ${n.env.wasm.numThreads} threads, SIMD enabled`)):(console.warn("[Parakeet.js] SharedArrayBuffer not available - using single-threaded WASM"),n.env.wasm.numThreads=1),n.env.wasm.proxy=!1),e==="webgpu"){let i="gpu"in navigator;if(console.log(`[Parakeet.js] WebGPU supported: ${i}`),i)try{console.log("[Parakeet.js] WebGPU will be initialized automatically when creating session")}catch(a){console.warn("[Parakeet.js] WebGPU initialization failed:",a),console.warn("[Parakeet.js] Falling back to WASM"),e="wasm"}else console.warn("[Parakeet.js] WebGPU not supported \u2013 falling back to WASM"),e="wasm"}return typeof globalThis<"u"&&(globalThis.ort=n),n}async function F2(e){let t=await fetch(e);if(!t.ok)throw new Error(`Failed to fetch ${e}: ${t.status}`);return t.text()}var Fo=class e{constructor(t){this.id2token=t,this.blankToken="<blk>",this.blankId=t.findIndex(r=>r==="<blk>"),this.blankId===-1&&(console.warn("[ParakeetTokenizer] Blank token <blk> not found in vocabulary, defaulting to 1024"),this.blankId=1024),this.sanitizedTokens=this.id2token.map(r=>r&&r.replace(/\u2581/g," "))}static async fromUrl(t){let n=(await F2(t)).split(/\r?\n/).filter(Boolean),i=[];for(let a of n){let[s,o]=a.split(/\s+/),u=parseInt(o,10);if(isNaN(u)||!s){console.warn(`[ParakeetTokenizer] Skipping invalid vocab line: ${JSON.stringify(a)}`);continue}i[u]=s}return new e(i)}decode(t){let r=[];for(let i of t){if(i===this.blankId)continue;let a=this.sanitizedTokens[i];a!==void 0&&r.push(a)}let n=r.join("");return n=n.replace(/^\s+/,""),n=n.replace(/\s+(?=[^\w\s])/g,""),n=n.replace(/\s+/g," "),n.trim()}};var Go=class{constructor(t,r={}){this.modelUrl=t,this.opts=r,this.opts.enableGraphCapture===void 0&&(this.opts.enableGraphCapture=this.opts.backend==="wasm"),this.session=null,this.ort=null,this._sessionPromise=null}async _ensureSession(){if(!this.session){if(this._sessionPromise){await this._sessionPromise;return}this._sessionPromise=(async()=>{this.ort=await Wo(this.opts);let t=this.opts.enableGraphCapture?{enableProfiling:this.opts.enableProfiling||!1,enableGraphCapture:!0}:{enableProfiling:this.opts.enableProfiling||!1},r=async()=>{try{return await this.ort.InferenceSession.create(this.modelUrl,t)}catch(n){let i=(n.message||"")+"";if(t.enableGraphCapture&&i.includes("graph capture"))return console.warn("[Preprocessor] Graph capture unsupported, retrying without it"),await this.ort.InferenceSession.create(this.modelUrl,{...t,enableGraphCapture:!1});throw n}};this.session=await r()})();try{await this._sessionPromise}catch(t){throw this._sessionPromise=null,t}finally{this.session&&(this._sessionPromise=null)}}}async process(t){await this._ensureSession();let r;t instanceof Float32Array?r=t.byteOffset===0&&t.buffer.byteLength===t.byteLength?t:new Float32Array(t):r=new Float32Array(t);let n=new this.ort.Tensor("float32",r,[1,r.length]),i=new BigInt64Array([BigInt(r.length)]),a=new this.ort.Tensor("int64",i,[1]),s={waveforms:n,waveforms_lens:a},o=await this.session.run(s),u=o.features,c=o.features_lens,f=new Float32Array(u.data),m=Number(c.data[0]);return n.dispose?.(),a.dispose?.(),u.dispose?.(),c.dispose?.(),{features:f,length:m}}};function G2(e){if(!(e instanceof Float32Array||e instanceof Float64Array))throw new TypeError("ParakeetModel.transcribeLongAudio expected audio to be Float32Array or Float64Array.");for(let t=0;t<e.length;++t)if(!Number.isFinite(e[t]))throw new Error(`ParakeetModel.transcribeLongAudio expected finite audio samples; found ${e[t]} at index ${t}.`)}function V2(e){let t=Number(e);return!Number.isFinite(t)||t<=0?0:Math.max(20,Math.min(180,t))}function q2(e){return{audioDurationS:e,preprocess_ms:0,encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:0,cached_frames:0,new_frames:0,hasMetrics:!1,hasMelCache:!1}}function ii(e,t,r){typeof r=="number"&&Number.isFinite(r)&&(e[t]+=r)}function N_(e,t){!t||typeof t!="object"||(e.hasMetrics=!0,ii(e,"preprocess_ms",t.preprocess_ms),ii(e,"encode_ms",t.encode_ms),ii(e,"decode_ms",t.decode_ms),ii(e,"tokenize_ms",t.tokenize_ms),ii(e,"total_ms",t.total_ms),t.mel_cache&&typeof t.mel_cache=="object"&&(e.hasMelCache=!0,ii(e,"cached_frames",t.mel_cache.cached_frames),ii(e,"new_frames",t.mel_cache.new_frames)))}function jc(e){if(!e?.hasMetrics)return null;let t=e.total_ms>0?e.total_ms:e.preprocess_ms+e.encode_ms+e.decode_ms+e.tokenize_ms,r={preprocess_ms:e.preprocess_ms,encode_ms:e.encode_ms,decode_ms:e.decode_ms,tokenize_ms:e.tokenize_ms,total_ms:t,rtf:t>0?e.audioDurationS/(t/1e3):0};return e.hasMelCache&&(r.mel_cache={cached_frames:e.cached_frames,new_frames:e.new_frames}),r}function Kc(e){let t="";for(let r of e){let n=r?.text??"";n&&(t?/^[,.;:!?)}\]]+$/.test(n)?t+=n:t+=` ${n}`:t=n)}return t}function P_(e){return e.map(t=>({text:t.text,timestamp:[t.start_time,t.end_time]}))}function D_(e){return String(e??"").normalize("NFKC").toLowerCase().replace(/^[("'“‘\[{]+/g,"").replace(/[.,!?;:)"'”’\]}]+$/g,"").trim()}function L_(e){return String(e??"").normalize("NFKC").toLowerCase().trim()}function ai(e){let t=[];for(let r of e){let n=t.at(-1),i=D_(n?.text),a=D_(r?.text);if(n&&i===a&&(i.length>0||L_(n.text)===L_(r.text))&&r.start_time<n.end_time){let s=n.end_time-n.start_time;r.end_time-r.start_time>s&&(t[t.length-1]=r);continue}t.push(r)}return t}var H2=/[!?…](?:["')\]]+)?$/u,j2=/\.(?:["')\]]+)?$/u,K2=/["')\]]+$/gu,Z2=/^[("'“‘\[{]+/u,X2=/^(?:[A-Z]\.){2,}$/,Y2=/^[A-Z]\.$/,Q2=/^(?:[IVXLCDM]+)\.$/i,J2=/^\d+\.$/,e$=3,t$=new Set(["mr.","mrs.","ms.","dr.","prof.","sr.","jr.","vs.","etc.","e.g.","i.e."]);function r$(e){return String(e??"").replace(K2,"")}function n$(e){let t=String(e??"").replace(Z2,"");return/^[A-Z]/.test(t)}function i$(e,t,r=0){if(!t)return!1;if(r>=e$)return!0;let n=String(e?.text??"");if(!n)return!1;if(H2.test(n))return!0;if(!j2.test(n))return!1;let i=r$(n),a=i.toLowerCase();return t$.has(a)||X2.test(i)||Y2.test(i)||Q2.test(i)||J2.test(i)?!1:n$(t.text)}function F_(e){if(!Array.isArray(e)||e.length===0)return[];let t=[],r=[];for(let n=0;n<e.length;++n){let i=e[n];r.push(i);let a=e[n+1]??null,s=a?Math.max(0,a.start_time-i.end_time):0;i$(i,a,s)&&(t.push({words:r,text:Kc(r),timestamp:[r[0].start_time,r[r.length-1].end_time]}),r=[])}return r.length>0&&t.push({words:r,text:Kc(r),timestamp:[r[0].start_time,r[r.length-1].end_time]}),t}function G_(e,t=""){return!Array.isArray(e)||e.length===0?t?[{text:t,timestamp:[0,0]}]:[]:F_(e).map(r=>({text:r.text,timestamp:r.timestamp}))}function a$(e){return e.flatMap(t=>t.words)}function s$(e,t){let r=Array.isArray(e)?e:[],n=Array.isArray(t)?t:[];if(r.length===0)return ai(n);if(n.length===0)return ai(r);let i=r[0].start_time;return n[0].start_time<=i+1e-6?ai(n):ai([...r,...n])}function U_(e){return String(e??"").normalize("NFKC").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}function o$(e,t){let r=U_(t.text);return r?e.some(n=>U_(n.text)===r&&Math.abs(n.timestamp[1]-t.timestamp[1])<.15):!1}function W_(e,t){o$(e,t)||e.push(t)}function u$(e,t){let r=e,n=.5+1;for(let i=0;i<t.length-1;++i){let a=t[i],s=t[i+1],o=a.end_time,u=s.start_time;if(!(u-o<.2))for(let f of[o,u]){if(f+1e-6<e)continue;let m=f-e;m<=.5&&m<n&&(r=f,n=m)}}return r}async function l$({audio:e,samplingRate:t,chunkLengthS:r,baseTimeOffset:n,transcribeWindow:i}){let a=e.length/t,s=Math.min(10,Math.max(0,r-1)),o=Math.max(1,r-s),u=Math.max(4,Math.ceil(Math.max(0,a-r)/1)+2),c=[],f=[],m="",g=0,_=!1;for(let k=0;k<u&&g<a-1e-6;++k){let x=Math.min(a,g+r),R=Math.max(0,Math.min(e.length-1,Math.floor(g*t))),z=Math.max(R+1,Math.min(e.length,Math.ceil(x*t))),M=e.subarray(R,z),P=x>=a-1e-6,T=await i(M,n+g);m=T.text??m;let E=Array.isArray(T.words)?T.words:[],V=_?s$(f,E):ai(E),Z=F_(V);if(P){for(let Q of Z)W_(c,Q);f=[];break}if(Z.length>1){let Q=Z[Z.length-1],te=Q.timestamp[0],W=Math.max(0,te-n);if(W>=g+1-1e-6){let O=Z.slice(0,-1);for(let Y of O)W_(c,Y);f=ai(Q.words);let K=Math.min(a,Math.max(0,u$(te,V)-n));if(_=K>W+1e-6,K>g+1e-6){g=K;continue}}}f=V,_=!0;let J=Math.min(a,g+o);if(J<=g+1e-6)break;g=J}let $=ai([...a$(c),...f]),S=$.length>0?Kc($):String(m??"").trim(),A=G_($,S);return{text:S,words:$,chunks:A}}async function V_(e,t,r=16e3,n={}){if(G2(t),typeof r!="number"||!Number.isFinite(r)||r<=0)throw new Error("ParakeetModel.transcribeLongAudio expected `sampleRate` to be a positive finite number.");let{returnTimestamps:i=!1,chunkLengthS:a=0,timeOffset:s=0,...o}=n;if(typeof s!="number"||!Number.isFinite(s)||s<0)throw new Error("ParakeetModel.transcribeLongAudio expected `timeOffset` to be a finite non-negative number.");let u=i==="word",c=i===!0||u,f=V2(a),m=t.length/r,g=f<=0&&m>180,_=f>0?f:g?90:0,$=q2(m),S=async(R,z)=>{let M=await e.transcribe(R,r,{...o,_skipAudioValidation:!0,returnTimestamps:!0,timeOffset:z});return N_($,M.metrics),{text:M.utterance_text??"",words:Array.isArray(M.words)?M.words:[]}};if(_>0){let R=await l$({audio:t,samplingRate:r,chunkLengthS:_,baseTimeOffset:s,transcribeWindow:S}),z={text:R.text,metrics:jc($)};return c&&(z.words=R.words,z.chunks=u?P_(R.words):R.chunks),z}let A=await e.transcribe(t,r,{...o,_skipAudioValidation:!0,returnTimestamps:c,timeOffset:s});N_($,A.metrics);let k=A.utterance_text??"";if(!c)return{text:k,metrics:jc($)};let x=Array.isArray(A.words)?A.words:[];return{text:k,words:x,chunks:u?P_(x):G_(x,k),metrics:jc($)}}function d$(e,t){if(!(e instanceof Float32Array||e instanceof Float64Array))return e;let r=null,n=0;for(let i=0;i<e.length;++i)Number.isFinite(e[i])||(r||(r=e.slice()),r[i]=0,n+=1);return r?(console.warn(`[Parakeet.js] ${t} received ${n} non-finite audio sample(s); replacing them with 0 for compatibility.`),r):e}function c$(e,t){return Number.isFinite(e)?e:(console.warn(`[Parakeet.js] ${t} received non-finite timeOffset; using 0 for compatibility.`),0)}var Vo=class e{constructor({tokenizer:t,encoderSession:r,joinerSession:n,preprocessor:i,ort:a,subsampling:s=8,windowStride:o=.01,normalizer:u=g=>g,onnxPreprocessor:c=null,nMels:f,maxIncrementalCacheSize:m=50}){this.tokenizer=t,this.encoderSession=r,this.joinerSession=n,this.preprocessor=i,this.ort=a,this._onnxPreprocessor=c,this._jsPreprocessor=i instanceof _r?i:null,this._incrementalMel=i instanceof _r?new Ca({nMels:i.nMels}):null,this.blankId=t.blankId,this.predHidden=640,this.predLayers=2,this.maxTokensPerStep=10;let g=this.predLayers,_=this.predHidden,$=g*1*_,S=new Float32Array($);this._combState1=new a.Tensor("float32",S,[g,1,_]),this._combState2=new a.Tensor("float32",S.slice(),[g,1,_]),this._normalizer=u,this.subsampling=s,this.windowStride=o,this._nMels=f||128,this._targetIdArray=new Int32Array(1),this._targetTensor=new a.Tensor("int32",this._targetIdArray,[1,1]),this._targetLenArray=new Int32Array([1]),this._targetLenTensor=new a.Tensor("int32",this._targetLenArray,[1]),this._encoderFrameBuffer=null,this._encoderFrameTensor=null,this._incrementalCache=new Map,this.maxIncrementalCacheSize=m,this._warnedMissingDecoderStates=!1,this._warnedMissingDurationLogits=!1}static async fromUrls(t){let{encoderUrl:r,decoderUrl:n,tokenizerUrl:i,preprocessorUrl:a,encoderDataUrl:s,decoderDataUrl:o,filenames:u,backend:c="webgpu-hybrid",wasmPaths:f,subsampling:m=8,windowStride:g=.01,verbose:_=!1,enableProfiling:$=!1,enableGraphCapture:S,cpuThreads:A=void 0,preprocessorBackend:k="js",nMels:x}=t,R=k==="js";if(console.log(`[Parakeet.js] Preprocessor backend requested: '${k}' \u2192 ${R?"JS (mel.js)":"ONNX"}`),!r||!n||!i||!a&&!R)throw new Error('fromUrls requires encoderUrl, decoderUrl, tokenizerUrl and preprocessorUrl (preprocessorUrl not needed if preprocessorBackend="js")');let z=c;c.startsWith("webgpu")&&(z="webgpu");let M=await Wo({backend:z,wasmPaths:f,numThreads:A}),P=!!S&&c==="webgpu-strict",T=c==="wasm",E={executionProviders:[],graphOptimizationLevel:"all",executionMode:"parallel",enableCpuMemArena:!0,enableMemPattern:!0,enableProfiling:$,enableGraphCapture:P,logSeverityLevel:_?0:2};c==="webgpu-hybrid"?E.executionProviders=[{name:"webgpu",deviceType:"gpu",powerPreference:"high-performance"},"wasm"]:c==="webgpu-strict"?E.executionProviders=[{name:"webgpu",deviceType:"gpu",powerPreference:"high-performance"}]:c==="wasm"&&(E.executionProviders=["wasm"]),console.log(`[Parakeet.js] Creating ONNX sessions with execution mode '${c}'. Providers:`,E.executionProviders),_&&console.log("[Parakeet.js] Verbose logging enabled for ONNX Runtime.");let V={...E};s&&u?.encoder&&(V.externalData=[{data:s,path:u.encoder+".data"}]);let Z={...E};o&&u?.decoder&&(Z.externalData=[{data:o,path:u.decoder+".data"}]),c.startsWith("webgpu")&&(Z.executionProviders=["wasm"]);async function J(ne,le){try{return await M.InferenceSession.create(ne,le)}catch(_e){let Ve=(_e.message||"")+"";if(le.enableGraphCapture&&Ve.includes("graph capture")){console.warn("[Parakeet] Graph-capture unsupported for this model/backend; retrying without it");let it={...le,enableGraphCapture:!1};return await M.InferenceSession.create(ne,it)}throw _e}}let Q=Fo.fromUrl(i),te=x||128,W=new _r({nMels:te}),O=null;!R&&a?(O=new Go(a,{backend:"wasm",wasmPaths:f,enableProfiling:$,enableGraphCapture:!1,numThreads:A}),console.log(`[Parakeet.js] ONNX preprocessor session created (${te} mel bins)`)):!R&&!a&&console.warn("[Parakeet.js] ONNX preprocessor requested but no URL provided \u2014 falling back to JS");let K=R?W:O||W,Y=Promise.resolve(K);console.log(`[Parakeet.js] Active preprocessor: ${(K===W?"js":"onnx")==="js"?"JS (mel.js) \u2014 no ONNX preprocessor needed":"ONNX (nemo128.onnx)"}, ${te} mel bins`);let se,ue;c==="webgpu-hybrid"?(se=await J(r,V),ue=await J(n,Z)):[se,ue]=await Promise.all([J(r,V),J(n,Z)]);let[q,X]=await Promise.all([Q,Y]);try{let ne=new Float32Array(1600);await X.process(ne),_&&console.log("[Parakeet.js] Preprocessor warmed up")}catch(ne){console.warn("[Parakeet.js] Preprocessor warm-up failed (non-fatal):",ne.message)}return new e({tokenizer:q,encoderSession:se,joinerSession:ue,preprocessor:X,ort:M,subsampling:m,windowStride:g,onnxPreprocessor:O!==X?O:null,nMels:te})}async _runCombinedStep(t,r,n=null){let i=typeof r=="number"?r:this.blankId;this._targetIdArray[0]=i;let a=n?.state1||this._combState1,s=n?.state2||this._combState2,o={encoder_outputs:t,targets:this._targetTensor,target_length:this._targetLenTensor,input_states_1:a,input_states_2:s},u=await this.joinerSession.run(o),c=u.outputs,f=u.output_states_1,m=u.output_states_2,g=new Set;for(let M of Object.values(u))!M||typeof M.dispose!="function"||g.has(M)||(g.add(M),!(M===c||M===f||M===m)&&M.dispose());let _=this.tokenizer.id2token.length,$=M=>{c?.dispose?.();let P=new Set,T=E=>{if(E)for(let V of[E.state1,E.state2])!V||V===this._combState1||V===this._combState2||P.has(V)||(P.add(V),V.dispose?.())};throw T({state1:f,state2:m}),T(n),new Error(M)};(!c||!c.data||typeof c.data.subarray!="function")&&$("ParakeetModel decoder output did not include a valid `outputs` tensor.");let S=c.data;S.length<_&&$(`ParakeetModel decoder output is too small (${S.length}) for vocab size ${_}.`);let A=S.length,k=S.subarray(0,_),x=S.subarray(_,A);(!f||!m)&&!this._warnedMissingDecoderStates&&(this._warnedMissingDecoderStates=!0,console.warn("[Parakeet.js] Decoder output did not include both decoder state tensors; reusing the previous state for compatibility.")),x.length===0&&!this._warnedMissingDurationLogits&&(this._warnedMissingDurationLogits=!0,console.warn("[Parakeet.js] Decoder output did not include TDT duration logits; defaulting duration step to 0 for compatibility."));let R=0;if(x.length){let M=-1/0;for(let P=0;P<x.length;++P)x[P]>M&&(M=x[P],R=P)}return{tokenLogits:k,step:R,newState:{state1:f||a,state2:m||s},_logitsTensor:c}}_snapshotDecoderState(t){if(!t)return null;let r=t.state1,n=t.state2;return{s1:new Float32Array(r.data),s2:new Float32Array(n.data),dims1:r.dims.slice(),dims2:n.dims.slice()}}_restoreDecoderState(t){if(!t)return null;let r=new this.ort.Tensor("float32",new Float32Array(t.s1),t.dims1),n=new this.ort.Tensor("float32",new Float32Array(t.s2),t.dims2);return{state1:r,state2:n}}async computeFeatures(t,r=16e3,n={}){let{prefixSamples:i=0,_skipAudioValidation:a=!1}=n,s=a?t:d$(t,"ParakeetModel.computeFeatures");if(this._incrementalMel&&i>0){let f=this._incrementalMel.process(s,i),m=f.length;return{features:f.features,T:m,melBins:this._nMels,cached:f.cached,cachedFrames:f.cachedFrames,newFrames:f.newFrames}}let{features:o,length:u}=await this.preprocessor.process(s),c=o.length/this._nMels;return{features:o,T:c,melBins:this._nMels,validLength:u}}setPreprocessorBackend(t){if(t==="onnx"){if(!this._onnxPreprocessor)throw new Error("ONNX preprocessor not available. Load model with preprocessorUrl to enable ONNX backend.");this.preprocessor=this._onnxPreprocessor,this._incrementalMel=null,console.log("[Parakeet.js] Switched to ONNX preprocessor")}else if(t==="js")this._jsPreprocessor||(this._jsPreprocessor=new _r({nMels:128})),this.preprocessor=this._jsPreprocessor,this._incrementalMel=new Ca({nMels:this._jsPreprocessor.nMels}),console.log("[Parakeet.js] Switched to JS preprocessor (incremental caching enabled)");else throw new Error(`Unknown preprocessor backend: ${t}. Use 'js' or 'onnx'.`)}getPreprocessorBackend(){return this.preprocessor instanceof _r?"js":"onnx"}resetMelCache(){this._incrementalMel&&this._incrementalMel.reset()}clearIncrementalCache(){this._incrementalCache.clear()}_disposeDecoderState(t,r=null){t&&(t.state1&&t.state1!==this._combState1&&t.state1!==r?.state1&&t.state1.dispose?.(),t.state2&&t.state2!==this._combState2&&t.state2!==r?.state2&&t.state2.dispose?.())}getFrameTimeStride(){return this.subsampling*this.windowStride}frameToTime(t,r=0){return r+t*this.getFrameTimeStride()}getStreamingConstants(){return{subsampling:this.subsampling,windowStride:this.windowStride,frameTimeStride:this.getFrameTimeStride(),melBins:this._nMels,blankId:this.blankId,maxTokensPerStep:this.maxTokensPerStep}}async transcribe(t,r=16e3,n={}){let{returnTimestamps:i=!1,returnConfidences:a=!1,temperature:s=1,debug:o=!1,enableProfiling:u=!0,skipCMVN:c=!1,frameStride:f=1,previousDecoderState:m=null,returnDecoderState:g=!1,timeOffset:_=0,returnTokenIds:$=!1,returnFrameIndices:S=!1,returnLogProbs:A=!1,returnTdtSteps:k=!1,prefixSamples:x=0,precomputedFeatures:R=null,_skipAudioValidation:z=!1}=n,M=c$(_,"ParakeetModel.transcribe"),P=o||u,T,E=0,V=0,Z=0,J=0;P&&(T=performance.now());let Q,te,W,O,K,Y=R?"mel-worker":this.getPreprocessorBackend();if(R)Q=R.features,te=R.T,W=R.melBins,O={},console.log(`[Parakeet] Preprocessor: mel-worker (precomputed ${te} frames \xD7 ${W} mel bins, 0 ms)`);else if(P){let ce=performance.now();({features:Q,T:te,melBins:W,validLength:K,...O}=await this.computeFeatures(t,r,{prefixSamples:x,_skipAudioValidation:z})),E=performance.now()-ce;let Ie=O?.cached?` (cached: ${O.cachedFrames} frames, new: ${O.newFrames} frames)`:"";console.log(`[Parakeet] Preprocessor: ${Y}, ${te} frames \xD7 ${W} mel bins, ${E.toFixed(1)} ms${Ie}`)}else({features:Q,T:te,melBins:W,validLength:K,...O}=await this.computeFeatures(t,r,{prefixSamples:x,_skipAudioValidation:z}));if(!Q||!Q.length||te<=0||W<=0)return{utterance_text:"",words:[],tokens:[],confidence_scores:{overall_log_prob:null,frame:null,frame_avg:null},metrics:P?{preprocess_ms:+E.toFixed(1),encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:+(performance.now()-T).toFixed(1),rtf:0}:null,is_final:!n?.incremental};let re=t?t.length/r:te*yh.HOP_LENGTH/r,se=new this.ort.Tensor("float32",Q,[1,W,te]),ue=K??te,q=new this.ort.Tensor("int64",BigInt64Array.from([BigInt(ue)]),[1]),X;try{if(P){let ce=performance.now(),Ie=await this.encoderSession.run({audio_signal:se,length:q});V=performance.now()-ce,X=Ie.outputs??Object.values(Ie)[0]}else{let ce=await this.encoderSession.run({audio_signal:se,length:q});X=ce.outputs??Object.values(ce)[0]}}finally{se.dispose?.(),q.dispose?.()}let[,ne,le]=X.dims,_e;if(X.dims.length===3&&X.dims[0]===1&&X.dims[1]===ne&&X.dims[2]===le){_e=new Float32Array(le*ne);let ce=X.data;for(let Ie=0;Ie<le;Ie++){let Ze=Ie*ne,ye=0;for(;ye<=ne-8;ye+=8){let pt=ye*le+Ie;_e[Ze+ye]=ce[pt],_e[Ze+ye+1]=ce[pt+le],_e[Ze+ye+2]=ce[pt+2*le],_e[Ze+ye+3]=ce[pt+3*le],_e[Ze+ye+4]=ce[pt+4*le],_e[Ze+ye+5]=ce[pt+5*le],_e[Ze+ye+6]=ce[pt+6*le],_e[Ze+ye+7]=ce[pt+7*le]}for(;ye<ne;ye++)_e[Ze+ye]=ce[ye*le+Ie]}}else console.warn("[Parakeet] Unexpected encoder output format:",X.dims),_e=new Float32Array(X.data);X.dispose?.(),(!this._encoderFrameBuffer||this._encoderFrameBuffer.length!==ne)&&(this._encoderFrameBuffer=new Float32Array(ne),this._encoderFrameTensor=new this.ort.Tensor("float32",this._encoderFrameBuffer,[1,ne,1]));let Ve=[],it=[],Je=[],Me=new Map,Oe=0,Ee=[],De=[],$e=[],xe=this.subsampling*this.windowStride,Le=0,Cr=M,bt=null;m&&(bt=this._restoreDecoderState(m),o&&console.log("[Parakeet] Restored decoder state from previous chunk"));let ct=0,et=n.incremental;if(et&&et.cacheKey){ct=Math.max(0,Math.min(le,Math.floor(((et.prefixSeconds||0)+1e-6)/xe)));let ce=this._incrementalCache.get(et.cacheKey);ce&&ce.prefixFrames===ct&&ce.D===ne&&(Le=ct,Cr=M+ct*xe,bt=this._restoreDecoderState(ce.state),o&&console.log(`[Parakeet] Incremental cache hit: skipping ${ct}/${le} frames (${(ct/le*100).toFixed(0)}%)`),this._incrementalCache.delete(et.cacheKey),this._incrementalCache.set(et.cacheKey,ce))}let Ut=0,er=P?performance.now():0,Wt=Le>0||ct===0;for(let ce=Le;ce<le;){let Ie=ce*ne;this._encoderFrameBuffer.set(_e.subarray(Ie,Ie+ne));let Ze=Ve.length?Ve[Ve.length-1]:this.blankId,{tokenLogits:ye,step:pt,newState:Gt,_logitsTensor:Br}=await this._runCombinedStep(this._encoderFrameTensor,Ze,bt),Be=-1/0,_t=0,Or=ye.length,Xe=0;for(;Xe<Or%8;Xe++)ye[Xe]>Be&&(Be=ye[Xe],_t=Xe);for(;Xe<Or;Xe+=8){let ot=ye[Xe],Ne=ye[Xe+1],Vt=ye[Xe+2],qt=ye[Xe+3],dr=ye[Xe+4],cr=ye[Xe+5],pr=ye[Xe+6],fr=ye[Xe+7];ot>Be&&(Be=ot,_t=Xe),Ne>Be&&(Be=Ne,_t=Xe+1),Vt>Be&&(Be=Vt,_t=Xe+2),qt>Be&&(Be=qt,_t=Xe+3),dr>Be&&(Be=dr,_t=Xe+4),cr>Be&&(Be=cr,_t=Xe+5),pr>Be&&(Be=pr,_t=Xe+6),fr>Be&&(Be=fr,_t=Xe+7)}let oi=Be;s!==1&&(oi=Be/s);let lr=1,rn=0;if(a||A){let ot=1/s,Ne=0,Vt=0,qt=0,dr=0,cr=0,pr=0,fr=0,nn=0,gt=0,an=ye.length;for(;gt<=an-8;gt+=8){let hr=(ye[gt]-Be)*ot,bn=(ye[gt+1]-Be)*ot,_n=(ye[gt+2]-Be)*ot,Ci=(ye[gt+3]-Be)*ot,ut=(ye[gt+4]-Be)*ot,Pr=(ye[gt+5]-Be)*ot,Dr=(ye[gt+6]-Be)*ot,Ai=(ye[gt+7]-Be)*ot;Ne+=Math.exp(hr),Vt+=Math.exp(bn),qt+=Math.exp(_n),dr+=Math.exp(Ci),cr+=Math.exp(ut),pr+=Math.exp(Pr),fr+=Math.exp(Dr),nn+=Math.exp(Ai)}let Nr=Ne+Vt+qt+dr+cr+pr+fr+nn;for(;gt<an;gt++)Nr+=Math.exp((ye[gt]-Be)*ot);if(lr=1/Nr,rn=Be*ot-oi-Math.log(Nr),a){let hr=Me.get(ce);hr?(hr.sum+=lr,hr.count+=1):Me.set(ce,{sum:lr,count:1}),Oe+=Math.log(lr)}}if(Br?.dispose?.(),_t!==this.blankId){if(this._disposeDecoderState(bt,Gt),bt=Gt,Ve.push(_t),S&&Ee.push(ce),A&&De.push(rn),k&&$e.push(pt),i){let ot=pt>0?pt:1,Ne=Math.min(le,ce+Math.max(1,ot)),Vt=Cr+ce*xe,qt=Cr+Ne*xe;it.push([Vt,qt])}a&&Je.push(lr),Ut+=1}else this._disposeDecoderState(Gt,bt);if(pt>0?(ce+=pt,Ut=0):(_t===this.blankId||Ut>=this.maxTokensPerStep)&&(ce+=f,Ut=0),et&&et.cacheKey&&!Wt&&ce>=ct){let ot=this._snapshotDecoderState(bt);if(!this._incrementalCache.has(et.cacheKey)&&this._incrementalCache.size>=this.maxIncrementalCacheSize){let Ne=this._incrementalCache.keys().next().value;o&&console.log(`[Parakeet] Incremental cache full (${this.maxIncrementalCacheSize}); evicting oldest entry: ${Ne}`),this._incrementalCache.delete(Ne)}this._incrementalCache.has(et.cacheKey)&&this._incrementalCache.delete(et.cacheKey),this._incrementalCache.set(et.cacheKey,{state:ot,prefixFrames:ct,D:ne}),Wt=!0}}P&&(Z=performance.now()-er);let Jr;P&&(Jr=performance.now());let en=this._normalizer(this.tokenizer.decode(Ve));if(P&&(J=performance.now()-Jr),!i&&!a){if(P){let Ze=performance.now()-T,ye=re/(Ze/1e3);console.log(`[Perf] RTF: ${ye.toFixed(2)}x (audio ${re.toFixed(2)} s, time ${(Ze/1e3).toFixed(2)} s)`),console.table({Preprocess:`${E.toFixed(1)} ms`,Encode:`${V.toFixed(1)} ms`,Decode:`${Z.toFixed(1)} ms`,Tokenize:`${J.toFixed(1)} ms`,Total:`${Ze.toFixed(1)} ms`})}let ce=P?{preprocess_ms:+E.toFixed(1),encode_ms:+V.toFixed(1),decode_ms:+Z.toFixed(1),tokenize_ms:+J.toFixed(1),total_ms:+(performance.now()-T).toFixed(1),rtf:+(re/((performance.now()-T)/1e3)).toFixed(2),preprocessor_backend:Y,mel_cache:O?.cached?{cached_frames:O.cachedFrames,new_frames:O.newFrames}:null}:null,Ie={utterance_text:en,words:[],metrics:ce,is_final:!m};return g&&(Ie.decoderState=this._snapshotDecoderState(bt)),$&&(Ie.tokenIds=Ve.slice()),S&&(Ie.frameIndices=Ee.slice()),A&&(Ie.logProbs=De.slice()),k&&(Ie.tdtSteps=$e.slice()),this._disposeDecoderState(bt,m),Ie}let Ft=[],St=[],kt="",Ar=0,Nt=0,Ke=[];if(Ve.forEach((ce,Ie)=>{let Ze=this.tokenizer.id2token[ce];if(Ze===this.tokenizer.blankToken)return;let ye=Ze.startsWith("\u2581"),pt=ye?Ze.slice(1):Ze,Gt=it[Ie]||[null,null],Br=Je[Ie],Be={token:pt,raw_token:Ze,is_word_start:ye};if(i&&(Be.start_time=+Gt[0].toFixed(3),Be.end_time=+Gt[1].toFixed(3)),a&&(Be.confidence=+Br.toFixed(4)),St.push(Be),ye){if(kt){let _t=Ke.length?Ke.reduce((Or,Xe)=>Or+Xe,0)/Ke.length:0;Ft.push({text:kt,start_time:+Ar.toFixed(3),end_time:+Nt.toFixed(3),confidence:+_t.toFixed(4)})}kt=pt,i&&(Ar=Gt[0],Nt=Gt[1]),Ke=a?[Br]:[]}else kt+=pt,i&&(Nt=Gt[1]),a&&Ke.push(Br)}),kt){let ce=Ke.length?Ke.reduce((Ie,Ze)=>Ie+Ze,0)/Ke.length:0;Ft.push({text:kt,start_time:+Ar.toFixed(3),end_time:+Nt.toFixed(3),confidence:+ce.toFixed(4)})}let Ii=Ft.length&&a?Ft.reduce((ce,Ie)=>ce+Ie.confidence,0)/Ft.length:null,Ot=St.length&&a?St.reduce((ce,Ie)=>ce+(Ie.confidence||0),0)/St.length:null;if(P){let ce=performance.now()-T,Ie=re/(ce/1e3);console.log(`[Perf] RTF: ${Ie.toFixed(2)}x (audio ${re.toFixed(2)} s, time ${(ce/1e3).toFixed(2)} s)`),console.table({Preprocess:`${E.toFixed(1)} ms`,Encode:`${V.toFixed(1)} ms`,Decode:`${Z.toFixed(1)} ms`,Tokenize:`${J.toFixed(1)} ms`,Total:`${ce.toFixed(1)} ms`})}let tn=Array.from(Me.entries()).sort((ce,Ie)=>ce[0]-Ie[0]).map(([,ce])=>ce.sum/ce.count),tr={utterance_text:en,words:Ft,tokens:St,confidence_scores:a?{token:Je.map(ce=>+ce.toFixed(4)),token_avg:+Ot?.toFixed(4),word:Ft.map(ce=>ce.confidence),word_avg:+Ii?.toFixed(4),frame:tn.map(ce=>+ce.toFixed(4)),frame_avg:tn.length?+(tn.reduce((ce,Ie)=>ce+Ie,0)/tn.length).toFixed(4):null,overall_log_prob:+Oe.toFixed(6)}:{overall_log_prob:null,frame:null,frame_avg:null},metrics:P?{preprocess_ms:+E.toFixed(1),encode_ms:+V.toFixed(1),decode_ms:+Z.toFixed(1),tokenize_ms:+J.toFixed(1),total_ms:+(performance.now()-T).toFixed(1),rtf:+(re/((performance.now()-T)/1e3)).toFixed(2),preprocessor_backend:Y,mel_cache:O?.cached?{cached_frames:O.cachedFrames,new_frames:O.newFrames}:null}:null,is_final:!et&&!m};return g&&(tr.decoderState=this._snapshotDecoderState(bt)),$&&(tr.tokenIds=Ve.slice()),S&&(tr.frameIndices=Ee.slice()),A&&(tr.logProbs=De.map(ce=>+ce.toFixed(6))),k&&(tr.tdtSteps=$e.slice()),this._disposeDecoderState(bt,m),tr}createStreamingTranscriber(t={}){return new Zc(this,t)}async transcribeLongAudio(t,r=16e3,n={}){return V_(this,t,r,n)}endProfiling(){try{this.encoderSession?.endProfiling()}catch{}try{this.joinerSession?.endProfiling()}catch{}let t=this.ort?.env?.wasm?.FS;if(!t)return console.warn("[Parakeet] Profiling FS not accessible"),null;let r=t.readdir("/tmp").filter(i=>i.startsWith("profile_")&&i.endsWith(".json"));if(!r.length)return console.warn("[Parakeet] No profiling files found. Was profiling enabled?"),null;let n={};for(let i of r)try{let a=t.readFile("/tmp/"+i,{encoding:"utf8"}),s=JSON.parse(a),o=0,u=0;for(let c of s)if(c.cat==="Node"){let f=c.args?.provider;f==="webgpu"?o+=c.dur:f&&(u+=c.dur)}n[i]={gpu_us:o,cpu_us:u,total_us:o+u}}catch(a){console.warn("[Parakeet] Failed to parse profile file",i,a)}return console.table(n),n}},Zc=class{constructor(t,r={}){this.model=t,this.opts={returnTimestamps:r.returnTimestamps??!0,returnConfidences:r.returnConfidences??!1,returnTokenIds:r.returnTokenIds??!1,sampleRate:r.sampleRate??16e3,debug:r.debug??!1},this._decoderState=null,this._currentOffset=0,this._totalWords=[],this._totalTokenIds=[],this._chunkCount=0,this._isFinalized=!1,this._metrics={preprocess_ms:0,encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:0,cached_frames:0,new_frames:0},this._hasMetrics=!1,this._hasMelCacheMetrics=!1}_accumulateMetrics(t){if(!(!t||typeof t!="object")){this._hasMetrics=!0;for(let r of["preprocess_ms","encode_ms","decode_ms","tokenize_ms","total_ms"])typeof t[r]=="number"&&Number.isFinite(t[r])&&(this._metrics[r]+=t[r]);t.mel_cache&&typeof t.mel_cache=="object"&&(this._hasMelCacheMetrics=!0,typeof t.mel_cache.cached_frames=="number"&&Number.isFinite(t.mel_cache.cached_frames)&&(this._metrics.cached_frames+=t.mel_cache.cached_frames),typeof t.mel_cache.new_frames=="number"&&Number.isFinite(t.mel_cache.new_frames)&&(this._metrics.new_frames+=t.mel_cache.new_frames))}}_getCumulativeMetrics(){if(!this._hasMetrics)return null;let t=this._metrics.total_ms>0?this._metrics.total_ms:this._metrics.preprocess_ms+this._metrics.encode_ms+this._metrics.decode_ms+this._metrics.tokenize_ms,r={preprocess_ms:this._metrics.preprocess_ms,encode_ms:this._metrics.encode_ms,decode_ms:this._metrics.decode_ms,tokenize_ms:this._metrics.tokenize_ms,total_ms:t,rtf:t>0?this._currentOffset/(t/1e3):0};return this._hasMelCacheMetrics&&(r.mel_cache={cached_frames:this._metrics.cached_frames,new_frames:this._metrics.new_frames}),r}async processChunk(t){if(this._isFinalized)throw new Error("Streamer is finalized. Create a new instance to process more audio.");let r=t.length/this.opts.sampleRate,n=await this.model.transcribe(t,this.opts.sampleRate,{returnTimestamps:this.opts.returnTimestamps,returnConfidences:this.opts.returnConfidences,returnTokenIds:this.opts.returnTokenIds,previousDecoderState:this._decoderState,returnDecoderState:!0,timeOffset:this._currentOffset});return this._decoderState=n.decoderState,this._currentOffset+=r,this._chunkCount++,this._accumulateMetrics(n.metrics),n.words&&n.words.length>0&&this._totalWords.push(...n.words),this.opts.returnTokenIds&&n.tokenIds&&this._totalTokenIds.push(...n.tokenIds),this.opts.debug&&console.log(`[Streamer] Chunk ${this._chunkCount}: "${n.utterance_text}" (${n.words?.length||0} words, offset: ${this._currentOffset.toFixed(2)}s)`),{chunkText:n.utterance_text,chunkWords:n.words||[],text:this._totalWords.map(i=>i.text).join(" "),words:this._totalWords.slice(),totalDuration:this._currentOffset,chunkCount:this._chunkCount,is_final:!1,...this.opts.returnTokenIds?{tokenIds:this._totalTokenIds.slice()}:{},...this.opts.returnConfidences&&n.confidence_scores?{confidence_scores:n.confidence_scores}:{},metrics:this._getCumulativeMetrics()}}finalize(){return this._isFinalized=!0,{text:this._totalWords.map(t=>t.text).join(" "),words:this._totalWords.slice(),totalDuration:this._currentOffset,chunkCount:this._chunkCount,is_final:!0,...this.opts.returnTokenIds?{tokenIds:this._totalTokenIds.slice()}:{},metrics:this._getCumulativeMetrics()}}reset(){this._decoderState=null,this._currentOffset=0,this._totalWords=[],this._totalTokenIds=[],this._chunkCount=0,this._isFinalized=!1,this._metrics={preprocess_ms:0,encode_ms:0,decode_ms:0,tokenize_ms:0,total_ms:0,cached_frames:0,new_frames:0},this._hasMetrics=!1,this._hasMelCacheMetrics=!1}getState(){return{hasDecoderState:this._decoderState!==null,currentOffset:this._currentOffset,wordCount:this._totalWords.length,chunkCount:this._chunkCount,isFinalized:this._isFinalized}}};var p$="Olicorne/parakeet-tdt-0.6b-v3-ultra-onnx",Xc="1024c48eabd5238be40858ec784ddd2c67ab0a5a",Za=[{path:"int8/encoder-model.int8.onnx",size:649431593,sha256:"714047d70be4b612dce02e0ab2f9e0d6552f78adc421f408d154070796bc2dcf"},{path:"int8/decoder_joint-model.int8.onnx",size:18203490,sha256:"667ffde2242a560923cba6bc7f69ef03d736f8a36ca9588f2e6f9fa818cf2fc1"},{path:"vocab.txt",size:93939,sha256:"d58544679ea4bc6ac563d1f545eb7d474bd6cfa467f0a6e2c1dc1c7d37e3c35d"}],Yc=Za.reduce((e,{size:t})=>e+t,0),Ei=16*1024*1024,qo=[`https://huggingface.co/${p$}/resolve/${Xc}/`,`/speech-model/${Xc}/`],f$="t3-parakeet-",si=`${f$}${Xc.slice(0,12)}`,Qc="/parakeet/verified",Jc=(e,t)=>`/parakeet/${e.sha256}/${t}`;tt.wasm.wasmPaths={wasm:new URL("./ort.wasm",self.location.href).href};tt.wasm.numThreads=globalThis.crossOriginIsolated?0:1;tt.logLevel="error";console.log=console.table=()=>{};var q_=60,h$=4,m$=4,ep=0,tp;async function g$(e,t,r){let n;for(let i=0;i<m$;i++){let a=ep;try{let s=await fetch(qo[a]+e.path,{headers:{range:`bytes=${t}-${r-1}`},credentials:qo[a].startsWith("/")?"same-origin":"omit"});if(s.status!==206)throw new Error(`The model download returned ${s.status}.`);let o=await s.arrayBuffer();if(o.byteLength!==r-t)throw new Error("The model download was cut short.");return o}catch(s){n=s,ep===a&&(ep=(a+1)%qo.length),await new Promise(o=>setTimeout(o,500*2**i))}}throw n}async function j_(){let e=await caches.open(si);if(await e.match(Qc))return;await navigator.storage?.persist?.();let t=Za.flatMap(s=>Array.from({length:Math.ceil(s.size/Ei)},(o,u)=>({file:s,key:Jc(s,u),start:u*Ei,end:Math.min(s.size,(u+1)*Ei)}))),r=new Set((await e.keys()).map(({url:s})=>new URL(s).pathname)),n=t.filter(({key:s})=>!r.has(s)),i=Yc-n.reduce((s,{start:o,end:u})=>s+u-o,0),a=()=>postMessage({type:"progress",downloaded:i,total:Yc});a(),await Promise.all(Array.from({length:h$},async()=>{for(let s=n.shift();s;s=n.shift()){let o=await g$(s.file,s.start,s.end);await e.put(s.key,new Response(o)),i+=o.byteLength,a()}}));for(let s of Za){let o=new Uint8Array(await crypto.subtle.digest("SHA-256",await Ho(e,s)));if(Array.from(o,c=>c.toString(16).padStart(2,"0")).join("")!==s.sha256)throw await caches.delete(si),new Error("The downloaded model was damaged. Try again.")}await e.put(Qc,new Response("ok"))}async function Ho(e,t){let r=new Uint8Array(t.size);for(let n=0;n*Ei<t.size;n++){let i=await e.match(Jc(t,n));if(!i)throw await caches.delete(si),new Error("The browser removed part of the speech model. Download it again.");r.set(new Uint8Array(await i.arrayBuffer()),n*Ei)}return r}function y$(e){let t=[];for(let r of e.split(`
`)){let[n,i]=r.trim().split(" ");i!==void 0&&(t[Number(i)]=n)}return{id2token:t,blankId:t.indexOf("<blk>"),decode:r=>r.map(n=>t[n]??"").join("").replaceAll("\u2581"," ").trim()}}async function K_(){await navigator.locks.request(si,j_);let e=await caches.open(si),[t,r,n]=Za,i={graphOptimizationLevel:"all",logSeverityLevel:3},a=self.name==="wasm"?"wasm":"webgpu",s=await _i.create(await Ho(e,t),{...i,executionProviders:[a]}),o=await _i.create(await Ho(e,r),{...i,executionProviders:["wasm"]}),u=new Vo({tokenizer:y$(new TextDecoder().decode(await Ho(e,n))),encoderSession:s,joinerSession:o,preprocessor:new _r({nMels:128}),ort:rd,nMels:128});return await u.transcribe(new Float32Array(16e3),16e3),u}async function w$(e){let t=await(tp??=K_());return e.length<1600?"":e.length<=q_*16e3?(await t.transcribe(e,16e3)).utterance_text:(await t.transcribeLongAudio(e,16e3,{chunkLengthS:q_})).text}var b$=e=>e instanceof Error?e.message:String(e),H_=Promise.resolve();self.onmessage=({data:e})=>{H_=H_.then(async()=>{try{e.type==="download"?await navigator.locks.request(si,j_):e.type==="load"&&await(tp??=K_());let t=e.type==="transcribe"?await w$(e.pcm):void 0;postMessage({type:"done",id:e.id,text:t})}catch(t){tp=void 0,postMessage({type:"failed",id:e.id,message:b$(t)})}})};
