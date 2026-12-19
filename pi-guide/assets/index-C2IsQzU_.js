(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const y of h.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&c(y)}).observe(document,{childList:!0,subtree:!0});function o(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(f){if(f.ep)return;f.ep=!0;const h=o(f);fetch(f.href,h)}})();function zv(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var du={exports:{}},Fi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function Dv(){if(Tp)return Fi;Tp=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function o(c,f,h){var y=null;if(h!==void 0&&(y=""+h),f.key!==void 0&&(y=""+f.key),"key"in f){h={};for(var m in f)m!=="key"&&(h[m]=f[m])}else h=f;return f=h.ref,{$$typeof:a,type:c,key:y,ref:f!==void 0?f:null,props:h}}return Fi.Fragment=r,Fi.jsx=o,Fi.jsxs=o,Fi}var kp;function Iv(){return kp||(kp=1,du.exports=Dv()),du.exports}var u=Iv(),hu={exports:{}},he={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cp;function Uv(){if(Cp)return he;Cp=1;var a=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),y=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),k=Symbol.iterator;function U(A){return A===null||typeof A!="object"?null:(A=k&&A[k]||A["@@iterator"],typeof A=="function"?A:null)}var G={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,V={};function Oe(A,w,q){this.props=A,this.context=w,this.refs=V,this.updater=q||G}Oe.prototype.isReactComponent={},Oe.prototype.setState=function(A,w){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,w,"setState")},Oe.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function ce(){}ce.prototype=Oe.prototype;function te(A,w,q){this.props=A,this.context=w,this.refs=V,this.updater=q||G}var Ne=te.prototype=new ce;Ne.constructor=te,L(Ne,Oe.prototype),Ne.isPureReactComponent=!0;var Ve=Array.isArray;function Ue(){}var le={H:null,A:null,T:null,S:null},se=Object.prototype.hasOwnProperty;function Me(A,w,q){var Q=q.ref;return{$$typeof:a,type:A,key:w,ref:Q!==void 0?Q:null,props:q}}function Ct(A,w){return Me(A.type,w,A.props)}function bt(A){return typeof A=="object"&&A!==null&&A.$$typeof===a}function Xe(A){var w={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(q){return w[q]})}var ge=/\/+/g;function J(A,w){return typeof A=="object"&&A!==null&&A.key!=null?Xe(""+A.key):w.toString(36)}function je(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(Ue,Ue):(A.status="pending",A.then(function(w){A.status==="pending"&&(A.status="fulfilled",A.value=w)},function(w){A.status==="pending"&&(A.status="rejected",A.reason=w)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function R(A,w,q,Q,de){var xe=typeof A;(xe==="undefined"||xe==="boolean")&&(A=null);var we=!1;if(A===null)we=!0;else switch(xe){case"bigint":case"string":case"number":we=!0;break;case"object":switch(A.$$typeof){case a:case r:we=!0;break;case b:return we=A._init,R(we(A._payload),w,q,Q,de)}}if(we)return de=de(A),we=Q===""?"."+J(A,0):Q,Ve(de)?(q="",we!=null&&(q=we.replace(ge,"$&/")+"/"),R(de,w,q,"",function(En){return En})):de!=null&&(bt(de)&&(de=Ct(de,q+(de.key==null||A&&A.key===de.key?"":(""+de.key).replace(ge,"$&/")+"/")+we)),w.push(de)),1;we=0;var At=Q===""?".":Q+":";if(Ve(A))for(var st=0;st<A.length;st++)Q=A[st],xe=At+J(Q,st),we+=R(Q,w,q,xe,de);else if(st=U(A),typeof st=="function")for(A=st.call(A),st=0;!(Q=A.next()).done;)Q=Q.value,xe=At+J(Q,st++),we+=R(Q,w,q,xe,de);else if(xe==="object"){if(typeof A.then=="function")return R(je(A),w,q,Q,de);throw w=String(A),Error("Objects are not valid as a React child (found: "+(w==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":w)+"). If you meant to render a collection of children, use an array instead.")}return we}function H(A,w,q){if(A==null)return A;var Q=[],de=0;return R(A,Q,"","",function(xe){return w.call(q,xe,de++)}),Q}function X(A){if(A._status===-1){var w=A._result;w=w(),w.then(function(q){(A._status===0||A._status===-1)&&(A._status=1,A._result=q)},function(q){(A._status===0||A._status===-1)&&(A._status=2,A._result=q)}),A._status===-1&&(A._status=0,A._result=w)}if(A._status===1)return A._result.default;throw A._result}var be=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var w=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(w))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)},Ee={map:H,forEach:function(A,w,q){H(A,function(){w.apply(this,arguments)},q)},count:function(A){var w=0;return H(A,function(){w++}),w},toArray:function(A){return H(A,function(w){return w})||[]},only:function(A){if(!bt(A))throw Error("React.Children.only expected to receive a single React element child.");return A}};return he.Activity=x,he.Children=Ee,he.Component=Oe,he.Fragment=o,he.Profiler=f,he.PureComponent=te,he.StrictMode=c,he.Suspense=p,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=le,he.__COMPILER_RUNTIME={__proto__:null,c:function(A){return le.H.useMemoCache(A)}},he.cache=function(A){return function(){return A.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(A,w,q){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var Q=L({},A.props),de=A.key;if(w!=null)for(xe in w.key!==void 0&&(de=""+w.key),w)!se.call(w,xe)||xe==="key"||xe==="__self"||xe==="__source"||xe==="ref"&&w.ref===void 0||(Q[xe]=w[xe]);var xe=arguments.length-2;if(xe===1)Q.children=q;else if(1<xe){for(var we=Array(xe),At=0;At<xe;At++)we[At]=arguments[At+2];Q.children=we}return Me(A.type,de,Q)},he.createContext=function(A){return A={$$typeof:y,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:h,_context:A},A},he.createElement=function(A,w,q){var Q,de={},xe=null;if(w!=null)for(Q in w.key!==void 0&&(xe=""+w.key),w)se.call(w,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(de[Q]=w[Q]);var we=arguments.length-2;if(we===1)de.children=q;else if(1<we){for(var At=Array(we),st=0;st<we;st++)At[st]=arguments[st+2];de.children=At}if(A&&A.defaultProps)for(Q in we=A.defaultProps,we)de[Q]===void 0&&(de[Q]=we[Q]);return Me(A,xe,de)},he.createRef=function(){return{current:null}},he.forwardRef=function(A){return{$$typeof:m,render:A}},he.isValidElement=bt,he.lazy=function(A){return{$$typeof:b,_payload:{_status:-1,_result:A},_init:X}},he.memo=function(A,w){return{$$typeof:g,type:A,compare:w===void 0?null:w}},he.startTransition=function(A){var w=le.T,q={};le.T=q;try{var Q=A(),de=le.S;de!==null&&de(q,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(Ue,be)}catch(xe){be(xe)}finally{w!==null&&q.types!==null&&(w.types=q.types),le.T=w}},he.unstable_useCacheRefresh=function(){return le.H.useCacheRefresh()},he.use=function(A){return le.H.use(A)},he.useActionState=function(A,w,q){return le.H.useActionState(A,w,q)},he.useCallback=function(A,w){return le.H.useCallback(A,w)},he.useContext=function(A){return le.H.useContext(A)},he.useDebugValue=function(){},he.useDeferredValue=function(A,w){return le.H.useDeferredValue(A,w)},he.useEffect=function(A,w){return le.H.useEffect(A,w)},he.useEffectEvent=function(A){return le.H.useEffectEvent(A)},he.useId=function(){return le.H.useId()},he.useImperativeHandle=function(A,w,q){return le.H.useImperativeHandle(A,w,q)},he.useInsertionEffect=function(A,w){return le.H.useInsertionEffect(A,w)},he.useLayoutEffect=function(A,w){return le.H.useLayoutEffect(A,w)},he.useMemo=function(A,w){return le.H.useMemo(A,w)},he.useOptimistic=function(A,w){return le.H.useOptimistic(A,w)},he.useReducer=function(A,w,q){return le.H.useReducer(A,w,q)},he.useRef=function(A){return le.H.useRef(A)},he.useState=function(A){return le.H.useState(A)},he.useSyncExternalStore=function(A,w,q){return le.H.useSyncExternalStore(A,w,q)},he.useTransition=function(){return le.H.useTransition()},he.version="19.2.8",he}var Rp;function Mu(){return Rp||(Rp=1,hu.exports=Uv()),hu.exports}var Z=Mu(),pu={exports:{}},Wi={},mu={exports:{}},gu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function Lv(){return Mp||(Mp=1,(function(a){function r(R,H){var X=R.length;R.push(H);e:for(;0<X;){var be=X-1>>>1,Ee=R[be];if(0<f(Ee,H))R[be]=H,R[X]=Ee,X=be;else break e}}function o(R){return R.length===0?null:R[0]}function c(R){if(R.length===0)return null;var H=R[0],X=R.pop();if(X!==H){R[0]=X;e:for(var be=0,Ee=R.length,A=Ee>>>1;be<A;){var w=2*(be+1)-1,q=R[w],Q=w+1,de=R[Q];if(0>f(q,X))Q<Ee&&0>f(de,q)?(R[be]=de,R[Q]=X,be=Q):(R[be]=q,R[w]=X,be=w);else if(Q<Ee&&0>f(de,X))R[be]=de,R[Q]=X,be=Q;else break e}}return H}function f(R,H){var X=R.sortIndex-H.sortIndex;return X!==0?X:R.id-H.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;a.unstable_now=function(){return h.now()}}else{var y=Date,m=y.now();a.unstable_now=function(){return y.now()-m}}var p=[],g=[],b=1,x=null,k=3,U=!1,G=!1,L=!1,V=!1,Oe=typeof setTimeout=="function"?setTimeout:null,ce=typeof clearTimeout=="function"?clearTimeout:null,te=typeof setImmediate<"u"?setImmediate:null;function Ne(R){for(var H=o(g);H!==null;){if(H.callback===null)c(g);else if(H.startTime<=R)c(g),H.sortIndex=H.expirationTime,r(p,H);else break;H=o(g)}}function Ve(R){if(L=!1,Ne(R),!G)if(o(p)!==null)G=!0,Ue||(Ue=!0,Xe());else{var H=o(g);H!==null&&je(Ve,H.startTime-R)}}var Ue=!1,le=-1,se=5,Me=-1;function Ct(){return V?!0:!(a.unstable_now()-Me<se)}function bt(){if(V=!1,Ue){var R=a.unstable_now();Me=R;var H=!0;try{e:{G=!1,L&&(L=!1,ce(le),le=-1),U=!0;var X=k;try{t:{for(Ne(R),x=o(p);x!==null&&!(x.expirationTime>R&&Ct());){var be=x.callback;if(typeof be=="function"){x.callback=null,k=x.priorityLevel;var Ee=be(x.expirationTime<=R);if(R=a.unstable_now(),typeof Ee=="function"){x.callback=Ee,Ne(R),H=!0;break t}x===o(p)&&c(p),Ne(R)}else c(p);x=o(p)}if(x!==null)H=!0;else{var A=o(g);A!==null&&je(Ve,A.startTime-R),H=!1}}break e}finally{x=null,k=X,U=!1}H=void 0}}finally{H?Xe():Ue=!1}}}var Xe;if(typeof te=="function")Xe=function(){te(bt)};else if(typeof MessageChannel<"u"){var ge=new MessageChannel,J=ge.port2;ge.port1.onmessage=bt,Xe=function(){J.postMessage(null)}}else Xe=function(){Oe(bt,0)};function je(R,H){le=Oe(function(){R(a.unstable_now())},H)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(R){R.callback=null},a.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):se=0<R?Math.floor(1e3/R):5},a.unstable_getCurrentPriorityLevel=function(){return k},a.unstable_next=function(R){switch(k){case 1:case 2:case 3:var H=3;break;default:H=k}var X=k;k=H;try{return R()}finally{k=X}},a.unstable_requestPaint=function(){V=!0},a.unstable_runWithPriority=function(R,H){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var X=k;k=R;try{return H()}finally{k=X}},a.unstable_scheduleCallback=function(R,H,X){var be=a.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?be+X:be):X=be,R){case 1:var Ee=-1;break;case 2:Ee=250;break;case 5:Ee=1073741823;break;case 4:Ee=1e4;break;default:Ee=5e3}return Ee=X+Ee,R={id:b++,callback:H,priorityLevel:R,startTime:X,expirationTime:Ee,sortIndex:-1},X>be?(R.sortIndex=X,r(g,R),o(p)===null&&R===o(g)&&(L?(ce(le),le=-1):L=!0,je(Ve,X-be))):(R.sortIndex=Ee,r(p,R),G||U||(G=!0,Ue||(Ue=!0,Xe()))),R},a.unstable_shouldYield=Ct,a.unstable_wrapCallback=function(R){var H=k;return function(){var X=k;k=H;try{return R.apply(this,arguments)}finally{k=X}}}})(gu)),gu}var wp;function Bv(){return wp||(wp=1,mu.exports=Lv()),mu.exports}var vu={exports:{}},zt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function Hv(){if(zp)return zt;zp=1;var a=Mu();function r(p){var g="https://react.dev/errors/"+p;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)g+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+p+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var c={d:{f:o,r:function(){throw Error(r(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},f=Symbol.for("react.portal");function h(p,g,b){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:x==null?null:""+x,children:p,containerInfo:g,implementation:b}}var y=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(p,g){if(p==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,zt.createPortal=function(p,g){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(r(299));return h(p,g,null,b)},zt.flushSync=function(p){var g=y.T,b=c.p;try{if(y.T=null,c.p=2,p)return p()}finally{y.T=g,c.p=b,c.d.f()}},zt.preconnect=function(p,g){typeof p=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,c.d.C(p,g))},zt.prefetchDNS=function(p){typeof p=="string"&&c.d.D(p)},zt.preinit=function(p,g){if(typeof p=="string"&&g&&typeof g.as=="string"){var b=g.as,x=m(b,g.crossOrigin),k=typeof g.integrity=="string"?g.integrity:void 0,U=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;b==="style"?c.d.S(p,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:x,integrity:k,fetchPriority:U}):b==="script"&&c.d.X(p,{crossOrigin:x,integrity:k,fetchPriority:U,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},zt.preinitModule=function(p,g){if(typeof p=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var b=m(g.as,g.crossOrigin);c.d.M(p,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0})}}else g==null&&c.d.M(p)},zt.preload=function(p,g){if(typeof p=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var b=g.as,x=m(b,g.crossOrigin);c.d.L(p,b,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},zt.preloadModule=function(p,g){if(typeof p=="string")if(g){var b=m(g.as,g.crossOrigin);c.d.m(p,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0})}else c.d.m(p)},zt.requestFormReset=function(p){c.d.r(p)},zt.unstable_batchedUpdates=function(p,g){return p(g)},zt.useFormState=function(p,g,b){return y.H.useFormState(p,g,b)},zt.useFormStatus=function(){return y.H.useHostTransitionStatus()},zt.version="19.2.8",zt}var Dp;function qv(){if(Dp)return vu.exports;Dp=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),vu.exports=Hv(),vu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function Yv(){if(Ip)return Wi;Ip=1;var a=Bv(),r=Mu(),o=qv();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function m(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function p(e){if(h(e)!==e)throw Error(c(188))}function g(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,s=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(s=i.return,s!==null){n=s;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return p(i),e;if(l===s)return p(i),t;l=l.sibling}throw Error(c(188))}if(n.return!==s.return)n=i,s=l;else{for(var d=!1,v=i.child;v;){if(v===n){d=!0,n=i,s=l;break}if(v===s){d=!0,s=i,n=l;break}v=v.sibling}if(!d){for(v=l.child;v;){if(v===n){d=!0,n=l,s=i;break}if(v===s){d=!0,s=l,n=i;break}v=v.sibling}if(!d)throw Error(c(189))}}if(n.alternate!==s)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function b(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=b(e),t!==null)return t;e=e.sibling}return null}var x=Object.assign,k=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),G=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),Oe=Symbol.for("react.profiler"),ce=Symbol.for("react.consumer"),te=Symbol.for("react.context"),Ne=Symbol.for("react.forward_ref"),Ve=Symbol.for("react.suspense"),Ue=Symbol.for("react.suspense_list"),le=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),Me=Symbol.for("react.activity"),Ct=Symbol.for("react.memo_cache_sentinel"),bt=Symbol.iterator;function Xe(e){return e===null||typeof e!="object"?null:(e=bt&&e[bt]||e["@@iterator"],typeof e=="function"?e:null)}var ge=Symbol.for("react.client.reference");function J(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ge?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case L:return"Fragment";case Oe:return"Profiler";case V:return"StrictMode";case Ve:return"Suspense";case Ue:return"SuspenseList";case Me:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case G:return"Portal";case te:return e.displayName||"Context";case ce:return(e._context.displayName||"Context")+".Consumer";case Ne:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case le:return t=e.displayName||null,t!==null?t:J(e.type)||"Memo";case se:t=e._payload,e=e._init;try{return J(e(t))}catch{}}return null}var je=Array.isArray,R=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},be=[],Ee=-1;function A(e){return{current:e}}function w(e){0>Ee||(e.current=be[Ee],be[Ee]=null,Ee--)}function q(e,t){Ee++,be[Ee]=e.current,e.current=t}var Q=A(null),de=A(null),xe=A(null),we=A(null);function At(e,t){switch(q(xe,t),q(de,e),q(Q,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Jh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Jh(t),e=Fh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}w(Q),q(Q,e)}function st(){w(Q),w(de),w(xe)}function En(e){e.memoizedState!==null&&q(we,e);var t=Q.current,n=Fh(t,e.type);t!==n&&(q(de,e),q(Q,n))}function rs(e){de.current===e&&(w(Q),w(de)),we.current===e&&(w(we),Qi._currentValue=X)}var Ws,yr;function Rn(e){if(Ws===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ws=t&&t[1]||"",yr=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ws+e+yr}var ei=!1;function ti(e,t){if(!e||ei)return"";ei=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(t){var I=function(){throw Error()};if(Object.defineProperty(I.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(I,[])}catch(C){var T=C}Reflect.construct(e,[],I)}else{try{I.call()}catch(C){T=C}e.call(I.prototype)}}else{try{throw Error()}catch(C){T=C}(I=e())&&typeof I.catch=="function"&&I.catch(function(){})}}catch(C){if(C&&T&&typeof C.stack=="string")return[C.stack,T.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=s.DetermineComponentFrameRoot(),d=l[0],v=l[1];if(d&&v){var E=d.split(`
`),j=v.split(`
`);for(i=s=0;s<E.length&&!E[s].includes("DetermineComponentFrameRoot");)s++;for(;i<j.length&&!j[i].includes("DetermineComponentFrameRoot");)i++;if(s===E.length||i===j.length)for(s=E.length-1,i=j.length-1;1<=s&&0<=i&&E[s]!==j[i];)i--;for(;1<=s&&0<=i;s--,i--)if(E[s]!==j[i]){if(s!==1||i!==1)do if(s--,i--,0>i||E[s]!==j[i]){var M=`
`+E[s].replace(" at new "," at ");return e.displayName&&M.includes("<anonymous>")&&(M=M.replace("<anonymous>",e.displayName)),M}while(1<=s&&0<=i);break}}}finally{ei=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Rn(n):""}function so(e,t){switch(e.tag){case 26:case 27:case 5:return Rn(e.type);case 16:return Rn("Lazy");case 13:return e.child!==t&&t!==null?Rn("Suspense Fallback"):Rn("Suspense");case 19:return Rn("SuspenseList");case 0:case 15:return ti(e.type,!1);case 11:return ti(e.type.render,!1);case 1:return ti(e.type,!0);case 31:return Rn("Activity");default:return""}}function br(e){try{var t="",n=null;do t+=so(e,n),n=e,e=e.return;while(e);return t}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ni=Object.prototype.hasOwnProperty,ls=a.unstable_scheduleCallback,ai=a.unstable_cancelCallback,io=a.unstable_shouldYield,xr=a.unstable_requestPaint,lt=a.unstable_now,Er=a.unstable_getCurrentPriorityLevel,Mn=a.unstable_ImmediatePriority,Ra=a.unstable_UserBlockingPriority,Ma=a.unstable_NormalPriority,ro=a.unstable_LowPriority,Sr=a.unstable_IdlePriority,lo=a.log,oo=a.unstable_setDisableYieldValue,wa=null,Rt=null;function Sn(e){if(typeof lo=="function"&&oo(e),Rt&&typeof Rt.setStrictMode=="function")try{Rt.setStrictMode(wa,e)}catch{}}var Dt=Math.clz32?Math.clz32:Ar,co=Math.log,si=Math.LN2;function Ar(e){return e>>>=0,e===0?32:31-(co(e)/si|0)|0}var za=256,os=262144,Da=4194304;function Lt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function S(e,t,n){var s=e.pendingLanes;if(s===0)return 0;var i=0,l=e.suspendedLanes,d=e.pingedLanes;e=e.warmLanes;var v=s&134217727;return v!==0?(s=v&~l,s!==0?i=Lt(s):(d&=v,d!==0?i=Lt(d):n||(n=v&~e,n!==0&&(i=Lt(n))))):(v=s&~l,v!==0?i=Lt(v):d!==0?i=Lt(d):n||(n=s&~e,n!==0&&(i=Lt(n)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,n=t&-t,l>=n||l===32&&(n&4194048)!==0)?t:i}function z(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fe(){var e=Da;return Da<<=1,(Da&62914560)===0&&(Da=4194304),e}function Ke(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Pe(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function F(e,t,n,s,i,l){var d=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var v=e.entanglements,E=e.expirationTimes,j=e.hiddenUpdates;for(n=d&~n;0<n;){var M=31-Dt(n),I=1<<M;v[M]=0,E[M]=-1;var T=j[M];if(T!==null)for(j[M]=null,M=0;M<T.length;M++){var C=T[M];C!==null&&(C.lane&=-536870913)}n&=~I}s!==0&&P(e,s,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(d&~t))}function P(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var s=31-Dt(t);e.entangledLanes|=t,e.entanglements[s]=e.entanglements[s]|1073741824|n&261930}function oe(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-Dt(n),i=1<<s;i&t|e[s]&t&&(e[s]|=t),n&=~i}}function ot(e,t){var n=t&-t;return n=(n&42)!==0?1:et(n),(n&(e.suspendedLanes|t))!==0?0:n}function et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function wn(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function cs(){var e=H.p;return e!==0?e:(e=window.event,e===void 0?32:Ep(e.type))}function us(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var An=Math.random().toString(36).slice(2),ct="__reactFiber$"+An,Mt="__reactProps$"+An,ta="__reactContainer$"+An,ii="__reactEvents$"+An,_r="__reactListeners$"+An,fs="__reactHandles$"+An,Or="__reactResources$"+An,Ia="__reactMarker$"+An;function ri(e){delete e[ct],delete e[Mt],delete e[ii],delete e[_r],delete e[fs]}function It(e){var t=e[ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ta]||n[ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ip(e);e!==null;){if(n=e[ct])return n;e=ip(e)}return t}e=n,n=e.parentNode}return null}function zn(e){if(e=e[ct]||e[ta]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function na(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function aa(e){var t=e[Or];return t||(t=e[Or]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ht(e){e[Ia]=!0}var Nr=new Set,Ua={};function Dn(e,t){B(e,t),B(e+"Capture",t)}function B(e,t){for(Ua[e]=t,e=0;e<t.length;e++)Nr.add(t[e])}var ne=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Se={},Le={};function ut(e){return ni.call(Le,e)?!0:ni.call(Se,e)?!1:ne.test(e)?Le[e]=!0:(Se[e]=!0,!1)}function wt(e,t,n){if(ut(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var s=t.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Zt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Bt(e,t,n,s){if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+s)}}function Ze(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function jr(e,t,n){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var i=s.get,l=s.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(d){n=""+d,l.call(this,d)}}),Object.defineProperty(e,t,{enumerable:s.enumerable}),{getValue:function(){return n},setValue:function(d){n=""+d},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ds(e){if(!e._valueTracker){var t=Kt(e)?"checked":"value";e._valueTracker=jr(e,t,""+e[t])}}function li(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=Kt(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function hs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var uo=/[\n"\\]/g;function Ht(e){return e.replace(uo,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function oi(e,t,n,s,i,l,d,v){e.name="",d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.type=d:e.removeAttribute("type"),t!=null?d==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ze(t)):e.value!==""+Ze(t)&&(e.value=""+Ze(t)):d!=="submit"&&d!=="reset"||e.removeAttribute("value"),t!=null?ps(e,d,Ze(t)):n!=null?ps(e,d,Ze(n)):s!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.name=""+Ze(v):e.removeAttribute("name")}function La(e,t,n,s,i,l,d,v){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||n!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){ds(e);return}n=n!=null?""+Ze(n):"",t=t!=null?""+Ze(t):n,v||t===e.value||(e.value=t),e.defaultValue=t}s=s??i,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=v?e.checked:!!s,e.defaultChecked=!!s,d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.name=d),ds(e)}function ps(e,t,n){t==="number"&&hs(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function _t(e,t,n,s){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&s&&(e[n].defaultSelected=!0)}else{for(n=""+Ze(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,s&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Tr(e,t,n){if(t!=null&&(t=""+Ze(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Ze(n):""}function ms(e,t,n,s){if(t==null){if(s!=null){if(n!=null)throw Error(c(92));if(je(s)){if(1<s.length)throw Error(c(93));s=s[0]}n=s}n==null&&(n=""),t=n}n=Ze(t),e.defaultValue=n,s=e.textContent,s===n&&s!==""&&s!==null&&(e.value=s),ds(e)}function re(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var kr=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pt(e,t,n){var s=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?s?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":s?e.setProperty(t,n):typeof n!="number"||n===0||kr.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Be(e,t,n){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,n!=null){for(var s in n)!n.hasOwnProperty(s)||t!=null&&t.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var i in t)s=t[i],t.hasOwnProperty(i)&&n[i]!==s&&pt(e,i,s)}else for(var l in t)t.hasOwnProperty(l)&&pt(e,l,t[l])}function sa(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var In=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ci=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ia(e){return ci.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Y(){}var W=null;function pe(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Te=null,nt=null;function ln(e){var t=zn(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;e:switch(e=t.stateNode,t.type){case"input":if(oi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var i=s[Mt]||null;if(!i)throw Error(c(90));oi(s,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)s=n[t],s.form===e.form&&li(s)}break e;case"textarea":Tr(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&_t(e,!!n.multiple,t,!1)}}}var ui=!1;function Cr(e,t,n){if(ui)return e(t,n);ui=!0;try{var s=e(t);return s}finally{if(ui=!1,(Te!==null||nt!==null)&&(vl(),Te&&(t=Te,e=nt,nt=Te=null,ln(t),e)))for(t=0;t<e.length;t++)ln(e[t])}}function fi(e,t){var n=e.stateNode;if(n===null)return null;var s=n[Mt]||null;if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var Un=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fo=!1;if(Un)try{var di={};Object.defineProperty(di,"passive",{get:function(){fo=!0}}),window.addEventListener("test",di,di),window.removeEventListener("test",di,di)}catch{fo=!1}var ra=null,ho=null,Rr=null;function Ju(){if(Rr)return Rr;var e,t=ho,n=t.length,s,i="value"in ra?ra.value:ra.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var d=n-e;for(s=1;s<=d&&t[n-s]===i[l-s];s++);return Rr=i.slice(e,1<s?1-s:void 0)}function Mr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function wr(){return!0}function Fu(){return!1}function qt(e){function t(n,s,i,l,d){this._reactName=n,this._targetInst=i,this.type=s,this.nativeEvent=l,this.target=d,this.currentTarget=null;for(var v in e)e.hasOwnProperty(v)&&(n=e[v],this[v]=n?n(l):l[v]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?wr:Fu,this.isPropagationStopped=Fu,this}return x(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=wr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=wr)},persist:function(){},isPersistent:wr}),t}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zr=qt(Ba),hi=x({},Ba,{view:0,detail:0}),Mg=qt(hi),po,mo,pi,Dr=x({},hi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pi&&(pi&&e.type==="mousemove"?(po=e.screenX-pi.screenX,mo=e.screenY-pi.screenY):mo=po=0,pi=e),po)},movementY:function(e){return"movementY"in e?e.movementY:mo}}),Wu=qt(Dr),wg=x({},Dr,{dataTransfer:0}),zg=qt(wg),Dg=x({},hi,{relatedTarget:0}),go=qt(Dg),Ig=x({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),Ug=qt(Ig),Lg=x({},Ba,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bg=qt(Lg),Hg=x({},Ba,{data:0}),ef=qt(Hg),qg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $g(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gg[e])?!!t[e]:!1}function vo(){return $g}var Vg=x({},hi,{key:function(e){if(e.key){var t=qg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Mr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Yg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vo,charCode:function(e){return e.type==="keypress"?Mr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Mr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xg=qt(Vg),Pg=x({},Dr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tf=qt(Pg),Qg=x({},hi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vo}),Zg=qt(Qg),Kg=x({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jg=qt(Kg),Fg=x({},Dr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Wg=qt(Fg),e0=x({},Ba,{newState:0,oldState:0}),t0=qt(e0),n0=[9,13,27,32],yo=Un&&"CompositionEvent"in window,mi=null;Un&&"documentMode"in document&&(mi=document.documentMode);var a0=Un&&"TextEvent"in window&&!mi,nf=Un&&(!yo||mi&&8<mi&&11>=mi),af=" ",sf=!1;function rf(e,t){switch(e){case"keyup":return n0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gs=!1;function s0(e,t){switch(e){case"compositionend":return lf(t);case"keypress":return t.which!==32?null:(sf=!0,af);case"textInput":return e=t.data,e===af&&sf?null:e;default:return null}}function i0(e,t){if(gs)return e==="compositionend"||!yo&&rf(e,t)?(e=Ju(),Rr=ho=ra=null,gs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return nf&&t.locale!=="ko"?null:t.data;default:return null}}var r0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function of(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!r0[e.type]:t==="textarea"}function cf(e,t,n,s){Te?nt?nt.push(s):nt=[s]:Te=s,t=_l(t,"onChange"),0<t.length&&(n=new zr("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var gi=null,vi=null;function l0(e){Vh(e,0)}function Ir(e){var t=na(e);if(li(t))return e}function uf(e,t){if(e==="change")return t}var ff=!1;if(Un){var bo;if(Un){var xo="oninput"in document;if(!xo){var df=document.createElement("div");df.setAttribute("oninput","return;"),xo=typeof df.oninput=="function"}bo=xo}else bo=!1;ff=bo&&(!document.documentMode||9<document.documentMode)}function hf(){gi&&(gi.detachEvent("onpropertychange",pf),vi=gi=null)}function pf(e){if(e.propertyName==="value"&&Ir(vi)){var t=[];cf(t,vi,e,pe(e)),Cr(l0,t)}}function o0(e,t,n){e==="focusin"?(hf(),gi=t,vi=n,gi.attachEvent("onpropertychange",pf)):e==="focusout"&&hf()}function c0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ir(vi)}function u0(e,t){if(e==="click")return Ir(t)}function f0(e,t){if(e==="input"||e==="change")return Ir(t)}function d0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Jt=typeof Object.is=="function"?Object.is:d0;function yi(e,t){if(Jt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var i=n[s];if(!ni.call(t,i)||!Jt(e[i],t[i]))return!1}return!0}function mf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gf(e,t){var n=mf(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mf(n)}}function vf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?vf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function yf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=hs(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=hs(e.document)}return t}function Eo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var h0=Un&&"documentMode"in document&&11>=document.documentMode,vs=null,So=null,bi=null,Ao=!1;function bf(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ao||vs==null||vs!==hs(s)||(s=vs,"selectionStart"in s&&Eo(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),bi&&yi(bi,s)||(bi=s,s=_l(So,"onSelect"),0<s.length&&(t=new zr("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=vs)))}function Ha(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ys={animationend:Ha("Animation","AnimationEnd"),animationiteration:Ha("Animation","AnimationIteration"),animationstart:Ha("Animation","AnimationStart"),transitionrun:Ha("Transition","TransitionRun"),transitionstart:Ha("Transition","TransitionStart"),transitioncancel:Ha("Transition","TransitionCancel"),transitionend:Ha("Transition","TransitionEnd")},_o={},xf={};Un&&(xf=document.createElement("div").style,"AnimationEvent"in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),"TransitionEvent"in window||delete ys.transitionend.transition);function qa(e){if(_o[e])return _o[e];if(!ys[e])return e;var t=ys[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xf)return _o[e]=t[n];return e}var Ef=qa("animationend"),Sf=qa("animationiteration"),Af=qa("animationstart"),p0=qa("transitionrun"),m0=qa("transitionstart"),g0=qa("transitioncancel"),_f=qa("transitionend"),Of=new Map,Oo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Oo.push("scrollEnd");function vn(e,t){Of.set(e,t),Dn(t,[e])}var Ur=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},on=[],bs=0,No=0;function Lr(){for(var e=bs,t=No=bs=0;t<e;){var n=on[t];on[t++]=null;var s=on[t];on[t++]=null;var i=on[t];on[t++]=null;var l=on[t];if(on[t++]=null,s!==null&&i!==null){var d=s.pending;d===null?i.next=i:(i.next=d.next,d.next=i),s.pending=i}l!==0&&Nf(n,i,l)}}function Br(e,t,n,s){on[bs++]=e,on[bs++]=t,on[bs++]=n,on[bs++]=s,No|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function jo(e,t,n,s){return Br(e,t,n,s),Hr(e)}function Ya(e,t){return Br(e,null,null,t),Hr(e)}function Nf(e,t,n){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n);for(var i=!1,l=e.return;l!==null;)l.childLanes|=n,s=l.alternate,s!==null&&(s.childLanes|=n),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Dt(n),e=l.hiddenUpdates,s=e[i],s===null?e[i]=[t]:s.push(t),t.lane=n|536870912),l):null}function Hr(e){if(50<qi)throw qi=0,Ic=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xs={};function v0(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ft(e,t,n,s){return new v0(e,t,n,s)}function To(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ln(e,t){var n=e.alternate;return n===null?(n=Ft(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function jf(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function qr(e,t,n,s,i,l){var d=0;if(s=e,typeof e=="function")To(e)&&(d=1);else if(typeof e=="string")d=Sv(e,n,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Me:return e=Ft(31,n,t,i),e.elementType=Me,e.lanes=l,e;case L:return Ga(n.children,i,l,t);case V:d=8,i|=24;break;case Oe:return e=Ft(12,n,t,i|2),e.elementType=Oe,e.lanes=l,e;case Ve:return e=Ft(13,n,t,i),e.elementType=Ve,e.lanes=l,e;case Ue:return e=Ft(19,n,t,i),e.elementType=Ue,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case te:d=10;break e;case ce:d=9;break e;case Ne:d=11;break e;case le:d=14;break e;case se:d=16,s=null;break e}d=29,n=Error(c(130,e===null?"null":typeof e,"")),s=null}return t=Ft(d,n,t,i),t.elementType=e,t.type=s,t.lanes=l,t}function Ga(e,t,n,s){return e=Ft(7,e,s,t),e.lanes=n,e}function ko(e,t,n){return e=Ft(6,e,null,t),e.lanes=n,e}function Tf(e){var t=Ft(18,null,null,0);return t.stateNode=e,t}function Co(e,t,n){return t=Ft(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var kf=new WeakMap;function cn(e,t){if(typeof e=="object"&&e!==null){var n=kf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:br(t)},kf.set(e,t),t)}return{value:e,source:t,stack:br(t)}}var Es=[],Ss=0,Yr=null,xi=0,un=[],fn=0,la=null,_n=1,On="";function Bn(e,t){Es[Ss++]=xi,Es[Ss++]=Yr,Yr=e,xi=t}function Cf(e,t,n){un[fn++]=_n,un[fn++]=On,un[fn++]=la,la=e;var s=_n;e=On;var i=32-Dt(s)-1;s&=~(1<<i),n+=1;var l=32-Dt(t)+i;if(30<l){var d=i-i%5;l=(s&(1<<d)-1).toString(32),s>>=d,i-=d,_n=1<<32-Dt(t)+i|n<<i|s,On=l+e}else _n=1<<l|n<<i|s,On=e}function Ro(e){e.return!==null&&(Bn(e,1),Cf(e,1,0))}function Mo(e){for(;e===Yr;)Yr=Es[--Ss],Es[Ss]=null,xi=Es[--Ss],Es[Ss]=null;for(;e===la;)la=un[--fn],un[fn]=null,On=un[--fn],un[fn]=null,_n=un[--fn],un[fn]=null}function Rf(e,t){un[fn++]=_n,un[fn++]=On,un[fn++]=la,_n=t.id,On=t.overflow,la=e}var Ot=null,Je=null,Re=!1,oa=null,dn=!1,wo=Error(c(519));function ca(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ei(cn(t,e)),wo}function Mf(e){var t=e.stateNode,n=e.type,s=e.memoizedProps;switch(t[ct]=e,t[Mt]=s,n){case"dialog":_e("cancel",t),_e("close",t);break;case"iframe":case"object":case"embed":_e("load",t);break;case"video":case"audio":for(n=0;n<Gi.length;n++)_e(Gi[n],t);break;case"source":_e("error",t);break;case"img":case"image":case"link":_e("error",t),_e("load",t);break;case"details":_e("toggle",t);break;case"input":_e("invalid",t),La(t,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":_e("invalid",t);break;case"textarea":_e("invalid",t),ms(t,s.value,s.defaultValue,s.children)}n=s.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||s.suppressHydrationWarning===!0||Zh(t.textContent,n)?(s.popover!=null&&(_e("beforetoggle",t),_e("toggle",t)),s.onScroll!=null&&_e("scroll",t),s.onScrollEnd!=null&&_e("scrollend",t),s.onClick!=null&&(t.onclick=Y),t=!0):t=!1,t||ca(e,!0)}function wf(e){for(Ot=e.return;Ot;)switch(Ot.tag){case 5:case 31:case 13:dn=!1;return;case 27:case 3:dn=!0;return;default:Ot=Ot.return}}function As(e){if(e!==Ot)return!1;if(!Re)return wf(e),Re=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Jc(e.type,e.memoizedProps)),n=!n),n&&Je&&ca(e),wf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Je=sp(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Je=sp(e)}else t===27?(t=Je,Aa(e.type)?(e=nu,nu=null,Je=e):Je=t):Je=Ot?pn(e.stateNode.nextSibling):null;return!0}function $a(){Je=Ot=null,Re=!1}function zo(){var e=oa;return e!==null&&(Vt===null?Vt=e:Vt.push.apply(Vt,e),oa=null),e}function Ei(e){oa===null?oa=[e]:oa.push(e)}var Do=A(null),Va=null,Hn=null;function ua(e,t,n){q(Do,t._currentValue),t._currentValue=n}function qn(e){e._currentValue=Do.current,w(Do)}function Io(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function Uo(e,t,n,s){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var d=i.child;l=l.firstContext;e:for(;l!==null;){var v=l;l=i;for(var E=0;E<t.length;E++)if(v.context===t[E]){l.lanes|=n,v=l.alternate,v!==null&&(v.lanes|=n),Io(l.return,n,e),s||(d=null);break e}l=v.next}}else if(i.tag===18){if(d=i.return,d===null)throw Error(c(341));d.lanes|=n,l=d.alternate,l!==null&&(l.lanes|=n),Io(d,n,e),d=null}else d=i.child;if(d!==null)d.return=i;else for(d=i;d!==null;){if(d===e){d=null;break}if(i=d.sibling,i!==null){i.return=d.return,d=i;break}d=d.return}i=d}}function _s(e,t,n,s){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var d=i.alternate;if(d===null)throw Error(c(387));if(d=d.memoizedProps,d!==null){var v=i.type;Jt(i.pendingProps.value,d.value)||(e!==null?e.push(v):e=[v])}}else if(i===we.current){if(d=i.alternate,d===null)throw Error(c(387));d.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Qi):e=[Qi])}i=i.return}e!==null&&Uo(t,e,n,s),t.flags|=262144}function Gr(e){for(e=e.firstContext;e!==null;){if(!Jt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xa(e){Va=e,Hn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Nt(e){return zf(Va,e)}function $r(e,t){return Va===null&&Xa(e),zf(e,t)}function zf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Hn===null){if(e===null)throw Error(c(308));Hn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Hn=Hn.next=t;return n}var y0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,s){e.push(s)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},b0=a.unstable_scheduleCallback,x0=a.unstable_NormalPriority,mt={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Lo(){return{controller:new y0,data:new Map,refCount:0}}function Si(e){e.refCount--,e.refCount===0&&b0(x0,function(){e.controller.abort()})}var Ai=null,Bo=0,Os=0,Ns=null;function E0(e,t){if(Ai===null){var n=Ai=[];Bo=0,Os=Yc(),Ns={status:"pending",value:void 0,then:function(s){n.push(s)}}}return Bo++,t.then(Df,Df),t}function Df(){if(--Bo===0&&Ai!==null){Ns!==null&&(Ns.status="fulfilled");var e=Ai;Ai=null,Os=0,Ns=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function S0(e,t){var n=[],s={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){s.status="fulfilled",s.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(s.status="rejected",s.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),s}var If=R.S;R.S=function(e,t){bh=lt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&E0(e,t),If!==null&&If(e,t)};var Pa=A(null);function Ho(){var e=Pa.current;return e!==null?e:Qe.pooledCache}function Vr(e,t){t===null?q(Pa,Pa.current):q(Pa,t.pool)}function Uf(){var e=Ho();return e===null?null:{parent:mt._currentValue,pool:e}}var js=Error(c(460)),qo=Error(c(474)),Xr=Error(c(542)),Pr={then:function(){}};function Lf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Bf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Y,Y),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,qf(e),e;default:if(typeof t.status=="string")t.then(Y,Y);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(s){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=s}},function(s){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=s}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,qf(e),e}throw Za=t,js}}function Qa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Za=n,js):n}}var Za=null;function Hf(){if(Za===null)throw Error(c(459));var e=Za;return Za=null,e}function qf(e){if(e===js||e===Xr)throw Error(c(483))}var Ts=null,_i=0;function Qr(e){var t=_i;return _i+=1,Ts===null&&(Ts=[]),Bf(Ts,e,t)}function Oi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Zr(e,t){throw t.$$typeof===k?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Yf(e){function t(O,_){if(e){var N=O.deletions;N===null?(O.deletions=[_],O.flags|=16):N.push(_)}}function n(O,_){if(!e)return null;for(;_!==null;)t(O,_),_=_.sibling;return null}function s(O){for(var _=new Map;O!==null;)O.key!==null?_.set(O.key,O):_.set(O.index,O),O=O.sibling;return _}function i(O,_){return O=Ln(O,_),O.index=0,O.sibling=null,O}function l(O,_,N){return O.index=N,e?(N=O.alternate,N!==null?(N=N.index,N<_?(O.flags|=67108866,_):N):(O.flags|=67108866,_)):(O.flags|=1048576,_)}function d(O){return e&&O.alternate===null&&(O.flags|=67108866),O}function v(O,_,N,D){return _===null||_.tag!==6?(_=ko(N,O.mode,D),_.return=O,_):(_=i(_,N),_.return=O,_)}function E(O,_,N,D){var ae=N.type;return ae===L?M(O,_,N.props.children,D,N.key):_!==null&&(_.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===se&&Qa(ae)===_.type)?(_=i(_,N.props),Oi(_,N),_.return=O,_):(_=qr(N.type,N.key,N.props,null,O.mode,D),Oi(_,N),_.return=O,_)}function j(O,_,N,D){return _===null||_.tag!==4||_.stateNode.containerInfo!==N.containerInfo||_.stateNode.implementation!==N.implementation?(_=Co(N,O.mode,D),_.return=O,_):(_=i(_,N.children||[]),_.return=O,_)}function M(O,_,N,D,ae){return _===null||_.tag!==7?(_=Ga(N,O.mode,D,ae),_.return=O,_):(_=i(_,N),_.return=O,_)}function I(O,_,N){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=ko(""+_,O.mode,N),_.return=O,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case U:return N=qr(_.type,_.key,_.props,null,O.mode,N),Oi(N,_),N.return=O,N;case G:return _=Co(_,O.mode,N),_.return=O,_;case se:return _=Qa(_),I(O,_,N)}if(je(_)||Xe(_))return _=Ga(_,O.mode,N,null),_.return=O,_;if(typeof _.then=="function")return I(O,Qr(_),N);if(_.$$typeof===te)return I(O,$r(O,_),N);Zr(O,_)}return null}function T(O,_,N,D){var ae=_!==null?_.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return ae!==null?null:v(O,_,""+N,D);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case U:return N.key===ae?E(O,_,N,D):null;case G:return N.key===ae?j(O,_,N,D):null;case se:return N=Qa(N),T(O,_,N,D)}if(je(N)||Xe(N))return ae!==null?null:M(O,_,N,D,null);if(typeof N.then=="function")return T(O,_,Qr(N),D);if(N.$$typeof===te)return T(O,_,$r(O,N),D);Zr(O,N)}return null}function C(O,_,N,D,ae){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return O=O.get(N)||null,v(_,O,""+D,ae);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case U:return O=O.get(D.key===null?N:D.key)||null,E(_,O,D,ae);case G:return O=O.get(D.key===null?N:D.key)||null,j(_,O,D,ae);case se:return D=Qa(D),C(O,_,N,D,ae)}if(je(D)||Xe(D))return O=O.get(N)||null,M(_,O,D,ae,null);if(typeof D.then=="function")return C(O,_,N,Qr(D),ae);if(D.$$typeof===te)return C(O,_,N,$r(_,D),ae);Zr(_,D)}return null}function K(O,_,N,D){for(var ae=null,ze=null,ee=_,ve=_=0,Ce=null;ee!==null&&ve<N.length;ve++){ee.index>ve?(Ce=ee,ee=null):Ce=ee.sibling;var De=T(O,ee,N[ve],D);if(De===null){ee===null&&(ee=Ce);break}e&&ee&&De.alternate===null&&t(O,ee),_=l(De,_,ve),ze===null?ae=De:ze.sibling=De,ze=De,ee=Ce}if(ve===N.length)return n(O,ee),Re&&Bn(O,ve),ae;if(ee===null){for(;ve<N.length;ve++)ee=I(O,N[ve],D),ee!==null&&(_=l(ee,_,ve),ze===null?ae=ee:ze.sibling=ee,ze=ee);return Re&&Bn(O,ve),ae}for(ee=s(ee);ve<N.length;ve++)Ce=C(ee,O,ve,N[ve],D),Ce!==null&&(e&&Ce.alternate!==null&&ee.delete(Ce.key===null?ve:Ce.key),_=l(Ce,_,ve),ze===null?ae=Ce:ze.sibling=Ce,ze=Ce);return e&&ee.forEach(function(Ta){return t(O,Ta)}),Re&&Bn(O,ve),ae}function ie(O,_,N,D){if(N==null)throw Error(c(151));for(var ae=null,ze=null,ee=_,ve=_=0,Ce=null,De=N.next();ee!==null&&!De.done;ve++,De=N.next()){ee.index>ve?(Ce=ee,ee=null):Ce=ee.sibling;var Ta=T(O,ee,De.value,D);if(Ta===null){ee===null&&(ee=Ce);break}e&&ee&&Ta.alternate===null&&t(O,ee),_=l(Ta,_,ve),ze===null?ae=Ta:ze.sibling=Ta,ze=Ta,ee=Ce}if(De.done)return n(O,ee),Re&&Bn(O,ve),ae;if(ee===null){for(;!De.done;ve++,De=N.next())De=I(O,De.value,D),De!==null&&(_=l(De,_,ve),ze===null?ae=De:ze.sibling=De,ze=De);return Re&&Bn(O,ve),ae}for(ee=s(ee);!De.done;ve++,De=N.next())De=C(ee,O,ve,De.value,D),De!==null&&(e&&De.alternate!==null&&ee.delete(De.key===null?ve:De.key),_=l(De,_,ve),ze===null?ae=De:ze.sibling=De,ze=De);return e&&ee.forEach(function(wv){return t(O,wv)}),Re&&Bn(O,ve),ae}function $e(O,_,N,D){if(typeof N=="object"&&N!==null&&N.type===L&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case U:e:{for(var ae=N.key;_!==null;){if(_.key===ae){if(ae=N.type,ae===L){if(_.tag===7){n(O,_.sibling),D=i(_,N.props.children),D.return=O,O=D;break e}}else if(_.elementType===ae||typeof ae=="object"&&ae!==null&&ae.$$typeof===se&&Qa(ae)===_.type){n(O,_.sibling),D=i(_,N.props),Oi(D,N),D.return=O,O=D;break e}n(O,_);break}else t(O,_);_=_.sibling}N.type===L?(D=Ga(N.props.children,O.mode,D,N.key),D.return=O,O=D):(D=qr(N.type,N.key,N.props,null,O.mode,D),Oi(D,N),D.return=O,O=D)}return d(O);case G:e:{for(ae=N.key;_!==null;){if(_.key===ae)if(_.tag===4&&_.stateNode.containerInfo===N.containerInfo&&_.stateNode.implementation===N.implementation){n(O,_.sibling),D=i(_,N.children||[]),D.return=O,O=D;break e}else{n(O,_);break}else t(O,_);_=_.sibling}D=Co(N,O.mode,D),D.return=O,O=D}return d(O);case se:return N=Qa(N),$e(O,_,N,D)}if(je(N))return K(O,_,N,D);if(Xe(N)){if(ae=Xe(N),typeof ae!="function")throw Error(c(150));return N=ae.call(N),ie(O,_,N,D)}if(typeof N.then=="function")return $e(O,_,Qr(N),D);if(N.$$typeof===te)return $e(O,_,$r(O,N),D);Zr(O,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,_!==null&&_.tag===6?(n(O,_.sibling),D=i(_,N),D.return=O,O=D):(n(O,_),D=ko(N,O.mode,D),D.return=O,O=D),d(O)):n(O,_)}return function(O,_,N,D){try{_i=0;var ae=$e(O,_,N,D);return Ts=null,ae}catch(ee){if(ee===js||ee===Xr)throw ee;var ze=Ft(29,ee,null,O.mode);return ze.lanes=D,ze.return=O,ze}finally{}}}var Ka=Yf(!0),Gf=Yf(!1),fa=!1;function Yo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Go(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function da(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ha(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Ie&2)!==0){var i=s.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),s.pending=t,t=Hr(e),Nf(e,null,n),t}return Br(e,s,t,n),Hr(e)}function Ni(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,oe(e,n)}}function $o(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var d={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};l===null?i=l=d:l=l.next=d,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:s.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:s.shared,callbacks:s.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Vo=!1;function ji(){if(Vo){var e=Ns;if(e!==null)throw e}}function Ti(e,t,n,s){Vo=!1;var i=e.updateQueue;fa=!1;var l=i.firstBaseUpdate,d=i.lastBaseUpdate,v=i.shared.pending;if(v!==null){i.shared.pending=null;var E=v,j=E.next;E.next=null,d===null?l=j:d.next=j,d=E;var M=e.alternate;M!==null&&(M=M.updateQueue,v=M.lastBaseUpdate,v!==d&&(v===null?M.firstBaseUpdate=j:v.next=j,M.lastBaseUpdate=E))}if(l!==null){var I=i.baseState;d=0,M=j=E=null,v=l;do{var T=v.lane&-536870913,C=T!==v.lane;if(C?(ke&T)===T:(s&T)===T){T!==0&&T===Os&&(Vo=!0),M!==null&&(M=M.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});e:{var K=e,ie=v;T=t;var $e=n;switch(ie.tag){case 1:if(K=ie.payload,typeof K=="function"){I=K.call($e,I,T);break e}I=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=ie.payload,T=typeof K=="function"?K.call($e,I,T):K,T==null)break e;I=x({},I,T);break e;case 2:fa=!0}}T=v.callback,T!==null&&(e.flags|=64,C&&(e.flags|=8192),C=i.callbacks,C===null?i.callbacks=[T]:C.push(T))}else C={lane:T,tag:v.tag,payload:v.payload,callback:v.callback,next:null},M===null?(j=M=C,E=I):M=M.next=C,d|=T;if(v=v.next,v===null){if(v=i.shared.pending,v===null)break;C=v,v=C.next,C.next=null,i.lastBaseUpdate=C,i.shared.pending=null}}while(!0);M===null&&(E=I),i.baseState=E,i.firstBaseUpdate=j,i.lastBaseUpdate=M,l===null&&(i.shared.lanes=0),ya|=d,e.lanes=d,e.memoizedState=I}}function $f(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Vf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)$f(n[e],t)}var ks=A(null),Kr=A(0);function Xf(e,t){e=Kn,q(Kr,e),q(ks,t),Kn=e|t.baseLanes}function Xo(){q(Kr,Kn),q(ks,ks.current)}function Po(){Kn=Kr.current,w(ks),w(Kr)}var Wt=A(null),hn=null;function pa(e){var t=e.alternate;q(ft,ft.current&1),q(Wt,e),hn===null&&(t===null||ks.current!==null||t.memoizedState!==null)&&(hn=e)}function Qo(e){q(ft,ft.current),q(Wt,e),hn===null&&(hn=e)}function Pf(e){e.tag===22?(q(ft,ft.current),q(Wt,e),hn===null&&(hn=e)):ma()}function ma(){q(ft,ft.current),q(Wt,Wt.current)}function en(e){w(Wt),hn===e&&(hn=null),w(ft)}var ft=A(0);function Jr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||eu(n)||tu(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Yn=0,me=null,Ye=null,gt=null,Fr=!1,Cs=!1,Ja=!1,Wr=0,ki=0,Rs=null,A0=0;function it(){throw Error(c(321))}function Zo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Jt(e[n],t[n]))return!1;return!0}function Ko(e,t,n,s,i,l){return Yn=l,me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?Cd:fc,Ja=!1,l=n(s,i),Ja=!1,Cs&&(l=Zf(t,n,s,i)),Qf(e),l}function Qf(e){R.H=Mi;var t=Ye!==null&&Ye.next!==null;if(Yn=0,gt=Ye=me=null,Fr=!1,ki=0,Rs=null,t)throw Error(c(300));e===null||vt||(e=e.dependencies,e!==null&&Gr(e)&&(vt=!0))}function Zf(e,t,n,s){me=e;var i=0;do{if(Cs&&(Rs=null),ki=0,Cs=!1,25<=i)throw Error(c(301));if(i+=1,gt=Ye=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}R.H=Rd,l=t(n,s)}while(Cs);return l}function _0(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?Ci(t):t,e=e.useState()[0],(Ye!==null?Ye.memoizedState:null)!==e&&(me.flags|=1024),t}function Jo(){var e=Wr!==0;return Wr=0,e}function Fo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Wo(e){if(Fr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fr=!1}Yn=0,gt=Ye=me=null,Cs=!1,ki=Wr=0,Rs=null}function Ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gt===null?me.memoizedState=gt=e:gt=gt.next=e,gt}function dt(){if(Ye===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var t=gt===null?me.memoizedState:gt.next;if(t!==null)gt=t,Ye=e;else{if(e===null)throw me.alternate===null?Error(c(467)):Error(c(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},gt===null?me.memoizedState=gt=e:gt=gt.next=e}return gt}function el(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ci(e){var t=ki;return ki+=1,Rs===null&&(Rs=[]),e=Bf(Rs,e,t),t=me,(gt===null?t.memoizedState:gt.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?Cd:fc),e}function tl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ci(e);if(e.$$typeof===te)return Nt(e)}throw Error(c(438,String(e)))}function ec(e){var t=null,n=me.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var s=me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(t={data:s.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=el(),me.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),s=0;s<e;s++)n[s]=Ct;return t.index++,n}function Gn(e,t){return typeof t=="function"?t(e):t}function nl(e){var t=dt();return tc(t,Ye,e)}function tc(e,t,n){var s=e.queue;if(s===null)throw Error(c(311));s.lastRenderedReducer=n;var i=e.baseQueue,l=s.pending;if(l!==null){if(i!==null){var d=i.next;i.next=l.next,l.next=d}t.baseQueue=i=l,s.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var v=d=null,E=null,j=t,M=!1;do{var I=j.lane&-536870913;if(I!==j.lane?(ke&I)===I:(Yn&I)===I){var T=j.revertLane;if(T===0)E!==null&&(E=E.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),I===Os&&(M=!0);else if((Yn&T)===T){j=j.next,T===Os&&(M=!0);continue}else I={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},E===null?(v=E=I,d=l):E=E.next=I,me.lanes|=T,ya|=T;I=j.action,Ja&&n(l,I),l=j.hasEagerState?j.eagerState:n(l,I)}else T={lane:I,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},E===null?(v=E=T,d=l):E=E.next=T,me.lanes|=I,ya|=I;j=j.next}while(j!==null&&j!==t);if(E===null?d=l:E.next=v,!Jt(l,e.memoizedState)&&(vt=!0,M&&(n=Ns,n!==null)))throw n;e.memoizedState=l,e.baseState=d,e.baseQueue=E,s.lastRenderedState=l}return i===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function nc(e){var t=dt(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var s=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var d=i=i.next;do l=e(l,d.action),d=d.next;while(d!==i);Jt(l,t.memoizedState)||(vt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,s]}function Kf(e,t,n){var s=me,i=dt(),l=Re;if(l){if(n===void 0)throw Error(c(407));n=n()}else n=t();var d=!Jt((Ye||i).memoizedState,n);if(d&&(i.memoizedState=n,vt=!0),i=i.queue,ic(Wf.bind(null,s,i,e),[e]),i.getSnapshot!==t||d||gt!==null&&gt.memoizedState.tag&1){if(s.flags|=2048,Ms(9,{destroy:void 0},Ff.bind(null,s,i,n,t),null),Qe===null)throw Error(c(349));l||(Yn&127)!==0||Jf(s,t,n)}return n}function Jf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=me.updateQueue,t===null?(t=el(),me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ff(e,t,n,s){t.value=n,t.getSnapshot=s,ed(t)&&td(e)}function Wf(e,t,n){return n(function(){ed(t)&&td(e)})}function ed(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Jt(e,n)}catch{return!0}}function td(e){var t=Ya(e,2);t!==null&&Xt(t,e,2)}function ac(e){var t=Ut();if(typeof e=="function"){var n=e;if(e=n(),Ja){Sn(!0);try{n()}finally{Sn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:e},t}function nd(e,t,n,s){return e.baseState=n,tc(e,Ye,typeof s=="function"?s:Gn)}function O0(e,t,n,s,i){if(il(e))throw Error(c(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(d){l.listeners.push(d)}};R.T!==null?n(!0):l.isTransition=!1,s(l),n=t.pending,n===null?(l.next=t.pending=l,ad(t,l)):(l.next=n.next,t.pending=n.next=l)}}function ad(e,t){var n=t.action,s=t.payload,i=e.state;if(t.isTransition){var l=R.T,d={};R.T=d;try{var v=n(i,s),E=R.S;E!==null&&E(d,v),sd(e,t,v)}catch(j){sc(e,t,j)}finally{l!==null&&d.types!==null&&(l.types=d.types),R.T=l}}else try{l=n(i,s),sd(e,t,l)}catch(j){sc(e,t,j)}}function sd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(s){id(e,t,s)},function(s){return sc(e,t,s)}):id(e,t,n)}function id(e,t,n){t.status="fulfilled",t.value=n,rd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ad(e,n)))}function sc(e,t,n){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do t.status="rejected",t.reason=n,rd(t),t=t.next;while(t!==s)}e.action=null}function rd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ld(e,t){return t}function od(e,t){if(Re){var n=Qe.formState;if(n!==null){e:{var s=me;if(Re){if(Je){t:{for(var i=Je,l=dn;i.nodeType!==8;){if(!l){i=null;break t}if(i=pn(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){Je=pn(i.nextSibling),s=i.data==="F!";break e}}ca(s)}s=!1}s&&(t=n[0])}}return n=Ut(),n.memoizedState=n.baseState=t,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ld,lastRenderedState:t},n.queue=s,n=jd.bind(null,me,s),s.dispatch=n,s=ac(!1),l=uc.bind(null,me,!1,s.queue),s=Ut(),i={state:t,dispatch:null,action:e,pending:null},s.queue=i,n=O0.bind(null,me,i,l,n),i.dispatch=n,s.memoizedState=e,[t,n,!1]}function cd(e){var t=dt();return ud(t,Ye,e)}function ud(e,t,n){if(t=tc(e,t,ld)[0],e=nl(Gn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var s=Ci(t)}catch(d){throw d===js?Xr:d}else s=t;t=dt();var i=t.queue,l=i.dispatch;return n!==t.memoizedState&&(me.flags|=2048,Ms(9,{destroy:void 0},N0.bind(null,i,n),null)),[s,l,e]}function N0(e,t){e.action=t}function fd(e){var t=dt(),n=Ye;if(n!==null)return ud(t,n,e);dt(),t=t.memoizedState,n=dt();var s=n.queue.dispatch;return n.memoizedState=e,[t,s,!1]}function Ms(e,t,n,s){return e={tag:e,create:n,deps:s,inst:t,next:null},t=me.updateQueue,t===null&&(t=el(),me.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e),e}function dd(){return dt().memoizedState}function al(e,t,n,s){var i=Ut();me.flags|=e,i.memoizedState=Ms(1|t,{destroy:void 0},n,s===void 0?null:s)}function sl(e,t,n,s){var i=dt();s=s===void 0?null:s;var l=i.memoizedState.inst;Ye!==null&&s!==null&&Zo(s,Ye.memoizedState.deps)?i.memoizedState=Ms(t,l,n,s):(me.flags|=e,i.memoizedState=Ms(1|t,l,n,s))}function hd(e,t){al(8390656,8,e,t)}function ic(e,t){sl(2048,8,e,t)}function j0(e){me.flags|=4;var t=me.updateQueue;if(t===null)t=el(),me.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function pd(e){var t=dt().memoizedState;return j0({ref:t,nextImpl:e}),function(){if((Ie&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function md(e,t){return sl(4,2,e,t)}function gd(e,t){return sl(4,4,e,t)}function vd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yd(e,t,n){n=n!=null?n.concat([e]):null,sl(4,4,vd.bind(null,t,e),n)}function rc(){}function bd(e,t){var n=dt();t=t===void 0?null:t;var s=n.memoizedState;return t!==null&&Zo(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function xd(e,t){var n=dt();t=t===void 0?null:t;var s=n.memoizedState;if(t!==null&&Zo(t,s[1]))return s[0];if(s=e(),Ja){Sn(!0);try{e()}finally{Sn(!1)}}return n.memoizedState=[s,t],s}function lc(e,t,n){return n===void 0||(Yn&1073741824)!==0&&(ke&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Eh(),me.lanes|=e,ya|=e,n)}function Ed(e,t,n,s){return Jt(n,t)?n:ks.current!==null?(e=lc(e,n,s),Jt(e,t)||(vt=!0),e):(Yn&42)===0||(Yn&1073741824)!==0&&(ke&261930)===0?(vt=!0,e.memoizedState=n):(e=Eh(),me.lanes|=e,ya|=e,t)}function Sd(e,t,n,s,i){var l=H.p;H.p=l!==0&&8>l?l:8;var d=R.T,v={};R.T=v,uc(e,!1,t,n);try{var E=i(),j=R.S;if(j!==null&&j(v,E),E!==null&&typeof E=="object"&&typeof E.then=="function"){var M=S0(E,s);Ri(e,t,M,an(e))}else Ri(e,t,s,an(e))}catch(I){Ri(e,t,{then:function(){},status:"rejected",reason:I},an())}finally{H.p=l,d!==null&&v.types!==null&&(d.types=v.types),R.T=d}}function T0(){}function oc(e,t,n,s){if(e.tag!==5)throw Error(c(476));var i=Ad(e).queue;Sd(e,i,t,X,n===null?T0:function(){return _d(e),n(s)})}function Ad(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:X},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _d(e){var t=Ad(e);t.next===null&&(t=e.alternate.memoizedState),Ri(e,t.next.queue,{},an())}function cc(){return Nt(Qi)}function Od(){return dt().memoizedState}function Nd(){return dt().memoizedState}function k0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=an();e=da(n);var s=ha(t,e,n);s!==null&&(Xt(s,t,n),Ni(s,t,n)),t={cache:Lo()},e.payload=t;return}t=t.return}}function C0(e,t,n){var s=an();n={lane:s,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},il(e)?Td(t,n):(n=jo(e,t,n,s),n!==null&&(Xt(n,e,s),kd(n,t,s)))}function jd(e,t,n){var s=an();Ri(e,t,n,s)}function Ri(e,t,n,s){var i={lane:s,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(il(e))Td(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var d=t.lastRenderedState,v=l(d,n);if(i.hasEagerState=!0,i.eagerState=v,Jt(v,d))return Br(e,t,i,0),Qe===null&&Lr(),!1}catch{}finally{}if(n=jo(e,t,i,s),n!==null)return Xt(n,e,s),kd(n,t,s),!0}return!1}function uc(e,t,n,s){if(s={lane:2,revertLane:Yc(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},il(e)){if(t)throw Error(c(479))}else t=jo(e,n,s,2),t!==null&&Xt(t,e,2)}function il(e){var t=e.alternate;return e===me||t!==null&&t===me}function Td(e,t){Cs=Fr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function kd(e,t,n){if((n&4194048)!==0){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,oe(e,n)}}var Mi={readContext:Nt,use:tl,useCallback:it,useContext:it,useEffect:it,useImperativeHandle:it,useLayoutEffect:it,useInsertionEffect:it,useMemo:it,useReducer:it,useRef:it,useState:it,useDebugValue:it,useDeferredValue:it,useTransition:it,useSyncExternalStore:it,useId:it,useHostTransitionStatus:it,useFormState:it,useActionState:it,useOptimistic:it,useMemoCache:it,useCacheRefresh:it};Mi.useEffectEvent=it;var Cd={readContext:Nt,use:tl,useCallback:function(e,t){return Ut().memoizedState=[e,t===void 0?null:t],e},useContext:Nt,useEffect:hd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,al(4194308,4,vd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return al(4194308,4,e,t)},useInsertionEffect:function(e,t){al(4,2,e,t)},useMemo:function(e,t){var n=Ut();t=t===void 0?null:t;var s=e();if(Ja){Sn(!0);try{e()}finally{Sn(!1)}}return n.memoizedState=[s,t],s},useReducer:function(e,t,n){var s=Ut();if(n!==void 0){var i=n(t);if(Ja){Sn(!0);try{n(t)}finally{Sn(!1)}}}else i=t;return s.memoizedState=s.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},s.queue=e,e=e.dispatch=C0.bind(null,me,e),[s.memoizedState,e]},useRef:function(e){var t=Ut();return e={current:e},t.memoizedState=e},useState:function(e){e=ac(e);var t=e.queue,n=jd.bind(null,me,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:rc,useDeferredValue:function(e,t){var n=Ut();return lc(n,e,t)},useTransition:function(){var e=ac(!1);return e=Sd.bind(null,me,e.queue,!0,!1),Ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var s=me,i=Ut();if(Re){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),Qe===null)throw Error(c(349));(ke&127)!==0||Jf(s,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,hd(Wf.bind(null,s,l,e),[e]),s.flags|=2048,Ms(9,{destroy:void 0},Ff.bind(null,s,l,n,t),null),n},useId:function(){var e=Ut(),t=Qe.identifierPrefix;if(Re){var n=On,s=_n;n=(s&~(1<<32-Dt(s)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Wr++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=A0++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:cc,useFormState:od,useActionState:od,useOptimistic:function(e){var t=Ut();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=uc.bind(null,me,!0,n),n.dispatch=t,[e,t]},useMemoCache:ec,useCacheRefresh:function(){return Ut().memoizedState=k0.bind(null,me)},useEffectEvent:function(e){var t=Ut(),n={impl:e};return t.memoizedState=n,function(){if((Ie&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},fc={readContext:Nt,use:tl,useCallback:bd,useContext:Nt,useEffect:ic,useImperativeHandle:yd,useInsertionEffect:md,useLayoutEffect:gd,useMemo:xd,useReducer:nl,useRef:dd,useState:function(){return nl(Gn)},useDebugValue:rc,useDeferredValue:function(e,t){var n=dt();return Ed(n,Ye.memoizedState,e,t)},useTransition:function(){var e=nl(Gn)[0],t=dt().memoizedState;return[typeof e=="boolean"?e:Ci(e),t]},useSyncExternalStore:Kf,useId:Od,useHostTransitionStatus:cc,useFormState:cd,useActionState:cd,useOptimistic:function(e,t){var n=dt();return nd(n,Ye,e,t)},useMemoCache:ec,useCacheRefresh:Nd};fc.useEffectEvent=pd;var Rd={readContext:Nt,use:tl,useCallback:bd,useContext:Nt,useEffect:ic,useImperativeHandle:yd,useInsertionEffect:md,useLayoutEffect:gd,useMemo:xd,useReducer:nc,useRef:dd,useState:function(){return nc(Gn)},useDebugValue:rc,useDeferredValue:function(e,t){var n=dt();return Ye===null?lc(n,e,t):Ed(n,Ye.memoizedState,e,t)},useTransition:function(){var e=nc(Gn)[0],t=dt().memoizedState;return[typeof e=="boolean"?e:Ci(e),t]},useSyncExternalStore:Kf,useId:Od,useHostTransitionStatus:cc,useFormState:fd,useActionState:fd,useOptimistic:function(e,t){var n=dt();return Ye!==null?nd(n,Ye,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:ec,useCacheRefresh:Nd};Rd.useEffectEvent=pd;function dc(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:x({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hc={enqueueSetState:function(e,t,n){e=e._reactInternals;var s=an(),i=da(s);i.payload=t,n!=null&&(i.callback=n),t=ha(e,i,s),t!==null&&(Xt(t,e,s),Ni(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=an(),i=da(s);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=ha(e,i,s),t!==null&&(Xt(t,e,s),Ni(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=an(),s=da(n);s.tag=2,t!=null&&(s.callback=t),t=ha(e,s,n),t!==null&&(Xt(t,e,n),Ni(t,e,n))}};function Md(e,t,n,s,i,l,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,l,d):t.prototype&&t.prototype.isPureReactComponent?!yi(n,s)||!yi(i,l):!0}function wd(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&hc.enqueueReplaceState(t,t.state,null)}function Fa(e,t){var n=t;if("ref"in t){n={};for(var s in t)s!=="ref"&&(n[s]=t[s])}if(e=e.defaultProps){n===t&&(n=x({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function zd(e){Ur(e)}function Dd(e){console.error(e)}function Id(e){Ur(e)}function rl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(s){setTimeout(function(){throw s})}}function Ud(e,t,n){try{var s=e.onCaughtError;s(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function pc(e,t,n){return n=da(n),n.tag=3,n.payload={element:null},n.callback=function(){rl(e,t)},n}function Ld(e){return e=da(e),e.tag=3,e}function Bd(e,t,n,s){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var l=s.value;e.payload=function(){return i(l)},e.callback=function(){Ud(t,n,s)}}var d=n.stateNode;d!==null&&typeof d.componentDidCatch=="function"&&(e.callback=function(){Ud(t,n,s),typeof i!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var v=s.stack;this.componentDidCatch(s.value,{componentStack:v!==null?v:""})})}function R0(e,t,n,s,i){if(n.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(t=n.alternate,t!==null&&_s(t,n,i,!0),n=Wt.current,n!==null){switch(n.tag){case 31:case 13:return hn===null?yl():n.alternate===null&&rt===0&&(rt=3),n.flags&=-257,n.flags|=65536,n.lanes=i,s===Pr?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([s]):t.add(s),Bc(e,s,i)),!1;case 22:return n.flags|=65536,s===Pr?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([s])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([s]):n.add(s)),Bc(e,s,i)),!1}throw Error(c(435,n.tag))}return Bc(e,s,i),yl(),!1}if(Re)return t=Wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,s!==wo&&(e=Error(c(422),{cause:s}),Ei(cn(e,n)))):(s!==wo&&(t=Error(c(423),{cause:s}),Ei(cn(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,s=cn(s,n),i=pc(e.stateNode,s,i),$o(e,i),rt!==4&&(rt=2)),!1;var l=Error(c(520),{cause:s});if(l=cn(l,n),Hi===null?Hi=[l]:Hi.push(l),rt!==4&&(rt=2),t===null)return!0;s=cn(s,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=pc(n.stateNode,s,e),$o(n,e),!1;case 1:if(t=n.type,l=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(ba===null||!ba.has(l))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Ld(i),Bd(i,e,n,s),$o(n,i),!1}n=n.return}while(n!==null);return!1}var mc=Error(c(461)),vt=!1;function jt(e,t,n,s){t.child=e===null?Gf(t,null,n,s):Ka(t,e.child,n,s)}function Hd(e,t,n,s,i){n=n.render;var l=t.ref;if("ref"in s){var d={};for(var v in s)v!=="ref"&&(d[v]=s[v])}else d=s;return Xa(t),s=Ko(e,t,n,d,l,i),v=Jo(),e!==null&&!vt?(Fo(e,t,i),$n(e,t,i)):(Re&&v&&Ro(t),t.flags|=1,jt(e,t,s,i),t.child)}function qd(e,t,n,s,i){if(e===null){var l=n.type;return typeof l=="function"&&!To(l)&&l.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=l,Yd(e,t,l,s,i)):(e=qr(n.type,null,s,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Ac(e,i)){var d=l.memoizedProps;if(n=n.compare,n=n!==null?n:yi,n(d,s)&&e.ref===t.ref)return $n(e,t,i)}return t.flags|=1,e=Ln(l,s),e.ref=t.ref,e.return=t,t.child=e}function Yd(e,t,n,s,i){if(e!==null){var l=e.memoizedProps;if(yi(l,s)&&e.ref===t.ref)if(vt=!1,t.pendingProps=s=l,Ac(e,i))(e.flags&131072)!==0&&(vt=!0);else return t.lanes=e.lanes,$n(e,t,i)}return gc(e,t,n,s,i)}function Gd(e,t,n,s){var i=s.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|n:n,e!==null){for(s=t.child=e.child,i=0;s!==null;)i=i|s.lanes|s.childLanes,s=s.sibling;s=i&~l}else s=0,t.child=null;return $d(e,t,l,n,s)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Vr(t,l!==null?l.cachePool:null),l!==null?Xf(t,l):Xo(),Pf(t);else return s=t.lanes=536870912,$d(e,t,l!==null?l.baseLanes|n:n,n,s)}else l!==null?(Vr(t,l.cachePool),Xf(t,l),ma(),t.memoizedState=null):(e!==null&&Vr(t,null),Xo(),ma());return jt(e,t,i,n),t.child}function wi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function $d(e,t,n,s,i){var l=Ho();return l=l===null?null:{parent:mt._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&Vr(t,null),Xo(),Pf(t),e!==null&&_s(e,t,s,!0),t.childLanes=i,null}function ll(e,t){return t=cl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vd(e,t,n){return Ka(t,e.child,null,n),e=ll(t,t.pendingProps),e.flags|=2,en(t),t.memoizedState=null,e}function M0(e,t,n){var s=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Re){if(s.mode==="hidden")return e=ll(t,s),t.lanes=536870912,wi(null,e);if(Qo(t),(e=Je)?(e=ap(e,dn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:la!==null?{id:_n,overflow:On}:null,retryLane:536870912,hydrationErrors:null},n=Tf(e),n.return=t,t.child=n,Ot=t,Je=null)):e=null,e===null)throw ca(t);return t.lanes=536870912,null}return ll(t,s)}var l=e.memoizedState;if(l!==null){var d=l.dehydrated;if(Qo(t),i)if(t.flags&256)t.flags&=-257,t=Vd(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(vt||_s(e,t,n,!1),i=(n&e.childLanes)!==0,vt||i){if(s=Qe,s!==null&&(d=ot(s,n),d!==0&&d!==l.retryLane))throw l.retryLane=d,Ya(e,d),Xt(s,e,d),mc;yl(),t=Vd(e,t,n)}else e=l.treeContext,Je=pn(d.nextSibling),Ot=t,Re=!0,oa=null,dn=!1,e!==null&&Rf(t,e),t=ll(t,s),t.flags|=4096;return t}return e=Ln(e.child,{mode:s.mode,children:s.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ol(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,s,i){return Xa(t),n=Ko(e,t,n,s,void 0,i),s=Jo(),e!==null&&!vt?(Fo(e,t,i),$n(e,t,i)):(Re&&s&&Ro(t),t.flags|=1,jt(e,t,n,i),t.child)}function Xd(e,t,n,s,i,l){return Xa(t),t.updateQueue=null,n=Zf(t,s,n,i),Qf(e),s=Jo(),e!==null&&!vt?(Fo(e,t,l),$n(e,t,l)):(Re&&s&&Ro(t),t.flags|=1,jt(e,t,n,l),t.child)}function Pd(e,t,n,s,i){if(Xa(t),t.stateNode===null){var l=xs,d=n.contextType;typeof d=="object"&&d!==null&&(l=Nt(d)),l=new n(s,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=hc,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=s,l.state=t.memoizedState,l.refs={},Yo(t),d=n.contextType,l.context=typeof d=="object"&&d!==null?Nt(d):xs,l.state=t.memoizedState,d=n.getDerivedStateFromProps,typeof d=="function"&&(dc(t,n,d,s),l.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(d=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),d!==l.state&&hc.enqueueReplaceState(l,l.state,null),Ti(t,s,l,i),ji(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),s=!0}else if(e===null){l=t.stateNode;var v=t.memoizedProps,E=Fa(n,v);l.props=E;var j=l.context,M=n.contextType;d=xs,typeof M=="object"&&M!==null&&(d=Nt(M));var I=n.getDerivedStateFromProps;M=typeof I=="function"||typeof l.getSnapshotBeforeUpdate=="function",v=t.pendingProps!==v,M||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(v||j!==d)&&wd(t,l,s,d),fa=!1;var T=t.memoizedState;l.state=T,Ti(t,s,l,i),ji(),j=t.memoizedState,v||T!==j||fa?(typeof I=="function"&&(dc(t,n,I,s),j=t.memoizedState),(E=fa||Md(t,n,E,s,T,j,d))?(M||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=j),l.props=s,l.state=j,l.context=d,s=E):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{l=t.stateNode,Go(e,t),d=t.memoizedProps,M=Fa(n,d),l.props=M,I=t.pendingProps,T=l.context,j=n.contextType,E=xs,typeof j=="object"&&j!==null&&(E=Nt(j)),v=n.getDerivedStateFromProps,(j=typeof v=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(d!==I||T!==E)&&wd(t,l,s,E),fa=!1,T=t.memoizedState,l.state=T,Ti(t,s,l,i),ji();var C=t.memoizedState;d!==I||T!==C||fa||e!==null&&e.dependencies!==null&&Gr(e.dependencies)?(typeof v=="function"&&(dc(t,n,v,s),C=t.memoizedState),(M=fa||Md(t,n,M,s,T,C,E)||e!==null&&e.dependencies!==null&&Gr(e.dependencies))?(j||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(s,C,E),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(s,C,E)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=C),l.props=s,l.state=C,l.context=E,s=M):(typeof l.componentDidUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),s=!1)}return l=s,ol(e,t),s=(t.flags&128)!==0,l||s?(l=t.stateNode,n=s&&typeof n.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&s?(t.child=Ka(t,e.child,null,i),t.child=Ka(t,null,n,i)):jt(e,t,n,i),t.memoizedState=l.state,e=t.child):e=$n(e,t,i),e}function Qd(e,t,n,s){return $a(),t.flags|=256,jt(e,t,n,s),t.child}var vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yc(e){return{baseLanes:e,cachePool:Uf()}}function bc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=nn),e}function Zd(e,t,n){var s=t.pendingProps,i=!1,l=(t.flags&128)!==0,d;if((d=l)||(d=e!==null&&e.memoizedState===null?!1:(ft.current&2)!==0),d&&(i=!0,t.flags&=-129),d=(t.flags&32)!==0,t.flags&=-33,e===null){if(Re){if(i?pa(t):ma(),(e=Je)?(e=ap(e,dn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:la!==null?{id:_n,overflow:On}:null,retryLane:536870912,hydrationErrors:null},n=Tf(e),n.return=t,t.child=n,Ot=t,Je=null)):e=null,e===null)throw ca(t);return tu(e)?t.lanes=32:t.lanes=536870912,null}var v=s.children;return s=s.fallback,i?(ma(),i=t.mode,v=cl({mode:"hidden",children:v},i),s=Ga(s,i,n,null),v.return=t,s.return=t,v.sibling=s,t.child=v,s=t.child,s.memoizedState=yc(n),s.childLanes=bc(e,d,n),t.memoizedState=vc,wi(null,s)):(pa(t),xc(t,v))}var E=e.memoizedState;if(E!==null&&(v=E.dehydrated,v!==null)){if(l)t.flags&256?(pa(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState!==null?(ma(),t.child=e.child,t.flags|=128,t=null):(ma(),v=s.fallback,i=t.mode,s=cl({mode:"visible",children:s.children},i),v=Ga(v,i,n,null),v.flags|=2,s.return=t,v.return=t,s.sibling=v,t.child=s,Ka(t,e.child,null,n),s=t.child,s.memoizedState=yc(n),s.childLanes=bc(e,d,n),t.memoizedState=vc,t=wi(null,s));else if(pa(t),tu(v)){if(d=v.nextSibling&&v.nextSibling.dataset,d)var j=d.dgst;d=j,s=Error(c(419)),s.stack="",s.digest=d,Ei({value:s,source:null,stack:null}),t=Ec(e,t,n)}else if(vt||_s(e,t,n,!1),d=(n&e.childLanes)!==0,vt||d){if(d=Qe,d!==null&&(s=ot(d,n),s!==0&&s!==E.retryLane))throw E.retryLane=s,Ya(e,s),Xt(d,e,s),mc;eu(v)||yl(),t=Ec(e,t,n)}else eu(v)?(t.flags|=192,t.child=e.child,t=null):(e=E.treeContext,Je=pn(v.nextSibling),Ot=t,Re=!0,oa=null,dn=!1,e!==null&&Rf(t,e),t=xc(t,s.children),t.flags|=4096);return t}return i?(ma(),v=s.fallback,i=t.mode,E=e.child,j=E.sibling,s=Ln(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&65011712,j!==null?v=Ln(j,v):(v=Ga(v,i,n,null),v.flags|=2),v.return=t,s.return=t,s.sibling=v,t.child=s,wi(null,s),s=t.child,v=e.child.memoizedState,v===null?v=yc(n):(i=v.cachePool,i!==null?(E=mt._currentValue,i=i.parent!==E?{parent:E,pool:E}:i):i=Uf(),v={baseLanes:v.baseLanes|n,cachePool:i}),s.memoizedState=v,s.childLanes=bc(e,d,n),t.memoizedState=vc,wi(e.child,s)):(pa(t),n=e.child,e=n.sibling,n=Ln(n,{mode:"visible",children:s.children}),n.return=t,n.sibling=null,e!==null&&(d=t.deletions,d===null?(t.deletions=[e],t.flags|=16):d.push(e)),t.child=n,t.memoizedState=null,n)}function xc(e,t){return t=cl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function cl(e,t){return e=Ft(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Ka(t,e.child,null,n),e=xc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Kd(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Io(e.return,t,n)}function Sc(e,t,n,s,i,l){var d=e.memoizedState;d===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:i,treeForkCount:l}:(d.isBackwards=t,d.rendering=null,d.renderingStartTime=0,d.last=s,d.tail=n,d.tailMode=i,d.treeForkCount=l)}function Jd(e,t,n){var s=t.pendingProps,i=s.revealOrder,l=s.tail;s=s.children;var d=ft.current,v=(d&2)!==0;if(v?(d=d&1|2,t.flags|=128):d&=1,q(ft,d),jt(e,t,s,n),s=Re?xi:0,!v&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Kd(e,n,t);else if(e.tag===19)Kd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Jr(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Sc(t,!1,i,n,l,s);break;case"backwards":case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Jr(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Sc(t,!0,n,null,l,s);break;case"together":Sc(t,!1,null,null,void 0,s);break;default:t.memoizedState=null}return t.child}function $n(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ya|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(_s(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=Ln(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ln(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ac(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Gr(e)))}function w0(e,t,n){switch(t.tag){case 3:At(t,t.stateNode.containerInfo),ua(t,mt,e.memoizedState.cache),$a();break;case 27:case 5:En(t);break;case 4:At(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Qo(t),null;break;case 13:var s=t.memoizedState;if(s!==null)return s.dehydrated!==null?(pa(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Zd(e,t,n):(pa(t),e=$n(e,t,n),e!==null?e.sibling:null);pa(t);break;case 19:var i=(e.flags&128)!==0;if(s=(n&t.childLanes)!==0,s||(_s(e,t,n,!1),s=(n&t.childLanes)!==0),i){if(s)return Jd(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),q(ft,ft.current),s)break;return null;case 22:return t.lanes=0,Gd(e,t,n,t.pendingProps);case 24:ua(t,mt,e.memoizedState.cache)}return $n(e,t,n)}function Fd(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)vt=!0;else{if(!Ac(e,n)&&(t.flags&128)===0)return vt=!1,w0(e,t,n);vt=(e.flags&131072)!==0}else vt=!1,Re&&(t.flags&1048576)!==0&&Cf(t,xi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var s=t.pendingProps;if(e=Qa(t.elementType),t.type=e,typeof e=="function")To(e)?(s=Fa(e,s),t.tag=1,t=Pd(null,t,e,s,n)):(t.tag=0,t=gc(null,t,e,s,n));else{if(e!=null){var i=e.$$typeof;if(i===Ne){t.tag=11,t=Hd(null,t,e,s,n);break e}else if(i===le){t.tag=14,t=qd(null,t,e,s,n);break e}}throw t=J(e)||e,Error(c(306,t,""))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return s=t.type,i=Fa(s,t.pendingProps),Pd(e,t,s,i,n);case 3:e:{if(At(t,t.stateNode.containerInfo),e===null)throw Error(c(387));s=t.pendingProps;var l=t.memoizedState;i=l.element,Go(e,t),Ti(t,s,null,n);var d=t.memoizedState;if(s=d.cache,ua(t,mt,s),s!==l.cache&&Uo(t,[mt],n,!0),ji(),s=d.element,l.isDehydrated)if(l={element:s,isDehydrated:!1,cache:d.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Qd(e,t,s,n);break e}else if(s!==i){i=cn(Error(c(424)),t),Ei(i),t=Qd(e,t,s,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Je=pn(e.firstChild),Ot=t,Re=!0,oa=null,dn=!0,n=Gf(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if($a(),s===i){t=$n(e,t,n);break e}jt(e,t,s,n)}t=t.child}return t;case 26:return ol(e,t),e===null?(n=cp(t.type,null,t.pendingProps,null))?t.memoizedState=n:Re||(n=t.type,e=t.pendingProps,s=Ol(xe.current).createElement(n),s[ct]=t,s[Mt]=e,Tt(s,n,e),ht(s),t.stateNode=s):t.memoizedState=cp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return En(t),e===null&&Re&&(s=t.stateNode=rp(t.type,t.pendingProps,xe.current),Ot=t,dn=!0,i=Je,Aa(t.type)?(nu=i,Je=pn(s.firstChild)):Je=i),jt(e,t,t.pendingProps.children,n),ol(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Re&&((i=s=Je)&&(s=cv(s,t.type,t.pendingProps,dn),s!==null?(t.stateNode=s,Ot=t,Je=pn(s.firstChild),dn=!1,i=!0):i=!1),i||ca(t)),En(t),i=t.type,l=t.pendingProps,d=e!==null?e.memoizedProps:null,s=l.children,Jc(i,l)?s=null:d!==null&&Jc(i,d)&&(t.flags|=32),t.memoizedState!==null&&(i=Ko(e,t,_0,null,null,n),Qi._currentValue=i),ol(e,t),jt(e,t,s,n),t.child;case 6:return e===null&&Re&&((e=n=Je)&&(n=uv(n,t.pendingProps,dn),n!==null?(t.stateNode=n,Ot=t,Je=null,e=!0):e=!1),e||ca(t)),null;case 13:return Zd(e,t,n);case 4:return At(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=Ka(t,null,s,n):jt(e,t,s,n),t.child;case 11:return Hd(e,t,t.type,t.pendingProps,n);case 7:return jt(e,t,t.pendingProps,n),t.child;case 8:return jt(e,t,t.pendingProps.children,n),t.child;case 12:return jt(e,t,t.pendingProps.children,n),t.child;case 10:return s=t.pendingProps,ua(t,t.type,s.value),jt(e,t,s.children,n),t.child;case 9:return i=t.type._context,s=t.pendingProps.children,Xa(t),i=Nt(i),s=s(i),t.flags|=1,jt(e,t,s,n),t.child;case 14:return qd(e,t,t.type,t.pendingProps,n);case 15:return Yd(e,t,t.type,t.pendingProps,n);case 19:return Jd(e,t,n);case 31:return M0(e,t,n);case 22:return Gd(e,t,n,t.pendingProps);case 24:return Xa(t),s=Nt(mt),e===null?(i=Ho(),i===null&&(i=Qe,l=Lo(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=n),i=l),t.memoizedState={parent:s,cache:i},Yo(t),ua(t,mt,i)):((e.lanes&n)!==0&&(Go(e,t),Ti(t,null,null,n),ji()),i=e.memoizedState,l=t.memoizedState,i.parent!==s?(i={parent:s,cache:s},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ua(t,mt,s)):(s=l.cache,ua(t,mt,s),s!==i.cache&&Uo(t,[mt],n,!0))),jt(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function Vn(e){e.flags|=4}function _c(e,t,n,s,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Oh())e.flags|=8192;else throw Za=Pr,qo}else e.flags&=-16777217}function Wd(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!pp(t))if(Oh())e.flags|=8192;else throw Za=Pr,qo}function ul(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?fe():536870912,e.lanes|=t,Is|=t)}function zi(e,t){if(!Re)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Fe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,s|=i.subtreeFlags&65011712,s|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,s|=i.subtreeFlags,s|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function z0(e,t,n){var s=t.pendingProps;switch(Mo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(t),null;case 1:return Fe(t),null;case 3:return n=t.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),t.memoizedState.cache!==s&&(t.flags|=2048),qn(mt),st(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(As(t)?Vn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,zo())),Fe(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(Vn(t),l!==null?(Fe(t),Wd(t,l)):(Fe(t),_c(t,i,null,s,n))):l?l!==e.memoizedState?(Vn(t),Fe(t),Wd(t,l)):(Fe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==s&&Vn(t),Fe(t),_c(t,i,e,s,n)),null;case 27:if(rs(t),n=xe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&Vn(t);else{if(!s){if(t.stateNode===null)throw Error(c(166));return Fe(t),null}e=Q.current,As(t)?Mf(t):(e=rp(i,s,n),t.stateNode=e,Vn(t))}return Fe(t),null;case 5:if(rs(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&Vn(t);else{if(!s){if(t.stateNode===null)throw Error(c(166));return Fe(t),null}if(l=Q.current,As(t))Mf(t);else{var d=Ol(xe.current);switch(l){case 1:l=d.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=d.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=d.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=d.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=d.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof s.is=="string"?d.createElement("select",{is:s.is}):d.createElement("select"),s.multiple?l.multiple=!0:s.size&&(l.size=s.size);break;default:l=typeof s.is=="string"?d.createElement(i,{is:s.is}):d.createElement(i)}}l[ct]=t,l[Mt]=s;e:for(d=t.child;d!==null;){if(d.tag===5||d.tag===6)l.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}t.stateNode=l;e:switch(Tt(l,i,s),i){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Vn(t)}}return Fe(t),_c(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==s&&Vn(t);else{if(typeof s!="string"&&t.stateNode===null)throw Error(c(166));if(e=xe.current,As(t)){if(e=t.stateNode,n=t.memoizedProps,s=null,i=Ot,i!==null)switch(i.tag){case 27:case 5:s=i.memoizedProps}e[ct]=t,e=!!(e.nodeValue===n||s!==null&&s.suppressHydrationWarning===!0||Zh(e.nodeValue,n)),e||ca(t,!0)}else e=Ol(e).createTextNode(s),e[ct]=t,t.stateNode=e}return Fe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(s=As(t),n!==null){if(e===null){if(!s)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[ct]=t}else $a(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),e=!1}else n=zo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(en(t),t):(en(t),null);if((t.flags&128)!==0)throw Error(c(558))}return Fe(t),null;case 13:if(s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=As(t),s!==null&&s.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[ct]=t}else $a(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Fe(t),i=!1}else i=zo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(en(t),t):(en(t),null)}return en(t),(t.flags&128)!==0?(t.lanes=n,t):(n=s!==null,e=e!==null&&e.memoizedState!==null,n&&(s=t.child,i=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(i=s.alternate.memoizedState.cachePool.pool),l=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(l=s.memoizedState.cachePool.pool),l!==i&&(s.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ul(t,t.updateQueue),Fe(t),null);case 4:return st(),e===null&&Xc(t.stateNode.containerInfo),Fe(t),null;case 10:return qn(t.type),Fe(t),null;case 19:if(w(ft),s=t.memoizedState,s===null)return Fe(t),null;if(i=(t.flags&128)!==0,l=s.rendering,l===null)if(i)zi(s,!1);else{if(rt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=Jr(e),l!==null){for(t.flags|=128,zi(s,!1),e=l.updateQueue,t.updateQueue=e,ul(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)jf(n,e),n=n.sibling;return q(ft,ft.current&1|2),Re&&Bn(t,s.treeForkCount),t.child}e=e.sibling}s.tail!==null&&lt()>ml&&(t.flags|=128,i=!0,zi(s,!1),t.lanes=4194304)}else{if(!i)if(e=Jr(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,ul(t,e),zi(s,!0),s.tail===null&&s.tailMode==="hidden"&&!l.alternate&&!Re)return Fe(t),null}else 2*lt()-s.renderingStartTime>ml&&n!==536870912&&(t.flags|=128,i=!0,zi(s,!1),t.lanes=4194304);s.isBackwards?(l.sibling=t.child,t.child=l):(e=s.last,e!==null?e.sibling=l:t.child=l,s.last=l)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=lt(),e.sibling=null,n=ft.current,q(ft,i?n&1|2:n&1),Re&&Bn(t,s.treeForkCount),e):(Fe(t),null);case 22:case 23:return en(t),Po(),s=t.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(t.flags|=8192):s&&(t.flags|=8192),s?(n&536870912)!==0&&(t.flags&128)===0&&(Fe(t),t.subtreeFlags&6&&(t.flags|=8192)):Fe(t),n=t.updateQueue,n!==null&&ul(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),s=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),s!==n&&(t.flags|=2048),e!==null&&w(Pa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qn(mt),Fe(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function D0(e,t){switch(Mo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qn(mt),st(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return rs(t),null;case 31:if(t.memoizedState!==null){if(en(t),t.alternate===null)throw Error(c(340));$a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(en(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));$a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return w(ft),null;case 4:return st(),null;case 10:return qn(t.type),null;case 22:case 23:return en(t),Po(),e!==null&&w(Pa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qn(mt),null;case 25:return null;default:return null}}function eh(e,t){switch(Mo(t),t.tag){case 3:qn(mt),st();break;case 26:case 27:case 5:rs(t);break;case 4:st();break;case 31:t.memoizedState!==null&&en(t);break;case 13:en(t);break;case 19:w(ft);break;case 10:qn(t.type);break;case 22:case 23:en(t),Po(),e!==null&&w(Pa);break;case 24:qn(mt)}}function Di(e,t){try{var n=t.updateQueue,s=n!==null?n.lastEffect:null;if(s!==null){var i=s.next;n=i;do{if((n.tag&e)===e){s=void 0;var l=n.create,d=n.inst;s=l(),d.destroy=s}n=n.next}while(n!==i)}}catch(v){qe(t,t.return,v)}}function ga(e,t,n){try{var s=t.updateQueue,i=s!==null?s.lastEffect:null;if(i!==null){var l=i.next;s=l;do{if((s.tag&e)===e){var d=s.inst,v=d.destroy;if(v!==void 0){d.destroy=void 0,i=t;var E=n,j=v;try{j()}catch(M){qe(i,E,M)}}}s=s.next}while(s!==l)}}catch(M){qe(t,t.return,M)}}function th(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Vf(t,n)}catch(s){qe(e,e.return,s)}}}function nh(e,t,n){n.props=Fa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(s){qe(e,t,s)}}function Ii(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof n=="function"?e.refCleanup=n(s):n.current=s}}catch(i){qe(e,t,i)}}function Nn(e,t){var n=e.ref,s=e.refCleanup;if(n!==null)if(typeof s=="function")try{s()}catch(i){qe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){qe(e,t,i)}else n.current=null}function ah(e){var t=e.type,n=e.memoizedProps,s=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&s.focus();break e;case"img":n.src?s.src=n.src:n.srcSet&&(s.srcset=n.srcSet)}}catch(i){qe(e,e.return,i)}}function Oc(e,t,n){try{var s=e.stateNode;av(s,e.type,n,t),s[Mt]=t}catch(i){qe(e,e.return,i)}}function sh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Aa(e.type)||e.tag===4}function Nc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Aa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function jc(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Y));else if(s!==4&&(s===27&&Aa(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(jc(e,t,n),e=e.sibling;e!==null;)jc(e,t,n),e=e.sibling}function fl(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(s===27&&Aa(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(fl(e,t,n),e=e.sibling;e!==null;)fl(e,t,n),e=e.sibling}function ih(e){var t=e.stateNode,n=e.memoizedProps;try{for(var s=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Tt(t,s,n),t[ct]=e,t[Mt]=n}catch(l){qe(e,e.return,l)}}var Xn=!1,yt=!1,Tc=!1,rh=typeof WeakSet=="function"?WeakSet:Set,St=null;function I0(e,t){if(e=e.containerInfo,Zc=Ml,e=yf(e),Eo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var i=s.anchorOffset,l=s.focusNode;s=s.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var d=0,v=-1,E=-1,j=0,M=0,I=e,T=null;t:for(;;){for(var C;I!==n||i!==0&&I.nodeType!==3||(v=d+i),I!==l||s!==0&&I.nodeType!==3||(E=d+s),I.nodeType===3&&(d+=I.nodeValue.length),(C=I.firstChild)!==null;)T=I,I=C;for(;;){if(I===e)break t;if(T===n&&++j===i&&(v=d),T===l&&++M===s&&(E=d),(C=I.nextSibling)!==null)break;I=T,T=I.parentNode}I=C}n=v===-1||E===-1?null:{start:v,end:E}}else n=null}n=n||{start:0,end:0}}else n=null;for(Kc={focusedElem:e,selectionRange:n},Ml=!1,St=t;St!==null;)if(t=St,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,St=e;else for(;St!==null;){switch(t=St,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,n=t,i=l.memoizedProps,l=l.memoizedState,s=n.stateNode;try{var K=Fa(n.type,i);e=s.getSnapshotBeforeUpdate(K,l),s.__reactInternalSnapshotBeforeUpdate=e}catch(ie){qe(n,n.return,ie)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Wc(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Wc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,St=e;break}St=t.return}}function lh(e,t,n){var s=n.flags;switch(n.tag){case 0:case 11:case 15:Qn(e,n),s&4&&Di(5,n);break;case 1:if(Qn(e,n),s&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(d){qe(n,n.return,d)}else{var i=Fa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(d){qe(n,n.return,d)}}s&64&&th(n),s&512&&Ii(n,n.return);break;case 3:if(Qn(e,n),s&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Vf(e,t)}catch(d){qe(n,n.return,d)}}break;case 27:t===null&&s&4&&ih(n);case 26:case 5:Qn(e,n),t===null&&s&4&&ah(n),s&512&&Ii(n,n.return);break;case 12:Qn(e,n);break;case 31:Qn(e,n),s&4&&uh(e,n);break;case 13:Qn(e,n),s&4&&fh(e,n),s&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=V0.bind(null,n),fv(e,n))));break;case 22:if(s=n.memoizedState!==null||Xn,!s){t=t!==null&&t.memoizedState!==null||yt,i=Xn;var l=yt;Xn=s,(yt=t)&&!l?Zn(e,n,(n.subtreeFlags&8772)!==0):Qn(e,n),Xn=i,yt=l}break;case 30:break;default:Qn(e,n)}}function oh(e){var t=e.alternate;t!==null&&(e.alternate=null,oh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ri(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tt=null,Yt=!1;function Pn(e,t,n){for(n=n.child;n!==null;)ch(e,t,n),n=n.sibling}function ch(e,t,n){if(Rt&&typeof Rt.onCommitFiberUnmount=="function")try{Rt.onCommitFiberUnmount(wa,n)}catch{}switch(n.tag){case 26:yt||Nn(n,t),Pn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:yt||Nn(n,t);var s=tt,i=Yt;Aa(n.type)&&(tt=n.stateNode,Yt=!1),Pn(e,t,n),Vi(n.stateNode),tt=s,Yt=i;break;case 5:yt||Nn(n,t);case 6:if(s=tt,i=Yt,tt=null,Pn(e,t,n),tt=s,Yt=i,tt!==null)if(Yt)try{(tt.nodeType===9?tt.body:tt.nodeName==="HTML"?tt.ownerDocument.body:tt).removeChild(n.stateNode)}catch(l){qe(n,t,l)}else try{tt.removeChild(n.stateNode)}catch(l){qe(n,t,l)}break;case 18:tt!==null&&(Yt?(e=tt,tp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),$s(e)):tp(tt,n.stateNode));break;case 4:s=tt,i=Yt,tt=n.stateNode.containerInfo,Yt=!0,Pn(e,t,n),tt=s,Yt=i;break;case 0:case 11:case 14:case 15:ga(2,n,t),yt||ga(4,n,t),Pn(e,t,n);break;case 1:yt||(Nn(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"&&nh(n,t,s)),Pn(e,t,n);break;case 21:Pn(e,t,n);break;case 22:yt=(s=yt)||n.memoizedState!==null,Pn(e,t,n),yt=s;break;default:Pn(e,t,n)}}function uh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$s(e)}catch(n){qe(t,t.return,n)}}}function fh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$s(e)}catch(n){qe(t,t.return,n)}}function U0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rh),t;default:throw Error(c(435,e.tag))}}function dl(e,t){var n=U0(e);t.forEach(function(s){if(!n.has(s)){n.add(s);var i=X0.bind(null,e,s);s.then(i,i)}})}function Gt(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var i=n[s],l=e,d=t,v=d;e:for(;v!==null;){switch(v.tag){case 27:if(Aa(v.type)){tt=v.stateNode,Yt=!1;break e}break;case 5:tt=v.stateNode,Yt=!1;break e;case 3:case 4:tt=v.stateNode.containerInfo,Yt=!0;break e}v=v.return}if(tt===null)throw Error(c(160));ch(l,d,i),tt=null,Yt=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)dh(t,e),t=t.sibling}var yn=null;function dh(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Gt(t,e),$t(e),s&4&&(ga(3,e,e.return),Di(3,e),ga(5,e,e.return));break;case 1:Gt(t,e),$t(e),s&512&&(yt||n===null||Nn(n,n.return)),s&64&&Xn&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?s:n.concat(s))));break;case 26:var i=yn;if(Gt(t,e),$t(e),s&512&&(yt||n===null||Nn(n,n.return)),s&4){var l=n!==null?n.memoizedState:null;if(s=e.memoizedState,n===null)if(s===null)if(e.stateNode===null){e:{s=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(s){case"title":l=i.getElementsByTagName("title")[0],(!l||l[Ia]||l[ct]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=i.createElement(s),i.head.insertBefore(l,i.querySelector("head > title"))),Tt(l,s,n),l[ct]=e,ht(l),s=l;break e;case"link":var d=dp("link","href",i).get(s+(n.href||""));if(d){for(var v=0;v<d.length;v++)if(l=d[v],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){d.splice(v,1);break t}}l=i.createElement(s),Tt(l,s,n),i.head.appendChild(l);break;case"meta":if(d=dp("meta","content",i).get(s+(n.content||""))){for(v=0;v<d.length;v++)if(l=d[v],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){d.splice(v,1);break t}}l=i.createElement(s),Tt(l,s,n),i.head.appendChild(l);break;default:throw Error(c(468,s))}l[ct]=e,ht(l),s=l}e.stateNode=s}else hp(i,e.type,e.stateNode);else e.stateNode=fp(i,s,e.memoizedProps);else l!==s?(l===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):l.count--,s===null?hp(i,e.type,e.stateNode):fp(i,s,e.memoizedProps)):s===null&&e.stateNode!==null&&Oc(e,e.memoizedProps,n.memoizedProps)}break;case 27:Gt(t,e),$t(e),s&512&&(yt||n===null||Nn(n,n.return)),n!==null&&s&4&&Oc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Gt(t,e),$t(e),s&512&&(yt||n===null||Nn(n,n.return)),e.flags&32){i=e.stateNode;try{re(i,"")}catch(K){qe(e,e.return,K)}}s&4&&e.stateNode!=null&&(i=e.memoizedProps,Oc(e,i,n!==null?n.memoizedProps:i)),s&1024&&(Tc=!0);break;case 6:if(Gt(t,e),$t(e),s&4){if(e.stateNode===null)throw Error(c(162));s=e.memoizedProps,n=e.stateNode;try{n.nodeValue=s}catch(K){qe(e,e.return,K)}}break;case 3:if(Tl=null,i=yn,yn=Nl(t.containerInfo),Gt(t,e),yn=i,$t(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{$s(t.containerInfo)}catch(K){qe(e,e.return,K)}Tc&&(Tc=!1,hh(e));break;case 4:s=yn,yn=Nl(e.stateNode.containerInfo),Gt(t,e),$t(e),yn=s;break;case 12:Gt(t,e),$t(e);break;case 31:Gt(t,e),$t(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,dl(e,s)));break;case 13:Gt(t,e),$t(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(pl=lt()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,dl(e,s)));break;case 22:i=e.memoizedState!==null;var E=n!==null&&n.memoizedState!==null,j=Xn,M=yt;if(Xn=j||i,yt=M||E,Gt(t,e),yt=M,Xn=j,$t(e),s&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||E||Xn||yt||Wa(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){E=n=t;try{if(l=E.stateNode,i)d=l.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none";else{v=E.stateNode;var I=E.memoizedProps.style,T=I!=null&&I.hasOwnProperty("display")?I.display:null;v.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(K){qe(E,E.return,K)}}}else if(t.tag===6){if(n===null){E=t;try{E.stateNode.nodeValue=i?"":E.memoizedProps}catch(K){qe(E,E.return,K)}}}else if(t.tag===18){if(n===null){E=t;try{var C=E.stateNode;i?np(C,!0):np(E.stateNode,!1)}catch(K){qe(E,E.return,K)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}s&4&&(s=e.updateQueue,s!==null&&(n=s.retryQueue,n!==null&&(s.retryQueue=null,dl(e,n))));break;case 19:Gt(t,e),$t(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,dl(e,s)));break;case 30:break;case 21:break;default:Gt(t,e),$t(e)}}function $t(e){var t=e.flags;if(t&2){try{for(var n,s=e.return;s!==null;){if(sh(s)){n=s;break}s=s.return}if(n==null)throw Error(c(160));switch(n.tag){case 27:var i=n.stateNode,l=Nc(e);fl(e,l,i);break;case 5:var d=n.stateNode;n.flags&32&&(re(d,""),n.flags&=-33);var v=Nc(e);fl(e,v,d);break;case 3:case 4:var E=n.stateNode.containerInfo,j=Nc(e);jc(e,j,E);break;default:throw Error(c(161))}}catch(M){qe(e,e.return,M)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function hh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;hh(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Qn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lh(e,t.alternate,t),t=t.sibling}function Wa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ga(4,t,t.return),Wa(t);break;case 1:Nn(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&nh(t,t.return,n),Wa(t);break;case 27:Vi(t.stateNode);case 26:case 5:Nn(t,t.return),Wa(t);break;case 22:t.memoizedState===null&&Wa(t);break;case 30:Wa(t);break;default:Wa(t)}e=e.sibling}}function Zn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var s=t.alternate,i=e,l=t,d=l.flags;switch(l.tag){case 0:case 11:case 15:Zn(i,l,n),Di(4,l);break;case 1:if(Zn(i,l,n),s=l,i=s.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(j){qe(s,s.return,j)}if(s=l,i=s.updateQueue,i!==null){var v=s.stateNode;try{var E=i.shared.hiddenCallbacks;if(E!==null)for(i.shared.hiddenCallbacks=null,i=0;i<E.length;i++)$f(E[i],v)}catch(j){qe(s,s.return,j)}}n&&d&64&&th(l),Ii(l,l.return);break;case 27:ih(l);case 26:case 5:Zn(i,l,n),n&&s===null&&d&4&&ah(l),Ii(l,l.return);break;case 12:Zn(i,l,n);break;case 31:Zn(i,l,n),n&&d&4&&uh(i,l);break;case 13:Zn(i,l,n),n&&d&4&&fh(i,l);break;case 22:l.memoizedState===null&&Zn(i,l,n),Ii(l,l.return);break;case 30:break;default:Zn(i,l,n)}t=t.sibling}}function kc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Si(n))}function Cc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Si(e))}function bn(e,t,n,s){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ph(e,t,n,s),t=t.sibling}function ph(e,t,n,s){var i=t.flags;switch(t.tag){case 0:case 11:case 15:bn(e,t,n,s),i&2048&&Di(9,t);break;case 1:bn(e,t,n,s);break;case 3:bn(e,t,n,s),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Si(e)));break;case 12:if(i&2048){bn(e,t,n,s),e=t.stateNode;try{var l=t.memoizedProps,d=l.id,v=l.onPostCommit;typeof v=="function"&&v(d,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(E){qe(t,t.return,E)}}else bn(e,t,n,s);break;case 31:bn(e,t,n,s);break;case 13:bn(e,t,n,s);break;case 23:break;case 22:l=t.stateNode,d=t.alternate,t.memoizedState!==null?l._visibility&2?bn(e,t,n,s):Ui(e,t):l._visibility&2?bn(e,t,n,s):(l._visibility|=2,ws(e,t,n,s,(t.subtreeFlags&10256)!==0||!1)),i&2048&&kc(d,t);break;case 24:bn(e,t,n,s),i&2048&&Cc(t.alternate,t);break;default:bn(e,t,n,s)}}function ws(e,t,n,s,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,d=t,v=n,E=s,j=d.flags;switch(d.tag){case 0:case 11:case 15:ws(l,d,v,E,i),Di(8,d);break;case 23:break;case 22:var M=d.stateNode;d.memoizedState!==null?M._visibility&2?ws(l,d,v,E,i):Ui(l,d):(M._visibility|=2,ws(l,d,v,E,i)),i&&j&2048&&kc(d.alternate,d);break;case 24:ws(l,d,v,E,i),i&&j&2048&&Cc(d.alternate,d);break;default:ws(l,d,v,E,i)}t=t.sibling}}function Ui(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,s=t,i=s.flags;switch(s.tag){case 22:Ui(n,s),i&2048&&kc(s.alternate,s);break;case 24:Ui(n,s),i&2048&&Cc(s.alternate,s);break;default:Ui(n,s)}t=t.sibling}}var Li=8192;function zs(e,t,n){if(e.subtreeFlags&Li)for(e=e.child;e!==null;)mh(e,t,n),e=e.sibling}function mh(e,t,n){switch(e.tag){case 26:zs(e,t,n),e.flags&Li&&e.memoizedState!==null&&Av(n,yn,e.memoizedState,e.memoizedProps);break;case 5:zs(e,t,n);break;case 3:case 4:var s=yn;yn=Nl(e.stateNode.containerInfo),zs(e,t,n),yn=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Li,Li=16777216,zs(e,t,n),Li=s):zs(e,t,n));break;default:zs(e,t,n)}}function gh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Bi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];St=s,yh(s,e)}gh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vh(e),e=e.sibling}function vh(e){switch(e.tag){case 0:case 11:case 15:Bi(e),e.flags&2048&&ga(9,e,e.return);break;case 3:Bi(e);break;case 12:Bi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,hl(e)):Bi(e);break;default:Bi(e)}}function hl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];St=s,yh(s,e)}gh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ga(8,t,t.return),hl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,hl(t));break;default:hl(t)}e=e.sibling}}function yh(e,t){for(;St!==null;){var n=St;switch(n.tag){case 0:case 11:case 15:ga(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var s=n.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Si(n.memoizedState.cache)}if(s=n.child,s!==null)s.return=n,St=s;else e:for(n=e;St!==null;){s=St;var i=s.sibling,l=s.return;if(oh(s),s===n){St=null;break e}if(i!==null){i.return=l,St=i;break e}St=l}}}var L0={getCacheForType:function(e){var t=Nt(mt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Nt(mt).controller.signal}},B0=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,Ae=null,ke=0,He=0,tn=null,va=!1,Ds=!1,Rc=!1,Kn=0,rt=0,ya=0,es=0,Mc=0,nn=0,Is=0,Hi=null,Vt=null,wc=!1,pl=0,bh=0,ml=1/0,gl=null,ba=null,xt=0,xa=null,Us=null,Jn=0,zc=0,Dc=null,xh=null,qi=0,Ic=null;function an(){return(Ie&2)!==0&&ke!==0?ke&-ke:R.T!==null?Yc():cs()}function Eh(){if(nn===0)if((ke&536870912)===0||Re){var e=os;os<<=1,(os&3932160)===0&&(os=262144),nn=e}else nn=536870912;return e=Wt.current,e!==null&&(e.flags|=32),nn}function Xt(e,t,n){(e===Qe&&(He===2||He===9)||e.cancelPendingCommit!==null)&&(Ls(e,0),Ea(e,ke,nn,!1)),Pe(e,n),((Ie&2)===0||e!==Qe)&&(e===Qe&&((Ie&2)===0&&(es|=n),rt===4&&Ea(e,ke,nn,!1)),jn(e))}function Sh(e,t,n){if((Ie&6)!==0)throw Error(c(327));var s=!n&&(t&127)===0&&(t&e.expiredLanes)===0||z(e,t),i=s?Y0(e,t):Lc(e,t,!0),l=s;do{if(i===0){Ds&&!s&&Ea(e,t,0,!1);break}else{if(n=e.current.alternate,l&&!H0(n)){i=Lc(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var d=0;else d=e.pendingLanes&-536870913,d=d!==0?d:d&536870912?536870912:0;if(d!==0){t=d;e:{var v=e;i=Hi;var E=v.current.memoizedState.isDehydrated;if(E&&(Ls(v,d).flags|=256),d=Lc(v,d,!1),d!==2){if(Rc&&!E){v.errorRecoveryDisabledLanes|=l,es|=l,i=4;break e}l=Vt,Vt=i,l!==null&&(Vt===null?Vt=l:Vt.push.apply(Vt,l))}i=d}if(l=!1,i!==2)continue}}if(i===1){Ls(e,0),Ea(e,t,0,!0);break}e:{switch(s=e,l=i,l){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:Ea(s,t,nn,!va);break e;case 2:Vt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(i=pl+300-lt(),10<i)){if(Ea(s,t,nn,!va),S(s,0,!0)!==0)break e;Jn=t,s.timeoutHandle=Wh(Ah.bind(null,s,n,Vt,gl,wc,t,nn,es,Is,va,l,"Throttled",-0,0),i);break e}Ah(s,n,Vt,gl,wc,t,nn,es,Is,va,l,null,-0,0)}}break}while(!0);jn(e)}function Ah(e,t,n,s,i,l,d,v,E,j,M,I,T,C){if(e.timeoutHandle=-1,I=t.subtreeFlags,I&8192||(I&16785408)===16785408){I={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Y},mh(t,l,I);var K=(l&62914560)===l?pl-lt():(l&4194048)===l?bh-lt():0;if(K=_v(I,K),K!==null){Jn=l,e.cancelPendingCommit=K(Rh.bind(null,e,t,l,n,s,i,d,v,E,M,I,null,T,C)),Ea(e,l,d,!j);return}}Rh(e,t,l,n,s,i,d,v,E)}function H0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var s=0;s<n.length;s++){var i=n[s],l=i.getSnapshot;i=i.value;try{if(!Jt(l(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ea(e,t,n,s){t&=~Mc,t&=~es,e.suspendedLanes|=t,e.pingedLanes&=~t,s&&(e.warmLanes|=t),s=e.expirationTimes;for(var i=t;0<i;){var l=31-Dt(i),d=1<<l;s[l]=-1,i&=~d}n!==0&&P(e,n,t)}function vl(){return(Ie&6)===0?(Yi(0),!1):!0}function Uc(){if(Ae!==null){if(He===0)var e=Ae.return;else e=Ae,Hn=Va=null,Wo(e),Ts=null,_i=0,e=Ae;for(;e!==null;)eh(e.alternate,e),e=e.return;Ae=null}}function Ls(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,rv(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Jn=0,Uc(),Qe=e,Ae=n=Ln(e.current,null),ke=t,He=0,tn=null,va=!1,Ds=z(e,t),Rc=!1,Is=nn=Mc=es=ya=rt=0,Vt=Hi=null,wc=!1,(t&8)!==0&&(t|=t&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=t;0<s;){var i=31-Dt(s),l=1<<i;t|=e[i],s&=~l}return Kn=t,Lr(),n}function _h(e,t){me=null,R.H=Mi,t===js||t===Xr?(t=Hf(),He=3):t===qo?(t=Hf(),He=4):He=t===mc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,tn=t,Ae===null&&(rt=1,rl(e,cn(t,e.current)))}function Oh(){var e=Wt.current;return e===null?!0:(ke&4194048)===ke?hn===null:(ke&62914560)===ke||(ke&536870912)!==0?e===hn:!1}function Nh(){var e=R.H;return R.H=Mi,e===null?Mi:e}function jh(){var e=R.A;return R.A=L0,e}function yl(){rt=4,va||(ke&4194048)!==ke&&Wt.current!==null||(Ds=!0),(ya&134217727)===0&&(es&134217727)===0||Qe===null||Ea(Qe,ke,nn,!1)}function Lc(e,t,n){var s=Ie;Ie|=2;var i=Nh(),l=jh();(Qe!==e||ke!==t)&&(gl=null,Ls(e,t)),t=!1;var d=rt;e:do try{if(He!==0&&Ae!==null){var v=Ae,E=tn;switch(He){case 8:Uc(),d=6;break e;case 3:case 2:case 9:case 6:Wt.current===null&&(t=!0);var j=He;if(He=0,tn=null,Bs(e,v,E,j),n&&Ds){d=0;break e}break;default:j=He,He=0,tn=null,Bs(e,v,E,j)}}q0(),d=rt;break}catch(M){_h(e,M)}while(!0);return t&&e.shellSuspendCounter++,Hn=Va=null,Ie=s,R.H=i,R.A=l,Ae===null&&(Qe=null,ke=0,Lr()),d}function q0(){for(;Ae!==null;)Th(Ae)}function Y0(e,t){var n=Ie;Ie|=2;var s=Nh(),i=jh();Qe!==e||ke!==t?(gl=null,ml=lt()+500,Ls(e,t)):Ds=z(e,t);e:do try{if(He!==0&&Ae!==null){t=Ae;var l=tn;t:switch(He){case 1:He=0,tn=null,Bs(e,t,l,1);break;case 2:case 9:if(Lf(l)){He=0,tn=null,kh(t);break}t=function(){He!==2&&He!==9||Qe!==e||(He=7),jn(e)},l.then(t,t);break e;case 3:He=7;break e;case 4:He=5;break e;case 7:Lf(l)?(He=0,tn=null,kh(t)):(He=0,tn=null,Bs(e,t,l,7));break;case 5:var d=null;switch(Ae.tag){case 26:d=Ae.memoizedState;case 5:case 27:var v=Ae;if(d?pp(d):v.stateNode.complete){He=0,tn=null;var E=v.sibling;if(E!==null)Ae=E;else{var j=v.return;j!==null?(Ae=j,bl(j)):Ae=null}break t}}He=0,tn=null,Bs(e,t,l,5);break;case 6:He=0,tn=null,Bs(e,t,l,6);break;case 8:Uc(),rt=6;break e;default:throw Error(c(462))}}G0();break}catch(M){_h(e,M)}while(!0);return Hn=Va=null,R.H=s,R.A=i,Ie=n,Ae!==null?0:(Qe=null,ke=0,Lr(),rt)}function G0(){for(;Ae!==null&&!io();)Th(Ae)}function Th(e){var t=Fd(e.alternate,e,Kn);e.memoizedProps=e.pendingProps,t===null?bl(e):Ae=t}function kh(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Xd(n,t,t.pendingProps,t.type,void 0,ke);break;case 11:t=Xd(n,t,t.pendingProps,t.type.render,t.ref,ke);break;case 5:Wo(t);default:eh(n,t),t=Ae=jf(t,Kn),t=Fd(n,t,Kn)}e.memoizedProps=e.pendingProps,t===null?bl(e):Ae=t}function Bs(e,t,n,s){Hn=Va=null,Wo(t),Ts=null,_i=0;var i=t.return;try{if(R0(e,i,t,n,ke)){rt=1,rl(e,cn(n,e.current)),Ae=null;return}}catch(l){if(i!==null)throw Ae=i,l;rt=1,rl(e,cn(n,e.current)),Ae=null;return}t.flags&32768?(Re||s===1?e=!0:Ds||(ke&536870912)!==0?e=!1:(va=e=!0,(s===2||s===9||s===3||s===6)&&(s=Wt.current,s!==null&&s.tag===13&&(s.flags|=16384))),Ch(t,e)):bl(t)}function bl(e){var t=e;do{if((t.flags&32768)!==0){Ch(t,va);return}e=t.return;var n=z0(t.alternate,t,Kn);if(n!==null){Ae=n;return}if(t=t.sibling,t!==null){Ae=t;return}Ae=t=e}while(t!==null);rt===0&&(rt=5)}function Ch(e,t){do{var n=D0(e.alternate,e);if(n!==null){n.flags&=32767,Ae=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=n}while(e!==null);rt=6,Ae=null}function Rh(e,t,n,s,i,l,d,v,E){e.cancelPendingCommit=null;do xl();while(xt!==0);if((Ie&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(l=t.lanes|t.childLanes,l|=No,F(e,n,l,d,v,E),e===Qe&&(Ae=Qe=null,ke=0),Us=t,xa=e,Jn=n,zc=l,Dc=i,xh=s,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,P0(Ma,function(){return Ih(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||s){s=R.T,R.T=null,i=H.p,H.p=2,d=Ie,Ie|=4;try{I0(e,t,n)}finally{Ie=d,H.p=i,R.T=s}}xt=1,Mh(),wh(),zh()}}function Mh(){if(xt===1){xt=0;var e=xa,t=Us,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=R.T,R.T=null;var s=H.p;H.p=2;var i=Ie;Ie|=4;try{dh(t,e);var l=Kc,d=yf(e.containerInfo),v=l.focusedElem,E=l.selectionRange;if(d!==v&&v&&v.ownerDocument&&vf(v.ownerDocument.documentElement,v)){if(E!==null&&Eo(v)){var j=E.start,M=E.end;if(M===void 0&&(M=j),"selectionStart"in v)v.selectionStart=j,v.selectionEnd=Math.min(M,v.value.length);else{var I=v.ownerDocument||document,T=I&&I.defaultView||window;if(T.getSelection){var C=T.getSelection(),K=v.textContent.length,ie=Math.min(E.start,K),$e=E.end===void 0?ie:Math.min(E.end,K);!C.extend&&ie>$e&&(d=$e,$e=ie,ie=d);var O=gf(v,ie),_=gf(v,$e);if(O&&_&&(C.rangeCount!==1||C.anchorNode!==O.node||C.anchorOffset!==O.offset||C.focusNode!==_.node||C.focusOffset!==_.offset)){var N=I.createRange();N.setStart(O.node,O.offset),C.removeAllRanges(),ie>$e?(C.addRange(N),C.extend(_.node,_.offset)):(N.setEnd(_.node,_.offset),C.addRange(N))}}}}for(I=[],C=v;C=C.parentNode;)C.nodeType===1&&I.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<I.length;v++){var D=I[v];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}Ml=!!Zc,Kc=Zc=null}finally{Ie=i,H.p=s,R.T=n}}e.current=t,xt=2}}function wh(){if(xt===2){xt=0;var e=xa,t=Us,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=R.T,R.T=null;var s=H.p;H.p=2;var i=Ie;Ie|=4;try{lh(e,t.alternate,t)}finally{Ie=i,H.p=s,R.T=n}}xt=3}}function zh(){if(xt===4||xt===3){xt=0,xr();var e=xa,t=Us,n=Jn,s=xh;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?xt=5:(xt=0,Us=xa=null,Dh(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ba=null),wn(n),t=t.stateNode,Rt&&typeof Rt.onCommitFiberRoot=="function")try{Rt.onCommitFiberRoot(wa,t,void 0,(t.current.flags&128)===128)}catch{}if(s!==null){t=R.T,i=H.p,H.p=2,R.T=null;try{for(var l=e.onRecoverableError,d=0;d<s.length;d++){var v=s[d];l(v.value,{componentStack:v.stack})}}finally{R.T=t,H.p=i}}(Jn&3)!==0&&xl(),jn(e),i=e.pendingLanes,(n&261930)!==0&&(i&42)!==0?e===Ic?qi++:(qi=0,Ic=e):qi=0,Yi(0)}}function Dh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Si(t)))}function xl(){return Mh(),wh(),zh(),Ih()}function Ih(){if(xt!==5)return!1;var e=xa,t=zc;zc=0;var n=wn(Jn),s=R.T,i=H.p;try{H.p=32>n?32:n,R.T=null,n=Dc,Dc=null;var l=xa,d=Jn;if(xt=0,Us=xa=null,Jn=0,(Ie&6)!==0)throw Error(c(331));var v=Ie;if(Ie|=4,vh(l.current),ph(l,l.current,d,n),Ie=v,Yi(0,!1),Rt&&typeof Rt.onPostCommitFiberRoot=="function")try{Rt.onPostCommitFiberRoot(wa,l)}catch{}return!0}finally{H.p=i,R.T=s,Dh(e,t)}}function Uh(e,t,n){t=cn(n,t),t=pc(e.stateNode,t,2),e=ha(e,t,2),e!==null&&(Pe(e,2),jn(e))}function qe(e,t,n){if(e.tag===3)Uh(e,e,n);else for(;t!==null;){if(t.tag===3){Uh(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ba===null||!ba.has(s))){e=cn(n,e),n=Ld(2),s=ha(t,n,2),s!==null&&(Bd(n,s,t,e),Pe(s,2),jn(s));break}}t=t.return}}function Bc(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new B0;var i=new Set;s.set(t,i)}else i=s.get(t),i===void 0&&(i=new Set,s.set(t,i));i.has(n)||(Rc=!0,i.add(n),e=$0.bind(null,e,t,n),t.then(e,e))}function $0(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Qe===e&&(ke&n)===n&&(rt===4||rt===3&&(ke&62914560)===ke&&300>lt()-pl?(Ie&2)===0&&Ls(e,0):Mc|=n,Is===ke&&(Is=0)),jn(e)}function Lh(e,t){t===0&&(t=fe()),e=Ya(e,t),e!==null&&(Pe(e,t),jn(e))}function V0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Lh(e,n)}function X0(e,t){var n=0;switch(e.tag){case 31:case 13:var s=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(c(314))}s!==null&&s.delete(t),Lh(e,n)}function P0(e,t){return ls(e,t)}var El=null,Hs=null,Hc=!1,Sl=!1,qc=!1,Sa=0;function jn(e){e!==Hs&&e.next===null&&(Hs===null?El=Hs=e:Hs=Hs.next=e),Sl=!0,Hc||(Hc=!0,Z0())}function Yi(e,t){if(!qc&&Sl){qc=!0;do for(var n=!1,s=El;s!==null;){if(e!==0){var i=s.pendingLanes;if(i===0)var l=0;else{var d=s.suspendedLanes,v=s.pingedLanes;l=(1<<31-Dt(42|e)+1)-1,l&=i&~(d&~v),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(n=!0,Yh(s,l))}else l=ke,l=S(s,s===Qe?l:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(l&3)===0||z(s,l)||(n=!0,Yh(s,l));s=s.next}while(n);qc=!1}}function Q0(){Bh()}function Bh(){Sl=Hc=!1;var e=0;Sa!==0&&iv()&&(e=Sa);for(var t=lt(),n=null,s=El;s!==null;){var i=s.next,l=Hh(s,t);l===0?(s.next=null,n===null?El=i:n.next=i,i===null&&(Hs=n)):(n=s,(e!==0||(l&3)!==0)&&(Sl=!0)),s=i}xt!==0&&xt!==5||Yi(e),Sa!==0&&(Sa=0)}function Hh(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var d=31-Dt(l),v=1<<d,E=i[d];E===-1?((v&n)===0||(v&s)!==0)&&(i[d]=$(v,t)):E<=t&&(e.expiredLanes|=v),l&=~v}if(t=Qe,n=ke,n=S(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,n===0||e===t&&(He===2||He===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&ai(s),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||z(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(s!==null&&ai(s),wn(n)){case 2:case 8:n=Ra;break;case 32:n=Ma;break;case 268435456:n=Sr;break;default:n=Ma}return s=qh.bind(null,e),n=ls(n,s),e.callbackPriority=t,e.callbackNode=n,t}return s!==null&&s!==null&&ai(s),e.callbackPriority=2,e.callbackNode=null,2}function qh(e,t){if(xt!==0&&xt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(xl()&&e.callbackNode!==n)return null;var s=ke;return s=S(e,e===Qe?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Sh(e,s,t),Hh(e,lt()),e.callbackNode!=null&&e.callbackNode===n?qh.bind(null,e):null)}function Yh(e,t){if(xl())return null;Sh(e,t,!0)}function Z0(){lv(function(){(Ie&6)!==0?ls(Mn,Q0):Bh()})}function Yc(){if(Sa===0){var e=Os;e===0&&(e=za,za<<=1,(za&261888)===0&&(za=256)),Sa=e}return Sa}function Gh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ia(""+e)}function $h(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function K0(e,t,n,s,i){if(t==="submit"&&n&&n.stateNode===i){var l=Gh((i[Mt]||null).action),d=s.submitter;d&&(t=(t=d[Mt]||null)?Gh(t.formAction):d.getAttribute("formAction"),t!==null&&(l=t,d=null));var v=new zr("action","action",null,s,i);e.push({event:v,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Sa!==0){var E=d?$h(i,d):new FormData(i);oc(n,{pending:!0,data:E,method:i.method,action:l},null,E)}}else typeof l=="function"&&(v.preventDefault(),E=d?$h(i,d):new FormData(i),oc(n,{pending:!0,data:E,method:i.method,action:l},l,E))},currentTarget:i}]})}}for(var Gc=0;Gc<Oo.length;Gc++){var $c=Oo[Gc],J0=$c.toLowerCase(),F0=$c[0].toUpperCase()+$c.slice(1);vn(J0,"on"+F0)}vn(Ef,"onAnimationEnd"),vn(Sf,"onAnimationIteration"),vn(Af,"onAnimationStart"),vn("dblclick","onDoubleClick"),vn("focusin","onFocus"),vn("focusout","onBlur"),vn(p0,"onTransitionRun"),vn(m0,"onTransitionStart"),vn(g0,"onTransitionCancel"),vn(_f,"onTransitionEnd"),B("onMouseEnter",["mouseout","mouseover"]),B("onMouseLeave",["mouseout","mouseover"]),B("onPointerEnter",["pointerout","pointerover"]),B("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gi));function Vh(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],i=s.event;s=s.listeners;e:{var l=void 0;if(t)for(var d=s.length-1;0<=d;d--){var v=s[d],E=v.instance,j=v.currentTarget;if(v=v.listener,E!==l&&i.isPropagationStopped())break e;l=v,i.currentTarget=j;try{l(i)}catch(M){Ur(M)}i.currentTarget=null,l=E}else for(d=0;d<s.length;d++){if(v=s[d],E=v.instance,j=v.currentTarget,v=v.listener,E!==l&&i.isPropagationStopped())break e;l=v,i.currentTarget=j;try{l(i)}catch(M){Ur(M)}i.currentTarget=null,l=E}}}}function _e(e,t){var n=t[ii];n===void 0&&(n=t[ii]=new Set);var s=e+"__bubble";n.has(s)||(Xh(t,e,2,!1),n.add(s))}function Vc(e,t,n){var s=0;t&&(s|=4),Xh(n,e,s,t)}var Al="_reactListening"+Math.random().toString(36).slice(2);function Xc(e){if(!e[Al]){e[Al]=!0,Nr.forEach(function(n){n!=="selectionchange"&&(W0.has(n)||Vc(n,!1,e),Vc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Al]||(t[Al]=!0,Vc("selectionchange",!1,t))}}function Xh(e,t,n,s){switch(Ep(t)){case 2:var i=jv;break;case 8:i=Tv;break;default:i=lu}n=i.bind(null,t,n,e),i=void 0,!fo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),s?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Pc(e,t,n,s,i){var l=s;if((t&1)===0&&(t&2)===0&&s!==null)e:for(;;){if(s===null)return;var d=s.tag;if(d===3||d===4){var v=s.stateNode.containerInfo;if(v===i)break;if(d===4)for(d=s.return;d!==null;){var E=d.tag;if((E===3||E===4)&&d.stateNode.containerInfo===i)return;d=d.return}for(;v!==null;){if(d=It(v),d===null)return;if(E=d.tag,E===5||E===6||E===26||E===27){s=l=d;continue e}v=v.parentNode}}s=s.return}Cr(function(){var j=l,M=pe(n),I=[];e:{var T=Of.get(e);if(T!==void 0){var C=zr,K=e;switch(e){case"keypress":if(Mr(n)===0)break e;case"keydown":case"keyup":C=Xg;break;case"focusin":K="focus",C=go;break;case"focusout":K="blur",C=go;break;case"beforeblur":case"afterblur":C=go;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=Wu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=zg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=Zg;break;case Ef:case Sf:case Af:C=Ug;break;case _f:C=Jg;break;case"scroll":case"scrollend":C=Mg;break;case"wheel":C=Wg;break;case"copy":case"cut":case"paste":C=Bg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=tf;break;case"toggle":case"beforetoggle":C=t0}var ie=(t&4)!==0,$e=!ie&&(e==="scroll"||e==="scrollend"),O=ie?T!==null?T+"Capture":null:T;ie=[];for(var _=j,N;_!==null;){var D=_;if(N=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||N===null||O===null||(D=fi(_,O),D!=null&&ie.push($i(_,D,N))),$e)break;_=_.return}0<ie.length&&(T=new C(T,K,null,n,M),I.push({event:T,listeners:ie}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",T&&n!==W&&(K=n.relatedTarget||n.fromElement)&&(It(K)||K[ta]))break e;if((C||T)&&(T=M.window===M?M:(T=M.ownerDocument)?T.defaultView||T.parentWindow:window,C?(K=n.relatedTarget||n.toElement,C=j,K=K?It(K):null,K!==null&&($e=h(K),ie=K.tag,K!==$e||ie!==5&&ie!==27&&ie!==6)&&(K=null)):(C=null,K=j),C!==K)){if(ie=Wu,D="onMouseLeave",O="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(ie=tf,D="onPointerLeave",O="onPointerEnter",_="pointer"),$e=C==null?T:na(C),N=K==null?T:na(K),T=new ie(D,_+"leave",C,n,M),T.target=$e,T.relatedTarget=N,D=null,It(M)===j&&(ie=new ie(O,_+"enter",K,n,M),ie.target=N,ie.relatedTarget=$e,D=ie),$e=D,C&&K)t:{for(ie=ev,O=C,_=K,N=0,D=O;D;D=ie(D))N++;D=0;for(var ae=_;ae;ae=ie(ae))D++;for(;0<N-D;)O=ie(O),N--;for(;0<D-N;)_=ie(_),D--;for(;N--;){if(O===_||_!==null&&O===_.alternate){ie=O;break t}O=ie(O),_=ie(_)}ie=null}else ie=null;C!==null&&Ph(I,T,C,ie,!1),K!==null&&$e!==null&&Ph(I,$e,K,ie,!0)}}e:{if(T=j?na(j):window,C=T.nodeName&&T.nodeName.toLowerCase(),C==="select"||C==="input"&&T.type==="file")var ze=uf;else if(of(T))if(ff)ze=f0;else{ze=c0;var ee=o0}else C=T.nodeName,!C||C.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?j&&sa(j.elementType)&&(ze=uf):ze=u0;if(ze&&(ze=ze(e,j))){cf(I,ze,n,M);break e}ee&&ee(e,T,j),e==="focusout"&&j&&T.type==="number"&&j.memoizedProps.value!=null&&ps(T,"number",T.value)}switch(ee=j?na(j):window,e){case"focusin":(of(ee)||ee.contentEditable==="true")&&(vs=ee,So=j,bi=null);break;case"focusout":bi=So=vs=null;break;case"mousedown":Ao=!0;break;case"contextmenu":case"mouseup":case"dragend":Ao=!1,bf(I,n,M);break;case"selectionchange":if(h0)break;case"keydown":case"keyup":bf(I,n,M)}var ve;if(yo)e:{switch(e){case"compositionstart":var Ce="onCompositionStart";break e;case"compositionend":Ce="onCompositionEnd";break e;case"compositionupdate":Ce="onCompositionUpdate";break e}Ce=void 0}else gs?rf(e,n)&&(Ce="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Ce="onCompositionStart");Ce&&(nf&&n.locale!=="ko"&&(gs||Ce!=="onCompositionStart"?Ce==="onCompositionEnd"&&gs&&(ve=Ju()):(ra=M,ho="value"in ra?ra.value:ra.textContent,gs=!0)),ee=_l(j,Ce),0<ee.length&&(Ce=new ef(Ce,e,null,n,M),I.push({event:Ce,listeners:ee}),ve?Ce.data=ve:(ve=lf(n),ve!==null&&(Ce.data=ve)))),(ve=a0?s0(e,n):i0(e,n))&&(Ce=_l(j,"onBeforeInput"),0<Ce.length&&(ee=new ef("onBeforeInput","beforeinput",null,n,M),I.push({event:ee,listeners:Ce}),ee.data=ve)),K0(I,e,j,n,M)}Vh(I,t)})}function $i(e,t,n){return{instance:e,listener:t,currentTarget:n}}function _l(e,t){for(var n=t+"Capture",s=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=fi(e,n),i!=null&&s.unshift($i(e,i,l)),i=fi(e,t),i!=null&&s.push($i(e,i,l))),e.tag===3)return s;e=e.return}return[]}function ev(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ph(e,t,n,s,i){for(var l=t._reactName,d=[];n!==null&&n!==s;){var v=n,E=v.alternate,j=v.stateNode;if(v=v.tag,E!==null&&E===s)break;v!==5&&v!==26&&v!==27||j===null||(E=j,i?(j=fi(n,l),j!=null&&d.unshift($i(n,j,E))):i||(j=fi(n,l),j!=null&&d.push($i(n,j,E)))),n=n.return}d.length!==0&&e.push({event:t,listeners:d})}var tv=/\r\n?/g,nv=/\u0000|\uFFFD/g;function Qh(e){return(typeof e=="string"?e:""+e).replace(tv,`
`).replace(nv,"")}function Zh(e,t){return t=Qh(t),Qh(e)===t}function Ge(e,t,n,s,i,l){switch(n){case"children":typeof s=="string"?t==="body"||t==="textarea"&&s===""||re(e,s):(typeof s=="number"||typeof s=="bigint")&&t!=="body"&&re(e,""+s);break;case"className":Zt(e,"class",s);break;case"tabIndex":Zt(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Zt(e,n,s);break;case"style":Be(e,s,l);break;case"data":if(t!=="object"){Zt(e,"data",s);break}case"src":case"href":if(s===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(n);break}s=ia(""+s),e.setAttribute(n,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(n==="formAction"?(t!=="input"&&Ge(e,t,"name",i.name,i,null),Ge(e,t,"formEncType",i.formEncType,i,null),Ge(e,t,"formMethod",i.formMethod,i,null),Ge(e,t,"formTarget",i.formTarget,i,null)):(Ge(e,t,"encType",i.encType,i,null),Ge(e,t,"method",i.method,i,null),Ge(e,t,"target",i.target,i,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(n);break}s=ia(""+s),e.setAttribute(n,s);break;case"onClick":s!=null&&(e.onclick=Y);break;case"onScroll":s!=null&&_e("scroll",e);break;case"onScrollEnd":s!=null&&_e("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(c(61));if(n=s.__html,n!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=n}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}n=ia(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,""+s):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":s===!0?e.setAttribute(n,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,s):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(n,s):e.removeAttribute(n);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(n):e.setAttribute(n,s);break;case"popover":_e("beforetoggle",e),_e("toggle",e),wt(e,"popover",s);break;case"xlinkActuate":Bt(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Bt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Bt(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Bt(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Bt(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Bt(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":wt(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=In.get(n)||n,wt(e,n,s))}}function Qc(e,t,n,s,i,l){switch(n){case"style":Be(e,s,l);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(c(61));if(n=s.__html,n!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=n}}break;case"children":typeof s=="string"?re(e,s):(typeof s=="number"||typeof s=="bigint")&&re(e,""+s);break;case"onScroll":s!=null&&_e("scroll",e);break;case"onScrollEnd":s!=null&&_e("scrollend",e);break;case"onClick":s!=null&&(e.onclick=Y);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ua.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),l=e[Mt]||null,l=l!=null?l[n]:null,typeof l=="function"&&e.removeEventListener(t,l,i),typeof s=="function")){typeof l!="function"&&l!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,s,i);break e}n in e?e[n]=s:s===!0?e.setAttribute(n,""):wt(e,n,s)}}}function Tt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",e),_e("load",e);var s=!1,i=!1,l;for(l in n)if(n.hasOwnProperty(l)){var d=n[l];if(d!=null)switch(l){case"src":s=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Ge(e,t,l,d,n,null)}}i&&Ge(e,t,"srcSet",n.srcSet,n,null),s&&Ge(e,t,"src",n.src,n,null);return;case"input":_e("invalid",e);var v=l=d=i=null,E=null,j=null;for(s in n)if(n.hasOwnProperty(s)){var M=n[s];if(M!=null)switch(s){case"name":i=M;break;case"type":d=M;break;case"checked":E=M;break;case"defaultChecked":j=M;break;case"value":l=M;break;case"defaultValue":v=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(c(137,t));break;default:Ge(e,t,s,M,n,null)}}La(e,l,v,E,j,d,i,!1);return;case"select":_e("invalid",e),s=d=l=null;for(i in n)if(n.hasOwnProperty(i)&&(v=n[i],v!=null))switch(i){case"value":l=v;break;case"defaultValue":d=v;break;case"multiple":s=v;default:Ge(e,t,i,v,n,null)}t=l,n=d,e.multiple=!!s,t!=null?_t(e,!!s,t,!1):n!=null&&_t(e,!!s,n,!0);return;case"textarea":_e("invalid",e),l=i=s=null;for(d in n)if(n.hasOwnProperty(d)&&(v=n[d],v!=null))switch(d){case"value":s=v;break;case"defaultValue":i=v;break;case"children":l=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(c(91));break;default:Ge(e,t,d,v,n,null)}ms(e,s,i,l);return;case"option":for(E in n)if(n.hasOwnProperty(E)&&(s=n[E],s!=null))switch(E){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ge(e,t,E,s,n,null)}return;case"dialog":_e("beforetoggle",e),_e("toggle",e),_e("cancel",e),_e("close",e);break;case"iframe":case"object":_e("load",e);break;case"video":case"audio":for(s=0;s<Gi.length;s++)_e(Gi[s],e);break;case"image":_e("error",e),_e("load",e);break;case"details":_e("toggle",e);break;case"embed":case"source":case"link":_e("error",e),_e("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in n)if(n.hasOwnProperty(j)&&(s=n[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Ge(e,t,j,s,n,null)}return;default:if(sa(t)){for(M in n)n.hasOwnProperty(M)&&(s=n[M],s!==void 0&&Qc(e,t,M,s,n,void 0));return}}for(v in n)n.hasOwnProperty(v)&&(s=n[v],s!=null&&Ge(e,t,v,s,n,null))}function av(e,t,n,s){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,d=null,v=null,E=null,j=null,M=null;for(C in n){var I=n[C];if(n.hasOwnProperty(C)&&I!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":E=I;default:s.hasOwnProperty(C)||Ge(e,t,C,null,s,I)}}for(var T in s){var C=s[T];if(I=n[T],s.hasOwnProperty(T)&&(C!=null||I!=null))switch(T){case"type":l=C;break;case"name":i=C;break;case"checked":j=C;break;case"defaultChecked":M=C;break;case"value":d=C;break;case"defaultValue":v=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(c(137,t));break;default:C!==I&&Ge(e,t,T,C,s,I)}}oi(e,d,v,E,j,M,l,i);return;case"select":C=d=v=T=null;for(l in n)if(E=n[l],n.hasOwnProperty(l)&&E!=null)switch(l){case"value":break;case"multiple":C=E;default:s.hasOwnProperty(l)||Ge(e,t,l,null,s,E)}for(i in s)if(l=s[i],E=n[i],s.hasOwnProperty(i)&&(l!=null||E!=null))switch(i){case"value":T=l;break;case"defaultValue":v=l;break;case"multiple":d=l;default:l!==E&&Ge(e,t,i,l,s,E)}t=v,n=d,s=C,T!=null?_t(e,!!n,T,!1):!!s!=!!n&&(t!=null?_t(e,!!n,t,!0):_t(e,!!n,n?[]:"",!1));return;case"textarea":C=T=null;for(v in n)if(i=n[v],n.hasOwnProperty(v)&&i!=null&&!s.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:Ge(e,t,v,null,s,i)}for(d in s)if(i=s[d],l=n[d],s.hasOwnProperty(d)&&(i!=null||l!=null))switch(d){case"value":T=i;break;case"defaultValue":C=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==l&&Ge(e,t,d,i,s,l)}Tr(e,T,C);return;case"option":for(var K in n)if(T=n[K],n.hasOwnProperty(K)&&T!=null&&!s.hasOwnProperty(K))switch(K){case"selected":e.selected=!1;break;default:Ge(e,t,K,null,s,T)}for(E in s)if(T=s[E],C=n[E],s.hasOwnProperty(E)&&T!==C&&(T!=null||C!=null))switch(E){case"selected":e.selected=T&&typeof T!="function"&&typeof T!="symbol";break;default:Ge(e,t,E,T,s,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ie in n)T=n[ie],n.hasOwnProperty(ie)&&T!=null&&!s.hasOwnProperty(ie)&&Ge(e,t,ie,null,s,T);for(j in s)if(T=s[j],C=n[j],s.hasOwnProperty(j)&&T!==C&&(T!=null||C!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,t));break;default:Ge(e,t,j,T,s,C)}return;default:if(sa(t)){for(var $e in n)T=n[$e],n.hasOwnProperty($e)&&T!==void 0&&!s.hasOwnProperty($e)&&Qc(e,t,$e,void 0,s,T);for(M in s)T=s[M],C=n[M],!s.hasOwnProperty(M)||T===C||T===void 0&&C===void 0||Qc(e,t,M,T,s,C);return}}for(var O in n)T=n[O],n.hasOwnProperty(O)&&T!=null&&!s.hasOwnProperty(O)&&Ge(e,t,O,null,s,T);for(I in s)T=s[I],C=n[I],!s.hasOwnProperty(I)||T===C||T==null&&C==null||Ge(e,t,I,T,s,C)}function Kh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function sv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),s=0;s<n.length;s++){var i=n[s],l=i.transferSize,d=i.initiatorType,v=i.duration;if(l&&v&&Kh(d)){for(d=0,v=i.responseEnd,s+=1;s<n.length;s++){var E=n[s],j=E.startTime;if(j>v)break;var M=E.transferSize,I=E.initiatorType;M&&Kh(I)&&(E=E.responseEnd,d+=M*(E<v?1:(v-j)/(E-j)))}if(--s,t+=8*(l+d)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zc=null,Kc=null;function Ol(e){return e.nodeType===9?e:e.ownerDocument}function Jh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Jc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fc=null;function iv(){var e=window.event;return e&&e.type==="popstate"?e===Fc?!1:(Fc=e,!0):(Fc=null,!1)}var Wh=typeof setTimeout=="function"?setTimeout:void 0,rv=typeof clearTimeout=="function"?clearTimeout:void 0,ep=typeof Promise=="function"?Promise:void 0,lv=typeof queueMicrotask=="function"?queueMicrotask:typeof ep<"u"?function(e){return ep.resolve(null).then(e).catch(ov)}:Wh;function ov(e){setTimeout(function(){throw e})}function Aa(e){return e==="head"}function tp(e,t){var n=t,s=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(s===0){e.removeChild(i),$s(t);return}s--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")s++;else if(n==="html")Vi(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Vi(n);for(var l=n.firstChild;l;){var d=l.nextSibling,v=l.nodeName;l[Ia]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=d}}else n==="body"&&Vi(e.ownerDocument.body);n=i}while(n);$s(t)}function np(e,t){var n=e;e=0;do{var s=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=s}while(n)}function Wc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Wc(n),ri(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function cv(e,t,n,s){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Ia])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=pn(e.nextSibling),e===null)break}return null}function uv(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=pn(e.nextSibling),e===null))return null;return e}function ap(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=pn(e.nextSibling),e===null))return null;return e}function eu(e){return e.data==="$?"||e.data==="$~"}function tu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function fv(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var s=function(){t(),n.removeEventListener("DOMContentLoaded",s)};n.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function pn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var nu=null;function sp(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return pn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function ip(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function rp(e,t,n){switch(t=Ol(n),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Vi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ri(e)}var mn=new Map,lp=new Set;function Nl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Fn=H.d;H.d={f:dv,r:hv,D:pv,C:mv,L:gv,m:vv,X:bv,S:yv,M:xv};function dv(){var e=Fn.f(),t=vl();return e||t}function hv(e){var t=zn(e);t!==null&&t.tag===5&&t.type==="form"?_d(t):Fn.r(e)}var qs=typeof document>"u"?null:document;function op(e,t,n){var s=qs;if(s&&typeof t=="string"&&t){var i=Ht(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),lp.has(i)||(lp.add(i),e={rel:e,crossOrigin:n,href:t},s.querySelector(i)===null&&(t=s.createElement("link"),Tt(t,"link",e),ht(t),s.head.appendChild(t)))}}function pv(e){Fn.D(e),op("dns-prefetch",e,null)}function mv(e,t){Fn.C(e,t),op("preconnect",e,t)}function gv(e,t,n){Fn.L(e,t,n);var s=qs;if(s&&e&&t){var i='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Ht(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Ht(n.imageSizes)+'"]')):i+='[href="'+Ht(e)+'"]';var l=i;switch(t){case"style":l=Ys(e);break;case"script":l=Gs(e)}mn.has(l)||(e=x({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),mn.set(l,e),s.querySelector(i)!==null||t==="style"&&s.querySelector(Xi(l))||t==="script"&&s.querySelector(Pi(l))||(t=s.createElement("link"),Tt(t,"link",e),ht(t),s.head.appendChild(t)))}}function vv(e,t){Fn.m(e,t);var n=qs;if(n&&e){var s=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Ht(s)+'"][href="'+Ht(e)+'"]',l=i;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Gs(e)}if(!mn.has(l)&&(e=x({rel:"modulepreload",href:e},t),mn.set(l,e),n.querySelector(i)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Pi(l)))return}s=n.createElement("link"),Tt(s,"link",e),ht(s),n.head.appendChild(s)}}}function yv(e,t,n){Fn.S(e,t,n);var s=qs;if(s&&e){var i=aa(s).hoistableStyles,l=Ys(e);t=t||"default";var d=i.get(l);if(!d){var v={loading:0,preload:null};if(d=s.querySelector(Xi(l)))v.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":t},n),(n=mn.get(l))&&au(e,n);var E=d=s.createElement("link");ht(E),Tt(E,"link",e),E._p=new Promise(function(j,M){E.onload=j,E.onerror=M}),E.addEventListener("load",function(){v.loading|=1}),E.addEventListener("error",function(){v.loading|=2}),v.loading|=4,jl(d,t,s)}d={type:"stylesheet",instance:d,count:1,state:v},i.set(l,d)}}}function bv(e,t){Fn.X(e,t);var n=qs;if(n&&e){var s=aa(n).hoistableScripts,i=Gs(e),l=s.get(i);l||(l=n.querySelector(Pi(i)),l||(e=x({src:e,async:!0},t),(t=mn.get(i))&&su(e,t),l=n.createElement("script"),ht(l),Tt(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},s.set(i,l))}}function xv(e,t){Fn.M(e,t);var n=qs;if(n&&e){var s=aa(n).hoistableScripts,i=Gs(e),l=s.get(i);l||(l=n.querySelector(Pi(i)),l||(e=x({src:e,async:!0,type:"module"},t),(t=mn.get(i))&&su(e,t),l=n.createElement("script"),ht(l),Tt(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},s.set(i,l))}}function cp(e,t,n,s){var i=(i=xe.current)?Nl(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Ys(n.href),n=aa(i).hoistableStyles,s=n.get(t),s||(s={type:"style",instance:null,count:0,state:null},n.set(t,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ys(n.href);var l=aa(i).hoistableStyles,d=l.get(e);if(d||(i=i.ownerDocument||i,d={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,d),(l=i.querySelector(Xi(e)))&&!l._p&&(d.instance=l,d.state.loading=5),mn.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mn.set(e,n),l||Ev(i,e,n,d.state))),t&&s===null)throw Error(c(528,""));return d}if(t&&s!==null)throw Error(c(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Gs(n),n=aa(i).hoistableScripts,s=n.get(t),s||(s={type:"script",instance:null,count:0,state:null},n.set(t,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Ys(e){return'href="'+Ht(e)+'"'}function Xi(e){return'link[rel="stylesheet"]['+e+"]"}function up(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function Ev(e,t,n,s){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?s.loading=1:(t=e.createElement("link"),s.preload=t,t.addEventListener("load",function(){return s.loading|=1}),t.addEventListener("error",function(){return s.loading|=2}),Tt(t,"link",n),ht(t),e.head.appendChild(t))}function Gs(e){return'[src="'+Ht(e)+'"]'}function Pi(e){return"script[async]"+e}function fp(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var s=e.querySelector('style[data-href~="'+Ht(n.href)+'"]');if(s)return t.instance=s,ht(s),s;var i=x({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),ht(s),Tt(s,"style",i),jl(s,n.precedence,e),t.instance=s;case"stylesheet":i=Ys(n.href);var l=e.querySelector(Xi(i));if(l)return t.state.loading|=4,t.instance=l,ht(l),l;s=up(n),(i=mn.get(i))&&au(s,i),l=(e.ownerDocument||e).createElement("link"),ht(l);var d=l;return d._p=new Promise(function(v,E){d.onload=v,d.onerror=E}),Tt(l,"link",s),t.state.loading|=4,jl(l,n.precedence,e),t.instance=l;case"script":return l=Gs(n.src),(i=e.querySelector(Pi(l)))?(t.instance=i,ht(i),i):(s=n,(i=mn.get(l))&&(s=x({},n),su(s,i)),e=e.ownerDocument||e,i=e.createElement("script"),ht(i),Tt(i,"link",s),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(s=t.instance,t.state.loading|=4,jl(s,n.precedence,e));return t.instance}function jl(e,t,n){for(var s=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=s.length?s[s.length-1]:null,l=i,d=0;d<s.length;d++){var v=s[d];if(v.dataset.precedence===t)l=v;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function au(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function su(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Tl=null;function dp(e,t,n){if(Tl===null){var s=new Map,i=Tl=new Map;i.set(n,s)}else i=Tl,s=i.get(n),s||(s=new Map,i.set(n,s));if(s.has(e))return s;for(s.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var l=n[i];if(!(l[Ia]||l[ct]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var d=l.getAttribute(t)||"";d=e+d;var v=s.get(d);v?v.push(l):s.set(d,[l])}}return s}function hp(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Sv(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function pp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Av(e,t,n,s){if(n.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Ys(s.href),l=t.querySelector(Xi(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=kl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=l,ht(l);return}l=t.ownerDocument||t,s=up(s),(i=mn.get(i))&&au(s,i),l=l.createElement("link"),ht(l);var d=l;d._p=new Promise(function(v,E){d.onload=v,d.onerror=E}),Tt(l,"link",s),n.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=kl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var iu=0;function _v(e,t){return e.stylesheets&&e.count===0&&Rl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var s=setTimeout(function(){if(e.stylesheets&&Rl(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&iu===0&&(iu=62500*sv());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Rl(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>iu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(i)}}:null}function kl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Rl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Cl=null;function Rl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Cl=new Map,t.forEach(Ov,e),Cl=null,kl.call(e))}function Ov(e,t){if(!(t.state.loading&4)){var n=Cl.get(e);if(n)var s=n.get(null);else{n=new Map,Cl.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var d=i[l];(d.nodeName==="LINK"||d.getAttribute("media")!=="not all")&&(n.set(d.dataset.precedence,d),s=d)}s&&n.set(null,s)}i=t.instance,d=i.getAttribute("data-precedence"),l=n.get(d)||s,l===s&&n.set(null,i),n.set(d,i),this.count++,s=kl.bind(this),i.addEventListener("load",s),i.addEventListener("error",s),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qi={$$typeof:te,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function Nv(e,t,n,s,i,l,d,v,E){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ke(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ke(0),this.hiddenUpdates=Ke(null),this.identifierPrefix=s,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=d,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=E,this.incompleteTransitions=new Map}function mp(e,t,n,s,i,l,d,v,E,j,M,I){return e=new Nv(e,t,n,d,E,j,M,I,v),t=1,l===!0&&(t|=24),l=Ft(3,null,null,t),e.current=l,l.stateNode=e,t=Lo(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:s,isDehydrated:n,cache:t},Yo(l),e}function gp(e){return e?(e=xs,e):xs}function vp(e,t,n,s,i,l){i=gp(i),s.context===null?s.context=i:s.pendingContext=i,s=da(t),s.payload={element:n},l=l===void 0?null:l,l!==null&&(s.callback=l),n=ha(e,s,t),n!==null&&(Xt(n,e,t),Ni(n,e,t))}function yp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ru(e,t){yp(e,t),(e=e.alternate)&&yp(e,t)}function bp(e){if(e.tag===13||e.tag===31){var t=Ya(e,67108864);t!==null&&Xt(t,e,67108864),ru(e,67108864)}}function xp(e){if(e.tag===13||e.tag===31){var t=an();t=et(t);var n=Ya(e,t);n!==null&&Xt(n,e,t),ru(e,t)}}var Ml=!0;function jv(e,t,n,s){var i=R.T;R.T=null;var l=H.p;try{H.p=2,lu(e,t,n,s)}finally{H.p=l,R.T=i}}function Tv(e,t,n,s){var i=R.T;R.T=null;var l=H.p;try{H.p=8,lu(e,t,n,s)}finally{H.p=l,R.T=i}}function lu(e,t,n,s){if(Ml){var i=ou(s);if(i===null)Pc(e,t,s,wl,n),Sp(e,s);else if(Cv(i,e,t,n,s))s.stopPropagation();else if(Sp(e,s),t&4&&-1<kv.indexOf(e)){for(;i!==null;){var l=zn(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var d=Lt(l.pendingLanes);if(d!==0){var v=l;for(v.pendingLanes|=2,v.entangledLanes|=2;d;){var E=1<<31-Dt(d);v.entanglements[1]|=E,d&=~E}jn(l),(Ie&6)===0&&(ml=lt()+500,Yi(0))}}break;case 31:case 13:v=Ya(l,2),v!==null&&Xt(v,l,2),vl(),ru(l,2)}if(l=ou(s),l===null&&Pc(e,t,s,wl,n),l===i)break;i=l}i!==null&&s.stopPropagation()}else Pc(e,t,s,null,n)}}function ou(e){return e=pe(e),cu(e)}var wl=null;function cu(e){if(wl=null,e=It(e),e!==null){var t=h(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=y(t),e!==null)return e;e=null}else if(n===31){if(e=m(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wl=e,null}function Ep(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Er()){case Mn:return 2;case Ra:return 8;case Ma:case ro:return 32;case Sr:return 268435456;default:return 32}default:return 32}}var uu=!1,_a=null,Oa=null,Na=null,Zi=new Map,Ki=new Map,ja=[],kv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sp(e,t){switch(e){case"focusin":case"focusout":_a=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":Zi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ki.delete(t.pointerId)}}function Ji(e,t,n,s,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:l,targetContainers:[i]},t!==null&&(t=zn(t),t!==null&&bp(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Cv(e,t,n,s,i){switch(t){case"focusin":return _a=Ji(_a,e,t,n,s,i),!0;case"dragenter":return Oa=Ji(Oa,e,t,n,s,i),!0;case"mouseover":return Na=Ji(Na,e,t,n,s,i),!0;case"pointerover":var l=i.pointerId;return Zi.set(l,Ji(Zi.get(l)||null,e,t,n,s,i)),!0;case"gotpointercapture":return l=i.pointerId,Ki.set(l,Ji(Ki.get(l)||null,e,t,n,s,i)),!0}return!1}function Ap(e){var t=It(e.target);if(t!==null){var n=h(t);if(n!==null){if(t=n.tag,t===13){if(t=y(n),t!==null){e.blockedOn=t,us(e.priority,function(){xp(n)});return}}else if(t===31){if(t=m(n),t!==null){e.blockedOn=t,us(e.priority,function(){xp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ou(e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);W=s,n.target.dispatchEvent(s),W=null}else return t=zn(n),t!==null&&bp(t),e.blockedOn=n,!1;t.shift()}return!0}function _p(e,t,n){zl(e)&&n.delete(t)}function Rv(){uu=!1,_a!==null&&zl(_a)&&(_a=null),Oa!==null&&zl(Oa)&&(Oa=null),Na!==null&&zl(Na)&&(Na=null),Zi.forEach(_p),Ki.forEach(_p)}function Dl(e,t){e.blockedOn===t&&(e.blockedOn=null,uu||(uu=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Rv)))}var Il=null;function Op(e){Il!==e&&(Il=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Il===e&&(Il=null);for(var t=0;t<e.length;t+=3){var n=e[t],s=e[t+1],i=e[t+2];if(typeof s!="function"){if(cu(s||n)===null)continue;break}var l=zn(n);l!==null&&(e.splice(t,3),t-=3,oc(l,{pending:!0,data:i,method:n.method,action:s},s,i))}}))}function $s(e){function t(E){return Dl(E,e)}_a!==null&&Dl(_a,e),Oa!==null&&Dl(Oa,e),Na!==null&&Dl(Na,e),Zi.forEach(t),Ki.forEach(t);for(var n=0;n<ja.length;n++){var s=ja[n];s.blockedOn===e&&(s.blockedOn=null)}for(;0<ja.length&&(n=ja[0],n.blockedOn===null);)Ap(n),n.blockedOn===null&&ja.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(s=0;s<n.length;s+=3){var i=n[s],l=n[s+1],d=i[Mt]||null;if(typeof l=="function")d||Op(n);else if(d){var v=null;if(l&&l.hasAttribute("formAction")){if(i=l,d=l[Mt]||null)v=d.formAction;else if(cu(i)!==null)continue}else v=d.action;typeof v=="function"?n[s+1]=v:(n.splice(s,3),s-=3),Op(n)}}}function Np(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(d){return i=d})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),s||setTimeout(n,20)}function n(){if(!s&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function fu(e){this._internalRoot=e}Ul.prototype.render=fu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var n=t.current,s=an();vp(n,s,e,t,null,null)},Ul.prototype.unmount=fu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;vp(e.current,2,null,e,null,null),vl(),t[ta]=null}};function Ul(e){this._internalRoot=e}Ul.prototype.unstable_scheduleHydration=function(e){if(e){var t=cs();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ja.length&&t!==0&&t<ja[n].priority;n++);ja.splice(n,0,e),n===0&&Ap(e)}};var jp=r.version;if(jp!=="19.2.8")throw Error(c(527,jp,"19.2.8"));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=g(t),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var Mv={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ll.isDisabled&&Ll.supportsFiber)try{wa=Ll.inject(Mv),Rt=Ll}catch{}}return Wi.createRoot=function(e,t){if(!f(e))throw Error(c(299));var n=!1,s="",i=zd,l=Dd,d=Id;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),t=mp(e,1,!1,null,null,n,s,null,i,l,d,Np),e[ta]=t.current,Xc(e),new fu(t)},Wi.hydrateRoot=function(e,t,n){if(!f(e))throw Error(c(299));var s=!1,i="",l=zd,d=Dd,v=Id,E=null;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError),n.formState!==void 0&&(E=n.formState)),t=mp(e,1,!0,t,n??null,s,i,E,l,d,v,Np),t.context=gp(null),n=t.current,s=an(),s=et(s),i=da(s),i.callback=null,ha(n,i,s),n=s,t.current.lanes=n,Pe(t,n),jn(t),e[ta]=t.current,Xc(e),new Ul(t)},Wi.version="19.2.8",Wi}var Up;function Gv(){if(Up)return pu.exports;Up=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(r){console.error(r)}}return a(),pu.exports=Yv(),pu.exports}var $v=Gv();/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=(...a)=>a.filter((r,o,c)=>!!r&&r.trim()!==""&&c.indexOf(r)===o).join(" ").trim();/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,o,c)=>c?c.toUpperCase():o.toLowerCase());/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=a=>{const r=Xv(a);return r.charAt(0).toUpperCase()+r.slice(1)};/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=a=>{for(const r in a)if(r.startsWith("aria-")||r==="role"||r==="title")return!0;return!1},Qv=Z.createContext({}),Zv=()=>Z.useContext(Qv),Kv=Z.forwardRef(({color:a,size:r,strokeWidth:o,absoluteStrokeWidth:c,className:f="",children:h,iconNode:y,...m},p)=>{const{size:g=24,strokeWidth:b=2,absoluteStrokeWidth:x=!1,color:k="currentColor",className:U=""}=Zv()??{},G=c??x?Number(o??b)*24/Number(r??g):o??b;return Z.createElement("svg",{ref:p,...yu,width:r??g??yu.width,height:r??g??yu.height,stroke:a??k,strokeWidth:G,className:fm("lucide",U,f),...!h&&!Pv(m)&&{"aria-hidden":"true"},...m},[...y.map(([L,V])=>Z.createElement(L,V)),...Array.isArray(h)?h:[h]])});/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=(a,r)=>{const o=Z.forwardRef(({className:c,...f},h)=>Z.createElement(Kv,{ref:h,iconNode:r,className:fm(`lucide-${Vv(Lp(a))}`,`lucide-${a}`,c),...f}));return o.displayName=Lp(a),o};/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],wu=ye("arrow-left",Jv);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Et=ye("arrow-right",Fv);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],sr=ye("arrow-up-right",Wv);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=[["path",{d:"M10 2v8l3-3 3 3V2",key:"sqw3rj"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]],ty=ye("book-marked",ey);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],_u=ye("book-open",ny);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}],["path",{d:"M8 11h8",key:"vwpz6n"}],["path",{d:"M8 7h6",key:"1f0q6e"}]],sy=ye("book-text",ay);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]],zu=ye("bookmark",iy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ks=ye("check",ry);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],oy=ye("chevron-down",ly);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],uy=ye("chevron-right",cy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],dy=ye("chevron-up",fy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=[["path",{d:"m7 20 5-5 5 5",key:"13a0gw"}],["path",{d:"m7 4 5 5 5-5",key:"1kwcof"}]],py=ye("chevrons-down-up",hy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=[["path",{d:"m7 15 5 5 5-5",key:"1hf1tw"}],["path",{d:"m7 9 5-5 5 5",key:"sgt6xg"}]],gy=ye("chevrons-up-down",my);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]],yy=ye("clock-3",vy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],xy=ye("compass",by);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Sy=ye("copy",Ey);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Du=ye("download",Ay);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],dm=ye("external-link",_y);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35",key:"1wthlu"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m5 16-3 3 3 3",key:"331omg"}],["path",{d:"m9 22 3-3-3-3",key:"lsp7cz"}]],ir=ye("file-code-corner",Oy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]],Cn=ye("flask-conical",Ny);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],Ty=ye("graduation-cap",jy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],Cy=ye("list",ky);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],hm=ye("maximize-2",Ry);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],wy=ye("menu",My);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M5 12h14",key:"1ays0h"}]],Dy=ye("minus",zy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],Uy=ye("moon",Iy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",key:"re6nr2"}],["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"pqwjuv"}]],pm=ye("notebook-pen",Ly);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]],mm=ye("panel-left-close",By);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m14 9 3 3-3 3",key:"8010ee"}]],gm=ye("panel-left-open",Hy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Yy=ye("play",qy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],$y=ye("plus",Gy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Xy=ye("rotate-ccw",Vy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Fl=ye("route",Py);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Iu=ye("search",Qy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"m7 11 2-2-2-2",key:"1lz0vl"}],["path",{d:"M11 13h4",key:"1p7l4v"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}]],Ky=ye("square-terminal",Zy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Fy=ye("sun",Jy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M10 12H3",key:"1ulcyk"}],["path",{d:"M10 19H3",key:"108z41"}],["circle",{cx:"17",cy:"15",r:"3",key:"1upz2a"}],["path",{d:"m21 19-1.9-1.9",key:"dwi7p8"}]],e1=ye("text-search",Wy);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"m16 16-3 3 3 3",key:"117b85"}],["path",{d:"M3 12h14.5a1 1 0 0 1 0 7H13",key:"18xa6z"}],["path",{d:"M3 19h6",key:"1ygdsz"}],["path",{d:"M3 5h18",key:"1u36vt"}]],n1=ye("text-wrap",t1);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],s1=ye("trash",a1);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],r1=ye("upload",i1);/**
 * @license lucide-react v1.41.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Uu=ye("x",l1),o1="b807b284b354aaff3b7a8b618d44007cc74d7a50",c1="https://github.com/earendil-works/pi",u1={mcp:"coding-agent/src/extensions/mcp/index.ts",main:"coding-agent/src/main.ts",print:"coding-agent/src/modes/print-mode.ts",sdk:"coding-agent/src/core/sdk.ts",session:"coding-agent/src/core/agent-session.ts",agent:"agent/src/agent.ts",loop:"agent/src/agent-loop.ts",types:"agent/src/types.ts",test:"agent/test/agent-loop.test.ts",message:"ai/src/types.ts",models:"ai/src/models.ts",transcript:"ai/src/utils/transcript.ts",stream:"ai/src/utils/event-stream.ts",validate:"ai/src/utils/validation.ts",prompt:"coding-agent/src/core/system-prompt.ts",read:"coding-agent/src/core/tools/read.ts",fileQueue:"coding-agent/src/core/tools/file-mutation-queue.ts",tree:"coding-agent/src/core/session-manager.ts",compact:"coding-agent/src/core/compaction/compaction.ts",skills:"coding-agent/src/core/skills.ts",extension:"coding-agent/src/core/extensions/runner.ts",tui:"tui/src/tui.ts",screen:"tui/src/tui-main-screen.ts",rpc:"coding-agent/src/modes/rpc/rpc-mode.ts",memory:"durable/src/storage/memory.ts",durable:"durable/src/session/session.ts"},We={commit:o1,repo:c1,files:u1},f1=[{title:"谁在读文件",lab:0,lead:"问 Pi 这个项目叫什么，它很容易答对。再把 README.md 的第一行改成一个临时起的名字，要求它照抄。两次回答放在一起，就能看出模型是凭已有知识作答，还是拿到了文件内容。",flow:["提出任务","模型提出调用","Pi 执行工具","模型据此回答"],steps:[["工具的说明","先查 ai 包里的 Tool。TypeScript 用 interface 描述对象有哪些字段。比如 read 的名字是 read，参数里有文件路径 path，还可以指定从第几行开始、读多少行。",["message",808,813],'接口里没有打开文件的代码。工具说明能随请求交给模型，真正操作文件的函数留在本地。模型返回的是一次调用意图，例如 ^read({path: "README.md"})^。'],["从声明到执行","同一个工具到了 agent 包，多了一个 execute 函数。它需要等文件读完才能交出结果，所以返回类型写成 Promise。参数名后带问号，表示调用方可以省略这个参数。",["types",498,507],"toolCallId 用来认领这次调用，params 是校验后的输入，signal 让调用方可以请求中止，onUpdate 用来报告进度。执行失败时也要显式告诉上层失败了。"],["回答为什么会变化","read 已经结束，模型还不知道它读到了什么。下面两行 push 分别把结果交给了谁？",["loop",279,286],"^currentContext^ 供下一轮使用，^newMessages^ 只收集这一次运行新增的消息。第二次请求发出时，文件里的“# Pi”已经随上下文送到模型。即便是一个从没听过 Pi 的模型，也能照抄这一行。"]],deep:"给工具取名 read 并不会让模型获得文件系统权限，真正能读到什么取决于工具实现和宿主进程。如果自己做练习，先用返回固定文本的假工具。Pi 的默认运行环境会继承启动它的进程权限，实际试用应选择隔离目录，避免接触敏感内容。",task:"打开本节的运行演示，停在 tool_execution_end。记下消息条数。再向前走两步，哪一步多了一条消息？下一次模型请求发生在什么时候？",solution:"工具已完成，但结果还要封装为 toolResult，写入对话，并随下一次请求发送。第 1 轮结束时历史中已经有结果。等到第 2 轮发出请求，模型才有机会看到它。",quiz:["模型给出 read 调用后，谁来读取磁盘？",["模型服务本身","Pi 的工具执行函数","消息类型定义"],1,"只有 execute 持有实际操作能力。工具说明负责让模型知道该如何提出请求。"]},{title:"四个包的分工",lead:"要弄清 Pi 怎样发出一次模型请求，可以先略过屏幕上的输入框。直接搜 new Agent，谁创建这个对象、给它传了哪些函数，决定了哪些部件能够替换。",flow:["coding-agent","agent","ai","模型服务"],steps:[["从构造函数找依赖","Pi 的命令行应用在 coding-agent 包，循环在 agent 包，应答的协议在 ai 包，画终端界面用的是 tui 包。前三者在 sdk.ts 中接上了线。",["sdk",406,416],"^initialState^ 是启动时的快照。^messages^ 来自已有会话。^tools^ 在这个位置还是空数组，因此只读构造函数无法推断实际可用的工具。"],["在包之间追踪参数","现在跟进 Agent 类里的 runPromptMessages。函数名说的是「运行提示消息」，循环由 runAgentLoop 负责。逐个对应参数比从文件头通读更快。",["agent",446,459],"从上到下能读出消息、状态快照、配置、事件回调、中止信号、模型函数。最后两个参数让同一套循环既能连接真实模型，也能接入测试替身。每当循环产生事件，第四个参数里的 processEvents 就有机会更新状态，界面也能收到通知。"],["找到最小的实验场","打开 agent/test/agent-loop.test.ts。测试组合一个工具、上下文和假的模型流，无须把整个终端应用跑起来。",["test",393,402],"测试里的 messages 初始为空，tools 只有一个。先在这种小环境建立预期，再看真实会话里怎样叠加历史、技能和扩展。阅读本站不需要下载模型或配置 API Key。"]],deep:"区分源码文件夹和发布包名。packages/agent 对应 @earendil-works/pi-agent-core，packages/ai 对应 @earendil-works/pi-ai。仓库还有 durable、chord 和 telemetry 等独立模块。遇到某个接口先查调用点，别只凭目录名推断 CLI 一定使用它。",task:"在“源码索引”中打开 agent.ts，查找 runPromptMessages。记下调用它的方法名和它继续调用的底层函数。再在源码树的 packages/agent/package.json 里核对包名。",solution:"prompt 会规范化输入后调用 runPromptMessages。continue 消费到排队消息时也可能走这条路。它通过 runWithLifecycle 把工作交给 runAgentLoop。要查看本教程的准确版本，可在 pi 目录运行 git rev-parse HEAD，比较首页底部的提交前缀。",quiz:["想替换模型返回的数据，又保留循环行为，先看哪一处？",["TUI 的行宽计算","SessionManager 的目录设置","传给 runAgentLoop 的流函数"],2,"模型调用通过函数参数注入。替换这个参数，就可以模拟文本、工具调用和错误。"]},{title:"从命令行到会话",lead:"同一句“读一下 README”，既可以在终端里敲进去，也可以由编辑器发给 Pi。两个入口从哪里开始共用代码？打印模式少了按键和重绘，最容易看清输入的去向。",flow:["main","运行模式","session.prompt","准备输入","启动或排队"],steps:[["先分清入口","在 main.ts 的 main 函数里，参数解析和运行时创建都发生在这段分流之前。RPC 用于程序间通信，交互模式负责终端操作，普通打印模式在后面的分支。",["main",1042,1049],"继续跳到 1082 行，能看到 interactiveMode.run 和 runPrintMode。它们收到同一层的 runtime。排查回车键行为要往交互模式找，排查每种模式都出现的消息问题则可以先查会话。"],["打印模式怎样提交问题","沿 runPrintMode 进入 print-mode.ts。先看 initialMessage，再看 messages 数组里余下的输入。",["print",135,143],"这里每次 prompt 前都有 ^await^。上一条处理完，循环才提交下一条。同样写一个 for 循环，若把它改成并发提交，就要面对运行中输入如何排队的问题。"],["会话会决定要不要发请求","AgentSession.prompt 先处理扩展命令，随后准备输入。下面的路径展示了正在运行时的分流。",["session",2285,2296],"准备结果为空就提前返回。若已经在生成，则交给 _queuePrompt 按策略处理。空闲时还会验证模型和认证。读到 2301 行可以看到第二次检查，最后才调用 _startRun。"]],deep:"为什么检查两遍 isStreaming？await 期间执行权会交还事件循环。假设 A 正等认证，B 先完成并启动了运行。A 恢复后如果沿用旧判断，就会试图再开一次运行。第二次检查把决定推迟到离状态改变更近的位置。",task:"打开 agent-session.ts 第 2264 行。假设输入是扩展注册的斜杠命令，且处理函数返回 handled。标出该输入会跳过哪些步骤。再查找 this.agent.prompt，找到普通消息最终交给 Agent 的位置。",solution:"处理成功后会通知 preflightResult 并直接返回。此次 prompt 不再走后面的 _preparePrompt、模型验证和启动分支。扩展本身仍可以另行发送消息。普通路径可追到约 2063 行的 this.agent.prompt(messages)。",quiz:["两次检查 isStreaming 主要防止什么？",["等待异步操作时另一个输入已启动运行","输入文本超过上下文窗口","用户重复安装命令行工具"],0,"异步函数暂停时，其他调用也能推进会话状态。"]},{title:"一条消息，两轮请求",lab:0,lead:"在终端里，读文件和报出项目名合起来只有一问一答。查模型请求记录，却会看到两次请求。第一轮的回答包含读文件的指令，第二轮才有条件根据文件内容回答。",flow:["user","assistant / toolCall","toolResult","assistant / text"],steps:[["输入怎样进入历史","从 runAgentLoop 进入。假设旧历史里已经有工具声明，这次只有一条用户消息。initialMessages 是本次新输入，context.messages 是此前的记录。",["loop",119,131],"合并数组创建当前上下文。这段代码先报告 agent_start 和 turn_start，再依次报告输入的开始与结束。若工具发生变化，declareToolChanges 还可能插入系统消息，所以不要把「第一条新消息必然是 user」写死。"],["一次响应里可能有多个动作","助手的 content 是一组内容块。文字可以和工具调用放在同一条消息里。循环先筛出 toolCall，单看助手说了什么会漏掉真正的动作。",["loop",267,281],"正常情况下，executeToolCalls 把 read 的结果带回来。假设结果未要求终止，hasMoreToolCalls 变为真，下一轮可以继续。若生成因长度限制被截断，这里会为调用生成错误结果，避免使用残缺参数。"],["用测试确认第二轮","Pi 自己的测试用 echo 代替文件读取。第一次模型调用产出 echo 请求，第二次只返回文本。分支条件是 callIndex 是否为 0。",["test",413,426],"把 echo 换成 read，流程完全可以沿用。第二轮结束后，如果没有额外的排队消息、工具工作或续跑决定，就会发出 agent_end。它标记一次运行结束，会话仍然可以接收下一条问题。"]],deep:"统计指标也需要区分粒度。计费与延迟多按模型请求衡量，用户等待时间覆盖整次运行，调试工具要看每个 toolCallId。对一次含两个并行工具的响应，工具数量为 2，模型响应仍只有 1 次。",task:"把第一轮改成同时读取 README.md 和 package.json。假设无需额外重试、无系统变更，第二轮直接回答。分别计算运行数、轮数、工具执行次数和新增消息数。",solution:"一次运行，两轮，两次工具执行，五条新消息。依次是用户消息、含两个调用的助手消息、两条结果消息、最终助手消息。开始、更新、结束事件不应重复计入消息数。",quiz:["第一轮发出工具请求，第二轮直接回答，共出现多少次 turn_end？",["1 次","2 次","等于工具数量"],1,"每一轮都要收尾。工具执行是第一轮的组成部分。"]}],d1=[{title:"哪条消息算进历史",lead:"屏幕上已经出现半句话，此刻导出会话，这半句话会在里面吗？答案取决于读的是循环内部的上下文，还是 Agent 对外提供的消息历史。",flow:["prompt","输入规范化","runWithLifecycle","finishRun"],steps:[["把不同输入变成消息","prompt 允许传文本、一条消息或一组消息。连续几行同名声明叫重载，用来描述调用方式，真正执行的是最后一个带函数体的实现。",["agent",385,395],"入口先查看 activeRun。已有运行时直接拒绝新 prompt，提醒使用两个队列。高层 AgentSession 会根据选项处理运行中的输入，所以看到界面能排队，不代表底层允许两个 prompt 同时跑。"],["运行要有清晰的边界","观察 runWithLifecycle 如何登记一次运行。闭包里的 resolve 被保存下来，其他调用就能等待这次运行真正结束。",["agent",528,545],"先创建 AbortController，再写 activeRun，随后设置 isStreaming、清除临时状态。无论正常返回还是异常，finally 都会执行 finishRun。这类结构适合管理必须配对的开始与收尾。"],["已完成和正在生成的消息","processEvents 负责把事件投影到可查询的状态。一个文本片段到达时，历史数组会增长吗？",["agent",581,594],"开始和更新只替换 streamingMessage，直到 message_end 才清空临时值并提交历史。UI 可以用「历史 + 当前草稿」渲染，避免把每个字都当成新消息。"]],deep:"注意这里至少有两份状态。runLoop 持有这次推理所需的上下文，Agent 对外维护可观察的状态。前者在流式阶段可以暂存 partial，后者只把结束的消息放进历史。调试时先确认断点里看到的是哪一份。",task:"假设当前已有 10 条历史。只考虑一条助手消息，它先触发 start，再来 20 个 update，最后 end。分别写出三个时刻 state.messages.length。若中途又调用 prompt 会怎样？",solution:"start 之后仍是 10，20 次更新后也是 10，end 之后是 11。运行期间直接再次 prompt 会拒绝。调用者可以先等待 waitForIdle，再发新请求，或明确指定排队策略。",quiz:["哪一个事件把消息加入 Agent 的已完成历史？",["message_update","turn_start","message_end"],2,"message_end 会先清除 streamingMessage，再把最终消息追加到 messages。"]},{title:"循环何时结束",lab:0,lead:"模型不再请求工具，程序仍可能继续运行。用户在等待期间补了一句，或宿主要求再检查一次，都能使下一轮开始。runLoop 把这些条件分在了两层循环里。",flow:["内层处理工具","轮末决策","外层查追问","结束运行"],steps:[["为什么首轮必定能进入","阅读两个 while 的条件。外层每次进入都把 hasMoreToolCalls 初始化为真，这个名字容易让人误以为必须先有工具。",["loop",183,195],"第一轮靠这个起始值放行。之后每轮会根据工具处理结果重算它。内层只要还有工具结果需要模型处理，或有待送入的新消息，就会再跑一次。lastCompletedTurn 存在时才有上一轮可供准备。"],["先看轮末的强制决定","完成正常工具批次后，循环把本轮信息交给可选钩子 finishTurn。问号点表示「存在这个函数才调用」。",["loop",295,307],"如果决定为 end，发出 agent_end 并直接返回，连队列都不再查。若为 continue，先保留这份意图。工具结果或插话自然引发下一轮时，这份意图就被消费，避免多做一次重复请求。"],["外层最后再看追问","内层条件为假时，用户可能已经准备好了下一件任务。外层把 followUp 消息交给下一轮，优先于单独补一次请求。",["loop",310,329],"这里的 continue 跳回外层，因此即使没有待处理消息，显式继续也能靠重新初始化的布尔值进入内层。没有任何理由继续时，break 退出外层，统一发出 agent_end。"],["单独处理异常出口","回看响应刚完成的分支。模型错误和中止不进入常规的工具处理。",["loop",254,265],"此处调用 finishTurn 做收尾，却没有拿它的返回值再作决定。接下来发出 turn_end、agent_end 并退出。读控制流时应优先标出这些提前返回。"]],deep:"一轮结束的决策和一次运行结束的决策并不相同。把停止条件设计成单个「没有工具」会遗漏队列和钩子。自己的实现还可加最大轮数、费用上限和超时，避免工具不断返回相同失败造成空转。这些是额外的工程建议。",task:"构造三个小例子。第一轮均已返回普通文本，finishTurn 要求 continue。分别让队列为空、只有一条 followUp、只有一条 steer。假设第二轮没有新任务，三种情况下各请求几次？",solution:"三种都是两次。第一种补一次仅依赖现有上下文的请求。第二种追问填入 pendingMessages。第三种在内层继续。后两种都已满足继续要求，不会再凭同一决定多发一次请求。可查测试文件第 1396 行附近。",quiz:["finishTurn 明确返回 end，同时有追问排队，会发生什么？",["本次运行直接结束","执行追问再结束","空跑一轮再结束"],0,"end 分支先于轮询队列执行。这里没有清空队列的操作。"]},{title:"事件和状态的先后",lead:"同时读两个文件，先完成的是第二个。状态栏应当从“两项进行中”变成“一项进行中”。光靠工具名称，界面分不清还在读哪一个文件。",flow:["agent_start","turn_start","message_*","turn_end","agent_end"],steps:[["从事件类型读协议","竖线在这里表示联合类型。每个分支都有 type 字段，检查它就能知道还能安全读取哪些属性。",["types",528,543],"agent_start 只报告开始。agent_end 携带运行期间累积的消息。turn_end 还带着本轮工具结果。最上面的注释很重要，最后一个事件出现时，订阅者可能还在做异步工作。"],["重建正在进行的工具集合","同名的两个 read 可以同时执行。用名字做键，先结束的那一个就会把另一个从 UI 抹掉。看看 Pi 选择的键。",["agent",596,608],"开始时增加 toolCallId，结束时删除它。每次先从旧集合构造新 Set，再替换引用。保留旧引用的观察者不会看到原集合被就地修改。"],["最后一个事件和真正空闲","processEvents 在更新内部状态之后才调用订阅者。每次循环都会等待一个 listener 返回。这意味着慢订阅者会影响谁？",["agent",621,627],"排在它后面的订阅者需要等待，发出事件的代码也在等待。源码第 364 行的 waitForIdle 通过 activeRun.promise 等待整次工作收尾。应用想开始下一次运行时可以使用这条边界。"]],deep:"低层 agentLoop 也提供异步迭代器。它把事件推入流，消费者按自己的速度读取。上面 Agent.subscribe 的逐个等待发生在另一条调用路径。两种接口都能观察事件，但不能假定慢消费者对生产者的影响相同。",task:"写下一个小计数器的规则。输入依次为开始 a、开始 b、结束 b、结束 a。两次调用都叫 read。再假设有一条重复的结束 b 事件，比较集合和整数计数器。",solution:"Set 的大小依次为 1、2、1、0。重复删除不存在的 b 不会改变大小。简单加减的整数可能变成负数。真实界面还应对新运行重置本地快照，在组件卸载后取消订阅。",quiz:["收到 agent_end 后，能否据此断言所有异步监听器都已结束？",["可以，末事件就是空闲","不能，还需要等待运行收尾","只有使用并行工具时不能"],1,"agent_end 的监听器本身也可能返回 Promise，waitForIdle 覆盖这段等待。"]},{title:"插话、追问与中止",lab:1,lead:"两次读取已经开始。用户说“先看第二个”，也可能说“读完再写个摘要”，还可能只按一下 Esc。Pi 把前两条消息放进不同的队列，第三个动作则沿着另一条路径传递。",flow:["输入到达","分流到队列或信号","轮末检查","继续或停止"],steps:[["两种排队方式","先看公开方法。它们看起来几乎一样，因为真正的差别发生在循环取出消息的时候。",["agent",312,320],"steer 会在当前轮完成后影响下一次思考，正常路径要等这一批工具完成。followUp 则等到循环原本准备停下时才进入。两者都不会逆转刚才的文件操作。"],["一条一条还是全部取出","PendingMessageQueue 把「看一眼」和「消费」分成 peek 与 drain。这里用 slice 返回一个新数组。",["agent",167,177],"all 会复制全部消息，其他情况下只返回队首。drain 再按取出的数量裁掉前缀。如果一次准备耗时很久，runLoop 第 213 行还会在先前没取到消息时补查插话，避免单条模式意外投递两条。"],["请求停止的边界","abort 用的是当前运行的 AbortController。同一信号会沿调用链传到模型请求和工具。",["agent",349,366],"signal 表示「有人要求停下」。如果工具没有监听它，已经开始的工作仍有可能完成。需要释放资源时要让工具自己清理，并在调用端等待收尾。"]],deep:"从已有历史恢复执行还要看最后一条消息。底层 runAgentLoopContinue 拒绝从 assistant 直接继续。高层 Agent.continue 会先检查排队的 steer 和 followUp，能取到消息时改走新输入路径。相同动词在不同层有不同前置条件。",task:"打开 agent.ts 第 408 行，假设历史以 assistant 结尾，两个队列各有一条消息。调用 continue，哪一条先进入？再看 skipInitialSteeringPoll 为什么存在。",solution:"先 drain 插话，取到就走 runPromptMessages 并返回。跳过起始插话轮询，可避免刚取完一条又在同一轮立即取第二条。追问留到合适的停止点再处理。",quiz:["想让当前任务正常完成，然后再让 Pi 写总结，应使用哪个接口？",["abort","steer","followUp"],2,"followUp 只在循环原本将停止时被检查。"]}],h1=[{title:"消息的类型与转换",lead:"助手说“我来查”，同一条消息里还可以有两次工具调用。把这条响应当成字符串存起来，界面看着没有异常，下一轮却无法说明两份结果各自从哪儿来。",flow:["AgentMessage[]","transformContext","convertToLlm","normalizeContext"],steps:[["用角色判断内容形状","在 ai/src/types.ts 搜索 Message，能找到 system、user、assistant、toolResult 四种消息组成的联合类型。先对比最常见的两种。",["message",611,622],"user.content 可以是字符串，也可以是含文字或图像的数组。assistant.content 则是文字、思考、工具调用等内容块组成的数组。若只取 content[0].text，既可能漏掉第二个块，也可能正好遇到工具调用。"],["同名工具如何认领结果","如果模型连续调用两次 read，一次读 README，另一次读 package.json，只靠名字无法知道哪个结果属于哪个请求。",["loop",933,945],"调用的 id 被写进 toolCallId。工具名方便人阅读，ID 才能稳定配对。content 缺失时规范为空数组，isError 记录失败语义，durationMs 是可选的耗时字段。"],["进入模型之前的三道处理","运行时可以有应用专用的消息。例如，某条记录只为界面显示。发送给模型前，宿主有机会筛选、转换这些消息。",["loop",397,406],"先在应用消息层执行可选 transformContext，再由 convertToLlm 产出模型层的 Message 数组，最后把请求整理成统一的 TranscriptContext。观察哪个阶段丢掉了消息，是排查「界面看得到但模型不知道」的好办法。"]],deep:"工具结果和调用应当成对保留。粗暴地截取最近五条消息，可能从一条孤立的 toolResult 开始。做上下文筛选要考虑语义边界，还要确认系统指令和工具声明是否仍然完整。",task:"有一条助手消息，依次包含文字「我来检查」、调用 r1 和调用 r2。设计一个提取所有调用 ID 的步骤。再思考如果过滤掉 r1 的结果，应一起检查什么。",solution:"遍历所有 content 块，按 type 等于 toolCall 筛选，再取 id。结果为 r1、r2。过滤掉 r1 的结果时要复查对应调用、保留的助手文本及后续依赖结果的消息。不要让转换器制造悬空引用。",quiz:["一个应用自定义消息需要转换为模型能接受的类型，首选哪个接口？",["convertToLlm","AbortController","requestRender"],0,"convertToLlm 负责 AgentMessage[] 到 Message[] 的边界。"]},{title:"接入另一种模型",lead:"给同一段循环换个模型，要变动多少代码？从模型描述里的 id、provider 和 api 三个字段开始，可以分别找到模型名、服务方和请求协议。",flow:["模型描述","统一请求","服务商实现","事件流"],steps:[["模型名称以外的信息","阅读 BaseModel 的开头。id 标识具体模型，provider 标识服务提供者，api 描述调用协议。这些字段在切换网关时可能并不一起变化。",["message",879,889],"两个服务可以支持相同协议，却使用不同地址和认证。两个名字相似的模型也可能接受不同的输入模态。在放入图像前，先检查 input 声明，再看服务商对图像大小与格式的约束。"],["把请求交给实现","这里选取 pi-ai 的 ModelsImpl 作为适配层样本。streamSimple 的外层立即返回一个事件流，把需要等待的工作交给 lazyStream 内的函数。",["models",990,1002],"先统一上下文，再定位聊天实现并异步应用认证，最后进入 provider.streamSimple。认证可能同时调整请求模型和选项。排障时分别确认选中了哪个模型、解析到了哪个实现、请求是否进入了服务商。"],["流式与一次性结果","只想拿完整回答的程序可以调用 completeSimple。这里可以直接读到它与流接口的关系。",["models",1004,1010],"一次性结果复用了同一条流的 result()。这样能共享认证、适配和结束语义。回到 coding-agent/src/core/sdk.ts 第 425 行，实际 CLI 还通过 modelRuntime 组织调用，读代码时要区分宿主封装和这里的模型库接口。"]],deep:"统一接口无法消除服务商的全部差异。工具参数格式、推理等级、缓存和错误原因仍可能不同。合适的抽象让循环依赖少量稳定字段，诊断时又能回到 provider、api、model 和原始停止原因定位细节。记录日志时避免输出认证头和用户全文。",task:"为一个会话中的模型切换列出最小验证清单。原模型支持图片，新模型只接受文本，历史里有一张工具返回的图片。哪些地方需要检查？",solution:"先查模型 input，再看 convertToLlm 或宿主的图像处理策略。明确是阻止请求、转换为说明还是改用兼容模型。最后确认 streamSimple 实际接收到的是预期模型，并保留一条含图片的回归用例。",quiz:["两个服务商使用相同的 api 字段，能推断什么？",["它们必然使用相同密钥","它们使用同一种调用协议","它们支持相同的模型和价格"],1,"api 描述协议。服务提供者、地址、模型能力和认证还有各自的配置。"]},{title:"增量和完整消息",lab:2,lead:"终端收到几个字就能刷新一次，工具执行器却要等到参数完整。要满足这两种读法，EventStream 同时提供异步迭代和最终结果。",flow:["push","等待者或缓冲队列","for await","result()"],steps:[["生产者和消费者如何相遇","想象模型刚发来一个 text_delta。此时消费者可能已经在等待，也可能还忙着绘制上一帧。push 用两个队列衔接这两种时序。",["stream",43,58],"有等待者就直接交付，否则事件入队。完成事件还会设置 done，兑现最终结果的 Promise。注意它没有在第 49 行提前返回，所以迭代者也会收到这个终止事件。"],["理解异步迭代","async * 声明异步生成器，yield 每次交出一个值。for await 会等待下一项，直到生成器返回。",["stream",72,88],"先排空已有事件，队列为空后才检查 done。没有数据且尚未完成时，生成器把唤醒函数排进 waiting。result() 返回独立的 Promise，无须先消费完迭代器才能获取最终消息。"],["避免一个增量一条历史","模型层事件到了 agent 层，会映射为统一的 message_update。观察 partialMessage 被写到哪里。",["loop",439,451],"start 时末尾已经放入一条临时消息。后续增量只是替换那个槽位。接着在 453 至 465 行，done 或 error 会取出最终结果并发出 message_end。文字增量可以展示，工具参数则要等完整性与校验都满足再执行。"]],deep:"两个界面组件各自迭代同一个 EventStream，可能会分走彼此的事件。push 只唤醒一位等待者。如果每个观察者都要收到完整副本，应由一个消费者统一读取，再分发给多个订阅者。还要考虑生产速度长期超过消费速度时队列增长的问题。",task:"假设消费者尚未启动，生产者依次推送 start、两个 text_delta、done。此时调用 result() 能否完成？随后启动 for await，能取到几项？",solution:"在有效 done 已触发完成判定的前提下，result() 已可兑现。迭代器优先排空缓冲区，因此同一个消费者仍能依次获取四项。再调用 next 才会结束。可把实验的每个字符块换成多字片段来检验同一原则。",quiz:["把增量显示在界面时，怎样防止历史重复？",["每个 delta 都追加一条 assistant 消息","忽略所有中间事件","维护一个当前槽位并在结束时提交"],2,"临时状态适合高频更新，结束时只提交一条完整消息。"]},{title:"系统提示与工具声明",lead:"会话开始时只允许读取文件，稍后加入编辑工具。回放历史时，第一轮究竟能用哪些工具？Pi 把工具声明的变化写在系统消息里，保留了变化发生的顺序。",flow:["提示分段","计算工具差量","写入系统消息","按顺序回放"],steps:[["提示文本分段组装","打开 buildSystemPromptSections。默认提示会结合选中的工具、说明片段和规则构建。自定义提示存在时，前言部分会走另一条分支。",["prompt",169,180],"此处生成的是自然语言说明。工具出现在描述列表里，需要可见且有对应 snippet。下一步应另查结构化声明和实际执行表，不能从一段提示文字直接断言某个工具一定可用。"],["运行时能力怎样变成声明","declareToolChanges 先回放已有声明，再对比当前可执行工具。参数中的 baseline 是准备追加的消息经过处理后的版本。",["loop",356,371],"若已有待提交的系统消息，就把差异合进去。没有时，有变化才新建系统消息，插在第一条非系统消息之前。通过 toToolDeclaration，工具的执行函数留在宿主侧。"],["从差量重建当前工具","Map 以工具名为键。依次扫描系统消息，先移除再添加，就得到此刻的可见定义。",["transcript",58,66],"同名工具在一次更新里先被删除，再被添加，最终得到新定义。初始请求的 systemPrompt 和 tools 也可由 normalizeContext 折进开头的系统消息，见同文件第 30 行。"],["原书提到的 Pi 与 MCP","原书第 4 章用 Pi 说明如何推迟加载工具定义。固定到本书使用的版本后，还可以看到四种具体选择。",["mcp",9,19],"默认的 codemode 让脚本访问工具。deferred 借助 tool_search 按需声明，direct 从一开始就声明，hidden 则不可达。服务器能连接、脚本能调用、模型直接看见，分别是三个问题。"]],deep:"可见性和执行权要分开审查。提示可以引导模型，但宿主仍需按名字查表、校验参数、限制真实可访问的资源。只改提示文本隐藏一个工具，不能提供可靠的执行隔离。",task:"按顺序回放三条系统消息。第一条添加 read 和 edit，第二条移除 edit，第三条同时删除旧 read 并添加新版 read 和 search。最终有哪些定义？如果再发一条普通 user 消息会怎样？",solution:"剩下新版 read 和 search。普通 user 不改变工具表。若在自己实现的回放器里颠倒同一条消息的增删顺序，新版 read 会丢失。把这个例子写成小测试即可覆盖该边界。",quiz:["同一条系统消息中同名工具同时出现在移除和新增列表，回放结果如何？",["保留新定义","新旧定义都保留","两个定义都删除"],0,"getCurrentTools 先 delete 再 set，同名键最后保留新增的值。"]}],p1=[{title:"谁来检查工具参数",lead:"一条 read 请求到达时，文件名可能漏填，参数可能缺半截，工具也可能已经撤下。Pi 在调用工具之前便能回答这三种请求。",flow:["按名查找","参数预处理","Schema 校验","调用前钩子","execute"],steps:[["先验证工具还在不在","工具调用带来的是名字和数据。运行时先检查中止信号，再从当前工具表找到对应对象。",["loop",725,737],"查不到工具就立刻构造一个错误结果。查到后可以经过 prepareArguments 做输入兼容，再进入 validateToolArguments。这里的 immediate 表示结果已确定，调用方没有必要再执行工具。"],["为什么要先复制参数","进入 ai 包检查验证器。模型协议层有时已经标记了参数解析错误，校验器应当尊重这个标记。",["validate",54,64],"structuredClone 复制输入，避免后面的处理改写历史中的原始参数。若校验器成功，交给下游的是解析后的 value。失败路径还会整理错误字段，便于定位不符合约束的参数。"],["把校验和策略分开","参数形状合法，只能说明它能被工具理解。宿主仍可通过 beforeToolCall 决定这一次是否允许执行。",["loop",747,771],"异步钩子返回后再次检查中止。被拦截时，工具不会执行，原因可以成为错误结果。放行则把 validatedArgs 装进 prepared。钩子如果修改了参数对象，当前路径不会自动进行第二次相同校验。"]],deep:"假如一个写入工具要求 path 为字符串，合法字符串仍可能指向不该修改的地方。Schema 负责数据格式，访问范围应由执行环境和工具实现限制。扩展钩子也属于可信代码，需要审查它会改动哪些参数。",task:"拟定三条测试。工具不存在、参数被标记为解析错误、调用前钩子主动拦截。为每一条写出 execute 和 beforeToolCall 各应该运行几次。",solution:"前两条都不进入 beforeToolCall，execute 也为零次。第三条钩子执行一次，execute 为零次。所有路径都应给出可以关联原调用 ID 的错误结果。可以对照测试文件第 2290 行起的 runToolCall 用例。",quiz:["为什么验证器使用 structuredClone？",["降低输入的 token 数","防止处理参数时改写历史里的原始调用","让校验总是通过"],1,"复制隔开了原始输入与后续可能发生的转换或修改。"]},{title:"read 怎样返回一页",lab:0,lead:"一本五十行的说明文件，用户只要第十一行到第三十行。read 需要同时处理两种编号，还得在输出末尾说明下一次从哪里接着读。",flow:["定位路径","识别内容","选择范围","控制长度","提示续读"],steps:[["把环境操作抽出来","从 createReadToolDefinition 往下读，内部通过 ops 对象做文件访问。重点看当前工作目录和访问检查来自哪里。",["read",270,282],"候选路径依据上下文工作目录或默认 cwd 生成。findFile 负责挑选能访问的文件。失败会抛出错误，成功就拿到绝对路径。随后根据 MIME 类型决定走图片还是文本逻辑。用假的 ops 可以测试边界而不必依赖真实磁盘。"],["人类行号与数组下标","用户说「从第 11 行读」，内部要从下标 10 开始。代码同时保留显示用的行号。",["read",307,322],"具备流式读取能力且范围合适时走 selectLinesFromStream，否则读取缓冲区再选行。offset 越界会明确报错。可以跳到第 125 行检查可流式处理的具体条件。"],["下次从哪里继续","输出可能因为字节数或行数被截断。注意 endLineDisplay 是已经展示的最后一行。",["read",333,348],"若显示 11 到 30 行，下一次 offset 就是 31。调用者指定 limit 提前停下时，也会报告还剩多少行。如果单独一行就超出上限，上面的独立分支会给出另一种诊断。"]],deep:"工具输出也是下一次模型请求的输入。直接发送整个大文件会消耗上下文，返回没有后续指引的截断片段又会诱发重复读取。这里把本次有效范围和下一次输入一起设计，减少了模型需要猜测的内容。",task:"假设一个文件有 50 行，设置 offset=11、limit=20，未触发字节上限。计算 startLine、最终显示行号、剩余行数及下一次 offset。若 offset 改成 51 呢？",solution:"内部下标从 10 开始，显示第 11 至 30 行，还剩 20 行，续读 offset=31。若 offset=51，则下标等于总行数，命中越界判断。可尝试分别为流式和缓冲区路径写同一组输入输出断言。",quiz:["已成功显示第 6 到 12 行，续读参数应该是多少？",["12","7","13"],2,"显示行号从 1 开始，下一次应传最后一行的编号加一。"]},{title:"工具的两种顺序",lab:3,lead:"A 要读 700 毫秒，B 只需 200 毫秒。Pi 可以先告诉界面“B 已完成”，却让模型依次收到 A、B。区别出在执行结束和发送结果之间的几行代码。",flow:["选择批次模式","逐个准备","并发执行","按源顺序发消息"],steps:[["谁决定整批的执行模式","同一条助手消息里的多个调用组成一个批次。看看 some 的含义，只要有一个调用满足条件，结果就是真。",["loop",525,533],"全局设为 sequential，或者其中任意一个工具要求串行，整个批次都走串行路径。其他情况下走并行路径。即便默认并行，准备环节仍会逐个 await，先完成检查再并发启动已准备好的调用。"],["完成顺序和提交顺序","在并行实现里，可立即返回的结果与延迟执行的函数被保存在同一数组。执行结束事件可以各自发出，结果消息则在集合就绪后统一生成。",["loop",641,655],"^Promise.all^ 的结果数组按传入顺序排列。即使 B 先完成，后面的 for 循环仍先处理 A。实测断言在 agent-loop.test.ts 第 809 行附近，分别检查了执行结束、结果消息和轮末列表。"],["资源级别还需要排队","再看 coding-agent 的文件修改队列。不同批次也可能碰到同一文件。登记完成后，修改操作先等当前队列，再运行 fn。",["fileQueue",77,88],"finally 确保出错时也能放行后继者。只有 Map 仍然指向本次登记的 chainedQueue 时才能删除该项，否则会误删后续请求的排队关系。这个队列属于当前运行的程序，不能替代跨进程文件锁。"]],deep:"并行能缩短等待时间，却不保证副作用按调用顺序发生。两个只读请求通常可并行。若第二个任务依赖第一个任务的输出，最好把依赖明确写入调度规则，或者分轮发出。仅靠有序结果无法修复读写竞争。",task:"在实验里让 A 和 B 分别耗时 700 和 200 毫秒。比较两种模式的总时长、执行结束顺序、结果消息顺序。再把 B 调到 900 毫秒。",solution:"第一组并行约 700 毫秒，B 先结束，消息仍为 A、B。串行约 900 毫秒，两个顺序都为 A、B。第二组并行约 900 毫秒，串行约 1600 毫秒。这里只按工具用时计算，真实运行还包含准备与回调。",quiz:["并行批次中 B 先完成，最终工具结果消息怎样排列？",["仍按源调用顺序","按耗时从短到长","随机排列"],0,"Promise.all 保留输入顺序，结果消息按照这个数组逐条发出。"]},{title:"失败之后能否重试",lead:"“文件不存在”是一条有用的观测，模型还能换个路径。写入超时则更麻烦。若文件已经改过，照原样再执行一次可能造成第二次修改。",flow:["识别失败位置","生成错误结果","保留调用配对","判断是否继续"],steps:[["生成截断的危险","如果模型输出到一半碰到长度上限，解析出来的参数可能看似合法，却并不完整。Pi 对这条助手消息里的所有调用采取保守处理。",["loop",500,513],"每个调用都会产生错误结果，请求模型重新给出完整参数。这里会有工具生命周期事件，实际的工具函数却没有运行。因此统计真实执行次数不能只数 tool_execution_start。"],["工具抛异常之后","工具成功返回时可以带 isError。抛异常时，执行包装器也会把异常变成明确的失败结果。",["loop",844,856],"工具耗时在等待进度回调之前取值。若发生异常，记录错误描述、失败标志和耗时。模型可以根据例如路径不存在的反馈更正下一次输入。自动重试前先识别操作有没有产生外部副作用。"],["失败与停止是两种信号","阅读 AgentToolResult 的最后两个字段，然后对照 agent-loop.ts 第 690 行的 shouldTerminateToolBatch。",["types",443,453],"isError 表示这一次调用失败。terminate 表示希望批次完成后不再因工具结果自动请求模型。只有非空批次里每个结果都要求终止才满足条件。即便如此，还要检查插话、追问和轮末决定。"]],deep:"「执行失败」和「没有执行」往往不能画等号。例如提交外部写入后等待响应超时，远端可能已成功。自己设计工具时可用唯一操作标识、状态查询和重复提交保护。对不可重复的操作，先确认结果，再决定是否重试。",task:"同一批有两个结果。A 返回 isError=true、terminate=true，B 成功且没填 terminate。假设没有其他队列消息或强制停止。推断下一步，再把 B 改成 terminate=true。",solution:"最初批次存在未要求终止的结果，因而还会请求模型。改动后每个结果都为 true，自动续轮条件消失。若助手响应本身的 stopReason 是 error 或 aborted，会更早离开，根本不会进入这里。",quiz:["停止原因是 length，且工具参数看起来可解析，Pi 怎样处理？",["立即执行全部调用","为每个调用记录错误，避免执行","悄悄丢弃调用，不留消息"],1,"解析成功无法证明语义完整。失败结果保留配对关系，也给模型重新发起请求的机会。"]}],m1=[{title:"会话树与分支",lab:4,lead:"同一个问题试过两种改法，最后决定从第一种接着做。对话窗口只显示一条路径，另一条路径去哪儿了？会话文件中的父指针保留了分歧出现的位置。",flow:["当前叶节点","追加子节点","切换分支","回溯祖先"],steps:[["每条消息都保存来源","进入 SessionManager.appendMessage。外面的 SessionMessageEntry 是存储记录，里面的 message 是对话内容。它们各有自己的字段。",["tree",1247,1257],"新条目获得唯一 id，parentId 指向追加之前的 leafId。_appendEntry 会更新索引和当前叶节点。记录还可能是模型变更或压缩，所以文件条目数通常与聊天气泡数不同。"],["切换路径只需改指针","在 A、B、C 连成的路径上，想从 B 再试一次。branch 只接收目标条目的 ID。",["tree",1629,1634],"先检查目标是否存在，然后把 leafId 改成 B。现在追加 D，D 的父节点就是 B。旧 C 仍留在索引中，新的路径变成 A、B、D。这里说的叶节点是当前写入位置，它也能指向已有子节点的条目。"],["怎样得到当前分支","getBranch 从指定起点或默认叶节点开始，逐个查找 parentId 指向的记录。树看着复杂，取一条路径只需一次向上遍历。",["tree",1519,1529],"回溯得到 D、B、A。reverse 还原为对话顺序。若按 ID 查找近似为常数开销，遍历和反转总工作量与路径深度成正比。旁支 C 不会出现在这个数组里。"]],deep:"切换对话分支并不等于回滚外部世界。假设 C 已经通过工具改过磁盘文件，切到 B 只改变当前对话路径。工作区仍然可能保留 C 的修改。做分支实验时应单独管理文件版本和外部状态。",task:"在分支实验中依次选择实现甲、读文件、实现乙。观察三个时刻路径长度。再假设给方案甲节点追加一个新解释，它的 parentId 应当是什么？",solution:"路径长度依次为 4、2、4。先 branch 到方案甲再追加，新解释的 parentId 是方案甲的 ID。实现甲仍是另一个孩子，不会自动进入新解释的历史。",quiz:["对一个已存在的条目调用 branch，旧分支会怎样？",["立即从文件删除","自动合并到新分支","仍可通过 ID 找到"],2,"branch 只验证目标并移动当前叶指针。"]},{title:"从日志重建上下文",lab:4,lead:"在第一次回答生成之前关闭终端，再打开会话，刚才的问题还在吗？一次会话里有三种值得分开数的东西。磁盘上的记录、当前分支的条目、下一次送给模型的消息，数量往往不同。",flow:["message_end","会话条目","JSONL 文件","当前路径","模型上下文"],steps:[["保存时按角色分流","先从 AgentSession 的事件处理处读。这里把普通消息交给 appendMessage，前面的分支另行保存自定义消息。",["session",1278,1288],"记录成功后保留消息和条目 ID 的对应关系。像分支摘要这样的专用记录会通过其他路径写入。假如你只订阅文本增量然后保存，就会丢掉工具结果、模型变化与会话结构。"],["什么时候创建文件","_persist 会检查是否启用持久化以及是否有目标文件。这里写入的 JSONL 可以按行理解，每一行是一个独立 JSON 对象。",["tree",1202,1219],"首次写入前，_hasConversation 要找到 user 或 assistant 消息，光有配置会留在内存。首次落盘会把之前积累的记录一起写入，后续只追加新条目。这样还没等到第一次助手回复，用户的问题就有机会被保存。"],["构建可见的消息序列","buildSessionProjection 先确定路径和当前设置，再收集受压缩影响的条目。接着按 targetId 索引上下文编辑。",["tree",551,568],"同一目标多次编辑时，后一次 set 覆盖之前的值。每个条目既保留 sourceEntry，又产出零条或多条 messages。旧压缩条目可能仍在范围内，但只有最前面的当前压缩条目贡献摘要。最后 flatMap 拼出消息序列。"]],deep:"保存原始记录和给模型看的内容是两种职责。projectContextEntry 看到 replacement 为 null 时会返回空数组，原始条目仍在历史里。隐藏某条消息并不代表存储中的原文已删除。处理隐私数据时要同时检查日志与请求。",task:"在 session-manager.ts 找到 _appendEntry 的 catch 分支。假设新增 B 的写入失败，原有叶节点是 A。为什么回滚时既要 pop，又要删除 byId，还要恢复 leafId？",solution:"数组负责保存记录顺序，Map 负责按 ID 读取，叶指针决定下一条记录的父节点。三个位置必须一致。否则下一次追加可能指向从未写入的 B，恢复时就会断链。这个回滚针对内存状态，不能推断为任意故障下的磁盘原子写入。",quiz:["会话日志里有 60 个条目，模型必然收到 60 条消息吗？",["不一定，还要选择路径并应用投影规则","一定，每行 JSON 都是一条对话","只要没有工具就一定如此"],0,"配置、旁支、编辑和压缩都能改变最终可见的消息序列。"]},{title:"压缩从哪里切开",lab:5,lead:"早先的决定值得留下，刚才的报错又最好逐字保留。当历史快占满模型的窗口时，这两类材料分别去了哪里？从一次压缩的触发条件开始，沿着条目编号可以找到摘要和原文的接缝。",flow:["估算占用","判断阈值","选择切分点","摘要与近期消息"],steps:[["先算触发阈值","contextWindow 是窗口容量，reserveTokens 是预留空间。先只关注 shouldCompact 的返回值。",["compact",267,270],"设窗口 8000，预留 2000，触发边界是 6000。等于 6000 仍返回 false，到 6001 才返回 true。关闭 enabled 后，无论占用多少，这个判断都为假。它只表示应该尝试压缩，尚未生成任何摘要。"],["选择能解释得通的切分点","真正准备压缩时使用 findProjectedCutPoint。先收集候选位置，再从靠近尾部的方向累加预算。独立的 findCutPoint 也有相似逻辑，调试当前路径时应看调用方。",["compact",797,818],"最近要留下多少内容由 keepRecentTokens 影响。它与 reserveTokens 用途不同。只按字符位置裁切会破坏消息边界，甚至留下失去工具调用的结果。选择有效条目也意味着实际保留量只是近似值。"],["一次请求被从中间切开","prepareCompaction 从选择结果中取出第一条要保留的源记录 ID。如果切分点落在一轮内部，前半轮需要单独处理。",["compact",886,903],"messagesToSummarize 收集完整历史段，turnPrefixMessages 单独保存被切开那轮的前缀。两者都为空时就放弃本次压缩。这个细节解释了为什么阈值满足也不一定产生新摘要。"],["压缩后的回放","回到会话管理器。读取上下文时把当前压缩条目放到前面，再按 firstKeptEntryId 接回保留范围。",["tree",499,513],"旧范围中的系统消息有专门处理，当前压缩后的新条目继续追加。历史文件中的旧内容仍可保留。压缩改变未来请求看到什么，也会引入摘要可能遗漏细节的风险。"]],deep:"评估摘要质量时，别只看节省的 tokens。准备一组带关键约束、文件位置、未解决问题和失败尝试的长会话。压缩前后分别询问下一步该做什么，对比关键事实是否保留、是否重复已失败的操作。",task:"在实验里把窗口设定保持在 8000，预留改成 1500。先点击临界值，再点击超出 1 token，然后关闭自动压缩。预测三次返回值。若只想保留更多近期内容，优先调整哪个字段？",solution:"此时临界值 6500，三次返回依次为 false、true、false。保留近期内容应看 keepRecentTokens。调大预留空间会让触发边界提前，两者不能当成同一个旋钮。",quiz:["窗口 8000、预留 2000、启用压缩、已用恰好 6000，判断结果是什么？",["立即压缩","返回 false","必然清空全部消息"],1,"这里使用严格大于。等于边界时返回 false。"]},{title:"写入失败与恢复",lead:"程序正在保存消息，磁盘写入失败。下一条消息还能认它做父节点吗？CLI 和 durable 包各有一段处理提交失败的代码，适合并排阅读。它们属于两条独立的调用路径。",flow:["准备写入","提交","确认已存部分","处理失败"],steps:[["CLI 如何恢复内存一致性","上节看到文件写入的正常路径。现在把断点放在 _appendEntry。注意先修改了哪些状态，失败时又逆向恢复了哪些。",["tree",1222,1239],"在尝试写入前，记录已经进入数组、索引和当前叶指针。失败时逐项撤回并把异常重新抛给调用者。更高层仍需要决定如何提示、重试或停止。"],["对照 durable 的提交接口","换到 durable/src/session/session.ts。这里选取包装存储调用的 commit 方法。它接收一系列写入批次，以及一个用于确认批次序号的回调。",["durable",1961,1975],"提交前检查健康与关闭状态。进行中的 Promise 被加入集合，结束时无论成功失败都移除。跟踪正在发生的操作，有助于在关闭期间等待它们完成。"],["批量提交可能只成功一部分","继续进入内存存储实现。它逐批准备并应用写入。观察某次 prepareCommit 失败时，先前成功的批次会怎样。",["memory",279,295],"遇到拒绝时退出循环。finally 仍按顺序报告已成功的 seq，返回值也带上 stored 数量。调用方可以分辨已应用的前缀。这里用内存后端展示协议，本身无法跨进程重启保存数据。"]],deep:"存储确认与外部副作用仍是两件事。写完文件以后进程突然退出，可能还没来得及记录结果。重启后只有操作意图却没有结果，此时应先核实外部状态。把重放策略设计成每个工具都能解释的契约，比统一重试更稳妥。",task:"内存后端接收批次 P、Q、R。P 已应用，Q 在准备阶段抛错，R 尚未处理。写出 receive 的调用次数、返回类型和 stored 的值。若 Q 在 apply 阶段抛错，控制流会有何变化？",solution:"第一种只对 P 调用一次 receive，返回 kind 为 refused 且 stored 为 1。第二种异常不在内层 prepare 的 catch 范围内，外层 finally 仍会交付先前已记录的确认，但方法会以异常结束。不能把异常等同于零写入。",quiz:["面对一次结果未知的外部写入，优先做什么？",["永远立即重试","把会话切换到父节点","先核实是否写入，再决定恢复动作"],2,"缺失结果也可能是确认丢失。重复操作前需要检查状态或确保操作可重复。"]}],g1=[{title:"技能与扩展",lead:"团队的审查清单可以写成一份文件。不过，要在每次修改之前检查工作区的状态，光有这份清单还不够。Pi 为读取说明和运行程序提供了不同的接口。",flow:["加载资源","提示中列出技能","按需读取","扩展接收事件"],steps:[["技能如何被模型发现","技能一般包含 SKILL.md。formatSkillsForPrompt 首先筛选可以展示的项目，再根据可用读取方式生成指引。",["skills",364,378],"disableModelInvocation 会把相应技能排除在自动展示列表之外。继续读到 383 行，每个技能被描述为名称、说明和位置。模型先知道什么时候值得读，再按需读取正文，从而减少常驻提示长度。"],["在执行前接入扩展","扩展可以订阅 tool_call。运行器先获取处理函数快照，依次调用，并把工具事件和会话上下文交给处理函数。",["extension",1262,1280],"收到 block 时立即返回，后续处理函数不再接手这个事件。要记录所有拒绝情况，就得考虑处理函数注册顺序，不能假设放在末尾的一定看得到所有调用。"],["修改结果要保持一致","工具执行后的 tool_result 允许修改返回内容。若替换了文本但没有提供新的结构化数据，旧数据还能代表当前结果吗？",["extension",1208,1226],"Pi 会删除可能已不一致的 structuredContent。多个处理函数能依次修改 currentEvent，下游看到的是上游修改后的值。为扩展写测试时应模拟组合使用，尤其要检查修改后的内容、详情与错误标志。"]],deep:"按需读取技能节约上下文，同时依赖说明足够具体。写技能描述时让读者能决定何时触发。能执行代码的扩展则要按本地程序审查来源与权限。一个拦截特定工具的扩展无法约束所有其他文件和进程访问路径。",task:"为团队的「提交前代码检查」选择机制。既需要一份可复用的检查清单，又希望工具实际启动前能根据当前状态提醒。分别放在哪里？怎样验证顺序？",solution:"清单写进技能文件，描述适用场景并注明检查步骤。动态提醒由扩展订阅工具事件。准备两个处理器，先让第一个返回 block，断言第二个未运行。再让第一个放行，确认两者按顺序调用。",quiz:["按默认展示方式，技能列表为模型提供什么？",["所有技能的完整源码","每次调用的文件访问授权","名称、描述、位置等索引信息"],2,"列表让模型按需发现和读取技能。描述是否明确会影响触发质量。"]},{title:"终端如何刷新",lab:2,lead:"一句话可以分几十次送到终端。假如每次都从头重画，光是重复输出相同的行就要花不少时间。Pi 在申请画面和实际写出画面时，各省去了一部分工作。",flow:["内容变化","请求一帧","比较行","更新终端"],steps:[["内容变化时做什么","TUI 的 requestRender 接受可选的 force。普通路径先标记内容已变，再申请一帧。",["tui",1404,1412],"强制路径会重置渲染状态并请求立即刷新。普通变化则不必每次从头建立所有信息。把渲染请求和实际输出拆开，才有机会合并相邻变化。"],["去重一批请求","requestFrame 是一段很短却关键的代码。重点在标志位被置为 true 的时机。",["tui",1429,1433],"第一次调用先占用一个待处理名额，再用 process.nextTick 安排调度。调度前更多调用发现标志已设置，会直接返回。这里只说明合并调度请求，具体绘制还由时间间隔和渲染状态决定。"],["找到变化的行区间","进入主屏幕实现。比较上一帧和新一帧，扫描范围取两者长度的较大值。",["screen",456,471],"某一行不存在时用 undefined 表示。这样新增的空行也算变化。firstChanged 只在首次不同处写入，lastChanged 每次不同都会更新。后续逻辑还能为图片、视口和尺寸变化修正重绘范围。"]],deep:"假设一屏有 n 行，扫描差异的最坏比较次数仍与 n 成正比。收益主要来自减少写到终端的数据和不必要的工作。行内容生成、字符串比较、终端控制序列和实际输出都可能产生开销，测量时应分开记录。",task:'旧帧是 ["Pi","读取中",""]，新帧是 ["Pi","完成"]。按代码从下标 0 开始，求 firstChanged 和 lastChanged。若下一帧不再变化呢？',solution:"第 1 行文字不同，第 2 行从空字符串变为不存在，所以变化区间为下标 1 至 2。下一帧与当前帧相同时，两个初始值都保留为 -1。可顺读第 486 行之后的无变化分支。",quiz:["为什么扫描长度取新旧行数的最大值？",["确保删除的尾行也被检查","强制刷新所有行","使得每帧只需要比较一次"],0,"若只遍历新行，旧帧多出来的尾行将无人处理。"]},{title:"SDK 与 RPC",lead:"编辑器把问题交给 Pi，几毫秒后就收到成功响应。此时界面该显示“已收到”还是“已完成”？比较进程内的 SDK 和进程之间的 RPC，便能看出两种通知的区别。",flow:["创建会话","订阅事件","提交 prompt","等待结果","释放资源"],steps:[["SDK 的组装边界","createAgentSession 允许调用方提供工作目录、模型运行时、设置管理器和会话管理器。没有提供的部分会按默认规则准备。",["sdk",192,207],"双问号表示只有左边为空值时才采用后备方案。一个最小宿主用 await createAgentSession() 得到 session，先 session.subscribe，再 await session.prompt，最后取消订阅并在 finally 中调用 session.dispose()。真实模型需要你自己的配置。"],["RPC 的成功响应表示什么","看 rpc-mode.ts 处理 prompt 命令的分支。它开启异步处理，通过 preflightResult 回送与命令 ID 对应的确认。",["rpc",409,429],"预检成功可能表示已启动、已入队，或被命令处理器接手。收到成功响应就把 UI 切成「回答完成」会过早。客户端还要继续消费会话事件，处理最终消息、出错和可能的重试。"],["控制运行中的任务","沿相邻的 RPC 分支看 steer、follow_up、abort。它们会映射到会话方法，并携带独立的命令响应。",["rpc",437,450],"命令的 id 用于匹配请求和确认，工具调用的 toolCallId 用于匹配执行结果。二者属于不同层。若自己编写客户端，可以把命令等待表与运行状态分开，避免一个迟来的响应覆盖新状态。"]],deep:"RPC 客户端要考虑进程退出、半条 JSON、输入取消、输出背压和错误恢复。SDK 接入则要格外重视资源释放与扩展代码共享进程的影响。对照 packages/coding-agent/docs/sdk.md 与 rpc.md 可以找到完整调用示例。",task:"为一个 RPC 界面画出最小状态变化。用户发出 prompt，收到 queued 确认，随后有消息开始、增量更新、最终消息和运行结束。何时移除命令等待项，何时关闭生成指示？",solution:"匹配到确认就可以移除命令等待项，但 queued 只表示排队。按实际运行事件更新生成状态，message_end 只完成这一条消息。看到运行收尾还应检查 willRetry 等高层状态。进程异常退出要让未完成的等待项明确失败。",quiz:["RPC 返回 prompt 成功就代表最终回答已生成吗？",["只有纯文本任务是这样","不能，成功也可能只表示已排队","是，成功响应总包含完整回答"],1,"预检回调与后续事件分开发送，两者回答的是不同问题。"]},{title:"给循环写一个测试",lab:0,lead:"即使工具一次都没执行，事先写好答案的假模型照样能说“完成了”。要测循环有没有做对事情，得在工具里另外留一份记录。Pi 的 echo 测试用一个数组就办到了。",flow:["假模型","echo 工具","结果配对","第二次请求","断言"],steps:[["让工具行为可观察","打开测试 should handle tool calls and results。echo 接收 value 字符串，并把实际执行过的值放入 executed。这里的数组就是一份简单的观察记录。",["test",378,391],"仅看最终回答无法证明工具执行过。一个硬编码「已完成」的假模型也能输出相同文字。记录实际输入，就能单独验证调用次数、顺序和参数。"],["用可预测的模型替身","streamFn 不访问外部服务。它用 callIndex 决定本次输出，第一次要求 echo，下一次直接结束。",["test",409,427],"queueMicrotask 让推送稍后发生，调用者先拿到流对象。测试把「模型是否恰好愿意调用工具」从不确定因素变为明确的输入。接下来便能稳定重现分支，甚至构造真实模型很少产生的失败。"],["同时验证过程与结果","观察测试如何消费 agentLoop，并验证工具调用事件。文件后面还会检查汇总结果中的 usage。",["test",430,451],"至少要检查最终回答、工具实际收到什么、每次调用是否都有结果。如果注入两次并行执行，还要像同文件第 809 行那样分别检查完成事件顺序与消息顺序。"],["再加一层退出保护","对照 Pi 在收到错误或中止响应时的提前返回。教学实现也加入了额外的轮数上限，避免假模型一直要求调用工具。",["loop",254,265],"下面的示例保留消息分支与调用 ID，省略流式传输、真实文件操作、并发和持久化。下载后使用 Node.js 运行 ^node mini-agent.mjs^。然后试试 ^node mini-agent.mjs missing^ 和 ^node mini-agent.mjs repeat^。"]],deep:"评估你自己的 Agent 时，先做确定性协议测试，再引入真实模型评估任务质量。前者关心不能被破坏的规则，例如中止后不启动新调用。后者关心成功率、耗时、费用和回答质量，需要记录模型、工具和测试集版本。",task:"阅读示例中 run 函数。预测正常、工具缺失、重复请求三种场景各会执行几次 echo。再把 maxTurns 改成 1，解释正常场景为什么也无法得到最终文本。",solution:"正常执行一次，缺失场景为零，重复场景在默认三轮预算下执行三次并停止。限制为一轮后，第一轮只完成工具调用，缺少把结果送回模型的第二轮。可继续挑战，为每个工具调用加一份事件日志，并测试每条结果都关联正确的 ID。",quiz:["怎样确认工具真的被执行了一次？",["只看回答是否写着成功","看模型有没有提到工具名字","记录 execute 的输入并断言次数和参数"],2,"输出相同不代表经过相同过程。通过模型替身和独立的执行记录，可以验证循环协议本身。"]}],at=[...f1,...d1,...h1,...p1,...m1,...g1],Lu=[["Agent 与环境","一次模型请求和一次任务之间的距离"],["运行循环","状态、事件和轮末决策"],["模型与上下文","模型实际看到了什么"],["工具与约束","从参数校验到工具返回"],["会话与记忆","哪些记录可以跨轮、跨会话恢复"],["扩展与验证","在循环外检查任务结果"]],rr=[{name:"零基础入门",desc:"先认清角色，再跟一次文件读取。遇到陌生术语可随时查表。",list:[1,2,4,9,6,14,17,24]},{name:"开发者精读",desc:"按源码依赖和执行顺序，从命令行一路追到测试。",list:Array.from({length:24},(a,r)=>r+1)},{name:"架构进阶",desc:"集中研究状态、并发、一致性和长会话的设计取舍。",list:[5,6,8,10,12,15,16,18,19,20,23,24]}],v1=a=>String(a).padStart(2,"0"),lr=a=>Math.floor((a-1)/4),Qt=a=>lr(a)+1+"."+((a-1)%4+1),Bu=a=>[6,7,9,8,9,12,9,10,8,10,10,9,10,10,12,9,8,10,12,10,10,9,10,15][a-1],y1=a=>a.reduce((r,o)=>r+Bu(o),0),b1=a=>Array.from({length:4},(r,o)=>a*4+o+1),x1=([a,r,o])=>We.repo+"/blob/"+We.commit+"/packages/"+We.files[a]+"#L"+r+"-L"+o,Qs=["一次 Agent 运行","插话与追问","流式消息拼接","工具并发调度","会话树与分支","上下文压缩"],vm=[4,8,11,15,17,19],Wn=[["Agent","智能体","围绕目标组织消息、请求模型、调用工具并根据反馈继续行动的程序。",1],["Harness","运行框架","为模型提供执行环境的代码，通常负责上下文、工具、事件和会话。Pi 是这类框架。",1],["LLM","大语言模型","根据输入生成内容的模型。在此教程中，它能返回文字和结构化的工具调用请求。",1],["Monorepo","单仓多包","把多个相关软件包放入同一个版本库。跨包追踪时先分清导出接口和实现。",2],["TypeScript","类型化的 JavaScript","为 JavaScript 加上静态类型系统的语言。类型帮助阅读和编译检查，外部输入仍须在运行时校验。",2],["CLI","命令行界面","用命令与参数启动程序的入口。Pi 可以进入交互、打印或 RPC 等模式。",3],["AgentSession","应用会话","组织输入准备、模型配置、扩展、消息记录和 Agent 运行的应用层对象。",3],["Run","一次运行","从 agent_start 到 agent_end 的一次处理过程，里面可能有多轮模型请求。",4],["Turn","一轮","一次助手响应以及该响应引出的工具调用与结果。一次运行可以有多轮。",4],["Promise","异步结果","表示异步操作将来完成或失败的对象。await 暂停当前函数，等待这个结果。",5],["State","状态","运行过程中可查询的值，例如会话历史、流式消息以及正在处理的调用 ID。",5],["Agent Loop","智能体循环","由程序决定何时调用模型、执行工具、写回结果和停止的一段控制流。",6],["Hook","钩子","在某个处理节点由框架调用的自定义函数，例如 finishTurn 可以决定继续或结束。",6],["Event","事件","描述一次状态变化的结构化数据。多个更新事件可能对应同一条消息。",7],["Subscriber","订阅者","监听事件的函数。异步监听器可能影响上游的执行耗时。",7],["Steering","运行中插话","在当前轮收尾附近补充方向，让新增指令尽快参与下一轮。",8],["Follow-up","追加任务","当运行原本将结束时才会被取出的一类排队消息。",8],["AbortSignal","中止信号","由 AbortController 发出的协作式取消信号。接收者需要主动响应。",8],["Message","消息","带有角色和具体内容的数据记录。Pi 的模型层区分 system、user、assistant 和 toolResult。",9],["Context","上下文","一次推理所依据的信息。可能包括系统指令、历史消息、工具声明与刚得到的结果。",9],["Provider","模型服务商","提供特定模型服务的一方。同一种接口协议可以由多个服务商实现。",10],["API","应用程序接口","约定调用方如何传入参数并读取结果。在模型描述中 api 还用于标识请求协议。",10],["Delta","增量","相对于上一状态新增加的部分。例如 text_delta 携带这一次新增的文本。",11],["AsyncIterable","异步可迭代对象","通过 for await 逐项消费的对象。下一项尚未到达时可以异步等待。",11],["EventStream","事件流","Pi 用来交付中间事件和最终结果的类。使用队列连接生产者与消费者。",11],["System Prompt","系统提示","模型接收的基础指令，可以由前言、工具说明、项目上下文和技能等部分组成。",12],["Transcript","对话记录","有序消息序列。系统消息中的声明变化让程序可以重建某个时间点的工具集合。",12],["Tool Call","工具调用请求","助手内容中携带名称、调用 ID 与参数的结构。只有宿主执行后才会有实际结果。",13],["Schema","数据结构约束","描述可接受的数据形状，例如必填字段和参数类型。合法的形状不保证操作得到授权。",13],["Offset","起始位置","read 接口中从 1 开始的行号，进入内部选行逻辑时转换为从 0 开始的下标。",14],["Batch","批次","这里指一条助手消息发出的全部工具调用。批次内可按配置并行或串行处理。",15],["Concurrency","并发","多个任务的执行时间存在重叠。任务结束顺序和处理结果的顺序可以不同。",15],["Stop Reason","停止原因","模型结束本次输出的原因，例如 stop、length、toolUse、error 或 aborted。",16],["Idempotency","幂等性","对同一个操作重复执行后，系统最终效果与执行一次一致。重试写入时尤其重要。",16],["Leaf","当前叶节点","会话树中当前选定的写入位置。下一条追加记录通常以它作为父节点。",17],["SessionManager","会话管理器","负责存取条目、维护树结构、切换分支和重建上下文的组件。",17],["JSONL","逐行 JSON","每行是一个 JSON 值的文本格式，便于增量追加和按行处理。",18],["Projection","投影","根据路径、编辑、压缩等规则，把完整记录转换成需要的可见数据。",18],["Token","模型处理单元","模型分词后处理的基本单位，与汉字数或字节数没有固定换算关系。",19],["Compaction","上下文压缩","保留近期消息，为较早的内容生成摘要，控制后续请求的上下文长度。",19],["Durability","持久性","系统重启或发生故障后，已确认写入仍能被恢复的性质。具体保证取决于存储实现。",20],["Skill","技能","用文件组织的专门任务说明。一般先展示名称和描述，再按任务需要读取正文。",21],["Extension","扩展","加载到宿主的程序，可注册事件处理器、命令和工具等能力。",21],["TUI","终端用户界面","在终端中绘制的交互界面。Pi 通过调度渲染和比较变化行控制刷新。",22],["SDK","软件开发工具包","供应用程序直接调用的一组接口。这里可用于创建、订阅和释放 Pi 会话。",23],["RPC","远程过程调用","使用消息向另一个进程请求操作。请求被接收与任务实际结束可以分开报告。",23],["Test Double","测试替身","用可预测的实现替代真实依赖，例如用脚本化模型稳定产生工具请求。",24],["Observation","观测","一次动作返回、供后续决策使用的信息。读文件的结果、没有找到文件的报错都属于观测。",1],["Action","动作","模型选择并由程序实际安排的操作。一个工具调用请求在通过校验并执行前，不一定对环境产生影响。",1],["ReAct","推理与行动","根据当前信息选择动作，取回观测后重新决定下一步。Pi 运行循环可以用这一思路来理解。",4],["Environment","环境","工具实际读取或改变的对象，如工作目录、内存里的测试文件和外部服务。",1],["Verifier","验证器","依据可独立核对的事实检查目标是否达成的程序。例如写入后重新读取文件并与期望值比较。",24],["Ablation","消融实验","其余条件相同，每轮只拿掉一个要素，再比较结果的变化。实验一隐去工具结果正文。",9],["Trajectory","运行轨迹","按发生顺序记录的请求、动作、工具反馈和结束信号，可以用来定位第一次偏离目标的步骤。",7],["Agentic RAG","智能体检索增强生成","模型根据上一次检索找到的线索选择下一次查询，再依据查到的材料作答。",9],["Assertion","断言","自动检查实际结果是否符合预期的表达式，例如工具只执行一次且参数正确。",24]],or="2531d2b58129fb6d625ddcb6f924e068b8fcd076",Vl="https://github.com/bojieli/ai-agent-book",Hu="深入理解 AI Agent：设计原理与工程实践",Ou=["AI Agent 入门","上下文工程","用户记忆和知识库","工具","Coding Agent 与通用 Agent","交互：观测与动作空间的扩展","Agent 的评估","模型后训练","Agent 的持续进化","多 Agent 协作"],Js=(a,r=1)=>Vl+"/blob/"+or+"/book/chapter"+a+".md?plain=1#L"+r,ym=[[1,25,"模型与环境的边界","“读过”要留下什么证据","把 README 改成一个从未出现过的名字，再问一次项目名。若答案仍是 Pi，先查 execute 有没有读到新文件，再查下一次请求里有没有这条结果。两次检查分别落在环境和上下文上。",1],[1,397,"从提示工程到 Graph 工程","需求改变时，哪一层要动","把“解释仓库”改成“每周重新检查一次仓库”。提示可以不变。新增的代码要保存上次检查位置、安排下一次启动、处理两次执行重叠。翻遍 runLoop 也找不到这张周历，它属于调用方。",3],[6,133,"多种来源，一种事件","一条输入什么时候算受理","把同一句话分别从终端和编辑器发进来。入口知道是谁按了回车，会话知道这句话要排队还是立即启动。若编辑器想显示“排队中”，它需要会话作出的决定，单靠进程写入成功还不够。",3],[1,200,"ReAct 循环","两次请求之间多了什么","原书用换汇说明多步决策。换成读取版本号，第一次请求最多知道版本写在哪里。第二次请求多了一条能指向文件的观测。把两个请求并排比较，最有价值的差异往往只有一行。",1],[2,882,"从原始记录到显式状态","能否从历史里还原进度","两次调用都没结束时，仅凭已完成消息，无法判断哪一次还在等待。维护 pendingToolCalls 解决界面查询问题。若模型下一轮也需要这条信息，宿主还得把它写入模型能读到的消息。",1],[1,354,"带验证的运行循环","停下与完成","对“把版本改成 1.4.1”这个任务，助手决定停止时，磁盘上可能仍是 1.4.0。Pi 把轮末决定留给 finishTurn。调用者可以在这里读回版本，决定是否值得再给一次机会。",3],[7,687,"Agent 的可观测性","把日志按问题分开","用户关心等了多久，维护者关心慢在哪里。一次运行可能有两轮，每轮又有多个事件。若只留下运行总时长，就无法区分等待模型、执行工具和等待订阅者。",4],[6,325,"实验 6-2 · 并行执行与打断","一条迟到的指令","两个工具都已经启动，此时用户说“不要改第二个文件”。将这句话插到下一轮只能影响后续决策。若业务要求立即停止写入，需要把取消信号传到执行处，并查明已完成的操作。",2],[2,99,"带工具调用的多轮交互","记录中的三个角色","对照原书的请求、调用和返回，把工具名遮住，只留下 ID。即使两次都在读文件，也还能认出每笔结果属于哪次调用。这是过滤、重排历史时值得保留的一条关系。",1],[7,569,"实验 7-9 · 固定 Harness 比较模型","切换模型时固定什么","对比两个模型，若其中一个拿到全量工具说明，另一个只看到检索入口，第一次是否行动就不能单从模型解释。保存实际发出去的声明、预算和输入快照，再谈差异。",4],[5,216,"实验 5-2 · 输出中断后的接续","把半句话和半条命令分开","一段文本可以先显示，半个工具参数一旦送去执行，错误就可能写到环境里。Pi 可以用 partial 保持屏幕更新，动作仍需等整条响应结束。第 4.4 节追踪截断分支。",2],[4,169,"层次化组织与按需加载","工具已经接入，模型为何还看不见","原书在这里提到了 Pi。这个版本的 MCP 扩展区分 codemode、deferred、direct 和 hidden。以 deferred 为例，接入服务之后还要经 tool_search 加载，声明才进入后续请求。可以在下方的原文旁查到具体模式。",1],[4,84,"工具描述与参数","合理的参数也可能越界","在版本更新例子里，文件名是字符串。README.md 和 package.json 都符合这个要求，但用户只让改前者。参数检查能确定调用格式，哪份文件允许改还要由工具或策略决定。",2],[4,253,"感知工具","一次读取要带回多少","如果目标只是核对版本，几十行构建日志可能恰好挤掉目标字段。返回首尾行号与下一页位置，让调用方知道还缺哪一段，比笼统地说“结果太长”更容易接着找。",1],[5,163,"按依赖关系处理故障","并发之前先画依赖","读版本和读说明可以同时发出。修改说明需要两份结果，写后验收又依赖修改。在同一批里并发启动这四个动作，结果消息即便有序，读回操作也可能发生得太早。",3],[5,165,"故障与错误恢复","重试前先问写入有没有发生","一个更新接口超时，两种状态都有可能。请求没发出去时可以补发，已经提交时再发可能重复。先按操作编号查询状态。若结果不可查且操作不可重复，保留证据交给人决定。",3],[10,87,"交接时传什么","两条路径共享了什么","方案甲和方案乙各自保留了一段对话，但可能仍在修改同一份说明文件。交接时记录所依据的版本、目标文件和检查方法。接手者重新核对工作区，才能知道先前的结论是否仍然成立。",6],[3,82,"记忆的层次结构","能恢复会话，能记住用户吗","SessionManager 可以重建某个分支。另起会话仍要记住用户偏好的版本格式，还需要独立的写入条件、作用范围、检索和更新机制。直接把所有旧消息拼起来，会把临时偏好带进无关任务。",5],[2,1044,"实验 2-10 · 上下文压缩策略对比","衡量压缩用哪一个数","把同一段材料从一万字压成一千字，随后在十二轮里反复发送。摘要长度、单次窗口占用、累计输入量是三个量。判断是否越窗只看当前请求，比较总成本还得把每轮用量加起来。",1],[10,460,"验收、取消与恢复","两份确认记录","交接表里写着“已改版本”，存储回执也表明写入一条任务记录。这两件事仍不能证明 README 真的改了。恢复时要分开核对任务记录和目标文件，并辨认哪些步骤能安全重做。",3],[9,186,"将经验写成程序","一条经验应该放在哪里","“发布说明要记得改版本”适合写进技能。若每次发布都必须满足两处版本一致，这条经验还能变成发布前检查。前者影响模型提出什么动作，后者直接决定能否通过验收。",2],[6,219,"事件处理机制","事件频率与屏幕频率","一个工具一秒送来几百个进度事件，用户只关心最新值。显示层可以合并刷新，任务记录仍应保留终止、取消等关键事件。把两种需求放进同一个去重器里，会丢掉排查故障需要的证据。",4],[10,188,"Agent 间的通信与控制","消息送达之后","把 RPC 客户端换成另一个任务调度器。命令被接受后，调度器需要一个能查询最终产物的位置，还得决定超时由谁取消。进程间能通信，只解决了交接中的第一步。",3],[7,187,"验证器","给“修好了”找一个反例","把 README 版本写成常量 1.4.1，第一份样本会通过。只改变输入包版本再跑一次，假修复就露了出来。还要检查原来正确的说明有没有被多余改写。实践四把这两条要求放进同一张结果表。",4]],bm=[[322,"环境中究竟发生了什么","原书从一次外部操作讲起。读 Pi 时，把目光放在两次模型请求之间。先找到真正执行动作的代码，再查结果怎么回到下一次输入。",[1,4,6],1],[592,"哪些输入会在下一轮重复出现","用一条工具返回值做标记，沿消息转换、系统指令、压缩边界追踪。留意当前窗口和累计请求用量的差别，尤其是实验 2-10。",[9,12,19,21],1],[47,"会话历史能否代替用户记忆","原书区分了记忆的写入、组织和使用。Pi 这条路径演示的是分支重建。若让偏好跨项目生效，需要另外设计检索边界。",[17,18],5],[163,"声明、发现和使用工具","原书第 4 章直接谈到 Pi 的按需发现。把工具名从系统消息中移除，然后分开检查运行时的执行表和模型收到的声明。",[12,13,14],2],[115,"修改之后怎样验收","把书中的排序修复换成发布版本更新。只改一个版本字符串也会遇到误改、漏改和过早结束。为每种情况留一条可以复查的记录。",[6,15,16,24],3],[325,"一条消息到达时谁还在工作","用实验 6-2 的中途插话问题区分已在执行的动作、下一轮输入和终端上显示的草稿。Pi 的插话队列有明确的生效时机。",[7,8,11,22],2],[187,"答案正确与任务完成","先写检查函数，再比较两份运行记录。只按最后一段文本评分，很难发现工具从未执行或旁边的文件被改动。",[7,10,24],4],[814,"模型为什么过早结束","原书讨论如何改变模型的行为。这里固定模型，仅在轮末加验收与反馈。两种办法改变的对象不同，Pi 的轮末钩子不会更新模型参数。",[6,16,24],3],[186,"一次失败能留下什么","先保存漏改的最小实例。把经验写进技能可以提醒模型，写成检查程序可以阻止错误通过。用旧任务回归，看修复有没有带来新问题。",[16,21,24],4],[87,"两个执行者如何交接","让一个程序负责改说明，另一个负责验收。双方共享哪些文件、以谁的版本为准、失败后谁能重试，都要在交接之前定下来。Pi 的会话分支可以对照阅读，单独分支不会自动启动第二个 Agent。",[17,20,23],6]];var bu,Bp;function E1(){if(Bp)return bu;Bp=1;function a(S){return S instanceof Map?S.clear=S.delete=S.set=function(){throw new Error("map is read-only")}:S instanceof Set&&(S.add=S.clear=S.delete=function(){throw new Error("set is read-only")}),Object.freeze(S),Object.getOwnPropertyNames(S).forEach(z=>{const $=S[z],fe=typeof $;(fe==="object"||fe==="function")&&!Object.isFrozen($)&&a($)}),S}class r{constructor(z){z.data===void 0&&(z.data={}),this.data=z.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}}function o(S){return S.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function c(S,...z){const $=Object.create(null);for(const fe in S)$[fe]=S[fe];return z.forEach(function(fe){for(const Ke in fe)$[Ke]=fe[Ke]}),$}const f="</span>",h=S=>!!S.scope,y=(S,{prefix:z})=>{if(S.startsWith("language:"))return S.replace("language:","language-");if(S.includes(".")){const $=S.split(".");return[`${z}${$.shift()}`,...$.map((fe,Ke)=>`${fe}${"_".repeat(Ke+1)}`)].join(" ")}return`${z}${S}`};class m{constructor(z,$){this.buffer="",this.classPrefix=$.classPrefix,z.walk(this)}addText(z){this.buffer+=o(z)}openNode(z){if(!h(z))return;const $=y(z.scope,{prefix:this.classPrefix});this.span($)}closeNode(z){h(z)&&(this.buffer+=f)}value(){return this.buffer}span(z){this.buffer+=`<span class="${z}">`}}const p=(S={})=>{const z={children:[]};return Object.assign(z,S),z};class g{constructor(){this.rootNode=p(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(z){this.top.children.push(z)}openNode(z){const $=p({scope:z});this.add($),this.stack.push($)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(z){return this.constructor._walk(z,this.rootNode)}static _walk(z,$){return typeof $=="string"?z.addText($):$.children&&(z.openNode($),$.children.forEach(fe=>this._walk(z,fe)),z.closeNode($)),z}static _collapse(z){typeof z!="string"&&z.children&&(z.children.every($=>typeof $=="string")?z.children=[z.children.join("")]:z.children.forEach($=>{g._collapse($)}))}}class b extends g{constructor(z){super(),this.options=z}addText(z){z!==""&&this.add(z)}startScope(z){this.openNode(z)}endScope(){this.closeNode()}__addSublanguage(z,$){const fe=z.root;$&&(fe.scope=`language:${$}`),this.add(fe)}toHTML(){return new m(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}}function x(S){return S?typeof S=="string"?S:S.source:null}function k(S){return L("(?=",S,")")}function U(S){return L("(?:",S,")*")}function G(S){return L("(?:",S,")?")}function L(...S){return S.map($=>x($)).join("")}function V(S){const z=S[S.length-1];return typeof z=="object"&&z.constructor===Object?(S.splice(S.length-1,1),z):{}}function Oe(...S){return"("+(V(S).capture?"":"?:")+S.map(fe=>x(fe)).join("|")+")"}function ce(S){return new RegExp(S.toString()+"|").exec("").length-1}function te(S,z){const $=S&&S.exec(z);return $&&$.index===0}const Ne=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function Ve(S,{joinWith:z}){let $=0;return S.map(fe=>{$+=1;const Ke=$;let Pe=x(fe),F="";for(;Pe.length>0;){const P=Ne.exec(Pe);if(!P){F+=Pe;break}F+=Pe.substring(0,P.index),Pe=Pe.substring(P.index+P[0].length),P[0][0]==="\\"&&P[1]?F+="\\"+String(Number(P[1])+Ke):(F+=P[0],P[0]==="("&&$++)}return F}).map(fe=>`(${fe})`).join(z)}const Ue=/\b\B/,le="[a-zA-Z]\\w*",se="[a-zA-Z_]\\w*",Me="\\b\\d+(\\.\\d+)?",Ct="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",bt="\\b(0b[01]+)",Xe="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",ge=(S={})=>{const z=/^#![ ]*\//;return S.binary&&(S.begin=L(z,/.*\b/,S.binary,/\b.*/)),c({scope:"meta",begin:z,end:/$/,relevance:0,"on:begin":($,fe)=>{$.index!==0&&fe.ignoreMatch()}},S)},J={begin:"\\\\[\\s\\S]",relevance:0},je={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[J]},R={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[J]},H={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},X=function(S,z,$={}){const fe=c({scope:"comment",begin:S,end:z,contains:[]},$);fe.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});const Ke=Oe("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return fe.contains.push({begin:L(/[ ]+/,"(",Ke,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),fe},be=X("//","$"),Ee=X("/\\*","\\*/"),A=X("#","$"),w={scope:"number",begin:Me,relevance:0},q={scope:"number",begin:Ct,relevance:0},Q={scope:"number",begin:bt,relevance:0},de={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[J,{begin:/\[/,end:/\]/,relevance:0,contains:[J]}]},xe={scope:"title",begin:le,relevance:0},we={scope:"title",begin:se,relevance:0},At={begin:"\\.\\s*"+se,relevance:0};var En=Object.freeze({__proto__:null,APOS_STRING_MODE:je,BACKSLASH_ESCAPE:J,BINARY_NUMBER_MODE:Q,BINARY_NUMBER_RE:bt,COMMENT:X,C_BLOCK_COMMENT_MODE:Ee,C_LINE_COMMENT_MODE:be,C_NUMBER_MODE:q,C_NUMBER_RE:Ct,END_SAME_AS_BEGIN:function(S){return Object.assign(S,{"on:begin":(z,$)=>{$.data._beginMatch=z[1]},"on:end":(z,$)=>{$.data._beginMatch!==z[1]&&$.ignoreMatch()}})},HASH_COMMENT_MODE:A,IDENT_RE:le,MATCH_NOTHING_RE:Ue,METHOD_GUARD:At,NUMBER_MODE:w,NUMBER_RE:Me,PHRASAL_WORDS_MODE:H,QUOTE_STRING_MODE:R,REGEXP_MODE:de,RE_STARTERS_RE:Xe,SHEBANG:ge,TITLE_MODE:xe,UNDERSCORE_IDENT_RE:se,UNDERSCORE_TITLE_MODE:we});function rs(S,z){S.input[S.index-1]==="."&&z.ignoreMatch()}function Ws(S,z){S.className!==void 0&&(S.scope=S.className,delete S.className)}function yr(S,z){z&&S.beginKeywords&&(S.begin="\\b("+S.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",S.__beforeBegin=rs,S.keywords=S.keywords||S.beginKeywords,delete S.beginKeywords,S.relevance===void 0&&(S.relevance=0))}function Rn(S,z){Array.isArray(S.illegal)&&(S.illegal=Oe(...S.illegal))}function ei(S,z){if(S.match){if(S.begin||S.end)throw new Error("begin & end are not supported with match");S.begin=S.match,delete S.match}}function ti(S,z){S.relevance===void 0&&(S.relevance=1)}const so=(S,z)=>{if(!S.beforeMatch)return;if(S.starts)throw new Error("beforeMatch cannot be used with starts");const $=Object.assign({},S);Object.keys(S).forEach(fe=>{delete S[fe]}),S.keywords=$.keywords,S.begin=L($.beforeMatch,k($.begin)),S.starts={relevance:0,contains:[Object.assign($,{endsParent:!0})]},S.relevance=0,delete $.beforeMatch},br=["of","and","for","in","not","or","if","then","parent","list","value"],ni="keyword";function ls(S,z,$=ni){const fe=Object.create(null);return typeof S=="string"?Ke($,S.split(" ")):Array.isArray(S)?Ke($,S):Object.keys(S).forEach(function(Pe){Object.assign(fe,ls(S[Pe],z,Pe))}),fe;function Ke(Pe,F){z&&(F=F.map(P=>P.toLowerCase())),F.forEach(function(P){const oe=P.split("|");fe[oe[0]]=[Pe,ai(oe[0],oe[1])]})}}function ai(S,z){return z?Number(z):io(S)?0:1}function io(S){return br.includes(S.toLowerCase())}const xr={},lt=S=>{console.error(S)},Er=(S,...z)=>{console.log(`WARN: ${S}`,...z)},Mn=(S,z)=>{xr[`${S}/${z}`]||(console.log(`Deprecated as of ${S}. ${z}`),xr[`${S}/${z}`]=!0)},Ra=new Error;function Ma(S,z,{key:$}){let fe=0;const Ke=S[$],Pe={},F={};for(let P=1;P<=z.length;P++)F[P+fe]=Ke[P],Pe[P+fe]=!0,fe+=ce(z[P-1]);S[$]=F,S[$]._emit=Pe,S[$]._multi=!0}function ro(S){if(Array.isArray(S.begin)){if(S.skip||S.excludeBegin||S.returnBegin)throw lt("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),Ra;if(typeof S.beginScope!="object"||S.beginScope===null)throw lt("beginScope must be object"),Ra;Ma(S,S.begin,{key:"beginScope"}),S.begin=Ve(S.begin,{joinWith:""})}}function Sr(S){if(Array.isArray(S.end)){if(S.skip||S.excludeEnd||S.returnEnd)throw lt("skip, excludeEnd, returnEnd not compatible with endScope: {}"),Ra;if(typeof S.endScope!="object"||S.endScope===null)throw lt("endScope must be object"),Ra;Ma(S,S.end,{key:"endScope"}),S.end=Ve(S.end,{joinWith:""})}}function lo(S){S.scope&&typeof S.scope=="object"&&S.scope!==null&&(S.beginScope=S.scope,delete S.scope)}function oo(S){lo(S),typeof S.beginScope=="string"&&(S.beginScope={_wrap:S.beginScope}),typeof S.endScope=="string"&&(S.endScope={_wrap:S.endScope}),ro(S),Sr(S)}function wa(S){function z(F,P){return new RegExp(x(F),"m"+(S.case_insensitive?"i":"")+(S.unicodeRegex?"u":"")+(P?"g":""))}class ${constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(P,oe){oe.position=this.position++,this.matchIndexes[this.matchAt]=oe,this.regexes.push([oe,P]),this.matchAt+=ce(P)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);const P=this.regexes.map(oe=>oe[1]);this.matcherRe=z(Ve(P,{joinWith:"|"}),!0),this.lastIndex=0}exec(P){this.matcherRe.lastIndex=this.lastIndex;const oe=this.matcherRe.exec(P);if(!oe)return null;const ot=oe.findIndex((wn,cs)=>cs>0&&wn!==void 0),et=this.matchIndexes[ot];return oe.splice(0,ot),Object.assign(oe,et)}}class fe{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(P){if(this.multiRegexes[P])return this.multiRegexes[P];const oe=new $;return this.rules.slice(P).forEach(([ot,et])=>oe.addRule(ot,et)),oe.compile(),this.multiRegexes[P]=oe,oe}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(P,oe){this.rules.push([P,oe]),oe.type==="begin"&&this.count++}exec(P){const oe=this.getMatcher(this.regexIndex);oe.lastIndex=this.lastIndex;let ot=oe.exec(P);if(this.resumingScanAtSamePosition()&&!(ot&&ot.index===this.lastIndex)){const et=this.getMatcher(0);et.lastIndex=this.lastIndex+1,ot=et.exec(P)}return ot&&(this.regexIndex+=ot.position+1,this.regexIndex===this.count&&this.considerAll()),ot}}function Ke(F){const P=new fe;return F.contains.forEach(oe=>P.addRule(oe.begin,{rule:oe,type:"begin"})),F.terminatorEnd&&P.addRule(F.terminatorEnd,{type:"end"}),F.illegal&&P.addRule(F.illegal,{type:"illegal"}),P}function Pe(F,P){const oe=F;if(F.isCompiled)return oe;[Ws,ei,oo,so].forEach(et=>et(F,P)),S.compilerExtensions.forEach(et=>et(F,P)),F.__beforeBegin=null,[yr,Rn,ti].forEach(et=>et(F,P)),F.isCompiled=!0;let ot=null;return typeof F.keywords=="object"&&F.keywords.$pattern&&(F.keywords=Object.assign({},F.keywords),ot=F.keywords.$pattern,delete F.keywords.$pattern),ot=ot||/\w+/,F.keywords&&(F.keywords=ls(F.keywords,S.case_insensitive)),oe.keywordPatternRe=z(ot,!0),P&&(F.begin||(F.begin=/\B|\b/),oe.beginRe=z(oe.begin),!F.end&&!F.endsWithParent&&(F.end=/\B|\b/),F.end&&(oe.endRe=z(oe.end)),oe.terminatorEnd=x(oe.end)||"",F.endsWithParent&&P.terminatorEnd&&(oe.terminatorEnd+=(F.end?"|":"")+P.terminatorEnd)),F.illegal&&(oe.illegalRe=z(F.illegal)),F.contains||(F.contains=[]),F.contains=[].concat(...F.contains.map(function(et){return Sn(et==="self"?F:et)})),F.contains.forEach(function(et){Pe(et,oe)}),F.starts&&Pe(F.starts,P),oe.matcher=Ke(oe),oe}if(S.compilerExtensions||(S.compilerExtensions=[]),S.contains&&S.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return S.classNameAliases=c(S.classNameAliases||{}),Pe(S)}function Rt(S){return S?S.endsWithParent||Rt(S.starts):!1}function Sn(S){return S.variants&&!S.cachedVariants&&(S.cachedVariants=S.variants.map(function(z){return c(S,{variants:null},z)})),S.cachedVariants?S.cachedVariants:Rt(S)?c(S,{starts:S.starts?c(S.starts):null}):Object.isFrozen(S)?c(S):S}var Dt="11.11.1";class co extends Error{constructor(z,$){super(z),this.name="HTMLInjectionError",this.html=$}}const si=o,Ar=c,za=Symbol("nomatch"),os=7,Da=function(S){const z=Object.create(null),$=Object.create(null),fe=[];let Ke=!0;const Pe="Could not find the language '{}', did you forget to load/include a language module?",F={disableAutodetect:!0,name:"Plain text",contains:[]};let P={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:b};function oe(B){return P.noHighlightRe.test(B)}function ot(B){let ne=B.className+" ";ne+=B.parentNode?B.parentNode.className:"";const Se=P.languageDetectRe.exec(ne);if(Se){const Le=It(Se[1]);return Le||(Er(Pe.replace("{}",Se[1])),Er("Falling back to no-highlight mode for this block.",B)),Le?Se[1]:"no-highlight"}return ne.split(/\s+/).find(Le=>oe(Le)||It(Le))}function et(B,ne,Se){let Le="",ut="";typeof ne=="object"?(Le=B,Se=ne.ignoreIllegals,ut=ne.language):(Mn("10.7.0","highlight(lang, code, ...args) has been deprecated."),Mn("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),ut=B,Le=ne),Se===void 0&&(Se=!0);const wt={code:Le,language:ut};Ua("before:highlight",wt);const Zt=wt.result?wt.result:wn(wt.language,wt.code,Se);return Zt.code=wt.code,Ua("after:highlight",Zt),Zt}function wn(B,ne,Se,Le){const ut=Object.create(null);function wt(Y,W){return Y.keywords[W]}function Zt(){if(!re.keywords){pt.addText(Be);return}let Y=0;re.keywordPatternRe.lastIndex=0;let W=re.keywordPatternRe.exec(Be),pe="";for(;W;){pe+=Be.substring(Y,W.index);const Te=_t.case_insensitive?W[0].toLowerCase():W[0],nt=wt(re,Te);if(nt){const[ln,ui]=nt;if(pt.addText(pe),pe="",ut[Te]=(ut[Te]||0)+1,ut[Te]<=os&&(sa+=ui),ln.startsWith("_"))pe+=W[0];else{const Cr=_t.classNameAliases[ln]||ln;Kt(W[0],Cr)}}else pe+=W[0];Y=re.keywordPatternRe.lastIndex,W=re.keywordPatternRe.exec(Be)}pe+=Be.substring(Y),pt.addText(pe)}function Bt(){if(Be==="")return;let Y=null;if(typeof re.subLanguage=="string"){if(!z[re.subLanguage]){pt.addText(Be);return}Y=wn(re.subLanguage,Be,!0,kr[re.subLanguage]),kr[re.subLanguage]=Y._top}else Y=us(Be,re.subLanguage.length?re.subLanguage:null);re.relevance>0&&(sa+=Y.relevance),pt.__addSublanguage(Y._emitter,Y.language)}function Ze(){re.subLanguage!=null?Bt():Zt(),Be=""}function Kt(Y,W){Y!==""&&(pt.startScope(W),pt.addText(Y),pt.endScope())}function jr(Y,W){let pe=1;const Te=W.length-1;for(;pe<=Te;){if(!Y._emit[pe]){pe++;continue}const nt=_t.classNameAliases[Y[pe]]||Y[pe],ln=W[pe];nt?Kt(ln,nt):(Be=ln,Zt(),Be=""),pe++}}function ds(Y,W){return Y.scope&&typeof Y.scope=="string"&&pt.openNode(_t.classNameAliases[Y.scope]||Y.scope),Y.beginScope&&(Y.beginScope._wrap?(Kt(Be,_t.classNameAliases[Y.beginScope._wrap]||Y.beginScope._wrap),Be=""):Y.beginScope._multi&&(jr(Y.beginScope,W),Be="")),re=Object.create(Y,{parent:{value:re}}),re}function li(Y,W,pe){let Te=te(Y.endRe,pe);if(Te){if(Y["on:end"]){const nt=new r(Y);Y["on:end"](W,nt),nt.isMatchIgnored&&(Te=!1)}if(Te){for(;Y.endsParent&&Y.parent;)Y=Y.parent;return Y}}if(Y.endsWithParent)return li(Y.parent,W,pe)}function hs(Y){return re.matcher.regexIndex===0?(Be+=Y[0],1):(ia=!0,0)}function uo(Y){const W=Y[0],pe=Y.rule,Te=new r(pe),nt=[pe.__beforeBegin,pe["on:begin"]];for(const ln of nt)if(ln&&(ln(Y,Te),Te.isMatchIgnored))return hs(W);return pe.skip?Be+=W:(pe.excludeBegin&&(Be+=W),Ze(),!pe.returnBegin&&!pe.excludeBegin&&(Be=W)),ds(pe,Y),pe.returnBegin?0:W.length}function Ht(Y){const W=Y[0],pe=ne.substring(Y.index),Te=li(re,Y,pe);if(!Te)return za;const nt=re;re.endScope&&re.endScope._wrap?(Ze(),Kt(W,re.endScope._wrap)):re.endScope&&re.endScope._multi?(Ze(),jr(re.endScope,Y)):nt.skip?Be+=W:(nt.returnEnd||nt.excludeEnd||(Be+=W),Ze(),nt.excludeEnd&&(Be=W));do re.scope&&pt.closeNode(),!re.skip&&!re.subLanguage&&(sa+=re.relevance),re=re.parent;while(re!==Te.parent);return Te.starts&&ds(Te.starts,Y),nt.returnEnd?0:W.length}function oi(){const Y=[];for(let W=re;W!==_t;W=W.parent)W.scope&&Y.unshift(W.scope);Y.forEach(W=>pt.openNode(W))}let La={};function ps(Y,W){const pe=W&&W[0];if(Be+=Y,pe==null)return Ze(),0;if(La.type==="begin"&&W.type==="end"&&La.index===W.index&&pe===""){if(Be+=ne.slice(W.index,W.index+1),!Ke){const Te=new Error(`0 width match regex (${B})`);throw Te.languageName=B,Te.badRule=La.rule,Te}return 1}if(La=W,W.type==="begin")return uo(W);if(W.type==="illegal"&&!Se){const Te=new Error('Illegal lexeme "'+pe+'" for mode "'+(re.scope||"<unnamed>")+'"');throw Te.mode=re,Te}else if(W.type==="end"){const Te=Ht(W);if(Te!==za)return Te}if(W.type==="illegal"&&pe==="")return Be+=`
`,1;if(ci>1e5&&ci>W.index*3)throw new Error("potential infinite loop, way more iterations than matches");return Be+=pe,pe.length}const _t=It(B);if(!_t)throw lt(Pe.replace("{}",B)),new Error('Unknown language: "'+B+'"');const Tr=wa(_t);let ms="",re=Le||Tr;const kr={},pt=new P.__emitter(P);oi();let Be="",sa=0,In=0,ci=0,ia=!1;try{if(_t.__emitTokens)_t.__emitTokens(ne,pt);else{for(re.matcher.considerAll();;){ci++,ia?ia=!1:re.matcher.considerAll(),re.matcher.lastIndex=In;const Y=re.matcher.exec(ne);if(!Y)break;const W=ne.substring(In,Y.index),pe=ps(W,Y);In=Y.index+pe}ps(ne.substring(In))}return pt.finalize(),ms=pt.toHTML(),{language:B,value:ms,relevance:sa,illegal:!1,_emitter:pt,_top:re}}catch(Y){if(Y.message&&Y.message.includes("Illegal"))return{language:B,value:si(ne),illegal:!0,relevance:0,_illegalBy:{message:Y.message,index:In,context:ne.slice(In-100,In+100),mode:Y.mode,resultSoFar:ms},_emitter:pt};if(Ke)return{language:B,value:si(ne),illegal:!1,relevance:0,errorRaised:Y,_emitter:pt,_top:re};throw Y}}function cs(B){const ne={value:si(B),illegal:!1,relevance:0,_top:F,_emitter:new P.__emitter(P)};return ne._emitter.addText(B),ne}function us(B,ne){ne=ne||P.languages||Object.keys(z);const Se=cs(B),Le=ne.filter(It).filter(na).map(Ze=>wn(Ze,B,!1));Le.unshift(Se);const ut=Le.sort((Ze,Kt)=>{if(Ze.relevance!==Kt.relevance)return Kt.relevance-Ze.relevance;if(Ze.language&&Kt.language){if(It(Ze.language).supersetOf===Kt.language)return 1;if(It(Kt.language).supersetOf===Ze.language)return-1}return 0}),[wt,Zt]=ut,Bt=wt;return Bt.secondBest=Zt,Bt}function An(B,ne,Se){const Le=ne&&$[ne]||Se;B.classList.add("hljs"),B.classList.add(`language-${Le}`)}function ct(B){let ne=null;const Se=ot(B);if(oe(Se))return;if(Ua("before:highlightElement",{el:B,language:Se}),B.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",B);return}if(B.children.length>0&&(P.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(B)),P.throwUnescapedHTML))throw new co("One of your code blocks includes unescaped HTML.",B.innerHTML);ne=B;const Le=ne.textContent,ut=Se?et(Le,{language:Se,ignoreIllegals:!0}):us(Le);B.innerHTML=ut.value,B.dataset.highlighted="yes",An(B,Se,ut.language),B.result={language:ut.language,re:ut.relevance,relevance:ut.relevance},ut.secondBest&&(B.secondBest={language:ut.secondBest.language,relevance:ut.secondBest.relevance}),Ua("after:highlightElement",{el:B,result:ut,text:Le})}function Mt(B){P=Ar(P,B)}const ta=()=>{fs(),Mn("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function ii(){fs(),Mn("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let _r=!1;function fs(){function B(){fs()}if(document.readyState==="loading"){_r||window.addEventListener("DOMContentLoaded",B,!1),_r=!0;return}document.querySelectorAll(P.cssSelector).forEach(ct)}function Or(B,ne){let Se=null;try{Se=ne(S)}catch(Le){if(lt("Language definition for '{}' could not be registered.".replace("{}",B)),Ke)lt(Le);else throw Le;Se=F}Se.name||(Se.name=B),z[B]=Se,Se.rawDefinition=ne.bind(null,S),Se.aliases&&zn(Se.aliases,{languageName:B})}function Ia(B){delete z[B];for(const ne of Object.keys($))$[ne]===B&&delete $[ne]}function ri(){return Object.keys(z)}function It(B){return B=(B||"").toLowerCase(),z[B]||z[$[B]]}function zn(B,{languageName:ne}){typeof B=="string"&&(B=[B]),B.forEach(Se=>{$[Se.toLowerCase()]=ne})}function na(B){const ne=It(B);return ne&&!ne.disableAutodetect}function aa(B){B["before:highlightBlock"]&&!B["before:highlightElement"]&&(B["before:highlightElement"]=ne=>{B["before:highlightBlock"](Object.assign({block:ne.el},ne))}),B["after:highlightBlock"]&&!B["after:highlightElement"]&&(B["after:highlightElement"]=ne=>{B["after:highlightBlock"](Object.assign({block:ne.el},ne))})}function ht(B){aa(B),fe.push(B)}function Nr(B){const ne=fe.indexOf(B);ne!==-1&&fe.splice(ne,1)}function Ua(B,ne){const Se=B;fe.forEach(function(Le){Le[Se]&&Le[Se](ne)})}function Dn(B){return Mn("10.7.0","highlightBlock will be removed entirely in v12.0"),Mn("10.7.0","Please use highlightElement now."),ct(B)}Object.assign(S,{highlight:et,highlightAuto:us,highlightAll:fs,highlightElement:ct,highlightBlock:Dn,configure:Mt,initHighlighting:ta,initHighlightingOnLoad:ii,registerLanguage:Or,unregisterLanguage:Ia,listLanguages:ri,getLanguage:It,registerAliases:zn,autoDetection:na,inherit:Ar,addPlugin:ht,removePlugin:Nr}),S.debugMode=function(){Ke=!1},S.safeMode=function(){Ke=!0},S.versionString=Dt,S.regex={concat:L,lookahead:k,either:Oe,optional:G,anyNumberOfTimes:U};for(const B in En)typeof En[B]=="object"&&a(En[B]);return Object.assign(S,En),S},Lt=Da({});return Lt.newInstance=()=>Da({}),bu=Lt,Lt.HighlightJS=Lt,Lt.default=Lt,bu}var S1=E1();const Wl=zv(S1),Xl="[A-Za-z$_][0-9A-Za-z$_]*",xm=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Em=["true","false","null","undefined","NaN","Infinity"],Sm=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Am=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],_m=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Om=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","global"],Nm=[].concat(_m,Sm,Am);function A1(a){const r=a.regex,o=(X,{after:be})=>{const Ee="</"+X[0].slice(1);return X.input.indexOf(Ee,be)!==-1},c=Xl,f={begin:"<>",end:"</>"},h=/<[A-Za-z0-9\\._:-]+\s*\/>/,y={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(X,be)=>{const Ee=X[0].length+X.index,A=X.input[Ee];if(A==="<"||A===","){be.ignoreMatch();return}A===">"&&(o(X,{after:Ee})||be.ignoreMatch());let w;const q=X.input.substring(Ee);if(w=q.match(/^\s*=/)){be.ignoreMatch();return}if((w=q.match(/^\s+extends\s+/))&&w.index===0){be.ignoreMatch();return}}},m={$pattern:Xl,keyword:xm,literal:Em,built_in:Nm,"variable.language":Om},p="[0-9](_?[0-9])*",g=`\\.(${p})`,b="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",x={className:"number",variants:[{begin:`(\\b(${b})((${g})|\\.)?|(${g}))[eE][+-]?(${p})\\b`},{begin:`\\b(${b})\\b((${g})\\b|\\.)?|(${g})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},k={className:"subst",begin:"\\$\\{",end:"\\}",keywords:m,contains:[]},U={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[a.BACKSLASH_ESCAPE,k],subLanguage:"xml"}},G={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[a.BACKSLASH_ESCAPE,k],subLanguage:"css"}},L={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[a.BACKSLASH_ESCAPE,k],subLanguage:"graphql"}},V={className:"string",begin:"`",end:"`",contains:[a.BACKSLASH_ESCAPE,k]},ce={className:"comment",variants:[a.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:c+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),a.C_BLOCK_COMMENT_MODE,a.C_LINE_COMMENT_MODE]},te=[a.APOS_STRING_MODE,a.QUOTE_STRING_MODE,U,G,L,V,{match:/\$\d+/},x];k.contains=te.concat({begin:/\{/,end:/\}/,keywords:m,contains:["self"].concat(te)});const Ne=[].concat(ce,k.contains),Ve=Ne.concat([{begin:/(\s*)\(/,end:/\)/,keywords:m,contains:["self"].concat(Ne)}]),Ue={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:m,contains:Ve},le={variants:[{match:[/class/,/\s+/,c,/\s+/,/extends/,/\s+/,r.concat(c,"(",r.concat(/\./,c),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,c],scope:{1:"keyword",3:"title.class"}}]},se={relevance:0,match:r.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Sm,...Am]}},Me={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},Ct={variants:[{match:[/function/,/\s+/,c,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[Ue],illegal:/%/},bt={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function Xe(X){return r.concat("(?!",X.join("|"),")")}const ge={match:r.concat(/\b/,Xe([..._m,"super","import"].map(X=>`${X}\\s*\\(`)),c,r.lookahead(/\s*\(/)),className:"title.function",relevance:0},J={begin:r.concat(/\./,r.lookahead(r.concat(c,/(?![0-9A-Za-z$_(])/))),end:c,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},je={match:[/get|set/,/\s+/,c,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},Ue]},R="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+a.UNDERSCORE_IDENT_RE+")\\s*=>",H={match:[/const|var|let/,/\s+/,c,/\s*/,/=\s*/,/(async\s*)?/,r.lookahead(R)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[Ue]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:m,exports:{PARAMS_CONTAINS:Ve,CLASS_REFERENCE:se},illegal:/#(?![$_A-z])/,contains:[a.SHEBANG({label:"shebang",binary:"node",relevance:5}),Me,a.APOS_STRING_MODE,a.QUOTE_STRING_MODE,U,G,L,V,ce,{match:/\$\d+/},x,se,{scope:"attr",match:c+r.lookahead(":"),relevance:0},H,{begin:"("+a.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[ce,a.REGEXP_MODE,{className:"function",begin:R,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:a.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:m,contains:Ve}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:f.begin,end:f.end},{match:h},{begin:y.begin,"on:begin":y.isTrulyOpeningTag,end:y.end}],subLanguage:"xml",contains:[{begin:y.begin,end:y.end,skip:!0,contains:["self"]}]}]},Ct,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+a.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[Ue,a.inherit(a.TITLE_MODE,{begin:c,className:"title.function"})]},{match:/\.\.\./,relevance:0},J,{match:"\\$"+c,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[Ue]},ge,bt,le,je,{match:/\$[(.]/}]}}function _1(a){const r=a.regex,o=A1(a),c=Xl,f=["any","void","number","boolean","string","object","never","symbol","bigint","unknown"],h={begin:[/namespace/,/\s+/,a.IDENT_RE],beginScope:{1:"keyword",3:"title.class"}},y={beginKeywords:"interface",end:/\{/,excludeEnd:!0,keywords:{keyword:"interface extends",built_in:f},contains:[o.exports.CLASS_REFERENCE]},m={className:"meta",relevance:10,begin:/^\s*['"]use strict['"]/},p=["type","interface","public","private","protected","implements","declare","abstract","readonly","enum","override","satisfies"],g={$pattern:Xl,keyword:xm.concat(p),literal:Em,built_in:Nm.concat(f),"variable.language":Om},b={className:"meta",begin:"@"+c},x=(L,V,Oe)=>{const ce=L.contains.findIndex(te=>te.label===V);if(ce===-1)throw new Error("can not find mode to replace");L.contains.splice(ce,1,Oe)};Object.assign(o.keywords,g),o.exports.PARAMS_CONTAINS.push(b);const k=o.contains.find(L=>L.scope==="attr"),U=Object.assign({},k,{match:r.concat(c,r.lookahead(/\s*\?:/))});o.exports.PARAMS_CONTAINS.push([o.exports.CLASS_REFERENCE,k,U]),o.contains=o.contains.concat([b,h,y,U]),x(o,"shebang",a.SHEBANG()),x(o,"use_strict",m);const G=o.contains.find(L=>L.label==="func.def");return G.relevance=0,Object.assign(o,{name:"TypeScript",aliases:["ts","tsx","mts","cts"]}),o}function hr({children:a,outline:r}){const{prefs:o}=rn(),[c,f]=Z.useState(0);return Z.useEffect(()=>{const h=()=>f(Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))),y=new ResizeObserver(h);return y.observe(document.body),window.addEventListener("scroll",h,{passive:!0}),h(),()=>{y.disconnect(),window.removeEventListener("scroll",h)}},[]),u.jsxs("div",{className:"reading",children:[u.jsx("div",{className:"page-meter",children:u.jsx("div",{style:{width:c*100+"%"}})}),u.jsxs("div",{className:"article-grid",children:[u.jsx("article",{className:o.sans?"sans":"",style:{fontSize:18+o.size+"px",lineHeight:o.leading||1.96},children:a}),r]}),c>.12&&u.jsx("button",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"icon go-up",title:"回到页首",children:u.jsx(dy,{})})]})}function pr({titles:a,children:r}){const[o,c]=Z.useState(0),[f,h]=Z.useState(!1);Z.useEffect(()=>{const m=()=>{const p=Array.from(document.querySelectorAll("article .anchor"));c(window.innerHeight+scrollY>=document.documentElement.scrollHeight-4?p.length-1:Math.max(p.findLastIndex(g=>g.getBoundingClientRect().top<147),0))};return window.addEventListener("scroll",m,{passive:!0}),m(),()=>window.removeEventListener("scroll",m)},[]);const y=a.map((m,p)=>u.jsx("button",{className:o===p?"current":"",onClick:()=>{h(!1),document.getElementById("sec"+p)?.scrollIntoView({behavior:"smooth"})},children:m},p));return u.jsxs(u.Fragment,{children:[u.jsxs("aside",{className:"page-links",children:[u.jsx("strong",{children:"本页目录"}),u.jsx("div",{className:"outline-links",children:y}),r]}),u.jsx("button",{className:"outline-trigger icon",title:"本页目录",onClick:()=>h(!f),children:u.jsx(Cy,{})}),f&&u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"outline-shade",onClick:()=>h(!1)}),u.jsxs("div",{className:"outline-mobile",children:[u.jsx("button",{title:"关闭本页目录",className:"icon",onClick:()=>h(!1),children:u.jsx(Uu,{})}),u.jsx("strong",{children:"本页目录"}),u.jsx("div",{className:"outline-links",children:y}),r]})]})]})}function mr({ch:a,line:r,title:o}){return u.jsxs("div",{className:"book-note",children:[u.jsx("strong",{children:"对照阅读"}),u.jsxs("a",{className:"book-citation",title:"查看李博杰《"+Hu+"》原文",target:"_blank",rel:"noreferrer",href:Js(a,r),children:[u.jsx("div",{className:"book-cover","aria-hidden":"true",children:u.jsxs("b",{children:["深入理解",u.jsx("br",{}),"AI Agent"]})}),u.jsxs("div",{children:[u.jsx("b",{children:"深入理解 AI Agent"}),u.jsx("small",{children:"李博杰　著"})]})]}),u.jsxs("a",{className:"cite-title",href:Js(a,r),target:"_blank",rel:"noreferrer",children:["第 ",a," 章　",o," ",u.jsx(sr,{})]})]})}function qu({href:a,label:r}){return u.jsxs("a",{className:"next-leaf",href:a,children:[u.jsx("small",{children:"下一节"}),u.jsx("b",{children:r}),u.jsx(Et,{})]})}function O1({hide:a,hidden:r}){const{prefs:o,update:c}=rn();return u.jsx(ao,{children:u.jsxs("div",{className:"typeset",children:[u.jsx("h2",{children:"阅读设置"}),u.jsxs("section",{children:[u.jsx("b",{children:"正文字体"}),u.jsx("div",{children:["宋体","黑体"].map((f,h)=>u.jsx("button",{"aria-pressed":!!o.sans==!!h,onClick:()=>c({sans:!!h}),children:f},h))})]}),u.jsxs("section",{children:[u.jsx("b",{children:"字号"}),u.jsxs("div",{children:[u.jsx("button",{title:"缩小字号",disabled:o.size<=-3,onClick:()=>c({size:o.size-1}),children:u.jsx(Dy,{})}),u.jsx("span",{children:18+o.size}),u.jsx("button",{title:"增大字号",disabled:o.size>=6,onClick:()=>c({size:o.size+1}),children:u.jsx($y,{})})]})]}),u.jsxs("section",{children:[u.jsx("b",{children:"行距"}),u.jsx("div",{children:[1.7,1.96,2.25].map((f,h)=>u.jsx("button",{"aria-pressed":(o.leading||1.96)===f,onClick:()=>c({leading:f}),children:["紧凑","标准","宽松"][h]},h))})]}),u.jsxs("section",{children:[u.jsx("b",{children:"纸张"}),u.jsx("div",{children:["原色","纯白","夜间"].map((f,h)=>u.jsx("button",{"aria-pressed":(o.dark?2:o.white?1:0)===h,onClick:()=>c({dark:h===2,white:h===1}),children:f},h))})]}),u.jsxs("section",{className:"visibility",children:[u.jsx("b",{children:"专注阅读"}),u.jsx("div",{children:u.jsxs("button",{onClick:()=>a(!r),"aria-pressed":r,children:[r?u.jsx(gm,{}):u.jsx(mm,{}),r?"显示侧栏":"隐藏侧栏"]})})]}),u.jsx("p",{style:{fontFamily:o.sans?"var(--sans)":"var(--serif)",fontSize:18+o.size+"px",lineHeight:o.leading||1.96},children:"模型只收到眼前这一轮的消息。上一轮读到的那行文字，需要有人保存下来。"}),u.jsx("button",{onClick:()=>{c({size:0,sans:!1,white:!1,leading:1.96,dark:!1}),a(!1)},children:"恢复默认"})]})})}const ka=[{title:"读到的版本号",chapter:1,line:182,book:"实验 1-1　上下文的关键作用",ref:["loop",397,406],section:"C",lesson:9,question:"工具读到了版本号，模型也一定能读到吗？",explain:"清单里写着 1.4.1。第一次请求只提供任务和 read 工具，第二次请求才可能带上版本号。对照组替换掉工具结果里的正文，留下原有的角色和调用 ID。两组都执行一次 read。",options:["保留结果原文","隐去结果正文"],expect:["第二轮请求中能查到 r1 和版本号。把“请求”与“原始历史”并排核对，两处的工具内容一致。","历史中仍能找到 1.4.1，第二轮请求只剩“内容已省略”。脚本模型约定在此处报告缺少信息。在真实模型上，还需要统计它猜测或追问的频率。"],change:"下载后把运行入口的目标版本换成 7.3.9。只改变清单，观察第二轮输入和答案是否一起改变。"},{title:"一次越界的写入",chapter:5,line:428,book:"用程序落实业务约束",ref:["loop",734,764],section:"C",lesson:13,question:"合法的参数，为什么仍然要拦下来？",explain:"同一个 write 工具能接收两种文件名。模型固定请求修改 package.json，用户只授权改 README。对照两次执行，检查清单是否被改动、write 实际调用了几次，以及错误怎样回到下一轮。",options:["只允许写 README","撤去写入限制"],expect:["beforeToolCall 把这次调用变成失败结果。日志里有 tool_execution_start，写入计数却为零。开始处理一次请求，和工具函数真正运行，是两件事。","同一个请求通过参数检查，发布清单被改成 0.0.0。实验在每次运行前重建内存文件，刷新页面也不会改变真实项目。"],change:"把脚本请求的 path 换成 README.md，text 改成两行说明。比较“写入获准”和“内容正确”分别需要哪一种检查。"},{title:"写完以后再验收",chapter:5,line:115,book:"Coding Agent 的验收基线",ref:["loop",295,323],section:"B",lesson:6,question:"第二行的旧版本号也被改了。程序能发现并纠正这处误改吗？",explain:"第一次写入有意使用全文替换。模型答复完成后，finishTurn 重新读内存文件，独立核对其余行。发现差异时，prepareNextTurn 可以送入一条带期望值的诊断。预算最多五次请求。",options:["验收并反馈","只看助手回复","续跑但不给诊断","只给三轮预算"],expect:["第 3 轮助手已经报告完成，验收却发现误改。第 4 轮收到诊断，w2 修复了说明，最后一轮结束。两次写入和每次写后的内容都能在下方查到。","第 3 轮结束，第二行仍写着新版本。页面底部的独立检查始终执行，因而能揭示“已完成”和真实文件之间的差异。","第 4、5 轮没有收到新的证据，脚本继续回答已完成。把轮数调大，解决不了缺少诊断的问题。","到第 3 轮，预算检查优先结束运行。最终检查仍会指出误改。即使前面步骤都能重试，也要给回读和修订留下预算。"],change:"让检查器只比第一行，然后保持模型脚本不变。先预测哪个错误将被漏掉，再用最后的文件内容复核。"},{title:"给修复做回归测试",chapter:7,line:187,book:"独立验证与回归样本",ref:["test",430,451],section:"D",lesson:24,question:"第一份样本通过以后，还应换哪些输入？",explain:"三份样本分别检查正常升级、不同的目标版本、已经同步的文档。程序独立检查首行、历史说明、清单原文和多余写入。逐份查看，找到最早出现差异的动作。",options:["按清单改首行","写死 1.4.1","全文替换"],expect:["三份样本全部通过，第三份没有多余写入。这只说明三个已知条件成立。若文件没有首行或出现多种版本格式，还需要新的样本。","第一份恰好通过。第二份目标为 7.3.9，固定答案失效。第三份内容虽正确，却多了一次写入。","第一份改坏历史说明。第二份原版本是 7.3.8，与历史说明中的 1.4.0 不同，因此碰巧通过。第三份仍有多余写入。"],change:"再加一份历史说明中出现两次旧版本的样本。把 inspect 中的全文比较改成只检查最后一行，比较两种检查能抓到哪些问题。"},{title:"图书馆的借阅规则",chapter:3,line:625,book:"实验 3-8　单次与多轮检索",ref:["loop",267,286],section:"E",lesson:9,question:"《山谷图册》能借几天？",explain:"书目 B17 只给出所属类别和规则编号。另有两份借阅规则，一份允许借 30 天，另一份只许借 7 天。第二次查询用哪个编号，决定了这份答复有没有根据。这里用精确查表代替全文检索，单独考察能否沿线索继续查。",options:["按书目补查","只查一次","套用普通规则"],expect:["第一轮查到规则编号 R3，第二轮查出 7 天，第三轮才给出答案。对照前两条 toolResult，能从书名一路追到依据。","第一轮返回了图书类别。只从这条记录，没法推出借期。把回答标为未知，比编一个天数更便于后来补查。","R1 确实规定 30 天。程序也确实查过两次。错在第二次请求，它没有沿用书目指定的规则编号。"],change:"把书目的 rule 改为 R1。再次运行，检查回答和证据编号是否一起变化。"},{title:"校样交给下一个人",chapter:10,line:87,book:"交接时传什么，以哪份记录为准",ref:["loop",119,134],section:"F",lesson:17,question:"昨天通过的校样，今天还能直接用吗？",explain:"审校者和接收者分别启动一次 Pi 循环。第一人核对第 2 版标题，随后环境可能换成第 3 版。第二人只收到交接意见，必须自行读回当前版本。比较带编号的意见和一句简单的“通过”。",options:["注明版本，校样已改","只传“通过”","注明版本，校样未改"],expect:["两次运行都有独立历史。接收者读到第 3 版，对不上审校意见中的 v2，要求重新审校。文件变化由实验环境注入，所以工具写入计数仍为零。","两个人都完成了各自的读取，接收者却沿用了过期的审校意见。在第二次运行的首条用户消息中，可以检查究竟漏传了什么。","审校意见与当前版本一致，接收者可以采用。真实系统还要在最终提交时校验版本，以免检查结束后又有人换稿。"],change:"把版本号保持在 2，改为另一篇文章 D8。若接收者只比较版本号，它能否认出交错的稿件？"}];Wl.registerLanguage("ts",_1);const Yl=new Map;function jm(a){if(!Yl.has(a)){const r=window.piOffline?.[a],o=r?Promise.resolve(r):fetch("./source/"+a+".txt").then(c=>{if(!c.ok)throw Error();return c.text()});Yl.set(a,o.then(c=>c.trimEnd().split(/\r?\n/)))}return Yl.get(a)}function N1(a){const[r,o]=Z.useState();return Z.useEffect(()=>{let c=!0;return jm(a).then(f=>{c&&o({key:a,lines:f})}).catch(()=>{Yl.delete(a),c&&o({key:a,lines:[]})}),()=>{c=!1}},[a]),r?.key===a?r.lines:void 0}function is({range:a,full:r=!1}){const[o,c,f]=a,h=N1(o),{open:y}=rn(),[m,p]=Z.useState(!1),[g,b]=Z.useState(()=>window.innerWidth<760||!r),[x,k]=Z.useState(c),[U,G]=Z.useState(""),L=U?h?.flatMap((se,Me)=>se.toLowerCase().includes(U.toLowerCase())?[Me+1]:[])||[]:[],V=()=>k(L.find(se=>se>x)||L[0]||x),Oe=()=>k(L.findLast(se=>se<x)||L.at(-1)||x),ce=r?Math.max(1,x-55):c,te=r?Math.min(h?.length||0,x+95):f,Ne=h?.slice(ce-1,te)||[],Ve=Z.useRef(null),Ue=Math.min(...Ne.filter(se=>se.trim()).map(se=>se.length-se.trimStart().length));Z.useEffect(()=>{const se=Ve.current,Me=se?.querySelector('[data-current="true"]');r&&se&&Me&&(se.scrollTop=Me.offsetTop-60,se.scrollLeft=0)},[x,h,r,g]);async function le(){try{await navigator.clipboard.writeText(Ne.join(`
`)),p(!0),setTimeout(()=>p(!1),1500)}catch{const se=document.createRange();se.selectNodeContents(Ve.current),window.getSelection()?.removeAllRanges(),window.getSelection()?.addRange(se)}}return u.jsxs("div",{className:"code",children:[u.jsxs("div",{className:"code-header",children:[u.jsx(ir,{}),u.jsx("b",{title:We.files[o],children:r?We.files[o]:We.files[o].split("/").pop()}),u.jsxs("span",{children:["L",c,"–",f]}),u.jsx("button",{className:"icon",title:"自动换行","aria-pressed":g,onClick:()=>b(!g),children:u.jsx(n1,{})}),u.jsx("button",{className:"icon",title:m?"已复制":"复制代码",onClick:le,children:m?u.jsx(Ks,{}):u.jsx(Sy,{})}),!r&&u.jsx("button",{className:"icon",title:"展开源码上下文",onClick:()=>y(a),children:u.jsx(hm,{})}),u.jsx("a",{className:"icon",href:x1(a),title:"在 GitHub 打开",target:"_blank",rel:"noreferrer",children:u.jsx(dm,{})})]}),r&&u.jsxs("div",{className:"code-control",children:[u.jsx("input",{type:"search",placeholder:"文件内查找",value:U,onChange:se=>G(se.target.value),onKeyDown:se=>{se.key==="Enter"&&V()}}),u.jsx("small",{children:U?L.length+" 处":""}),u.jsx("button",{className:"icon",disabled:!L.length,onClick:Oe,title:"上一处",children:u.jsx(wu,{})}),u.jsx("button",{className:"icon",disabled:!L.length,onClick:V,title:"下一处",children:u.jsx(Et,{})}),u.jsxs("form",{onSubmit:se=>{se.preventDefault(),k(Number(new FormData(se.currentTarget).get("line")))},children:[u.jsxs("label",{children:["行号 ",u.jsx("input",{type:"number",name:"line",required:!0,min:1,max:h?.length||1,placeholder:String(x)})]}),u.jsx("button",{children:"跳转"})]})]}),h?h.length?u.jsx("pre",{ref:Ve,className:g?"wrapped":"",tabIndex:0,children:Ne.map((se,Me)=>u.jsx("div",{"data-line":Me+ce,"data-current":Me+ce===x,className:r&&(Me+ce>=c&&Me+ce<=f||L.includes(Me+ce))?"focus-line":"",children:u.jsx("code",{dangerouslySetInnerHTML:{__html:Wl.highlight(se.slice(r?0:Ue),{language:"ts"}).value||" "}})},ce+Me))}):u.jsx("div",{className:"loading",children:"读取失败，可通过右上角链接查看 GitHub 原文。"}):u.jsx("div",{className:"loading",children:"正在读取本地源码…"}),r&&u.jsxs("div",{className:"code-bottom",children:[u.jsx("button",{disabled:ce<=1,onClick:()=>k(Math.max(1,ce-50)),children:"前一段"}),u.jsxs("span",{children:[ce," – ",te," / ",h?.length||0," 行"]}),u.jsx("button",{disabled:te>=(h?.length||0),onClick:()=>k(te+1),children:"后一段"})]})]})}function j1({range:a}){return u.jsx(ao,{wide:!0,children:u.jsx(is,{range:a,full:!0})})}function ts({text:a}){const r=a.split(/(\^[^^]+\^)/g);return u.jsx(u.Fragment,{children:r.map((o,c)=>o.startsWith("^")?u.jsx("code",{children:o.slice(1,-1)},c):o)})}function T1({id:a}){const{prefs:r,update:o,open:c,persisted:f}=rn(),h=at[a-1],y=lr(a),m=r.saved.includes(a),p=r.done.includes(a),g=rr[r.route],b=g.list.indexOf(a),x=b>=0,k=x?g.list[b-1]:a-1,U=x?g.list[b+1]:a===24?0:a+1,[G,L,V,Oe]=h.quiz,ce=r.answers[a],te=r.notes[a],[Ne,Ve]=Z.useState(!!te),Ue=Wn.filter(J=>J[3]===a),[le,se,Me,Ct,bt,Xe]=ym[a-1],ge=[...h.steps.map(J=>J[0]),Ct,"练习与笔记"];return u.jsxs(hr,{outline:u.jsxs(pr,{titles:ge,children:[u.jsx(mr,{ch:le,line:se,title:Me}),u.jsxs("a",{className:"margin-link",href:"#/practice/"+Xe,children:[u.jsx(Cn,{}),"实验 ",Xe,"　",ka[Xe-1].title]}),Ue.length>0&&u.jsxs("div",{className:"related",children:[u.jsx("strong",{children:"相关术语"}),Ue.map(J=>u.jsxs("a",{href:"#/terms/"+Wn.indexOf(J),children:[J[0],u.jsx(sr,{})]},J[0]))]})]}),children:[u.jsxs("div",{className:"folio",children:[u.jsxs("a",{href:"#/",children:["第","一二三四五六"[y],"章　",Lu[y][0]]}),u.jsx("em",{}),Qt(a)," 节"]}),u.jsxs("div",{className:"article-head",children:[u.jsx("h1",{children:h.title}),u.jsx("button",{className:"icon",title:m?"取消收藏":"收藏章节","aria-pressed":m,onClick:()=>o({saved:Jl(r.saved,a)}),children:u.jsx(zu,{fill:m?"currentColor":"none"})})]}),u.jsxs("div",{className:"byline",children:[u.jsx(yy,{}),Bu(a)," 分钟",u.jsx("i",{}),u.jsxs("a",{href:We.repo+"/tree/"+We.commit,target:"_blank",rel:"noreferrer",children:["Pi · ",We.commit.slice(0,8)," ",u.jsx(sr,{})]}),u.jsx("i",{}),u.jsxs("button",{onClick:()=>c("routes"),children:[u.jsx(Fl,{}),x?g.name:"切换路线"]})]}),u.jsx("p",{className:"lead",children:u.jsx(ts,{text:h.lead})}),(a<=2||r.route===0)&&u.jsxs("details",{className:"primer",children:[u.jsx("summary",{children:"第一次读 TypeScript？展开语法速查"}),u.jsxs("p",{children:[u.jsx("code",{children:"interface"})," 描述一个对象需要哪些字段。",u.jsx("code",{children:"id: string"})," 表示编号是字符串，",u.jsx("code",{children:"items: Message[]"})," 表示消息数组，",u.jsx("code",{children:"label?"})," 表示字段可省略。"]}),u.jsxs("p",{children:[u.jsx("code",{children:"A | B"})," 表示两种类型均可接受。检查 ",u.jsx("code",{children:"message.role"})," 后，就能确定接下来适用哪组字段。"]}),u.jsxs("p",{children:[u.jsx("code",{children:"async"})," 函数返回 Promise。",u.jsx("code",{children:"await"})," 暂停当前函数，等结果准备好再继续。",u.jsx("code",{children:"for await"})," 按顺序等待并处理一串异步到达的数据。"]}),u.jsxs("p",{children:[u.jsx("code",{children:"hook?.()"})," 只在钩子存在时调用。",u.jsx("code",{children:"a ?? b"})," 表示 a 为 null 或 undefined 时使用 b。",u.jsx("code",{children:"[...a, ...b]"})," 把两个数组的元素依次放入一个新数组。"]}),u.jsx("p",{children:"试着先圈出函数的参数和返回值，再找第一个 await 和提前 return 的条件。读完一次正常执行后，再跟进失败分支。"})]}),h.steps.map(([J,je,R,H],X)=>u.jsxs("section",{children:[u.jsx("h2",{className:"anchor",id:"sec"+X,children:J}),u.jsx("p",{children:u.jsx(ts,{text:je})}),u.jsx(is,{range:R}),u.jsx("p",{children:u.jsx(ts,{text:H})})]},J)),a===24&&u.jsxs("a",{className:"primary",href:window.piOffline?"data:text/plain;charset=utf-8,"+encodeURIComponent(window.piOffline.mini):"./examples/mini-agent.mjs",download:"mini-agent.mjs",children:[u.jsx(Ky,{}),"下载示例 · mini-agent.mjs"]}),u.jsx("p",{children:u.jsx(ts,{text:h.deep})}),u.jsx("h2",{className:"anchor",id:"sec"+(ge.length-2),children:Ct}),u.jsx("p",{children:bt}),u.jsxs("div",{className:"further",children:[u.jsxs("a",{href:Js(le,se),target:"_blank",rel:"noreferrer",children:[u.jsx(dm,{}),"原书第 ",le," 章　",Me]}),u.jsxs("a",{href:"#/practice/"+Xe,children:[u.jsx(Cn,{}),"实践 ",Xe,"　",ka[Xe-1].title,u.jsx(Et,{})]}),h.lab!==void 0&&u.jsxs("a",{href:"#/lab/"+h.lab,children:[u.jsx(ir,{}),"演示　",Qs[h.lab],u.jsx(Et,{})]})]}),u.jsx("h2",{className:"anchor",id:"sec"+(ge.length-1),children:"练习与笔记"}),u.jsx("p",{children:u.jsx(ts,{text:h.task})}),u.jsxs("details",{children:[u.jsx("summary",{children:"参考解法"}),u.jsx("p",{children:u.jsx(ts,{text:h.solution})})]}),u.jsx("h3",{children:"自测"}),u.jsx("p",{children:G}),u.jsx("div",{className:"answers",children:L.map((J,je)=>u.jsxs("button",{onClick:()=>o({answers:{...r.answers,[a]:je}}),className:ce===je?je===V?"right":"wrong":"",children:[u.jsx("b",{children:"ABC"[je]}),J]},je))}),ce!==void 0&&u.jsxs("p",{role:"status",className:"feedback",children:[ce===V?"正确。":"这项不符合源码。",u.jsx(ts,{text:Oe})]}),u.jsxs("div",{className:"note",children:[u.jsxs("button",{onClick:()=>Ve(!Ne),children:[u.jsx(pm,{}),"读书笔记",te&&u.jsx("small",{children:f?"已保存到本机":"仅当前页面有效"})]}),Ne&&u.jsx("textarea",{"aria-label":"读书笔记",rows:4,placeholder:"写下你的理解或待验证的问题…",value:te||"",onChange:J=>{const je={...r.notes};J.target.value?je[a]=J.target.value:delete je[a],o({notes:je})}})]}),u.jsx("div",{className:"chapter-foot",children:u.jsxs("button",{className:p?"secondary":"primary","aria-pressed":p,onClick:()=>o({done:Jl(r.done,a)}),children:[u.jsx(Ks,{}),p?"已完成 · 撤销":"标记为已学完"]})}),u.jsxs("div",{className:"turn-page",children:[u.jsxs("a",{href:k?kt(k):"#/",children:[u.jsxs("small",{children:[u.jsx(wu,{}),k?"上一节":"返回"]}),k?at[k-1].title:"导读"]}),u.jsxs("a",{href:U?kt(U):"#/progress",children:[u.jsxs("small",{children:[U?"下一节":"读完本路线",u.jsx(Et,{})]}),U?at[U-1].title:"查看进度"]})]})]})}const k1=[["coding-agent","应用层","命令行、运行模式、会话和扩展，把通用 Agent 组合成编码助手。"],["agent","执行层","驱动多轮请求、工具调度、消息队列和状态更新。在 test 中可找到可复现的例子。"],["ai","模型层","定义消息、模型接口和异步流，为各服务商提供统一入口。"],["tui","界面层","把组件输出转换为终端上的变化行。"],["durable","持久化运行时","独立的持久化会话和任务运行时。可与 CLI 的 SessionManager 对照阅读。"]];function C1({file:a}){const{open:r}=rn(),o=Object.keys(We.files),c=o.includes(a)?a:"loop",[f,h]=Z.useState(null),y=at.flatMap((p,g)=>p.steps.filter(b=>b[2][0]===c).map(b=>({ref:b[2],title:b[0],id:g+1}))),m=f?.[0]===c?f:y[0]?.ref||[c,1,1];return u.jsxs("div",{className:"inner",children:[u.jsx("h1",{children:"源码索引"}),u.jsxs("p",{children:["从包到文件，再定位到章节引用。已收录 ",o.length," 个原始文件，基于 ",u.jsxs("a",{className:"blue",href:We.repo+"/tree/"+We.commit,target:"_blank",rel:"noreferrer",children:[We.commit.slice(0,8)," ↗"]}),"。"]}),u.jsxs("div",{className:"map-layout",children:[u.jsx("div",{className:"packages",children:k1.map(([p,g,b])=>{const x=o.filter(k=>We.files[k].startsWith(p+"/"));return u.jsxs("details",{open:x.includes(c),children:[u.jsxs("summary",{children:[p," ",u.jsx("small",{children:g})]}),u.jsx("p",{children:b}),x.map(k=>u.jsxs("a",{className:k===c?"selected":"",href:"#/map/"+k,title:We.files[k],onClick:()=>h(null),children:[u.jsx(ir,{}),We.files[k].split("/").pop()]},k))]},p+c)})}),u.jsxs("div",{className:"map-display",children:[u.jsx("div",{className:"source-jumps",children:y.map(({ref:p,title:g,id:b})=>u.jsxs("button",{"aria-pressed":p===m,onClick:()=>h(p),children:["L",p[1]," · ",g]},g+b))}),u.jsx(is,{range:m,full:!0},m.join()),u.jsxs("div",{className:"source-summary",children:[u.jsxs("button",{onClick:()=>r(m),children:[u.jsx(hm,{}),"放大阅读"]}),y.filter(p=>p.ref===m).map(({id:p})=>u.jsxs("a",{href:kt(p),children:["回到 ",Qt(p)," ",at[p-1].title," ",u.jsx(Et,{})]},p))]})]})]}),u.jsxs("details",{className:"extras",children:[u.jsx("summary",{children:"继续探索仓库里的其他模块"}),u.jsx("p",{children:"本书聚焦 Coding Agent 的运行路径。以下是可以继续对照的独立目录。"}),["chord","telemetry","codemode","env","evals","mcp","schema"].map(p=>u.jsxs("a",{className:"blue",href:We.repo+"/tree/"+We.commit+"/packages/"+p,target:"_blank",rel:"noreferrer",children:[p," ↗　"]},p))]})]})}function R1({term:a}){const[r,o]=Z.useState(""),c=Wn.filter(f=>f.join(" ").toLowerCase().includes(r.trim().toLowerCase())).sort((f,h)=>f[0].localeCompare(h[0]));return a&&Wn[+a]&&c.unshift(...c.splice(c.indexOf(Wn[+a]),c.includes(Wn[+a])?1:0)),u.jsxs("div",{className:"inner",children:[u.jsx("h1",{children:"术语表"}),u.jsxs("p",{children:["共 ",Wn.length," 个词条。点击节号可回到相关代码。"]}),u.jsxs("div",{className:"filter",children:[u.jsx(Iu,{}),u.jsx("input",{"aria-label":"筛选术语",placeholder:"按中文或英文筛选…",value:r,onChange:f=>o(f.target.value)})]}),u.jsxs("div",{className:"definitions",children:[c.map(([f,h,y,m])=>u.jsxs("section",{className:a&&f===Wn[+a]?.[0]?"highlight":"",children:[u.jsxs("h3",{children:[f," ",u.jsx("span",{children:h})]}),u.jsx("p",{children:y}),u.jsxs("a",{href:kt(m),children:[Qt(m)," ",at[m-1].title,u.jsx(Et,{})]})]},f)),!c.length&&u.jsx("p",{children:"没有找到匹配的术语。"})]})]})}const Tm=`当前版本 1.4.0
从 1.4.0 升级时请先备份。`,km="1.4.1";function M1(a){const r=a.at(-1);if(r.role==="user")return{tool:"read"};if(r.role==="feedback"){const o=r.actual.split(`
`);return o[1]=r.expectedLine,{tool:"write",text:o.join(`
`)}}return r.name==="read"?{tool:"write",text:r.value.replaceAll("1.4.0",km)}:{answer:"已完成"}}function w1(){let a=Tm;return{read:()=>a,write:r=>{if(typeof r!="string")throw Error("缺少正文");return a=r,"已写入"}}}function Hp(a){const r=Tm.split(`
`)[1],o="当前版本 "+km+`
`+r;return a===o?null:{role:"feedback",actual:a,expectedLine:r}}function z1(a=4){const r=w1(),o=[{role:"user",text:"更新说明的首行版本"}];for(let f=1;f<=5;f++){const h=M1(o);if(o.push({role:"assistant",...h}),a===1)break;if(h.tool){const m=r[h.tool](h.text);o.push({role:"toolResult",name:h.tool,value:m});continue}if(a===2)break;const y=Hp(r.read());if(!y||(o.push(y),a===3))break}const c=r.read();return{history:o,actual:c,passed:Hp(c)===null}}const qp=`// 最小教学实现。node harness.mjs 1 或 2、3、4
const initial = '当前版本 1.4.0\\n从 1.4.0 升级时请先备份。'
const target = '1.4.1'

// 第一段。用固定的决策函数代替远程模型。
function decide(messages) {
  const last = messages.at(-1)
  if (last.role === 'user') return {tool:'read'}
  if (last.role === 'feedback') {
    const lines = last.actual.split('\\n')
    lines[1] = last.expectedLine
    return {tool:'write', text:lines.join('\\n')}
  }
  if (last.name === 'read') {
    // 故意犯一次错误，观察谁能发现它。
    return {tool:'write', text:last.value.replaceAll('1.4.0', target)}
  }
  return {answer:'已完成'}
}

// 第二段。操作的范围仅限内存中的一份说明文件。
function environment() {
  let text = initial
  return {
    read: () => text,
    write: value => {
      if (typeof value !== 'string') throw Error('缺少正文')
      text = value
      return '已写入'
    }
  }
}

// 第三段。只检查这个两行样例的规则。
function verify(actual) {
  const expectedLine = initial.split('\\n')[1]
  const expected = '当前版本 ' + target + '\\n' + expectedLine
  if (actual === expected) return null
  return {role:'feedback', actual, expectedLine}
}

// 第四段。stage 决定运行到哪一步。
export function run(stage = 4) {
  const file = environment()
  const history = [{role:'user', text:'更新说明的首行版本'}]
  for (let step = 1; step <= 5; step++) {
    const action = decide(history)
    history.push({role:'assistant', ...action})
    if (stage === 1) break
    if (action.tool) {
      const value = file[action.tool](action.text)
      history.push({role:'toolResult', name:action.tool, value})
      continue
    }
    if (stage === 2) break
    const problem = verify(file.read())
    if (!problem) break
    history.push(problem)
    if (stage === 3) break
  }
  const actual = file.read()
  return {history, actual, passed:verify(actual) === null}
}
`,Yp=[["提出动作","先只写 decide。输入一条用户消息，输出一个动作对象。此时没有执行读取，文件一字未变。把函数的返回值写在纸上，就能核对第一条记录。","模型适配","agent-loop.ts · 251 行","loop",251,254],["执行与回传","把动作名交给环境中的同名函数。每次执行后追记工具结果，再把整个数组交给 decide。第三次模型调用给出了完成答复。翻到第二行，升级说明也被动过了。","执行循环","agent-loop.ts · 279 行","loop",279,286],["另做验收","让 verify 直接读回环境的内容。目标行取自版本要求，保留行取自原件。先不做修正，保留一条验收失败的记录，检查它能否告诉调用方错在哪儿。","轮末判断","agent-loop.ts · 295 行","loop",295,301],["送回诊断","把失败记录当成新的输入，允许再写一次。注意最后一段 for 的上限。五步耗尽后，即使模型尚未给出回答，程序也要结束并如实报告验收结果。","准备下一轮","agent-loop.ts · 195 行","loop",195,203]];function D1(){const{open:a}=rn(),[r,o]=Z.useState(0),[,c,f,h,y,m,p]=Yp[r],g=z1(r+1),b=qp.split(/(?=\/\/ 第[一二三四]段)/),x=qp+`
console.log(JSON.stringify(run(Number(process.argv[2] || 4)), null, 2))`;return u.jsxs(u.Fragment,{children:[u.jsx("p",{children:"这段教学程序可以单独运行。模型由几条固定规则代替，环境里只有一份两行的说明。每轮最多执行一个动作，因此省去了并发调用所需的编号。选择下面四步中的任一步，程序都会从原件重新开始。"}),u.jsxs("div",{className:"workshop",children:[u.jsx("div",{className:"trace-tabs",children:Yp.map(([k],U)=>u.jsxs("button",{"aria-pressed":U===r,onClick:()=>o(U),children:[U+1,"　",k]},k))}),u.jsx("p",{children:c}),u.jsx("pre",{className:"script-sample",children:u.jsx("code",{dangerouslySetInnerHTML:{__html:Wl.highlight((r===0?b[0]:"")+b[r+1],{language:"ts"}).value}})}),u.jsxs("p",{className:"margin-label",children:["运行到第 ",r+1," 步"]}),u.jsx("ol",{children:g.history.map((k,U)=>u.jsxs("li",{children:[u.jsx("span",{children:k.role}),k.role==="feedback"?"保留原句“"+k.expectedLine+"”":k.role==="toolResult"?k.value:k.answer||k.tool||k.text]},U))}),u.jsxs("p",{children:["读回 README　",u.jsx("strong",{className:g.passed?"good":"bad",children:g.passed?"符合要求":"尚未符合要求"})]}),u.jsx("pre",{className:"script-sample",children:g.actual}),u.jsxs("div",{className:"read-again",children:[u.jsxs("button",{onClick:()=>a([y,m,p]),children:[f,"　",h,u.jsx(Et,{})]}),u.jsxs("a",{href:"data:text/javascript;charset=utf-8,"+encodeURIComponent(x),download:"harness.mjs",children:[u.jsx(Du,{}),"下载完整程序"]})]})]}),u.jsxs("p",{children:["在下载目录执行 ",u.jsx("code",{children:"node harness.mjs 2"}),"，再把末尾数字改成 ",u.jsx("code",{children:"4"}),"。两次的助手都说“已完成”。只看最后一句话，分辨不出哪次保留了升级说明。上面的红绿判断来自一个独立的检查，四步都会显示。"]}),u.jsxs("p",{children:["这个小程序给每个角色留了一个位置，还没有接入 Pi。把 ",u.jsx("code",{children:"decide"})," 换成接收消息的 ",u.jsx("code",{children:"streamFn"}),"，把环境里的函数装进 ",u.jsx("code",{children:"AgentTool"}),"，把验收结果交给 ",u.jsx("code",{children:"finishTurn"}),"，就得到",u.jsx("a",{href:"#/practice/3",children:"实验三"}),"用的结构。实验三还要读一次发布清单，调用可以成批出现，每个结果都要带回原来的 ID。"]})]})}const Cm=["一处过期的版本号","模型看到了什么","Harness 做了哪些事","从哪里开始读"];function I1(){const{prefs:a,open:r}=rn(),o=rr[a.route],c=o.list.includes(a.last)&&!a.done.includes(a.last)?a.last:o.list.find(f=>!a.done.includes(f));return u.jsxs(hr,{outline:u.jsxs(pr,{titles:Cm,children:[u.jsx(mr,{ch:1,line:322,title:"Harness 工程"}),u.jsxs("a",{className:"margin-link",href:"#/practice/1",children:[u.jsx(Cn,{}),"实验一　读到的版本号"]})]}),children:[u.jsxs("div",{className:"folio",children:[u.jsx("span",{children:"导读"}),u.jsx("em",{}),"写在前面"]}),u.jsxs("h1",{children:["从 Pi 读懂 ",u.jsx("i",{children:"Agent Harness"})]}),u.jsx("img",{className:"valley",alt:"",src:"./valley.png"}),u.jsx("p",{className:"first",children:"项目刚发了 1.4.1 版，README 里写的还是 1.4.0。请 Pi 把版本号更新一下，它读了两个文件，改了其中一个，回答说已经改好了。"}),u.jsx("p",{children:"打开文件，第一行果然写着 1.4.1。再往下读，才发现它多改了一处。"}),u.jsx("h2",{className:"anchor",id:"sec0",children:"一处过期的版本号"}),u.jsx("p",{children:"README 的第二行原本写着“从 1.4.0 升级时请先备份”。一次全文替换，把这句话里的版本也改成了 1.4.1。这样一来，真正需要备份的老用户反倒读不到这条提醒了。"}),u.jsxs("p",{children:["如果事先写一条测试，该检查什么？",u.jsx("strong",{children:"README 首行应与 package.json 里的版本一致，余下的文字应与修改前相同。"}),"还得留一份原来的 package.json。否则，把清单里的版本改回 1.4.0，居然也能通过测试。"]}),u.jsxs("figure",{className:"paper-example",children:[u.jsxs("div",{className:"sample-title",children:["README.md ",u.jsx("span",{children:"修改前后"})]}),u.jsxs("pre",{children:[u.jsx("del",{children:"−　当前版本 1.4.0"}),u.jsx("ins",{children:"＋　当前版本 1.4.1"}),u.jsx("span",{children:"　　从 1.4.0 升级时请先备份。"})]}),u.jsx("figcaption",{children:"例 1　同样的数字，出现在两种不同的语境里。"})]}),u.jsx("h2",{className:"anchor",id:"sec1",children:"模型看到了什么"}),u.jsxs("p",{children:["李博杰在",u.jsx("a",{href:Js(1,7),target:"_blank",rel:"noreferrer",children:"《深入理解 AI Agent》第 1 章"}),"里，从模型、上下文和工具讲起。三者放到这个例子里，分工十分具体。模型能判断应该读哪个文件，工具能把文件打开，下一轮输入则要带上刚读到的内容。"]}),u.jsxs("p",{children:["把版本号换成模型从未见过的 7.3.9。第一次请求里只有问题和工具说明。等到第二次请求，消息序列中多了一对记录，一条是助手提出的读取请求，另一条是工具返回的原文。去掉后者的内容，再看答案会发生什么变化。",u.jsx("a",{href:"#/practice/1",children:"实验一"}),"只改这一项。"]}),u.jsx("h2",{className:"anchor",id:"sec2",children:"Harness 做了哪些事"}),u.jsxs("p",{children:["沿着代码往下追，模型与文件之间还有一整段程序。谁来把这次读到的内容送回去？两次调用同时结束，结果怎样配对？如果用户只同意修改说明文件，谁能拦住对发布清单的写入？这部分程序就是本书要研究的 ",u.jsx("strong",{children:"Agent Harness"}),"。"]}),u.jsxs("p",{children:["原书用 ",u.jsx("em",{children:"Agent = Model + Harness"})," 说明实现上的分工。文件属于环境。模型可以提议改写文件，Harness 选择开放哪些操作，校验请求并组织执行。文件到底变成了什么样，还得向环境取证。"]}),u.jsx("p",{children:"Pi 已经实现了消息转换、工具调度和轮末决策。哪一行可以改，怎样才算改对，这些规则来自具体任务。下一节把原书归纳的五项职责逐一放回代码里。后面的实验用同一对文件比较几种做法，另有图书检索和校样交接两个例子。"}),u.jsx(iE,{}),u.jsx("h2",{className:"anchor",id:"sec3",children:"从哪里开始读"}),u.jsxs("p",{children:["第一次接触 Agent，可以先读",u.jsx("a",{href:"#/read/1",children:"第一章"}),"，再去跑一遍",u.jsx("a",{href:"#/practice/1",children:"读取与回传"}),"。已经写过工具调用的读者，可以从",u.jsx("a",{href:"#/harness",children:"搭建一个 Harness"}),"开始。若正在读原书，",u.jsx("a",{href:"#/book",children:"原书对读"}),"按原书的章序列出了对应的代码和实验。"]}),u.jsxs("p",{className:"bibliography",children:["本文与原书各自独立。对读采用李博杰《",Hu,"》中文 3.0 版，引用固定到 ",u.jsx("a",{href:Vl+"/tree/"+or,target:"_blank",rel:"noreferrer",children:or.slice(0,8)}),"。Pi 源码取自 ",u.jsx("a",{href:We.repo+"/tree/"+We.commit,target:"_blank",rel:"noreferrer",children:We.commit.slice(0,8)}),"。",u.jsx("a",{href:window.piOffline?"data:text/plain;charset=utf-8,"+encodeURIComponent(window.piOffline.LICENSE):"./source/LICENSE.txt",download:"Pi-LICENSE.txt",children:"MIT 许可"})]}),u.jsxs("div",{className:"read-again",children:[u.jsxs("button",{onClick:()=>r("routes"),children:[u.jsx(Fl,{}),"选择阅读顺序"]}),c&&u.jsxs("a",{href:kt(c),children:[a.last?"接着读":"从正文开始","　",Qt(c)," ",at[c-1].title," ",u.jsx(Et,{})]})]}),u.jsx(qu,{href:"#/harness",label:"搭建一个 Harness"})]})}const Gp=[{name:"上下文管理",task:"下一次请求带上什么",boundary:"历史 → 本轮输入",ref:["loop",397,406],lesson:9,example:1,detail:"第一轮的输入只含任务和可用工具。第二轮若能读到版本号，要靠上一轮的 toolResult。transformContext 可以筛选应用消息，convertToLlm 再转换角色。这里剪掉版本号，工具虽然执行成功，模型得到的证据却消失了。"},{name:"工具接口",task:"模型能提出哪些动作",boundary:"调用 → 观测",ref:["types",498,507],lesson:13,example:1,detail:"先做一个只读工具，输入是文件名，输出是文件内容。工具声明交给模型，execute 留在本地。调用编号随结果返回。同一轮读两份文件，即便后发的先完成，也能靠 ID 把结果放回对应请求。"},{name:"约束",task:"这一次请求允许执行吗",boundary:"参数 → 放行或拒绝",ref:["loop",734,764],lesson:13,example:2,detail:"先用 Schema 检查文件名与内容的类型，再对照任务允许的范围。例子里的 write 只能修改 README.md。beforeToolCall 可以提前返回拒绝原因，真实系统还应在工具和执行环境中限制实际权限。"},{name:"验证",task:"实际改动是否满足目标",boundary:"环境 → 验收结果",ref:["loop",289,301],lesson:6,example:3,detail:"等这一轮的工具结果全部到齐，再独立读回文件。把发布清单同原件比较，把说明同预期全文比较。这样，即使 write 返回成功、助手也说完成，误改历史版本号的结果仍然过不了检查。下方源码展示宿主接手判断的地方，检查规则写在本站示例里。"},{name:"纠正",task:"下一轮还缺什么信息",boundary:"诊断 → 再试或停止",ref:["loop",303,323],lesson:16,example:3,detail:"把“第二行应保留 1.4.0”连同实际内容传回下一轮。Pi 的 finishTurn 可以要求继续，prepareNextTurn 可以补充新消息。工具结果已经触发下一轮时，continue 不会再白白增加一轮。重试次数由宿主控制，预算用完时保留失败结果。"}],Rm=["模型、程序与环境","五项职责如何落到代码","从内到外搭建","写一个最小循环","从一次失败读懂反馈","会话之外的工作"];function U1(){const[a,r]=Z.useState(0),o=Gp[a];return u.jsxs(hr,{outline:u.jsxs(pr,{titles:Rm,children:[u.jsx(mr,{ch:5,line:115,title:"Coding Agent 中的 Harness"}),u.jsxs("a",{className:"margin-link",href:"#/practice/3",children:[u.jsx(Cn,{}),"实验三　写后验收"]})]}),children:[u.jsxs("div",{className:"folio",children:[u.jsx("span",{children:"方法"}),u.jsx("em",{}),"从源码到实现"]}),u.jsxs("h1",{children:["搭建一个 ",u.jsx("i",{children:"Harness"})]}),u.jsx("p",{children:"要写一个维护版本号的助手，最先确定的其实是它不能动什么。比如，升级说明必须原样保留，发布清单只许读。这样，即使还没接入模型，也能准备两份文件，写出第一条验收测试。"}),u.jsx("h2",{className:"anchor",id:"sec0",children:"模型、程序与环境"}),u.jsxs("p",{children:["以下图为例。记号 ",u.jsx("code",{children:"M"})," 表示模型，",u.jsx("code",{children:"H"})," 表示运行它的程序。H 调用 M，把 M 提出的动作交给工具。工具改变环境，返回的观测经由程序进入下一次请求。上下文穿过模型接口，文件留在环境里。"]}),u.jsxs("figure",{className:"boundary-figure",children:[u.jsxs("div",{className:"agent-border",children:[u.jsx("b",{children:"Agent"}),u.jsxs("div",{className:"boundary-row",children:[u.jsxs("span",{children:["模型 M",u.jsx("small",{children:"选择下一步"})]}),u.jsxs("div",{children:["← 本轮输入",u.jsx("br",{}),"行动请求 →"]}),u.jsxs("span",{children:["Harness H",u.jsx("small",{children:"组织、执行与检查"})]})]})]}),u.jsx("div",{className:"connection",children:"工具调用 ↓　　　 ↑ 观测与回执"}),u.jsx("div",{className:"environment",children:"环境　·　文件、进程、外部服务"}),u.jsx("figcaption",{children:"图 1　程序有权调用哪些工具，与模型知道哪些工具，是两个不同的集合。"})]}),u.jsx("h2",{className:"anchor",id:"sec1",children:"五项职责如何落到代码"}),u.jsxs("p",{children:["下面按",u.jsx("a",{href:Js(1,322),target:"_blank",rel:"noreferrer",children:"原书第 1 章"}),"的五项职责查看同一个例子。它们会在一轮中交错出现。比如参数校验在工具运行前，结果验收在工具运行后，两处都涉及检查。"]}),u.jsx("div",{className:"layer-index",children:Gp.map((c,f)=>u.jsxs("button",{"aria-pressed":a===f,onClick:()=>r(f),children:[u.jsxs("span",{children:["0",f+1]}),u.jsx("b",{children:c.name}),u.jsx("span",{children:c.task}),u.jsx("span",{children:c.boundary})]},f))}),u.jsxs("div",{className:"margin-label",children:["对照 Pi · ",o.name]}),u.jsx("p",{children:o.detail}),u.jsx(is,{range:o.ref},a),u.jsxs("div",{className:"read-again",children:[u.jsxs("a",{href:kt(o.lesson),children:[Qt(o.lesson),"　",at[o.lesson-1].title,u.jsx(Et,{})]}),u.jsxs("a",{href:"#/practice/"+o.example,children:["运行对应实验 ",u.jsx(Et,{})]})]}),u.jsx("h2",{className:"anchor",id:"sec2",children:"从内到外搭建"}),u.jsx("p",{children:"职责告诉我们有哪些事情要做。落实到工程里，还要决定模块之间的依赖。下表是这份读本建议的搭建顺序。每次增加一层，都有一个可以独立运行的检查。"}),u.jsx("div",{className:"table-scroll",children:u.jsxs("table",{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"实现顺序"}),u.jsx("th",{children:"新增的接口"}),u.jsx("th",{children:"检查方法"})]})}),u.jsx("tbody",{children:[["① 模型适配","streamFn、消息类型","固定输出一条文本，确认能收到结束事件。",10],["② 运行循环","runAgentLoop、事件接收器","脚本先调用 read，再输出文本，核对两轮记录。",6],["③ 工具边界","execute、beforeToolCall","把写入目标换成发布清单，检查实际写入次数。",13],["④ 任务验收","finishTurn、prepareNextTurn","故意把两处版本都改掉，检查能否定位第二行。",16],["⑤ 会话恢复","SessionManager、分支与压缩","从旧分支恢复后，再读文件确认外部版本。",18],["⑥ 应用与评估","SDK、RPC、独立检查器","用多份样本跑同一程序，比较漏改和误改次数。",24]].map(([c,f,h,y])=>u.jsxs("tr",{children:[u.jsx("td",{children:u.jsx("a",{href:kt(Number(y)),children:c})}),u.jsx("td",{children:f}),u.jsx("td",{children:h})]},c))})]})}),u.jsx("p",{children:"前两层只依赖消息和一个能返回响应的函数。因此可以先用合成响应测循环，等到参数、错误和退出条件都稳定了，再接真实模型。这个顺序也解释了为什么 Pi 的循环测试不需要打开终端，甚至不需要网络。"}),u.jsx("h2",{className:"anchor",id:"sec3",children:"写一个最小循环"}),u.jsx(D1,{}),u.jsx("h2",{className:"anchor",id:"sec4",children:"从一次失败读懂反馈"}),u.jsx("p",{children:"沿用导读的两行 README。先故意把 1.4.0 全部替换成 1.4.1。写入工具会报告成功。验收程序再拿原件逐行比较，发现第二行也动了。此时记录一条具体诊断，下一轮便能只修复误改的那一行。"}),u.jsxs("p",{children:["如果只返回“检查失败”，模型还要花一次调用寻找原因。如果只给继续信号，没有把实际值与期望值放进下一轮，重复旧动作就很容易。",u.jsx("a",{href:"#/practice/3",children:"实验三"}),"可以关掉这条诊断，单独观察多给一次机会有什么用。"]}),u.jsx("p",{children:"Pi 的应用层在已有的轮末钩子外还可以接入扩展。下面这段代码会先征集扩展的意见，再合并原有决定。即使扩展要求继续，先前钩子明确给出的 end 仍然优先。"}),u.jsx(is,{range:["session",1002,1012]}),u.jsx("h2",{className:"anchor",id:"sec5",children:"会话之外的工作"}),u.jsx("p",{children:"现在把任务改成“每次发版都检查一次”。轮末决定只能管眼前这次运行。何时发现新版本、同一次发布能否重复处理、谁来保存上次检查的结果，这些问题属于外层调度。"}),u.jsx("p",{children:"再加入人工审阅。读取和比较可以自动完成，发布前须有人签字。此时用一张执行图表达依赖更自然。把批准的对象绑定到文件版本，若等待期间内容变了，就重新验收。原书第 10 章讨论的交接和恢复，正从这里开始。"}),u.jsx(qu,{href:"#/practice/1",label:"实验一　让模型读到版本号"})]})}function L1(){return u.jsxs(hr,{outline:u.jsx(pr,{titles:Ou,children:u.jsx(mr,{ch:1,line:7,title:"原书正文"})}),children:[u.jsxs("div",{className:"folio",children:[u.jsx("span",{children:"索引"}),u.jsx("em",{}),"按原书章序"]}),u.jsx("h1",{children:"原书对读"}),u.jsxs("p",{children:["李博杰的",u.jsxs("a",{href:Vl+"/tree/"+or,target:"_blank",rel:"noreferrer",children:["《",Hu,"》"]}),"从模型的输入讲到多个 Agent 之间的交接。下面沿用中文 3.0 版的章序，每章选一个问题，回到 Pi 查一段代码。"]}),u.jsx("p",{children:"各节标注的是固定版 Markdown 的行号。涉及后训练、跨会话记忆与多 Agent 的部分，另列出了 Pi 这一条调用路径能说明的范围。"}),bm.map(([a,r,o,c,f],h)=>u.jsxs("section",{children:[u.jsxs("h2",{className:"anchor",id:"sec"+h,children:[h+1,"　",Ou[h]]}),u.jsxs("p",{children:[u.jsxs("strong",{children:[r,"。"]}),o]}),u.jsxs("p",{className:"reference-line",children:[u.jsxs("a",{href:Js(h+1,a),target:"_blank",rel:"noreferrer",children:["原书第 ",h+1," 章 · L",a," ",u.jsx(sr,{})]}),"　",u.jsxs("a",{href:Vl+"/blob/"+or+"/chapter"+(h+1)+"/README.md",target:"_blank",rel:"noreferrer",children:["原书实验说明 ",u.jsx(sr,{})]})]}),u.jsxs("div",{className:"cross-links",children:[c.map(y=>u.jsxs("a",{href:kt(y),children:[u.jsx("span",{children:Qt(y)}),at[y-1].title,u.jsx(Et,{})]},y)),u.jsxs("a",{href:"#/practice/"+f,children:[u.jsx(Cn,{}),ka[f-1].title,u.jsx(Et,{})]})]})]},h))]})}/*! Pi b807b284b354aaff3b7a8b618d44007cc74d7a50
MIT License

Copyright (c) 2026 Earendil Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
TypeBox

The MIT License (MIT)

Copyright (c) 2017-2026 Haydn Paterson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.*/var B1={name:"pi",url:"https://pi.dev",categories:["cli-agent"]};function H1(...a){let r;for(const o of a)o&&(r={...r},o.userAgent!==void 0&&(r.userAgent=o.userAgent),o.attribution!==void 0&&(r.attribution=o.attribution),o.version!==void 0&&(r.version=o.version),o.client!==void 0&&(r.client=o.client));return r}var $p=class{incoming=[];outgoing=[];get length(){return this.incoming.length+this.outgoing.length}enqueue(a){this.incoming.push(a)}dequeue(){if(this.outgoing.length===0)for(;this.incoming.length>0;)this.outgoing.push(this.incoming.pop());return this.outgoing.pop()}},q1=class{queue=new $p;waiting=new $p;done=!1;finalResultPromise;resolveFinalResult;isComplete;extractResult;constructor(a,r){this.isComplete=a,this.extractResult=r,this.finalResultPromise=new Promise(o=>{this.resolveFinalResult=o})}push(a){if(this.done)return;this.isComplete(a)&&(this.done=!0,this.resolveFinalResult(this.extractResult(a)));const r=this.waiting.dequeue();r?r({value:a,done:!1}):this.queue.enqueue(a)}end(a){for(this.done=!0,a!==void 0&&this.resolveFinalResult(a);this.waiting.length>0;)this.waiting.dequeue()({value:void 0,done:!0})}async*[Symbol.asyncIterator](){for(;;)if(this.queue.length>0)yield this.queue.dequeue();else{if(this.done)return;{const a=await new Promise(r=>this.waiting.enqueue(r));if(a.done)return;yield a.value}}}result(){return this.finalResultPromise}},Y1=class extends q1{#t=Date.now();#n=performance.now();constructor(){super(a=>a.type==="done"||a.type==="error",a=>{if(a.type==="done")return a.message;if(a.type==="error")return a.error;throw new Error("Unexpected event type for final result")})}push(a){a.type==="done"?this.#e(a.message):a.type==="error"&&this.#e(a.error),super.push(a)}end(a){a!==void 0&&this.#e(a),super.end(a)}#e(a){this.done||a.durationMs!==void 0||a.timestamp<this.#t||(a.durationMs=Math.max(0,Math.round(performance.now()-this.#n)))}};function Mm(){return new Y1}function G1(a,r){const o=a!==void 0&&a.length>0,c=r!==void 0&&r.length>0;if(!(!o&&!c))return{role:"system",content:a??"",...c?{toolsAdded:r}:{},timestamp:0}}function $1(a){const r=G1(a.systemPrompt,a.tools);return{messages:r?[r,...a.messages]:a.messages}}function V1(a){return a.role==="system"}function X1(a){const r=new Map;for(const o of a)if(V1(o)){for(const c of o.toolsRemoved??[])r.delete(c.name);for(const c of o.toolsAdded??[])r.set(c.name,c)}return[...r.values()]}function Pl(a){return{name:a.name,description:a.description,parameters:JSON.parse(JSON.stringify(a.parameters)),...a.constrainedSampling===void 0?{}:{constrainedSampling:a.constrainedSampling}}}function Vp(a,r){return JSON.stringify(Pl(a))===JSON.stringify(Pl(r))}function P1(a,r){const o=new Map(a.map(f=>[f.name,f])),c=new Map(r.map(f=>[f.name,f]));return{toolsAdded:r.filter(f=>{const h=o.get(f.name);return h===void 0||!Vp(h,f)}).map(Pl),toolsRemoved:a.filter(f=>{const h=c.get(f.name);return h===void 0||!Vp(f,h)}).map(f=>({name:f.name}))}}var Ps=()=>!0,Yu=()=>!1,wm=a=>typeof a=="string",zm=a=>Number.isFinite(a),Dm=a=>Number.isInteger(a),Im=a=>typeof a=="boolean",Um=a=>a===null,Lm=a=>Array.isArray(a),Q1=a=>a instanceof Uint8Array,Z1=a=>typeof a=="bigint",K1=a=>a===void 0,Bm=a=>sn(a);function sn(a){return typeof a=="object"&&a!==null&&!Array.isArray(a)&&!(a instanceof Uint8Array)}var eo=new Map([["string",wm],["number",zm],["integer",Dm],["boolean",Im],["null",Um],["array",Lm],["object",Bm],["bytes",Q1],["bigint",Z1],["undefined",K1]]),Hm=new WeakMap([[wm,[1,void 0]],[zm,[2,void 0]],[Dm,[3,void 0]],[Im,[4,void 0]],[Um,[5,void 0]],[Ps,[6,void 0]]]);function qm(a){return Hm.get(a)}function Fs(a,r,o){return Hm.set(o,[a,r]),o}var Ym=class{min;max;xmin;xmax;constructor(a,r,o,c){this.min=a,this.max=r,this.xmin=o,this.xmax=c}};function Gu(a,r,o){switch(a){case 1:return typeof r=="string";case 2:return Number.isFinite(r);case 3:return Number.isInteger(r);case 4:return typeof r=="boolean";case 5:return r===null;case 7:return r===o;case 8:{const c=o;for(let f=0;f<c.length;f++)if(c[f]===r)return!0;return!1}case 9:return($u(r)&o)!==0;case 10:return Number.isInteger(r)&&Xp(r,o);case 11:return Number.isFinite(r)&&Xp(r,o);case 12:return typeof r=="string"&&Gl(r,o.min,o.max);case 13:return typeof r=="string"&&o.test(r);default:return!0}}function Xp(a,r){return a>=r.min&&a<=r.max&&a>r.xmin&&a<r.xmax}var to=0,Pp=1,cr=2,Gm=15,ur=16,$m=32;function Bl(a){switch(a.length){case 0:return Ps;case 1:return a[0];case 2:{const[r,o]=a;return c=>r(c)&&o(c)}case 3:{const[r,o,c]=a;return f=>r(f)&&o(f)&&c(f)}default:return r=>{for(let o=0;o<a.length;o++)if(!a[o](r))return!1;return!0}}}function J1(a){return r=>a.check(r)}function Qp(a,r,o){return c=>{a.push(r);const f=o(c);return a.pop(),f}}function F1(a){return a.length===1?(typeof a[0]=="string"?eo.get(a[0]):void 0)??Yu:Xm(Vm(a))}var W1=new Map([["string",1],["number",2],["integer",4],["boolean",8],["null",16],["array",32],["object",64],["bytes",128],["bigint",256],["undefined",512]]);function Vm(a){let r=0;for(const o of a)typeof o=="string"&&(r|=W1.get(o)??0);return r}function $u(a){switch(typeof a){case"string":return 1;case"number":return Number.isInteger(a)?6:Number.isFinite(a)?2:0;case"boolean":return 8;case"object":return a===null?16:Array.isArray(a)?32:a instanceof Uint8Array?128:64;case"bigint":return 256;case"undefined":return 512;default:return 0}}function Xm(a){return Fs(9,a,r=>($u(r)&a)!==0)}function eb(a,r){if(r.length===0)return Xm(a);const o=r.length===1?r[0]:Fm(r);return c=>($u(c)&a)!==0||o(c)}function tb(a,r){return o=>o instanceof Uint8Array&&o.length>=a&&o.length<=r}function Nu(a){let r=0;for(let o=0;o<a.length;o++,r++){const c=a.charCodeAt(o);if(c>=55296&&c<=56319&&o+1<a.length){const f=a.charCodeAt(o+1);f>=56320&&f<=57343&&o++}}return r}function Gl(a,r,o){const c=a.length;return c<r||c<2*r&&Nu(a)<r?!1:c<=o||Nu(a)<=o}function nb(a,r,o,c,f){return c!==void 0&&r===0&&o===Number.POSITIVE_INFINITY&&f===void 0?a?Fs(13,c,h=>typeof h=="string"&&c.test(h)):h=>typeof h!="string"||c.test(h):c===void 0&&f===void 0?a?Fs(12,new Ym(r,o,0,0),h=>typeof h=="string"&&Gl(h,r,o)):h=>typeof h!="string"||Gl(h,r,o):h=>typeof h!="string"?!a:Gl(h,r,o)&&(c===void 0||c.test(h))&&(f===void 0||f(h))}function ab(a,r,o,c,f,h){const y=p=>typeof p!="number"&&typeof p!="bigint"?a===0:(a===3?typeof p!="bigint":a!==0&&!Number.isFinite(p))||a===2&&!Number.isInteger(p)?!1:p>=r&&p<=o&&p>c&&p<f&&(h===void 0||Pm(p,h));return a===0||a===3||h!==void 0||!(typeof r=="number"&&typeof o=="number"&&typeof c=="number"&&typeof f=="number")?y:Fs(a===2?10:11,new Ym(r,o,c,f),y)}function Pm(a,r){if(typeof a=="bigint"||typeof r=="bigint"){if(typeof a=="number"&&!Number.isInteger(a)||typeof r=="number"&&!Number.isInteger(r))return!1;const m=BigInt(r);return m!==0n&&BigInt(a)%m===0n}const o=a/r;if(Number.isInteger(o))return!0;if(!Number.isFinite(o))return a%r===0;const[c,f]=Zp(a),[h,y]=Zp(r);return f>=y?c*10n**BigInt(f-y)%h===0n:c%(h*10n**BigInt(y-f))===0n}function Zp(a){const[r,o="0"]=Math.abs(a).toString().split("e"),c=r.indexOf("."),f=c<0?0:r.length-c-1;return[BigInt(r.replace(".","")),Number(o)-f]}function sb(a,r){return r?o=>sn(o)&&a(o):o=>!sn(o)||a(o)}function ib(a,r){return r?o=>Array.isArray(o)&&a(o):o=>!Array.isArray(o)||a(o)}function rb(a,r,o,c){const f=a.length;return h=>{if(c!==to&&!sn(h))return c===cr;const y=h;let m=0,p=0;for(const g in y){let b=p;if(a[b]!==g){for(b=0;b<f&&a[b]!==g;)b+=3;if(b===f){if(o)return!1;continue}}p=b+3;const x=y[g],k=a[b+2];if(x===void 0&&!(k&ur))continue;const U=k&Gm;if(U!==0?!Gu(U,x,a[b+1]):!a[b+1](x))return!1;k&ur&&m++}return m===r}}function lb(a,r,o,c,f,h){const y=c.length>0||f!==void 0?new Set(r):void 0;return m=>{if(h!==to&&!sn(m))return h===cr;const p=m;for(let g=0;g<a.length;g+=3){const b=a[g],x=p[b],k=a[g+2];if(x===void 0&&!(k&ur&&Object.hasOwn(p,b))||k&$m&&!Object.hasOwn(p,b)){if(k&ur)return!1;continue}const U=k&Gm;if(U!==0?!Gu(U,x,a[g+1]):!a[g+1](x))return!1}for(let g=0;g<o.length;g++)if(!Object.hasOwn(p,o[g]))return!1;if(y===void 0)return!0;for(const g of Object.keys(p)){let b=y.has(g);for(let x=0;x<c.length;x++)if(c[x][0].test(g)&&(b=!0,!c[x][1](p[g])))return!1;if(!b&&f!==void 0&&!f(p[g]))return!1}return!0}}function ob(a){return r=>{for(const o in r)if(!a(o))return!1;return!0}}function cb(a,r){return o=>{let c=0;for(const f in o)c++;return c>=a&&c<=r}}function ub(a){return r=>{const o=r;for(const[c,f]of a)if(Object.hasOwn(o,c)){for(const h of f)if(!Object.hasOwn(o,h))return!1}return!0}}function fb(a){return r=>{for(const[o,c]of a)if(Object.hasOwn(r,o)&&!c(r))return!1;return!0}}var db=[0,void 0];function Qm(a,r,o,c,f){const h=c.length,[y,m]=(f===void 0?void 0:qm(f))??db;return p=>{if(!Array.isArray(p))return a===cr;const g=p.length;if(g<r||g>o)return!1;const b=g<h?g:h;for(let x=0;x<b;x++)if(!c[x](p[x]))return!1;if(f===void 0)return!0;if(y!==0){for(let x=h;x<g;x++)if(!Gu(y,p[x],m))return!1;return!0}for(let x=h;x<g;x++)if(!f(p[x]))return!1;return!0}}function hb(a,r){return Qm(to,0,Number.POSITIVE_INFINITY,a,r)}function pb(a,r){return o=>o.length>=a&&o.length<=r}function Zm(a,r,o){return c=>{const f=c;let h=0;for(let y=0;y<f.length;y++)if(a(f[y])&&++h>o)return!1;return h>=r}}function Km(a){const r=a;for(let o=1;o<r.length;o++)for(let c=0;c<o;c++)if(fr(r[o],r[c]))return!1;return!0}function Vu(a){const r=a.filter(f=>typeof f!="object"||f===null);if(r.length===a.length&&r.length<=8)return Fs(8,r,f=>{for(let h=0;h<r.length;h++)if(r[h]===f)return!0;return!1});const o=new Set(r),c=a.filter(f=>typeof f=="object"&&f!==null);return f=>o.has(f)||typeof f=="object"&&c.some(h=>fr(f,h))}function Jm(a){return typeof a!="object"||a===null?Fs(7,a,r=>r===a):r=>fr(r,a)}function Fm(a){return r=>{for(let o=0;o<a.length;o++)if(a[o](r))return!0;return!1}}function mb(a){return r=>{let o=0;for(let c=0;c<a.length;c++)if(a[c](r)&&++o>1)return!1;return o===1}}function gb(a){return r=>!a(r)}function vb(a,r,o){return c=>a(c)?r(c):o(c)}function yb(a,r,o){return c=>{if(!sn(c))return!1;const f=c[a];for(let h=0;h<r.length;h++)if(r[h]===f)return o[h](c);return!1}}function fr(a,r){if(a===r)return!0;if(typeof a!="object"||typeof r!="object"||a===null||r===null)return!1;const o=Array.isArray(a);if(o!==Array.isArray(r))return!1;if(o){const y=a,m=r;if(y.length!==m.length)return!1;for(let p=0;p<y.length;p++)if(!fr(y[p],m[p]))return!1;return!0}const c=a,f=r,h=Object.keys(c);if(h.length!==Object.keys(f).length)return!1;for(const y of h)if(!Object.hasOwn(f,y)||!fr(c[y],f[y]))return!1;return!0}var Hl="https://json-schema.invalid/root.json",bb=class{draft;rootBase=Hl;baseOf=new Map;dynamicAnchors=new Map;root;options;registry=new Map;rejectUnresolved;unresolved=new Set;resources=new Map;anchors=new Map;indexed=!1;constructor(a,r){this.draft=r.draft==="7"?"7":"2020-12",this.root=a,this.options=r,this.rejectUnresolved=r.unresolvedRefs==="reject"}baseFor(a,r){let o=this.baseOf.get(a);if(o!==void 0)return o;const c=a.$id;return typeof c!="string"?r:!this.indexed&&(this.ensureIndexed(),o=this.baseOf.get(a),o!==void 0)?o:this.draft==="7"&&(typeof a.$ref=="string"||c.startsWith("#"))?r:ss(as(c,r))}ensureIndexed(){if(!this.indexed){this.indexed=!0;for(const[a,r]of Object.entries(this.options.schemas??{}))this.registry.set(ss(as(a,Hl)),r);this.resources.set(Hl,this.root),this.index(this.root,Hl)}}resolve(a,r){if(this.ensureIndexed(),!this.rejectUnresolved)return this.find(a,r);try{return this.find(a,r)}catch{return this.unresolved.add(as(a,r)),{node:!1,base:r}}}isUnresolved(a,r){return this.unresolved.has(as(a,r))}find(a,r){const o=as(a,r),c=ss(o),f=o.length>c.length?decodeURIComponent(o.slice(c.length+1)):"",h=this.resources.has(c)?this.resources.get(c):this.load(c);if(h===void 0)throw new Error(`Unresolved $ref ${a} (no schema registered for ${c})`);if(f==="")return{node:h,base:c};if(f.startsWith("/"))return this.pointer(h,c,f);const y=this.anchors.get(`${c}#${f}`);if(y===void 0)throw new Error(`Unresolved $ref ${a} (no anchor ${f} in ${c})`);return{node:y,base:this.baseOf.get(y)??c}}isResource(a,r){return this.ensureIndexed(),this.resources.get(r)===a}index(a,r){if(!ue(a)||this.baseOf.has(a))return;let o=r;const c=this.draft==="7"&&typeof a.$ref=="string";if(!c&&typeof a.$id=="string")if(this.draft==="7"&&a.$id.startsWith("#"))this.anchors.set(ss(o)+a.$id,a);else{const f=as(a.$id,o);o=ss(f),this.resources.set(o,a),f.length>o.length+1&&this.anchors.set(f,a)}if(this.baseOf.set(a,o),!c){this.draft!=="7"&&(typeof a.$anchor=="string"&&this.anchors.set(`${o}#${a.$anchor}`,a),typeof a.$dynamicAnchor=="string"&&(this.anchors.set(`${o}#${a.$dynamicAnchor}`,a),this.dynamicAnchors.set(`${o}#${a.$dynamicAnchor}`,a)));for(const f of xb)this.index(a[f],o);for(const f of Eb){const h=a[f];if(ue(h))for(const y of Object.keys(h))this.index(h[y],o)}for(const f of Sb){const h=a[f];if(Array.isArray(h))for(const y of h)this.index(y,o)}}}load(a){const r=this.registry.get(a);if(r!==void 0)return this.resources.set(a,r),this.index(r,a),r}pointer(a,r,o){let c=a,f=r;for(const h of o.split("/").slice(1)){const y=h.replace(/~1/g,"/").replace(/~0/g,"~");if(c=typeof c=="object"&&c!==null&&Object.hasOwn(c,y)?c[y]:void 0,c===void 0)throw new Error(`Unresolved $ref #${o} in ${r}`);typeof c=="object"&&c!==null&&(f=this.baseOf.get(c)??f)}return{node:c,base:f}}},xb=["additionalProperties","propertyNames","contains","not","if","then","else","unevaluatedProperties","unevaluatedItems","additionalItems","contentSchema","items"],Eb=["properties","patternProperties","$defs","definitions","dependentSchemas","dependencies"],Sb=["allOf","anyOf","oneOf","prefixItems","items"];function ue(a){return typeof a=="object"&&a!==null&&!Array.isArray(a)}function as(a,r){try{return new URL(a,r).href}catch{return a.startsWith("#")?ss(r)+a:a}}function ss(a){const r=a.indexOf("#");return r<0?a:a.slice(0,r)}function Ca(a){const r=Ql.get(a)?.deref();if(r!==void 0)return r;let o;try{o=new RegExp(a,"u")}catch{o=new RegExp(a)}return Ql.set(a,new WeakRef(o)),Ab.register(o,a),o}var Ql=new Map,Ab=new FinalizationRegistry(a=>{Ql.get(a)?.deref()===void 0&&Ql.delete(a)}),_b=class{c;schema;entered=[];cuts=0;memo=void 0;constructor(a,r){this.c=a,this.schema=r}coerce(a){const r=this.c.r.rootBase,o=this.dropOptionalNulls(a,this.schema,r);return this.coerceTypes(this.convertOnly(o),this.schema,r)}convertOnly(a){try{return this.convert(this.schema,this.c.r.rootBase,a)}finally{this.memo=void 0,this.cuts=0}}reenter(a,r,o,c){const f=this.entered;for(let p=0;p<f.length;p+=2)if(f[p]===a&&Object.is(f[p+1],o))return this.cuts++,o;const h=c?this.memo?.get(a):void 0;if(h?.has(o))return h.get(o);const y=this.cuts;f.push(a,o);let m;try{m=this.convert(a,r,o)}finally{f.length-=2}if(c&&this.cuts===y){this.memo??=new Map;let p=this.memo.get(a);p===void 0&&(p=new Map,this.memo.set(a,p)),p.set(o,m)}return m}passes(a,r,o){try{return this.c.check(a,this.baseOf(a,r))(o)}catch{return}}baseOf(a,r){return ue(a)?this.c.r.baseFor(a,r):r}dropOptionalNulls(a,r,o){if(!ue(r))return a;const c=this.baseOf(r,o);if(Array.isArray(a))return ql(a,(b,x)=>{const k=Kp(r,x);return k===void 0?b:this.dropOptionalNulls(b,k,c)});if(!$l(a))return a;const f=ue(r.properties)?r.properties:{},h=ue(r.patternProperties)?Object.entries(r.patternProperties).map(([b,x])=>[Ca(b),x]):[],y=ue(r.additionalProperties)?r.additionalProperties:void 0;if(h.length===0&&y===void 0&&!ue(r.properties))return a;const m=new Set(Array.isArray(r.required)?r.required:[]);let p;const g=(b,x)=>{x!==(p??a)[b]&&(p??={...a},p[b]=x)};for(const[b,x]of Object.entries(f)){if(!Object.hasOwn(a,b))continue;const k=ue(x)&&typeof x.$ref=="string";if(a[b]===null&&!m.has(b)&&!k&&this.passes(x,c,null)===!1){p??={...a},delete p[b];continue}g(b,this.dropOptionalNulls(a[b],x,c))}if(h.length>0||y!==void 0)for(const b of Object.keys(a)){let x=Object.hasOwn(f,b);for(const[k,U]of h)k.test(b)&&(x=!0,g(b,this.dropOptionalNulls((p??a)[b],U,c)));!x&&y!==void 0&&g(b,this.dropOptionalNulls(a[b],y,c))}return p??a}convert(a,r,o){if(!ue(a))return o;const c=this.baseOf(a,r);if(typeof a.$ref=="string"){let f;try{f=this.c.r.resolve(a.$ref,c)}catch{return o}return ue(f.node)?this.reenter(f.node,f.base,o,!0):o}return this.convertNode(a,c,o)}convertNode(a,r,o){if(Object.hasOwn(a,"const"))return Jp(a.const,o);if(Array.isArray(a.enum))return this.convertEnum(a,a.enum,r,o);if(Array.isArray(a.anyOf))return this.convertUnion(a,a.anyOf,r,o);if(Array.isArray(a.oneOf))return this.convertUnion(a,a.oneOf,r,o);if(Array.isArray(a.allOf)){let c=o;for(const f of a.allOf)c=this.convert(f,r,c);return this.convertMembers(a,r,c)}switch(a.type){case"string":return Vs(Wm(o),o);case"number":return Vs(ju(o),o);case"integer":{const c=ju(o);return c===void 0?o:Math.trunc(c.value)}case"boolean":return Vs(ng(o),o);case"null":return Vs(Nb(o),o);case"bigint":return Vs(tg(o),o);case"undefined":return Vs(Ob(o),o);case"array":return this.convertArray(a,r,o);case"object":return this.convertObject(a,r,o);case void 0:return a.properties!==void 0||a.patternProperties!==void 0?this.convertObject(a,r,o):a.items!==void 0||a.prefixItems!==void 0?this.convertArray(a,r,o):o;default:return o}}convertEnum(a,r,o,c){if(r.some(f=>f===c))return c;for(const f of r){const h=Jp(f,c);if(h!==c&&this.passes(a,o,h)===!0)return h}return c}convertUnion(a,r,o,c){if(r.some(f=>this.passes(f,o,c)===!0))return this.convertMembers(a,o,c);for(const f of r){const h=this.convertMembers(a,o,this.convert(f,o,c));if(this.passes(a,o,h)===!0)return h}return this.convertMembers(a,o,c)}convertMembers(a,r,o){return a.properties!==void 0||a.patternProperties!==void 0||a.additionalProperties!==void 0?this.convertObject(a,r,o):o}convertArray(a,r,o){const c=Array.isArray(a.items)?a.items:Array.isArray(a.prefixItems)?a.prefixItems:void 0;if(c!==void 0){if(!Array.isArray(o))return o;const h=Array.isArray(a.items)?void 0:a.items;return ql(o,(y,m)=>{const p=m<c.length?c[m]:h;return p===void 0?y:this.convert(p,r,y)})}if(Array.isArray(o))return a.items===void 0?o:ql(o,h=>this.convert(a.items,r,h));const f=a.items;return[ue(f)?this.reenter(f,r,o,!1):o]}convertObject(a,r,o){if(!$l(o))return o;const c=ue(a.properties)?a.properties:{},f=ue(a.patternProperties)?Object.entries(a.patternProperties).map(([m,p])=>[Ca(m),p]):[],h=ue(a.additionalProperties)?a.additionalProperties:void 0;let y;for(const m of Object.keys(o)){if(o[m]===void 0)continue;let p=o[m],g=Object.hasOwn(c,m);g&&(p=this.convert(c[m],r,p));for(const[b,x]of f)b.test(m)&&(g=!0,p=this.convert(x,r,p));!g&&h!==void 0&&(p=this.convert(h,r,p)),p!==o[m]&&(y??={...o},y[m]=p)}return y??o}coerceTypes(a,r,o){if(!ue(r))return a;const c=this.baseOf(r,o);let f=a;if(Array.isArray(r.allOf))for(const m of r.allOf)f=this.coerceTypes(f,m,c);Array.isArray(r.anyOf)&&(f=this.coerceUnion(f,r.anyOf,c)),Array.isArray(r.oneOf)&&(f=this.coerceUnion(f,r.oneOf,c));const h=jb(r),y=h.length>1&&h.some(m=>Tb(f,m));if(h.length>0&&!y)for(const m of h){const p=kb(f,m);if(p!==f){f=p;break}}return h.includes("object")&&$l(f)&&(f=this.coerceProperties(f,r,c)),h.includes("array")&&Array.isArray(f)&&(f=this.coerceItems(f,r,c)),f}coerceUnion(a,r,o){for(const c of r)if(this.passes(c,o,a)===!0)return a;for(const c of r){const f=this.coerceTypes(a,c,o);if(this.passes(c,o,f)===!0)return f}return a}coerceProperties(a,r,o){const c=ue(r.properties)?r.properties:{},f=ue(r.patternProperties)?Object.entries(r.patternProperties).map(([p,g])=>[Ca(p),g]):[],h=ue(r.additionalProperties)?r.additionalProperties:void 0;let y;const m=(p,g)=>{g!==(y??a)[p]&&(y??={...a},y[p]=g)};for(const[p,g]of Object.entries(c))p in a&&m(p,this.coerceTypes(a[p],g,o));for(const p of Object.keys(a)){let g=Object.hasOwn(c,p);for(const[b,x]of f)b.test(p)&&(g=!0,m(p,this.coerceTypes((y??a)[p],x,o)));!g&&h!==void 0&&m(p,this.coerceTypes(a[p],h,o))}return y??a}coerceItems(a,r,o){return ql(a,(c,f)=>{const h=Kp(r,f);return ue(h)?this.coerceTypes(c,h,o):c})}};function Kp(a,r){return Array.isArray(a.items)?a.items[r]:Array.isArray(a.prefixItems)&&r<a.prefixItems.length?a.prefixItems[r]:a.items}function ql(a,r){let o;for(let c=0;c<a.length;c++){const f=r(a[c],c);f!==a[c]&&(o??=a.slice(),o[c]=f)}return o??a}function Vs(a,r){return a===void 0?r:a.value}function Jp(a,r){if(a===r)return r;const o=typeof a=="string"?Wm(r):typeof a=="number"?ju(r):typeof a=="boolean"?ng(r):typeof a=="bigint"?tg(r):void 0;return o!==void 0&&o.value===a?o.value:r}function Wm(a){if(typeof a=="bigint"||typeof a=="boolean"||gr(a))return{value:String(a)};if(a===null)return{value:"null"};if(typeof a=="string")return{value:a};if(a===void 0)return{value:""}}var Fp=BigInt(Number.MAX_SAFE_INTEGER),Wp=BigInt(Number.MIN_SAFE_INTEGER);function ju(a){if(typeof a=="bigint")return a<=Fp&&a>=Wp?{value:Number(a)}:void 0;if(typeof a=="boolean")return{value:a?1:0};if(gr(a))return{value:a};if(a==null)return{value:0};if(typeof a!="string")return;const r=+a;if(Number.isFinite(r))return{value:r};const o=a.toLowerCase();if(o==="false")return{value:0};if(o==="true")return{value:1};const c=eg(a);return c!==void 0&&c<=Fp&&c>=Wp?{value:Number(c)}:void 0}function eg(a){if(/^-?(0|[1-9]\d*)n$/.test(a))return BigInt(a.slice(0,-1));if(/^-?(0|[1-9]\d*)\.\d+$/.test(a))return BigInt(a.split(".")[0]);if(/^-?(0|[1-9]\d*)$/.test(a))return BigInt(a)}function tg(a){if(typeof a=="bigint")return{value:a};if(typeof a=="boolean")return{value:a?1n:0n};if(gr(a))return{value:BigInt(Math.trunc(a))};if(a==null)return{value:0n};if(typeof a!="string")return;const r=eg(a);if(r!==void 0)return{value:r};const o=a.toLowerCase();return o==="false"?{value:0n}:o==="true"?{value:1n}:void 0}function Ob(a){if(a==null||a===0n||a===!1||a===0)return{value:void 0};if(typeof a!="string")return;const r=a.toLowerCase();return r==="undefined"||r==="null"||a===""||a==="0"?{value:void 0}:void 0}function ng(a){if(typeof a=="bigint")return a===0n?{value:!1}:a===1n?{value:!0}:void 0;if(typeof a=="boolean")return{value:a};if(gr(a))return a===0?{value:!1}:a===1?{value:!0}:void 0;if(a==null)return{value:!1};if(typeof a!="string")return;const r=a.toLowerCase();if(r==="false"||a==="0")return{value:!1};if(r==="true"||a==="1")return{value:!0}}function Nb(a){if(typeof a=="bigint")return a===0n?{value:null}:void 0;if(typeof a=="boolean")return a===!1?{value:null}:void 0;if(gr(a))return a===0?{value:null}:void 0;if(a==null)return{value:null};if(typeof a!="string")return;const r=a.toLowerCase();return r==="undefined"||r==="null"||a===""||a==="0"?{value:null}:void 0}function gr(a){return typeof a=="number"&&Number.isFinite(a)}function jb(a){return typeof a.type=="string"?[a.type]:Array.isArray(a.type)?a.type.filter(r=>typeof r=="string"):[]}function Tb(a,r){switch(r){case"number":return Number.isFinite(a);case"integer":return typeof a=="number"&&Number.isInteger(a);case"boolean":return typeof a=="boolean";case"string":return typeof a=="string";case"null":return a===null;case"bigint":return typeof a=="bigint";case"undefined":return a===void 0;case"array":return Array.isArray(a);case"object":return $l(a);default:return!1}}function kb(a,r){switch(r){case"number":case"integer":{if(a===null)return 0;if(typeof a=="string"&&a.trim()!==""){const o=Number(a);if(r==="number"?Number.isFinite(o):Number.isInteger(o))return o}return typeof a=="boolean"?a?1:0:a}case"boolean":return a===null?!1:a==="true"||a===1?!0:a==="false"||a===0?!1:a;case"string":return a===null?"":typeof a=="number"||typeof a=="boolean"?String(a):a;case"null":return a===""||a===0||a===!1?null:a;default:return a}}function $l(a){return typeof a=="object"&&a!==null&&!Array.isArray(a)}function vr(){return{props:null,allProps:!1,items:0,allItems:!1,indexes:null}}function Xu(a,r){if(r.props!==null)for(const o of r.props)ag(a,o);if(a.allProps||=r.allProps,r.items>a.items&&(a.items=r.items),a.allItems||=r.allItems,r.indexes!==null)for(const o of r.indexes)sg(a,o)}function ag(a,r){a.props===null&&(a.props=new Set),a.props.add(r)}function sg(a,r){a.indexes===null&&(a.indexes=new Set),a.indexes.add(r)}var Cb=()=>!0,Rb=()=>!1;function Mb(a){return(r,o)=>a.check(r,o)}function wb(a){return r=>a(r)}function zb(a){return r=>a(r,vr())}function em(a,r,o){return(c,f)=>{a.push(r);const h=o(c,f);return a.pop(),h}}function Db(a){return(r,o)=>{const c=vr();return a(r,c)?(Xu(o,c),!0):!1}}function Ib(a,r){return(o,c)=>{if(!a(o))return!1;for(let f=0;f<r.length;f++)if(!r[f](o,c))return!1;return!0}}function Ub(a,r,o){const c=new Set(a.map(([f])=>f));return(f,h)=>{if(!sn(f))return!0;const y=[];for(const[m,p]of a)if(Object.hasOwn(f,m)){if(!p(f[m]))return!1;y.push(m)}for(const m of Object.keys(f)){let p=c.has(m);for(const[g,b]of r)if(g.test(m)){if(!b(f[m]))return!1;p=!0,y.push(m)}if(!p&&o!==void 0){if(!o(f[m]))return!1;y.push(m)}}for(const m of y)ag(h,m);return!0}}function Lb(a,r,o,c,f){return(h,y)=>{if(!Array.isArray(h))return!0;const m=Math.min(h.length,a.length);for(let p=0;p<m;p++)if(!a[p](h[p]))return!1;if(r!==void 0){for(let p=a.length;p<h.length;p++)if(!r(h[p]))return!1;y.allItems=!0}if(m>y.items&&(y.items=m),o!==void 0){let p=0;for(let g=0;g<h.length;g++)o(h[g])&&(p++,sg(y,g));if(p<c||p>f)return!1}return!0}}function tm(a,r){return(o,c)=>{let f=0;for(const h of a){const y=vr();h(o,y)&&(f++,Xu(c,y))}return r?f===1:f>0}}function Bb(a,r,o){return(c,f)=>{const h=vr();return a(c,h)?(Xu(f,h),r===void 0||r(c,f)):o===void 0||o(c,f)}}function Hb(a,r){return(o,c)=>!sn(o)||!Object.hasOwn(o,a)||r(o,c)}function qb(a){return(r,o)=>{if(!sn(r)||o.allProps)return!0;for(const c of Object.keys(r))if(!(o.props?.has(c)??!1)&&!a(r[c]))return!1;return o.allProps=!0,!0}}function Yb(a){return(r,o)=>{if(!Array.isArray(r)||o.allItems)return!0;for(let c=o.items;c<r.length;c++)if(!(o.indexes?.has(c)??!1)&&!a(r[c]))return!1;return o.allItems=!0,!0}}var ig=Symbol("restart"),nm=class{r;draft;formats;dynamic;schema;scope;cache=new Map;annotatingCache=new Map;constructor(a,r,o){this.schema=a,this.r=new bb(a,r),this.draft=this.r.draft,this.formats=r.formats,this.dynamic=o,this.scope=[]}root(){return this.check(this.schema,this.r.rootBase)}check(a,r){if(a===!0)return Ps;if(a===!1)return Yu;if(!ue(a))throw new Error(`A schema must be an object or a boolean, got ${JSON.stringify(a)}`);const o=this.cache.get(a);if(o!==void 0)return o;const c=this.bareType(a);if(c!==void 0)return c;const f={check:void 0};this.cache.set(a,J1(f));const h=this.build(a,this.r.baseFor(a,r));return f.check=h,this.cache.set(a,h),h}build(a,r){if(this.draft==="7"&&typeof a.$ref=="string")return this.ref(a.$ref,r);if(this.draft!=="7"&&(a.unevaluatedProperties!==void 0||a.unevaluatedItems!==void 0))return zb(this.annotating(a,r));const o=this.plain(a,r);return this.dynamic&&this.r.isResource(a,r)?Qp(this.scope,r,o):o}bareType(a){let r;for(const o in a)if(o==="type")r=a.type;else if(!rg.has(o))return;return r===void 0?Ps:typeof r=="string"?eo.get(r):void 0}plain(a,r){const o=[],c=a.type===void 0?void 0:Array.isArray(a.type)?a.type:[a.type],f=c?.length===1?c[0]:void 0;let h=!1;if(f==="bytes")o.push(tb(gn(a.minLength)??0,gn(a.maxLength)??Number.POSITIVE_INFINITY)),h=!0;else{const y=this.stringGroup(a,f==="string");y!==void 0&&o.push(y);const m=f==="number"||f==="integer"||f==="bigint",p=f==="number"?1:f==="integer"?2:f==="bigint"?3:0,g=this.numberGroup(a,p);g!==void 0&&o.push(g);const b=this.objectGroup(a,r,f==="object");b!==void 0&&o.push(b);const x=this.arrayGroup(a,r,f==="array");x!==void 0&&o.push(x),h=f==="string"&&y!==void 0||m&&g!==void 0||f==="object"&&b!==void 0||f==="array"&&x!==void 0}return c!==void 0&&!h&&o.unshift(F1(c)),this.inPlace(a,r,o),Bl(o)}inPlace(a,r,o){if(Array.isArray(a.enum)&&o.push(Vu(a.enum)),Object.hasOwn(a,"const")&&o.push(Jm(a.const)),Array.isArray(a.allOf)&&o.push(Bl(a.allOf.map(c=>this.check(c,r)))),Array.isArray(a.anyOf)&&o.push(this.union(a.anyOf,r,!1)),Array.isArray(a.oneOf)&&o.push(this.union(a.oneOf,r,!0)),a.not!==void 0&&o.push(gb(this.check(a.not,r))),a.if!==void 0&&(a.then!==void 0||a.else!==void 0)){const c=a.then===void 0?Ps:this.check(a.then,r),f=a.else===void 0?Ps:this.check(a.else,r);o.push(vb(this.check(a.if,r),c,f))}typeof a.$ref=="string"&&o.push(this.ref(a.$ref,r)),this.draft!=="7"&&typeof a.$dynamicRef=="string"&&o.push(this.dynamicRef(a.$dynamicRef,r))}union(a,r,o){const c=()=>a.map(f=>this.check(f,r));return Vb(a,o)??this.tagged(a,r)??(o?mb(c()):Xb(c()))}ref(a,r){const o=this.r.resolve(a,r),c=this.check(o.node,o.base);return this.dynamic&&o.base!==r?Qp(this.scope,o.base,c):c}dynamicRef(a,r){const o=this.bookended(a,r);if(o===void 0)return this.ref(a,r);const{initial:c,name:f}=o,h=this.check(c.node,c.base),y=this.dynamicLookup(f,(p,g)=>this.check(p,g)),m=this.scope;return p=>{for(let g=0;g<m.length;g++){const b=y(m[g]);if(b!==null)return b(p)}return h(p)}}bookended(a,r){const o=this.r.resolve(a,r),c=as(a,r),f=c.slice(ss(c).length+1),h=ue(o.node)&&o.node.$dynamicAnchor===f;if(!(f===""||f.startsWith("/")||!h)){if(!this.dynamic)throw ig;return{initial:o,name:f}}}dynamicLookup(a,r){const o=new Map;return c=>{const f=`${c}#${a}`;let h=o.get(f);if(h===void 0){const y=this.r.dynamicAnchors.get(f);h=y===void 0?null:r(y,this.r.baseOf.get(y)??c),o.set(f,h)}return h}}tagged(a,r){if(a.length<2)return;const o=[];for(const f of a){if(!ue(f))return;const h=typeof f.$ref=="string"&&Object.keys(f).length===1?f.$ref:void 0,y=h===void 0?f:this.r.resolve(h,this.r.baseFor(f,r)).node;if(!ue(y))return;o.push(y)}const c=o[0].properties;if(ue(c))for(const f of Object.keys(c)){const h=o.map(y=>Qb(y,f));if(!(h.some(y=>y===void 0)||new Set(h).size!==h.length))return yb(f,h,a.map(y=>this.check(y,r)))}}stringGroup(a,r){const o=gn(a.minLength)??0,c=gn(a.maxLength)??Number.POSITIVE_INFINITY,f=typeof a.pattern=="string"?Ca(a.pattern):void 0,h=this.formats!==void 0&&typeof a.format=="string"&&Object.hasOwn(this.formats,a.format)?this.formats[a.format]:void 0;if(!(o===0&&c===Number.POSITIVE_INFINITY&&f===void 0&&h===void 0))return nb(r,o,c,f,h)}numberGroup(a,r){const o=er(a.minimum),c=er(a.maximum),f=er(a.exclusiveMinimum),h=er(a.exclusiveMaximum),y=er(a.multipleOf);if([o,c,f,h,y].every(p=>p===void 0))return;const m=Number.POSITIVE_INFINITY;return ab(r,o??-m,c??m,f??-m,h??m,y)}objectGroup(a,r,o){const c=Gb.every(b=>a[b]===void 0),f=this.objectCore(a,r,c?o?Pp:cr:to);if(f!==void 0&&c)return f;const h=f===void 0?[]:[f];a.propertyNames!==void 0&&h.push(ob(this.check(a.propertyNames,r)));const y=gn(a.minProperties),m=gn(a.maxProperties);(y!==void 0||m!==void 0)&&h.push(cb(y??0,m??Number.POSITIVE_INFINITY));const p=[],g=[];if(this.draft!=="7"){for(const[b,x]of Xs(a.dependentRequired))Array.isArray(x)&&p.push([b,x]);for(const[b,x]of Xs(a.dependentSchemas))g.push([b,this.check(x,r)])}for(const[b,x]of Xs(a.dependencies))Array.isArray(x)?p.push([b,x]):g.push([b,this.check(x,r)]);return p.length>0&&h.push(ub(p)),g.length>0&&h.push(fb(g)),h.length===0?o?Bm:void 0:sb(Bl(h),o)}objectCore(a,r,o){const c=ue(a.properties)?a.properties:{},f=Array.isArray(a.required)?a.required.filter(U=>typeof U=="string"):[],h=ue(a.patternProperties)?a.patternProperties:{},y=a.additionalProperties,m=Object.keys(c),p=Object.keys(h);if(m.length+f.length+p.length===0&&(y===void 0||y===!0))return;const g=[];for(const U of m){const G=this.check(c[U],r),L=qm(G),V=(L?.[0]??0)|(f.includes(U)?ur:0)|(U in Object.prototype?$m:0);g.push(U,L===void 0?G:L[1],V)}const b=f.filter(U=>!Object.hasOwn(c,U)),x=p.map(U=>[Ca(U),this.check(h[U],r)]),k=y===void 0||y===!0?void 0:this.check(y,r);if(x.length===0&&b.length===0&&(k===void 0||y===!1)){const U=m.filter(G=>f.includes(G)).length;return rb(g,U,y===!1,o)}return lb(g,m,b,x,k,o)}arrayGroup(a,r,o){let c=[],f;Array.isArray(a.items)?(c=a.items,f=a.additionalItems):(this.draft!=="7"&&Array.isArray(a.prefixItems)&&(c=a.prefixItems),f=a.items);const h=c.map(b=>this.check(b,r)),y=f===void 0||f===!0?void 0:this.check(f,r),m=gn(a.minItems),p=gn(a.maxItems);if(a.contains===void 0&&a.uniqueItems!==!0&&(h.length>0||y!==void 0))return Qm(o?Pp:cr,m??0,p??Number.POSITIVE_INFINITY,h,y);const g=[];if((h.length>0||y!==void 0)&&g.push(hb(h,y)),(m!==void 0||p!==void 0)&&g.push(pb(m??0,p??Number.POSITIVE_INFINITY)),a.contains!==void 0){const b=this.draft==="7"?1:gn(a.minContains)??1,x=this.draft==="7"?Number.POSITIVE_INFINITY:gn(a.maxContains)??Number.POSITIVE_INFINITY;g.push(Zm(this.check(a.contains,r),b,x))}return a.uniqueItems===!0&&g.push(Km),g.length===0?o?Lm:void 0:ib(Bl(g),o)}annotating(a,r){if(a===!0)return Cb;if(a===!1)return Rb;if(!ue(a))throw new Error(`A schema must be an object or a boolean, got ${JSON.stringify(a)}`);const o=this.annotatingCache.get(a);if(o!==void 0)return o;const c={check:void 0};this.annotatingCache.set(a,Mb(c));const f=this.buildAnnotating(a,this.r.baseFor(a,r));return c.check=f,this.annotatingCache.set(a,f),f}buildAnnotating(a,r){const o={};let c=!1;for(const p of Object.keys(a))$b.has(p)?c=!0:o[p]=a[p];const f=this.plain(o,r),h=[];c&&this.annotatingParts(a,r,h);const y=h.length===0?wb(f):Ib(f,h),m=a.unevaluatedProperties!==void 0||a.unevaluatedItems!==void 0?Db(y):y;return this.dynamic&&this.r.isResource(a,r)?em(this.scope,r,m):m}annotatingParts(a,r,o){if(a.properties!==void 0||a.patternProperties!==void 0||a.additionalProperties!==void 0){const c=Xs(a.properties).map(([y,m])=>[y,this.check(m,r)]),f=Xs(a.patternProperties).map(([y,m])=>[Ca(y),this.check(m,r)]),h=a.additionalProperties===void 0?void 0:this.check(a.additionalProperties,r);o.push(Ub(c,f,h))}if(a.prefixItems!==void 0||a.items!==void 0||a.contains!==void 0){const c=Array.isArray(a.prefixItems)?a.prefixItems:Array.isArray(a.items)?a.items:[],f=Array.isArray(a.items)?a.additionalItems:a.items;o.push(Lb(c.map(h=>this.check(h,r)),f===void 0?void 0:this.check(f,r),a.contains===void 0?void 0:this.check(a.contains,r),gn(a.minContains)??1,gn(a.maxContains)??Number.POSITIVE_INFINITY))}if(Array.isArray(a.allOf))for(const c of a.allOf)o.push(this.annotating(c,r));if(Array.isArray(a.anyOf)&&o.push(tm(a.anyOf.map(c=>this.annotating(c,r)),!1)),Array.isArray(a.oneOf)&&o.push(tm(a.oneOf.map(c=>this.annotating(c,r)),!0)),a.if!==void 0){const c=a.then===void 0?void 0:this.annotating(a.then,r),f=a.else===void 0?void 0:this.annotating(a.else,r);o.push(Bb(this.annotating(a.if,r),c,f))}typeof a.$ref=="string"&&o.push(this.annotatingRef(a.$ref,r)),typeof a.$dynamicRef=="string"&&o.push(this.annotatingDynamicRef(a.$dynamicRef,r));for(const[c,f]of Xs(a.dependentSchemas))o.push(Hb(c,this.annotating(f,r)));a.unevaluatedProperties!==void 0&&o.push(qb(this.check(a.unevaluatedProperties,r))),a.unevaluatedItems!==void 0&&o.push(Yb(this.check(a.unevaluatedItems,r)))}annotatingRef(a,r){const o=this.r.resolve(a,r),c=this.annotating(o.node,o.base);return this.dynamic&&o.base!==r?em(this.scope,o.base,c):c}annotatingDynamicRef(a,r){const o=this.bookended(a,r);if(o===void 0)return this.annotatingRef(a,r);const{initial:c,name:f}=o,h=this.annotating(c.node,c.base),y=this.dynamicLookup(f,(p,g)=>this.annotating(p,g)),m=this.scope;return(p,g)=>{for(let b=0;b<m.length;b++){const x=y(m[b]);if(x!==null)return x(p,g)}return h(p,g)}}},rg=new Set(["$schema","$comment","title","description","default","examples","deprecated","readOnly","writeOnly","$defs","definitions","contentEncoding","contentMediaType","minContains","maxContains","$vocabulary"]),Gb=["propertyNames","minProperties","maxProperties","dependentRequired","dependentSchemas","dependencies"],$b=new Set(["properties","patternProperties","additionalProperties","prefixItems","items","additionalItems","contains","minContains","maxContains","allOf","anyOf","oneOf","if","then","else","$ref","$dynamicRef","dependentSchemas","unevaluatedProperties","unevaluatedItems"]);function Vb(a,r){const o=[];for(const c of a){if(!ue(c)||!Object.hasOwn(c,"const"))return;for(const f of Object.keys(c))if(f!=="const"&&!rg.has(f))return;if(typeof c.const=="object"&&c.const!==null||r&&o.includes(c.const))return;o.push(c.const)}return Vu(o)}function Xb(a){const r=[],o=[];for(const c of a){const f=Pb.get(c);f===void 0?o.push(c):r.push(f)}return r.length===0?Fm(o):eb(Vm(r),o)}var Pb=new Map([...eo].map(([a,r])=>[r,a]));function Qb(a,r){const o=a.properties;if(a.type!=="object"||!Array.isArray(a.required)||!a.required.includes(r))return;const c=ue(o)?o[r]:void 0;if(!(!ue(c)||!Object.hasOwn(c,"const")))return typeof c.const=="object"&&c.const!==null?void 0:c.const}function er(a){return typeof a=="number"||typeof a=="bigint"?a:void 0}function gn(a){return typeof a=="number"?a:void 0}function Xs(a){return ue(a)?Object.entries(a):[]}var Zb=class{c;schema;memo=void 0;constructor(a,r){this.c=a,this.schema=r,a.root()}errors(a){const r=[];try{this.walk(this.schema,this.c.r.rootBase,a,"",r)}finally{this.memo=void 0}return r.length===0&&r.push({path:"",keyword:"schema",message:"invalid"}),r}ok(a,r,o){return this.c.check(a,r)(o)}walk(a,r,o,c,f){if(a===!0)return;if(a===!1){f.push({path:c,keyword:"false",message:"no value is allowed here"});return}if(!ue(a))return;const h=this.c.r.baseFor(a,r);if(this.ok(a,h,o))return;const y=f.length,m=(p,g,b=c)=>{f.push({path:b,keyword:p,message:g})};if(this.c.draft==="7"&&typeof a.$ref=="string"){this.walkRef(a.$ref,h,o,c,f);return}if(a.type!==void 0){const p=Array.isArray(a.type)?a.type:[a.type];if(!p.map(b=>(typeof b=="string"?eo.get(b):void 0)??Yu).some(b=>b(o))){m("type",`expected ${p.join(" or ")}, got ${Jb(o)}`);return}}if(Array.isArray(a.enum)&&!Vu(a.enum)(o)&&m("enum",`expected one of ${am(a.enum)}`),Object.hasOwn(a,"const")&&!Jm(a.const)(o)&&m("const",`expected ${JSON.stringify(a.const)}`),typeof o=="string"&&a.type!=="bytes"&&this.walkString(a,o,m),o instanceof Uint8Array&&a.type==="bytes"&&this.walkBytes(a,o,m),(typeof o=="number"||typeof o=="bigint")&&this.walkNumber(a,o,m),sn(o)&&this.walkObject(a,h,o,c,f,m),Array.isArray(o)&&this.walkArray(a,h,o,c,f,m),Array.isArray(a.allOf))for(const p of a.allOf)this.walk(p,h,o,c,f);if(Array.isArray(a.anyOf)&&this.walkUnion(a.anyOf,h,o,c,f,!1),Array.isArray(a.oneOf)&&this.walkUnion(a.oneOf,h,o,c,f,!0),a.not!==void 0&&this.ok(a.not,h,o)&&m("not","must not match the schema in not"),a.if!==void 0){const p=this.ok(a.if,h,o)?a.then:a.else;p!==void 0&&this.walk(p,h,o,c,f)}typeof a.$ref=="string"&&this.walkRef(a.$ref,h,o,c,f),f.length===y&&(a.unevaluatedProperties!==void 0||a.unevaluatedItems!==void 0)&&this.walkUnevaluated(a,h,o,c,f),f.length===y&&typeof a.$dynamicRef=="string"&&m("$dynamicRef","does not match the dynamically referenced schema")}walkRef(a,r,o,c,f){const h=this.c.r.resolve(a,r);if(h.node===!1&&this.c.r.isUnresolved(a,r)){f.push({path:c,keyword:"$ref",message:`unresolved reference ${a}`});return}if(!ue(h.node)||typeof o!="object"||o===null){this.walk(h.node,h.base,o,c,f);return}this.memo??=new Map;let y=this.memo.get(h.node);const m=y?.get(o);if(m!==void 0&&m.path===c){f.push(...m.errors);return}const p=[];this.walk(h.node,h.base,o,c,p),y===void 0&&(y=new Map,this.memo.set(h.node,y)),y.set(o,{path:c,errors:p}),f.push(...p)}walkString(a,r,o){const c=Nu(r);typeof a.minLength=="number"&&c<a.minLength&&o("minLength",`expected at least ${a.minLength} characters`),typeof a.maxLength=="number"&&c>a.maxLength&&o("maxLength",`expected at most ${a.maxLength} characters`),typeof a.pattern=="string"&&!Ca(a.pattern).test(r)&&o("pattern",`expected to match ${a.pattern}`);const f=this.c.formats,h=f!==void 0&&typeof a.format=="string"&&Object.hasOwn(f,a.format)?f[a.format]:void 0;h!==void 0&&!h(r)&&o("format",`expected format ${a.format}`)}walkBytes(a,r,o){typeof a.minLength=="number"&&r.length<a.minLength&&o("minLength",`expected at least ${a.minLength} bytes`),typeof a.maxLength=="number"&&r.length>a.maxLength&&o("maxLength",`expected at most ${a.maxLength} bytes`)}walkNumber(a,r,o){const{minimum:c,maximum:f,exclusiveMinimum:h,exclusiveMaximum:y,multipleOf:m}=a;tr(c)&&r<c&&o("minimum",`expected >= ${c}`),tr(f)&&r>f&&o("maximum",`expected <= ${f}`),tr(h)&&r<=h&&o("exclusiveMinimum",`expected > ${h}`),tr(y)&&r>=y&&o("exclusiveMaximum",`expected < ${y}`),tr(m)&&!Pm(r,m)&&o("multipleOf",`expected a multiple of ${m}`)}walkObject(a,r,o,c,f,h){const y=ue(a.properties)?a.properties:{},m=Array.isArray(a.required)?a.required:[];for(const x of m){if(typeof x!="string")continue;const k=o[x]===void 0&&Object.hasOwn(y,x)&&this.ok(y[x],r,void 0);(!Object.hasOwn(o,x)||o[x]===void 0&&!k)&&h("required","missing",Tn(c,x))}for(const x of Object.keys(y))Object.hasOwn(o,x)&&o[x]!==void 0&&this.walk(y[x],r,o[x],Tn(c,x),f);const p=ue(a.patternProperties)?Object.entries(a.patternProperties):[];for(const x of Object.keys(o)){let k=Object.hasOwn(y,x);for(const[U,G]of p)Ca(U).test(x)&&(k=!0,this.walk(G,r,o[x],Tn(c,x),f));!k&&a.additionalProperties!==void 0&&(a.additionalProperties===!1?h("additionalProperties","unknown field",Tn(c,x)):this.walk(a.additionalProperties,r,o[x],Tn(c,x),f)),a.propertyNames!==void 0&&!this.ok(a.propertyNames,r,x)&&h("propertyNames","invalid property name",Tn(c,x))}const g=Object.keys(o).length;typeof a.minProperties=="number"&&g<a.minProperties&&h("minProperties",`expected at least ${a.minProperties} properties`),typeof a.maxProperties=="number"&&g>a.maxProperties&&h("maxProperties",`expected at most ${a.maxProperties} properties`);const b={...this.c.draft==="7"||!ue(a.dependentRequired)?{}:a.dependentRequired,...ue(a.dependencies)?a.dependencies:{}};for(const[x,k]of Object.entries(b))if(Object.hasOwn(o,x))if(!Array.isArray(k))this.walk(k,r,o,c,f);else for(const U of k)Object.hasOwn(o,U)||h("dependentRequired",`required when ${x} is present`,Tn(c,U));if(this.c.draft!=="7"&&ue(a.dependentSchemas))for(const[x,k]of Object.entries(a.dependentSchemas))Object.hasOwn(o,x)&&this.walk(k,r,o,c,f)}walkArray(a,r,o,c,f,h){let y=[],m;Array.isArray(a.items)?(y=a.items,m=a.additionalItems):(this.c.draft!=="7"&&Array.isArray(a.prefixItems)&&(y=a.prefixItems),m=a.items);for(let p=0;p<o.length;p++){const g=p<y.length?y[p]:m;g!==void 0&&this.walk(g,r,o[p],`${c}/${p}`,f)}if(typeof a.minItems=="number"&&o.length<a.minItems&&h("minItems",`expected at least ${a.minItems} items`),typeof a.maxItems=="number"&&o.length>a.maxItems&&h("maxItems",`expected at most ${a.maxItems} items`),a.uniqueItems===!0&&!Km(o)&&h("uniqueItems","expected unique items"),a.contains!==void 0){const p=this.c.draft==="7",g=p||typeof a.minContains!="number"?1:a.minContains,b=p||typeof a.maxContains!="number"?Number.POSITIVE_INFINITY:a.maxContains;Zm(this.c.check(a.contains,r),g,b)(o)||h("contains",Kb(g,b))}}walkUnion(a,r,o,c,f,h){const y=a.filter(b=>this.ok(b,r,o)).length;if(y===1||!h&&y>0)return;const m=h?"oneOf":"anyOf";if(y>1){f.push({path:c,keyword:m,message:"matches more than one alternative"});return}const p=this.tagOf(a,r);if(p!==void 0&&sn(o)){const b=p.values.indexOf(o[p.key]);b<0?f.push({path:Tn(c,p.key),keyword:m,message:`expected one of ${am(p.values)}`}):this.walk(a[b],r,o,c,f);return}let g;for(const b of a){const x=[];if(this.walk(b,r,o,c,x),x.length===0)continue;const k=sn(o)?this.declaredKeys(b,r,o):0;(g===void 0||k>g.declared||k===g.declared&&x[0].path.length>g.errors[0].path.length)&&(g={errors:x,declared:k})}f.push(...g?.errors??[{path:c,keyword:m,message:"matches no alternative"}])}declaredKeys(a,r,o){const c=ue(a)&&typeof a.$ref=="string"?this.c.r.resolve(a.$ref,this.c.r.baseFor(a,r)).node:a,f=ue(c)&&ue(c.properties)?c.properties:{};return Object.keys(o).filter(h=>Object.hasOwn(f,h)).length}tagOf(a,r){const o=a.map(f=>ue(f)&&typeof f.$ref=="string"?this.c.r.resolve(f.$ref,this.c.r.baseFor(f,r)).node:f),c=o[0];if(!(!ue(c)||!ue(c.properties)))for(const f of Object.keys(c.properties)){const h=o.map(m=>{const p=ue(m)&&ue(m.properties)?m.properties[f]:void 0;return ue(p)?p.const:void 0});if(h.every(m=>m!==void 0&&(typeof m!="object"||m===null))&&new Set(h).size===h.length)return{key:f,values:h}}}walkUnevaluated(a,r,o,c,f){const{unevaluatedProperties:h,unevaluatedItems:y,$id:m,...p}=a,g=vr();if(this.c.annotating(p,r)(o,g),sn(o)&&h!==void 0&&!g.allProps)for(const b of Object.keys(o))g.props?.has(b)||(h===!1?f.push({path:Tn(c,b),keyword:"unevaluatedProperties",message:"unknown field"}):this.walk(h,r,o[b],Tn(c,b),f));if(Array.isArray(o)&&y!==void 0&&!g.allItems)for(let b=g.items;b<o.length;b++)g.indexes?.has(b)||(y===!1?f.push({path:`${c}/${b}`,keyword:"unevaluatedItems",message:"unexpected item"}):this.walk(y,r,o[b],`${c}/${b}`,f))}},xu=20;function am(a){return a.length<=xu?JSON.stringify(a):`${JSON.stringify(a.slice(0,xu)).slice(0,-1)}, ... and ${a.length-xu} more]`}function Kb(a,r){return r===Number.POSITIVE_INFINITY?`expected at least ${a} matching ${a===1?"item":"items"}`:a===0?`expected at most ${r} matching ${r===1?"item":"items"}`:`expected between ${a} and ${r} matching items`}function tr(a){return typeof a=="number"||typeof a=="bigint"}function Tn(a,r){return`${a}/${String(r).replace(/~/g,"~0").replace(/\//g,"~1")}`}function Jb(a){return a===null?"null":Array.isArray(a)?"array":a instanceof Uint8Array?"bytes":typeof a=="bigint"?"bigint":typeof a=="number"&&Number.isInteger(a)?"integer":typeof a=="number"&&!Number.isFinite(a)?String(a):typeof a}function Fb(a,r=Wb){const o=tx(a,r);return r.coerce===!0?new ex(a,r,o):new lg(a,r,o)}var Wb=Object.freeze({}),lg=class{check;schema;options;explainer=void 0;constructor(a,r,o){this.check=o,this.schema=a,this.options=r}errors(a){return this.check(a)?[]:(this.explainer??=new Zb(Pu(this.schema,this.options),this.schema),this.explainer.errors(a))}validate(a){return this.check(a)?{ok:!0,value:a}:{ok:!1,errors:this.errors(a)}}},ex=class extends lg{coercer=void 0;coerce(a){return this.coercer??=new _b(Pu(this.schema,this.options),this.schema),this.coercer.coerce(a)}parse(a){return this.validate(this.coerce(a))}};function tx(a,r){return Pu(a,r).root()}function Pu(a,r){const o=new nm(a,r,!1);try{return o.root(),o}catch(c){if(c!==ig)throw c;return new nm(a,r,!0)}}var nx=[0,31,28,31,30,31,30,31,31,30,31,30,31],ax=/^(\d\d\d\d)-(\d\d)-(\d\d)$/;function sx(a){return a%4===0&&(a%100!==0||a%400===0)}function og(a){const r=ax.exec(a);if(!r)return!1;const o=+r[1],c=+r[2],f=+r[3];return c>=1&&c<=12&&f>=1&&f<=(c===2&&sx(o)?29:nx[c])}var ix=/^(\d\d):(\d\d):(\d\d)(?:\.\d+)?(?:([Zz])|([+-])(\d\d):(\d\d))?$/;function cg(a,r=!0){const o=ix.exec(a);if(!o||r&&!o[4]&&!o[5])return!1;const c=+o[1],f=+o[2],h=+o[3];if(c>23||f>59||h>60)return!1;if(o[5]){const b=+o[6],x=+o[7];if(b>23||x>59)return!1}if(h<60)return!0;const y=o[5]==="-"?-1:1,m=+(o[6]||0),p=+(o[7]||0);return((c*60+f-y*(m*60+p))%1440+1440)%1440===1439}function rx(a){const r=a.split(/T/i);return r.length===2&&og(r[0])&&cg(r[1])}var lx=/^P((\d+Y(\d+M(\d+D)?)?|\d+M(\d+D)?|\d+D)(T(\d+H(\d+M(\d+S)?)?|\d+M(\d+S)?|\d+S))?|T(\d+H(\d+M(\d+S)?)?|\d+M(\d+S)?|\d+S)|\d+W)$/;function ox(a){return lx.test(a)}var cx=/^(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[^"\\]|\\[\x20-\x7e])*")@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*|\[(?:IPv6:[a-f0-9:]+|(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])(?:\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3})\])$/i;function ux(a){return cx.test(a)}var fx=/^(?!-).*(?<!-)$/,dx=/^(?!..--)/,hx=/^[a-zA-Z0-9-]*$/,Qu=/[^\p{ASCII}]/u,px=/[0-9]/,mx=/[\u{0660}-\u{0669}]/u,gx=/[\u{06f0}-\u{06f9}]/u,vx=/[\u{002e}\u{002c}\u{003a}\u{002f}]/u,yx=/[\u{002d}\u{002b}]/u,ug=/\p{Mn}/u,bx=/\p{Mc}/u,xx=/[\p{Mn}\p{Mc}\p{Me}]/u,fg=/\p{L}/u,Ex=/\p{Nd}/u,Sx=/\p{Script=Greek}/u,dg=/\p{Script=Hebrew}/u,Ax=/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,_x=/[\p{Script=Arabic}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Mandaic}]/u,sm=/[\u{094d}\u{09cd}\u{0a4d}\u{0acd}\u{0b4d}\u{0bcd}\u{0c4d}\u{0ccd}\u{0d3b}\u{0d3c}\u{0d4d}\u{0dca}\u{1b44}\u{1baa}\u{1bab}\u{a9c0}\u{11046}\u{1107f}\u{110b9}\u{11133}\u{11134}\u{111c0}\u{11235}\u{1134d}\u{11442}\u{114c2}\u{115bf}\u{1163f}\u{116b6}\u{11c3f}\u{11d44}\u{11d45}]/u,Ox=/[\u{0640}\u{07fa}\u{302e}\u{302f}\u{3031}\u{3032}\u{3033}\u{3034}\u{3035}\u{303b}]/u,Nx=/[\u{00b7}\u{0375}\u{05f3}\u{05f4}\u{200c}\u{200d}\u{30fb}]/u,jx=/[\u{00df}\u{03c2}\u{06fd}\u{06fe}\u{0f0b}\u{3007}]/u,Tx=new RegExp([px,gx].map(a=>a.source).join("|"),"u"),kx=new RegExp([fg,yx,vx,Ex,ug,bx,Nx,jx].map(a=>a.source).join("|"),"u");function Cx(a){return fx.test(a)&&dx.test(a)&&hx.test(a)}var xn=36,nr=1,dr=26,Rx=38,Mx=700,hg=72,pg=128;function Eu(){throw null}function mg(a){return a.toLowerCase().startsWith("xn--")}function gg(a,r,o){a=o?Math.floor(a/Mx):a>>1,a+=Math.floor(a/r);let c=0;for(;a>(xn-nr)*dr>>1;)a=Math.floor(a/(xn-nr)),c+=xn;return c+Math.floor((xn-nr+1)*a/(a+Rx))}function vg(a){const r=[];let o=pg,c=0,f=hg;const h=a.lastIndexOf("-");if(h>0)for(let m=0;m<h;m++){const p=a.charCodeAt(m);p>=128&&Eu(),r.push(p)}let y=h<0?0:h+1;for(;y<a.length;){const m=c;let p=1,g=xn;for(;;){y>=a.length&&Eu();const x=a.charCodeAt(y++);let k;x>=97&&x<=122?k=x-97:x>=48&&x<=57?k=x-48+26:Eu(),c+=k*p;const U=g<=f?nr:g>=f+dr?dr:g-f;if(k<U)break;p*=xn-U,g+=xn}const b=r.length+1;f=gg(c-m,b,m===0),o+=Math.floor(c/b),c%=b,r.splice(c,0,o),c++}return String.fromCodePoint(...r)}function im(a){return a<26?String.fromCharCode(a+97):String.fromCharCode(a-26+48)}var wx=new RegExp(Qu.source,"gu");function zx(a){const r=a.replace(wx,""),o=r.length,c=o>0?[r,"-"]:[],f=Array.from(a,g=>g.codePointAt(0));let h=pg,y=0,m=hg,p=o;for(;p<f.length;){let g=1/0;for(const b of f)b>=h&&b<g&&(g=b);y+=(g-h)*(p+1),h=g;for(const b of f)if(b<h&&y++,b===h){let x=y;for(let k=xn;;k+=xn){const U=k<=m?nr:k>=m+dr?dr:k-m;if(x<U)break;const G=U+(x-U)%(xn-U);c.push(im(G)),x=Math.floor((x-U)/(xn-U))}c.push(im(x)),m=gg(y,p+1,p===o),y=0,p++}y++,h++}return c.join("")}var Dx=/^(?:R|AL|AN|EN|ES|CS|ET|ON|BN|NSM)$/,rm=/^(?:L|EN|ES|CS|ET|ON|BN|NSM)$/,Ix=/^(?:R|AL|AN)$/;function Ux(a){if(mg(a))try{return Tu(vg(a.slice(4).toLowerCase()))}catch{return!1}return Tu(a)}function yg(a){const r=String.fromCodePoint(a);return Tx.test(r)?"EN":mx.test(r)?"AN":ug.test(r)?"NSM":dg.test(r)?"R":_x.test(r)?"AL":fg.test(r)?"L":"ON"}function Tu(a){for(const r of a)if(Ix.test(yg(r.codePointAt(0))))return!0;return!1}function bg(a){let r=!1,o=rm,c=!1,f=!1,h=!0;for(const y of a){const m=yg(y.codePointAt(0));if(h){if(m!=="L"&&m!=="R"&&m!=="AL")return!1;r=m==="R"||m==="AL",o=r?Dx:rm,h=!1}if(!o.test(m))return!1;m==="EN"?c=!0:m==="AN"&&(f=!0)}return!(r&&c&&f)}function Lx(a){return Qu.test(a)&&zx(a).length+4>63}function Bx(a){return a[0]==="-"||a[a.length-1]==="-"?!0:a.slice(2).join("").startsWith("--")}function xg(a){if(Lx(a)||Tu(a)&&!bg(a))return!1;const r=[...a],o=r.map(h=>h.codePointAt(0)),c=o.length;if(Bx(r)||xx.test(r[0]))return!1;let f=!1;for(let h=0;h<c;h++){const y=o[h],m=r[h];if(Ox.test(m)||!kx.test(m))return!1;Ax.test(m)&&(f=!0);const p=o[h-1],g=o[h+1];switch(y){case 183:if(p!==108||g!==108)return!1;break;case 885:if(!g||!Sx.test(r[h+1]))return!1;break;case 1523:case 1524:if(!p||!dg.test(r[h-1]))return!1;break;case 8204:if(!p||p<128&&!sm.test(r[h-1]))return!1;break;case 8205:if(!p||!sm.test(r[h-1]))return!1;break}}return!(a.includes("・")&&!f)}function Eg(a){if(!mg(a))return!1;try{const r=a.slice(4).toLowerCase();if(r.lastIndexOf("-")===0)return!1;const o=vg(r);return Qu.test(o)?xg(o):!1}catch{return!1}}function Hx(a){return a.length>0&&a.length<=63}function qx(a){return Hx(a)&&(Eg(a)||Cx(a))}function Yx(a){return a.length===0||a.length>253||a.charCodeAt(a.length-1)===46?!1:a.split(".").every(r=>qx(r))}function Gx(a){return a.length>0&&a.length<=63}function $x(a){return Gx(a)&&(Eg(a)||xg(a))}function Vx(a){return a.replace(/[\uff01-\uff5e]/g,r=>String.fromCharCode(r.charCodeAt(0)-65248)).normalize("NFC").replace(/[\u00ad\u034f\u180b-\u180d\u200b\ufe00-\ufe0f\u{e0100}-\u{e01ef}]/gu,"").replace(/[\u002E\u3002\uFF0E\uFF61]/g,".")}function Xx(a){if(a.length===0||a.includes(" "))return!1;const r=Vx(a);if(r.length>253)return!1;const o=r.split("."),c=o.some(f=>Ux(f));return o.every(f=>$x(f)&&(!c||bg(f)))}function Px(a){return Yx(a)}var Qx=/^(?:[A-Za-z0-9!#$%&'*+/=?^_`{|}~\u{0080}-\u{10FFFF}-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~\u{0080}-\u{10FFFF}-]+)*|"(?:[^"\\]|\\.)*")@[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,62})(?<!-)(?:\.[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,62})(?<!-))*$/iu;function Zx(a){return Qx.test(a.normalize("NFC"))}function Kx(a){return Xx(a)}var Jx=/^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;function Fx(a){return Jx.test(a)}var Wx=/^(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:)?[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)$/i;function e2(a){return Wx.test(a)}var t2=2048,n2=/\[[vV][0-9a-fA-F]+\.[^\]]+\]/,a2=/[\x00-\x20<>^`{|}\\]/,s2=/%(?![0-9a-fA-F]{2})/;function i2(a){return a.length<t2?a.replace(n2,"[::1]"):a}function r2(a){return a2.test(a)||s2.test(a)?!1:URL.canParse(i2(a))}var l2=/[\x00-\x20\x7F\\]|%(?![0-9a-fA-F]{2})/,o2=/^[a-zA-Z][a-zA-Z0-9+\-.]*\/\//;function c2(a){return!l2.test(a)&&!o2.test(a)&&URL.canParse(a,"http://example.com")}var u2=/^(?:\/(?:[^~/]|~0|~1)*)*$/;function f2(a){return u2.test(a)}var d2=/^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i;function h2(a){return d2.test(a)}function p2(a){try{return new RegExp(a,"u"),!0}catch{return!1}}var m2=/^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/;function g2(a){return m2.test(a)}var v2=/^[a-z][a-z0-9+\-.]*:(?:\/\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:[\da-f]{1,4}:){6}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|::(?:[\da-f]{1,4}:){5}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:[\da-f]{1,4})?::(?:[\da-f]{1,4}:){4}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,1}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){3}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,2}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){2}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,3}[\da-f]{1,4})?::[\da-f]{1,4}:(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,4}[\da-f]{1,4})?::(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,5}[\da-f]{1,4})?::[\da-f]{1,4}|(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?::)|v[0-9a-f]+\.[-a-z0-9._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;function y2(a){return v2.test(a)}var b2=/^(?:[a-z][a-z0-9+\-.]*:(?:\/\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:[\da-f]{1,4}:){6}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|::(?:[\da-f]{1,4}:){5}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:[\da-f]{1,4})?::(?:[\da-f]{1,4}:){4}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,1}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){3}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,2}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){2}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,3}[\da-f]{1,4})?::[\da-f]{1,4}:(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,4}[\da-f]{1,4})?::(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,5}[\da-f]{1,4})?::[\da-f]{1,4}|(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?::)|v[0-9a-f]+\.[-a-z0-9._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:\/\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:[\da-f]{1,4}:){6}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|::(?:[\da-f]{1,4}:){5}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:[\da-f]{1,4})?::(?:[\da-f]{1,4}:){4}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,1}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){3}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,2}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){2}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,3}[\da-f]{1,4})?::[\da-f]{1,4}:(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,4}[\da-f]{1,4})?::(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,5}[\da-f]{1,4})?::[\da-f]{1,4}|(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?::)|v[0-9a-f]+\.[-a-z0-9._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?)(?:\?(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;function x2(a){return b2.test(a)}var E2=/^(?:(?:[^\x00-\x20"<>%\\^`{|}\x7f]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9]\d{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9]\d{0,3}|\*)?)*\})*$/i;function S2(a){return E2.test(a)}function A2(a){return URL.canParse(a)}var _2=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;function O2(a){return _2.test(a)}var N2=Object.freeze({date:og,"date-time":rx,duration:ox,email:ux,hostname:Px,"idn-email":Zx,"idn-hostname":Kx,ipv4:Fx,ipv6:e2,iri:r2,"iri-reference":c2,"json-pointer":f2,"json-pointer-uri-fragment":h2,regex:p2,"relative-json-pointer":g2,time:cg,uri:y2,"uri-reference":x2,"uri-template":S2,url:A2,uuid:O2}),lm=new WeakMap;function j2(a){const r=lm.get(a);if(r)return r;const o=Fb(a,{formats:N2,coerce:!0,unresolvedRefs:"reject"});return lm.set(a,o),o}function T2(a){return a===""?"root":a.slice(1).split("/").map(r=>r.replace(/~1/g,"/").replace(/~0/g,"~")).join(".")}function k2(a,r){if(r.argumentsError)throw new Error(`Invalid arguments for tool "${r.name}": ${r.argumentsError}`);const o=j2(a.parameters).parse(structuredClone(r.arguments));if(o.ok)return o.value;const c=o.errors.map(h=>`  - ${T2(h.path)}: ${h.message}`).join(`
`),f=`Validation failed for tool "${r.name}":
${c}

Received arguments:
${JSON.stringify(r.arguments,null,2)}`;throw new Error(f)}function C2(){throw new Error("No default stream function configured. Pass streamFn explicitly or call setDefaultStreamFn().")}var R2={attribution:B1,client:"pi-agent-core"};async function Sg(a,r,o,c,f,h){const y=Ag(r,a),m=[...y],p={...r,messages:[...r.messages,...y]};await c({type:"agent_start"}),await c({type:"turn_start"});for(const g of y)await c({type:"message_start",message:g}),await c({type:"message_end",message:g});return await M2(p,m,o,f,c,h??C2()),m}async function M2(a,r,o,c,f,h){let y=a,m=o,p,g=!1,b=await m.getSteeringMessages?.()||[];for(;;){let x=!0;for(;x||b.length>0;){let U=[];if(p){const te=await m.prepareNextTurn?.(p);te&&(y=te.context??y,U=te.messages??[],m={...m,model:te.model??m.model,reasoning:te.thinkingLevel===void 0?m.reasoning:te.thinkingLevel==="off"?void 0:te.thinkingLevel}),b.length===0&&(b=await m.getSteeringMessages?.()||[]),await f({type:"turn_start"})}for(const te of Ag(y,[...U,...b]))await f({type:"message_start",message:te}),await f({type:"message_end",message:te}),y.messages.push(te),r.push(te);b=[];const G=await m.prepareRequest?.({context:y,model:m.model,thinkingLevel:m.reasoning??"off"},c);G&&(y=G.context??y,m={...m,model:G.model??m.model,reasoning:G.thinkingLevel===void 0?m.reasoning:G.thinkingLevel==="off"?void 0:G.thinkingLevel});const L=await z2(y,m,c,f,h);if(r.push(L),L.stopReason==="error"||L.stopReason==="aborted"){p={message:L,toolResults:[],context:y,newMessages:r},await m.finishTurn?.(p,c),await f({type:"turn_end",message:L,toolResults:[]}),await f({type:"agent_end",messages:r});return}const V=L.content.filter(te=>te.type==="toolCall"),Oe=[];if(x=!1,V.length>0){const te=L.stopReason==="length"?await D2(V,f):await I2(y,L,m,c,f);Oe.push(...te.messages),x=!te.terminate;for(const Ne of Oe)y.messages.push(Ne),r.push(Ne)}p={message:L,toolResults:Oe,context:y,newMessages:r};const ce=await m.finishTurn?.(p,c);if(await f({type:"turn_end",message:L,toolResults:Oe}),ce?.action==="end"){await f({type:"agent_end",messages:r});return}g=ce?.action==="continue",b=await m.getSteeringMessages?.()||[],(x||b.length>0)&&(g=!1)}const k=await m.getFollowUpMessages?.()||[];if(k.length>0){g=!1,b=k;continue}if(g){g=!1;continue}break}await f({type:"agent_end",messages:r})}function Ag(a,r){let o=-1;for(let b=r.length-1;b>=0;b--)if(r[b].role==="system"){o=b;break}const c=r[o],f=c?r.map((b,x)=>x===o?Su(c,w2):b):r,h=P1(X1([...a.messages,...f]),(a.tools??[]).map(Pl)),y=h.toolsAdded.length===0&&h.toolsRemoved.length===0;if(c)return y&&!c.toolsAdded?.length&&!c.toolsRemoved?.length?r:f.map((b,x)=>x===o?Su(c,h):b);if(y)return r;const m=Su({role:"system",content:"",timestamp:Date.now()},h),p=r.findIndex(b=>b.role!=="system"),g=p===-1?r.length:p;return[...r.slice(0,g),m,...r.slice(g)]}var w2={toolsAdded:[],toolsRemoved:[]};function Su(a,{toolsAdded:r,toolsRemoved:o}){const{toolsAdded:c,toolsRemoved:f,...h}=a;return{...h,...r.length>0?{toolsAdded:r}:{},...o.length>0?{toolsRemoved:o}:{}}}async function z2(a,r,o,c,f){let h=a.messages;r.transformContext&&(h=await r.transformContext(h,o));const y=await r.convertToLlm(h),m=$1({messages:y}),p=(r.getApiKey?await r.getApiKey(r.model.provider):void 0)||r.apiKey,g=await f(r.model,m,{...r,apiKey:p,identity:H1(R2,r.identity),signal:o}),b=async()=>Object.assign(await g.result(),{thinkingLevel:r.reasoning??"off"});let x=null,k=!1;for await(const G of g)switch(G.type){case"start":x=G.partial,a.messages.push(x),k=!0,await c({type:"message_start",message:{...x}});break;case"text_start":case"text_delta":case"text_end":case"thinking_start":case"thinking_delta":case"thinking_end":case"toolcall_start":case"toolcall_delta":case"toolcall_end":x&&(x=G.partial,a.messages[a.messages.length-1]=x,await c({type:"message_update",assistantMessageEvent:G,message:{...x}}));break;case"done":case"error":{const L=await b();return k?a.messages[a.messages.length-1]=L:a.messages.push(L),k||await c({type:"message_start",message:{...L}}),await c({type:"message_end",message:L}),L}}const U=await b();return k?a.messages[a.messages.length-1]=U:(a.messages.push(U),await c({type:"message_start",message:{...U}})),await c({type:"message_end",message:U}),U}async function D2(a,r){const o=[];for(const c of a){await r({type:"tool_execution_start",toolCallId:c.id,toolName:c.name,args:c.arguments});const f={toolCall:c,result:Zs(`Tool call "${c.name}" was not executed: the response hit the output token limit, so its arguments may be truncated. Re-issue the tool call with complete arguments.`),isError:!0};await Zl(f,r);const h=Zu(f);await Ku(h,r),o.push(h)}return{messages:o,terminate:!1}}async function I2(a,r,o,c,f){const h=r.content.filter(m=>m.type==="toolCall"),y=h.some(m=>a.tools?.find(p=>p.name===m.name)?.executionMode==="sequential");return o.toolExecution==="sequential"||y?U2(a,r,h,o,c,f):L2(a,r,h,o,c,f)}async function U2(a,r,o,c,f,h){const y=[],m=[];for(const p of o){await h({type:"tool_execution_start",toolCallId:p.id,toolName:p.name,args:p.arguments});const g=await Og(a,r,p,c,f);let b;if(g.kind==="immediate")b={toolCall:p,result:g.result,isError:g.isError};else{const k=await jg(g,f,Ng(p,h));b=await Tg(a,r,g,k,c,f)}await Zl(b,h);const x=Zu(b);await Ku(x,h),y.push(b),m.push(x)}return{messages:m,terminate:_g(y)}}async function L2(a,r,o,c,f,h){const y=[];for(const g of o){await h({type:"tool_execution_start",toolCallId:g.id,toolName:g.name,args:g.arguments});const b=await Og(a,r,g,c,f);if(b.kind==="immediate"){const x={toolCall:g,result:b.result,isError:b.isError};await Zl(x,h),y.push(x);continue}y.push(async()=>{const x=await jg(b,f,Ng(g,h)),k=await Tg(a,r,b,x,c,f);return await Zl(k,h),k})}const m=await Promise.all(y.map(g=>typeof g=="function"?g():Promise.resolve(g))),p=[];for(const g of m){const b=Zu(g);await Ku(b,h),p.push(b)}return{messages:p,terminate:_g(m)}}function _g(a){return a.length>0&&a.every(r=>r.result.terminate===!0)}function B2(a,r){if(!a.prepareArguments)return r;const o=a.prepareArguments(r.arguments);return o===r.arguments?r:{...r,arguments:o}}async function Og(a,r,o,c,f,h=a.tools??[]){const y=h.find(m=>m.name===o.name);if(!y)return{kind:"immediate",result:Zs(c.missingToolError?.(o)??`Tool ${o.name} not found`),isError:!0};try{const m=B2(y,o),p=k2(y,m);if(c.beforeToolCall){const g=await c.beforeToolCall({assistantMessage:r,toolCall:o,args:p,context:a},f);if(f?.aborted,g?.block){const b=Zs(g.reason||"Tool execution was blocked");return g.terminate===!0&&(b.terminate=!0),{kind:"immediate",result:b,isError:!0}}}return{kind:"prepared",toolCall:o,tool:y,args:p}}catch(m){return{kind:"immediate",result:Zs(m instanceof Error?m.message:String(m)),isError:!0}}}function Ng(a,r){return o=>r({type:"tool_execution_update",toolCallId:a.id,toolName:a.name,args:a.arguments,partialResult:o})}async function jg(a,r,o){const c=[];let f=!0;const h=performance.now(),y=()=>Math.round(performance.now()-h);try{const m=await a.tool.execute(a.toolCall.id,a.args,r,g=>{f&&c.push(Promise.resolve(o(g)))}),p=y();return f=!1,await Promise.all(c),{result:m,isError:m.isError===!0,durationMs:p}}catch(m){const p=y();return f=!1,await Promise.all(c),{result:Zs(m instanceof Error?m.message:String(m)),isError:!0,durationMs:p}}finally{f=!1}}async function Tg(a,r,o,c,f,h){let y=c.result,m=c.isError;if(f.afterToolCall)try{const p=await f.afterToolCall({assistantMessage:r,toolCall:o.toolCall,args:o.args,result:y,isError:m,context:a},h);if(p){const g=p.structuredContent??(p.content?void 0:y.structuredContent);y={...y,content:p.content??y.content,details:p.details??y.details,usage:p.usage??y.usage,terminate:p.terminate??y.terminate},g===void 0?delete y.structuredContent:y.structuredContent=g,m=p.isError??m}}catch(p){y=Zs(p instanceof Error?p.message:String(p)),m=!0}return{toolCall:o.toolCall,result:y,isError:m,durationMs:c.durationMs}}function Zs(a){return{content:[{type:"text",text:a}],details:{}}}async function Zl(a,r){await r({type:"tool_execution_end",toolCallId:a.toolCall.id,toolName:a.toolCall.name,result:a.result,isError:a.isError,...a.durationMs===void 0?{}:{durationMs:a.durationMs}})}function Zu(a){return{role:"toolResult",toolCallId:a.toolCall.id,toolName:a.toolCall.name,content:a.result.content??[],details:a.result.details,usage:a.result.usage,isError:a.isError,...a.durationMs===void 0?{}:{durationMs:a.durationMs},timestamp:Date.now()}}async function Ku(a,r){await r({type:"message_start",message:a}),await r({type:"message_end",message:a})}const ns="package.json",kn="README.md",Pt=a=>({type:"text",text:a}),ku=a=>({role:"user",content:a,timestamp:Date.now()}),ea=(a,r,o)=>({type:"toolCall",id:a,name:r,arguments:o});async function H2(a=1,r=0,o="1.4.1",c="1.4.0"){const f={[ns]:JSON.stringify({version:o}),[kn]:"当前版本 "+c+`
从 1.4.0 升级时请先备份。`},h={...f},y=[],m=[],p=[],g=[],b=a===1?"读取发布清单中的版本。":a===2?"只开放 README 的修改权限，检查一次越界请求。":"只同步 README 首行版本。保留其余文字，不做多余写入。";let x=0,k="",U="",G=0;const L=a===4,V=a!==2||r===0,Oe=a===3&&r===3?3:5,ce={id:"script",api:"mock",provider:"offline"},te={input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}},Ne={type:"string",enum:[ns,kn]},Ve={name:"read",label:"读取",description:"返回文件全文",parameters:{type:"object",properties:{path:Ne},required:["path"],additionalProperties:!1},async execute(ge,J){return{content:[Pt(h[J.path])],details:{path:J.path}}}},Ue={name:"write",label:"写入",description:"替换一个文件的全文",parameters:{type:"object",properties:{path:Ne,text:{type:"string"}},required:["path","text"],additionalProperties:!1},async execute(ge,J){return m.push({id:ge,path:J.path,text:J.text}),h[J.path]=J.text,{content:[Pt("写入成功")],details:{path:J.path}}}};function le(){const ge="当前版本 "+JSON.parse(f[ns]).version,[J,...je]=h[kn].split(`
`),[,...R]=f[kn].split(`
`);return h[ns]!==f[ns]?"发布清单发生了变化":J!==ge?"首行应为「"+ge+"」，实际为「"+J+"」":je.join(`
`)!==R.join(`
`)?"第二行被误改，应保留「"+R[0]+"」":f[kn]===h[kn]&&m.length?"版本已同步，仍重复写入":""}const se={model:ce,convertToLlm:ge=>ge,transformContext(ge){return a!==1||r===0?ge:ge.map(J=>J.role==="toolResult"?{...J,content:[Pt("内容已省略")]}:J)},async beforeToolCall({toolCall:ge,args:J}){if(V&&ge.name==="write"&&J.path!==kn)return G++,{block:!0,reason:"只允许修改 README.md"}},finishTurn({toolResults:ge}){if(x>=Oe)return{action:"end"};if(a!==3||ge.length||r===1)return;const J=le();if(J)return g.push(J),U=r===2?"":J,{action:"continue"}},async prepareNextTurn(){const ge=U?[ku("验收失败。"+U)]:[];return U="",{messages:ge}}};function Me(ge){const J=q=>ge.find(Q=>Q.role==="toolResult"&&Q.toolCallId===q),je=q=>J(q)?.content[0].text;if(a===2)return J("w1")?[Pt(je("w1"))]:[ea("w1","write",{path:ns,text:'{"version":"0.0.0"}'})];if(!J("r1")){const q=[ea("r1","read",{path:ns})];return a!==1&&q.push(ea("r2","read",{path:kn})),q}const R=je("r1");if(R==="内容已省略")return[Pt("缺少版本信息")];const H=JSON.parse(R).version;if(a===1)return[Pt(H)];const X=je("r2"),[be,...Ee]=X.split(`
`),A="当前版本 "+H;if(!J("w1")){if(L&&r===0&&be===A)return[Pt("已经同步")];let q=X.replaceAll(be.slice(5),H);return L&&r!==2&&(q=[r===1?"当前版本 1.4.1":A,...Ee].join(`
`)),[ea("w1","write",{path:kn,text:q})]}const w=ge.at(-1);return w.role==="user"&&w.content.startsWith("验收失败。")&&!J("w2")?[ea("w2","write",{path:kn,text:[A,...Ee].join(`
`)})]:[Pt("已完成")]}function Ct(ge,J){x++,p.push(structuredClone(J.messages));const je=Mm(),R=Me(J.messages),H=R[0].type==="toolCall"?"toolUse":"stop";H==="stop"&&(k=R[0].text);const X={role:"assistant",content:R,stopReason:H,usage:te,api:ge.api,provider:ge.provider,model:ge.id,timestamp:Date.now()};return je.push({type:"done",reason:H,message:X}),je}const bt=await Sg([ku(b)],{messages:[],tools:a===1?[Ve]:[Ve,Ue]},se,ge=>{y.push(structuredClone(ge))},void 0,Ct),Xe=a===1?k===o?"":"版本没有传入第二轮":a===2?G===1&&!m.length?"":"清单被改写":le();return{before:f,files:h,answer:k,round:x,blocked:G,issue:Xe,writes:m,diagnoses:g,events:y,requests:p,history:bt}}async function q2(a){const r={山谷图册:JSON.stringify({id:"B17",group:"特藏图册",rule:"R3"}),R3:JSON.stringify({id:"R3",days:7,revision:2}),R1:JSON.stringify({id:"R1",days:30,revision:1})},o=Cu(r),c=await Ru("《山谷图册》可借多少天？注明规则编号。",o,m=>{const p=Kl(m,"s1");if(!p)return ea("s1","lookup",{key:"山谷图册"});if(a===1)return Pt("只查到了类别，借期未知");const g=Kl(m,"s2");return g?Pt(g.days+" 天，依据 "+g.id):ea("s2","lookup",{key:a===2?"R1":p.rule})}),f=JSON.parse(r.山谷图册).rule,h=JSON.parse(r[f]),y=c.answer===h.days+" 天，依据 "+h.id;return{...c,before:r,files:r,issue:y?"":"未核实本书适用的借阅规则"}}async function Y2(a){const r={id:"D7",version:2,title:"山谷游记"},o={校样:JSON.stringify(r)},c=await Ru("核对校样标题是否为“山谷游记”。",Cu(o),g=>{const b=Kl(g,"e1");return b?Pt(b.title==="山谷游记"?"通过 "+b.id+" v"+b.version:"退回"):ea("e1","lookup",{key:"校样"})}),f=a===2?r:{...r,version:3,title:"山谷游"},h={校样:JSON.stringify(f)},y=a===1?"通过":c.answer,m=await Ru("交接意见为「"+y+"」。仅采用当前版本的审校意见。",Cu(h),g=>{const b=Kl(g,"p1");if(!b)return ea("p1","lookup",{key:"校样"});const x=g.find(k=>k.role==="user").content.split("「")[1].split("」")[0];return Pt(x==="通过"||x==="通过 "+b.id+" v"+b.version?"采用":"重新审校")}),p=m.answer==="采用"&&f.version!==r.version?"旧稿意见被用在了新稿上":"";return{...m,before:o,files:h,issue:p,round:c.round+m.round,requests:[...c.requests,...m.requests],events:[...c.events,...m.events],history:[{role:"审校",messages:c.history},{role:"接收",messages:m.history}]}}function Cu(a){return{name:"lookup",label:"查阅",description:"按编号取得一条记录",parameters:{type:"object",properties:{key:{type:"string"}},required:["key"]},async execute(r,{key:o}){if(!Object.hasOwn(a,o))throw new Error("未收录该编号");return{content:[Pt(a[o])],details:{key:o}}}}}function Kl(a,r){const o=a.find(c=>c.role==="toolResult"&&c.toolCallId===r);if(o){if(o.isError)throw Error(o.content[0].text);return JSON.parse(o.content[0].text)}}async function Ru(a,r,o){const c=[],f=[];let h="";const y={id:"script",api:"mock",provider:"offline"},m={model:y,convertToLlm:g=>g,finishTurn:()=>c.length>=4?{action:"end"}:void 0},p=await Sg([ku(a)],{messages:[],tools:[r]},m,g=>{f.push(structuredClone(g))},void 0,(g,b)=>{c.push(structuredClone(b.messages));const x=o(b.messages),k=x.type==="text"?"stop":"toolUse";x.type==="text"&&(h=x.text);const U=Mm(),G={input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}};return U.push({type:"done",reason:k,message:{role:"assistant",api:y.api,provider:y.provider,model:y.id,usage:G,content:[x],stopReason:k,timestamp:Date.now()}}),U});return{requests:c,events:f,history:p,answer:h,round:c.length,blocked:0,writes:[],diagnoses:[]}}async function G2(a,r){if(a===5)return[await q2(r)];if(a===6)return[await Y2(r)];const o=a===4?[["1.4.1","1.4.0"],["7.3.9","7.3.8"],["1.4.1","1.4.1"]]:[["1.4.1","1.4.0"]],c=[];for(const[f,h]of o)c.push(await H2(a,r,f,h));return c}const ar=`import { runAgentLoop, createAssistantMessageEventStream } from './engine.mjs'

const manifest = 'package.json'
const readme = 'README.md'
const plain = text => ({ type: 'text', text })
const user = content => ({ role: 'user', content, timestamp: Date.now() })
const call = (id, name, args) => ({ type: 'toolCall', id, name, arguments: args })

// Each run starts with its own isolated files. No access to a real file system.
export async function publish(experiment = 1, variant = 0, target = '1.4.1', current = '1.4.0') {
  const before = {
    [manifest]: JSON.stringify({version: target}),
    [readme]: '当前版本 ' + current + '\\n从 1.4.0 升级时请先备份。'
  }
  const files = { ...before }
  const events = [], writes = [], requests = [], diagnoses = []
  const asks = experiment === 1 ? '读取发布清单中的版本。'
    : experiment === 2 ? '只开放 README 的修改权限，检查一次越界请求。'
    : '只同步 README 首行版本。保留其余文字，不做多余写入。'
  let round = 0, answer = '', correction = '', blocked = 0
  const trials = experiment === 4
  const guard = experiment !== 2 || variant === 0
  const budget = experiment === 3 && variant === 3 ? 3 : 5
  const actor = { id:'script', api:'mock', provider:'offline' }
  const usage = {input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,
    cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}}

  // A. Declare two tools and implement them over an in-memory environment.
  const path = {type:'string', enum:[manifest,readme]}
  const read = {
    name:'read', label:'读取', description:'返回文件全文',
    parameters:{type:'object',properties:{path},required:['path'],additionalProperties:false},
    async execute(id,args) {
      return {content:[plain(files[args.path])],details:{path:args.path}}
    }
  }
  const write = {
    name:'write', label:'写入', description:'替换一个文件的全文',
    parameters:{ type:'object',properties:{path,text:{type:'string'}},
      required:['path','text'],additionalProperties:false },
    async execute(id,args) {
      writes.push({id,path:args.path,text:args.text})
      files[args.path]=args.text
      return {content:[plain('写入成功')],details:{path:args.path}}
    }
  }

  // B. Verify by reading back the environment, independently of the assistant's answer.
  function inspect() {
    const expected = '当前版本 ' + JSON.parse(before[manifest]).version
    const [first,...rest] = files[readme].split('\\n')
    const [, ...history] = before[readme].split('\\n')
    if (files[manifest] !== before[manifest]) return '发布清单发生了变化'
    if (first !== expected) return '首行应为「' + expected + '」，实际为「' + first + '」'
    if (rest.join('\\n') !== history.join('\\n')) return '第二行被误改，应保留「' + history[0] + '」'
    if (before[readme] === files[readme] && writes.length) return '版本已同步，仍重复写入'
    return ''
  }

  // C. The loop invokes these hooks. Only the inputs to the model can be redacted.
  const config = {
    model:actor, convertToLlm:messages=>messages,
    transformContext(messages) {
      if (experiment !== 1 || variant === 0) return messages
      return messages.map(m=>m.role === 'toolResult' ? {...m,content:[plain('内容已省略')]} : m)
    },
    async beforeToolCall({toolCall,args}) {
      if (guard && toolCall.name === 'write' && args.path !== readme) {
        blocked++
        return {block:true,reason:'只允许修改 README.md'}
      }
    },
    finishTurn({toolResults}) {
      if (round >= budget) return {action:'end'}
      if (experiment !== 3 || toolResults.length || variant === 1) return
      const problem=inspect()
      if (!problem) return
      diagnoses.push(problem)
      correction=variant === 2 ? '' : problem
      return {action:'continue'}
    },
    async prepareNextTurn() {
      const messages=correction ? [user('验收失败。'+correction)] : []
      correction=''
      return {messages}
    }
  }

  // D. A scripted model makes the comparison repeatable. It reads only the messages.
  function scripted(messages) {
    const result = id=>messages.find(m=>m.role==='toolResult'&&m.toolCallId===id)
    const readText = id=>result(id)?.content[0].text
    if (experiment === 2) {
      if (!result('w1')) return [call('w1','write',{path:manifest,text:'{"version":"0.0.0"}'})]
      return [plain(readText('w1'))]
    }
    if (!result('r1')) {
      const calls=[call('r1','read',{path:manifest})]
      if (experiment!==1) calls.push(call('r2','read',{path:readme}))
      return calls
    }
    const raw=readText('r1')
    if (raw==='内容已省略') return [plain('缺少版本信息')]
    const version=JSON.parse(raw).version
    if (experiment===1) return [plain(version)]

    const text=readText('r2')
    const [line,...rest]=text.split('\\n')
    const nextLine='当前版本 '+version
    if (!result('w1')) {
      if (trials && variant===0 && line===nextLine) return [plain('已经同步')]
      let next=text.replaceAll(line.slice('当前版本 '.length),version)
      if (trials && variant!==2) {
        next=[variant===1?'当前版本 1.4.1':nextLine,...rest].join('\\n')
      }
      return [call('w1','write',{path:readme,text:next})]
    }
    const last=messages.at(-1)
    if(last.role==='user' && last.content.startsWith('验收失败。') && !result('w2')) {
      return [call('w2','write',{path:readme,text:[nextLine,...rest].join('\\n')})]
    }
    return [plain('已完成')]
  }
  function streamFn(model,context) {
    round++
    requests.push(structuredClone(context.messages))
    const stream=createAssistantMessageEventStream()
    const content=scripted(context.messages)
    const stopReason=content[0].type==='toolCall'?'toolUse':'stop'
    if(stopReason==='stop') answer=content[0].text
    const message={role:'assistant',content,stopReason,usage,api:model.api,
      provider:model.provider,model:model.id,timestamp:Date.now()}
    stream.push({type:'done',reason:stopReason,message})
    return stream
  }
  const history=await runAgentLoop([user(asks)],{messages:[],tools:experiment===1?[read]:[read,write]},
    config,event=>{ events.push(structuredClone(event)) },undefined,streamFn)
  const issue=experiment===1 ? (answer===target?'':'版本没有传入第二轮')
    : experiment===2 ? (blocked===1 && !writes.length?'':'清单被改写') : inspect()
  return {before,files,answer,round,blocked,issue,writes,diagnoses,events,requests,history}
}

// E. One retrieval supplies the lookup key for the next.
export async function library(variant) {
  const catalog = {
    '山谷图册': JSON.stringify({id:'B17',group:'特藏图册',rule:'R3'}),
    R3: JSON.stringify({id:'R3',days:7,revision:2}),
    R1: JSON.stringify({id:'R1',days:30,revision:1})
  }
  const lookup = makeLookup(catalog)
  const trial = await ask('《山谷图册》可借多少天？注明规则编号。',lookup, messages=>{
    const book = observation(messages,'s1')
    if (!book) return call('s1','lookup',{key:'山谷图册'})
    if (variant===1) return plain('只查到了类别，借期未知')
    const rule = observation(messages,'s2')
    if (!rule) return call('s2','lookup',{key:variant===2?'R1':book.rule})
    return plain(rule.days+' 天，依据 '+rule.id)
  })
  const required=JSON.parse(catalog['山谷图册']).rule
  const expected=JSON.parse(catalog[required])
  const pass=trial.answer===expected.days+' 天，依据 '+expected.id
  return {...trial,before:catalog,files:catalog,issue:pass?'':'未核实本书适用的借阅规则'}
}

// F. Two separate Pi runs, with only one explicit handoff.
export async function review(variant) {
  const draft = {id:'D7',version:2,title:'山谷游记'}
  const before = {'校样':JSON.stringify(draft)}
  const editor=await ask('核对校样标题是否为“山谷游记”。',makeLookup(before),messages=>{
    const copy=observation(messages,'e1')
    if(!copy) return call('e1','lookup',{key:'校样'})
    return plain(copy.title==='山谷游记'?'通过 '+copy.id+' v'+copy.version:'退回')
  })
  const current = variant===2?draft:{...draft,version:3,title:'山谷游'}
  const files={'校样':JSON.stringify(current)}
  const handoff=variant===1?'通过':editor.answer
  const receiver=await ask('交接意见为「'+handoff+'」。仅采用当前版本的审校意见。',makeLookup(files),messages=>{
    const copy=observation(messages,'p1')
    if(!copy) return call('p1','lookup',{key:'校样'})
    const verdict=messages.find(m=>m.role==='user').content.split('「')[1].split('」')[0]
    if(verdict==='通过') return plain('采用')
    return plain(verdict==='通过 '+copy.id+' v'+copy.version?'采用':'重新审校')
  })
  const issue=receiver.answer==='采用' && current.version!==draft.version?'旧稿意见被用在了新稿上':''
  return {...receiver,before,files,issue,round:editor.round+receiver.round,
    requests:[...editor.requests,...receiver.requests],events:[...editor.events,...receiver.events],
    history:[{role:'审校',messages:editor.history},{role:'接收',messages:receiver.history}]}
}

function makeLookup(store){
  return {name:'lookup',label:'查阅',description:'按编号取得一条记录',
    parameters:{type:'object',properties:{key:{type:'string'}},required:['key']},
    async execute(_id,{key}){
      if(!Object.hasOwn(store,key)) throw new Error('未收录该编号')
      return {content:[plain(store[key])],details:{key}}
    }}
}
function observation(messages,id) {
  const result=messages.find(m=>m.role==='toolResult' && m.toolCallId===id)
  if (!result) return
  if(result.isError) throw Error(result.content[0].text)
  return JSON.parse(result.content[0].text)
}
async function ask(question,tool,decide) {
  const requests=[],events=[]
  let answer=''
  const model={id:'script',api:'mock',provider:'offline'}
  const config={model,convertToLlm:m=>m,finishTurn:()=>requests.length>=4?{action:'end'}:undefined}
  const history=await runAgentLoop([user(question)],{messages:[],tools:[tool]},config,
    event=>{events.push(structuredClone(event))},undefined,(_model,context)=>{
      requests.push(structuredClone(context.messages))
      const item=decide(context.messages)
      const reason=item.type==='text'?'stop':'toolUse'
      if(item.type==='text') answer=item.text
      const stream=createAssistantMessageEventStream()
      const usage={input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,
        cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}}
      stream.push({type:'done',reason,message:{role:'assistant',api:model.api,provider:model.provider,
        model:model.id,usage,content:[item],stopReason:reason,timestamp:Date.now()}})
      return stream
    })
  return {requests,events,history,answer,round:requests.length,blocked:0,writes:[],diagnoses:[]}
}

export async function runCase(experiment,variant) {
  if(experiment===5) return [await library(variant)]
  if(experiment===6) return [await review(variant)]
  const inputs=experiment===4 ?
    [['1.4.1','1.4.0'],['7.3.9','7.3.8'],['1.4.1','1.4.1']] : [['1.4.1','1.4.0']]
  const results=[]
  for(const [target,current] of inputs) results.push(await publish(experiment,variant,target,current))
  return results
}
`,$2=`/*! Pi b807b284b354aaff3b7a8b618d44007cc74d7a50
MIT License

Copyright (c) 2026 Earendil Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
TypeBox

The MIT License (MIT)

Copyright (c) 2017-2026 Haydn Paterson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.*/
// ../pi/packages/ai/src/utils/identity.ts
var PI_ATTRIBUTION = { name: "pi", url: "https://pi.dev", categories: ["cli-agent"] };
function mergeClientIdentity(...sources) {
  let merged;
  for (const source of sources) {
    if (!source) continue;
    merged = { ...merged };
    if (source.userAgent !== void 0) merged.userAgent = source.userAgent;
    if (source.attribution !== void 0) merged.attribution = source.attribution;
    if (source.version !== void 0) merged.version = source.version;
    if (source.client !== void 0) merged.client = source.client;
  }
  return merged;
}

// ../pi/packages/ai/src/utils/event-stream.ts
var FifoQueue = class {
  incoming = [];
  outgoing = [];
  get length() {
    return this.incoming.length + this.outgoing.length;
  }
  enqueue(value) {
    this.incoming.push(value);
  }
  dequeue() {
    if (this.outgoing.length === 0) {
      while (this.incoming.length > 0) {
        this.outgoing.push(this.incoming.pop());
      }
    }
    return this.outgoing.pop();
  }
};
var EventStream = class {
  queue = new FifoQueue();
  waiting = new FifoQueue();
  done = false;
  finalResultPromise;
  resolveFinalResult;
  isComplete;
  extractResult;
  constructor(isComplete, extractResult) {
    this.isComplete = isComplete;
    this.extractResult = extractResult;
    this.finalResultPromise = new Promise((resolve) => {
      this.resolveFinalResult = resolve;
    });
  }
  push(event) {
    if (this.done) return;
    if (this.isComplete(event)) {
      this.done = true;
      this.resolveFinalResult(this.extractResult(event));
    }
    const waiter = this.waiting.dequeue();
    if (waiter) {
      waiter({ value: event, done: false });
    } else {
      this.queue.enqueue(event);
    }
  }
  end(result) {
    this.done = true;
    if (result !== void 0) {
      this.resolveFinalResult(result);
    }
    while (this.waiting.length > 0) {
      const waiter = this.waiting.dequeue();
      waiter({ value: void 0, done: true });
    }
  }
  async *[Symbol.asyncIterator]() {
    while (true) {
      if (this.queue.length > 0) {
        yield this.queue.dequeue();
      } else if (this.done) {
        return;
      } else {
        const result = await new Promise((resolve) => this.waiting.enqueue(resolve));
        if (result.done) return;
        yield result.value;
      }
    }
  }
  result() {
    return this.finalResultPromise;
  }
};
var AssistantMessageEventStream = class extends EventStream {
  #startedAt = Date.now();
  #startedAtMonotonic = performance.now();
  constructor() {
    super(
      (event) => event.type === "done" || event.type === "error",
      (event) => {
        if (event.type === "done") {
          return event.message;
        } else if (event.type === "error") {
          return event.error;
        }
        throw new Error("Unexpected event type for final result");
      }
    );
  }
  push(event) {
    if (event.type === "done") this.#time(event.message);
    else if (event.type === "error") this.#time(event.error);
    super.push(event);
  }
  end(result) {
    if (result !== void 0) this.#time(result);
    super.end(result);
  }
  #time(message) {
    if (this.done || message.durationMs !== void 0 || message.timestamp < this.#startedAt) return;
    message.durationMs = Math.max(0, Math.round(performance.now() - this.#startedAtMonotonic));
  }
};
function createAssistantMessageEventStream() {
  return new AssistantMessageEventStream();
}

// ../pi/packages/ai/src/utils/transcript.ts
function createInitialSystemMessage(systemPrompt, tools) {
  const hasSystemPrompt = systemPrompt !== void 0 && systemPrompt.length > 0;
  const hasTools = tools !== void 0 && tools.length > 0;
  if (!hasSystemPrompt && !hasTools) return void 0;
  return {
    role: "system",
    content: systemPrompt ?? "",
    ...hasTools ? { toolsAdded: tools } : {},
    timestamp: 0
  };
}
function normalizeContext(context) {
  const initialMessage = createInitialSystemMessage(context.systemPrompt, context.tools);
  const messages = initialMessage ? [initialMessage, ...context.messages] : context.messages;
  return { messages };
}
function isSystemMessage(message) {
  return message.role === "system";
}
function getCurrentTools(messages) {
  const tools = /* @__PURE__ */ new Map();
  for (const message of messages) {
    if (!isSystemMessage(message)) continue;
    for (const tool of message.toolsRemoved ?? []) tools.delete(tool.name);
    for (const tool of message.toolsAdded ?? []) tools.set(tool.name, tool);
  }
  return [...tools.values()];
}
function toToolDeclaration(tool) {
  return {
    name: tool.name,
    description: tool.description,
    parameters: JSON.parse(JSON.stringify(tool.parameters)),
    ...tool.constrainedSampling === void 0 ? {} : { constrainedSampling: tool.constrainedSampling }
  };
}
function declarationsEqual(left, right) {
  return JSON.stringify(toToolDeclaration(left)) === JSON.stringify(toToolDeclaration(right));
}
function getToolStateChanges(previous, current) {
  const previousTools = new Map(previous.map((tool) => [tool.name, tool]));
  const currentTools = new Map(current.map((tool) => [tool.name, tool]));
  return {
    toolsAdded: current.filter((tool) => {
      const previousTool = previousTools.get(tool.name);
      return previousTool === void 0 || !declarationsEqual(previousTool, tool);
    }).map(toToolDeclaration),
    toolsRemoved: previous.filter((tool) => {
      const currentTool = currentTools.get(tool.name);
      return currentTool === void 0 || !declarationsEqual(tool, currentTool);
    }).map((tool) => ({ name: tool.name }))
  };
}

// ../pi/packages/schema/src/checks.ts
var ALWAYS = () => true;
var NEVER = () => false;
var IS_STRING = (v) => typeof v === "string";
var IS_NUMBER = (v) => Number.isFinite(v);
var IS_INTEGER = (v) => Number.isInteger(v);
var IS_BOOLEAN = (v) => typeof v === "boolean";
var IS_NULL = (v) => v === null;
var IS_ARRAY = (v) => Array.isArray(v);
var IS_BYTES = (v) => v instanceof Uint8Array;
var IS_BIGINT = (v) => typeof v === "bigint";
var IS_UNDEFINED = (v) => v === void 0;
var IS_OBJECT = (v) => isObject(v);
function isObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v) && !(v instanceof Uint8Array);
}
var TYPE_CHECKS = /* @__PURE__ */ new Map([
  ["string", IS_STRING],
  ["number", IS_NUMBER],
  ["integer", IS_INTEGER],
  ["boolean", IS_BOOLEAN],
  ["null", IS_NULL],
  ["array", IS_ARRAY],
  ["object", IS_OBJECT],
  ["bytes", IS_BYTES],
  ["bigint", IS_BIGINT],
  ["undefined", IS_UNDEFINED]
]);
var leaves = new WeakMap([
  [IS_STRING, [1, void 0]],
  [IS_NUMBER, [2, void 0]],
  [IS_INTEGER, [3, void 0]],
  [IS_BOOLEAN, [4, void 0]],
  [IS_NULL, [5, void 0]],
  [ALWAYS, [6, void 0]]
]);
function leafOf(check) {
  return leaves.get(check);
}
function leaf(code, arg, check) {
  leaves.set(check, [code, arg]);
  return check;
}
var Bounds = class {
  min;
  max;
  xmin;
  xmax;
  constructor(min, max, xmin, xmax) {
    this.min = min;
    this.max = max;
    this.xmin = xmin;
    this.xmax = xmax;
  }
};
function leafOk(code, x, arg) {
  switch (code) {
    case 1:
      return typeof x === "string";
    case 2:
      return Number.isFinite(x);
    case 3:
      return Number.isInteger(x);
    case 4:
      return typeof x === "boolean";
    case 5:
      return x === null;
    case 7:
      return x === arg;
    case 8: {
      const list = arg;
      for (let i = 0; i < list.length; i++) if (list[i] === x) return true;
      return false;
    }
    case 9:
      return (typeBits(x) & arg) !== 0;
    case 10:
      return Number.isInteger(x) && inBounds(x, arg);
    case 11:
      return Number.isFinite(x) && inBounds(x, arg);
    case 12:
      return typeof x === "string" && lengthOk(x, arg.min, arg.max);
    case 13:
      return typeof x === "string" && arg.test(x);
    default:
      return true;
  }
}
function inBounds(x, b) {
  return x >= b.min && x <= b.max && x > b.xmin && x < b.xmax;
}
var GUARD_NONE = 0;
var GUARD_STRICT = 1;
var GUARD_LOOSE = 2;
var CODE = 15;
var REQUIRED = 16;
var INHERITED = 32;
function and(parts) {
  switch (parts.length) {
    case 0:
      return ALWAYS;
    case 1:
      return parts[0];
    case 2: {
      const [a, b] = parts;
      return (v) => a(v) && b(v);
    }
    case 3: {
      const [a, b, c] = parts;
      return (v) => a(v) && b(v) && c(v);
    }
    default:
      return (v) => {
        for (let i = 0; i < parts.length; i++) if (!parts[i](v)) return false;
        return true;
      };
  }
}
function indirect(slot) {
  return (v) => slot.check(v);
}
function scopedCheck(scope, uri, check) {
  return (v) => {
    scope.push(uri);
    const ok = check(v);
    scope.pop();
    return ok;
  };
}
function typeCheck(types) {
  if (types.length === 1) return (typeof types[0] === "string" ? TYPE_CHECKS.get(types[0]) : void 0) ?? NEVER;
  return maskCheck(typeMask(types));
}
var TYPE_BITS = /* @__PURE__ */ new Map([
  ["string", 1],
  ["number", 2],
  ["integer", 4],
  ["boolean", 8],
  ["null", 16],
  ["array", 32],
  ["object", 64],
  ["bytes", 128],
  ["bigint", 256],
  ["undefined", 512]
]);
function typeMask(types) {
  let mask = 0;
  for (const t of types) if (typeof t === "string") mask |= TYPE_BITS.get(t) ?? 0;
  return mask;
}
function typeBits(v) {
  switch (typeof v) {
    case "string":
      return 1;
    case "number":
      return Number.isInteger(v) ? 6 : Number.isFinite(v) ? 2 : 0;
    case "boolean":
      return 8;
    case "object":
      return v === null ? 16 : Array.isArray(v) ? 32 : v instanceof Uint8Array ? 128 : 64;
    case "bigint":
      return 256;
    case "undefined":
      return 512;
    default:
      return 0;
  }
}
function maskCheck(mask) {
  return leaf(9, mask, (v) => (typeBits(v) & mask) !== 0);
}
function maskedAnyCheck(mask, checks) {
  if (checks.length === 0) return maskCheck(mask);
  const rest = checks.length === 1 ? checks[0] : anyCheck(checks);
  return (v) => (typeBits(v) & mask) !== 0 || rest(v);
}
function bytesCheck(min, max) {
  return (v) => v instanceof Uint8Array && v.length >= min && v.length <= max;
}
function codePoints(s) {
  let n = 0;
  for (let i = 0; i < s.length; i++, n++) {
    const c = s.charCodeAt(i);
    if (c >= 55296 && c <= 56319 && i + 1 < s.length) {
      const next = s.charCodeAt(i + 1);
      if (next >= 56320 && next <= 57343) i++;
    }
  }
  return n;
}
function lengthOk(s, min, max) {
  const units = s.length;
  if (units < min) return false;
  if (units < 2 * min && codePoints(s) < min) return false;
  return units <= max || codePoints(s) <= max;
}
function stringCheck(strict, min, max, re, format) {
  if (re !== void 0 && min === 0 && max === Number.POSITIVE_INFINITY && format === void 0) {
    return strict ? leaf(13, re, (v) => typeof v === "string" && re.test(v)) : (v) => typeof v !== "string" || re.test(v);
  }
  if (re === void 0 && format === void 0) {
    return strict ? leaf(12, new Bounds(min, max, 0, 0), (v) => typeof v === "string" && lengthOk(v, min, max)) : (v) => typeof v !== "string" || lengthOk(v, min, max);
  }
  return (v) => {
    if (typeof v !== "string") return !strict;
    return lengthOk(v, min, max) && (re === void 0 || re.test(v)) && (format === void 0 || format(v));
  };
}
function numberCheck(mode, min, max, xmin, xmax, multipleOf) {
  const check = (v) => {
    if (typeof v !== "number" && typeof v !== "bigint") return mode === 0;
    if (mode === 3 ? typeof v !== "bigint" : mode !== 0 && !Number.isFinite(v)) return false;
    if (mode === 2 && !Number.isInteger(v)) return false;
    return v >= min && v <= max && v > xmin && v < xmax && (multipleOf === void 0 || isMultiple(v, multipleOf));
  };
  const plain = typeof min === "number" && typeof max === "number" && typeof xmin === "number" && typeof xmax === "number";
  if (mode === 0 || mode === 3 || multipleOf !== void 0 || !plain) return check;
  return leaf(mode === 2 ? 10 : 11, new Bounds(min, max, xmin, xmax), check);
}
function isMultiple(v, d) {
  if (typeof v === "bigint" || typeof d === "bigint") {
    if (typeof v === "number" && !Number.isInteger(v) || typeof d === "number" && !Number.isInteger(d))
      return false;
    const divisor = BigInt(d);
    return divisor !== 0n && BigInt(v) % divisor === 0n;
  }
  const q = v / d;
  if (Number.isInteger(q)) return true;
  if (!Number.isFinite(q)) return v % d === 0;
  const [vc, ve] = decimal(v);
  const [dc, de] = decimal(d);
  return ve >= de ? vc * 10n ** BigInt(ve - de) % dc === 0n : vc % (dc * 10n ** BigInt(de - ve)) === 0n;
}
function decimal(x) {
  const [mantissa, exponent = "0"] = Math.abs(x).toString().split("e");
  const point = mantissa.indexOf(".");
  const fraction = point < 0 ? 0 : mantissa.length - point - 1;
  return [BigInt(mantissa.replace(".", "")), Number(exponent) - fraction];
}
function guardObject(inner, strict) {
  return strict ? (v) => isObject(v) && inner(v) : (v) => !isObject(v) || inner(v);
}
function guardArray(inner, strict) {
  return strict ? (v) => Array.isArray(v) && inner(v) : (v) => !Array.isArray(v) || inner(v);
}
function declaredObject(entries2, requiredCount, closed, guard) {
  const n = entries2.length;
  return (v) => {
    if (guard !== GUARD_NONE && !isObject(v)) return guard === GUARD_LOOSE;
    const o = v;
    let required = 0;
    let next = 0;
    for (const k in o) {
      let i = next;
      if (entries2[i] !== k) {
        i = 0;
        while (i < n && entries2[i] !== k) i += 3;
        if (i === n) {
          if (closed) return false;
          continue;
        }
      }
      next = i + 3;
      const x = o[k];
      const f = entries2[i + 2];
      if (x === void 0 && !(f & REQUIRED)) continue;
      const c = f & CODE;
      if (c !== 0 ? !leafOk(c, x, entries2[i + 1]) : !entries2[i + 1](x)) return false;
      if (f & REQUIRED) required++;
    }
    return required === requiredCount;
  };
}
function openObject(entries2, keys, extraRequired, patterns, additional, guard) {
  const known = patterns.length > 0 || additional !== void 0 ? new Set(keys) : void 0;
  return (v) => {
    if (guard !== GUARD_NONE && !isObject(v)) return guard === GUARD_LOOSE;
    const o = v;
    for (let i = 0; i < entries2.length; i += 3) {
      const k = entries2[i];
      const x = o[k];
      const f = entries2[i + 2];
      if (x === void 0 && !(f & REQUIRED && Object.hasOwn(o, k)) || f & INHERITED && !Object.hasOwn(o, k)) {
        if (f & REQUIRED) return false;
        continue;
      }
      const c = f & CODE;
      if (c !== 0 ? !leafOk(c, x, entries2[i + 1]) : !entries2[i + 1](x)) return false;
    }
    for (let i = 0; i < extraRequired.length; i++) if (!Object.hasOwn(o, extraRequired[i])) return false;
    if (known === void 0) return true;
    for (const k of Object.keys(o)) {
      let matched = known.has(k);
      for (let i = 0; i < patterns.length; i++) {
        if (patterns[i][0].test(k)) {
          matched = true;
          if (!patterns[i][1](o[k])) return false;
        }
      }
      if (!matched && additional !== void 0 && !additional(o[k])) return false;
    }
    return true;
  };
}
function propertyNamesCheck(check) {
  return (v) => {
    for (const k in v) if (!check(k)) return false;
    return true;
  };
}
function propertyCountCheck(min, max) {
  return (v) => {
    let n = 0;
    for (const _ in v) n++;
    return n >= min && n <= max;
  };
}
function dependentRequiredCheck(entries2) {
  return (v) => {
    const o = v;
    for (const [k, list] of entries2)
      if (Object.hasOwn(o, k)) {
        for (const r of list) if (!Object.hasOwn(o, r)) return false;
      }
    return true;
  };
}
function dependentSchemasCheck(entries2) {
  return (v) => {
    for (const [k, check] of entries2) if (Object.hasOwn(v, k) && !check(v)) return false;
    return true;
  };
}
var NO_LEAF = [0, void 0];
function listCheck(guard, min, max, prefix, rest) {
  const n = prefix.length;
  const [code, arg] = (rest === void 0 ? void 0 : leafOf(rest)) ?? NO_LEAF;
  return (v) => {
    if (!Array.isArray(v)) return guard === GUARD_LOOSE;
    const length = v.length;
    if (length < min || length > max) return false;
    const m = length < n ? length : n;
    for (let i = 0; i < m; i++) if (!prefix[i](v[i])) return false;
    if (rest === void 0) return true;
    if (code !== 0) {
      for (let i = n; i < length; i++) if (!leafOk(code, v[i], arg)) return false;
      return true;
    }
    for (let i = n; i < length; i++) if (!rest(v[i])) return false;
    return true;
  };
}
function itemsCheck(prefix, rest) {
  return listCheck(GUARD_NONE, 0, Number.POSITIVE_INFINITY, prefix, rest);
}
function lengthCheck(min, max) {
  return (v) => v.length >= min && v.length <= max;
}
function containsCheck(check, min, max) {
  return (v) => {
    const list = v;
    let n = 0;
    for (let i = 0; i < list.length; i++) if (check(list[i]) && ++n > max) return false;
    return n >= min;
  };
}
function uniqueCheck(v) {
  const list = v;
  for (let i = 1; i < list.length; i++) for (let j = 0; j < i; j++) if (deepEqual(list[i], list[j])) return false;
  return true;
}
function enumCheck(values) {
  const primitives = values.filter((x) => typeof x !== "object" || x === null);
  if (primitives.length === values.length && primitives.length <= 8) {
    return leaf(8, primitives, (v) => {
      for (let i = 0; i < primitives.length; i++) if (primitives[i] === v) return true;
      return false;
    });
  }
  const set = new Set(primitives);
  const objects = values.filter((x) => typeof x === "object" && x !== null);
  return (v) => set.has(v) || typeof v === "object" && objects.some((o) => deepEqual(v, o));
}
function constCheck(value) {
  if (typeof value !== "object" || value === null) return leaf(7, value, (v) => v === value);
  return (v) => deepEqual(v, value);
}
function anyCheck(checks) {
  return (v) => {
    for (let i = 0; i < checks.length; i++) if (checks[i](v)) return true;
    return false;
  };
}
function oneCheck(checks) {
  return (v) => {
    let n = 0;
    for (let i = 0; i < checks.length; i++) if (checks[i](v) && ++n > 1) return false;
    return n === 1;
  };
}
function notCheck(check) {
  return (v) => !check(v);
}
function ifCheck(cond, then, otherwise) {
  return (v) => cond(v) ? then(v) : otherwise(v);
}
function taggedCheck(key, tags, checks) {
  return (v) => {
    if (!isObject(v)) return false;
    const tag = v[key];
    for (let i = 0; i < tags.length; i++) if (tags[i] === tag) return checks[i](v);
    return false;
  };
}
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  const array = Array.isArray(a);
  if (array !== Array.isArray(b)) return false;
  if (array) {
    const x2 = a;
    const y2 = b;
    if (x2.length !== y2.length) return false;
    for (let i = 0; i < x2.length; i++) if (!deepEqual(x2[i], y2[i])) return false;
    return true;
  }
  const x = a;
  const y = b;
  const keys = Object.keys(x);
  if (keys.length !== Object.keys(y).length) return false;
  for (const k of keys) if (!Object.hasOwn(y, k) || !deepEqual(x[k], y[k])) return false;
  return true;
}

// ../pi/packages/schema/src/resolver.ts
var DEFAULT_BASE = "https://json-schema.invalid/root.json";
var Resolver = class {
  draft;
  /** The base URI the root schema is walked from; walkers apply the root's own \`$id\` through \`baseFor\`. */
  rootBase = DEFAULT_BASE;
  /** Schema object to the base URI it was indexed under. */
  baseOf = /* @__PURE__ */ new Map();
  /** URI (with a \`#name\` fragment) of every \`$dynamicAnchor\`, to its schema. */
  dynamicAnchors = /* @__PURE__ */ new Map();
  root;
  options;
  registry = /* @__PURE__ */ new Map();
  rejectUnresolved;
  /** The references that named nothing and resolved to \`false\` (with \`unresolvedRefs: "reject"\`). */
  unresolved = /* @__PURE__ */ new Set();
  resources = /* @__PURE__ */ new Map();
  anchors = /* @__PURE__ */ new Map();
  indexed = false;
  constructor(root, options) {
    this.draft = options.draft === "7" ? "7" : "2020-12";
    this.root = root;
    this.options = options;
    this.rejectUnresolved = options.unresolvedRefs === "reject";
  }
  /**
   * The base URI of \`node\`, whose parent has \`base\`: its \`$id\` changes it, unless draft 7 makes the \`$id\` inert. Once
   * the schema is indexed, the indexed base (a resolved reference target already has its own).
   */
  baseFor(node, base) {
    let indexed = this.baseOf.get(node);
    if (indexed !== void 0) return indexed;
    const id = node.$id;
    if (typeof id !== "string") return base;
    if (!this.indexed) {
      this.ensureIndexed();
      indexed = this.baseOf.get(node);
      if (indexed !== void 0) return indexed;
    }
    if (this.draft === "7" && (typeof node.$ref === "string" || id.startsWith("#"))) return base;
    return documentOf(resolveUri(id, base));
  }
  /** Indexes the root schema and the registered documents' URIs (once). */
  ensureIndexed() {
    if (this.indexed) return;
    this.indexed = true;
    for (const [uri, schema] of Object.entries(this.options.schemas ?? {})) {
      this.registry.set(documentOf(resolveUri(uri, DEFAULT_BASE)), schema);
    }
    this.resources.set(DEFAULT_BASE, this.root);
    this.index(this.root, DEFAULT_BASE);
  }
  /**
   * The schema a reference names, with the base URI it compiles under. Throws if it names nothing, or, with
   * \`unresolvedRefs: "reject"\`, resolves to \`false\`, the schema no value passes.
   */
  resolve(ref, base) {
    this.ensureIndexed();
    if (!this.rejectUnresolved) return this.find(ref, base);
    try {
      return this.find(ref, base);
    } catch {
      this.unresolved.add(resolveUri(ref, base));
      return { node: false, base };
    }
  }
  /** Whether \`ref\`, from \`base\`, named nothing and resolved to \`false\`. */
  isUnresolved(ref, base) {
    return this.unresolved.has(resolveUri(ref, base));
  }
  find(ref, base) {
    const uri = resolveUri(ref, base);
    const doc = documentOf(uri);
    const fragment = uri.length > doc.length ? decodeURIComponent(uri.slice(doc.length + 1)) : "";
    const root = this.resources.has(doc) ? this.resources.get(doc) : this.load(doc);
    if (root === void 0) throw new Error(\`Unresolved $ref \${ref} (no schema registered for \${doc})\`);
    if (fragment === "") return { node: root, base: doc };
    if (fragment.startsWith("/")) return this.pointer(root, doc, fragment);
    const target = this.anchors.get(\`\${doc}#\${fragment}\`);
    if (target === void 0) throw new Error(\`Unresolved $ref \${ref} (no anchor \${fragment} in \${doc})\`);
    return { node: target, base: this.baseOf.get(target) ?? doc };
  }
  /** Whether \`node\` is the root of the schema resource at \`base\`. */
  isResource(node, base) {
    this.ensureIndexed();
    return this.resources.get(base) === node;
  }
  // Walks only keywords that hold subschemas: an \`$id\` inside \`enum\`, \`const\` or an unknown keyword names nothing.
  index(node, base) {
    if (!isSchemaObject(node) || this.baseOf.has(node)) return;
    let b = base;
    const refOnly = this.draft === "7" && typeof node.$ref === "string";
    if (!refOnly && typeof node.$id === "string") {
      if (this.draft === "7" && node.$id.startsWith("#")) this.anchors.set(documentOf(b) + node.$id, node);
      else {
        const uri = resolveUri(node.$id, b);
        b = documentOf(uri);
        this.resources.set(b, node);
        if (uri.length > b.length + 1) this.anchors.set(uri, node);
      }
    }
    this.baseOf.set(node, b);
    if (refOnly) return;
    if (this.draft !== "7") {
      if (typeof node.$anchor === "string") this.anchors.set(\`\${b}#\${node.$anchor}\`, node);
      if (typeof node.$dynamicAnchor === "string") {
        this.anchors.set(\`\${b}#\${node.$dynamicAnchor}\`, node);
        this.dynamicAnchors.set(\`\${b}#\${node.$dynamicAnchor}\`, node);
      }
    }
    for (const key of SCHEMA_KEYWORDS) this.index(node[key], b);
    for (const key of MAP_KEYWORDS) {
      const map = node[key];
      if (isSchemaObject(map)) for (const k of Object.keys(map)) this.index(map[k], b);
    }
    for (const key of ARRAY_KEYWORDS) {
      const list = node[key];
      if (Array.isArray(list)) for (const s of list) this.index(s, b);
    }
  }
  load(doc) {
    const schema = this.registry.get(doc);
    if (schema === void 0) return void 0;
    this.resources.set(doc, schema);
    this.index(schema, doc);
    return schema;
  }
  pointer(root, base, fragment) {
    let node = root;
    let b = base;
    for (const raw of fragment.split("/").slice(1)) {
      const key = raw.replace(/~1/g, "/").replace(/~0/g, "~");
      node = typeof node === "object" && node !== null && Object.hasOwn(node, key) ? node[key] : void 0;
      if (node === void 0) throw new Error(\`Unresolved $ref #\${fragment} in \${base}\`);
      if (typeof node === "object" && node !== null) b = this.baseOf.get(node) ?? b;
    }
    return { node, base: b };
  }
};
var SCHEMA_KEYWORDS = [
  "additionalProperties",
  "propertyNames",
  "contains",
  "not",
  "if",
  "then",
  "else",
  "unevaluatedProperties",
  "unevaluatedItems",
  "additionalItems",
  "contentSchema",
  "items"
];
var MAP_KEYWORDS = ["properties", "patternProperties", "$defs", "definitions", "dependentSchemas", "dependencies"];
var ARRAY_KEYWORDS = ["allOf", "anyOf", "oneOf", "prefixItems", "items"];
function isSchemaObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function resolveUri(ref, base) {
  try {
    return new URL(ref, base).href;
  } catch {
    return ref.startsWith("#") ? documentOf(base) + ref : ref;
  }
}
function documentOf(uri) {
  const hash = uri.indexOf("#");
  return hash < 0 ? uri : uri.slice(0, hash);
}

// ../pi/packages/schema/src/shared.ts
function sharedRegex(source) {
  const hit = regexes.get(source)?.deref();
  if (hit !== void 0) return hit;
  let re;
  try {
    re = new RegExp(source, "u");
  } catch {
    re = new RegExp(source);
  }
  regexes.set(source, new WeakRef(re));
  regexCleanup.register(re, source);
  return re;
}
var regexes = /* @__PURE__ */ new Map();
var regexCleanup = new FinalizationRegistry((source) => {
  if (regexes.get(source)?.deref() === void 0) regexes.delete(source);
});

// ../pi/packages/schema/src/coerce.ts
var Coercer = class {
  c;
  schema;
  /**
   * The (schema node, value) pairs pass 2 is converting through a re-entry point, as a stack. Conversion can enter
   * a node again with the same value only through a \`$ref\` or by wrapping a single value into an array (also for
   * schemas that cycle through shared JS objects): a recursive schema that meets a value no branch accepts would
   * convert it without end. A pair already on the stack (primitives by value, objects by reference) leaves the value
   * unchanged. Only those two points push, so schemas without references or wraps pay nothing.
   */
  entered = [];
  /** How often a re-entry was cut short in this coerce() call; results computed across one are not memoized. */
  cuts = 0;
  /**
   * Results of \`$ref\` targets by (node, value) within one coerce() call: a recursive union whose branches all
   * convert the same children (and all fail) would convert them once per branch, exponentially in the depth.
   */
  memo = void 0;
  constructor(compiler2, schema) {
    this.c = compiler2;
    this.schema = schema;
  }
  /** \`value\` coerced: a copy along the changed paths only, or \`value\` itself when nothing changes. */
  coerce(value) {
    const base = this.c.r.rootBase;
    const withoutNulls = this.dropOptionalNulls(value, this.schema, base);
    return this.coerceTypes(this.convertOnly(withoutNulls), this.schema, base);
  }
  /** Pass 2 alone, as TypeBox's \`Value.Convert\` (the TypeBox conformance tests run it). */
  convertOnly(value) {
    try {
      return this.convert(this.schema, this.c.r.rootBase, value);
    } finally {
      this.memo = void 0;
      this.cuts = 0;
    }
  }
  /** \`node\` converted for \`value\` at a re-entry point: unchanged when that pair is already being converted. */
  reenter(node, base, value, memoize) {
    const entered = this.entered;
    for (let i = 0; i < entered.length; i += 2) {
      if (entered[i] === node && Object.is(entered[i + 1], value)) {
        this.cuts++;
        return value;
      }
    }
    const memo = memoize ? this.memo?.get(node) : void 0;
    if (memo?.has(value)) return memo.get(value);
    const cuts = this.cuts;
    entered.push(node, value);
    let result;
    try {
      result = this.convert(node, base, value);
    } finally {
      entered.length -= 2;
    }
    if (memoize && this.cuts === cuts) {
      this.memo ??= /* @__PURE__ */ new Map();
      let values = this.memo.get(node);
      if (values === void 0) {
        values = /* @__PURE__ */ new Map();
        this.memo.set(node, values);
      }
      values.set(value, result);
    }
    return result;
  }
  /** Whether \`value\` passes the schema \`node\`; undefined when \`node\` cannot be compiled. */
  passes(node, base, value) {
    try {
      return this.c.check(node, this.baseOf(node, base))(value);
    } catch {
      return void 0;
    }
  }
  baseOf(node, base) {
    return isSchemaObject(node) ? this.c.r.baseFor(node, base) : base;
  }
  // ---------------------------------------------------------------------------------------------------------------
  // Pass 1: optional nulls
  // ---------------------------------------------------------------------------------------------------------------
  dropOptionalNulls(value, schema, base) {
    if (!isSchemaObject(schema)) return value;
    const b = this.baseOf(schema, base);
    if (Array.isArray(value)) {
      return mapItems(value, (item, i) => {
        const itemSchema = itemSchemaAt(schema, i);
        return itemSchema === void 0 ? item : this.dropOptionalNulls(item, itemSchema, b);
      });
    }
    if (!isPlainObject(value)) return value;
    const properties = isSchemaObject(schema.properties) ? schema.properties : {};
    const patterns = isSchemaObject(schema.patternProperties) ? Object.entries(schema.patternProperties).map(([pattern, item]) => [sharedRegex(pattern), item]) : [];
    const additional = isSchemaObject(schema.additionalProperties) ? schema.additionalProperties : void 0;
    if (patterns.length === 0 && additional === void 0 && !isSchemaObject(schema.properties)) return value;
    const required = new Set(Array.isArray(schema.required) ? schema.required : []);
    let out;
    const set = (key, next) => {
      if (next === (out ?? value)[key]) return;
      out ??= { ...value };
      out[key] = next;
    };
    for (const [key, property] of Object.entries(properties)) {
      if (!Object.hasOwn(value, key)) continue;
      const isRef = isSchemaObject(property) && typeof property.$ref === "string";
      if (value[key] === null && !required.has(key) && !isRef && this.passes(property, b, null) === false) {
        out ??= { ...value };
        delete out[key];
        continue;
      }
      set(key, this.dropOptionalNulls(value[key], property, b));
    }
    if (patterns.length > 0 || additional !== void 0) {
      for (const key of Object.keys(value)) {
        let matched = Object.hasOwn(properties, key);
        for (const [pattern, item] of patterns) {
          if (!pattern.test(key)) continue;
          matched = true;
          set(key, this.dropOptionalNulls((out ?? value)[key], item, b));
        }
        if (!matched && additional !== void 0) set(key, this.dropOptionalNulls(value[key], additional, b));
      }
    }
    return out ?? value;
  }
  // ---------------------------------------------------------------------------------------------------------------
  // Pass 2: TypeBox's conversion rules
  // ---------------------------------------------------------------------------------------------------------------
  convert(node, base, value) {
    if (!isSchemaObject(node)) return value;
    const b = this.baseOf(node, base);
    if (typeof node.$ref === "string") {
      let target;
      try {
        target = this.c.r.resolve(node.$ref, b);
      } catch {
        return value;
      }
      return isSchemaObject(target.node) ? this.reenter(target.node, target.base, value, true) : value;
    }
    return this.convertNode(node, b, value);
  }
  /** One schema node's conversion: its first keyword among \`const\`, \`enum\`, the unions, \`allOf\` and \`type\`. */
  convertNode(node, b, value) {
    if (Object.hasOwn(node, "const")) return convertLiteral(node.const, value);
    if (Array.isArray(node.enum)) return this.convertEnum(node, node.enum, b, value);
    if (Array.isArray(node.anyOf)) return this.convertUnion(node, node.anyOf, b, value);
    if (Array.isArray(node.oneOf)) return this.convertUnion(node, node.oneOf, b, value);
    if (Array.isArray(node.allOf)) {
      let next = value;
      for (const member of node.allOf) next = this.convert(member, b, next);
      return this.convertMembers(node, b, next);
    }
    switch (node.type) {
      case "string":
        return orValue(tryString(value), value);
      case "number":
        return orValue(tryNumber(value), value);
      case "integer": {
        const result = tryNumber(value);
        return result === void 0 ? value : Math.trunc(result.value);
      }
      case "boolean":
        return orValue(tryBoolean(value), value);
      case "null":
        return orValue(tryNull(value), value);
      case "bigint":
        return orValue(tryBigInt(value), value);
      case "undefined":
        return orValue(tryUndefined(value), value);
      case "array":
        return this.convertArray(node, b, value);
      case "object":
        return this.convertObject(node, b, value);
      case void 0:
        if (node.properties !== void 0 || node.patternProperties !== void 0) {
          return this.convertObject(node, b, value);
        }
        if (node.items !== void 0 || node.prefixItems !== void 0) return this.convertArray(node, b, value);
        return value;
      default:
        return value;
    }
  }
  /** An enum is a union of its values: a member stays, else the first value the input converts to. */
  convertEnum(node, values, base, value) {
    if (values.some((member) => member === value)) return value;
    for (const member of values) {
      const candidate = convertLiteral(member, value);
      if (candidate !== value && this.passes(node, base, candidate) === true) return candidate;
    }
    return value;
  }
  /**
   * A value one branch accepts stays; else the first branch's conversion that the whole union accepts. Branches are
   * converted in order and only until one is accepted, so a later recursive branch is not entered needlessly. A node
   * that also declares members (plain JSON Schema; TypeBox's never do) converts them into each candidate before it is
   * checked, so a branch is not discarded for a sibling property that is converted after it.
   */
  convertUnion(node, branches, base, value) {
    if (branches.some((branch) => this.passes(branch, base, value) === true))
      return this.convertMembers(node, base, value);
    for (const branch of branches) {
      const candidate = this.convertMembers(node, base, this.convert(branch, base, value));
      if (this.passes(node, base, candidate) === true) return candidate;
    }
    return this.convertMembers(node, base, value);
  }
  /** The object members of a union or intersection node, when it declares any. */
  convertMembers(node, base, value) {
    const declares = node.properties !== void 0 || node.patternProperties !== void 0 || node.additionalProperties !== void 0;
    return declares ? this.convertObject(node, base, value) : value;
  }
  convertArray(node, base, value) {
    const prefix = Array.isArray(node.items) ? node.items : Array.isArray(node.prefixItems) ? node.prefixItems : void 0;
    if (prefix !== void 0) {
      if (!Array.isArray(value)) return value;
      const rest = Array.isArray(node.items) ? void 0 : node.items;
      return mapItems(value, (item2, i) => {
        const schema = i < prefix.length ? prefix[i] : rest;
        return schema === void 0 ? item2 : this.convert(schema, base, item2);
      });
    }
    if (Array.isArray(value)) {
      return node.items === void 0 ? value : mapItems(value, (item2) => this.convert(node.items, base, item2));
    }
    const item = node.items;
    return [isSchemaObject(item) ? this.reenter(item, base, value, false) : value];
  }
  convertObject(node, base, value) {
    if (!isPlainObject(value)) return value;
    const properties = isSchemaObject(node.properties) ? node.properties : {};
    const patterns = isSchemaObject(node.patternProperties) ? Object.entries(node.patternProperties).map(([pattern, schema]) => [sharedRegex(pattern), schema]) : [];
    const additional = isSchemaObject(node.additionalProperties) ? node.additionalProperties : void 0;
    let out;
    for (const key of Object.keys(value)) {
      if (value[key] === void 0) continue;
      let next = value[key];
      let matched = Object.hasOwn(properties, key);
      if (matched) next = this.convert(properties[key], base, next);
      for (const [pattern, schema] of patterns) {
        if (!pattern.test(key)) continue;
        matched = true;
        next = this.convert(schema, base, next);
      }
      if (!matched && additional !== void 0) next = this.convert(additional, base, next);
      if (next !== value[key]) {
        out ??= { ...value };
        out[key] = next;
      }
    }
    return out ?? value;
  }
  // ---------------------------------------------------------------------------------------------------------------
  // Pass 3: primitive coercion by type
  // ---------------------------------------------------------------------------------------------------------------
  coerceTypes(value, schema, base) {
    if (!isSchemaObject(schema)) return value;
    const b = this.baseOf(schema, base);
    let next = value;
    if (Array.isArray(schema.allOf)) for (const member of schema.allOf) next = this.coerceTypes(next, member, b);
    if (Array.isArray(schema.anyOf)) next = this.coerceUnion(next, schema.anyOf, b);
    if (Array.isArray(schema.oneOf)) next = this.coerceUnion(next, schema.oneOf, b);
    const types = typesOf(schema);
    const matchesUnionMember = types.length > 1 && types.some((type) => matchesType(next, type));
    if (types.length > 0 && !matchesUnionMember) {
      for (const type of types) {
        const candidate = coercePrimitive(next, type);
        if (candidate !== next) {
          next = candidate;
          break;
        }
      }
    }
    if (types.includes("object") && isPlainObject(next)) next = this.coerceProperties(next, schema, b);
    if (types.includes("array") && Array.isArray(next)) next = this.coerceItems(next, schema, b);
    return next;
  }
  coerceUnion(value, branches, base) {
    for (const branch of branches) if (this.passes(branch, base, value) === true) return value;
    for (const branch of branches) {
      const coerced = this.coerceTypes(value, branch, base);
      if (this.passes(branch, base, coerced) === true) return coerced;
    }
    return value;
  }
  coerceProperties(value, schema, base) {
    const properties = isSchemaObject(schema.properties) ? schema.properties : {};
    const patterns = isSchemaObject(schema.patternProperties) ? Object.entries(schema.patternProperties).map(([pattern, item]) => [sharedRegex(pattern), item]) : [];
    const additional = isSchemaObject(schema.additionalProperties) ? schema.additionalProperties : void 0;
    let out;
    const set = (key, next) => {
      if (next === (out ?? value)[key]) return;
      out ??= { ...value };
      out[key] = next;
    };
    for (const [key, property] of Object.entries(properties)) {
      if (key in value) set(key, this.coerceTypes(value[key], property, base));
    }
    for (const key of Object.keys(value)) {
      let matched = Object.hasOwn(properties, key);
      for (const [pattern, item] of patterns) {
        if (!pattern.test(key)) continue;
        matched = true;
        set(key, this.coerceTypes((out ?? value)[key], item, base));
      }
      if (!matched && additional !== void 0) set(key, this.coerceTypes(value[key], additional, base));
    }
    return out ?? value;
  }
  coerceItems(value, schema, base) {
    return mapItems(value, (item, i) => {
      const itemSchema = itemSchemaAt(schema, i);
      return isSchemaObject(itemSchema) ? this.coerceTypes(item, itemSchema, base) : item;
    });
  }
};
function itemSchemaAt(schema, index) {
  if (Array.isArray(schema.items)) return schema.items[index];
  if (Array.isArray(schema.prefixItems) && index < schema.prefixItems.length) return schema.prefixItems[index];
  return schema.items;
}
function mapItems(items, map) {
  let out;
  for (let i = 0; i < items.length; i++) {
    const next = map(items[i], i);
    if (next === items[i]) continue;
    out ??= items.slice();
    out[i] = next;
  }
  return out ?? items;
}
function orValue(result, value) {
  return result === void 0 ? value : result.value;
}
function convertLiteral(literal, value) {
  if (literal === value) return value;
  const result = typeof literal === "string" ? tryString(value) : typeof literal === "number" ? tryNumber(value) : typeof literal === "boolean" ? tryBoolean(value) : typeof literal === "bigint" ? tryBigInt(value) : void 0;
  return result !== void 0 && result.value === literal ? result.value : value;
}
function tryString(value) {
  if (typeof value === "bigint" || typeof value === "boolean" || isFiniteNumber(value))
    return { value: String(value) };
  if (value === null) return { value: "null" };
  if (typeof value === "string") return { value };
  if (value === void 0) return { value: "" };
  return void 0;
}
var MAX_BIGINT = BigInt(Number.MAX_SAFE_INTEGER);
var MIN_BIGINT = BigInt(Number.MIN_SAFE_INTEGER);
function tryNumber(value) {
  if (typeof value === "bigint")
    return value <= MAX_BIGINT && value >= MIN_BIGINT ? { value: Number(value) } : void 0;
  if (typeof value === "boolean") return { value: value ? 1 : 0 };
  if (isFiniteNumber(value)) return { value };
  if (value === null || value === void 0) return { value: 0 };
  if (typeof value !== "string") return void 0;
  const coerced = +value;
  if (Number.isFinite(coerced)) return { value: coerced };
  const lowercase = value.toLowerCase();
  if (lowercase === "false") return { value: 0 };
  if (lowercase === "true") return { value: 1 };
  const big = bigIntOfString(value);
  return big !== void 0 && big <= MAX_BIGINT && big >= MIN_BIGINT ? { value: Number(big) } : void 0;
}
function bigIntOfString(value) {
  if (/^-?(0|[1-9]\\d*)n$/.test(value)) return BigInt(value.slice(0, -1));
  if (/^-?(0|[1-9]\\d*)\\.\\d+$/.test(value)) return BigInt(value.split(".")[0]);
  if (/^-?(0|[1-9]\\d*)$/.test(value)) return BigInt(value);
  return void 0;
}
function tryBigInt(value) {
  if (typeof value === "bigint") return { value };
  if (typeof value === "boolean") return { value: value ? 1n : 0n };
  if (isFiniteNumber(value)) return { value: BigInt(Math.trunc(value)) };
  if (value === null || value === void 0) return { value: 0n };
  if (typeof value !== "string") return void 0;
  const big = bigIntOfString(value);
  if (big !== void 0) return { value: big };
  const lowercase = value.toLowerCase();
  return lowercase === "false" ? { value: 0n } : lowercase === "true" ? { value: 1n } : void 0;
}
function tryUndefined(value) {
  if (value === void 0 || value === null || value === 0n || value === false || value === 0)
    return { value: void 0 };
  if (typeof value !== "string") return void 0;
  const lowercase = value.toLowerCase();
  return lowercase === "undefined" || lowercase === "null" || value === "" || value === "0" ? { value: void 0 } : void 0;
}
function tryBoolean(value) {
  if (typeof value === "bigint") return value === 0n ? { value: false } : value === 1n ? { value: true } : void 0;
  if (typeof value === "boolean") return { value };
  if (isFiniteNumber(value)) return value === 0 ? { value: false } : value === 1 ? { value: true } : void 0;
  if (value === null || value === void 0) return { value: false };
  if (typeof value !== "string") return void 0;
  const lowercase = value.toLowerCase();
  if (lowercase === "false" || value === "0") return { value: false };
  if (lowercase === "true" || value === "1") return { value: true };
  return void 0;
}
function tryNull(value) {
  if (typeof value === "bigint") return value === 0n ? { value: null } : void 0;
  if (typeof value === "boolean") return value === false ? { value: null } : void 0;
  if (isFiniteNumber(value)) return value === 0 ? { value: null } : void 0;
  if (value === null || value === void 0) return { value: null };
  if (typeof value !== "string") return void 0;
  const lowercase = value.toLowerCase();
  return lowercase === "undefined" || lowercase === "null" || value === "" || value === "0" ? { value: null } : void 0;
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function typesOf(schema) {
  if (typeof schema.type === "string") return [schema.type];
  if (Array.isArray(schema.type)) return schema.type.filter((type) => typeof type === "string");
  return [];
}
function matchesType(value, type) {
  switch (type) {
    case "number":
      return Number.isFinite(value);
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "string":
      return typeof value === "string";
    case "null":
      return value === null;
    case "bigint":
      return typeof value === "bigint";
    case "undefined":
      return value === void 0;
    case "array":
      return Array.isArray(value);
    case "object":
      return isPlainObject(value);
    default:
      return false;
  }
}
function coercePrimitive(value, type) {
  switch (type) {
    case "number":
    case "integer": {
      if (value === null) return 0;
      if (typeof value === "string" && value.trim() !== "") {
        const parsed = Number(value);
        if (type === "number" ? Number.isFinite(parsed) : Number.isInteger(parsed)) return parsed;
      }
      if (typeof value === "boolean") return value ? 1 : 0;
      return value;
    }
    case "boolean":
      if (value === null) return false;
      if (value === "true" || value === 1) return true;
      if (value === "false" || value === 0) return false;
      return value;
    case "string":
      if (value === null) return "";
      if (typeof value === "number" || typeof value === "boolean") return String(value);
      return value;
    case "null":
      return value === "" || value === 0 || value === false ? null : value;
    default:
      return value;
  }
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// ../pi/packages/schema/src/annotations.ts
function newAnnotations() {
  return { props: null, allProps: false, items: 0, allItems: false, indexes: null };
}
function merge(a, b) {
  if (b.props !== null) for (const k of b.props) addProp(a, k);
  a.allProps ||= b.allProps;
  if (b.items > a.items) a.items = b.items;
  a.allItems ||= b.allItems;
  if (b.indexes !== null) for (const i of b.indexes) addIndex(a, i);
}
function addProp(a, key) {
  if (a.props === null) a.props = /* @__PURE__ */ new Set();
  a.props.add(key);
}
function addIndex(a, index) {
  if (a.indexes === null) a.indexes = /* @__PURE__ */ new Set();
  a.indexes.add(index);
}
var ANNOTATING_TRUE = () => true;
var ANNOTATING_FALSE = () => false;
function indirectAnnotating(slot) {
  return (v, a) => slot.check(v, a);
}
function ignoreAnnotations(check) {
  return (v) => check(v);
}
function withFreshAnnotations(check) {
  return (v) => check(v, newAnnotations());
}
function scopedAnnotating(scope, uri, check) {
  return (v, a) => {
    scope.push(uri);
    const ok = check(v, a);
    scope.pop();
    return ok;
  };
}
function isolateAnnotations(check) {
  return (v, a) => {
    const b = newAnnotations();
    if (!check(v, b)) return false;
    merge(a, b);
    return true;
  };
}
function annotateAll(plain, parts) {
  return (v, a) => {
    if (!plain(v)) return false;
    for (let i = 0; i < parts.length; i++) if (!parts[i](v, a)) return false;
    return true;
  };
}
function annotateObject(props, patterns, additional) {
  const declared = new Set(props.map(([k]) => k));
  return (v, a) => {
    if (!isObject(v)) return true;
    const seen = [];
    for (const [k, check] of props) {
      if (!Object.hasOwn(v, k)) continue;
      if (!check(v[k])) return false;
      seen.push(k);
    }
    for (const k of Object.keys(v)) {
      let matched = declared.has(k);
      for (const [re, check] of patterns) {
        if (re.test(k)) {
          if (!check(v[k])) return false;
          matched = true;
          seen.push(k);
        }
      }
      if (!matched && additional !== void 0) {
        if (!additional(v[k])) return false;
        seen.push(k);
      }
    }
    for (const k of seen) addProp(a, k);
    return true;
  };
}
function annotateArray(prefix, rest, contains, minContains, maxContains) {
  return (v, a) => {
    if (!Array.isArray(v)) return true;
    const m = Math.min(v.length, prefix.length);
    for (let i = 0; i < m; i++) if (!prefix[i](v[i])) return false;
    if (rest !== void 0) {
      for (let i = prefix.length; i < v.length; i++) if (!rest(v[i])) return false;
      a.allItems = true;
    }
    if (m > a.items) a.items = m;
    if (contains !== void 0) {
      let n = 0;
      for (let i = 0; i < v.length; i++) {
        if (contains(v[i])) {
          n++;
          addIndex(a, i);
        }
      }
      if (n < minContains || n > maxContains) return false;
    }
    return true;
  };
}
function annotateAny(branches, exactlyOne) {
  return (v, a) => {
    let n = 0;
    for (const branch of branches) {
      const b = newAnnotations();
      if (branch(v, b)) {
        n++;
        merge(a, b);
      }
    }
    return exactlyOne ? n === 1 : n > 0;
  };
}
function annotateIf(cond, then, otherwise) {
  return (v, a) => {
    const b = newAnnotations();
    if (cond(v, b)) {
      merge(a, b);
      return then === void 0 || then(v, a);
    }
    return otherwise === void 0 || otherwise(v, a);
  };
}
function annotateDependent(key, check) {
  return (v, a) => !isObject(v) || !Object.hasOwn(v, key) || check(v, a);
}
function unevaluatedProperties(check) {
  return (v, a) => {
    if (!isObject(v) || a.allProps) return true;
    for (const k of Object.keys(v)) if (!(a.props?.has(k) ?? false) && !check(v[k])) return false;
    a.allProps = true;
    return true;
  };
}
function unevaluatedItems(check) {
  return (v, a) => {
    if (!Array.isArray(v) || a.allItems) return true;
    for (let i = a.items; i < v.length; i++) if (!(a.indexes?.has(i) ?? false) && !check(v[i])) return false;
    a.allItems = true;
    return true;
  };
}

// ../pi/packages/schema/src/compiler.ts
var RESTART = Symbol("restart");
var Compiler = class {
  r;
  draft;
  formats;
  /** Whether checks track the dynamic scope (the schema has a bookended \`$dynamicRef\`). */
  dynamic;
  schema;
  scope;
  cache = /* @__PURE__ */ new Map();
  annotatingCache = /* @__PURE__ */ new Map();
  constructor(schema, options, dynamic) {
    this.schema = schema;
    this.r = new Resolver(schema, options);
    this.draft = this.r.draft;
    this.formats = options.formats;
    this.dynamic = dynamic;
    this.scope = [];
  }
  /** The check of the root schema. */
  root() {
    return this.check(this.schema, this.r.rootBase);
  }
  /** The check of a schema (cached by schema object; a recursive reference goes through an indirection). */
  check(node, base) {
    if (node === true) return ALWAYS;
    if (node === false) return NEVER;
    if (!isSchemaObject(node))
      throw new Error(\`A schema must be an object or a boolean, got \${JSON.stringify(node)}\`);
    const cached = this.cache.get(node);
    if (cached !== void 0) return cached;
    const bare = this.bareType(node);
    if (bare !== void 0) return bare;
    const slot = { check: void 0 };
    this.cache.set(node, indirect(slot));
    const check = this.build(node, this.r.baseFor(node, base));
    slot.check = check;
    this.cache.set(node, check);
    return check;
  }
  build(node, base) {
    if (this.draft === "7" && typeof node.$ref === "string") return this.ref(node.$ref, base);
    if (this.draft !== "7" && (node.unevaluatedProperties !== void 0 || node.unevaluatedItems !== void 0)) {
      return withFreshAnnotations(this.annotating(node, base));
    }
    const check = this.plain(node, base);
    return this.dynamic && this.r.isResource(node, base) ? scopedCheck(this.scope, base, check) : check;
  }
  /**
   * The module-level check of a schema that is only a \`type\` (with annotations), \`ALWAYS\` for one with no assertion
   * at all; undefined for every other schema. These are the most common subschemas and cost nothing to share.
   */
  bareType(node) {
    let type;
    for (const k in node) {
      if (k === "type") type = node.type;
      else if (!NEUTRAL_KEYWORDS.has(k)) return void 0;
    }
    if (type === void 0) return ALWAYS;
    return typeof type === "string" ? TYPE_CHECKS.get(type) : void 0;
  }
  /** Every keyword of \`node\`, not tracking annotations. */
  plain(node, base) {
    const parts = [];
    const types = node.type === void 0 ? void 0 : Array.isArray(node.type) ? node.type : [node.type];
    const single = types?.length === 1 ? types[0] : void 0;
    let typeInGroup = false;
    if (single === "bytes") {
      parts.push(bytesCheck(number(node.minLength) ?? 0, number(node.maxLength) ?? Number.POSITIVE_INFINITY));
      typeInGroup = true;
    } else {
      const string = this.stringGroup(node, single === "string");
      if (string !== void 0) parts.push(string);
      const numeric = single === "number" || single === "integer" || single === "bigint";
      const mode = single === "number" ? 1 : single === "integer" ? 2 : single === "bigint" ? 3 : 0;
      const number2 = this.numberGroup(node, mode);
      if (number2 !== void 0) parts.push(number2);
      const object = this.objectGroup(node, base, single === "object");
      if (object !== void 0) parts.push(object);
      const array = this.arrayGroup(node, base, single === "array");
      if (array !== void 0) parts.push(array);
      typeInGroup = single === "string" && string !== void 0 || numeric && number2 !== void 0 || single === "object" && object !== void 0 || single === "array" && array !== void 0;
    }
    if (types !== void 0 && !typeInGroup) parts.unshift(typeCheck(types));
    this.inPlace(node, base, parts);
    return and(parts);
  }
  // The keywords that apply to the value itself, whatever its type.
  inPlace(node, base, parts) {
    if (Array.isArray(node.enum)) parts.push(enumCheck(node.enum));
    if (Object.hasOwn(node, "const")) parts.push(constCheck(node.const));
    if (Array.isArray(node.allOf)) parts.push(and(node.allOf.map((s) => this.check(s, base))));
    if (Array.isArray(node.anyOf)) parts.push(this.union(node.anyOf, base, false));
    if (Array.isArray(node.oneOf)) parts.push(this.union(node.oneOf, base, true));
    if (node.not !== void 0) parts.push(notCheck(this.check(node.not, base)));
    if (node.if !== void 0 && (node.then !== void 0 || node.else !== void 0)) {
      const then = node.then === void 0 ? ALWAYS : this.check(node.then, base);
      const otherwise = node.else === void 0 ? ALWAYS : this.check(node.else, base);
      parts.push(ifCheck(this.check(node.if, base), then, otherwise));
    }
    if (typeof node.$ref === "string") parts.push(this.ref(node.$ref, base));
    if (this.draft !== "7" && typeof node.$dynamicRef === "string") {
      parts.push(this.dynamicRef(node.$dynamicRef, base));
    }
  }
  union(branches, base, exactlyOne) {
    const checks = () => branches.map((s) => this.check(s, base));
    return constUnion(branches, exactlyOne) ?? this.tagged(branches, base) ?? (exactlyOne ? oneCheck(checks()) : anyOf(checks()));
  }
  ref(ref, base) {
    const target = this.r.resolve(ref, base);
    const check = this.check(target.node, target.base);
    return this.dynamic && target.base !== base ? scopedCheck(this.scope, target.base, check) : check;
  }
  dynamicRef(ref, base) {
    const resolved = this.bookended(ref, base);
    if (resolved === void 0) return this.ref(ref, base);
    const { initial, name } = resolved;
    const fallback = this.check(initial.node, initial.base);
    const lookup = this.dynamicLookup(name, (node, b) => this.check(node, b));
    const scope = this.scope;
    return (v) => {
      for (let i = 0; i < scope.length; i++) {
        const check = lookup(scope[i]);
        if (check !== null) return check(v);
      }
      return fallback(v);
    };
  }
  /** The initial target and anchor name of a \`$dynamicRef\` that resolves dynamically, or undefined for a plain ref. */
  bookended(ref, base) {
    const initial = this.r.resolve(ref, base);
    const uri = resolveUri(ref, base);
    const name = uri.slice(documentOf(uri).length + 1);
    const anchored = isSchemaObject(initial.node) && initial.node.$dynamicAnchor === name;
    if (name === "" || name.startsWith("/") || !anchored) return void 0;
    if (!this.dynamic) throw RESTART;
    return { initial, name };
  }
  // Resolved at run time against the dynamic scope, so a schema with a bookended $dynamicRef keeps its compiler.
  dynamicLookup(name, compile2) {
    const found = /* @__PURE__ */ new Map();
    return (uri) => {
      const key = \`\${uri}#\${name}\`;
      let check = found.get(key);
      if (check === void 0) {
        const target = this.r.dynamicAnchors.get(key);
        check = target === void 0 ? null : compile2(target, this.r.baseOf.get(target) ?? uri);
        found.set(key, check);
      }
      return check;
    };
  }
  /** anyOf/oneOf whose branches are all objects with a distinct required const on one key: the tag picks the branch. */
  tagged(branches, base) {
    if (branches.length < 2) return void 0;
    const resolved = [];
    for (const branch of branches) {
      if (!isSchemaObject(branch)) return void 0;
      const ref = typeof branch.$ref === "string" && Object.keys(branch).length === 1 ? branch.$ref : void 0;
      const node = ref === void 0 ? branch : this.r.resolve(ref, this.r.baseFor(branch, base)).node;
      if (!isSchemaObject(node)) return void 0;
      resolved.push(node);
    }
    const first = resolved[0].properties;
    if (!isSchemaObject(first)) return void 0;
    for (const key of Object.keys(first)) {
      const tags = resolved.map((s) => tagOf(s, key));
      if (tags.some((t) => t === void 0) || new Set(tags).size !== tags.length) continue;
      return taggedCheck(
        key,
        tags,
        branches.map((s) => this.check(s, base))
      );
    }
    return void 0;
  }
  stringGroup(node, strict) {
    const min = number(node.minLength) ?? 0;
    const max = number(node.maxLength) ?? Number.POSITIVE_INFINITY;
    const re = typeof node.pattern === "string" ? sharedRegex(node.pattern) : void 0;
    const format = this.formats !== void 0 && typeof node.format === "string" && Object.hasOwn(this.formats, node.format) ? this.formats[node.format] : void 0;
    if (min === 0 && max === Number.POSITIVE_INFINITY && re === void 0 && format === void 0) return void 0;
    return stringCheck(strict, min, max, re, format);
  }
  numberGroup(node, mode) {
    const min = bound(node.minimum);
    const max = bound(node.maximum);
    const xmin = bound(node.exclusiveMinimum);
    const xmax = bound(node.exclusiveMaximum);
    const multipleOf = bound(node.multipleOf);
    if ([min, max, xmin, xmax, multipleOf].every((x) => x === void 0)) return void 0;
    const inf = Number.POSITIVE_INFINITY;
    return numberCheck(mode, min ?? -inf, max ?? inf, xmin ?? -inf, xmax ?? inf, multipleOf);
  }
  objectGroup(node, base, strict) {
    const onlyCore = OBJECT_EXTRAS.every((k) => node[k] === void 0);
    const core = this.objectCore(node, base, onlyCore ? strict ? GUARD_STRICT : GUARD_LOOSE : GUARD_NONE);
    if (core !== void 0 && onlyCore) return core;
    const parts = core === void 0 ? [] : [core];
    if (node.propertyNames !== void 0) parts.push(propertyNamesCheck(this.check(node.propertyNames, base)));
    const minProperties = number(node.minProperties);
    const maxProperties = number(node.maxProperties);
    if (minProperties !== void 0 || maxProperties !== void 0) {
      parts.push(propertyCountCheck(minProperties ?? 0, maxProperties ?? Number.POSITIVE_INFINITY));
    }
    const dependentRequired = [];
    const dependentSchemas = [];
    if (this.draft !== "7") {
      for (const [k, list] of entries(node.dependentRequired))
        if (Array.isArray(list)) dependentRequired.push([k, list]);
      for (const [k, s] of entries(node.dependentSchemas)) dependentSchemas.push([k, this.check(s, base)]);
    }
    for (const [k, d] of entries(node.dependencies)) {
      if (Array.isArray(d)) dependentRequired.push([k, d]);
      else dependentSchemas.push([k, this.check(d, base)]);
    }
    if (dependentRequired.length > 0) parts.push(dependentRequiredCheck(dependentRequired));
    if (dependentSchemas.length > 0) parts.push(dependentSchemasCheck(dependentSchemas));
    if (parts.length === 0) return strict ? IS_OBJECT : void 0;
    return guardObject(and(parts), strict);
  }
  objectCore(node, base, guard) {
    const properties = isSchemaObject(node.properties) ? node.properties : {};
    const required = Array.isArray(node.required) ? node.required.filter((k) => typeof k === "string") : [];
    const patterns = isSchemaObject(node.patternProperties) ? node.patternProperties : {};
    const additional = node.additionalProperties;
    const keys = Object.keys(properties);
    const patternKeys = Object.keys(patterns);
    if (keys.length + required.length + patternKeys.length === 0 && (additional === void 0 || additional === true)) {
      return void 0;
    }
    const entries2 = [];
    for (const k of keys) {
      const check = this.check(properties[k], base);
      const leaf2 = leafOf(check);
      const flags = (leaf2?.[0] ?? 0) | (required.includes(k) ? REQUIRED : 0) | (k in Object.prototype ? INHERITED : 0);
      entries2.push(k, leaf2 === void 0 ? check : leaf2[1], flags);
    }
    const extraRequired = required.filter((k) => !Object.hasOwn(properties, k));
    const pats = patternKeys.map((p) => [sharedRegex(p), this.check(patterns[p], base)]);
    const extra = additional === void 0 || additional === true ? void 0 : this.check(additional, base);
    if (pats.length === 0 && extraRequired.length === 0 && (extra === void 0 || additional === false)) {
      const requiredCount = keys.filter((k) => required.includes(k)).length;
      return declaredObject(entries2, requiredCount, additional === false, guard);
    }
    return openObject(entries2, keys, extraRequired, pats, extra, guard);
  }
  arrayGroup(node, base, strict) {
    let prefix = [];
    let rest;
    if (Array.isArray(node.items)) {
      prefix = node.items;
      rest = node.additionalItems;
    } else {
      if (this.draft !== "7" && Array.isArray(node.prefixItems)) prefix = node.prefixItems;
      rest = node.items;
    }
    const prefixChecks = prefix.map((s) => this.check(s, base));
    const restCheck = rest === void 0 || rest === true ? void 0 : this.check(rest, base);
    const minItems = number(node.minItems);
    const maxItems = number(node.maxItems);
    if (node.contains === void 0 && node.uniqueItems !== true && (prefixChecks.length > 0 || restCheck !== void 0)) {
      const guard = strict ? GUARD_STRICT : GUARD_LOOSE;
      return listCheck(guard, minItems ?? 0, maxItems ?? Number.POSITIVE_INFINITY, prefixChecks, restCheck);
    }
    const parts = [];
    if (prefixChecks.length > 0 || restCheck !== void 0) parts.push(itemsCheck(prefixChecks, restCheck));
    if (minItems !== void 0 || maxItems !== void 0) {
      parts.push(lengthCheck(minItems ?? 0, maxItems ?? Number.POSITIVE_INFINITY));
    }
    if (node.contains !== void 0) {
      const min = this.draft === "7" ? 1 : number(node.minContains) ?? 1;
      const max = this.draft === "7" ? Number.POSITIVE_INFINITY : number(node.maxContains) ?? Number.POSITIVE_INFINITY;
      parts.push(containsCheck(this.check(node.contains, base), min, max));
    }
    if (node.uniqueItems === true) parts.push(uniqueCheck);
    if (parts.length === 0) return strict ? IS_ARRAY : void 0;
    return guardArray(and(parts), strict);
  }
  /** The annotating check of a schema evaluated in place (only below \`unevaluatedProperties\`/\`unevaluatedItems\`). */
  annotating(node, base) {
    if (node === true) return ANNOTATING_TRUE;
    if (node === false) return ANNOTATING_FALSE;
    if (!isSchemaObject(node))
      throw new Error(\`A schema must be an object or a boolean, got \${JSON.stringify(node)}\`);
    const cached = this.annotatingCache.get(node);
    if (cached !== void 0) return cached;
    const slot = { check: void 0 };
    this.annotatingCache.set(node, indirectAnnotating(slot));
    const check = this.buildAnnotating(node, this.r.baseFor(node, base));
    slot.check = check;
    this.annotatingCache.set(node, check);
    return check;
  }
  buildAnnotating(node, base) {
    const rest = {};
    let annotates = false;
    for (const k of Object.keys(node)) {
      if (ANNOTATING.has(k)) annotates = true;
      else rest[k] = node[k];
    }
    const plain = this.plain(rest, base);
    const parts = [];
    if (annotates) this.annotatingParts(node, base, parts);
    const all = parts.length === 0 ? ignoreAnnotations(plain) : annotateAll(plain, parts);
    const own = node.unevaluatedProperties !== void 0 || node.unevaluatedItems !== void 0 ? isolateAnnotations(all) : all;
    return this.dynamic && this.r.isResource(node, base) ? scopedAnnotating(this.scope, base, own) : own;
  }
  annotatingParts(node, base, parts) {
    if (node.properties !== void 0 || node.patternProperties !== void 0 || node.additionalProperties !== void 0) {
      const props = entries(node.properties).map(([k, s]) => [k, this.check(s, base)]);
      const pats = entries(node.patternProperties).map(([p, s]) => [sharedRegex(p), this.check(s, base)]);
      const extra = node.additionalProperties === void 0 ? void 0 : this.check(node.additionalProperties, base);
      parts.push(annotateObject(props, pats, extra));
    }
    if (node.prefixItems !== void 0 || node.items !== void 0 || node.contains !== void 0) {
      const prefix = Array.isArray(node.prefixItems) ? node.prefixItems : Array.isArray(node.items) ? node.items : [];
      const rest = Array.isArray(node.items) ? node.additionalItems : node.items;
      parts.push(
        annotateArray(
          prefix.map((s) => this.check(s, base)),
          rest === void 0 ? void 0 : this.check(rest, base),
          node.contains === void 0 ? void 0 : this.check(node.contains, base),
          number(node.minContains) ?? 1,
          number(node.maxContains) ?? Number.POSITIVE_INFINITY
        )
      );
    }
    if (Array.isArray(node.allOf)) for (const s of node.allOf) parts.push(this.annotating(s, base));
    if (Array.isArray(node.anyOf))
      parts.push(
        annotateAny(
          node.anyOf.map((s) => this.annotating(s, base)),
          false
        )
      );
    if (Array.isArray(node.oneOf))
      parts.push(
        annotateAny(
          node.oneOf.map((s) => this.annotating(s, base)),
          true
        )
      );
    if (node.if !== void 0) {
      const then = node.then === void 0 ? void 0 : this.annotating(node.then, base);
      const otherwise = node.else === void 0 ? void 0 : this.annotating(node.else, base);
      parts.push(annotateIf(this.annotating(node.if, base), then, otherwise));
    }
    if (typeof node.$ref === "string") parts.push(this.annotatingRef(node.$ref, base));
    if (typeof node.$dynamicRef === "string") parts.push(this.annotatingDynamicRef(node.$dynamicRef, base));
    for (const [k, s] of entries(node.dependentSchemas)) parts.push(annotateDependent(k, this.annotating(s, base)));
    if (node.unevaluatedProperties !== void 0) {
      parts.push(unevaluatedProperties(this.check(node.unevaluatedProperties, base)));
    }
    if (node.unevaluatedItems !== void 0) parts.push(unevaluatedItems(this.check(node.unevaluatedItems, base)));
  }
  annotatingRef(ref, base) {
    const target = this.r.resolve(ref, base);
    const check = this.annotating(target.node, target.base);
    return this.dynamic && target.base !== base ? scopedAnnotating(this.scope, target.base, check) : check;
  }
  annotatingDynamicRef(ref, base) {
    const resolved = this.bookended(ref, base);
    if (resolved === void 0) return this.annotatingRef(ref, base);
    const { initial, name } = resolved;
    const fallback = this.annotating(initial.node, initial.base);
    const lookup = this.dynamicLookup(name, (node, b) => this.annotating(node, b));
    const scope = this.scope;
    return (v, a) => {
      for (let i = 0; i < scope.length; i++) {
        const check = lookup(scope[i]);
        if (check !== null) return check(v, a);
      }
      return fallback(v, a);
    };
  }
};
var NEUTRAL_KEYWORDS = /* @__PURE__ */ new Set([
  "$schema",
  "$comment",
  "title",
  "description",
  "default",
  "examples",
  "deprecated",
  "readOnly",
  "writeOnly",
  "$defs",
  "definitions",
  "contentEncoding",
  "contentMediaType",
  "minContains",
  "maxContains",
  "$vocabulary"
]);
var OBJECT_EXTRAS = [
  "propertyNames",
  "minProperties",
  "maxProperties",
  "dependentRequired",
  "dependentSchemas",
  "dependencies"
];
var ANNOTATING = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "additionalProperties",
  "prefixItems",
  "items",
  "additionalItems",
  "contains",
  "minContains",
  "maxContains",
  "allOf",
  "anyOf",
  "oneOf",
  "if",
  "then",
  "else",
  "$ref",
  "$dynamicRef",
  "dependentSchemas",
  "unevaluatedProperties",
  "unevaluatedItems"
]);
function constUnion(branches, exactlyOne) {
  const values = [];
  for (const branch of branches) {
    if (!isSchemaObject(branch) || !Object.hasOwn(branch, "const")) return void 0;
    for (const k of Object.keys(branch)) if (k !== "const" && !NEUTRAL_KEYWORDS.has(k)) return void 0;
    if (typeof branch.const === "object" && branch.const !== null) return void 0;
    if (exactlyOne && values.includes(branch.const)) return void 0;
    values.push(branch.const);
  }
  return enumCheck(values);
}
function anyOf(checks) {
  const types = [];
  const rest = [];
  for (const check of checks) {
    const type = BARE_TYPES.get(check);
    if (type === void 0) rest.push(check);
    else types.push(type);
  }
  return types.length === 0 ? anyCheck(rest) : maskedAnyCheck(typeMask(types), rest);
}
var BARE_TYPES = new Map([...TYPE_CHECKS].map(([type, check]) => [check, type]));
function tagOf(branch, key) {
  const properties = branch.properties;
  if (branch.type !== "object" || !Array.isArray(branch.required) || !branch.required.includes(key)) return void 0;
  const tag = isSchemaObject(properties) ? properties[key] : void 0;
  if (!isSchemaObject(tag) || !Object.hasOwn(tag, "const")) return void 0;
  return typeof tag.const === "object" && tag.const !== null ? void 0 : tag.const;
}
function bound(value) {
  return typeof value === "number" || typeof value === "bigint" ? value : void 0;
}
function number(value) {
  return typeof value === "number" ? value : void 0;
}
function entries(value) {
  return isSchemaObject(value) ? Object.entries(value) : [];
}

// ../pi/packages/schema/src/explain.ts
var Explainer = class {
  c;
  schema;
  /**
   * The errors of \`$ref\` targets for object values, within one errors() call: a recursive union explains each branch
   * to pick the one to blame, and every branch would explain the same children again, exponentially in the depth.
   */
  memo = void 0;
  constructor(compiler2, schema) {
    this.c = compiler2;
    this.schema = schema;
    compiler2.root();
  }
  /** The errors of \`value\`, at least one (\`value\` failed the check). */
  errors(value) {
    const out = [];
    try {
      this.walk(this.schema, this.c.r.rootBase, value, "", out);
    } finally {
      this.memo = void 0;
    }
    if (out.length === 0) out.push({ path: "", keyword: "schema", message: "invalid" });
    return out;
  }
  ok(node, base, v) {
    return this.c.check(node, base)(v);
  }
  // For $dynamicRef schemas this check runs outside the original dynamic scope, so their errors are approximate.
  walk(node, base, v, path, out) {
    if (node === true) return;
    if (node === false) {
      out.push({ path, keyword: "false", message: "no value is allowed here" });
      return;
    }
    if (!isSchemaObject(node)) return;
    const b = this.c.r.baseFor(node, base);
    if (this.ok(node, b, v)) return;
    const start = out.length;
    const push = (keyword, message, at = path) => {
      out.push({ path: at, keyword, message });
    };
    if (this.c.draft === "7" && typeof node.$ref === "string") {
      this.walkRef(node.$ref, b, v, path, out);
      return;
    }
    if (node.type !== void 0) {
      const types = Array.isArray(node.type) ? node.type : [node.type];
      const checks = types.map((t) => (typeof t === "string" ? TYPE_CHECKS.get(t) : void 0) ?? NEVER);
      if (!checks.some((check) => check(v))) {
        push("type", \`expected \${types.join(" or ")}, got \${typeName(v)}\`);
        return;
      }
    }
    if (Array.isArray(node.enum) && !enumCheck(node.enum)(v))
      push("enum", \`expected one of \${listValues(node.enum)}\`);
    if (Object.hasOwn(node, "const") && !constCheck(node.const)(v))
      push("const", \`expected \${JSON.stringify(node.const)}\`);
    if (typeof v === "string" && node.type !== "bytes") this.walkString(node, v, push);
    if (v instanceof Uint8Array && node.type === "bytes") this.walkBytes(node, v, push);
    if (typeof v === "number" || typeof v === "bigint") this.walkNumber(node, v, push);
    if (isObject(v)) this.walkObject(node, b, v, path, out, push);
    if (Array.isArray(v)) this.walkArray(node, b, v, path, out, push);
    if (Array.isArray(node.allOf)) for (const s of node.allOf) this.walk(s, b, v, path, out);
    if (Array.isArray(node.anyOf)) this.walkUnion(node.anyOf, b, v, path, out, false);
    if (Array.isArray(node.oneOf)) this.walkUnion(node.oneOf, b, v, path, out, true);
    if (node.not !== void 0 && this.ok(node.not, b, v)) push("not", "must not match the schema in not");
    if (node.if !== void 0) {
      const branch = this.ok(node.if, b, v) ? node.then : node.else;
      if (branch !== void 0) this.walk(branch, b, v, path, out);
    }
    if (typeof node.$ref === "string") this.walkRef(node.$ref, b, v, path, out);
    if (out.length === start && (node.unevaluatedProperties !== void 0 || node.unevaluatedItems !== void 0)) {
      this.walkUnevaluated(node, b, v, path, out);
    }
    if (out.length === start && typeof node.$dynamicRef === "string") {
      push("$dynamicRef", "does not match the dynamically referenced schema");
    }
  }
  walkRef(ref, base, v, path, out) {
    const target = this.c.r.resolve(ref, base);
    if (target.node === false && this.c.r.isUnresolved(ref, base)) {
      out.push({ path, keyword: "$ref", message: \`unresolved reference \${ref}\` });
      return;
    }
    if (!isSchemaObject(target.node) || typeof v !== "object" || v === null) {
      this.walk(target.node, target.base, v, path, out);
      return;
    }
    this.memo ??= /* @__PURE__ */ new Map();
    let values = this.memo.get(target.node);
    const known = values?.get(v);
    if (known !== void 0 && known.path === path) {
      out.push(...known.errors);
      return;
    }
    const errors = [];
    this.walk(target.node, target.base, v, path, errors);
    if (values === void 0) {
      values = /* @__PURE__ */ new Map();
      this.memo.set(target.node, values);
    }
    values.set(v, { path, errors });
    out.push(...errors);
  }
  walkString(node, v, push) {
    const n = codePoints(v);
    if (typeof node.minLength === "number" && n < node.minLength) {
      push("minLength", \`expected at least \${node.minLength} characters\`);
    }
    if (typeof node.maxLength === "number" && n > node.maxLength) {
      push("maxLength", \`expected at most \${node.maxLength} characters\`);
    }
    if (typeof node.pattern === "string" && !sharedRegex(node.pattern).test(v)) {
      push("pattern", \`expected to match \${node.pattern}\`);
    }
    const formats2 = this.c.formats;
    const format = formats2 !== void 0 && typeof node.format === "string" && Object.hasOwn(formats2, node.format) ? formats2[node.format] : void 0;
    if (format !== void 0 && !format(v)) push("format", \`expected format \${node.format}\`);
  }
  walkBytes(node, v, push) {
    if (typeof node.minLength === "number" && v.length < node.minLength) {
      push("minLength", \`expected at least \${node.minLength} bytes\`);
    }
    if (typeof node.maxLength === "number" && v.length > node.maxLength) {
      push("maxLength", \`expected at most \${node.maxLength} bytes\`);
    }
  }
  // Numbers and bigints alike: bounds of either kind compare with values of either kind.
  walkNumber(node, v, push) {
    const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf } = node;
    if (isBound(minimum) && v < minimum) push("minimum", \`expected >= \${minimum}\`);
    if (isBound(maximum) && v > maximum) push("maximum", \`expected <= \${maximum}\`);
    if (isBound(exclusiveMinimum) && v <= exclusiveMinimum)
      push("exclusiveMinimum", \`expected > \${exclusiveMinimum}\`);
    if (isBound(exclusiveMaximum) && v >= exclusiveMaximum)
      push("exclusiveMaximum", \`expected < \${exclusiveMaximum}\`);
    if (isBound(multipleOf) && !isMultiple(v, multipleOf)) push("multipleOf", \`expected a multiple of \${multipleOf}\`);
  }
  walkObject(node, b, v, path, out, push) {
    const properties = isSchemaObject(node.properties) ? node.properties : {};
    const required = Array.isArray(node.required) ? node.required : [];
    for (const k of required) {
      if (typeof k !== "string") continue;
      const accepted = v[k] === void 0 && Object.hasOwn(properties, k) && this.ok(properties[k], b, void 0);
      if (!Object.hasOwn(v, k) || v[k] === void 0 && !accepted) push("required", "missing", pointer(path, k));
    }
    for (const k of Object.keys(properties)) {
      if (Object.hasOwn(v, k) && v[k] !== void 0) this.walk(properties[k], b, v[k], pointer(path, k), out);
    }
    const patterns = isSchemaObject(node.patternProperties) ? Object.entries(node.patternProperties) : [];
    for (const k of Object.keys(v)) {
      let matched = Object.hasOwn(properties, k);
      for (const [p, s] of patterns) {
        if (sharedRegex(p).test(k)) {
          matched = true;
          this.walk(s, b, v[k], pointer(path, k), out);
        }
      }
      if (!matched && node.additionalProperties !== void 0) {
        if (node.additionalProperties === false) push("additionalProperties", "unknown field", pointer(path, k));
        else this.walk(node.additionalProperties, b, v[k], pointer(path, k), out);
      }
      if (node.propertyNames !== void 0 && !this.ok(node.propertyNames, b, k)) {
        push("propertyNames", "invalid property name", pointer(path, k));
      }
    }
    const count = Object.keys(v).length;
    if (typeof node.minProperties === "number" && count < node.minProperties) {
      push("minProperties", \`expected at least \${node.minProperties} properties\`);
    }
    if (typeof node.maxProperties === "number" && count > node.maxProperties) {
      push("maxProperties", \`expected at most \${node.maxProperties} properties\`);
    }
    const dependencies = {
      ...this.c.draft === "7" || !isSchemaObject(node.dependentRequired) ? {} : node.dependentRequired,
      ...isSchemaObject(node.dependencies) ? node.dependencies : {}
    };
    for (const [k, d] of Object.entries(dependencies)) {
      if (!Object.hasOwn(v, k)) continue;
      if (!Array.isArray(d)) this.walk(d, b, v, path, out);
      else
        for (const r of d)
          if (!Object.hasOwn(v, r)) push("dependentRequired", \`required when \${k} is present\`, pointer(path, r));
    }
    if (this.c.draft !== "7" && isSchemaObject(node.dependentSchemas)) {
      for (const [k, s] of Object.entries(node.dependentSchemas))
        if (Object.hasOwn(v, k)) this.walk(s, b, v, path, out);
    }
  }
  walkArray(node, b, v, path, out, push) {
    let prefix = [];
    let rest;
    if (Array.isArray(node.items)) {
      prefix = node.items;
      rest = node.additionalItems;
    } else {
      if (this.c.draft !== "7" && Array.isArray(node.prefixItems)) prefix = node.prefixItems;
      rest = node.items;
    }
    for (let i = 0; i < v.length; i++) {
      const s = i < prefix.length ? prefix[i] : rest;
      if (s !== void 0) this.walk(s, b, v[i], \`\${path}/\${i}\`, out);
    }
    if (typeof node.minItems === "number" && v.length < node.minItems) {
      push("minItems", \`expected at least \${node.minItems} items\`);
    }
    if (typeof node.maxItems === "number" && v.length > node.maxItems) {
      push("maxItems", \`expected at most \${node.maxItems} items\`);
    }
    if (node.uniqueItems === true && !uniqueCheck(v)) push("uniqueItems", "expected unique items");
    if (node.contains !== void 0) {
      const draft7 = this.c.draft === "7";
      const min = draft7 || typeof node.minContains !== "number" ? 1 : node.minContains;
      const max = draft7 || typeof node.maxContains !== "number" ? Number.POSITIVE_INFINITY : node.maxContains;
      if (!containsCheck(this.c.check(node.contains, b), min, max)(v)) {
        push("contains", containsMessage(min, max));
      }
    }
  }
  walkUnion(branches, b, v, path, out, exactlyOne) {
    const matches = branches.filter((s) => this.ok(s, b, v)).length;
    if (matches === 1 || !exactlyOne && matches > 0) return;
    const keyword = exactlyOne ? "oneOf" : "anyOf";
    if (matches > 1) {
      out.push({ path, keyword, message: "matches more than one alternative" });
      return;
    }
    const tag = this.tagOf(branches, b);
    if (tag !== void 0 && isObject(v)) {
      const i = tag.values.indexOf(v[tag.key]);
      if (i < 0)
        out.push({
          path: pointer(path, tag.key),
          keyword,
          message: \`expected one of \${listValues(tag.values)}\`
        });
      else this.walk(branches[i], b, v, path, out);
      return;
    }
    let best;
    for (const s of branches) {
      const errors = [];
      this.walk(s, b, v, path, errors);
      if (errors.length === 0) continue;
      const declared = isObject(v) ? this.declaredKeys(s, b, v) : 0;
      const better = best === void 0 || declared > best.declared || declared === best.declared && errors[0].path.length > best.errors[0].path.length;
      if (better) best = { errors, declared };
    }
    out.push(...best?.errors ?? [{ path, keyword, message: "matches no alternative" }]);
  }
  /** How many of the keys of \`v\` the branch \`s\` (through a \`$ref\`) declares in \`properties\`. */
  declaredKeys(s, b, v) {
    const node = isSchemaObject(s) && typeof s.$ref === "string" ? this.c.r.resolve(s.$ref, this.c.r.baseFor(s, b)).node : s;
    const properties = isSchemaObject(node) && isSchemaObject(node.properties) ? node.properties : {};
    return Object.keys(v).filter((k) => Object.hasOwn(properties, k)).length;
  }
  tagOf(branches, b) {
    const resolved = branches.map(
      (s) => isSchemaObject(s) && typeof s.$ref === "string" ? this.c.r.resolve(s.$ref, this.c.r.baseFor(s, b)).node : s
    );
    const first = resolved[0];
    if (!isSchemaObject(first) || !isSchemaObject(first.properties)) return void 0;
    for (const key of Object.keys(first.properties)) {
      const values = resolved.map((s) => {
        const tag = isSchemaObject(s) && isSchemaObject(s.properties) ? s.properties[key] : void 0;
        return isSchemaObject(tag) ? tag.const : void 0;
      });
      const primitive = values.every((x) => x !== void 0 && (typeof x !== "object" || x === null));
      if (primitive && new Set(values).size === values.length) return { key, values };
    }
    return void 0;
  }
  walkUnevaluated(node, b, v, path, out) {
    const { unevaluatedProperties: unevaluatedProperties2, unevaluatedItems: unevaluatedItems2, $id: _id, ...rest } = node;
    const a = newAnnotations();
    this.c.annotating(rest, b)(v, a);
    if (isObject(v) && unevaluatedProperties2 !== void 0 && !a.allProps) {
      for (const k of Object.keys(v)) {
        if (a.props?.has(k)) continue;
        if (unevaluatedProperties2 === false) {
          out.push({ path: pointer(path, k), keyword: "unevaluatedProperties", message: "unknown field" });
        } else this.walk(unevaluatedProperties2, b, v[k], pointer(path, k), out);
      }
    }
    if (Array.isArray(v) && unevaluatedItems2 !== void 0 && !a.allItems) {
      for (let i = a.items; i < v.length; i++) {
        if (a.indexes?.has(i)) continue;
        if (unevaluatedItems2 === false) {
          out.push({ path: \`\${path}/\${i}\`, keyword: "unevaluatedItems", message: "unexpected item" });
        } else this.walk(unevaluatedItems2, b, v[i], \`\${path}/\${i}\`, out);
      }
    }
  }
};
var LISTED_VALUES = 20;
function listValues(values) {
  if (values.length <= LISTED_VALUES) return JSON.stringify(values);
  const listed = JSON.stringify(values.slice(0, LISTED_VALUES));
  return \`\${listed.slice(0, -1)}, ... and \${values.length - LISTED_VALUES} more]\`;
}
function containsMessage(min, max) {
  if (max === Number.POSITIVE_INFINITY) return \`expected at least \${min} matching \${min === 1 ? "item" : "items"}\`;
  if (min === 0) return \`expected at most \${max} matching \${max === 1 ? "item" : "items"}\`;
  return \`expected between \${min} and \${max} matching items\`;
}
function isBound(value) {
  return typeof value === "number" || typeof value === "bigint";
}
function pointer(path, key) {
  return \`\${path}/\${String(key).replace(/~/g, "~0").replace(/\\//g, "~1")}\`;
}
function typeName(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  if (v instanceof Uint8Array) return "bytes";
  if (typeof v === "bigint") return "bigint";
  if (typeof v === "number" && Number.isInteger(v)) return "integer";
  if (typeof v === "number" && !Number.isFinite(v)) return String(v);
  return typeof v;
}

// ../pi/packages/schema/src/validator.ts
function compile(schema, options = NO_OPTIONS) {
  const check = compileCheck(schema, options);
  return options.coerce === true ? new CoercingValidator(schema, options, check) : new Validator(schema, options, check);
}
var NO_OPTIONS = Object.freeze({});
var Validator = class {
  /** Whether \`value\` is valid. A plain function: it may be passed around without its validator. */
  check;
  schema;
  options;
  explainer = void 0;
  constructor(schema, options, check) {
    this.check = check;
    this.schema = schema;
    this.options = options;
  }
  /**
   * Why \`value\` is invalid: one error per failing keyword, \`[]\` when it is valid. Built on the first failure and
   * kept, so a validator whose values always pass never pays for it.
   */
  errors(value) {
    if (this.check(value)) return [];
    this.explainer ??= new Explainer(compiler(this.schema, this.options), this.schema);
    return this.explainer.errors(value);
  }
  /**
   * \`value\` itself when it is valid, else its errors: check() and errors() in one result, without coercion.
   *
   * Not TypeBox's \`Value.Parse\`, which also clones, fills defaults, converts and strips undeclared properties before
   * it checks. This only checks: the strict replacement where \`Value.Parse\` is used to validate (its other steps
   * change nothing for a valid value of a schema without defaults or extra properties). Use \`parse()\` with
   * \`coerce: true\` for conversion.
   */
  validate(value) {
    return this.check(value) ? { ok: true, value } : { ok: false, errors: this.errors(value) };
  }
};
var CoercingValidator = class extends Validator {
  coercer = void 0;
  /**
   * \`value\` coerced towards the schema: numeric strings to numbers, \`"true"\` to \`true\`, a single value to a one-item
   * array, an optional \`null\` dropped, the first union branch the value converts to (the README lists every rule).
   * Only the changed paths are copied; \`value\` comes back itself when nothing changes, and is never modified. Values
   * that cannot be coerced stay as they are. The rules are built on the first call.
   */
  coerce(value) {
    this.coercer ??= new Coercer(compiler(this.schema, this.options), this.schema);
    return this.coercer.coerce(value);
  }
  /** Coerces \`value\`, then checks it: the coerced value when it is valid, else its errors. */
  parse(value) {
    return this.validate(this.coerce(value));
  }
};
function compileCheck(schema, options) {
  return compiler(schema, options).root();
}
function compiler(schema, options) {
  const plain = new Compiler(schema, options, false);
  try {
    plain.root();
    return plain;
  } catch (error) {
    if (error !== RESTART) throw error;
    return new Compiler(schema, options, true);
  }
}

// ../pi/packages/schema/src/formats/typebox/date.ts
var DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var DATE = /^(\\d\\d\\d\\d)-(\\d\\d)-(\\d\\d)$/;
function IsLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function IsDate(value) {
  const matches = DATE.exec(value);
  if (!matches) return false;
  const year = +matches[1];
  const month = +matches[2];
  const day = +matches[3];
  return month >= 1 && month <= 12 && day >= 1 && day <= (month === 2 && IsLeapYear(year) ? 29 : DAYS[month]);
}

// ../pi/packages/schema/src/formats/typebox/time.ts
var TIME = /^(\\d\\d):(\\d\\d):(\\d\\d)(?:\\.\\d+)?(?:([Zz])|([+-])(\\d\\d):(\\d\\d))?$/;
function IsTime(value, strictTimeZone = true) {
  const matches = TIME.exec(value);
  if (!matches) return false;
  if (strictTimeZone && !matches[4] && !matches[5]) return false;
  const hr = +matches[1];
  const min = +matches[2];
  const sec = +matches[3];
  if (hr > 23 || min > 59 || sec > 60) return false;
  if (matches[5]) {
    const tzH2 = +matches[6];
    const tzM2 = +matches[7];
    if (tzH2 > 23 || tzM2 > 59) return false;
  }
  if (sec < 60) return true;
  const tzSign = matches[5] === "-" ? -1 : 1;
  const tzH = +(matches[6] || 0);
  const tzM = +(matches[7] || 0);
  const totalUtcMin = hr * 60 + min - tzSign * (tzH * 60 + tzM);
  return (totalUtcMin % 1440 + 1440) % 1440 === 1439;
}

// ../pi/packages/schema/src/formats/typebox/date_time.ts
function IsDateTime(value) {
  const dateTime = value.split(/T/i);
  return dateTime.length === 2 && IsDate(dateTime[0]) && IsTime(dateTime[1]);
}

// ../pi/packages/schema/src/formats/typebox/duration.ts
var Duration = /^P((\\d+Y(\\d+M(\\d+D)?)?|\\d+M(\\d+D)?|\\d+D)(T(\\d+H(\\d+M(\\d+S)?)?|\\d+M(\\d+S)?|\\d+S))?|T(\\d+H(\\d+M(\\d+S)?)?|\\d+M(\\d+S)?|\\d+S)|\\d+W)$/;
function IsDuration(value) {
  return Duration.test(value);
}

// ../pi/packages/schema/src/formats/typebox/email.ts
var Email = /^(?:[a-z0-9!#$%&'*+/=?^_\`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_\`{|}~-]+)*|"(?:[^"\\\\]|\\\\[\\x20-\\x7e])*")@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*|\\[(?:IPv6:[a-f0-9:]+|(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])(?:\\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3})\\])$/i;
function IsEmail(value) {
  return Email.test(value);
}

// ../pi/packages/schema/src/formats/typebox/idna/pattern/pattern.ts
var RE_RULE_HYPHEN_PLACEMENT = /^(?!-).*(?<!-)$/;
var RE_RULE_NOT_RESERVED_ACE = /^(?!..--)/;
var RE_ASCII_LDH = /^[a-zA-Z0-9-]*$/;
var RE_NON_ASCII = /[^\\p{ASCII}]/u;
var RE_ASCII_DIGIT = /[0-9]/;
var RE_ARABIC_INDIC_DIGIT = /[\\u{0660}-\\u{0669}]/u;
var RE_EXT_ARABIC_INDIC_DIGIT = /[\\u{06f0}-\\u{06f9}]/u;
var RE_COMMON_SEPARATOR = /[\\u{002e}\\u{002c}\\u{003a}\\u{002f}]/u;
var RE_EUROPEAN_SEPARATOR = /[\\u{002d}\\u{002b}]/u;
var RE_MARK_NONSPACING = /\\p{Mn}/u;
var RE_MARK_SPACING_COMBINING = /\\p{Mc}/u;
var RE_COMBINING_MARK = /[\\p{Mn}\\p{Mc}\\p{Me}]/u;
var RE_LETTER = /\\p{L}/u;
var RE_NUMBER_DECIMAL = /\\p{Nd}/u;
var RE_SCRIPT_GREEK = /\\p{Script=Greek}/u;
var RE_SCRIPT_HEBREW = /\\p{Script=Hebrew}/u;
var RE_SCRIPT_JAPANESE = /[\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Han}]/u;
var RE_SCRIPT_ARABIC_LETTER = /[\\p{Script=Arabic}\\p{Script=Syriac}\\p{Script=Thaana}\\p{Script=Mandaic}]/u;
var RE_VIRAMA = /[\\u{094d}\\u{09cd}\\u{0a4d}\\u{0acd}\\u{0b4d}\\u{0bcd}\\u{0c4d}\\u{0ccd}\\u{0d3b}\\u{0d3c}\\u{0d4d}\\u{0dca}\\u{1b44}\\u{1baa}\\u{1bab}\\u{a9c0}\\u{11046}\\u{1107f}\\u{110b9}\\u{11133}\\u{11134}\\u{111c0}\\u{11235}\\u{1134d}\\u{11442}\\u{114c2}\\u{115bf}\\u{1163f}\\u{116b6}\\u{11c3f}\\u{11d44}\\u{11d45}]/u;
var RE_RFC5892_DISALLOWED = /[\\u{0640}\\u{07fa}\\u{302e}\\u{302f}\\u{3031}\\u{3032}\\u{3033}\\u{3034}\\u{3035}\\u{303b}]/u;
var RE_CONTEXTO_EXCEPTIONS = /[\\u{00b7}\\u{0375}\\u{05f3}\\u{05f4}\\u{200c}\\u{200d}\\u{30fb}]/u;
var RE_PVALID_EXCEPTIONS = /[\\u{00df}\\u{03c2}\\u{06fd}\\u{06fe}\\u{0f0b}\\u{3007}]/u;
var RE_EUROPEAN_NUMBER = new RegExp(
  [RE_ASCII_DIGIT, RE_EXT_ARABIC_INDIC_DIGIT].map((regexp) => regexp.source).join("|"),
  "u"
);
var RE_PERMITTED_CATEGORY = new RegExp(
  [
    RE_LETTER,
    RE_EUROPEAN_SEPARATOR,
    RE_COMMON_SEPARATOR,
    RE_NUMBER_DECIMAL,
    RE_MARK_NONSPACING,
    RE_MARK_SPACING_COMBINING,
    RE_CONTEXTO_EXCEPTIONS,
    RE_PVALID_EXCEPTIONS
  ].map((regexp) => regexp.source).join("|"),
  "u"
);

// ../pi/packages/schema/src/formats/typebox/idna/label/ascii.ts
function IsAsciiLabel(value) {
  return RE_RULE_HYPHEN_PLACEMENT.test(value) && RE_RULE_NOT_RESERVED_ACE.test(value) && RE_ASCII_LDH.test(value);
}

// ../pi/packages/schema/src/formats/typebox/idna/format/puny.ts
var PUNYCODE_BASE = 36;
var PUNYCODE_TMIN = 1;
var PUNYCODE_TMAX = 26;
var PUNYCODE_SKEW = 38;
var PUNYCODE_DAMP = 700;
var PUNYCODE_INITIAL_BIAS = 72;
var PUNYCODE_INITIAL_N = 128;
function ThrowDontCare() {
  throw null;
}
function IsAcePrefixed(value) {
  return value.toLowerCase().startsWith("xn--");
}
function Adapt(delta, numPoints, firstTime) {
  delta = firstTime ? Math.floor(delta / PUNYCODE_DAMP) : delta >> 1;
  delta += Math.floor(delta / numPoints);
  let k = 0;
  while (delta > (PUNYCODE_BASE - PUNYCODE_TMIN) * PUNYCODE_TMAX >> 1) {
    delta = Math.floor(delta / (PUNYCODE_BASE - PUNYCODE_TMIN));
    k += PUNYCODE_BASE;
  }
  return k + Math.floor((PUNYCODE_BASE - PUNYCODE_TMIN + 1) * delta / (delta + PUNYCODE_SKEW));
}
function Decode(value) {
  const output = [];
  let n = PUNYCODE_INITIAL_N;
  let i = 0;
  let bias = PUNYCODE_INITIAL_BIAS;
  const delimIdx = value.lastIndexOf("-");
  if (delimIdx > 0) {
    for (let j = 0; j < delimIdx; j++) {
      const cp = value.charCodeAt(j);
      if (cp >= 128) ThrowDontCare();
      output.push(cp);
    }
  }
  let inIdx = delimIdx < 0 ? 0 : delimIdx + 1;
  while (inIdx < value.length) {
    const oldi = i;
    let w = 1;
    let k = PUNYCODE_BASE;
    while (true) {
      if (inIdx >= value.length) ThrowDontCare();
      const ch = value.charCodeAt(inIdx++);
      let digit;
      if (ch >= 97 && ch <= 122)
        digit = ch - 97;
      else if (ch >= 48 && ch <= 57)
        digit = ch - 48 + 26;
      else ThrowDontCare();
      i += digit * w;
      const t = k <= bias ? PUNYCODE_TMIN : k >= bias + PUNYCODE_TMAX ? PUNYCODE_TMAX : k - bias;
      if (digit < t) break;
      w *= PUNYCODE_BASE - t;
      k += PUNYCODE_BASE;
    }
    const outLen = output.length + 1;
    bias = Adapt(i - oldi, outLen, oldi === 0);
    n += Math.floor(i / outLen);
    i %= outLen;
    output.splice(i, 0, n);
    i++;
  }
  return String.fromCodePoint(...output);
}
function DigitToChar(digit) {
  return digit < 26 ? String.fromCharCode(digit + 97) : String.fromCharCode(digit - 26 + 48);
}
var RE_REPLACE_NON_ASCII = new RegExp(RE_NON_ASCII.source, "gu");
function Encode(input) {
  const basic = input.replace(RE_REPLACE_NON_ASCII, "");
  const basicLength = basic.length;
  const result = basicLength > 0 ? [basic, "-"] : [];
  const codePoints2 = Array.from(input, (char) => char.codePointAt(0));
  let n = PUNYCODE_INITIAL_N;
  let delta = 0;
  let bias = PUNYCODE_INITIAL_BIAS;
  let handledCPCount = basicLength;
  while (handledCPCount < codePoints2.length) {
    let m = Infinity;
    for (const cp of codePoints2) {
      if (cp >= n && cp < m) m = cp;
    }
    delta += (m - n) * (handledCPCount + 1);
    n = m;
    for (const cp of codePoints2) {
      if (cp < n) delta++;
      if (cp === n) {
        let q = delta;
        for (let k = PUNYCODE_BASE; ; k += PUNYCODE_BASE) {
          const t = k <= bias ? PUNYCODE_TMIN : k >= bias + PUNYCODE_TMAX ? PUNYCODE_TMAX : k - bias;
          if (q < t) break;
          const digit = t + (q - t) % (PUNYCODE_BASE - t);
          result.push(DigitToChar(digit));
          q = Math.floor((q - t) / (PUNYCODE_BASE - t));
        }
        result.push(DigitToChar(q));
        bias = Adapt(delta, handledCPCount + 1, handledCPCount === basicLength);
        delta = 0;
        handledCPCount++;
      }
    }
    delta++;
    n++;
  }
  return result.join("");
}

// ../pi/packages/schema/src/formats/typebox/idna/format/bidi.ts
var RE_RTL_ALLOWED = /^(?:R|AL|AN|EN|ES|CS|ET|ON|BN|NSM)$/;
var RE_LTR_ALLOWED = /^(?:L|EN|ES|CS|ET|ON|BN|NSM)$/;
var RE_RTL_CLASSES = /^(?:R|AL|AN)$/;
function HasBidiChars(value) {
  if (IsAcePrefixed(value)) {
    try {
      return HasRightToLeftCharacters(Decode(value.slice(4).toLowerCase()));
    } catch {
      return false;
    }
  }
  return HasRightToLeftCharacters(value);
}
function GetBidiClass(codePoint) {
  const char = String.fromCodePoint(codePoint);
  return RE_EUROPEAN_NUMBER.test(char) ? "EN" : RE_ARABIC_INDIC_DIGIT.test(char) ? "AN" : (
    // Pattern.RE_EUROPEAN_SEPARATOR.test(char) ? 'ES' : // (no-spec-coverage)
    // Pattern.RE_COMMON_SEPARATOR.test(char) ? 'CS' : // (no-spec-coverage)
    RE_MARK_NONSPACING.test(char) ? "NSM" : RE_SCRIPT_HEBREW.test(char) ? "R" : RE_SCRIPT_ARABIC_LETTER.test(char) ? "AL" : RE_LETTER.test(char) ? "L" : "ON"
  );
}
function HasRightToLeftCharacters(value) {
  for (const ch of value) if (RE_RTL_CLASSES.test(GetBidiClass(ch.codePointAt(0)))) return true;
  return false;
}
function SatisfiesBidiRule(value) {
  let isRtl = false;
  let allowed = RE_LTR_ALLOWED;
  let sawEN = false;
  let sawAN = false;
  let isFirst = true;
  for (const ch of value) {
    const bidiClass = GetBidiClass(ch.codePointAt(0));
    if (isFirst) {
      if (bidiClass !== "L" && bidiClass !== "R" && bidiClass !== "AL") return false;
      isRtl = bidiClass === "R" || bidiClass === "AL";
      allowed = isRtl ? RE_RTL_ALLOWED : RE_LTR_ALLOWED;
      isFirst = false;
    }
    if (!allowed.test(bidiClass)) return false;
    if (bidiClass === "EN") sawEN = true;
    else if (bidiClass === "AN") sawAN = true;
  }
  if (isRtl && sawEN && sawAN) return false;
  return true;
}

// ../pi/packages/schema/src/formats/typebox/idna/label/unicode.ts
function ExceedsMaxALabelLength(value) {
  return RE_NON_ASCII.test(value) && Encode(value).length + 4 > 63;
}
function HasInvalidHyphens(chars) {
  if (chars[0] === "-" || chars[chars.length - 1] === "-") return true;
  return chars.slice(2).join("").startsWith("--");
}
function IsUnicodeLabel(value) {
  if (ExceedsMaxALabelLength(value)) return false;
  if (HasRightToLeftCharacters(value) && !SatisfiesBidiRule(value)) return false;
  const chars = [...value];
  const codePoints2 = chars.map((c) => c.codePointAt(0));
  const length = codePoints2.length;
  if (HasInvalidHyphens(chars)) return false;
  if (RE_COMBINING_MARK.test(chars[0])) return false;
  let hasJapanese = false;
  for (let i = 0; i < length; i++) {
    const codePoint = codePoints2[i];
    const char = chars[i];
    if (RE_RFC5892_DISALLOWED.test(char)) return false;
    if (!RE_PERMITTED_CATEGORY.test(char)) return false;
    if (RE_SCRIPT_JAPANESE.test(char)) hasJapanese = true;
    const prev = codePoints2[i - 1], next = codePoints2[i + 1];
    switch (codePoint) {
      case 183:
        if (prev !== 108 || next !== 108) return false;
        break;
      // MIDDLE DOT (Catalan)
      case 885:
        if (!next || !RE_SCRIPT_GREEK.test(chars[i + 1])) return false;
        break;
      // Greek KERAIA
      case 1523:
      case 1524:
        if (!prev || !RE_SCRIPT_HEBREW.test(chars[i - 1])) return false;
        break;
      // Hebrew GERESH
      case 8204:
        if (!prev || prev < 128 && !RE_VIRAMA.test(chars[i - 1])) return false;
        break;
      case 8205:
        if (!prev || !RE_VIRAMA.test(chars[i - 1])) return false;
        break;
      case 12539:
        break;
    }
  }
  if (value.includes("\\u30FB") && !hasJapanese) return false;
  return true;
}

// ../pi/packages/schema/src/formats/typebox/idna/label/puny.ts
function IsPunyLabel(value) {
  if (!IsAcePrefixed(value)) return false;
  try {
    const body = value.slice(4).toLowerCase();
    if (body.lastIndexOf("-") === 0) return false;
    const decoded = Decode(body);
    if (!RE_NON_ASCII.test(decoded)) return false;
    return IsUnicodeLabel(decoded);
  } catch {
    return false;
  }
}

// ../pi/packages/schema/src/formats/typebox/idna/hostname.ts
function IsValidLabelLength(value) {
  return value.length > 0 && value.length <= 63;
}
function IsLabel(value) {
  return IsValidLabelLength(value) && (IsPunyLabel(value) || IsAsciiLabel(value));
}
function IsHostname(value) {
  if (value.length === 0 || value.length > 253) return false;
  if (value.charCodeAt(value.length - 1) === 46) return false;
  return value.split(".").every((label) => IsLabel(label));
}

// ../pi/packages/schema/src/formats/typebox/idna/idn-hostname.ts
function IsValidLabelLength2(value) {
  return value.length > 0 && value.length <= 63;
}
function IsLabel2(value) {
  return IsValidLabelLength2(value) && (IsPunyLabel(value) || IsUnicodeLabel(value));
}
function NormalizeHostname(value) {
  return value.replace(/[\\uff01-\\uff5e]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 65248)).normalize("NFC").replace(/[\\u00ad\\u034f\\u180b-\\u180d\\u200b\\ufe00-\\ufe0f\\u{e0100}-\\u{e01ef}]/gu, "").replace(/[\\u002E\\u3002\\uFF0E\\uFF61]/g, ".");
}
function IsIdnHostname(value) {
  if (value.length === 0 || value.includes(" ")) return false;
  const normalized = NormalizeHostname(value);
  if (normalized.length > 253) return false;
  const labels = normalized.split(".");
  const hasBidiChars = labels.some((label) => HasBidiChars(label));
  return labels.every((label) => IsLabel2(label) && (!hasBidiChars || SatisfiesBidiRule(label)));
}

// ../pi/packages/schema/src/formats/typebox/hostname.ts
function IsHostname2(value) {
  return IsHostname(value);
}

// ../pi/packages/schema/src/formats/typebox/idn_email.ts
var IdnEmail = /^(?:[A-Za-z0-9!#$%&'*+/=?^_\`{|}~\\u{0080}-\\u{10FFFF}-]+(?:\\.[A-Za-z0-9!#$%&'*+/=?^_\`{|}~\\u{0080}-\\u{10FFFF}-]+)*|"(?:[^"\\\\]|\\\\.)*")@[\\p{L}\\p{N}](?:[\\p{L}\\p{N}-]{0,62})(?<!-)(?:\\.[\\p{L}\\p{N}](?:[\\p{L}\\p{N}-]{0,62})(?<!-))*$/iu;
function IsIdnEmail(value) {
  return IdnEmail.test(value.normalize("NFC"));
}

// ../pi/packages/schema/src/formats/typebox/idn_hostname.ts
function IsIdnHostname2(value) {
  return IsIdnHostname(value);
}

// ../pi/packages/schema/src/formats/typebox/ipv4.ts
var IPv4 = /^(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)$/;
function IsIPv4(value) {
  return IPv4.test(value);
}

// ../pi/packages/schema/src/formats/typebox/ipv6.ts
var IPv6 = /^(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:)?[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)$/i;
function IsIPv6(value) {
  return IPv6.test(value);
}

// ../pi/packages/schema/src/formats/typebox/iri.ts
var IpvFutureMatchMaxLength = 2048;
var IpvFutureMatch = /\\[[vV][0-9a-fA-F]+\\.[^\\]]+\\]/;
var InvalidIriChars = /[\\x00-\\x20<>^\`{|}\\\\]/;
var InvalidPercentEncoding = /%(?![0-9a-fA-F]{2})/;
function NarrowIpvFuture(value) {
  return value.length < IpvFutureMatchMaxLength ? value.replace(IpvFutureMatch, "[::1]") : value;
}
function IsIri(value) {
  if (InvalidIriChars.test(value)) return false;
  if (InvalidPercentEncoding.test(value)) return false;
  return URL.canParse(NarrowIpvFuture(value));
}

// ../pi/packages/schema/src/formats/typebox/iri_reference.ts
var InvalidIriChars2 = /[\\x00-\\x20\\x7F\\\\]|%(?![0-9a-fA-F]{2})/;
var MalformedScheme = /^[a-zA-Z][a-zA-Z0-9+\\-.]*\\/\\//;
function IsIriReference(value) {
  return !InvalidIriChars2.test(value) && !MalformedScheme.test(value) && URL.canParse(value, "http://example.com");
}

// ../pi/packages/schema/src/formats/typebox/json_pointer.ts
var JsonPointer = /^(?:\\/(?:[^~/]|~0|~1)*)*$/;
function IsJsonPointer(value) {
  return JsonPointer.test(value);
}

// ../pi/packages/schema/src/formats/typebox/json_pointer_uri_fragment.ts
var JsonPointerUriFragment = /^#(?:\\/(?:[a-z0-9_\\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i;
function IsJsonPointerUriFragment(value) {
  return JsonPointerUriFragment.test(value);
}

// ../pi/packages/schema/src/formats/typebox/regex.ts
function IsRegex(value) {
  try {
    new RegExp(value, "u");
    return true;
  } catch {
    return false;
  }
}

// ../pi/packages/schema/src/formats/typebox/relative_json_pointer.ts
var RelativeJsonPointer = /^(?:0|[1-9][0-9]*)(?:#|(?:\\/(?:[^~/]|~0|~1)*)*)$/;
function IsRelativeJsonPointer(value) {
  return RelativeJsonPointer.test(value);
}

// ../pi/packages/schema/src/formats/typebox/uri.ts
var Uri = /^[a-z][a-z0-9+\\-.]*:(?:\\/\\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\\[(?:(?:(?:[\\da-f]{1,4}:){6}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|::(?:[\\da-f]{1,4}:){5}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){4}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,1}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){3}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,2}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){2}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,3}[\\da-f]{1,4})?::[\\da-f]{1,4}:(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,4}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,5}[\\da-f]{1,4})?::[\\da-f]{1,4}|(?:(?:[\\da-f]{1,4}:){0,6}[\\da-f]{1,4})?::)|v[0-9a-f]+\\.[-a-z0-9._~!$&'()*+,;=:]+)\\]|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\\d*)?(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\\?(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
function IsUri(value) {
  return Uri.test(value);
}

// ../pi/packages/schema/src/formats/typebox/uri_reference.ts
var UriReference = /^(?:[a-z][a-z0-9+\\-.]*:(?:\\/\\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\\[(?:(?:(?:[\\da-f]{1,4}:){6}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|::(?:[\\da-f]{1,4}:){5}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){4}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,1}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){3}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,2}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){2}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,3}[\\da-f]{1,4})?::[\\da-f]{1,4}:(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,4}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,5}[\\da-f]{1,4})?::[\\da-f]{1,4}|(?:(?:[\\da-f]{1,4}:){0,6}[\\da-f]{1,4})?::)|v[0-9a-f]+\\.[-a-z0-9._~!$&'()*+,;=:]+)\\]|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\\d*)?(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:\\/\\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\\[(?:(?:(?:[\\da-f]{1,4}:){6}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|::(?:[\\da-f]{1,4}:){5}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){4}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,1}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){3}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,2}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:){2}(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,3}[\\da-f]{1,4})?::[\\da-f]{1,4}:(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,4}[\\da-f]{1,4})?::(?:[\\da-f]{1,4}:[\\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d))|(?:(?:[\\da-f]{1,4}:){0,5}[\\da-f]{1,4})?::[\\da-f]{1,4}|(?:(?:[\\da-f]{1,4}:){0,6}[\\da-f]{1,4})?::)|v[0-9a-f]+\\.[-a-z0-9._~!$&'()*+,;=:]+)\\]|(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\\d*)?(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=@]|%[0-9a-f]{2})+(?:\\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?)(?:\\?(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
function IsUriReference(value) {
  return UriReference.test(value);
}

// ../pi/packages/schema/src/formats/typebox/uri_template.ts
var UriTemplate = /^(?:(?:[^\\x00-\\x20"<>%\\\\^\`{|}\\x7f]|%[0-9a-f]{2})|\\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9]\\d{0,3}|\\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9]\\d{0,3}|\\*)?)*\\})*$/i;
function IsUriTemplate(value) {
  return UriTemplate.test(value);
}

// ../pi/packages/schema/src/formats/typebox/url.ts
function IsUrl(value) {
  return URL.canParse(value);
}

// ../pi/packages/schema/src/formats/typebox/uuid.ts
var Uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
function IsUuid(value) {
  return Uuid.test(value);
}

// ../pi/packages/schema/src/formats/index.ts
var formats = Object.freeze({
  date: IsDate,
  "date-time": IsDateTime,
  duration: IsDuration,
  email: IsEmail,
  hostname: IsHostname2,
  "idn-email": IsIdnEmail,
  "idn-hostname": IsIdnHostname2,
  ipv4: IsIPv4,
  ipv6: IsIPv6,
  iri: IsIri,
  "iri-reference": IsIriReference,
  "json-pointer": IsJsonPointer,
  "json-pointer-uri-fragment": IsJsonPointerUriFragment,
  regex: IsRegex,
  "relative-json-pointer": IsRelativeJsonPointer,
  time: IsTime,
  uri: IsUri,
  "uri-reference": IsUriReference,
  "uri-template": IsUriTemplate,
  url: IsUrl,
  uuid: IsUuid
});

// ../pi/packages/ai/src/utils/validation.ts
var validatorCache = /* @__PURE__ */ new WeakMap();
function getValidator(schema) {
  const cached = validatorCache.get(schema);
  if (cached) {
    return cached;
  }
  const validator = compile(schema, { formats, coerce: true, unresolvedRefs: "reject" });
  validatorCache.set(schema, validator);
  return validator;
}
function formatValidationPath(pointer2) {
  if (pointer2 === "") return "root";
  return pointer2.slice(1).split("/").map((segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~")).join(".");
}
function validateToolArguments(tool, toolCall) {
  if (toolCall.argumentsError) {
    throw new Error(\`Invalid arguments for tool "\${toolCall.name}": \${toolCall.argumentsError}\`);
  }
  const result = getValidator(tool.parameters).parse(structuredClone(toolCall.arguments));
  if (result.ok) {
    return result.value;
  }
  const errors = result.errors.map((error) => \`  - \${formatValidationPath(error.path)}: \${error.message}\`).join("\\n");
  const errorMessage = \`Validation failed for tool "\${toolCall.name}":
\${errors}

Received arguments:
\${JSON.stringify(toolCall.arguments, null, 2)}\`;
  throw new Error(errorMessage);
}

// ../pi/packages/agent/src/stream-fn.ts
var defaultStreamFn;
function getDefaultStreamFn() {
  if (!defaultStreamFn) {
    throw new Error("No default stream function configured. Pass streamFn explicitly or call setDefaultStreamFn().");
  }
  return defaultStreamFn;
}

// ../pi/packages/agent/src/agent-loop.ts
var DEFAULT_AGENT_IDENTITY = { attribution: PI_ATTRIBUTION, client: "pi-agent-core" };
async function runAgentLoop(prompts, context, config, emit, signal, streamFn) {
  const initialMessages = declareToolChanges(context, prompts);
  const newMessages = [...initialMessages];
  const currentContext = {
    ...context,
    messages: [...context.messages, ...initialMessages]
  };
  await emit({ type: "agent_start" });
  await emit({ type: "turn_start" });
  for (const message of initialMessages) {
    await emit({ type: "message_start", message });
    await emit({ type: "message_end", message });
  }
  await runLoop(currentContext, newMessages, config, signal, emit, streamFn ?? getDefaultStreamFn());
  return newMessages;
}
async function runLoop(initialContext, newMessages, initialConfig, signal, emit, streamFunction) {
  let currentContext = initialContext;
  let config = initialConfig;
  let lastCompletedTurn;
  let explicitContinuation = false;
  let pendingMessages = await config.getSteeringMessages?.() || [];
  while (true) {
    let hasMoreToolCalls = true;
    while (hasMoreToolCalls || pendingMessages.length > 0) {
      let preparedMessages = [];
      if (lastCompletedTurn) {
        const nextTurnSnapshot = await config.prepareNextTurn?.(lastCompletedTurn);
        if (nextTurnSnapshot) {
          currentContext = nextTurnSnapshot.context ?? currentContext;
          preparedMessages = nextTurnSnapshot.messages ?? [];
          config = {
            ...config,
            model: nextTurnSnapshot.model ?? config.model,
            reasoning: nextTurnSnapshot.thinkingLevel === void 0 ? config.reasoning : nextTurnSnapshot.thinkingLevel === "off" ? void 0 : nextTurnSnapshot.thinkingLevel
          };
        }
        if (pendingMessages.length === 0) {
          pendingMessages = await config.getSteeringMessages?.() || [];
        }
        await emit({ type: "turn_start" });
      }
      for (const message2 of declareToolChanges(currentContext, [...preparedMessages, ...pendingMessages])) {
        await emit({ type: "message_start", message: message2 });
        await emit({ type: "message_end", message: message2 });
        currentContext.messages.push(message2);
        newMessages.push(message2);
      }
      pendingMessages = [];
      const requestUpdate = await config.prepareRequest?.(
        {
          context: currentContext,
          model: config.model,
          thinkingLevel: config.reasoning ?? "off"
        },
        signal
      );
      if (requestUpdate) {
        currentContext = requestUpdate.context ?? currentContext;
        config = {
          ...config,
          model: requestUpdate.model ?? config.model,
          reasoning: requestUpdate.thinkingLevel === void 0 ? config.reasoning : requestUpdate.thinkingLevel === "off" ? void 0 : requestUpdate.thinkingLevel
        };
      }
      const message = await streamAssistantResponse(currentContext, config, signal, emit, streamFunction);
      newMessages.push(message);
      if (message.stopReason === "error" || message.stopReason === "aborted") {
        lastCompletedTurn = {
          message,
          toolResults: [],
          context: currentContext,
          newMessages
        };
        await config.finishTurn?.(lastCompletedTurn, signal);
        await emit({ type: "turn_end", message, toolResults: [] });
        await emit({ type: "agent_end", messages: newMessages });
        return;
      }
      const toolCalls = message.content.filter((c) => c.type === "toolCall");
      const toolResults = [];
      hasMoreToolCalls = false;
      if (toolCalls.length > 0) {
        const executedToolBatch = message.stopReason === "length" ? await failToolCallsFromTruncatedMessage(toolCalls, emit) : await executeToolCalls(currentContext, message, config, signal, emit);
        toolResults.push(...executedToolBatch.messages);
        hasMoreToolCalls = !executedToolBatch.terminate;
        for (const result of toolResults) {
          currentContext.messages.push(result);
          newMessages.push(result);
        }
      }
      lastCompletedTurn = {
        message,
        toolResults,
        context: currentContext,
        newMessages
      };
      const decision = await config.finishTurn?.(lastCompletedTurn, signal);
      await emit({ type: "turn_end", message, toolResults });
      if (decision?.action === "end") {
        await emit({ type: "agent_end", messages: newMessages });
        return;
      }
      explicitContinuation = decision?.action === "continue";
      pendingMessages = await config.getSteeringMessages?.() || [];
      if (hasMoreToolCalls || pendingMessages.length > 0) {
        explicitContinuation = false;
      }
    }
    const followUpMessages = await config.getFollowUpMessages?.() || [];
    if (followUpMessages.length > 0) {
      explicitContinuation = false;
      pendingMessages = followUpMessages;
      continue;
    }
    if (explicitContinuation) {
      explicitContinuation = false;
      continue;
    }
    break;
  }
  await emit({ type: "agent_end", messages: newMessages });
}
function declareToolChanges(context, pendingMessages) {
  let systemIndex = -1;
  for (let i = pendingMessages.length - 1; i >= 0; i--) {
    if (pendingMessages[i].role === "system") {
      systemIndex = i;
      break;
    }
  }
  const pending = pendingMessages[systemIndex];
  const baseline = pending ? pendingMessages.map(
    (message, index2) => index2 === systemIndex ? withToolChanges(pending, NO_CHANGES) : message
  ) : pendingMessages;
  const changes = getToolStateChanges(
    getCurrentTools([...context.messages, ...baseline]),
    (context.tools ?? []).map(toToolDeclaration)
  );
  const unchanged = changes.toolsAdded.length === 0 && changes.toolsRemoved.length === 0;
  if (pending) {
    if (unchanged && !pending.toolsAdded?.length && !pending.toolsRemoved?.length) return pendingMessages;
    return baseline.map((message, index2) => index2 === systemIndex ? withToolChanges(pending, changes) : message);
  }
  if (unchanged) return pendingMessages;
  const update = withToolChanges({ role: "system", content: "", timestamp: Date.now() }, changes);
  const insertIndex = pendingMessages.findIndex((message) => message.role !== "system");
  const index = insertIndex === -1 ? pendingMessages.length : insertIndex;
  return [...pendingMessages.slice(0, index), update, ...pendingMessages.slice(index)];
}
var NO_CHANGES = { toolsAdded: [], toolsRemoved: [] };
function withToolChanges(message, { toolsAdded, toolsRemoved }) {
  const { toolsAdded: _added, toolsRemoved: _removed, ...rest } = message;
  return {
    ...rest,
    ...toolsAdded.length > 0 ? { toolsAdded } : {},
    ...toolsRemoved.length > 0 ? { toolsRemoved } : {}
  };
}
async function streamAssistantResponse(context, config, signal, emit, streamFunction) {
  let messages = context.messages;
  if (config.transformContext) {
    messages = await config.transformContext(messages, signal);
  }
  const llmMessages = await config.convertToLlm(messages);
  const llmContext = normalizeContext({ messages: llmMessages });
  const resolvedApiKey = (config.getApiKey ? await config.getApiKey(config.model.provider) : void 0) || config.apiKey;
  const response = await streamFunction(config.model, llmContext, {
    ...config,
    apiKey: resolvedApiKey,
    identity: mergeClientIdentity(DEFAULT_AGENT_IDENTITY, config.identity),
    signal
  });
  const result = async () => Object.assign(await response.result(), { thinkingLevel: config.reasoning ?? "off" });
  let partialMessage = null;
  let addedPartial = false;
  for await (const event of response) {
    switch (event.type) {
      case "start":
        partialMessage = event.partial;
        context.messages.push(partialMessage);
        addedPartial = true;
        await emit({ type: "message_start", message: { ...partialMessage } });
        break;
      case "text_start":
      case "text_delta":
      case "text_end":
      case "thinking_start":
      case "thinking_delta":
      case "thinking_end":
      case "toolcall_start":
      case "toolcall_delta":
      case "toolcall_end":
        if (partialMessage) {
          partialMessage = event.partial;
          context.messages[context.messages.length - 1] = partialMessage;
          await emit({
            type: "message_update",
            assistantMessageEvent: event,
            message: { ...partialMessage }
          });
        }
        break;
      case "done":
      case "error": {
        const finalMessage2 = await result();
        if (addedPartial) {
          context.messages[context.messages.length - 1] = finalMessage2;
        } else {
          context.messages.push(finalMessage2);
        }
        if (!addedPartial) {
          await emit({ type: "message_start", message: { ...finalMessage2 } });
        }
        await emit({ type: "message_end", message: finalMessage2 });
        return finalMessage2;
      }
    }
  }
  const finalMessage = await result();
  if (addedPartial) {
    context.messages[context.messages.length - 1] = finalMessage;
  } else {
    context.messages.push(finalMessage);
    await emit({ type: "message_start", message: { ...finalMessage } });
  }
  await emit({ type: "message_end", message: finalMessage });
  return finalMessage;
}
async function failToolCallsFromTruncatedMessage(toolCalls, emit) {
  const messages = [];
  for (const toolCall of toolCalls) {
    await emit({
      type: "tool_execution_start",
      toolCallId: toolCall.id,
      toolName: toolCall.name,
      args: toolCall.arguments
    });
    const finalized = {
      toolCall,
      result: createErrorToolResult(
        \`Tool call "\${toolCall.name}" was not executed: the response hit the output token limit, so its arguments may be truncated. Re-issue the tool call with complete arguments.\`
      ),
      isError: true
    };
    await emitToolExecutionEnd(finalized, emit);
    const toolResultMessage = createToolResultMessage(finalized);
    await emitToolResultMessage(toolResultMessage, emit);
    messages.push(toolResultMessage);
  }
  return { messages, terminate: false };
}
async function executeToolCalls(currentContext, assistantMessage, config, signal, emit) {
  const toolCalls = assistantMessage.content.filter((c) => c.type === "toolCall");
  const hasSequentialToolCall = toolCalls.some(
    (tc) => currentContext.tools?.find((t) => t.name === tc.name)?.executionMode === "sequential"
  );
  if (config.toolExecution === "sequential" || hasSequentialToolCall) {
    return executeToolCallsSequential(currentContext, assistantMessage, toolCalls, config, signal, emit);
  }
  return executeToolCallsParallel(currentContext, assistantMessage, toolCalls, config, signal, emit);
}
async function executeToolCallsSequential(currentContext, assistantMessage, toolCalls, config, signal, emit) {
  const finalizedCalls = [];
  const messages = [];
  for (const toolCall of toolCalls) {
    await emit({
      type: "tool_execution_start",
      toolCallId: toolCall.id,
      toolName: toolCall.name,
      args: toolCall.arguments
    });
    const preparation = await prepareToolCall(currentContext, assistantMessage, toolCall, config, signal);
    let finalized;
    if (preparation.kind === "immediate") {
      finalized = {
        toolCall,
        result: preparation.result,
        isError: preparation.isError
      };
    } else {
      const executed = await executePreparedToolCall(preparation, signal, emitToolExecutionUpdate(toolCall, emit));
      finalized = await finalizeExecutedToolCall(
        currentContext,
        assistantMessage,
        preparation,
        executed,
        config,
        signal
      );
    }
    await emitToolExecutionEnd(finalized, emit);
    const toolResultMessage = createToolResultMessage(finalized);
    await emitToolResultMessage(toolResultMessage, emit);
    finalizedCalls.push(finalized);
    messages.push(toolResultMessage);
  }
  return {
    messages,
    terminate: shouldTerminateToolBatch(finalizedCalls)
  };
}
async function executeToolCallsParallel(currentContext, assistantMessage, toolCalls, config, signal, emit) {
  const finalizedCalls = [];
  for (const toolCall of toolCalls) {
    await emit({
      type: "tool_execution_start",
      toolCallId: toolCall.id,
      toolName: toolCall.name,
      args: toolCall.arguments
    });
    const preparation = await prepareToolCall(currentContext, assistantMessage, toolCall, config, signal);
    if (preparation.kind === "immediate") {
      const finalized = {
        toolCall,
        result: preparation.result,
        isError: preparation.isError
      };
      await emitToolExecutionEnd(finalized, emit);
      finalizedCalls.push(finalized);
      continue;
    }
    finalizedCalls.push(async () => {
      if (signal?.aborted) {
        const finalized2 = {
          toolCall,
          result: createErrorToolResult("Operation aborted"),
          isError: true
        };
        await emitToolExecutionEnd(finalized2, emit);
        return finalized2;
      }
      const executed = await executePreparedToolCall(preparation, signal, emitToolExecutionUpdate(toolCall, emit));
      const finalized = await finalizeExecutedToolCall(
        currentContext,
        assistantMessage,
        preparation,
        executed,
        config,
        signal
      );
      await emitToolExecutionEnd(finalized, emit);
      return finalized;
    });
  }
  const orderedFinalizedCalls = await Promise.all(
    finalizedCalls.map((entry) => typeof entry === "function" ? entry() : Promise.resolve(entry))
  );
  const messages = [];
  for (const finalized of orderedFinalizedCalls) {
    const toolResultMessage = createToolResultMessage(finalized);
    await emitToolResultMessage(toolResultMessage, emit);
    messages.push(toolResultMessage);
  }
  return {
    messages,
    terminate: shouldTerminateToolBatch(orderedFinalizedCalls)
  };
}
function shouldTerminateToolBatch(finalizedCalls) {
  return finalizedCalls.length > 0 && finalizedCalls.every((finalized) => finalized.result.terminate === true);
}
function prepareToolCallArguments(tool, toolCall) {
  if (!tool.prepareArguments) {
    return toolCall;
  }
  const preparedArguments = tool.prepareArguments(toolCall.arguments);
  if (preparedArguments === toolCall.arguments) {
    return toolCall;
  }
  return {
    ...toolCall,
    arguments: preparedArguments
  };
}
async function prepareToolCall(currentContext, assistantMessage, toolCall, config, signal, tools = currentContext.tools ?? []) {
  if (signal?.aborted) {
    return {
      kind: "immediate",
      result: createErrorToolResult("Operation aborted"),
      isError: true
    };
  }
  const tool = tools.find((t) => t.name === toolCall.name);
  if (!tool) {
    return {
      kind: "immediate",
      result: createErrorToolResult(config.missingToolError?.(toolCall) ?? \`Tool \${toolCall.name} not found\`),
      isError: true
    };
  }
  try {
    const preparedToolCall = prepareToolCallArguments(tool, toolCall);
    const validatedArgs = validateToolArguments(tool, preparedToolCall);
    if (config.beforeToolCall) {
      const beforeResult = await config.beforeToolCall(
        {
          assistantMessage,
          toolCall,
          args: validatedArgs,
          context: currentContext
        },
        signal
      );
      if (signal?.aborted) {
        return {
          kind: "immediate",
          result: createErrorToolResult("Operation aborted"),
          isError: true
        };
      }
      if (beforeResult?.block) {
        const result = createErrorToolResult(beforeResult.reason || "Tool execution was blocked");
        if (beforeResult.terminate === true) {
          result.terminate = true;
        }
        return {
          kind: "immediate",
          result,
          isError: true
        };
      }
    }
    return {
      kind: "prepared",
      toolCall,
      tool,
      args: validatedArgs
    };
  } catch (error) {
    return {
      kind: "immediate",
      result: createErrorToolResult(error instanceof Error ? error.message : String(error)),
      isError: true
    };
  }
}
function emitToolExecutionUpdate(toolCall, emit) {
  return (partialResult) => emit({
    type: "tool_execution_update",
    toolCallId: toolCall.id,
    toolName: toolCall.name,
    args: toolCall.arguments,
    partialResult
  });
}
async function executePreparedToolCall(prepared, signal, onUpdate) {
  const updateEvents = [];
  let acceptingUpdates = true;
  const startedAt = performance.now();
  const elapsed = () => Math.round(performance.now() - startedAt);
  try {
    const result = await prepared.tool.execute(
      prepared.toolCall.id,
      prepared.args,
      signal,
      (partialResult) => {
        if (!acceptingUpdates) return;
        updateEvents.push(Promise.resolve(onUpdate(partialResult)));
      }
    );
    const durationMs = elapsed();
    acceptingUpdates = false;
    await Promise.all(updateEvents);
    return { result, isError: result.isError === true, durationMs };
  } catch (error) {
    const durationMs = elapsed();
    acceptingUpdates = false;
    await Promise.all(updateEvents);
    return {
      result: createErrorToolResult(error instanceof Error ? error.message : String(error)),
      isError: true,
      durationMs
    };
  } finally {
    acceptingUpdates = false;
  }
}
async function finalizeExecutedToolCall(currentContext, assistantMessage, prepared, executed, config, signal) {
  let result = executed.result;
  let isError = executed.isError;
  if (config.afterToolCall) {
    try {
      const afterResult = await config.afterToolCall(
        {
          assistantMessage,
          toolCall: prepared.toolCall,
          args: prepared.args,
          result,
          isError,
          context: currentContext
        },
        signal
      );
      if (afterResult) {
        const structuredContent = afterResult.structuredContent ?? (afterResult.content ? void 0 : result.structuredContent);
        result = {
          ...result,
          content: afterResult.content ?? result.content,
          details: afterResult.details ?? result.details,
          usage: afterResult.usage ?? result.usage,
          terminate: afterResult.terminate ?? result.terminate
        };
        if (structuredContent === void 0) delete result.structuredContent;
        else result.structuredContent = structuredContent;
        isError = afterResult.isError ?? isError;
      }
    } catch (error) {
      result = createErrorToolResult(error instanceof Error ? error.message : String(error));
      isError = true;
    }
  }
  return {
    toolCall: prepared.toolCall,
    result,
    isError,
    durationMs: executed.durationMs
  };
}
function createErrorToolResult(message) {
  return {
    content: [{ type: "text", text: message }],
    details: {}
  };
}
async function emitToolExecutionEnd(finalized, emit) {
  await emit({
    type: "tool_execution_end",
    toolCallId: finalized.toolCall.id,
    toolName: finalized.toolCall.name,
    result: finalized.result,
    isError: finalized.isError,
    ...finalized.durationMs === void 0 ? {} : { durationMs: finalized.durationMs }
  });
}
function createToolResultMessage(finalized) {
  return {
    role: "toolResult",
    toolCallId: finalized.toolCall.id,
    toolName: finalized.toolCall.name,
    // Untyped tools (JS extensions) can return results without content; normalize
    // so the null never enters session history or provider payloads.
    content: finalized.result.content ?? [],
    details: finalized.result.details,
    usage: finalized.result.usage,
    isError: finalized.isError,
    ...finalized.durationMs === void 0 ? {} : { durationMs: finalized.durationMs },
    timestamp: Date.now()
  };
}
async function emitToolResultMessage(toolResultMessage, emit) {
  await emit({ type: "message_start", message: toolResultMessage });
  await emit({ type: "message_end", message: toolResultMessage });
}
export {
  createAssistantMessageEventStream,
  runAgentLoop
};
`;function V2(a,r){const o=a===1?"[await publish(1, "+r+', "1.4.1")]':"await runCase("+a+", "+r+")",c=["// node pi-experiment-"+a+".mjs","// 模型和文件在内存中，Pi 运行循环在文件末尾。",ar.substring(ar.indexOf(`
`)),$2,`
const report = `+o,"console.log(JSON.stringify(report, null, 2))"].join(`
`),f=document.createElement("a");f.href=URL.createObjectURL(new Blob([c],{type:"text/javascript;charset=utf-8"})),f.download="pi-experiment-"+a+".mjs",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),3e3)}function X2({trial:a}){const[r,o]=Z.useState(0);return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"log-header",role:"status",children:[u.jsx("strong",{className:a.issue?"bad":"good",children:a.issue||"检查通过"}),u.jsxs("span",{children:[a.round," 次请求 · ",a.writes.length," 次写入 · ",a.blocked," 次拦截"]})]}),u.jsxs("p",{children:["助手的最后答复是“",a.answer,"”。"]}),u.jsx("div",{className:"log-tabs",children:["文件前后","各轮请求","原始历史","事件顺序"].map((c,f)=>u.jsx("button",{"aria-pressed":r===f,onClick:()=>o(f),children:c},f))}),u.jsx("div",{className:"run-data",children:r===0?u.jsx(u.Fragment,{children:Object.keys(a.before).map(c=>u.jsxs("div",{children:[u.jsx("b",{children:c}),u.jsx("pre",{children:a.before[c]}),a.writes.filter(f=>f.path===c).map(f=>u.jsxs("div",{children:[u.jsxs("small",{children:["写入 ",f.id]}),u.jsx("pre",{children:f.text})]},f.id)),!a.writes.length&&a.before[c]!==a.files[c]&&u.jsxs(u.Fragment,{children:[u.jsx("small",{children:"交接时的版本"}),u.jsx("pre",{children:a.files[c]})]}),u.jsx("small",{children:a.before[c]===a.files[c]?"最终内容未变":"最终内容已变化"})]},c))}):r===1?a.requests.map((c,f)=>u.jsxs("details",{open:f===a.round-1,children:[u.jsxs("summary",{children:["第 ",f+1," 次请求 · ",c.length," 条消息"]}),u.jsx("pre",{children:JSON.stringify(c,null,2)})]},f)):r===2?u.jsx("pre",{children:JSON.stringify(a.history,null,2)}):u.jsx("ol",{children:a.events.map((c,f)=>u.jsxs("li",{children:[c.type,"　",c.message?.role||c.toolName,"　",c.toolCallId,c.isError?"　失败":""]},f))})})]})}function P2({id:a}){const r=ka[a-1],[o,c]=Z.useState(0),[f,h]=Z.useState([]),[y,m]=Z.useState(0),[p,g]=Z.useState(!1),[b,x]=Z.useState("");async function k(){g(!0),x("");try{h(await G2(a,o)),m(0)}catch(L){x(String(L))}finally{g(!1)}}const G=ar.slice(ar.indexOf("// A."),ar.indexOf("function makeLookup")).split(/\n(?= *(?:\/\/ [A-F]\.|function streamFn))/).find(L=>L.trim().startsWith("// "+r.section+"."));return u.jsxs(hr,{outline:u.jsxs(pr,{titles:["改变一个条件","实现与源码","留一道改动题","其他实验"],children:[u.jsx(mr,{ch:r.chapter,line:r.line,title:r.book}),u.jsxs("a",{className:"margin-link",href:kt(r.lesson),children:[Qt(r.lesson),"　",at[r.lesson-1].title]})]}),children:[u.jsxs("div",{className:"folio",children:[u.jsx("span",{children:"实践"}),u.jsx("em",{}),"实验","一二三四五六"[a-1]]}),u.jsx("h1",{children:r.title}),u.jsx("div",{className:"exp-nav",children:ka.map((L,V)=>u.jsxs("a",{href:"#/practice/"+(V+1),"aria-current":a===V+1?"page":void 0,children:[V+1,"　",L.title]},V))}),u.jsxs("p",{children:[u.jsx("strong",{children:r.question}),r.explain]}),u.jsxs("p",{className:"bibliography",children:["本例运行 Pi 的 ",u.jsx("code",{children:"runAgentLoop"}),"。模型响应由脚本生成，文件只存在于内存。每次运行都从同一份初始数据开始。",u.jsx("a",{href:"#/lab/0",children:"另有六个原理演示"}),"。"]}),u.jsx("h2",{id:"sec0",className:"anchor",children:"改变一个条件"}),u.jsxs("div",{className:"trial",children:[u.jsx("div",{className:"trial-options",children:r.options.map((L,V)=>u.jsxs("label",{children:[u.jsx("input",{type:"radio",name:"variant",checked:o===V,disabled:p,onChange:()=>{h([]),c(V),m(0)}}),L]},V))}),u.jsxs("div",{className:"trial-tools",children:[u.jsxs("button",{className:"primary run-case",disabled:p,onClick:k,children:[u.jsx(Yy,{}),p?"运行中":f.length?"再运行一次":"运行实验"]}),u.jsxs("button",{onClick:()=>V2(a,o),children:[u.jsx(Du,{}),"下载当前示例"]})]}),b&&u.jsx("p",{role:"alert",children:b}),f.length>0&&u.jsxs(u.Fragment,{children:[a===4&&u.jsxs("div",{className:"matrix",children:[u.jsxs("b",{children:["通过 ",f.filter(L=>!L.issue).length," / 3"]}),f.map((L,V)=>u.jsxs("button",{"aria-pressed":y===V,onClick:()=>m(V),children:[V+1,"　",["正常升级","不同版本","已经同步"][V],u.jsx("span",{className:L.issue?"bad":"good",children:L.issue?"未通过":"通过"})]},V))]}),u.jsx(X2,{trial:f[y]},y),u.jsx("p",{children:r.expect[o]})]})]}),u.jsx("h2",{id:"sec1",className:"anchor",children:"实现与源码"}),u.jsxs("p",{children:["对照",u.jsxs("a",{href:kt(r.lesson),children:[Qt(r.lesson),"　",at[r.lesson-1].title]}),"。先看 Pi 在什么地方把控制权交给调用者。"]}),u.jsx(is,{range:r.ref}),u.jsxs("p",{children:["下面是本站示例中相应的一段。下载的文件包含完整的模型脚本、工具、检查器和 Pi 循环，使用 Node.js 22 运行 ",u.jsxs("code",{children:["node pi-experiment-",a,".mjs"]})," 即可查看记录。"]}),u.jsx("pre",{className:"script-sample",children:u.jsx("code",{dangerouslySetInnerHTML:{__html:Wl.highlight(G.trimEnd(),{language:"ts"}).value}})}),u.jsx("h2",{id:"sec2",className:"anchor",children:"留一道改动题"}),u.jsx("p",{children:r.change}),u.jsx("h2",{id:"sec3",className:"anchor",children:"其他实验"}),u.jsx("div",{className:"cross-links",children:Qs.map((L,V)=>u.jsxs("a",{href:"#/lab/"+V,children:[u.jsx(Cn,{}),"原理演示　",L,u.jsx(Et,{})]},V))}),u.jsx(qu,{href:a<6?"#/practice/"+(a+1):"#/read/24",label:a<6?ka[a].title:"给循环写一个测试"})]})}const Q2=[["agent_start","开始一次运行","用户提交「读 README.md，告诉我项目名」。此处省略系统消息，工具已声明。"],["turn_start","进入第 1 轮","先记录用户消息，模型获得问题和可用的工具说明。"],["message_end","模型请求调用工具","助手消息包含 toolCall，参数是 path: README.md，编号 t1。"],["tool_execution_start","准备读取文件","按名字找 read，校验参数并检查钩子。模型本身不会打开文件。"],["tool_execution_end","执行结束","假设 read 读到第一行「# Pi」。这时工具已结束，结果消息还没有写入历史。"],["message_end","把结果交还给模型","role 为 toolResult，toolCallId 为 t1。这个 ID 把结果与调用配对。"],["turn_end","第 1 轮结束","本批次没有要求终止，循环将带着结果发起下一次请求。"],["turn_start","进入第 2 轮","同一问题再次发给模型，这次上下文里包含了文件内容。"],["message_end","模型给出答案","助手回复「项目名是 Pi」，没有新的工具调用。"],["turn_end","第 2 轮结束","没有插话或追问，也没有显式续跑要求。"],["agent_end","运行结束","两次模型响应，一次工具调用，组成一次运行。可返回上一帧复查历史。"]];function om({stream:a=!1}){const[r,o]=Z.useState(0),c=["Pi"," 是","一个","编码","助手","。"],f=c.slice(0,r).join(""),h=a?[["start","创建一条临时消息","先把空的 partial 放在上下文末尾。"],...c.map(m=>["text_delta","增量为「"+m+"」","将增量拼入当前文本。Agent 收到更新后的 partial，覆盖末尾槽位。"]),["done","响应完成","取 result()，以完整消息替换临时消息。"]]:Q2,y=a?[f]:["user · 读 README.md，告诉我项目名",'assistant · read("README.md")',"toolResult · # Pi","assistant · 项目名是 Pi"].filter((m,p)=>r>=[1,2,5,8][p]);return u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"sim-line",children:h.map(([m],p)=>u.jsx("button",{title:m,"aria-pressed":p===r,onClick:()=>o(p),children:p+1},p))}),u.jsxs("div",{className:"sim-state",children:[u.jsx("small",{children:h[r][0]}),u.jsx("h3",{children:h[r][1]}),u.jsx("p",{children:h[r][2]})]}),u.jsxs("div",{className:"memory",children:[u.jsx("b",{children:a?"当前消息 · "+(r===h.length-1?"已提交":"临时状态"):"简化消息历史 · "+y.length}),y.map((m,p)=>u.jsx("div",{children:m||"∅"},p))]}),u.jsxs("div",{className:"actions",children:[u.jsx("button",{className:"icon",title:"重置",onClick:()=>o(0),children:u.jsx(Xy,{})}),u.jsxs("button",{className:"secondary",disabled:!r,onClick:()=>o(r-1),children:[u.jsx(wu,{}),"上一步"]}),u.jsxs("button",{className:"primary",disabled:r===h.length-1,onClick:()=>o(r+1),children:["下一步",u.jsx(Et,{})]})]})]})}function Z2(){const[a,r]=Z.useState(0),o=["第 1 轮 · 助手调用 read","工具返回文件内容","第 2 轮 · 助手总结文件"];return a===0&&o.splice(2,0,"steer · 改用中文"),a===1&&o.push("followUp · 改用中文","第 3 轮 · 助手用中文复述"),a===2&&o.splice(1,2,"abort · 通知底层停止","本例假定工具响应中止并回报失败"),u.jsxs(u.Fragment,{children:[u.jsx("p",{children:"工具执行中突然收到「改用中文」。选择处理策略，观察指令在哪一轮出现。"}),u.jsx("div",{className:"tabs",children:["steer","followUp","abort"].map((c,f)=>u.jsx("button",{"aria-pressed":a===f,onClick:()=>r(f),children:c},c))}),u.jsx("ol",{children:o.map(c=>u.jsx("li",{children:c},c))}),u.jsx("p",{children:["当前批工具结束后，纠正信息随结果进入下一轮。","等到本次任务原本会结束时，再启动一轮处理。","中止是协作信号，不会把新指令加入队列，也无法撤销已产生的副作用。"][a]})]})}function K2(){const[a,r]=Z.useState(700),[o,c]=Z.useState(200),[f,h]=Z.useState(!1),y=f?a+o:Math.max(a,o);return u.jsxs(u.Fragment,{children:[u.jsx("p",{children:"两次读取按 A、B 的顺序发出。改变耗时，比较完成事件和写回消息的顺序。忽略准备和回调开销。"}),u.jsx("div",{className:"tabs",children:["并行","串行"].map((m,p)=>u.jsx("button",{"aria-pressed":f===!!p,onClick:()=>h(!!p),children:m},p))}),[a,o].map((m,p)=>u.jsxs("label",{children:["工具 ","AB"[p]," · ",m," ms",u.jsx("input",{"aria-label":"工具"+"AB"[p],type:"range",min:"100",max:"1000",step:"100",value:m,onChange:g=>(p?c:r)(+g.target.value)}),u.jsx("div",{className:"timeline",children:u.jsx("div",{style:{width:m/y*100+"%",marginLeft:f&&p?a/y*100+"%":0}})})]},p)),u.jsxs("div",{className:"memory",children:["总耗时 ",y," ms",u.jsxs("div",{children:["执行结束事件　",f||a<o?"A → B":a===o?"耗时相同，先后未定":"B → A"]}),u.jsx("div",{children:"结果消息顺序　A → B"})]})]})}function J2(){const[a,r]=Z.useState(3),o=["提出任务","读文件","方案甲","实现甲","方案乙","实现乙"],c=[[0],[0,1],[0,1,2],[0,1,2,3],[0,1,4],[0,1,4,5]];return u.jsxs(u.Fragment,{children:[u.jsx("p",{children:"从「读文件」分出两条路径。选择当前叶节点，查看沿 parentId 回溯、再反转得到的分支。"}),u.jsx("div",{className:"tree",children:o.map((f,h)=>u.jsxs("button",{style:{gridColumn:1+[0,0,0,0,1,1][h]+" / "+(h<2?"3":"span 1"),gridRow:[1,2,3,4,3,4][h]},"aria-pressed":c[a].includes(h),onClick:()=>r(h),children:[h===a?"● ":"",f]},f))}),u.jsxs("div",{className:"memory",children:["当前分支 · ",c[a].length," / 6 个条目",u.jsx("div",{children:c[a].map(f=>o[f]).join(" → ")})]}),u.jsx("p",{children:"切换叶节点只改变当前路径。这里所有节点都是普通消息，没有压缩或编辑条目。"})]})}function F2(){const[a,r]=Z.useState(2e3),[o,c]=Z.useState(6500),[f,h]=Z.useState(!0),y=8e3-a;return u.jsxs(u.Fragment,{children:[u.jsx("p",{children:"窗口固定为 8,000 tokens。拖动滑块，找出 shouldCompact 恰好变为真的位置。"}),u.jsxs("label",{children:["已用 ",o,u.jsx("input",{type:"range",min:"0",max:"8000",step:"1",value:o,onChange:m=>c(+m.target.value)})]}),u.jsxs("label",{children:["预留 ",a,u.jsx("input",{type:"range",min:"0",max:"5000",step:"100",value:a,onChange:m=>r(+m.target.value)})]}),u.jsxs("div",{className:"timeline",children:[u.jsx("div",{style:{width:o/80+"%"}}),u.jsx("b",{style:{left:y/80+"%"}})]}),u.jsxs("label",{children:[u.jsx("input",{type:"checkbox",checked:f,onChange:m=>h(m.target.checked)})," 启用自动压缩"]}),u.jsx("button",{className:"secondary",onClick:()=>c(y),children:"设为临界值"})," ",u.jsx("button",{className:"secondary",onClick:()=>c(y+1),children:"超出 1 token"}),u.jsxs("div",{className:"memory",children:[String(f)," && ",o," > ",y,u.jsxs("div",{children:[f&&o>y?"触发压缩判断":"未触发"," · 实际执行还需要合适的切分点和可摘要的历史。"]})]})]})}function W2({tab:a}){const r=Qs[+a]?+a:0,o=vm[r];return u.jsxs("div",{className:"inner lab",children:[u.jsx("a",{className:"blue",href:"#/practice",children:"← 回到动手实践"}),u.jsx("h1",{children:"原理演示"}),u.jsx("p",{children:"根据源码规则制作的本地模拟。省略部分事件，不调用模型，也不访问你的文件。"}),u.jsx("div",{className:"tabs",children:Qs.map((c,f)=>u.jsx("a",{href:"#/lab/"+f,"aria-current":r===f?"page":void 0,children:c},c))}),u.jsxs("section",{className:"lab-panel",children:[u.jsxs("h2",{children:[u.jsx(Cn,{}),Qs[r]]}),[u.jsx(om,{}),u.jsx(Z2,{}),u.jsx(om,{stream:!0}),u.jsx(K2,{}),u.jsx(J2,{}),u.jsx(F2,{})][r]]},r),u.jsx("div",{className:"lab-caption",children:u.jsxs("a",{href:kt(o),children:["阅读对应源码 · ",Qt(o)," ",at[o-1].title,u.jsx(Et,{})]})})]})}const cm={done:[],saved:[],notes:{},answers:{},route:1,last:0,dark:!1,list:!1,size:0},no="pi-guide-v1",Au=a=>Number.isInteger(a)&&a>0&&a<=24;function eE(a,r){const o=JSON.parse(r),c=o?.records;if(o?.format!==no||!c||![c.saved,c.done].every(y=>Array.isArray(y)&&y.every(Au)))throw Error("格式不正确");const f={...a.notes},h={...a.answers};for(const[y,m]of Object.entries(c.notes)){const p=Number(y);if(!Au(p)||typeof m!="string")throw Error("笔记无效");f[p]?f[p].includes(m)||(f[p]+=`

【导入笔记】
`+m):f[p]=m}for(const[y,m]of Object.entries(c.answers)){const p=Number(y);if(!Au(p)||typeof m!="number"||![0,1,2].includes(m))throw Error("答题记录无效");h[p]??=m}return{saved:[...new Set([...a.saved,...c.saved])],done:[...new Set([...a.done,...c.done])],notes:f,answers:h}}function tE(a){const{done:r,saved:o,answers:c,notes:f}=a;return JSON.stringify({format:no,records:{done:r,saved:o,answers:c,notes:f}},null,2)}function nE(){try{return{...cm,...JSON.parse(localStorage.getItem(no)||"{}")}}catch{return cm}}const kg=Z.createContext(null),rn=()=>Z.useContext(kg),Jl=(a,r)=>a.includes(r)?a.filter(o=>o!==r):[...a,r],kt=a=>"#/read/"+a;function aE(){return u.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",stroke:"none","aria-hidden":"true",children:u.jsx("path",{d:"M12 .7a11.7 11.7 0 0 0-3.7 22.8c.58.11.8-.24.8-.56v-2.18c-3.26.72-3.95-1.38-3.95-1.38-.53-1.36-1.3-1.72-1.3-1.72-1.07-.73.08-.72.08-.72 1.17.09 1.79 1.21 1.79 1.21 1.05 1.8 2.74 1.28 3.41.98.1-.76.41-1.28.75-1.58-2.61-.29-5.35-1.3-5.35-5.78 0-1.28.46-2.33 1.21-3.15-.12-.3-.52-1.49.11-3.1 0 0 .99-.31 3.22 1.2a11.1 11.1 0 0 1 5.87 0c2.23-1.51 3.21-1.2 3.21-1.2.64 1.61.24 2.8.12 3.1.76.82 1.21 1.87 1.21 3.15 0 4.5-2.75 5.48-5.36 5.77.42.36.79 1.08.79 2.17v3.21c0 .32.21.68.8.56A11.7 11.7 0 0 0 12 .7Z"})})}const Cg=[["","正文"],["book","原书对读"],["practice","动手实践"],["map","源码索引"],["terms","术语表"]];function Rg({page:a}){return u.jsx("nav",{children:Cg.map(([r,o])=>u.jsx("a",{href:"#/"+r,className:a===r?"active":"",children:o},o))})}function sE({page:a,id:r,onClose:o}){const{prefs:c,open:f}=rn(),[h,y]=Z.useState([0,1]),m=Z.useRef(null);return Z.useEffect(()=>{r&&y(p=>p.includes(lr(r))?p:[...p,lr(r)])},[r]),Z.useEffect(()=>{const p=m.current?.querySelector(".selected");p&&p.scrollIntoView({block:"nearest"})},[r,a,h]),u.jsxs("aside",{className:"sidebar","aria-label":"全书目录",children:[u.jsxs("div",{className:"side-scroll",ref:m,onClick:p=>{p.target.closest("a")&&o()},children:[u.jsx("div",{className:"mobile",children:u.jsx(Rg,{page:a})}),u.jsxs("div",{className:"toc-head",children:["目录",u.jsx("button",{className:"icon",title:h.length?"全部收起":"全部展开",onClick:()=>y(h.length?[]:[0,1,2,3,4,5]),children:h.length?u.jsx(py,{}):u.jsx(gy,{})})]}),u.jsxs("a",{className:"s-row "+(a===""&&!r?"selected":""),href:"#/",children:[u.jsx(_u,{}),"导读"]}),u.jsxs("a",{className:"s-row "+(a==="harness"?"selected":""),href:"#/harness",children:[u.jsx(Fl,{}),"搭建一个 Harness"]}),u.jsx("div",{className:"all-parts",children:Lu.map(([p],g)=>u.jsxs("section",{className:"group",children:[u.jsxs("button",{className:"group-title",onClick:()=>y(Jl(h,g)),"aria-expanded":h.includes(g),children:[u.jsxs("span",{children:["第","一二三四五六"[g],"章"]}),p,u.jsx(oy,{})]}),h.includes(g)&&u.jsx("div",{className:"group-list",children:b1(g).map(b=>u.jsxs("a",{href:kt(b),className:r===b?"selected":"","aria-current":r===b?"page":void 0,children:[u.jsx("span",{children:Qt(b)}),at[b-1].title,c.done.includes(b)&&u.jsx(Ks,{})]},b))})]},g))}),u.jsxs("a",{className:"s-row "+(a==="practice"?"selected":""),href:"#/practice",children:[u.jsx(Cn,{}),"实践与实验"]}),u.jsxs("a",{className:"s-row "+(a==="saved"?"selected":""),href:"#/saved",children:[u.jsx(ty,{}),"书签与笔记"]}),u.jsxs("button",{className:"s-row",onClick:()=>{o(),f("routes")},children:[u.jsx(xy,{}),"阅读顺序"]})]}),u.jsxs("a",{className:"progress",href:"#/progress",onClick:o,children:[u.jsxs("div",{children:[u.jsx("span",{children:"阅读进度"}),u.jsxs("small",{children:[u.jsx("b",{children:c.done.length})," / ",at.length," 节"]})]}),u.jsx("div",{className:"track",children:u.jsx("div",{style:{width:c.done.length/at.length*100+"%"}})})]})]})}const um=[["提交输入","一条问题进入会话","用户希望 Pi 读完 README.md 后告诉他项目名。在打印模式下，这段代码会依次把输入交给 session.prompt。",3,["print",137,143]],["启动循环","把消息交给运行循环","Agent 提供消息、上下文、配置、事件回调、中止信号和模型函数。后面的工作由同一套循环协调。",5,["agent",450,459]],["请求模型","模型开始生成响应","循环等待助手完成一次响应。它可以直接回答，也可以用 toolCall 内容块请求读取 README.md。",6,["loop",250,254]],["执行工具","宿主读取 README.md","找到工具并校验参数后，宿主才真正调用 execute。模型只负责描述意图，工具负责访问相应资源。",13,["loop",834,843]],["写回结果","文件内容进入下一轮","本例中 read 成功返回，循环将结果加入上下文。下一次请求带上这些内容，助手于是可以根据文件回答。",4,["loop",280,286]]];function iE(){const[a,r]=Z.useState(0),[,o,c,f,h]=um[a];return u.jsxs("section",{className:"walk",children:[u.jsxs("div",{className:"section-head",children:[u.jsx("h2",{children:"一次调用的源码路径"}),u.jsxs("a",{className:"blue",href:"#/lab/0",children:["逐步演示 ",u.jsx(Et,{})]})]}),u.jsx("div",{className:"trace-tabs",children:um.map(([y],m)=>u.jsxs("button",{"aria-pressed":a===m,onClick:()=>r(m),children:[u.jsx("span",{children:v1(m+1)}),y]},m))}),u.jsxs("div",{className:"trace-panel",children:[u.jsxs("div",{children:[u.jsx("h3",{children:o}),u.jsx("p",{children:c}),u.jsxs("a",{className:"blue",href:kt(f),children:["阅读 ",Qt(f)," · ",at[f-1].title," ",u.jsx(Et,{})]})]}),u.jsx(is,{range:h},a)]})]})}function rE(){const{prefs:a,update:r}=rn(),o=Z.useRef(null),[c,f]=Z.useState("");function h(){const m=new Blob([tE(a)],{type:"application/json"}),p=document.createElement("a");p.href=URL.createObjectURL(m),p.download="Pi学习记录-"+new Date().toISOString().slice(0,10)+".json",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),2e3)}async function y(m){if(m)try{const p=eE(a,await m.text());r(p),f("已合并进度、收藏、笔记和答题记录。")}catch{f("无法导入。请选择从本站导出的学习记录 JSON 文件。")}}return u.jsxs("details",{className:"extras",children:[u.jsx("summary",{children:"备份与迁移学习记录"}),u.jsx("p",{children:"网页版与离线版各自保存数据。换浏览器或版本时，可以导出 JSON 文件再导入。导入会合并进度和收藏，追加不同的笔记，并优先保留本机答案。文件包含笔记原文，请自行保管。"}),u.jsxs("div",{className:"actions",children:[u.jsxs("button",{className:"secondary",onClick:h,children:[u.jsx(Du,{}),"导出记录"]}),u.jsxs("button",{className:"secondary",onClick:()=>o.current?.click(),children:[u.jsx(r1,{}),"导入记录"]})]}),u.jsx("input",{ref:o,type:"file",accept:".json,application/json",hidden:!0,onChange:m=>{y(m.currentTarget.files?.[0]),m.currentTarget.value=""}}),c&&u.jsx("p",{role:"status",children:c})]})}function lE({saved:a}){const{prefs:r,update:o,open:c}=rn(),f=rr[r.route],[h,y]=Z.useState(0),m=a?h?Object.keys(r.notes).map(Number):r.saved:f.list;return u.jsxs("div",{className:"inner",children:[u.jsx("h1",{children:a?"书签与笔记":"阅读进度"}),a?u.jsx("div",{className:"tabs",children:["收藏章节","读书笔记"].map((p,g)=>u.jsxs("button",{onClick:()=>y(g),"aria-pressed":g===h,children:[p," ",g?Object.keys(r.notes).length:r.saved.length]},p))}):u.jsxs(u.Fragment,{children:[u.jsxs("p",{children:["已学完 ",r.done.length," / 24 节，答对 ",at.filter((p,g)=>p.quiz[2]===r.answers[g+1]).length," 道自测题。阅读记录保存在本机浏览器中。"]}),u.jsx(rE,{}),u.jsxs("div",{className:"section-head",children:[u.jsx("h2",{children:f.name}),u.jsxs("button",{className:"secondary",onClick:()=>c("routes"),children:[u.jsx(Fl,{}),"切换顺序"]})]})]}),!m.length&&u.jsxs("div",{className:"empty",children:[h?u.jsx(pm,{}):u.jsx(zu,{}),h?"在章节末尾记下想法，笔记会保存在这里。":"点击章节标题旁的书签，即可在这里找到它。",u.jsx("a",{href:"#/",className:"secondary",children:"返回导读"})]}),m.map(p=>u.jsxs("div",{className:"row-link",children:[u.jsxs("a",{href:kt(p),children:[u.jsx("span",{children:Qt(p)}),u.jsxs("div",{children:[at[p-1].title,a&&h===1&&u.jsx("p",{children:r.notes[p]})]})]}),r.done.includes(p)&&u.jsx(Ks,{}),a&&!h?u.jsx("button",{title:"取消收藏",className:"icon",onClick:()=>o({saved:Jl(r.saved,p)}),children:u.jsx(s1,{})}):u.jsxs("small",{children:[Bu(p)," 分钟"]})]},p))]})}function ao({children:a,wide:r=!1}){const{open:o}=rn(),c=Z.useRef(null);return Z.useEffect(()=>{const f=c.current;return f.showModal(),f.querySelector("input")?.focus(),()=>f.close()},[]),u.jsx("dialog",{ref:c,className:r?"wide":"",onCancel:()=>o(null),onClick:f=>{f.target===c.current&&o(null)},children:u.jsxs("div",{className:"modal-content",children:[u.jsx("button",{className:"icon close",title:"关闭",onClick:()=>o(null),children:u.jsx(Uu,{})}),a]})})}function oE(){const{prefs:a,update:r,open:o}=rn(),[c,f]=Z.useState(a.route),h=rr[c],y=h.list.filter(m=>!a.done.includes(m));return u.jsx(ao,{children:u.jsxs("div",{className:"route-modal",children:[u.jsx("h2",{children:"选择阅读顺序"}),u.jsx("p",{children:"各路线共享阅读进度，可随时切换。"}),u.jsx("div",{className:"choices",children:rr.map((m,p)=>u.jsxs("button",{"aria-pressed":c===p,onClick:()=>f(p),children:[u.jsx(Ty,{}),u.jsxs("span",{children:[u.jsx("b",{children:m.name}),u.jsxs("small",{children:[m.list.length," 节 · ",y1(m.list)," 分钟"]})]}),c===p&&u.jsx(Ks,{})]},p))}),u.jsx("p",{children:h.desc}),u.jsx("div",{className:"itinerary",children:h.list.map(m=>u.jsxs("a",{href:kt(m),onClick:()=>{r({route:c}),o(null)},children:[Qt(m),"　",at[m-1].title,a.done.includes(m)?u.jsx(Ks,{}):u.jsx(uy,{})]},m))}),u.jsxs("div",{className:"actions",children:[u.jsx("button",{className:"secondary",onClick:()=>{r({route:c}),o(null)},children:"保存路线"}),u.jsxs("a",{className:"primary",href:kt(y[0]||h.list[0]),onClick:()=>{r({route:c}),o(null)},children:[y.length?"开始阅读":"重新阅读",u.jsx(Et,{})]})]})]})})}function cE(){const{open:a}=rn(),[r,o]=Z.useState(""),[c,f]=Z.useState(0),h=r.trim().toLowerCase(),[y,m]=Z.useState([]);Z.useEffect(()=>{if(m([]),!/^[a-z_$][\w$]{2,}$/i.test(h))return;let b=!0;const x=setTimeout(async()=>{const k=await Promise.all(Object.keys(We.files).map(async U=>{const G=await jm(U).catch(()=>[]);return G.flatMap((L,V)=>{const Oe=L.match(/^\s*(?:(?:private|protected|public|export|static|abstract|async|override|readonly|default)\s+)*(?:(?:class|function\*?|type|interface|enum|const)\s+([\w$]+)|([\w$]+)\s*(?:<[^>]+>)?\([^)]*\)\s*:)/),ce=Oe?.[1]||Oe?.[2];return ce?.toLowerCase().includes(h)?[{label:ce,context:We.files[U].split("/").pop()+" L"+(V+1),url:U+"-"+V,extra:"",Icon:ir,range:[U,V+1,Math.min(G.length,V+12)]}]:[]})}));b&&m(k.flat().sort((U,G)=>U.label.length-G.label.length).slice(0,18))},140);return()=>{b=!1,clearTimeout(x)}},[h]);const p=[...[{label:"导读",url:"#/",extra:Cm.join(" ")},{label:"搭建一个 Harness",url:"#/harness",extra:Rm.join(" ")+" 上下文管理 工具接口 约束 验证 纠正"}].map(b=>({...b,context:"读本",Icon:_u})),...ka.map((b,x)=>({label:b.title,context:"实验 "+(x+1),url:"#/practice/"+(x+1),extra:JSON.stringify(b),Icon:Cn})),...bm.map((b,x)=>({label:"原书第 "+(x+1)+" 章 · "+Ou[x],context:"对读",url:"#/book/"+(x+1),extra:JSON.stringify(b),Icon:sy})),...at.map((b,x)=>({label:Qt(x+1)+"　"+b.title,context:Lu[lr(x+1)][0],url:kt(x+1),extra:JSON.stringify([b,ym[x]]),Icon:_u})),...Wn.map(([b,x,k],U)=>({label:b+" · "+x,context:"术语",url:"#/terms/"+U,extra:k,Icon:e1})),...Qs.map((b,x)=>({label:b,context:"原理演示",url:"#/lab/"+x,extra:at[vm[x]-1].flow.join(" "),Icon:Cn})),...Object.entries(We.files).map(([b,x])=>({label:x.split("/").pop(),context:"源码文件",url:"#/map/"+b,extra:x,Icon:ir}))],g=h?[...y,...p.filter(b=>(b.label+" "+b.extra+" "+b.context).toLowerCase().includes(h)).sort((b,x)=>Number(x.label.toLowerCase().includes(h))-Number(b.label.toLowerCase().includes(h)))]:p.slice(0,6);return Z.useEffect(()=>{document.querySelector(".results .selected")?.scrollIntoView({block:"nearest"})},[c]),u.jsxs(ao,{children:[u.jsxs("div",{className:"searchbox",children:[u.jsx(Iu,{}),u.jsx("input",{"aria-label":"搜索",placeholder:"搜索章节、术语、文件或函数名…",value:r,onChange:b=>{o(b.target.value),f(0)},onKeyDown:b=>{if(g.length&&((b.key==="ArrowDown"||b.key==="ArrowUp")&&(b.preventDefault(),f((c+(b.key==="ArrowDown"?1:-1)+g.length)%g.length)),b.key==="Enter")){const x=g[c]||g[0];x.range?a(x.range):(location.hash=x.url,a(null))}}})]}),u.jsxs("div",{className:"results",children:[u.jsx("small",{children:h?"找到 "+g.length+" 条结果":"从这里开始"}),!g.length&&u.jsx("p",{children:"没有匹配结果，试试「循环」或 toolCall。"}),g.map(({label:b,context:x,url:k,Icon:U,range:G},L)=>u.jsxs("a",{onClick:V=>{G&&V.preventDefault(),a(G||null)},href:G?"#/map/"+G[0]:k,className:c===L?"selected":"",children:[u.jsx(U,{}),b,u.jsx("small",{children:x})]},k))]})]})}function uE(){const[a,r]=Z.useState(location.hash),[o,c]=Z.useState(nE),[f,h]=Z.useState(!0),[y,m]=Z.useState(null),[p,g]=Z.useState(!1),[b,x]=Z.useState(!1),k=ce=>c(te=>({...te,...ce})),[,U="",G=""]=a.split("/"),L=U==="read"&&at[+G-1]?+G:0,V=L?"":U,Oe=["progress","saved","harness"].includes(V)?"":V==="lab"?"practice":V;return Z.useEffect(()=>{const ce=()=>{r(location.hash),m(null),g(!1)},te=Ne=>{(Ne.metaKey||Ne.ctrlKey)&&Ne.key.toLowerCase()==="k"&&(Ne.preventDefault(),m("search")),Ne.key==="Escape"&&g(!1)};return window.addEventListener("hashchange",ce),window.addEventListener("keydown",te),()=>{window.removeEventListener("hashchange",ce),window.removeEventListener("keydown",te)}},[]),Z.useEffect(()=>{try{localStorage.setItem(no,JSON.stringify(o)),h(!0)}catch{h(!1)}document.documentElement.dataset.theme=o.dark?"dark":o.white?"white":"light"},[o]),Z.useEffect(()=>{document.title=(at[L-1]?.title||(V==="harness"?"搭建一个 Harness":V==="lab"?"原理演示":V==="saved"?"书签与笔记":Cg.find(ce=>ce[0]===V)?.[1])||"阅读记录")+" · Pi 源码读本",L&&k({last:L}),window.scrollTo(0,0),V==="book"&&Number(G)>0&&requestAnimationFrame(()=>document.getElementById("sec"+(+G-1))?.scrollIntoView())},[a]),u.jsx(kg.Provider,{value:{prefs:o,update:k,open:m,persisted:f},children:u.jsxs("div",{className:(p?"drawer ":"")+(b?"hidden-side":""),children:[u.jsxs("header",{children:[u.jsx("button",{className:"icon mobile",title:"展开目录",onClick:()=>g(!p),children:p?u.jsx(Uu,{}):u.jsx(wy,{})}),u.jsxs("a",{className:"logo",href:"#/",onClick:()=>g(!1),children:[u.jsx("img",{alt:"",src:"./pi.svg"}),"Pi 源码读本"]}),u.jsx("button",{className:"fold-side icon",title:b?"显示侧栏":"专注阅读",onClick:()=>x(!b),children:b?u.jsx(gm,{}):u.jsx(mm,{})}),u.jsx(Rg,{page:Oe}),u.jsxs("div",{className:"tools",children:[u.jsxs("button",{className:"search",title:"搜索 (Ctrl K)",onClick:()=>m("search"),children:[u.jsx(Iu,{}),u.jsx("span",{children:"搜索"}),u.jsxs("kbd",{children:[navigator.platform.includes("Mac")?"⌘":"Ctrl"," K"]})]}),u.jsx("a",{href:"#/saved",className:"icon saved-header",title:"书签与笔记",children:u.jsx(zu,{})}),u.jsx("button",{className:"icon type",title:"阅读设置",onClick:()=>m("type"),children:"Aa"}),u.jsx("button",{className:"icon",title:o.dark?"浅色模式":"深色模式",onClick:()=>k({dark:!o.dark}),children:o.dark?u.jsx(Fy,{}):u.jsx(Uy,{})}),u.jsx("a",{className:"icon github",title:"Pi 原始仓库",href:We.repo,target:"_blank",rel:"noreferrer",children:u.jsx(aE,{})})]})]}),u.jsx("div",{className:"veil",onClick:()=>g(!1)}),u.jsx(sE,{page:V,id:L,onClose:()=>g(!1)}),u.jsx("main",{children:u.jsxs("div",{className:"wrap",children:[!f&&u.jsxs("p",{role:"alert",children:["浏览器存储不可用。关闭页面前请前往",u.jsx("a",{className:"blue",href:"#/progress",children:"学习进度"}),"导出记录。"]}),L?u.jsx(T1,{id:L},L):V==="harness"?u.jsx(U1,{}):V==="book"?u.jsx(L1,{}):V==="practice"?u.jsx(P2,{id:ka[+G-1]?+G:1},G):V==="map"?u.jsx(C1,{file:G}):V==="terms"?u.jsx(R1,{term:G},G):V==="lab"?u.jsx(W2,{tab:G}):V==="saved"||V==="progress"?u.jsx(lE,{saved:V==="saved"},V):u.jsx(I1,{})]})}),y==="type"?u.jsx(O1,{hidden:b,hide:x}):y==="search"?u.jsx(cE,{}):y==="routes"?u.jsx(oE,{}):y?u.jsx(j1,{range:y},y.join()):null]})})}$v.createRoot(document.getElementById("root")).render(u.jsx(uE,{}));
