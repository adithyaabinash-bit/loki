(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var ad={exports:{}},ll={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zv;function EM(){if(Zv)return ll;Zv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return ll.Fragment=e,ll.jsx=i,ll.jsxs=i,ll}var Kv;function TM(){return Kv||(Kv=1,ad.exports=EM()),ad.exports}var it=TM(),sd={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function bM(){if(Qv)return ie;Qv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function z(w,W,gt){this.props=w,this.context=W,this.refs=y,this.updater=gt||C}z.prototype.isReactComponent={},z.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},z.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function O(){}O.prototype=z.prototype;function N(w,W,gt){this.props=w,this.context=W,this.refs=y,this.updater=gt||C}var Q=N.prototype=new O;Q.constructor=N,S(Q,z.prototype),Q.isPureReactComponent=!0;var F=Array.isArray;function P(){}var X={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function A(w,W,gt){var ht=gt.ref;return{$$typeof:o,type:w,key:W,ref:ht!==void 0?ht:null,props:gt}}function H(w,W){return A(w.type,W,w.props)}function ut(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function rt(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(gt){return W[gt]})}var ot=/\/+/g;function ft(w,W){return typeof w=="object"&&w!==null&&w.key!=null?rt(""+w.key):W.toString(36)}function G(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(P,P):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function lt(w,W,gt,ht,At){var Nt=typeof w;(Nt==="undefined"||Nt==="boolean")&&(w=null);var Ft=!1;if(w===null)Ft=!0;else switch(Nt){case"bigint":case"string":case"number":Ft=!0;break;case"object":switch(w.$$typeof){case o:case e:Ft=!0;break;case _:return Ft=w._init,lt(Ft(w._payload),W,gt,ht,At)}}if(Ft)return At=At(w),Ft=ht===""?"."+ft(w,0):ht,F(At)?(gt="",Ft!=null&&(gt=Ft.replace(ot,"$&/")+"/"),lt(At,W,gt,"",function(Ue){return Ue})):At!=null&&(ut(At)&&(At=H(At,gt+(At.key==null||w&&w.key===At.key?"":(""+At.key).replace(ot,"$&/")+"/")+Ft)),W.push(At)),1;Ft=0;var Tt=ht===""?".":ht+":";if(F(w))for(var Ct=0;Ct<w.length;Ct++)ht=w[Ct],Nt=Tt+ft(ht,Ct),Ft+=lt(ht,W,gt,Nt,At);else if(Ct=b(w),typeof Ct=="function")for(w=Ct.call(w),Ct=0;!(ht=w.next()).done;)ht=ht.value,Nt=Tt+ft(ht,Ct++),Ft+=lt(ht,W,gt,Nt,At);else if(Nt==="object"){if(typeof w.then=="function")return lt(G(w),W,gt,ht,At);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Ft}function Z(w,W,gt){if(w==null)return w;var ht=[],At=0;return lt(w,ht,"","",function(Nt){return W.call(gt,Nt,At++)}),ht}function xt(w){if(w._status===-1){var W=w._result,gt=W();gt.then(function(ht){(w._status===0||w._status===-1)&&(w._status=1,w._result=ht,gt.status===void 0&&(gt.status="fulfilled",gt.value=ht))},function(ht){(w._status===0||w._status===-1)&&(w._status=2,w._result=ht,gt.status===void 0&&(gt.status="rejected",gt.reason=ht))}),w._status===-1&&(w._status=0,w._result=gt)}if(w._status===1)return w._result.default;throw w._result}var St=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Gt(w){var W=X.T,gt={};gt.types=W!==null?W.types:null,X.T=gt;try{var ht=w(),At=X.S;At!==null&&At(gt,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(P,St)}catch(Nt){St(Nt)}finally{W!==null&&gt.types!==null&&(W.types=gt.types),X.T=W}}function ee(w){var W=X.T;if(W!==null){var gt=W.types;gt===null?W.types=[w]:gt.indexOf(w)===-1&&gt.push(w)}else Gt(ee.bind(null,w))}var Ee={map:Z,forEach:function(w,W,gt){Z(w,function(){W.apply(this,arguments)},gt)},count:function(w){var W=0;return Z(w,function(){W++}),W},toArray:function(w){return Z(w,function(W){return W})||[]},only:function(w){if(!ut(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ie.Activity=g,ie.Children=Ee,ie.Component=z,ie.Fragment=i,ie.Profiler=u,ie.PureComponent=N,ie.StrictMode=r,ie.Suspense=p,ie.ViewTransition=x,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ie.__COMPILER_RUNTIME={__proto__:null,c:function(w){return X.H.useMemoCache(w)}},ie.addTransitionType=ee,ie.cache=function(w){return function(){return w.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(w,W,gt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ht=S({},w.props),At=w.key;if(W!=null)for(Nt in W.key!==void 0&&(At=""+W.key),W)!D.call(W,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&W.ref===void 0||(ht[Nt]=W[Nt]);var Nt=arguments.length-2;if(Nt===1)ht.children=gt;else if(1<Nt){for(var Ft=Array(Nt),Tt=0;Tt<Nt;Tt++)Ft[Tt]=arguments[Tt+2];ht.children=Ft}return A(w.type,At,ht)},ie.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ie.createElement=function(w,W,gt){var ht,At={},Nt=null;if(W!=null)for(ht in W.key!==void 0&&(Nt=""+W.key),W)D.call(W,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(At[ht]=W[ht]);var Ft=arguments.length-2;if(Ft===1)At.children=gt;else if(1<Ft){for(var Tt=Array(Ft),Ct=0;Ct<Ft;Ct++)Tt[Ct]=arguments[Ct+2];At.children=Tt}if(w&&w.defaultProps)for(ht in Ft=w.defaultProps,Ft)At[ht]===void 0&&(At[ht]=Ft[ht]);return A(w,Nt,At)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(w){return{$$typeof:d,render:w}},ie.isValidElement=ut,ie.lazy=function(w){return{$$typeof:_,_payload:{_status:-1,_result:w},_init:xt}},ie.memo=function(w,W){return{$$typeof:v,type:w,compare:W===void 0?null:W}},ie.startTransition=Gt,ie.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ie.use=function(w){return X.H.use(w)},ie.useActionState=function(w,W,gt){return X.H.useActionState(w,W,gt)},ie.useCallback=function(w,W){return X.H.useCallback(w,W)},ie.useContext=function(w){return X.H.useContext(w)},ie.useDebugValue=function(){},ie.useDeferredValue=function(w,W){return X.H.useDeferredValue(w,W)},ie.useEffect=function(w,W){return X.H.useEffect(w,W)},ie.useEffectEvent=function(w){return X.H.useEffectEvent(w)},ie.useId=function(){return X.H.useId()},ie.useImperativeHandle=function(w,W,gt){return X.H.useImperativeHandle(w,W,gt)},ie.useInsertionEffect=function(w,W){return X.H.useInsertionEffect(w,W)},ie.useLayoutEffect=function(w,W){return X.H.useLayoutEffect(w,W)},ie.useMemo=function(w,W){return X.H.useMemo(w,W)},ie.useOptimistic=function(w,W){return X.H.useOptimistic(w,W)},ie.useReducer=function(w,W,gt){return X.H.useReducer(w,W,gt)},ie.useRef=function(w){return X.H.useRef(w)},ie.useState=function(w){return X.H.useState(w)},ie.useSyncExternalStore=function(w,W,gt){return X.H.useSyncExternalStore(w,W,gt)},ie.useTransition=function(){return X.H.useTransition()},ie.version="19.3.1",ie}var Jv;function wp(){return Jv||(Jv=1,sd.exports=bM()),sd.exports}var Le=wp(),rd={exports:{}},ul={},od={exports:{}},ld={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function AM(){return $v||($v=1,(function(o){function e(G,lt){var Z=G.length;G.push(lt);t:for(;0<Z;){var xt=Z-1>>>1,St=G[xt];if(0<u(St,lt))G[xt]=lt,G[Z]=St,Z=xt;else break t}}function i(G){return G.length===0?null:G[0]}function r(G){if(G.length===0)return null;var lt=G[0],Z=G.pop();if(Z!==lt){G[0]=Z;t:for(var xt=0,St=G.length,Gt=St>>>1;xt<Gt;){var ee=2*(xt+1)-1,Ee=G[ee],w=ee+1,W=G[w];if(0>u(Ee,Z))w<St&&0>u(W,Ee)?(G[xt]=W,G[w]=Z,xt=w):(G[xt]=Ee,G[ee]=Z,xt=ee);else if(w<St&&0>u(W,Z))G[xt]=W,G[w]=Z,xt=w;else break t}}return lt}function u(G,lt){var Z=G.sortIndex-lt.sortIndex;return Z!==0?Z:G.id-lt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],v=[],_=1,g=null,x=3,M=!1,b=!1,C=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function N(G){for(var lt=i(v);lt!==null;){if(lt.callback===null)r(v);else if(lt.startTime<=G)r(v),lt.sortIndex=lt.expirationTime,e(p,lt);else break;lt=i(v)}}function Q(G){if(C=!1,N(G),!b)if(i(p)!==null)b=!0,F||(F=!0,ut());else{var lt=i(v);lt!==null&&ft(Q,lt.startTime-G)}}var F=!1,P=-1,X=5,D=-1;function A(){return S?!0:!(o.unstable_now()-D<X)}function H(){if(S=!1,F){var G=o.unstable_now();D=G;var lt=!0;try{t:{b=!1,C&&(C=!1,z(P),P=-1),M=!0;var Z=x;try{e:{for(N(G),g=i(p);g!==null&&!(g.expirationTime>G&&A());){var xt=g.callback;if(typeof xt=="function"){g.callback=null,x=g.priorityLevel;var St=xt(g.expirationTime<=G);if(G=o.unstable_now(),typeof St=="function"){g.callback=St,N(G),lt=!0;break e}g===i(p)&&r(p),N(G)}else r(p);g=i(p)}if(g!==null)lt=!0;else{var Gt=i(v);Gt!==null&&ft(Q,Gt.startTime-G),lt=!1}}break t}finally{g=null,x=Z,M=!1}lt=void 0}}finally{lt?ut():F=!1}}}var ut;if(typeof O=="function")ut=function(){O(H)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,ot=rt.port2;rt.port1.onmessage=H,ut=function(){ot.postMessage(null)}}else ut=function(){y(H,0)};function ft(G,lt){P=y(function(){G(o.unstable_now())},lt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(G){switch(x){case 1:case 2:case 3:var lt=3;break;default:lt=x}var Z=x;x=lt;try{return G()}finally{x=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(G,lt){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var Z=x;x=G;try{return lt()}finally{x=Z}},o.unstable_scheduleCallback=function(G,lt,Z){var xt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?xt+Z:xt):Z=xt,G){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,G={id:_++,callback:lt,priorityLevel:G,startTime:Z,expirationTime:St,sortIndex:-1},Z>xt?(G.sortIndex=Z,e(v,G),i(p)===null&&G===i(v)&&(C?(z(P),P=-1):C=!0,ft(Q,Z-xt))):(G.sortIndex=St,e(p,G),b||M||(b=!0,F||(F=!0,ut()))),G},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(G){var lt=x;return function(){var Z=x;x=lt;try{return G.apply(this,arguments)}finally{x=Z}}}})(ld)),ld}var t0;function RM(){return t0||(t0=1,od.exports=AM()),od.exports}var ud={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e0;function CM(){if(e0)return Ln;e0=1;var o=wp();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.browser=function(_){return{$$typeof:f,_reason:_}},Ln.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},Ln.flushSync=function(_){var g=p.T,x=r.p;try{if(p.T=null,r.p=2,_)return _()}finally{p.T=g,r.p=x,r.d.f()}},Ln.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(_,g))},Ln.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Ln.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,M=v(x,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?r.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:C}):x==="script"&&r.d.X(_,{crossOrigin:M,integrity:b,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ln.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=v(g.as,g.crossOrigin);r.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(_)},Ln.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,M=v(x,g.crossOrigin);r.d.L(_,x,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ln.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=v(g.as,g.crossOrigin);r.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(_)},Ln.requestFormReset=function(_){r.d.r(_)},Ln.unstable_batchedUpdates=function(_,g){return _(g)},Ln.useFormState=function(_,g,x){return p.H.useFormState(_,g,x)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var n0;function wM(){if(n0)return ud.exports;n0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ud.exports=CM(),ud.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i0;function DM(){if(i0)return ul;i0=1;var o=RM(),e=wp(),i=wM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function v(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===s)return p(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var m=!1,E=l.child;E;){if(E===a){m=!0,a=l,s=c;break}if(E===s){m=!0,s=l,a=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===a){m=!0,a=c,s=l;break}if(E===s){m=!0,s=c,a=l;break}E=E.sibling}if(!m)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,z=null;function O(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function N(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(y=t),!0):!1}function Q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,X=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ut=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),ot=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),lt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),ee=Symbol.for("react.legacy_hidden"),Ee=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),gt=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case rt:return"Profiler";case ut:return"StrictMode";case lt:return"Suspense";case Z:return"SuspenseList";case Gt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ft:return t.displayName||"Context";case ot:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Ft=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ct=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ue={pending:!1,data:null,method:null,action:null},B=[],hn=-1;function ae(t){return{current:t}}function Kt(t){0>hn||(t.current=B[hn],B[hn]=null,hn--)}function wt(t,n){hn++,B[hn]=t.current,t.current=n}var ye=ae(null),Yt=ae(null),U=ae(null),T=ae(null);function tt(t,n){switch(wt(U,n),wt(Yt,t),wt(ye,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?av(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=av(n),t=sv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(ye),wt(ye,t)}function _t(){Kt(ye),Kt(Yt),Kt(U)}function yt(t){var n=t.memoizedState;n!==null&&(Ir._currentValue=n.memoizedState,wt(T,t)),n=ye.current;var a=sv(n,t.type);n!==a&&(wt(Yt,t),wt(ye,a))}function mt(t){Yt.current===t&&(Kt(ye),Kt(Yt)),T.current===t&&(Kt(T),Ir._currentValue=Ue)}var qt,Ot;function It(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",Ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+Ot}var pe=!1;function Et(t,n){if(!t||pe)return"";pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Dt){var k=Dt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Dt){k=Dt}pt=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){k=Dt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Dt){if(Dt&&k&&typeof Dt.stack=="string")return[Dt.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var L=m.split(`
`),q=E.split(`
`);for(l=s=0;s<L.length&&!L[s].includes("DetermineComponentFrameRoot");)s++;for(;l<q.length&&!q[l].includes("DetermineComponentFrameRoot");)l++;if(s===L.length||l===q.length)for(s=L.length-1,l=q.length-1;1<=s&&0<=l&&L[s]!==q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(L[s]!==q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||L[s]!==q[l]){var et=`
`+L[s].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=s&&0<=l);break}}}finally{pe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?It(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return It(t.type);case 16:return It("Lazy");case 13:return t.child!==n&&n!==null?It("Suspense Fallback"):It("Suspense");case 19:return It("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return It("Activity");case 30:return It("ViewTransition");default:return""}}function Qt(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var te=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,de=o.unstable_cancelCallback,re=o.unstable_shouldYield,Be=o.unstable_requestPaint,V=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,ct=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,se=o.unstable_IdlePriority,Ke=o.log,vn=o.unstable_setDisableYieldValue,Te=null,We=null;function yn(t){if(typeof Ke=="function"&&vn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Te,t)}catch{}}var On=Math.clz32?Math.clz32:_o,Sl=Math.log,Qi=Math.LN2;function _o(t){return t>>>=0,t===0?32:31-(Sl(t)/Qi|0)|0}var ps=256,ms=262144,Ji=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $i(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?l=Pi(s):(m&=E,m!==0?l=Pi(m):a||(a=E&~t,a!==0&&(l=Pi(a))))):(E=s&~c,E!==0?l=Pi(E):m!==0?l=Pi(m):a||(a=s&~t,a!==0&&(l=Pi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function vo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),l=1<<s;n|=t[s],a&=~l}return n}function Uc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ml(){var t=Ji;return Ji<<=1,(Ji&62914560)===0&&(Ji=4194304),t}function yo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Nc(t,n,a,s,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,L=t.expirationTimes,q=t.hiddenUpdates;for(a=m&~a;0<a;){var et=31-On(a),pt=1<<et;E[et]=0,L[et]=-1;var k=q[et];if(k!==null)for(q[et]=null,et=0;et<k.length;et++){var $=k[et];$!==null&&($.lane&=-536870913)}a&=~pt}s!==0&&El(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function El(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function j(t,n){var a=n&-n;return a=(a&42)!==0?1:at(a),(a&(t.suspendedLanes|n))!==0?0:a}function at(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function st(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Ct.p;return t!==0?t:(t=window.event,t===void 0?32:Vv(t.type))}function Mt(t,n){var a=Ct.p;try{return Ct.p=t,n()}finally{Ct.p=a}}var Rt=Math.random().toString(36).slice(2),bt="__reactFiber$"+Rt,Ut="__reactProps$"+Rt,Jt="__reactContainer$"+Rt,ne="__reactEvents$"+Rt,Zt="__reactListeners$"+Rt,be="__reactHandles$"+Rt,Ce="__reactResources$"+Rt,Ye="__reactMarker$"+Rt,Ve="__reactLoad$"+Rt;function me(t){delete t[bt],delete t[Ut],delete t[Zt],delete t[be]}function jt(t){var n;if(n=t[bt])return n;for(var a=t.parentNode;a;){if(n=a[Jt]||a[bt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Mv(t);t!==null;){if(a=t[bt])return a;t=Mv(t)}return n}t=a,a=t.parentNode}return null}function Qe(t){if(t=t[bt]||t[Jt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function xe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function xn(t){var n=t[Ce];return n||(n=t[Ce]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Ye]=!0}function Pn(t){t[Ve]=void 0}var Ca=new Set,Xe={};function rn(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var An=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},tr={};function ta(t){return te.call(tr,t)?!0:te.call(Rn,t)?!1:An.test(t)?tr[t]=!0:(Rn[t]=!0,!1)}var we=!1;function kp(){var t=we;return we=!1,t}function Tl(t,n,a){if(ta(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function bl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ea(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Yp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Xy(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Lc(t){if(!t._valueTracker){var n=Yp(t)?"checked":"value";t._valueTracker=Xy(t,n,""+t[n])}}function qp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Yp(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var ky=/[\n"\\]/g;function di(t){return t.replace(ky,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Oc(t,n,a,s,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Pc(t,ei(t.value)):Pc(t,ei(n)):a!=null?Pc(t,ei(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ei(E):t.removeAttribute("name")}function jp(t,n,a,s,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Lc(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Lc(t)}function Pc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function er(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Wp(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function Zp(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ft(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Lc(t)}function nr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Yy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kp(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Yy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Qp(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",we=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(Kp(t,l,s),we=!0)}else for(var c in n)n.hasOwnProperty(c)&&Kp(t,c,n[c])}function zc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Al(t){return jy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Ic=null;function Bc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ir=null,ar=null;function Jp(t){var n=Qe(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(Oc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ut]||null;if(!l)throw Error(r(90));Oc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&qp(s)}break t;case"textarea":Wp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&er(t,!!a.multiple,n,!1)}}}var Fc=!1;function $p(t,n,a){if(Fc)return t(n,a);Fc=!0;try{var s=t(n);return s}finally{if(Fc=!1,(ir!==null||ar!==null)&&(Au(),ir&&(n=ir,t=ar,ar=ir=null,Jp(n),t)))for(n=0;n<t.length;n++)Jp(t[n])}}function xo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ut]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=!1;if(na)try{var So={};Object.defineProperty(So,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{Hc=!1}var wa=null,Gc=null,Rl=null;function tm(){if(Rl)return Rl;var t,n=Gc,a=n.length,s,l="value"in wa?wa.value:wa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(s=1;s<=m&&n[a-s]===l[c-s];s++);return Rl=l.slice(t,1<s?1-s:void 0)}function Cl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function wl(){return!0}function em(){return!1}function Fn(t){function n(a,s,l,c,m){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?wl:em,this.isPropagationStopped=em,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=Fn(Da),Mo=P({},Da,{view:0,detail:0}),Wy=Fn(Mo),Vc,Xc,Eo,Ul=P({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(Vc=t.screenX-Eo.screenX,Xc=t.screenY-Eo.screenY):Xc=Vc=0,Eo=t),Vc)},movementY:function(t){return"movementY"in t?t.movementY:Xc}}),nm=Fn(Ul),Zy=P({},Ul,{dataTransfer:0}),Ky=Fn(Zy),Qy=P({},Mo,{relatedTarget:0}),kc=Fn(Qy),Jy=P({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),$y=Fn(Jy),tx=P({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ex=Fn(tx),nx=P({},Da,{data:0}),im=Fn(nx),ix={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ax={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=sx[t])?!!n[t]:!1}function Yc(){return rx}var ox=P({},Mo,{key:function(t){if(t.key){var n=ix[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ax[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yc,charCode:function(t){return t.type==="keypress"?Cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),lx=Fn(ox),ux=P({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=Fn(ux),cx=P({},Da,{submitter:0}),fx=Fn(cx),hx=P({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yc}),dx=Fn(hx),px=P({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),mx=Fn(px),gx=P({},Ul,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),_x=Fn(gx),vx=P({},Da,{newState:0,oldState:0,source:0}),yx=Fn(vx),xx=[9,13,27,32],qc=na&&"CompositionEvent"in window,To=null;na&&"documentMode"in document&&(To=document.documentMode);var Sx=na&&"TextEvent"in window&&!To,sm=na&&(!qc||To&&8<To&&11>=To),rm=" ",om=!1;function lm(t,n){switch(t){case"keyup":return xx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function um(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sr=!1;function Mx(t,n){switch(t){case"compositionend":return um(n);case"keypress":return n.which!==32?null:(om=!0,rm);case"textInput":return t=n.data,t===rm&&om?null:t;default:return null}}function Ex(t,n){if(sr)return t==="compositionend"||!qc&&lm(t,n)?(t=tm(),Rl=Gc=wa=null,sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return sm&&n.locale!=="ko"?null:n.data;default:return null}}var Tx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Tx[t.type]:n==="textarea"}function fm(t,n,a,s){ir?ar?ar.push(s):ar=[s]:ir=s,n=Nu(n,"onChange"),0<n.length&&(a=new Dl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var bo=null,Ao=null;function bx(t){J_(t,0)}function Nl(t){var n=xe(t);if(qp(n))return t}function hm(t,n){if(t==="change")return n}var dm=!1;if(na){var jc;if(na){var Wc="oninput"in document;if(!Wc){var pm=document.createElement("div");pm.setAttribute("oninput","return;"),Wc=typeof pm.oninput=="function"}jc=Wc}else jc=!1;dm=jc&&(!document.documentMode||9<document.documentMode)}function mm(){bo&&(bo.detachEvent("onpropertychange",gm),Ao=bo=null)}function gm(t){if(t.propertyName==="value"&&Nl(Ao)){var n=[];fm(n,Ao,t,Bc(t)),$p(bx,n)}}function Ax(t,n,a){t==="focusin"?(mm(),bo=n,Ao=a,bo.attachEvent("onpropertychange",gm)):t==="focusout"&&mm()}function Rx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nl(Ao)}function Cx(t,n){if(t==="click")return Nl(n)}function wx(t,n){if(t==="input"||t==="change")return Nl(n)}function Dx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:Dx;function Ro(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!te.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function Zc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _m(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function vm(t,n){var a=_m(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=_m(a)}}function ym(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ym(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Zc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Zc(t.document)}return n}function Kc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ux=na&&"documentMode"in document&&11>=document.documentMode,rr=null,Qc=null,Co=null,Jc=!1;function Sm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jc||rr==null||rr!==Zc(s)||(s=rr,"selectionStart"in s&&Kc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Co&&Ro(Co,s)||(Co=s,s=Nu(Qc,"onSelect"),0<s.length&&(n=new Dl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=rr)))}function _s(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var or={animationend:_s("Animation","AnimationEnd"),animationiteration:_s("Animation","AnimationIteration"),animationstart:_s("Animation","AnimationStart"),transitionrun:_s("Transition","TransitionRun"),transitionstart:_s("Transition","TransitionStart"),transitioncancel:_s("Transition","TransitionCancel"),transitionend:_s("Transition","TransitionEnd")},$c={},Mm={};na&&(Mm=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function vs(t){if($c[t])return $c[t];if(!or[t])return t;var n=or[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Mm)return $c[t]=n[a];return t}var Em=vs("animationend"),Tm=vs("animationiteration"),bm=vs("animationstart"),Nx=vs("transitionrun"),Lx=vs("transitionstart"),Ox=vs("transitioncancel"),Am=vs("transitionend"),Rm=new Map,tf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tf.push("scrollEnd");function Ti(t,n){Rm.set(t,n),rn(n,[t])}var Px=0;function ia(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ci.identifierPrefix;var a=Px++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Cm(t){if(t==null||typeof t=="string")return t;var n=null,a=Rr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function aa(t,n){return t=Cm(t),n=Cm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ll=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],lr=0,ef=0;function Ol(){for(var t=lr,n=ef=lr=0;n<t;){var a=pi[n];pi[n++]=null;var s=pi[n];pi[n++]=null;var l=pi[n];pi[n++]=null;var c=pi[n];if(pi[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}c!==0&&wm(a,l,c)}}function Pl(t,n,a,s){pi[lr++]=t,pi[lr++]=n,pi[lr++]=a,pi[lr++]=s,ef|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function nf(t,n,a,s){return Pl(t,n,a,s),zl(t)}function ys(t,n){return Pl(t,null,null,n),zl(t)}function wm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-On(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function zl(t){if(50<Ko)throw Ko=0,bu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function zx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,s){return new zx(t,n,a,s)}function af(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Dm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Il(t,n,a,s,l,c){var m=0;if(s=t,typeof s=="function")af(s)&&(m=1);else if(typeof s=="string")m=cM(t,a,ye.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Gt:return t=Yn(31,a,n,l),t.elementType=Gt,t.lanes=c,t;case H:return xs(a.children,l,c,n);case ut:m=8,l|=24;break;case rt:return t=Yn(12,a,n,l|2),t.elementType=rt,t.lanes=c,t;case lt:return t=Yn(13,a,n,l),t.elementType=lt,t.lanes=c,t;case Z:return t=Yn(19,a,n,l),t.elementType=Z,t.lanes=c,t;case ee:case w:return t=l|32,t=Yn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ft:m=10;break t;case ot:m=9;break t;case G:m=11;break t;case xt:m=14;break t;case St:m=16,s=null;break t}m=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Yn(m,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function xs(t,n,a,s){return t=Yn(7,t,s,n),t.lanes=a,t}function sf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function Um(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function rf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Nm=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=Nm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Qt(n)},Nm.set(t,n),n)}return{value:t,source:n,stack:Qt(n)}}var cr=[],fr=0,Bl=null,wo=0,gi=[],_i=0,Ua=null,Ii=1,Bi="";function ra(t,n){cr[fr++]=wo,cr[fr++]=Bl,Bl=t,wo=n}function Lm(t,n,a){gi[_i++]=Ii,gi[_i++]=Bi,gi[_i++]=Ua,Ua=t;var s=Ii;t=Bi;var l=32-On(s)-1;s&=~(1<<l),a+=1;var c=32-On(n)+l;if(30<c){var m=l-l%5;c=(s&(1<<m)-1).toString(32),s>>=m,l-=m,Ii=1<<32-On(n)+l|a<<l|s,Bi=c+t}else Ii=1<<c|a<<l|s,Bi=t}function Fl(t){t.return!==null&&(ra(t,1),Lm(t,1,0))}function of(t){for(;t===Bl;)Bl=cr[--fr],cr[fr]=null,wo=cr[--fr],cr[fr]=null;for(;t===Ua;)Ua=gi[--_i],gi[_i]=null,Bi=gi[--_i],gi[_i]=null,Ii=gi[--_i],gi[_i]=null}function Om(t,n){gi[_i++]=Ii,gi[_i++]=Bi,gi[_i++]=Ua,Ii=n.id,Bi=n.overflow,Ua=t}var Sn=null,qe=null,he=!1,Na=null,vi=!1,lf=Error(r(519));function La(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Do(mi(n,t)),lf}function Pm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[bt]=t,n[Ut]=s,a){case"dialog":_e("cancel",n),_e("close",n);break;case"iframe":case"object":case"embed":_e("load",n);break;case"video":case"audio":for(a=0;a<Jo.length;a++)_e(Jo[a],n);break;case"source":_e("error",n);break;case"img":case"image":case"link":_e("error",n),_e("load",n);break;case"details":_e("toggle",n);break;case"input":_e("invalid",n),jp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":_e("invalid",n);break;case"textarea":_e("invalid",n),Zp(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||nv(n.textContent,a)?(s.popover!=null&&(_e("beforetoggle",n),_e("toggle",n)),s.onScroll!=null&&_e("scroll",n),s.onScrollEnd!=null&&_e("scrollend",n),s.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||La(t,!0)}function Hl(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Sn=Sn.return}}function hr(t){if(t!==Sn)return!1;if(!he)return Hl(t),he=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Bh(t.type,t.memoizedProps)),a=!a),a&&qe&&La(t),Hl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Sv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=Sv(t)}else n===27?(n=qe,Za(t.type)?(t=jh,jh=null,qe=t):qe=n):qe=Sn?xi(t.stateNode.nextSibling):null;return!0}function Ss(){qe=Sn=null,he=!1}function uf(){var t=Na;return t!==null&&(Wn===null?Wn=t:Wn.push.apply(Wn,t),Na=null),t}function Do(t){Na===null?Na=[t]:Na.push(t)}var cf=ae(null),Ms=null,oa=null;function Oa(t,n,a){wt(cf,n._currentValue),n._currentValue=a}function la(t){t._currentValue=cf.current,Kt(cf)}function Gl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function ff(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var L=0;L<n.length;L++)if(E.context===n[L]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Gl(c.return,a,t),s||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),Gl(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),Gl(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Es(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var E=l.type;ni(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===T.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ir):t=[Ir])}l=l.return}return t!==null&&ff(n,t,a,s),n.flags|=262144,t!==null}function Vl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ts(t){Ms=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return zm(Ms,t)}function Xl(t,n){return Ms===null&&Ts(t),zm(t,n)}function zm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},oa===null){if(t===null)throw Error(r(308));oa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else oa=oa.next=n;return a}var Ix=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Bx=o.unstable_scheduleCallback,Fx=o.unstable_NormalPriority,on={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hf(){return{controller:new Ix,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&Bx(Fx,function(){t.controller.abort()})}function Im(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var No=null;function Hx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Lo=null,df=0,bs=0,dr=null;function Gx(t,n){if(Lo===null){var a=Lo=[];df=0,bs=wh(),dr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return df++,n.then(Bm,Bm),n}function Bm(){if(--df===0&&(No=null,Lo!==null)){dr!==null&&(dr.status="fulfilled");var t=Lo;Lo=null,bs=0,dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Vx(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Fm=Tt.S;Tt.S=function(t,n){if(U_=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Gx(t,n),No!==null)for(var a=Ur;a!==null;)Im(a,No),a=a.next;if(a=t.types,a!==null){for(var s=Ur;s!==null;)Im(s,a),s=s.next;if(bs!==0){s=No,s===null&&(s=No=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}Fm!==null&&Fm(t,n)};var As=ae(null);function pf(){var t=As.current;return t!==null?t:ke.pooledCache}function kl(t,n){n===null?wt(As,As.current):wt(As,n.pool)}function Hm(){var t=pf();return t===null?null:{parent:on._currentValue,pool:t}}var pr=Error(r(460)),mf=Error(r(474)),Yl=Error(r(542)),ql={then:function(){}};function Gm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Vm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,km(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,km(t),t}throw Cs=n,pr}}function Rs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cs=a,pr):a}}var Cs=null;function Xm(){if(Cs===null)throw Error(r(459));var t=Cs;return Cs=null,t}function km(t){if(t===pr||t===Yl)throw Error(r(483))}var mr=null,Oo=0;function jl(t){var n=Oo;return Oo+=1,mr===null&&(mr=[]),Vm(mr,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Wl(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Ym(t){function n(Y,I){if(t){var J=Y.deletions;J===null?(Y.deletions=[I],Y.flags|=16):J.push(I)}}function a(Y,I){if(!t)return null;for(;I!==null;)n(Y,I),I=I.sibling;return null}function s(Y){for(var I=new Map;Y!==null;)Y.key===null?I.set(Y.index,Y):I.set(Y.key,Y),Y=Y.sibling;return I}function l(Y,I){return Y=sa(Y,I),Y.index=0,Y.sibling=null,Y}function c(Y,I,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<I?(Y.flags|=2,I):J):(Y.flags|=134217730,I)):(Y.flags|=1048576,I)}function m(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,I,J,dt){return I===null||I.tag!==6?(I=sf(J,Y.mode,dt),I.return=Y,I):(I=l(I,J),I.return=Y,I)}function L(Y,I,J,dt){var Ht=J.type;return Ht===H?(Y=et(Y,I,J.props.children,dt,J.key),Pa(Y,J),Y):I!==null&&(I.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Rs(Ht)===I.type)?(I=l(I,J.props),Pa(I,J),I.return=Y,I):(I=Il(J.type,J.key,J.props,null,Y.mode,dt),Pa(I,J),I.return=Y,I)}function q(Y,I,J,dt){return I===null||I.tag!==4||I.stateNode.containerInfo!==J.containerInfo||I.stateNode.implementation!==J.implementation?(I=rf(J,Y.mode,dt),I.return=Y,I):(I=l(I,J.children||[]),I.return=Y,I)}function et(Y,I,J,dt,Ht){return I===null||I.tag!==7?(I=xs(J,Y.mode,dt,Ht),I.return=Y,I):(I=l(I,J),I.return=Y,I)}function pt(Y,I,J){if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return I=sf(""+I,Y.mode,J),I.return=Y,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case D:return J=Il(I.type,I.key,I.props,null,Y.mode,J),Pa(J,I),J.return=Y,J;case A:return I=rf(I,Y.mode,J),I.return=Y,I;case St:return I=Rs(I),pt(Y,I,J)}if(Ft(I)||ht(I))return I=xs(I,Y.mode,J,null),I.return=Y,I;if(typeof I.then=="function")return pt(Y,jl(I),J);if(I.$$typeof===ft)return pt(Y,Xl(Y,I),J);Wl(Y,I)}return null}function k(Y,I,J,dt){var Ht=I!==null?I.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:E(Y,I,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ht?L(Y,I,J,dt):null;case A:return J.key===Ht?q(Y,I,J,dt):null;case St:return J=Rs(J),k(Y,I,J,dt)}if(Ft(J)||ht(J))return Ht!==null?null:et(Y,I,J,dt,null);if(typeof J.then=="function")return k(Y,I,jl(J),dt);if(J.$$typeof===ft)return k(Y,I,Xl(Y,J),dt);Wl(Y,J)}return null}function $(Y,I,J,dt,Ht){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Y=Y.get(J)||null,E(I,Y,""+dt,Ht);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return Y=Y.get(dt.key===null?J:dt.key)||null,L(I,Y,dt,Ht);case A:return Y=Y.get(dt.key===null?J:dt.key)||null,q(I,Y,dt,Ht);case St:return dt=Rs(dt),$(Y,I,J,dt,Ht)}if(Ft(dt)||ht(dt))return Y=Y.get(J)||null,et(I,Y,dt,Ht,null);if(typeof dt.then=="function")return $(Y,I,J,jl(dt),Ht);if(dt.$$typeof===ft)return $(Y,I,J,Xl(I,dt),Ht);Wl(I,dt)}return null}function Dt(Y,I,J,dt){for(var Ht=null,Me=null,Wt=I,$t=I=0,cn=null;Wt!==null&&$t<J.length;$t++){Wt.index>$t?(cn=Wt,Wt=null):cn=Wt.sibling;var Re=k(Y,Wt,J[$t],dt);if(Re===null){Wt===null&&(Wt=cn);break}t&&Wt&&Re.alternate===null&&n(Y,Wt),I=c(Re,I,$t),Me===null?Ht=Re:Me.sibling=Re,Me=Re,Wt=cn}if($t===J.length)return a(Y,Wt),he&&ra(Y,$t),Ht;if(Wt===null){for(;$t<J.length;$t++)Wt=pt(Y,J[$t],dt),Wt!==null&&(I=c(Wt,I,$t),Me===null?Ht=Wt:Me.sibling=Wt,Me=Wt);return he&&ra(Y,$t),Ht}for(Wt=s(Wt);$t<J.length;$t++)cn=$(Wt,Y,$t,J[$t],dt),cn!==null&&(t&&(Re=cn.alternate,Re!==null&&Wt.delete(Re.key===null?$t:Re.key)),I=c(cn,I,$t),Me===null?Ht=cn:Me.sibling=cn,Me=cn);return t&&Wt.forEach(function(ts){return n(Y,ts)}),he&&ra(Y,$t),Ht}function kt(Y,I,J,dt){if(J==null)throw Error(r(151));for(var Ht=null,Me=null,Wt=I,$t=I=0,cn=null,Re=J.next();Wt!==null&&!Re.done;$t++,Re=J.next()){Wt.index>$t?(cn=Wt,Wt=null):cn=Wt.sibling;var ts=k(Y,Wt,Re.value,dt);if(ts===null){Wt===null&&(Wt=cn);break}t&&Wt&&ts.alternate===null&&n(Y,Wt),I=c(ts,I,$t),Me===null?Ht=ts:Me.sibling=ts,Me=ts,Wt=cn}if(Re.done)return a(Y,Wt),he&&ra(Y,$t),Ht;if(Wt===null){for(;!Re.done;$t++,Re=J.next())Re=pt(Y,Re.value,dt),Re!==null&&(I=c(Re,I,$t),Me===null?Ht=Re:Me.sibling=Re,Me=Re);return he&&ra(Y,$t),Ht}for(Wt=s(Wt);!Re.done;$t++,Re=J.next())Re=$(Wt,Y,$t,Re.value,dt),Re!==null&&(t&&(cn=Re.alternate,cn!==null&&Wt.delete(cn.key===null?$t:cn.key)),I=c(Re,I,$t),Me===null?Ht=Re:Me.sibling=Re,Me=Re);return t&&Wt.forEach(function(MM){return n(Y,MM)}),he&&ra(Y,$t),Ht}function le(Y,I,J,dt){if(typeof J=="object"&&J!==null&&J.type===H&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ht=J.key;I!==null;){if(I.key===Ht){if(Ht=J.type,Ht===H){if(I.tag===7){a(Y,I.sibling),dt=l(I,J.props.children),Pa(dt,J),dt.return=Y,Y=dt;break t}}else if(I.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Rs(Ht)===I.type){a(Y,I.sibling),dt=l(I,J.props),Pa(dt,J),dt.return=Y,Y=dt;break t}a(Y,I);break}else n(Y,I);I=I.sibling}J.type===H?(dt=xs(J.props.children,Y.mode,dt,J.key),Pa(dt,J),dt.return=Y,Y=dt):(dt=Il(J.type,J.key,J.props,null,Y.mode,dt),Pa(dt,J),dt.return=Y,Y=dt)}return m(Y);case A:t:{for(Ht=J.key;I!==null;){if(I.key===Ht)if(I.tag===4&&I.stateNode.containerInfo===J.containerInfo&&I.stateNode.implementation===J.implementation){a(Y,I.sibling),dt=l(I,J.children||[]),dt.return=Y,Y=dt;break t}else{a(Y,I);break}else n(Y,I);I=I.sibling}dt=rf(J,Y.mode,dt),dt.return=Y,Y=dt}return m(Y);case St:return J=Rs(J),le(Y,I,J,dt)}if(Ft(J))return Dt(Y,I,J,dt);if(ht(J)){if(Ht=ht(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),kt(Y,I,J,dt)}if(typeof J.then=="function")return le(Y,I,jl(J),dt);if(J.$$typeof===ft)return le(Y,I,Xl(Y,J),dt);Wl(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,I!==null&&I.tag===6?(a(Y,I.sibling),dt=l(I,J),dt.return=Y,Y=dt):(a(Y,I),dt=sf(J,Y.mode,dt),dt.return=Y,Y=dt),m(Y)):a(Y,I)}return function(Y,I,J,dt){try{Oo=0;var Ht=le(Y,I,J,dt);return mr=null,Ht}catch(Wt){if(Wt===pr||Wt===Yl)throw Wt;var Me=Yn(29,Wt,null,Y.mode);return Me.lanes=dt,Me.return=Y,Me}finally{}}}var ws=Ym(!0),qm=Ym(!1),za=!1;function gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _f(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ne&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=zl(t),wm(t,null,a),n}return Pl(t,s,n,a),zl(t)}function Po(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}function vf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var yf=!1;function zo(){if(yf){var t=dr;if(t!==null)throw t}}function Io(t,n,a,s){yf=!1;var l=t.updateQueue;za=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var L=E,q=L.next;L.next=null,m===null?c=q:m.next=q,m=L;var et=t.alternate;et!==null&&(et=et.updateQueue,E=et.lastBaseUpdate,E!==m&&(E===null?et.firstBaseUpdate=q:E.next=q,et.lastBaseUpdate=L))}if(c!==null){var pt=l.baseState;m=0,et=q=L=null,E=c;do{var k=E.lane&-536870913,$=k!==E.lane;if($?(Se&k)===k:(s&k)===k){k!==0&&k===bs&&(yf=!0),et!==null&&(et=et.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Dt=t,kt=E;k=n;var le=a;switch(kt.tag){case 1:if(Dt=kt.payload,typeof Dt=="function"){pt=Dt.call(le,pt,k);break t}pt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=kt.payload,k=typeof Dt=="function"?Dt.call(le,pt,k):Dt,k==null)break t;pt=P({},pt,k);break t;case 2:za=!0}}k=E.callback,k!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[k]:$.push(k))}else $={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},et===null?(q=et=$,L=pt):et=et.next=$,m|=k;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;$=E,E=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);et===null&&(L=pt),l.baseState=L,l.firstBaseUpdate=q,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Ya|=m,t.lanes=m,t.memoizedState=pt}}function jm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Wm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)jm(a[t],n)}var Fa=ae(null),Zl=ae(0);function Zm(t,n){t=da,wt(Zl,t),wt(Fa,n),da=t|n.baseLanes}function xf(){wt(Zl,da),wt(Fa,Fa.current)}function Sf(){da=Zl.current,Kt(Fa),Kt(Zl)}var wn=ae(null),zn=null;function Ha(t){var n=t.alternate;wt(Dn,Dn.current&1),wt(wn,t),zn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(zn=t)}function Mf(t){wt(Dn,Dn.current),wt(wn,t),zn===null&&(zn=t)}function Km(t){t.tag===22?(wt(Dn,Dn.current),wt(wn,t),zn===null&&(zn=t)):Ga()}function Ga(){wt(Dn,Dn.current),wt(wn,wn.current)}function ii(t){Kt(wn),zn===t&&(zn=null),Kt(Dn)}var Dn=ae(0);function Bo(t,n){wt(wn,wn.current),wt(Dn,n)}function Ef(t){Kt(Dn),Kt(wn),zn===t&&(zn=null)}function Kl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yh(a)||qh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ua=0,oe=null,Fe=null,ln=null,Ql=!1,gr=!1,Ds=!1,Jl=0,Fo=0,_r=null,Xx=0;function en(){throw Error(r(321))}function Tf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function bf(t,n,a,s,l,c){return ua=c,oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?Lg:Og,Ds=!1,c=a(s,l),Ds=!1,gr&&(c=Jm(n,a,s,l)),Qm(t),c}function Qm(t){Tt.H=su;var n=Fe!==null&&Fe.next!==null;if(ua=0,ln=Fe=oe=null,Ql=!1,Fo=0,_r=null,n)throw Error(r(300));t===null||un||(t=t.dependencies,t!==null&&Vl(t)&&(un=!0))}function Jm(t,n,a,s){oe=t;var l=0;do{if(gr&&(_r=null),Fo=0,gr=!1,25<=l)throw Error(r(301));if(l+=1,ln=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=Qx,c=n(a,s)}while(gr);return c}function kx(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Ho(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(oe.flags|=1024),n}function Af(){var t=Jl!==0;return Jl=0,t}function Rf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Cf(t){if(Ql){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ql=!1}ua=0,ln=Fe=oe=null,gr=!1,Fo=Jl=0,_r=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?oe.memoizedState=ln=t:ln=ln.next=t,ln}function sn(){if(Fe===null){var t=oe.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=ln===null?oe.memoizedState:ln.next;if(n!==null)ln=n,Fe=t;else{if(t===null)throw oe.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},ln===null?oe.memoizedState=ln=t:ln=ln.next=t}return ln}function $l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ho(t){var n=Fo;return Fo+=1,_r===null&&(_r=[]),t=Vm(_r,t,n),n=oe,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?Lg:Og),t}function tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ho(t);if(t.$$typeof===W)return;if(t.$$typeof===ft)return Cn(t)}throw Error(r(438,String(t)))}function wf(t){var n=null,a=oe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=oe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=$l(),oe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Ee;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function eu(t){var n=sn();return Df(n,Fe,t)}function Df(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=m=null,L=null,q=n,et=!1;do{var pt=q.lane&-536870913;if(pt!==q.lane?(Se&pt)===pt:(ua&pt)===pt){var k=q.revertLane;if(k===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null}),pt===bs&&(et=!0);else if((ua&k)===k){q=q.next,k===bs&&(et=!0);continue}else pt={lane:0,revertLane:q.revertLane,gesture:null,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null},L===null?(E=L=pt,m=c):L=L.next=pt,oe.lanes|=k,Ya|=k;pt=q.action,Ds&&a(c,pt),c=q.hasEagerState?q.eagerState:a(c,pt)}else k={lane:pt,revertLane:q.revertLane,gesture:q.gesture,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null},L===null?(E=L=k,m=c):L=L.next=k,oe.lanes|=pt,Ya|=pt;q=q.next}while(q!==null&&q!==n);if(L===null?m=c:L.next=E,!ni(c,t.memoizedState)&&(un=!0,et&&(a=dr,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=L,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Uf(t){var n=sn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ni(c,n.memoizedState)||(un=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function $m(t,n,a){var s=oe,l=sn(),c=he;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var m=!ni((Fe||l).memoizedState,a);if(m&&(l.memoizedState=a,un=!0),l=l.queue,Of(ng.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||ln!==null&&(ln.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},eg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,ke===null)throw Error(r(349));c||(ua&127)!==0||tg(s,n,a)}return a}function tg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=oe.updateQueue,n===null?(n=$l(),oe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function eg(t,n,a,s){n.value=a,n.getSnapshot=s,ig(n)&&ag(t)}function ng(t,n,a){return a(function(){ig(n)&&ag(t)})}function ig(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function ag(t){var n=ys(t,2);n!==null&&Zn(n,t,2)}function Nf(t){var n=Hn();if(typeof t=="function"){var a=t;if(t=a(),Ds){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function sg(t,n,a,s){return t.baseState=a,Df(t,Fe,typeof s=="function"?s:ca)}function Yx(t,n,a,s,l){if(au(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Tt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,rg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function rg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Tt.T,m={};m.types=c!==null?c.types:null,Tt.T=m;try{var E=a(l,s),L=Tt.S;L!==null&&L(m,E),og(t,n,E)}catch(q){Lf(t,n,q)}finally{c!==null&&m.types!==null&&(c.types=m.types),Tt.T=c}}else try{c=a(l,s),og(t,n,c)}catch(q){Lf(t,n,q)}}function og(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){lg(t,n,s)},function(s){return Lf(t,n,s)}):lg(t,n,a)}function lg(t,n,a){n.status="fulfilled",n.value=a,ug(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,rg(t,a)))}function Lf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,ug(n),n=n.next;while(n!==s)}t.action=null}function ug(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function cg(t,n){return n}function fg(t,n){if(he){var a=ke.formState;if(a!==null){t:{var s=oe;if(he){if(qe){e:{for(var l=qe,c=vi;l.nodeType!==8;){if(!c){l=null;break e}if(l=xi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){qe=xi(l.nextSibling),s=l.data==="F!";break t}}La(s)}s=!1}s&&(n=a[0])}}return a=Hn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cg,lastRenderedState:n},a.queue=s,a=Dg.bind(null,oe,s),s.dispatch=a,s=Nf(!1),c=Ff.bind(null,oe,!1,s.queue),s=Hn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=Yx.bind(null,oe,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function hg(t){var n=sn();return dg(n,Fe,t)}function dg(t,n,a){if(n=Df(t,n,cg)[0],t=eu(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Ho(n)}catch(m){throw m===pr?Yl:m}else s=n;n=sn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(oe.flags|=2048,vr(9,{destroy:void 0},qx.bind(null,l,a),null)),[s,c,t]}function qx(t,n){t.action=n}function pg(t){var n=sn(),a=Fe;if(a!==null)return dg(n,a,t);sn(),n=n.memoizedState,a=sn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function vr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=oe.updateQueue,n===null&&(n=$l(),oe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function mg(){return sn().memoizedState}function nu(t,n,a,s){var l=Hn();oe.flags|=t,l.memoizedState=vr(1|n,{destroy:void 0},a,s===void 0?null:s)}function iu(t,n,a,s){var l=sn();s=s===void 0?null:s;var c=l.memoizedState.inst;Fe!==null&&s!==null&&Tf(s,Fe.memoizedState.deps)?l.memoizedState=vr(n,c,a,s):(oe.flags|=t,l.memoizedState=vr(1|n,c,a,s))}function gg(t,n){nu(8390656,8,t,n)}function Of(t,n){iu(2048,8,t,n)}function jx(t){oe.flags|=4;var n=oe.updateQueue;if(n===null)n=$l(),oe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function _g(t){var n=sn().memoizedState;return jx({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function vg(t,n){return iu(4,2,t,n)}function yg(t,n){return iu(4,4,t,n)}function xg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sg(t,n,a){a=a!=null?a.concat([t]):null,iu(4,4,xg.bind(null,n,t),a)}function Pf(){}function Mg(t,n){var a=sn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Tf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Eg(t,n){var a=sn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Tf(n,s[1]))return s[0];if(s=t(),Ds){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s}function zf(t,n,a){return a===void 0||(ua&1073741824)!==0&&(Se&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=L_(),oe.lanes|=t,Ya|=t,a)}function Tg(t,n,a,s){return ni(a,n)?a:Fa.current!==null?(t=zf(t,a,s),ni(t,n)||(un=!0),t):(ua&106)===0||(ua&1073741824)!==0&&(Se&261930)===0?(un=!0,t.memoizedState=a):(t=L_(),oe.lanes|=t,Ya|=t,n)}function bg(t,n,a,s,l){var c=Ct.p;Ct.p=c!==0&&8>c?c:8;var m=Tt.T,E={};E.types=m!==null?m.types:null,Tt.T=E,Ff(t,!1,n,a);try{var L=l(),q=Tt.S;if(q!==null&&q(E,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var et=Vx(L,s);Go(t,n,et,oi(t))}else Go(t,n,s,oi(t))}catch(pt){Go(t,n,{then:function(){},status:"rejected",reason:pt},oi())}finally{Ct.p=c,m!==null&&E.types!==null&&(m.types=E.types),Tt.T=m}}function Wx(){}function If(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Ag(t).queue;bg(t,l,n,Ue,a===null?Wx:function(){return Rg(t),a(s)})}function Ag(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Ue,baseState:Ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:Ue},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Rg(t){var n=Ag(t);n.next===null&&(n=t.alternate.memoizedState),Go(t,n.next.queue,{},oi())}function Bf(){return Cn(Ir)}function Cg(){return sn().memoizedState}function wg(){return sn().memoizedState}function Zx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Ia(a);var s=Ba(n,t,a);s!==null&&(Zn(s,n,a),Po(s,n,a)),n={cache:hf()},t.payload=n;return}n=n.return}}function Kx(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},au(t)?Ug(n,a):(a=nf(t,n,a,s),a!==null&&(Zn(a,t,s),Ng(a,n,s)))}function Dg(t,n,a){var s=oi();Go(t,n,a,s)}function Go(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(au(t))Ug(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,E=c(m,a);if(l.hasEagerState=!0,l.eagerState=E,ni(E,m))return Pl(t,n,l,0),ke===null&&Ol(),!1}catch{}finally{}if(a=nf(t,n,l,s),a!==null)return Zn(a,t,s),Ng(a,n,s),!0}return!1}function Ff(t,n,a,s){if(s={lane:2,revertLane:wh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},au(t)){if(n)throw Error(r(479))}else n=nf(t,a,s,2),n!==null&&Zn(n,t,2)}function au(t){var n=t.alternate;return t===oe||n!==null&&n===oe}function Ug(t,n){gr=Ql=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Ng(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}var su={readContext:Cn,use:tu,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},Lg={readContext:Cn,use:tu,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:gg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,nu(4194308,4,xg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return nu(4194308,4,t,n)},useInsertionEffect:function(t,n){nu(4,2,t,n)},useMemo:function(t,n){var a=Hn();n=n===void 0?null:n;var s=t();if(Ds){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Hn();if(a!==void 0){var l=a(n);if(Ds){yn(!0);try{a(n)}finally{yn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Kx.bind(null,oe,t),[s.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=Nf(t);var n=t.queue,a=Dg.bind(null,oe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Pf,useDeferredValue:function(t,n){var a=Hn();return zf(a,t,n)},useTransition:function(){var t=Nf(!1);return t=bg.bind(null,oe,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=oe,l=Hn();if(he){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),ke===null)throw Error(r(349));(Se&127)!==0||tg(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,gg(ng.bind(null,s,c,t),[t]),s.flags|=2048,vr(9,{destroy:void 0},eg.bind(null,s,c,a,n),null),a},useId:function(){var t=Hn(),n=ke.identifierPrefix;if(he){var a=Bi,s=Ii;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Jl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Xx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Bf,useFormState:fg,useActionState:fg,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ff.bind(null,oe,!0,a),a.dispatch=n,[t,n]},useMemoCache:wf,useCacheRefresh:function(){return Hn().memoizedState=Zx.bind(null,oe)},useEffectEvent:function(t){var n=Hn(),a={impl:t};return n.memoizedState=a,function(){if((Ne&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Og={readContext:Cn,use:tu,useCallback:Mg,useContext:Cn,useEffect:Of,useImperativeHandle:Sg,useInsertionEffect:vg,useLayoutEffect:yg,useMemo:Eg,useReducer:eu,useRef:mg,useState:function(){return eu(ca)},useDebugValue:Pf,useDeferredValue:function(t,n){var a=sn();return Tg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=eu(ca)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Ho(t),n]},useSyncExternalStore:$m,useId:Cg,useHostTransitionStatus:Bf,useFormState:hg,useActionState:hg,useOptimistic:function(t,n){var a=sn();return sg(a,Fe,t,n)},useMemoCache:wf,useCacheRefresh:wg,useEffectEvent:_g},Qx={readContext:Cn,use:tu,useCallback:Mg,useContext:Cn,useEffect:Of,useImperativeHandle:Sg,useInsertionEffect:vg,useLayoutEffect:yg,useMemo:Eg,useReducer:Uf,useRef:mg,useState:function(){return Uf(ca)},useDebugValue:Pf,useDeferredValue:function(t,n){var a=sn();return Fe===null?zf(a,t,n):Tg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Uf(ca)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Ho(t),n]},useSyncExternalStore:$m,useId:Cg,useHostTransitionStatus:Bf,useFormState:pg,useActionState:pg,useOptimistic:function(t,n){var a=sn();return Fe!==null?sg(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:wf,useCacheRefresh:wg,useEffectEvent:_g};function Hf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Gf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Ia(s);l.payload=n,a!=null&&(l.callback=a),n=Ba(t,l,s),n!==null&&(Zn(n,t,s),Po(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Ia(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ba(t,l,s),n!==null&&(Zn(n,t,s),Po(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=Ia(a);s.tag=2,n!=null&&(s.callback=n),n=Ba(t,s,a),n!==null&&(Zn(n,t,a),Po(n,t,a))}};function Pg(t,n,a,s,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,m):n.prototype&&n.prototype.isPureReactComponent?!Ro(a,s)||!Ro(l,c):!0}function zg(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Gf.enqueueReplaceState(n,n.state,null)}function Us(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Ig(t){Ll(t)}function Bg(t){console.error(t)}function Fg(t){Ll(t)}function ru(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Hg(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Vf(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){ru(t,n)},a}function Gg(t){return t=Ia(t),t.tag=3,t}function Vg(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Hg(n,a,s)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Hg(n,a,s),typeof l!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function Jx(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Es(n,a,l,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Ru():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===ql?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ah(t,s,l)),!1;case 22:return a.flags|=65536,s===ql?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ah(t,s,l)),!1}throw Error(r(435,a.tag))}return Ah(t,s,l),Ru(),!1}if(he)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==lf&&(t=Error(r(422),{cause:s}),Do(mi(t,a)))):(s!==lf&&(n=Error(r(423),{cause:s}),Do(mi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=mi(s,a),l=Vf(t.stateNode,s,l),vf(t,l),nn!==4&&(nn=2)),!1;var c=Error(r(520),{cause:s});if(c=mi(c,a),Zo===null?Zo=[c]:Zo.push(c),nn!==4&&(nn=2),n===null)return!0;s=mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Vf(a.stateNode,s,t),vf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(qa===null||!qa.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Gg(l),Vg(l,t,a,s),vf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Xf=Error(r(461)),un=!1;function pn(t,n,a,s){n.child=t===null?qm(n,null,a,s):ws(n,t.child,a,s)}function Xg(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var m={};for(var E in s)E!=="ref"&&(m[E]=s[E])}else m=s;return Ts(n),s=bf(t,n,a,m,c,l),E=Af(),t!==null&&!un?(Rf(t,n,l),fa(t,n,l)):(he&&E&&Fl(n),n.flags|=1,pn(t,n,s,l),n.child)}function kg(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!af(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Yg(t,n,c,s,l)):(t=Il(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Qf(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Ro,a(m,s)&&t.ref===n.ref)return fa(t,n,l)}return n.flags|=1,t=sa(c,s),t.ref=n.ref,t.return=n,n.child=t}function Yg(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Ro(c,s)&&t.ref===n.ref)if(un=!1,n.pendingProps=s=c,Qf(t,l))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,fa(t,n,l)}return kf(t,n,a,s,l)}function qg(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return jg(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&kl(n,c!==null?c.cachePool:null),c!==null?Zm(n,c):xf(),Km(n);else return s=n.lanes=536870912,jg(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(kl(n,c.cachePool),Zm(n,c),Ga(),n.memoizedState=null):(t!==null&&kl(n,null),xf(),Ga());return pn(t,n,l,a),n.child}function Vo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function jg(t,n,a,s,l){var c=pf();return c=c===null?null:{parent:on._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&kl(n,null),xf(),Km(n),t!==null&&Es(t,n,s,!0),n.childLanes=l,null}function ou(t,n){return n=lu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Wg(t,n,a){return ws(n,t.child,null,a),t=ou(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function $x(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(he){if(s.mode==="hidden")return t=ou(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Vo(null,t);if(Mf(n),(t=qe)?(t=xv(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Um(t),a.return=n,n.child=a,Sn=n,qe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return ou(n,s)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(Mf(n),l)if(n.flags&256)n.flags&=-257,n=Wg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(un||Es(t,n,a,!1),l=(a&t.childLanes)!==0,un||l){if(Fa.current===null){if(s=ke,s!==null&&(m=j(s,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,ys(t,m),Zn(s,t,m),Xf;Ru()}n=Wg(t,n,a)}else t=c.treeContext,qe=xi(m.nextSibling),Sn=n,he=!0,Na=null,vi=!1,t!==null&&Om(n,t),n=ou(n,s),n.flags|=134221824;return n}return t=sa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function kf(t,n,a,s,l){return Ts(n),a=bf(t,n,a,s,void 0,l),s=Af(),t!==null&&!un?(Rf(t,n,l),fa(t,n,l)):(he&&s&&Fl(n),n.flags|=1,pn(t,n,a,l),n.child)}function Zg(t,n,a,s,l,c){return Ts(n),n.updateQueue=null,a=Jm(n,s,a,l),Qm(t),s=Af(),t!==null&&!un?(Rf(t,n,c),fa(t,n,c)):(he&&s&&Fl(n),n.flags|=1,pn(t,n,a,c),n.child)}function Kg(t,n,a,s,l){if(Ts(n),n.stateNode===null){var c=ur,m=a.contextType;typeof m=="object"&&m!==null&&(c=Cn(m)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Gf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},gf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?Cn(m):ur,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(Hf(n,a,m,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&Gf.enqueueReplaceState(c,c.state,null),Io(n,s,c,l),zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,L=Us(a,E);c.props=L;var q=c.context,et=a.contextType;m=ur,typeof et=="object"&&et!==null&&(m=Cn(et));var pt=a.getDerivedStateFromProps;et=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||q!==m)&&zg(n,c,s,m),za=!1;var k=n.memoizedState;c.state=k,Io(n,s,c,l),zo(),q=n.memoizedState,E||k!==q||za?(typeof pt=="function"&&(Hf(n,a,pt,s),q=n.memoizedState),(L=za||Pg(n,a,L,s,k,q,m))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=q),c.props=s,c.state=q,c.context=m,s=L):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,_f(t,n),m=n.memoizedProps,et=Us(a,m),c.props=et,pt=n.pendingProps,k=c.context,q=a.contextType,L=ur,typeof q=="object"&&q!==null&&(L=Cn(q)),E=a.getDerivedStateFromProps,(q=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==pt||k!==L)&&zg(n,c,s,L),za=!1,k=n.memoizedState,c.state=k,Io(n,s,c,l),zo();var $=n.memoizedState;m!==pt||k!==$||za||t!==null&&t.dependencies!==null&&Vl(t.dependencies)?(typeof E=="function"&&(Hf(n,a,E,s),$=n.memoizedState),(et=za||Pg(n,a,et,s,k,$,L)||t!==null&&t.dependencies!==null&&Vl(t.dependencies))?(q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,$,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,$,L)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=$),c.props=s,c.state=$,c.context=L,s=et):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,yr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=ws(n,t.child,null,l),n.child=ws(n,null,a,l)):pn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=fa(t,n,l),t}function Qg(t,n,a,s){return Ss(),n.flags|=256,pn(t,n,a,s),n.child}var Yf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qf(t){return{baseLanes:t,cachePool:Hm()}}function jf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function Jg(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(he){if(l?Ha(n):Ga(),(t=qe)?(t=xv(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Um(t),a.return=n,n.child=a,Sn=n,qe=null)):t=null,t===null)throw La(n);return qh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Ga(),l=n.mode,c=lu({mode:"hidden",children:c},l),s=xs(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=qf(a),s.childLanes=jf(t,m,a),n.memoizedState=Yf,Vo(null,s)):(Ha(n),Wf(n,c))}var E=t.memoizedState;if(E!==null){var L=E.dehydrated;if(L!==null)return tS(t,n,c,m,s,L,E,a)}return l?(Ga(),l=s.fallback,c=n.mode,E=t.child,L=E.sibling,s=sa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,L!==null?l=sa(L,l):(l=xs(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Vo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=qf(a):(c=l.cachePool,c!==null?(E=on._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Hm(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=jf(t,m,a),n.memoizedState=Yf,Vo(t.child,s)):(Ha(n),a=t.child,t=a.sibling,a=sa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function Wf(t,n){return n=lu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function lu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function uu(t,n,a){return ws(n,t.child,null,a),t=Wf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function tS(t,n,a,s,l,c,m,E){if(a)return n.flags&256?(Ha(n),n.flags&=-257,uu(t,n,E)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),c=l.fallback,m=n.mode,l=lu({mode:"visible",children:l.children},m),c=xs(c,m,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,ws(n,t.child,null,E),l=n.child,l.memoizedState=qf(E),l.childLanes=jf(t,s,E),n.memoizedState=Yf,Vo(null,l));if(Ha(n),qh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var L=s.dgst;return s=L,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Do({value:l,source:null,stack:null})),uu(t,n,E)}if(un||Es(t,n,E,!1),s=(E&t.childLanes)!==0,un||s){if(Fa.current!==null)return uu(t,n,E);if(s=ke,s!==null&&(l=j(s,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,ys(t,l),Zn(s,t,l),Xf;return Yh(c)||Ru(),uu(t,n,E)}return Yh(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,qe=xi(c.nextSibling),Sn=n,he=!0,Na=null,vi=!1,t!==null&&Om(n,t),n=Wf(n,l.children),n.flags|=134221824,n)}function $g(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Gl(t.return,n,a)}function t_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Kl(a)===null&&(n=t),t=t.sibling}return n}function cu(t,n,a,s,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function Zf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Kf(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var m=Dn.current;if(n.flags&128)return Bo(n,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,n.flags|=128):m&=1,Bo(n,m),l==="backwards"&&t!==null?(Zf(t),pn(t,n,s,a),Zf(t)):pn(t,n,s,a),s=he?wo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$g(t,a,n);else if(t.tag===19)$g(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=t_(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Zf(n)),cu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Kl(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}cu(n,!0,a,null,c,s);break;case"together":cu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=t_(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),cu(n,!1,l,a,c,s)}return n.child}function e_(t,n,a){var s=n.pendingProps;return Oa(n,n.type,s.value),pn(t,n,s.children,a),n.child}function fa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Es(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Qf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Vl(t)))}function eS(t,n,a){switch(n.tag){case 3:tt(n,n.stateNode.containerInfo),Oa(n,on,t.memoizedState.cache),Ss();break;case 27:case 5:yt(n);break;case 4:tt(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Mf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ha(n),n.flags|=128,null;s=Es(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?Jg(t,n,a):(Ha(n),t=fa(t,n,a),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return Kf(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Es(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return Kf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Bo(n,Dn.current),s)break;return null;case 22:return n.lanes=0,qg(t,n,a,n.pendingProps);case 24:Oa(n,on,t.memoizedState.cache)}return fa(t,n,a)}function n_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!Qf(t,a)&&(n.flags&128)===0)return un=!1,eS(t,n,a);un=(t.flags&131072)!==0}else un=!1,he&&(n.flags&1048576)!==0&&Lm(n,wo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Rs(n.elementType),n.type=t,typeof t=="function")af(t)?(s=Us(t,s),n.tag=1,n=Kg(null,n,t,s,a)):(n.tag=0,n=kf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===G){n.tag=11,n=Xg(null,n,t,s,a);break t}else if(l===xt){n.tag=14,n=kg(null,n,t,s,a);break t}else if(l===ft){n.tag=10,n.type=t,n=e_(null,n,a);break t}}throw n=Nt(t)||t,Error(r(306,n,""))}}return n;case 0:return kf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Us(s,n.pendingProps),Kg(t,n,s,l,a);case 3:t:{if(tt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,_f(t,n),Io(n,s,null,a);var m=n.memoizedState;if(s=m.cache,Oa(n,on,s),s!==c.cache&&ff(n,[on],a,!0),zo(),s=m.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Qg(t,n,s,a);break t}else if(s!==l){l=mi(Error(r(424)),n),Do(l),n=Qg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=xi(t.firstChild),Sn=n,he=!0,Na=null,vi=!0,a=qm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ss(),s===l){n=fa(t,n,a);break t}pn(t,n,s,a)}n=n.child}return n;case 26:return yr(t,n),t===null?(a=Rv(n.type,null,n.pendingProps,null))?n.memoizedState=a:he||(n.stateNode=rv(n.type,n.pendingProps,U.current,n)):n.memoizedState=Rv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&he&&(s=n.stateNode=Ev(n.type,n.pendingProps,U.current),Sn=n,vi=!0,l=qe,Za(n.type)?(jh=l,qe=xi(s.firstChild)):qe=l),pn(t,n,n.pendingProps.children,a),yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&he&&((l=s=qe)&&(s=ZS(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,Sn=n,qe=xi(s.firstChild),vi=!1,l=!0):l=!1),l||La(n)),yt(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,s=c.children,Bh(l,c)?s=null:m!==null&&Bh(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=bf(t,n,kx,null,null,a),Ir._currentValue=l),yr(t,n),pn(t,n,s,a),n.child;case 6:return t===null&&he&&((t=a=qe)&&(a=KS(a,n.pendingProps,vi),a!==null?(n.stateNode=a,Sn=n,qe=null,t=!0):t=!1),t||La(n)),null;case 13:return Jg(t,n,a);case 4:return tt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=ws(n,null,s,a):pn(t,n,s,a),n.child;case 11:return Xg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,yr(t,n),pn(t,n,s,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return e_(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ts(n),l=Cn(l),s=s(l),n.flags|=1,pn(t,n,s,a),n.child;case 14:return kg(t,n,n.type,n.pendingProps,a);case 15:return Yg(t,n,n.type,n.pendingProps,a);case 19:return Kf(t,n,a);case 31:return $x(t,n,a);case 22:return qg(t,n,a,n.pendingProps);case 24:return Ts(n),s=Cn(on),t===null?(l=pf(),l===null&&(l=ke,c=hf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},gf(n),Oa(n,on,l)):((t.lanes&a)!==0&&(_f(t,n),Io(n,null,null,a),zo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Oa(n,on,s)):(s=c.cache,Oa(n,on,s),s!==l.cache&&ff(n,[on],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:he&&Fl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:yr(t,n),pn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ha(t){t.flags|=4}function Jf(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?Uv(n,s):Uv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(I_())t.flags|=8192;else throw Cs=ql,mf}else t.flags&=-16777217}function i_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Nv(n))if(I_())t.flags|=8192;else throw Cs=ql,mf}function fu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ml():536870912,t.lanes|=n,Tr|=n)}function Xo(t,n){if(!he)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function nS(t,n,a){var s=n.pendingProps;switch(of(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),la(on),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hr(n)?ha(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uf())),je(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ha(n),c!==null?(je(n),i_(n,c)):(je(n),Jf(n,l,null,s,a))):c?c!==t.memoizedState?(ha(n),je(n),i_(n,c)):(je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ha(n),je(n),Jf(n,l,t,s,a)),null;case 27:if(mt(n),a=U.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ha(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),n.subtreeFlags&=-33554433,null}t=ye.current,hr(n)?Pm(n):(t=Ev(l,s,a),n.stateNode=t,ha(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ha(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),n.subtreeFlags&=-33554433,null}if(c=ye.current,hr(n))Pm(n);else{var m=tl(U.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}c[bt]=n,c[Ut]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(Nn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ha(n)}}return je(n),n.subtreeFlags&=-33554433,Jf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ha(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=U.current,hr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[bt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||nv(t.nodeValue,a)),t||La(n,!0)}else t=tl(t).createTextNode(s),t[bt]=n,n.stateNode=t}return je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=hr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[bt]=n}else Ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),t=!1}else a=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=hr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[bt]=n}else Ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),l=!1}else l=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),fu(n,n.updateQueue),je(n),null);case 4:return _t(),t===null&&Lh(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return la(n.type),je(n),null;case 19:if(Ef(n),s=n.memoizedState,s===null)return je(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Xo(s,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Kl(t),c!==null){for(n.flags|=128,Xo(s,!1),t=c.updateQueue,n.updateQueue=t,fu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Dm(a,t),a=a.sibling;return Bo(n,Dn.current&1|2),he&&ra(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&V()>Eu&&(n.flags|=128,l=!0,Xo(s,!1),n.lanes=4194304)}else{if(!l)if(t=Kl(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,fu(n,t),Xo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!he)return je(n),null}else 2*V()-s.renderingStartTime>Eu&&a!==536870912&&(n.flags|=128,l=!0,Xo(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=V(),t.sibling=null,c=Dn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||he?Bo(n,c):(a=c,wt(wn,n),wt(Dn,a),zn===null&&(zn=n)),he&&ra(n,s.treeForkCount),t}return je(n),null;case 22:case 23:return ii(n),Sf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&fu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Kt(As),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),la(on),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(r(156,n.tag))}function iS(t,n){switch(of(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return la(on),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));Ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Ef(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return la(n.type),null;case 22:case 23:return ii(n),Sf(),t!==null&&Kt(As),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return la(on),null;case 25:return null;default:return null}}function a_(t,n){switch(of(n),n.tag){case 3:la(on),_t();break;case 26:case 27:case 5:mt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:Ef(n);break;case 10:la(n.type);break;case 22:case 23:ii(n),Sf(),t!==null&&Kt(As);break;case 24:la(on)}}function ko(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,m=a.inst;s=c(),m.destroy=s}a=a.next}while(a!==l)}}catch(E){ze(n,n.return,E)}}function Va(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var m=s.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=n;var L=a,q=E;try{q()}catch(et){ze(l,L,et)}}}s=s.next}while(s!==c)}}catch(et){ze(n,n.return,et)}}function s_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Wm(n,a)}catch(s){ze(t,t.return,s)}}}function r_(t,n,a){a.props=Us(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ze(t,n,s)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ia(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=dv(c)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new li(t);g(t.child,!1,jS,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){ze(t,n,E)}}function Un(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ze(t,n,l)}else a.current=null}function hu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)yv(t.stateNode,n[a])}function o_(t){for(var n=t.return;n!==null&&(th(n)&&yv(t.stateNode,n.stateNode),!$f(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(th(n)&&WS(t.stateNode,n.stateNode),!$f(n));)n=n.return}function $f(t){return t.tag===5||t.tag===3||t.tag===27}function th(t){return t&&t.tag===7&&t.stateNode!==null}function eh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){ze(t,t.return,l)}}function nh(t,n,a){try{var s=t.stateNode;wS(s,t.type,a,n),s[Ut]=n}catch(l){ze(t,t.return,l)}}function l_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function ih(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||l_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ah(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi)),hu(t,s),we=!0;else if(l!==4&&(l===27&&(hu(t,s),s=null,Za(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ah(t,n,a,s),t=t.sibling;t!==null;)ah(t,n,a,s),t=t.sibling}function du(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),hu(t,s),we=!0;else if(l!==4&&(l===27&&(hu(t,s),s=null,Za(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(du(t,n,a,s),t=t.sibling;t!==null;)du(t,n,a,s),t=t.sibling}function u_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Nn(n,s,a),n[bt]=t,n[Ut]=a}catch(c){ze(t,t.return,c)}}var pu=!1,ai=null;function c_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(pu=!0)}var Hi=null;function f_(){var t=Hi;return Hi=null,t}var qn=0;function xr(t,n,a,s,l){return qn=0,h_(t.child,n,a,s,l)}function h_(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var E=Gh(m);s.push(E),E.view&&(c=!0)}else c||Gh(m).view&&(c=!0);pu=!0,fv(m,qn===0?n:n+"_"+qn,a),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||h_(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Gi(t,n){for(;t!==null;)t.tag===5?hv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=aa(n.default,n.share),n!=="none"&&(xr(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function sh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ia(s,a),c=aa(s.default,a.paired?s.share:s.enter);c!=="none"?xr(t,l,c,null,!1)?(mu(t),a.paired||n||Cr(t,s.onEnter)):Gi(t.child,!1):mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sh(t,n),t=t.sibling;else mu(t)}function rh(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=aa(a.default,a.share);if(c!=="none"&&(xr(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Cr(t,a.onShare)):Gi(t.child,!1)),n.delete(s),n.size===0)break}}}rh(t)}t=t.sibling}}}function oh(t){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode),s=ai!==null?ai.get(a):void 0,l=aa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(xr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ai.delete(a),Cr(t,n.onShare)):Cr(t,n.onExit):Gi(t.child,!1)),ai!==null&&rh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t),t=t.sibling;else ai!==null&&rh(t)}function d_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode);n=aa(n.default,n.update),t.flags&=-5,n!=="none"&&xr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&d_(t);t=t.sibling}}function lh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}lh(t)}t=t.sibling}}function gu(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),lh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gu(t),t=t.sibling;else lh(t)}function p_(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&p_(t),t=t.sibling}function uh(t,n,a,s,l,c,m){for(var E=!1;n!==null;){if(n.tag===5){var L=n.stateNode;if(c!==null&&qn<c.length){var q=c[qn],et=Gh(L);(q.view||et.view)&&(E=!0);var pt;if(pt=(t.flags&4)===0)if(et.clip)pt=!0;else{pt=q.rect;var k=et.rect;pt=pt.y!==k.y||pt.x!==k.x||pt.height!==k.height||pt.width!==k.width}pt&&(t.flags|=4),et.abs?et=!q.abs:(q=q.rect,et=et.rect,et=q.height!==et.height||q.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&fv(L,qn===0?a:a+"_"+qn,l),E&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(L,qn===0?s:s+"_"+qn,n.memoizedProps)),qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:uh(t,n.child,a,s,l,c,m)&&(E=!0));n=n.sibling}return E}function m_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ia(a,s),c=aa(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;qn=0,l=uh(s,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&Cr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&m_(t);t=t.sibling}}var Mn=!1,Oe=!1,Vi=!1,ch=!1,g_=typeof WeakSet=="function"?WeakSet:Set,En=null,Xi=!1,qo=!1,_u=!1,fh=!1;function aS(t,n,a){if(t=t.containerInfo,zh=Br,t=xm(t),Kc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var E=0,L=-1,q=-1,et=0,pt=0,k=t,$=null;e:for(;;){for(var Dt;k!==s||c!==0&&k.nodeType!==3||(L=E+c),k!==m||l!==0&&k.nodeType!==3||(q=E+l),k.nodeType===3&&(E+=k.nodeValue.length),(Dt=k.firstChild)!==null;)$=k,k=Dt;for(;;){if(k===t)break e;if($===s&&++et===c&&(L=E),$===m&&++pt===l&&(q=E),(Dt=k.nextSibling)!==null)break;k=$,$=k.parentNode}k=Dt}s=L===-1||q===-1?null:{start:L,end:q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ih={focusedElem:t,selectionRange:s},Br=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&oh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&c_(t),vu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&oh(s),vu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&c_(t),vu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&d_(t),vu(a))}}ai=null}function vu(t){for(;En!==null;){var n=En,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var m=Us(n.type,l);a=c.getSnapshotBeforeUpdate(m,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){ze(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)kh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":kh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ia(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=aa(l.default,l.update),l!=="none"&&xr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function __(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ki(t,a),s&4&&ko(5,a);break;case 1:if(ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){ze(a,a.return,m)}else{var l=Us(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){ze(a,a.return,m)}}s&64&&s_(a),s&512&&Fi(a,a.return);break;case 3:if(ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Wm(t,n)}catch(m){ze(a,a.return,m)}}break;case 27:n===null&&s&4&&u_(a);case 26:case 5:ki(t,a),n===null&&s&4&&eh(a),s&512&&Fi(a,a.return);break;case 12:ki(t,a);break;case 31:ki(t,a),s&4&&S_(t,a);break;case 13:ki(t,a),s&4&&M_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=gS.bind(null,a),QS(t,a))));break;case 22:if(s=a.memoizedState!==null||Mn,!s){var c=n!==null&&n.memoizedState!==null||Oe;n=Mn,l=Oe,Mn=s,(Oe=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ri(t,a,s)):ki(t,a),Mn=n,Oe=l}break;case 30:ki(t,a),s&512&&Fi(a,a.return);break;case 7:s&512&&Fi(a,a.return);default:ki(t,a)}}function hh(t,n){for(t=t.child;t!==null;)v_(t,n),t=t.sibling}function v_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(L){ze(t,t.return,L)}dh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,we=!0}catch(L){ze(t,t.return,L)}break;case 18:try{var E=t.stateNode;n?cv(E,!0):cv(t.stateNode,!1)}catch(L){ze(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&hh(t,n);break;default:hh(t,n)}}function dh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:v_(a,s);break t;case 22:a.memoizedState===null&&dh(a,s);break t;default:dh(a,s)}}t=t.sibling}}function y_(t){var n=t.alternate;n!==null&&(t.alternate=null,y_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&me(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,jn=!1;function bi(t,n,a){for(a=a.child;a!==null;)x_(t,n,a),a=a.sibling}function x_(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Te,a)}catch{}switch(a.tag){case 26:Oe||Un(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Un(a,n),Yo(a);var s=Je,l=jn;Za(a.type)&&(Je=a.stateNode,jn=!1),bi(t,n,a),Tv(a.stateNode,a.type,a.memoizedProps),Je=s,jn=l;break;case 5:Oe||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),s=Je,l=jn,Je=null,bi(t,n,a),Je=s,jn=l,Je!==null)if(jn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode),we=!0}catch(c){ze(a,n,c)}else try{Je.removeChild(a.stateNode),we=!0}catch(c){ze(a,n,c)}break;case 18:Je!==null&&(jn?(t=Je,uv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fr(t)):uv(Je,a.stateNode));break;case 4:s=Je,l=jn,Je=a.stateNode.containerInfo,jn=!0,bi(t,n,a),Je=s,jn=l;break;case 0:case 11:case 14:case 15:Va(2,a,n),Oe||Va(4,a,n),bi(t,n,a);break;case 1:Oe||(Un(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&r_(a,n,s)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,bi(t,n,a),Oe=s;break;case 30:Un(a,n),bi(t,n,a);break;case 7:Oe||Un(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function S_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fr(t)}catch(a){ze(n,n.return,a)}}}function M_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fr(t)}catch(a){ze(n,n.return,a)}}function sS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new g_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new g_),n;default:throw Error(r(435,t.tag))}}function yu(t,n){var a=sS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=_S.bind(null,t,s);s.then(l,l)}})}function Gn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],m=t,E=n,L=E;t:for(;L!==null;){switch(L.tag){case 27:if(Za(L.type)){Je=L.stateNode,jn=!1;break t}break;case 5:Je=L.stateNode,jn=!1;break t;case 3:case 4:Je=L.stateNode.containerInfo,jn=!0;break t}L=L.return}if(Je===null)throw Error(r(160));x_(m,E,c),Je=null,jn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)E_(n,t,a),n=n.sibling}var Ai=null;function E_(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var m=s[c];m.ref.impl=m.nextImpl}Gn(n,t,a),Vn(t),l&4&&(Va(3,t,t.return),ko(3,t),Va(5,t,t.return));break;case 1:Gn(n,t,a),Vn(t),l&512&&(Oe||s===null||Un(s,s.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ai,Gn(n,t,a),Vn(t),l&512&&(Oe||s===null||Un(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=rv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ye]||s[bt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Nn(s,n,a),s[bt]=t,Ze(s),n=s;break t;case"link":if(c=Dv("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}s=l.createElement(n),Nn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=Dv("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}s=l.createElement(n),Nn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[bt]=t,Ze(s),n=s}t.stateNode=n}else Mn||Qh(c,t.type,t.stateNode);else t.stateNode=wv(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):l.count--,a===null?Mn||Qh(c,t.type,t.stateNode):wv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&nh(t,t.memoizedProps,s.memoizedProps);break;case 27:Gn(n,t,a),Vn(t),l&512&&(Oe||s===null||Un(s,s.return)),s!==null&&l&4&&nh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Vi,Vi=!1,Gn(n,t,a),Vi=c,Vn(t),l&512&&(Oe||s===null||Un(s,s.return)),t.flags&32){n=t.stateNode;try{nr(n,""),we=!0}catch(et){ze(t,t.return,et)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,nh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(ch=!0);break;case 6:if(Gn(n,t,a),Vn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,we=!0}catch(et){ze(t,t.return,et)}}break;case 3:if(we=!1,Ou=null,c=Ai,Ai=el(n.containerInfo),Gn(n,t,a),Ai=c,Vn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Fr(n.containerInfo)}catch(et){ze(t,t.return,et)}ch&&(ch=!1,T_(t)),we=!1;break;case 4:l=Vi,Vi=Mn,s=kp(),c=Ai,Ai=el(t.stateNode.containerInfo),Gn(n,t,a),Vn(t),Ai=c,we&&qo&&(_u=!0),we=s,Vi=l;break;case 12:Gn(n,t,a),Vn(t);break;case 31:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,yu(t,n)));break;case 13:Gn(n,t,a),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Mu=V()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,yu(t,n)));break;case 22:c=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var E=Mn,L=Oe,q=Vi;Mn=E||c,Vi=q||c,Oe=L||m,Gn(n,t,a),Oe=L,Vi=q,Mn=E,Vn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||m||Mn||Oe||(n=m||Oe,a=Mn,s=Oe,Mn=c||Mn,Oe=n,Xa(t,2),Mn=a,Oe=s),!c&&Vi||hh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,yu(t,a))));break;case 19:Gn(n,t,a),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,yu(t,n)));break;case 30:l&512&&(Oe||s===null||Un(s,s.return)),l=kp(),c=qo,m=(a&335544064)===a,E=t.memoizedProps,qo=m&&aa(E.default,E.update)!=="none",Gn(n,t,a),Vn(t),m&&s!==null&&we&&(t.flags|=4),qo=c,we=l;break;case 21:break;case 7:l&512&&(Oe||s===null||Un(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Gn(n,t,a),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(l_(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(th(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if($f(l))break;l=l.return}var m=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,L=ih(t);du(t,L,E,m);break;case 5:var q=a.stateNode;a.flags&32&&(nr(q,""),a.flags&=-33);var et=ih(t);du(t,et,q,m);break;case 3:case 4:var pt=a.stateNode.containerInfo,k=ih(t);ah(t,k,pt,m);break;default:throw Error(r(161))}}catch($){ze(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function T_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;T_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Br=!0,n.reset(),Br=!1),t=t.sibling}}function Sr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)b_(n,t),n=n.sibling;else m_(n)}function b_(t,n){var a=t.alternate;if(a===null)sh(t,!1);else switch(t.tag){case 3:if(fh=Xi=!1,f_(),Sr(n,t),!Xi&&!_u){if(t=Hi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];hv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fh=!0}Hi=null;break;case 5:Sr(n,t);break;case 4:s=Xi,Xi=!1,Sr(n,t),Xi&&(_u=!0),Xi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?sh(t,!1):Sr(n,t));break;case 30:s=Xi,l=f_(),Xi=!1,Sr(n,t),Xi&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=ia(c,m),m=ia(a.memoizedProps,m);var E=aa(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,qn=0,n=uh(t,a,n,m,E,c,!0),qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cr(t,t.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),Xi=(t.flags&32)!==0?!0:s;break;default:Sr(n,t)}}function ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)__(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),Xa(a,s);break;case 1:Un(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&r_(a,a.return,l),Xa(a,s);break;case 27:(s&2)!==0&&Tv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Xa(a,s);break;case 6:Yo(a);break;case 26:Un(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),Xa(a,s);break;case 22:a.memoizedState===null&&Xa(a,s);break;case 30:Un(a,a.return),Xa(a,s);break;case 7:Un(a,a.return);default:Xa(a,s)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,m=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ri(l,c,a),ko(4,c);break;case 1:if(Ri(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){ze(s,s.return,et)}if(s=c,l=s.updateQueue,l!==null){var L=s.stateNode;try{var q=l.shared.hiddenCallbacks;if(q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<q.length;l++)jm(q[l],L)}catch(et){ze(s,s.return,et)}}E&&m&64&&s_(c),Fi(c,c.return);break;case 27:(a&2)!==0&&u_(c);case 5:c.tag!==5&&c.tag!==27||o_(c),Ri(l,c,a),E&&s===null&&m&4&&eh(c),Fi(c,c.return);break;case 6:o_(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Mn||Qh(el(L.ownerDocument),c.type,L),Ri(l,c,a),E&&s===null&&m&4&&eh(c),Fi(c,c.return);break;case 12:Ri(l,c,a);break;case 31:Ri(l,c,a),E&&m&4&&S_(l,c);break;case 13:Ri(l,c,a),E&&m&4&&M_(l,c);break;case 22:c.memoizedState===null&&Ri(l,c,a),Fi(c,c.return);break;case 30:Ri(l,c,a),Fi(c,c.return);break;case 7:Fi(c,c.return);default:Ri(l,c,a)}n=n.sibling}}function ph(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uo(a))}function mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Uo(t))}function yi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)A_(t,n,a,s),n=n.sibling;else l&&p_(n)}function A_(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&gu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,s),c&2048&&ko(9,n);break;case 1:yi(t,n,a,s);break;case 3:yi(t,n,a,s),l&&fh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Uo(c)));break;case 12:if(c&2048){yi(t,n,a,s),c=n.stateNode;try{var m=n.memoizedProps,E=m.id,L=m.onPostCommit;typeof L=="function"&&L(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(q){ze(n,n.return,q)}}else yi(t,n,a,s);break;case 31:yi(t,n,a,s);break;case 13:yi(t,n,a,s);break;case 23:break;case 22:m=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&gu(E),m._visibility&2?yi(t,n,a,s):jo(t,n)):(l&&E!==null&&E.memoizedState!==null&&gu(n),m._visibility&2?yi(t,n,a,s):(m._visibility|=2,Mr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&ph(E,n);break;case 24:yi(t,n,a,s),c&2048&&mh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Gi(c.child,!0),Gi(n.child,!0))),yi(t,n,a,s);break;default:yi(t,n,a,s)}}function Mr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,E=a,L=s,q=m.flags;switch(m.tag){case 0:case 11:case 15:Mr(c,m,E,L,l),ko(8,m);break;case 23:break;case 22:var et=m.stateNode;m.memoizedState!==null?et._visibility&2?Mr(c,m,E,L,l):jo(c,m):(et._visibility|=2,Mr(c,m,E,L,l)),l&&q&2048&&ph(m.alternate,m);break;case 24:Mr(c,m,E,L,l),l&&q&2048&&mh(m.alternate,m);break;default:Mr(c,m,E,L,l)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:jo(a,s),l&2048&&ph(s.alternate,s);break;case 24:jo(a,s),l&2048&&mh(s.alternate,s);break;default:jo(a,s)}n=n.sibling}}var Ns=8192;function Ls(t,n,a){if(t.subtreeFlags&Ns)for(t=t.child;t!==null;)R_(t,n,a),t=t.sibling}function R_(t,n,a){switch(t.tag){case 26:Ls(t,n,a),t.flags&Ns&&(t.memoizedState!==null?fM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Ov(a,t)));break;case 5:Ls(t,n,a),t.flags&Ns&&(t=t.stateNode,(n&335544128)===n&&Ov(a,t));break;case 3:case 4:var s=Ai;Ai=el(t.stateNode.containerInfo),Ls(t,n,a),Ai=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ns,Ns=16777216,Ls(t,n,a),Ns=s):Ls(t,n,a));break;case 30:if((t.flags&Ns)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(s,l)}Ls(t,n,a);break;default:Ls(t,n,a)}}function C_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,D_(s,t)}C_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)w_(t),t=t.sibling}function w_(t){switch(t.tag){case 0:case 11:case 15:Wo(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Wo(t);break;case 12:Wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,xu(t)):Wo(t);break;default:Wo(t)}}function xu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,D_(s,t)}C_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),xu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,xu(n));break;default:xu(n)}t=t.sibling}}function D_(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var l=s.sibling,c=s.return;if(y_(s),s===a){En=null;break t}if(l!==null){l.return=c,En=l;break t}En=c}}}var rS={getCacheForType:function(t){var n=Cn(on),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(on).controller.signal}},oS=typeof WeakMap=="function"?WeakMap:Map,Ne=0,ke=null,ge=null,Se=0,Pe=0,si=null,ka=!1,Er=!1,gh=!1,da=0,nn=0,Ya=0,Os=0,Su=0,ri=0,Tr=0,Zo=null,Wn=null,_h=!1,Mu=0,U_=0,Eu=1/0,Tu=null,qa=null,$e=0,Ci=null,Ps=null,Yi=0,vh=0,yh=null,N_=null,br=null,Ar=null,Rr=null,Ko=0,bu=null;function oi(){return(Ne&2)!==0&&Se!==0?Se&-Se:Tt.T!==null?wh():K()}function L_(){if(ri===0)if((Se&536870912)===0||he){var t=ms;ms<<=1,(ms&3932160)===0&&(ms=262144),ri=t}else ri=536870912;return t=wn.current,t!==null&&(t.flags|=32),ri}function Cr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=dv(ia(t.memoizedProps,a))),Ar===null&&(Ar=[]),Ar.push(n.bind(null,s))}}function Zn(t,n,a){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(wr(t,0),ja(t,Se,ri,!1)),gs(t,a),((Ne&2)===0||t!==ke)&&(t===ke&&((Ne&2)===0&&(Os|=a),nn===4&&ja(t,Se,ri,!1)),qi(t))}function O_(t,n,a){if((Ne&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),l=s?cS(t,n):Sh(t,n,!0),c=s;do{if(l===0){Er&&!s&&ja(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!lS(a)){l=Sh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var E=t;l=Zo;var L=E.current.memoizedState.isDehydrated;if(L&&(wr(E,m).flags|=256),m=Sh(E,m,!1),m!==2&&m!==6){if(gh&&!L){E.errorRecoveryDisabledLanes|=c,Os|=c,l=4;break t}c=Wn,Wn=l,c!==null&&(Wn===null?Wn=c:Wn.push.apply(Wn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){wr(t,0),ja(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ja(s,n,ri,!ka);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Mu+300-V(),10<l)){if(ja(s,n,ri,!ka),$i(s,0,!0)!==0)break t;Yi=n,s.timeoutHandle=Hh(P_.bind(null,s,a,Wn,Tu,_h,n,ri,Os,Tr,ka,c,"Throttled",-0,0),l);break t}P_(s,a,Wn,Tu,_h,n,ri,Os,Tr,ka,c,null,-0,0)}}break}while(!0);qi(t)}function P_(t,n,a,s,l,c,m,E,L,q,et,pt,k,$){t.timeoutHandle=-1;var Dt=n.subtreeFlags,kt=(c&335544064)===c;if(pt=null,(kt||Dt&8192||(Dt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ai=null,R_(n,c,pt),kt&&(Dt=pt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=al.bind(Dt),kt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?Mu-V():(c&4194048)===c?U_-V():0,Dt=hM(pt,Dt),Dt!==null)){Yi=c,t.cancelPendingCommit=Dt(X_.bind(null,t,n,c,a,s,l,m,E,L,q,et,pt,null,k,$)),ja(t,c,m,!q);return}X_(t,n,c,a,s,l,m,E,L,q,et,pt)}function lS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ni(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ja(t,n,a,s){n=vo(t,n),n&=~Su,n&=~Os,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-On(l),m=1<<c;s[c]=-1,l&=~m}a!==0&&El(t,a,n)}function Au(){return(Ne&6)===0?(Qo(0),!1):!0}function xh(){if(ge!==null){if(Pe===0)var t=ge.return;else t=ge,oa=Ms=null,Cf(t),mr=null,Oo=0,t=ge;for(;t!==null;)a_(t.alternate,t),t=t.return;ge=null}}function wr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,NS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,xh(),ke=t,ge=a=sa(t.current,null),Se=n,Pe=0,si=null,ka=!1,Er=Ra(t,n),gh=!1,Tr=ri=Su=Os=Ya=nn=0,Wn=Zo=null,_h=!1,da=vo(t,n),Ol(),a}function z_(t,n){oe=null,Tt.H=su,n===pr||n===Yl?(n=Xm(),Pe=3):n===mf?(n=Xm(),Pe=4):Pe=n===Xf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,ge===null&&(nn=1,ru(t,mi(n,t.current)))}function I_(){var t=wn.current;return t===null?!0:(Se&4194048)===Se?zn===null:(Se&62914560)===Se||(Se&536870912)!==0?t===zn:!1}function B_(){var t=Tt.H;return Tt.H=su,t===null?su:t}function F_(){var t=Tt.A;return Tt.A=rS,t}function Ru(){nn=4,ka||(Se&4194048)!==Se&&wn.current!==null||(Er=!0),(Ya&134217727)===0&&(Os&134217727)===0||ke===null||ja(ke,Se,ri,!1)}function Sh(t,n,a){var s=Ne;Ne|=2;var l=B_(),c=F_();(ke!==t||Se!==n)&&(Tu=null,wr(t,n)),n=!1;var m=nn;t:do try{if(Pe!==0&&ge!==null){var E=ge,L=si;switch(Pe){case 8:xh(),m=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var q=Pe;if(Pe=0,si=null,Dr(t,E,L,q),a&&Er){m=0;break t}break;default:q=Pe,Pe=0,si=null,Dr(t,E,L,q)}}uS(),m=nn;break}catch(et){z_(t,et)}while(!0);return n&&t.shellSuspendCounter++,oa=Ms=null,Ne=s,Tt.H=l,Tt.A=c,ge===null&&(ke=null,Se=0,Ol()),m}function uS(){for(;ge!==null;)H_(ge)}function cS(t,n){var a=Ne;Ne|=2;var s=B_(),l=F_();ke!==t||Se!==n?(Tu=null,Eu=V()+500,wr(t,n)):Er=Ra(t,n);t:do try{if(Pe!==0&&ge!==null){n=ge;var c=si;e:switch(Pe){case 1:Pe=0,si=null,Dr(t,n,c,1);break;case 2:case 9:if(Gm(c)){Pe=0,si=null,G_(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),qi(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:Gm(c)?(Pe=0,si=null,G_(n)):(Pe=0,si=null,Dr(t,n,c,7));break;case 5:var m=null;switch(ge.tag){case 26:m=ge.memoizedState;case 5:case 27:var E=ge;if(m?Nv(m):E.stateNode.complete){Pe=0,si=null;var L=E.sibling;if(L!==null)ge=L;else{var q=E.return;q!==null?(ge=q,Cu(q)):ge=null}break e}}Pe=0,si=null,Dr(t,n,c,5);break;case 6:Pe=0,si=null,Dr(t,n,c,6);break;case 8:xh(),nn=6;break t;default:throw Error(r(462))}}fS();break}catch(et){z_(t,et)}while(!0);return oa=Ms=null,Tt.H=s,Tt.A=l,Ne=a,ge!==null?0:(ke=null,Se=0,Ol(),nn)}function fS(){for(;ge!==null&&!re();)H_(ge)}function H_(t){var n=n_(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Cu(t):ge=n}function G_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Zg(a,n,n.pendingProps,n.type,void 0,Se);break;case 11:n=Zg(a,n,n.pendingProps,n.type.render,n.ref,Se);break;case 5:Cf(n);var s=n;s===Sn&&(he?(Hl(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(Hl(s),he=!0));default:a_(a,n),n=ge=Dm(n,da),n=n_(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Cu(t):ge=n}function Dr(t,n,a,s){oa=Ms=null,Cf(n),mr=null,Oo=0;var l=n.return;try{if(Jx(t,l,n,a,Se)){nn=1,ru(t,mi(a,t.current)),ge=null;return}}catch(c){if(l!==null)throw ge=l,c;nn=1,ru(t,mi(a,t.current)),ge=null;return}n.flags&32768?(he||s===1?t=!0:Er||(Se&536870912)!==0?t=!1:(ka=t=!0,(s===2||s===9||s===3||s===6)&&(s=wn.current,s!==null&&s.tag===13&&(s.flags|=16384))),V_(n,t)):Cu(n)}function Cu(t){var n=t;do{if((n.flags&32768)!==0){V_(n,ka);return}t=n.return;var a=nS(n.alternate,n,da);if(a!==null){ge=a;return}if(n=n.sibling,n!==null){ge=n;return}ge=n=t}while(n!==null);nn===0&&(nn=5)}function V_(t,n){do{var a=iS(t.alternate,t);if(a!==null){a.flags&=32767,ge=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ge=t;return}ge=t=a}while(t!==null);nn=6,ge=null}function X_(t,n,a,s,l,c,m,E,L,q,et,pt){t.cancelPendingCommit=null;do wu();while($e!==0);if((Ne&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===ke&&(ge=ke=null,Se=0),Ps=n,Ci=t,Yi=a,yh=l,N_=s,hS(t,n,a,m,E,L,pt)}}function hS(t,n,a,s,l,c,m){var E=n.lanes|n.childLanes;if(vh=E,E|=ef,Nc(t,a,E,s,l,c),Ar=null,(a&335544064)===a?(Rr=Hx(t),s=10262):(Rr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,vS(zt,function(){return bh(),null})):(t.callbackNode=null,t.callbackPriority=0),pu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null,l=Ct.p,Ct.p=2,c=Ne,Ne|=4;try{aS(t,n,a)}finally{Ne=c,Ct.p=l,Tt.T=s}}$e=1,pu?br=BS(m,t.containerInfo,Rr,Mh,Eh,pS,Th,bh,dS):(Mh(),Eh(),Th())}function dS(t){if($e!==0){var n=Ci.onRecoverableError;n(t,{componentStack:null})}}function pS(){$e===3&&($e=0,b_(Ps,Ci),$e=4)}function Mh(){if($e===1){$e=0;var t=Ci,n=Ps,a=Yi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null;var l=Ct.p;Ct.p=2;var c=Ne;Ne|=4;try{qo=_u=!1,E_(n,t,a),a=Ih;var m=xm(t.containerInfo),E=a.focusedElem,L=a.selectionRange;if(m!==E&&E&&E.ownerDocument&&ym(E.ownerDocument.documentElement,E)){if(L!==null&&Kc(E)){var q=L.start,et=L.end;if(et===void 0&&(et=q),"selectionStart"in E)E.selectionStart=q,E.selectionEnd=Math.min(et,E.value.length);else{var pt=E.ownerDocument||document,k=pt&&pt.defaultView||window;if(k.getSelection){var $=k.getSelection(),Dt=E.textContent.length,kt=Math.min(L.start,Dt),le=L.end===void 0?kt:Math.min(L.end,Dt);!$.extend&&kt>le&&(m=le,le=kt,kt=m);var Y=vm(E,kt),I=vm(E,le);if(Y&&I&&($.rangeCount!==1||$.anchorNode!==Y.node||$.anchorOffset!==Y.offset||$.focusNode!==I.node||$.focusOffset!==I.offset)){var J=pt.createRange();J.setStart(Y.node,Y.offset),$.removeAllRanges(),kt>le?($.addRange(J),$.extend(I.node,I.offset)):(J.setEnd(I.node,I.offset),$.addRange(J))}}}}for(pt=[],$=E;$=$.parentNode;)$.nodeType===1&&pt.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var dt=pt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Br=!!zh,Ih=zh=null}finally{Ne=c,Ct.p=l,Tt.T=s}}t.current=n,$e=2}}function Eh(){if($e===2){$e=0;var t=Ci,n=Ps,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var s=Ct.p;Ct.p=2;var l=Ne;Ne|=4;try{__(t,n.alternate,n)}finally{Ne=l,Ct.p=s,Tt.T=a}}$e=3}}function Th(){if($e===4||$e===3){$e=0;var t=br;br=null,Be();var n=Ci,a=Ps,s=Yi,l=N_,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?$e=5:($e=0,Ps=Ci=null,k_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(qa=null),st(s),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Te,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Tt.T,c=Ct.p,Ct.p=2,Tt.T=null;try{for(var m=n.onRecoverableError,E=0;E<l.length;E++){var L=l[E];m(L.value,{componentStack:L.stack})}}finally{Tt.T=a,Ct.p=c}}if(l=Ar,m=Rr,Rr=null,l!==null&&(Ar=null,m===null&&(m=[]),t!==null))for(L=0;L<l.length;L++)a=(0,l[L])(m),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&wu(),qi(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===bu?Ko++:(Ko=0,bu=n):(Ko=0,bu=null),Qo(0)}}function k_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Uo(n)))}function wu(){return br!==null&&(br.skipTransition(),br=null),Mh(),Eh(),Th(),bh()}function bh(){if($e!==5)return!1;var t=Ci,n=vh;vh=0;var a=st(Yi),s=Tt.T,l=Ct.p;try{Ct.p=32>a?32:a,Tt.T=null,a=yh,yh=null;var c=Ci,m=Yi;if($e=0,Ps=Ci=null,Yi=0,(Ne&6)!==0)throw Error(r(331));var E=Ne;if(Ne|=4,w_(c.current),A_(c,c.current,m,a),Ne=E,Qo(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Te,c)}catch{}return!0}finally{Ct.p=l,Tt.T=s,k_(t,n)}}function Y_(t,n,a){n=mi(a,n),n=Vf(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(gs(t,2),qi(t))}function ze(t,n,a){if(t.tag===3)Y_(t,t,a);else for(;n!==null;){if(n.tag===3){Y_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(qa===null||!qa.has(s))){t=mi(a,t),a=Gg(2),s=Ba(n,a,2),s!==null&&(Vg(a,s,n,t),gs(s,2),qi(s));break}}n=n.return}}function Ah(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new oS;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(gh=!0,l.add(a),t=mS.bind(null,t,n,a),n.then(t,t))}function mS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Se&a)===a&&((nn===4||nn===3&&(Se&62914560)===Se&&300>V()-Mu)&&(Ne&2)===0?wr(t,0):Su|=a,Tr===Se&&(Tr=0)),qi(t)}function q_(t,n){n===0&&(n=Ml()),t=ys(t,n),t!==null&&(gs(t,n),qi(t))}function gS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),q_(t,a)}function _S(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),q_(t,a)}function vS(t,n){return Vt(t,n)}var Ur=null,Nr=null,Rh=!1,Du=!1,Ch=!1,Wa=0;function qi(t){t!==Nr&&t.next===null&&(Nr===null?Ur=Nr=t:Nr=Nr.next=t),Du=!0,Rh||(Rh=!0,xS())}function Qo(t,n){if(!Ch&&Du){Ch=!0;do for(var a=!1,s=Ur;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var m=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-On(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,K_(s,c))}else c=Se,c=$i(s,s===ke?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ra(s,c)||(a=!0,K_(s,c));s=s.next}while(a);Ch=!1}}function yS(){j_()}function j_(){Du=Rh=!1;var t=0;Wa!==0&&US()&&(t=Wa);for(var n=V(),a=null,s=Ur;s!==null;){var l=s.next,c=W_(s,n);c===0?(s.next=null,a===null?Ur=l:a.next=l,l===null&&(Nr=a)):(a=s,(t!==0||(c&3)!==0)&&(Du=!0)),s=l}$e!==0&&$e!==5||Qo(t),Wa!==0&&(Wa=0)}function W_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-On(c),E=1<<m,L=l[m];L===-1?((E&a)===0||(E&s)!==0)&&(l[m]=Uc(E,n)):L<=n&&(t.expiredLanes|=E),c&=~E}if(n=ke,a=Se,a=$i(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&de(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&de(s),st(a)){case 2:case 8:a=vt;break;case 32:a=zt;break;case 268435456:a=se;break;default:a=zt}return s=Z_.bind(null,t),a=Vt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&de(s),t.callbackPriority=2,t.callbackNode=null,2}function Z_(t,n){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(wu()&&t.callbackNode!==a)return null;var s=Se;return s=$i(t,t===ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(O_(t,s,n),W_(t,V()),t.callbackNode!=null&&t.callbackNode===a?Z_.bind(null,t):null)}function K_(t,n){if(wu())return null;O_(t,n,!0)}function xS(){LS(function(){(Ne&6)!==0?Vt(ct,yS):j_()})}function wh(){if(Wa===0){var t=bs;t===0&&(t=ps,ps<<=1,(ps&261888)===0&&(ps=256)),Wa=t}return Wa}function Q_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Al(t)}function SS(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=Q_((l[Ut]||null).action),m=s.submitter;m&&(n=(n=m[Ut]||null)?Q_(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var E=new Dl("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Wa!==0){var L=new FormData(l,m);If(a,{pending:!0,data:L,method:l.method,action:c},null,L)}}else typeof c=="function"&&(E.preventDefault(),L=new FormData(l,m),If(a,{pending:!0,data:L,method:l.method,action:c},c,L))},currentTarget:l}]})}}for(var Dh=0;Dh<tf.length;Dh++){var Uh=tf[Dh],MS=Uh.toLowerCase(),ES=Uh[0].toUpperCase()+Uh.slice(1);Ti(MS,"on"+ES)}Ti(Em,"onAnimationEnd"),Ti(Tm,"onAnimationIteration"),Ti(bm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(Nx,"onTransitionRun"),Ti(Lx,"onTransitionStart"),Ti(Ox,"onTransitionCancel"),Ti(Am,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),rn("onBeforeInput",["compositionend","keypress","textInput","paste"]),rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),TS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jo));function J_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var m=s.length-1;0<=m;m--){var E=s[m],L=E.instance,q=E.currentTarget;if(E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=q;try{c(l)}catch(et){Ll(et)}l.currentTarget=null,c=L}else for(m=0;m<s.length;m++){if(E=s[m],L=E.instance,q=E.currentTarget,E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=q;try{c(l)}catch(et){Ll(et)}l.currentTarget=null,c=L}}}}function _e(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var s=t+"__bubble";a.has(s)||($_(n,t,2,!1),a.add(s))}function Nh(t,n,a){var s=0;n&&(s|=4),$_(a,t,s,n)}var Uu="_reactListening"+Math.random().toString(36).slice(2);function Lh(t){if(!t[Uu]){t[Uu]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(TS.has(a)||Nh(a,!1,t),Nh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Uu]||(n[Uu]=!0,Nh("selectionchange",!1,n))}}function $_(t,n,a,s){switch(Vv(n)){case 2:var l=gM;break;case 8:l=_M;break;default:l=$h}a=l.bind(null,n,a,t),l=void 0,!Hc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Oh(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var E=s.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=s.return;m!==null;){var L=m.tag;if((L===3||L===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=jt(E),m===null)return;if(L=m.tag,L===5||L===6||L===26||L===27){s=c=m;continue t}E=E.parentNode}}s=s.return}$p(function(){var q=c,et=Bc(a),pt=[];t:{var k=Rm.get(t);if(k!==void 0){var $=Dl,Dt=t;switch(t){case"keypress":if(Cl(a)===0)break t;case"keydown":case"keyup":$=lx;break;case"focusin":Dt="focus",$=kc;break;case"focusout":Dt="blur",$=kc;break;case"beforeblur":case"afterblur":$=kc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Ky;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=dx;break;case Em:case Tm:case bm:$=$y;break;case Am:$=mx;break;case"scroll":case"scrollend":$=Wy;break;case"wheel":$=_x;break;case"copy":case"cut":case"paste":$=ex;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=am;break;case"submit":$=fx;break;case"toggle":case"beforetoggle":$=yx}var kt=(n&4)!==0,le=!kt&&(t==="scroll"||t==="scrollend"),Y=kt?k!==null?k+"Capture":null:k;kt=[];for(var I=q,J;I!==null;){var dt=I;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||Y===null||(dt=xo(I,Y),dt!=null&&kt.push($o(I,dt,J))),le)break;I=I.return}0<kt.length&&(k=new $(k,Dt,null,a,et),pt.push({event:k,listeners:kt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",$&&a!==Ic&&(Dt=a.relatedTarget||a.fromElement)&&(jt(Dt)||Dt[Jt]))break t;(k||$)&&(Dt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,k?($=a.relatedTarget||a.toElement,k=q,$=$?jt($):null,$!==null&&(le=f($),kt=$.tag,$!==le||kt!==5&&kt!==27&&kt!==6)&&($=null)):(k=null,$=q),k!==$&&(kt=nm,dt="onMouseLeave",Y="onMouseEnter",I="mouse",(t==="pointerout"||t==="pointerover")&&(kt=am,dt="onPointerLeave",Y="onPointerEnter",I="pointer"),le=k==null?Dt:xe(k),J=$==null?Dt:xe($),Dt=new kt(dt,I+"leave",k,a,et),Dt.target=le,Dt.relatedTarget=J,dt=null,jt(et)===q&&(kt=new kt(Y,I+"enter",$,a,et),kt.target=J,kt.relatedTarget=le,dt=kt),le=dt,kt=k&&$?F(k,$,bS):null,k!==null&&tv(pt,Dt,k,kt,!1),$!==null&&le!==null&&tv(pt,le,$,kt,!0)))}t:{if(k=q?xe(q):window,$=k.nodeName&&k.nodeName.toLowerCase(),$==="select"||$==="input"&&k.type==="file")var Ht=hm;else if(cm(k))if(dm)Ht=wx;else{Ht=Rx;var Me=Ax}else $=k.nodeName,!$||$.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?q&&zc(q.elementType)&&(Ht=hm):Ht=Cx;if(Ht&&(Ht=Ht(t,q))){fm(pt,Ht,a,et);break t}Me&&Me(t,k,q)}switch(Me=q?xe(q):window,t){case"focusin":(cm(Me)||Me.contentEditable==="true")&&(rr=Me,Qc=q,Co=null);break;case"focusout":Co=Qc=rr=null;break;case"mousedown":Jc=!0;break;case"contextmenu":case"mouseup":case"dragend":Jc=!1,Sm(pt,a,et);break;case"selectionchange":if(Ux)break;case"keydown":case"keyup":Sm(pt,a,et)}var Wt;if(qc)t:{switch(t){case"compositionstart":var $t="onCompositionStart";break t;case"compositionend":$t="onCompositionEnd";break t;case"compositionupdate":$t="onCompositionUpdate";break t}$t=void 0}else sr?lm(t,a)&&($t="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&($t="onCompositionStart");$t&&(sm&&a.locale!=="ko"&&(sr||$t!=="onCompositionStart"?$t==="onCompositionEnd"&&sr&&(Wt=tm()):(wa=et,Gc="value"in wa?wa.value:wa.textContent,sr=!0)),Me=Nu(q,$t),0<Me.length&&($t=new im($t,t,null,a,et),pt.push({event:$t,listeners:Me}),Wt?$t.data=Wt:(Wt=um(a),Wt!==null&&($t.data=Wt)))),(Wt=Sx?Mx(t,a):Ex(t,a))&&($t=Nu(q,"onBeforeInput"),0<$t.length&&(Me=new im("onBeforeInput","beforeinput",null,a,et),pt.push({event:Me,listeners:$t}),Me.data=Wt)),SS(pt,t,q,a,et)}J_(pt,n)})}function $o(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Nu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=xo(t,a),l!=null&&s.unshift($o(t,l,c)),l=xo(t,n),l!=null&&s.push($o(t,l,c))),t.tag===3)return s;t=t.return}return[]}function bS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function tv(t,n,a,s,l){for(var c=n._reactName,m=[];a!==null&&a!==s;){var E=a,L=E.alternate,q=E.stateNode;if(E=E.tag,L!==null&&L===s)break;E!==5&&E!==26&&E!==27||q===null||(L=q,l?(q=xo(a,c),q!=null&&m.unshift($o(a,q,L))):l||(q=xo(a,c),q!=null&&m.push($o(a,q,L)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var AS=/\r\n?/g,RS=/\u0000|\uFFFD/g;function ev(t){return(typeof t=="string"?t:""+t).replace(AS,`
`).replace(RS,"")}function nv(t,n){return n=ev(n),ev(t)===n}function Ie(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||nr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&nr(t,""+s);else return;break;case"className":bl(t,"class",s);break;case"tabIndex":bl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":bl(t,a,s);break;case"style":Qp(t,s,c);return;case"data":if(n!=="object"){bl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Al(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Al(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=zi);return;case"onScroll":s!=null&&_e("scroll",t);return;case"onScrollEnd":s!=null&&_e("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Al(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":_e("beforetoggle",t),_e("toggle",t),Tl(t,"popover",s);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Tl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=qy.get(a)||a,Tl(t,a,s);else return}we=!0}function Ph(t,n,a,s,l,c){switch(a){case"style":Qp(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")nr(t,s);else if(typeof s=="number"||typeof s=="bigint")nr(t,""+s);else return;break;case"onScroll":s!=null&&_e("scroll",t);return;case"onScrollEnd":s!=null&&_e("scrollend",t);return;case"onClick":s!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}we=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Tl(t,a,s)}return}we=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",t),_e("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,c,m,a,null)}}l&&Ie(t,n,"srcSet",a.srcSet,a,null),s&&Ie(t,n,"src",a.src,a,null);return;case"input":_e("invalid",t);var E=c=m=l=null,L=null,q=null;for(s in a)if(a.hasOwnProperty(s)){var et=a[s];if(et!=null)switch(s){case"name":l=et;break;case"type":m=et;break;case"checked":L=et;break;case"defaultChecked":q=et;break;case"value":c=et;break;case"defaultValue":E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:Ie(t,n,s,et,a,null)}}jp(t,c,E,L,q,m,l,!1);return;case"select":_e("invalid",t),s=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":s=E;default:Ie(t,n,l,E,a,null)}n=c,a=m,t.multiple=!!s,n!=null?er(t,!!s,n,!1):a!=null&&er(t,!!s,a,!0);return;case"textarea":_e("invalid",t),c=l=s=null;for(m in a)if(a.hasOwnProperty(m)&&(E=a[m],E!=null))switch(m){case"value":s=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ie(t,n,m,E,a,null)}Zp(t,s,l,c);return;case"option":for(L in a)if(a.hasOwnProperty(L)&&(s=a[L],s!=null))switch(L){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ie(t,n,L,s,a,null)}return;case"dialog":_e("beforetoggle",t),_e("toggle",t),_e("cancel",t),_e("close",t);break;case"iframe":case"object":_e("load",t);break;case"video":case"audio":for(s=0;s<Jo.length;s++)_e(Jo[s],t);break;case"image":_e("error",t),_e("load",t);break;case"details":_e("toggle",t);break;case"embed":case"source":case"link":_e("error",t),_e("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(q in a)if(a.hasOwnProperty(q)&&(s=a[q],s!=null))switch(q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,q,s,a,null)}return;default:if(zc(n)){for(et in a)a.hasOwnProperty(et)&&(s=a[et],s!==void 0&&Ph(t,n,et,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ie(t,n,E,s,a,null))}var CS={};function wS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,L=null,q=null,et=null;for($ in a){var pt=a[$];if(a.hasOwnProperty($)&&pt!=null)switch($){case"checked":break;case"value":break;case"defaultValue":L=pt;default:s.hasOwnProperty($)||Ie(t,n,$,null,s,pt)}}for(var k in s){var $=s[k];if(pt=a[k],s.hasOwnProperty(k)&&($!=null||pt!=null))switch(k){case"type":$!==pt&&(we=!0),c=$;break;case"name":$!==pt&&(we=!0),l=$;break;case"checked":$!==pt&&(we=!0),q=$;break;case"defaultChecked":$!==pt&&(we=!0),et=$;break;case"value":$!==pt&&(we=!0),m=$;break;case"defaultValue":$!==pt&&(we=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(r(137,n));break;default:$!==pt&&Ie(t,n,k,$,s,pt)}}Oc(t,m,E,L,q,et,c,l);return;case"select":$=m=E=k=null;for(c in a)if(L=a[c],a.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":$=L;default:s.hasOwnProperty(c)||Ie(t,n,c,null,s,L)}for(l in s)if(c=s[l],L=a[l],s.hasOwnProperty(l)&&(c!=null||L!=null))switch(l){case"value":c!==L&&(we=!0),k=c;break;case"defaultValue":c!==L&&(we=!0),E=c;break;case"multiple":c!==L&&(we=!0),m=c;default:c!==L&&Ie(t,n,l,c,s,L)}n=E,a=m,s=$,k!=null?er(t,!!a,k,!1):!!s!=!!a&&(n!=null?er(t,!!a,n,!0):er(t,!!a,a?[]:"",!1));return;case"textarea":$=k=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,n,E,null,s,l)}for(m in s)if(l=s[m],c=a[m],s.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(we=!0),k=l;break;case"defaultValue":l!==c&&(we=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Ie(t,n,m,l,s,c)}Wp(t,k,$);return;case"option":for(var Dt in a)if(k=a[Dt],a.hasOwnProperty(Dt)&&k!=null&&!s.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:Ie(t,n,Dt,null,s,k)}for(L in s)if(k=s[L],$=a[L],s.hasOwnProperty(L)&&k!==$&&(k!=null||$!=null))switch(L){case"selected":k!==$&&(we=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Ie(t,n,L,k,s,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)k=a[kt],a.hasOwnProperty(kt)&&k!=null&&!s.hasOwnProperty(kt)&&Ie(t,n,kt,null,s,k);for(q in s)if(k=s[q],$=a[q],s.hasOwnProperty(q)&&k!==$&&(k!=null||$!=null))switch(q){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Ie(t,n,q,k,s,$)}return;default:if(zc(n)){for(var le in a)k=a[le],a.hasOwnProperty(le)&&k!==void 0&&!s.hasOwnProperty(le)&&Ph(t,n,le,void 0,s,k);for(et in s)k=s[et],$=a[et],!s.hasOwnProperty(et)||k===$||k===void 0&&$===void 0||Ph(t,n,et,k,s,$);return}}for(var Y in a)k=a[Y],a.hasOwnProperty(Y)&&k!=null&&!s.hasOwnProperty(Y)&&Ie(t,n,Y,null,s,k);for(pt in s)k=s[pt],$=a[pt],!s.hasOwnProperty(pt)||k===$||k==null&&$==null||Ie(t,n,pt,k,s,$)}function iv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function DS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&iv(m)){for(m=0,E=l.responseEnd,s+=1;s<a.length;s++){var L=a[s],q=L.startTime;if(q>E)break;var et=L.transferSize,pt=L.initiatorType;et&&iv(pt)&&(L=L.responseEnd,m+=et*(L<E?1:(E-q)/(L-q)))}if(--s,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var zh=null,Ih=null;function tl(t){return t.nodeType===9?t:t.ownerDocument}function av(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function rv(t,n,a,s){return a=tl(a).createElement(t),a[bt]=s,a[Ut]=n,Nn(a,t,n),Ze(a),a}function Bh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Fh=null;function US(){var t=window.event;return t&&t.type==="popstate"?t===Fh?!1:(Fh=t,!0):(Fh=null,!1)}var Hh=typeof setTimeout=="function"?setTimeout:void 0,NS=typeof clearTimeout=="function"?clearTimeout:void 0,ov=typeof Promise=="function"?Promise:void 0,lv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hh,LS=typeof queueMicrotask=="function"?queueMicrotask:typeof ov<"u"?function(t){return ov.resolve(null).then(t).catch(OS)}:Hh;function OS(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function uv(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Fr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Wh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Wh(a);for(var c=a.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&Wh(t.ownerDocument.body);a=l}while(a);Fr(n)}function cv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function fv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function hv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function PS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Gh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return PS(n,a,t)}function zS(t){return t.documentElement.clientHeight}function IS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function BS(t,n,a,s,l,c,m,E,L){var q=n.nodeType===9?n:n.ownerDocument;try{var et=q.startViewTransition({update:function(){var k=q.defaultView,$=k.navigation&&k.navigation.transition,Dt=q.fonts.status;s();var kt=[];if(Dt==="loaded"&&(zS(q),q.fonts.status==="loading"&&kt.push(q.fonts.ready)),Dt=kt.length,t!==null)for(var le=t.suspenseyImages,Y=0,I=0;I<le.length;I++){var J=le[I];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<k.innerHeight&&dt.left<k.innerWidth){if(Y+=Lv(J),Y>Pu){kt.length=Dt;break}J=new Promise(IS.bind(J)),kt.push(J)}}}if(0<kt.length)return k=Promise.race([Promise.all(kt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),($?Promise.allSettled([$.finished,k]):k).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:a});q.__reactViewTransition=et;var pt=[];return et.ready.then(function(){for(var k=q.documentElement.getAnimations({subtree:!0}),$=0;$<k.length;$++){var Dt=k[$],kt=Dt.effect,le=kt.pseudoElement;if(le!=null&&le.startsWith("::view-transition")){pt.push(Dt),Dt=kt.getKeyframes();for(var Y=le=void 0,I=!0,J=0;J<Dt.length;J++){var dt=Dt[J],Ht=dt.width;if(le===void 0)le=Ht;else if(le!==Ht){I=!1;break}if(Ht=dt.height,Y===void 0)Y=Ht;else if(Y!==Ht){I=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}I&&le!==void 0&&Y!==void 0&&(kt.setKeyframes(Dt),I=getComputedStyle(kt.target,kt.pseudoElement),I.width!==le||I.height!==Y)&&(I=Dt[0],I.width=le,I.height=Y,I=Dt[Dt.length-1],I.width=le,I.height=Y,kt.setKeyframes(Dt))}}m()},function(k){q.__reactViewTransition===et&&(q.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&L(k)}finally{s(),l(),m()}}),et.finished.finally(function(){for(var k=0;k<pt.length;k++)pt[k].cancel();q.__reactViewTransition===et&&(q.__reactViewTransition=null),E()}),et}catch{return s(),l(),m(),null}}function zs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},zs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function dv(t){return{name:t,group:new zs("group",t),imagePair:new zs("image-pair",t),old:new zs("old",t),new:new zs("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(mv(c,t,n,a)===-1){var m=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(L){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,L):n.handleEvent(L)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Lr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),g(this._fragmentFiber.child,!1,FS,t,E,s)}this._eventListeners=c}};function FS(t,n,a,s){return S(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=mv(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=Lr(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,HS,t,a,l),s.splice(n,1),c!==null&&c()}};function HS(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Lr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function pv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function mv(t,n,a,s){if(t.length===0)return-1;s=pv(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&pv(c.optionsOrUseCapture)===s)return l}return-1}li.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,Lr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,Lr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){g(this._fragmentFiber.child,!0,gv,t,void 0,void 0)};function gv(t,n){return t.tag===6?!1:(t=S(t),JS(t,n))}li.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Vh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!gv(n[a],t);a--);};function Vh(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=tl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,GS,t,void 0,void 0))};function GS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,VS,t,void 0,void 0)};function VS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,XS,t,void 0,void 0);for(var a=n=0;a<wi.length;a++){var s=wi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):wi[n++]=s}wi.length=n}};function XS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var wi=[],Xh=!1;function kS(t,n,a){wi.push({fragmentInstance:t,observer:n,instance:a}),Xh||(Xh=!0,$S(function(){Xh=!1;var s=wi;wi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}li.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,YS,t,void 0,void 0),t};function YS(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Vh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),L=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||L||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||qS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function qS(t,n,a,s,l){var c=jt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=F(a,c,Q),n===null?n=!1:(g(n,!0,O,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=F(s,c,Q),n===null?n=!1:(g(n,!0,N,c,s),c=y,z=y=null,n=c!==null)),n):!1}function _v(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,Vh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),_v(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),_v(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function jS(t,n){return t=S(t),vv(t,n),!1}function vv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function yv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Lr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,E=0;E<wi.length;E++){var L=wi[E];(L.fragmentInstance!==n||L.observer!==c||L.instance!==t)&&(wi[m++]=L)}wi.length=m,c.observe(t)}),vv(t,n))}function WS(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Lr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?kS(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function kh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":kh(a),me(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function ZS(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function KS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function xv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function Yh(t){return t.data==="$?"||t.data==="$~"}function qh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function QS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var jh=null;function Sv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Mv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function JS(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function $S(t){lv(function(){lv(function(n){return t(n)})})}function Ev(t,n,a){switch(n=tl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Tv(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ie(t,n,s,null,CS,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),me(t)}function Wh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);me(t)}var Si=new Map,bv=new Set;function el(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var pa=Ct.d;Ct.d={f:tM,r:eM,D:nM,C:iM,L:aM,m:sM,X:oM,S:rM,M:lM};function tM(){var t=pa.f(),n=Au();return t||n}function eM(t){var n=Qe(t);n!==null&&n.tag===5&&n.type==="form"?Rg(n):pa.r(t)}var Or=typeof document>"u"?null:document;function Av(t,n,a){var s=Or;if(s&&typeof n=="string"&&n){var l=di(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),bv.has(l)||(bv.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Nn(n,"link",t),Ze(n),s.head.appendChild(n)))}}function nM(t){pa.D(t),Av("dns-prefetch",t,null)}function iM(t,n){pa.C(t,n),Av("preconnect",t,n)}function aM(t,n,a){pa.L(t,n,a);var s=Or;if(s&&t&&n){var l='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+di(a.imageSizes)+'"]')):l+='[href="'+di(t)+'"]';var c=l;switch(n){case"style":c=Pr(t);break;case"script":c=zr(t)}if(!(Si.has(c)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(nl(c))||n==="script"&&s.querySelector(il(c))))){var m=s.createElement("link");Nn(m,"link",t),n==="style"&&(m[Ve]=!0,m.onload=m.onerror=function(){Pn(m)}),Ze(m),s.head.appendChild(m)}}}function sM(t,n){pa.m(t,n);var a=Or;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+di(s)+'"][href="'+di(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=zr(t)}if(!Si.has(c)&&(t=P({rel:"modulepreload",href:t},n),Si.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(il(c)))return}s=a.createElement("link"),Nn(s,"link",t),Ze(s),a.head.appendChild(s)}}}function rM(t,n,a){pa.S(t,n,a);var s=Or;if(s&&t){var l=xn(s).hoistableStyles,c=Pr(t);n=n||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=s.querySelector(nl(c)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(c))&&Zh(t,a);var L=m=s.createElement("link");Ze(L),Nn(L,"link",t),L._p=new Promise(function(q,et){L.onload=q,L.onerror=et}),L.addEventListener("load",function(){E.loading|=1}),L.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Lu(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function oM(t,n){pa.X(t,n);var a=Or;if(a&&t){var s=xn(a).hoistableScripts,l=zr(t),c=s.get(l);c||(c=a.querySelector(il(l)),c||(t=P({src:t,async:!0},n),(n=Si.get(l))&&Kh(t,n),c=a.createElement("script"),Ze(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function lM(t,n){pa.M(t,n);var a=Or;if(a&&t){var s=xn(a).hoistableScripts,l=zr(t),c=s.get(l);c||(c=a.querySelector(il(l)),c||(t=P({src:t,async:!0,type:"module"},n),(n=Si.get(l))&&Kh(t,n),c=a.createElement("script"),Ze(c),Nn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function Rv(t,n,a,s){var l=(l=U.current)?el(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Pr(a.href),n=xn(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Pr(a.href);var c=xn(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(nl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=Si.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,c)),uM(l,t,c,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=xn(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Pr(t){return'href="'+di(t)+'"'}function nl(t){return'link[rel="stylesheet"]['+t+"]"}function Cv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function uM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=Pn.bind(null,n),Nn(n,"link",a),Ze(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function zr(t){return'[src="'+di(t)+'"]'}function il(t){return"script[async]"+t}function wv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(s)return n.instance=s,Ze(s),s;var l=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ze(s),Nn(s,"style",l),Lu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Pr(a.href);var c=t.querySelector(nl(l));if(c)return n.state.loading|=4,n.instance=c,Ze(c),c;s=Cv(a),(l=Si.get(l))&&Zh(s,l),c=(t.ownerDocument||t).createElement("link"),Ze(c);var m=c;return m._p=new Promise(function(E,L){m.onload=E,m.onerror=L}),Nn(c,"link",s),n.state.loading|=4,Lu(c,a.precedence,t),n.instance=c;case"script":return c=zr(a.src),(l=t.querySelector(il(c)))?(n.instance=l,Ze(l),l):(s=a,(l=Si.get(c))&&(s=P({},a),Kh(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ze(l),Nn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Lu(s,a.precedence,t));return n.instance}function Lu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,m=0;m<s.length;m++){var E=s[m];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Zh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Kh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ou=null;function Dv(t,n,a){if(Ou===null){var s=new Map,l=Ou=new Map;l.set(a,s)}else l=Ou,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ye]||c[bt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var E=s.get(m);E?E.push(c):s.set(m,[c])}}return s}function Qh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function cM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Uv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Nv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Lv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ov(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Lv(n),t.suspenseyImages.push(n)),t=dM.bind(t),n.decode().then(t,t))}function fM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Pr(s.href),c=n.querySelector(nl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=al.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ze(c);return}c=n.ownerDocument||n,s=Cv(s),(l=Si.get(l))&&Zh(s,l),c=c.createElement("link"),Ze(c);var m=c;m._p=new Promise(function(E,L){m.onload=E,m.onerror=L}),Nn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=al.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Pu=0;function hM(t,n){return t.stylesheets&&t.count===0&&Iu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Pu===0&&(Pu=62500*DS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Pu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Pv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Iu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function al(){this.count--,Pv(this)}function dM(){this.imgCount--,Pv(this)}var zu=null;function Iu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zu=new Map,n.forEach(pM,t),zu=null,al.call(t))}function pM(t,n){if(!(n.state.loading&4)){var a=zu.get(t);if(a)var s=a.get(null);else{a=new Map,zu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),s=m)}s&&a.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||s,c===s&&a.set(null,l),a.set(m,l),this.count++,s=al.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ir={$$typeof:ft,Provider:null,Consumer:null,_currentValue:Ue,_currentValue2:Ue,_threadCount:0};function mM(t,n,a,s,l,c,m,E,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yo(0),this.hiddenUpdates=yo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function zv(t,n,a,s,l,c,m,E,L,q,et,pt){return t=new mM(t,n,a,m,L,q,et,pt,E),n=1,c===!0&&(n|=24),c=Yn(3,null,null,n),t.current=c,c.stateNode=t,n=hf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},gf(c),t}function Iv(t){return t?(t=ur,t):ur}function Bv(t,n,a,s,l,c){l=Iv(l),s.context===null?s.context=l:s.pendingContext=l,s=Ia(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ba(t,s,n),a!==null&&(Zn(a,t,n),Po(a,t,n))}function Fv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Jh(t,n){Fv(t,n),(t=t.alternate)&&Fv(t,n)}function Hv(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&Zn(n,t,67108864),Jh(t,67108864)}}function Gv(t){if(t.tag===13||t.tag===31){var n=oi();n=at(n);var a=ys(t,n);a!==null&&Zn(a,t,n),Jh(t,n)}}var Br=!0;function gM(t,n,a,s){var l=Tt.T;Tt.T=null;var c=Ct.p;try{Ct.p=2,$h(t,n,a,s)}finally{Ct.p=c,Tt.T=l}}function _M(t,n,a,s){var l=Tt.T;Tt.T=null;var c=Ct.p;try{Ct.p=8,$h(t,n,a,s)}finally{Ct.p=c,Tt.T=l}}function $h(t,n,a,s){if(Br){var l=td(s);if(l===null)Oh(t,n,s,Bu,a),Xv(t,s);else if(yM(l,t,n,a,s))s.stopPropagation();else if(Xv(t,s),n&4&&-1<vM.indexOf(t)){for(;l!==null;){var c=Qe(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Pi(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var L=1<<31-On(m);E.entanglements[1]|=L,m&=~L}qi(c),(Ne&6)===0&&(Eu=V()+500,Qo(0))}}break;case 31:case 13:E=ys(c,2),E!==null&&Zn(E,c,2),Au(),Jh(c,2)}if(c=td(s),c===null&&Oh(t,n,s,Bu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Oh(t,n,s,null,a)}}function td(t){return t=Bc(t),ed(t)}var Bu=null;function ed(t){if(Bu=null,t=jt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Bu=t,null}function Vv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case ct:return 2;case vt:return 8;case zt:case Bt:return 32;case se:return 268435456;default:return 32}default:return 32}}var nd=!1,Ka=null,Qa=null,Ja=null,sl=new Map,rl=new Map,$a=[],vM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xv(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":rl.delete(n.pointerId)}}function ol(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Qe(n),n!==null&&Hv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function yM(t,n,a,s,l){switch(n){case"focusin":return Ka=ol(Ka,t,n,a,s,l),!0;case"dragenter":return Qa=ol(Qa,t,n,a,s,l),!0;case"mouseover":return Ja=ol(Ja,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return sl.set(c,ol(sl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,rl.set(c,ol(rl.get(c)||null,t,n,a,s,l)),!0}return!1}function kv(t){var n=jt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){Gv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){Gv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=td(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Ic=s,a.target.dispatchEvent(s),Ic=null}else return n=Qe(a),n!==null&&Hv(n),t.blockedOn=a,!1;n.shift()}return!0}function Yv(t,n,a){Fu(t)&&a.delete(n)}function xM(){nd=!1,Ka!==null&&Fu(Ka)&&(Ka=null),Qa!==null&&Fu(Qa)&&(Qa=null),Ja!==null&&Fu(Ja)&&(Ja=null),sl.forEach(Yv),rl.forEach(Yv)}function Hu(t,n){t.blockedOn===n&&(t.blockedOn=null,nd||(nd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,xM)))}var Gu=null;function qv(t){Gu!==t&&(Gu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Gu===t&&(Gu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ed(s||a)===null)continue;break}var c=Qe(a);c!==null&&(t.splice(n,3),n-=3,If(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Fr(t){function n(L){return Hu(L,t)}Ka!==null&&Hu(Ka,t),Qa!==null&&Hu(Qa,t),Ja!==null&&Hu(Ja,t),sl.forEach(n),rl.forEach(n);for(var a=0;a<$a.length;a++){var s=$a[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)kv(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],m=l[Ut]||null;if(typeof c=="function")m||qv(a);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Ut]||null)E=m.formAction;else if(ed(l)!==null)continue}else E=m.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),qv(a)}}}function jv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function id(t){this._internalRoot=t}Vu.prototype.render=id.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();Bv(a,s,t,n,null,null)},Vu.prototype.unmount=id.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Bv(t.current,2,null,t,null,null),Au(),n[Jt]=null}};function Vu(t){this._internalRoot=t}Vu.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&kv(t)}};var Wv=e.version;if(Wv!=="19.3.1")throw Error(r(527,Wv,"19.3.1"));Ct.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=v(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var SM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{Te=Xu.inject(SM),We=Xu}catch{}}return ul.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Ig,c=Bg,m=Fg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=zv(t,1,!1,null,null,a,s,null,l,c,m,jv),t[Jt]=n.current,Lh(t),new id(n)},ul.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Ig,m=Bg,E=Fg,L=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(L=a.formState)),n=zv(t,1,!0,n,a??null,s,l,L,c,m,E,jv),n.context=Iv(null),a=n.current,s=oi(),s=at(s),l=Ia(s),l.callback=null,Ba(a,l,s),a=s,n.current.lanes=a,gs(n,a),qi(n),t[Jt]=n.current,Lh(t),new Vu(n)},ul.version="19.3.1",ul}var a0;function UM(){if(a0)return rd.exports;a0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),rd.exports=DM(),rd.exports}var NM=UM();function LM(){const[o,e]=Le.useState(null),[i,r]=Le.useState(!1),u=Le.useRef(null);return Le.useEffect(()=>{let h=!0,d=null;const p=()=>{const _=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`,g=new WebSocket(_);u.current=g,g.onopen=()=>{h&&r(!0)},g.onmessage=x=>{if(h)try{const M=JSON.parse(x.data);M.type==="state"?e(M.data):M.type==="log"&&e(b=>b&&{...b,logs:[M.data,...b.logs||[]].slice(0,80)})}catch{}},g.onclose=()=>{h&&(r(!1),d=setTimeout(p,2e3))}};return p(),()=>{var v;h=!1,d&&clearTimeout(d),(v=u.current)==null||v.close()}},[]),{state:o,wsConnected:i,sendCommand:h=>{var d;((d=u.current)==null?void 0:d.readyState)===1&&u.current.send(JSON.stringify(h))}}}function s0(o,e,i,r,u){const f=[];for(let h=0;h<e/2;h++){const d=(h+1)*2;o>=d?f.push(i):o>=d-1?f.push(r):f.push(u)}return f.join("")}function OM({state:o}){var d,p;const e=(o==null?void 0:o.snapshot)||{},i=(o==null?void 0:o.brain)||{},r=e.position||{x:0,y:0,z:0},u=e.xp||{level:0,progress:0},f=s0(Math.round(e.health??0),20,"❤️","💔","🖤"),h=s0(Math.round(e.food??0),20,"🍗","🍖","🦴");return it.jsxs("div",{className:"panel",style:{gap:"10px"},children:[it.jsx("h3",{children:"Bot Status & Brain"}),it.jsxs("div",{className:"mc-bars",children:[it.jsxs("div",{className:"mc-bar-row",children:[it.jsx("span",{style:{width:64,color:"#9ca3af"},children:"Health:"}),it.jsx("span",{style:{letterSpacing:1},children:f}),it.jsxs("span",{style:{marginLeft:"auto",color:"#f87171"},children:[(e.health??0).toFixed(1),"/20"]})]}),it.jsxs("div",{className:"mc-bar-row",children:[it.jsx("span",{style:{width:64,color:"#9ca3af"},children:"Hunger:"}),it.jsx("span",{style:{letterSpacing:1},children:h}),it.jsxs("span",{style:{marginLeft:"auto",color:"#fbbf24"},children:[e.food??0,"/20"]})]}),it.jsxs("div",{className:"mc-bar-row",children:[it.jsxs("span",{style:{width:64,color:"#9ca3af"},children:["XP Lvl ",u.level,":"]}),it.jsx("div",{className:"mc-xp-track",children:it.jsx("div",{className:"mc-xp-fill",style:{width:`${Math.round((u.progress||0)*100)}%`}})})]})]}),it.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:8,fontSize:12,background:"#11141c",padding:8,borderRadius:6},children:[it.jsxs("div",{children:[it.jsx("span",{style:{color:"#9ca3af"},children:"Pos:"})," ",r.x,", ",r.y,", ",r.z]}),it.jsxs("div",{children:[it.jsx("span",{style:{color:"#9ca3af"},children:"Dim:"})," ",e.dimension||"overworld"]}),it.jsxs("div",{children:[it.jsx("span",{style:{color:"#9ca3af"},children:"Time:"})," ",e.timeOfDay??0," ",e.isNight?"(Night)":"(Day)"]})]}),it.jsxs("div",{style:{background:"#11141c",padding:8,borderRadius:6},children:[it.jsxs("div",{style:{marginBottom:4},children:[it.jsx("strong",{style:{color:"#4ade80"},children:"Current Goal:"})," ",i.activeTask?`${i.activeTask.type} (p=${i.activeTask.priority})`:"Idle"]}),it.jsxs("div",{style:{color:"#93c5fd",fontSize:12,marginBottom:6},children:[it.jsx("strong",{children:"Reasoning:"})," ",i.currentReason||"—"]}),it.jsxs("div",{style:{fontSize:11,color:"#9ca3af"},children:[it.jsxs("strong",{children:["Queue (",((d=i.queue)==null?void 0:d.length)||0,"):"]})," ",(p=i.queue)!=null&&p.length?i.queue.map(v=>`${v.type}[${v.status}]`).join(" → "):"empty"]})]}),it.jsx("h3",{style:{marginTop:4,marginBottom:0},children:"Live Log"}),it.jsx("div",{className:"log-box",children:((o==null?void 0:o.logs)||[]).map((v,_)=>it.jsxs("div",{className:`log-line ${v.level||"info"}`,children:[it.jsxs("span",{style:{color:"#6b7280"},children:["[",new Date(v.timestamp).toLocaleTimeString(),"]"]})," ",v.message]},_))})]})}function Is({item:o,placeholder:e}){const i=o?`${o.displayName||o.name} x${o.count}${o.maxDurability?` (${o.maxDurability-(o.durabilityUsed||0)}/${o.maxDurability})`:""}`:e||"Empty",r=(o==null?void 0:o.maxDurability)>0?Math.max(0,Math.min(100,(o.maxDurability-(o.durabilityUsed||0))/o.maxDurability*100)):null;return it.jsx("div",{className:"mc-slot",title:i,children:o?it.jsxs(it.Fragment,{children:[it.jsx("span",{className:"mc-slot-label",children:o.name.replace(/_/g," ")}),o.count>1&&it.jsx("span",{className:"mc-count",children:o.count}),r!==null&&it.jsx("div",{className:"mc-durability",children:it.jsx("div",{className:"mc-durability-fill",style:{width:`${r}%`,background:r>50?"#22c55e":r>20?"#eab308":"#ef4444"}})})]}):it.jsx("span",{style:{opacity:.35,fontSize:9},children:e||""})})}function PM({snapshot:o}){const e=(o==null?void 0:o.inventory)||[],i=(o==null?void 0:o.equipment)||{},r=new Map(e.map(h=>[h.slot,h])),u=Array.from({length:27},(h,d)=>r.get(9+d)||null),f=Array.from({length:9},(h,d)=>r.get(36+d)||null);return it.jsxs("div",{className:"panel",children:[it.jsx("h3",{children:"Inventory (Minecraft GUI)"}),it.jsxs("div",{className:"mc-inv",children:[it.jsxs("div",{className:"mc-inv-top",children:[it.jsxs("div",{style:{display:"flex",gap:2},children:[it.jsx(Is,{item:i.head,placeholder:"Helm"}),it.jsx(Is,{item:i.torso,placeholder:"Chest"}),it.jsx(Is,{item:i.legs,placeholder:"Legs"}),it.jsx(Is,{item:i.feet,placeholder:"Boots"})]}),it.jsxs("div",{style:{marginLeft:"auto",display:"flex",alignItems:"center",gap:6},children:[it.jsx("span",{style:{fontSize:11,fontWeight:600},children:"Offhand:"}),it.jsx(Is,{item:i.offhand,placeholder:"Off"})]})]}),it.jsx("div",{className:"mc-grid-9",style:{marginBottom:8},children:u.map((h,d)=>it.jsx(Is,{item:h},9+d))}),it.jsx("div",{className:"mc-grid-9",children:f.map((h,d)=>it.jsx(Is,{item:h},36+d))})]})]})}const zM=["misc","ores","tools","blocks","food","redstone"];function IM({chests:o=[],sendCommand:e}){const[i,r]=Le.useState(""),[u,f]=Le.useState(null),h=_=>`${_.pos.x},${_.pos.y},${_.pos.z}`,d=o.find(_=>h(_)===u)||o[0]||null,p=i.trim()?o.flatMap(_=>(_.items||[]).filter(g=>g.name.toLowerCase().includes(i.toLowerCase())).map(g=>({chest:_,item:g}))):[],v=async(_,g)=>{await fetch("/api/chests/assign",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({posKey:_,category:g})})};return it.jsxs("div",{className:"panel",style:{gap:8},children:[it.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[it.jsxs("h3",{style:{margin:0},children:["Chests & Sorter (",o.length,")"]}),it.jsxs("div",{style:{display:"flex",gap:6},children:[it.jsx("button",{className:"btn",onClick:()=>e({type:"task",taskType:"scan_chests",reason:"Scan nearby chests"}),children:"Scan"}),it.jsx("button",{className:"btn",onClick:()=>e({type:"task",taskType:"sort_chests",reason:"Sort chests"}),children:"Sort Chests"})]})]}),it.jsx("input",{type:"text",value:i,onChange:_=>r(_.target.value),placeholder:"Search chests (e.g. 'iron', 'oak')...",style:{background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"5px 8px"}}),i.trim()&&it.jsx("div",{style:{fontSize:11,background:"#11141c",padding:6,borderRadius:6},children:p.length===0?it.jsxs("span",{style:{color:"#9ca3af"},children:['No items matching "',i,'"']}):p.map((_,g)=>it.jsxs("div",{children:[it.jsx("strong",{children:_.item.name})," x",_.item.count," @ (",_.chest.pos.x,", ",_.chest.pos.y,", ",_.chest.pos.z,") [",_.chest.category||"misc","]"]},g))}),o.length>0&&it.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:o.map(_=>{const g=h(_),x=d&&h(d)===g;return it.jsxs("button",{className:`btn ${x?"primary":""}`,onClick:()=>f(g),children:[_.type," (",_.pos.x,",",_.pos.y,",",_.pos.z,") [",_.category||"misc","]"]},g)})}),d&&it.jsxs("div",{className:"mc-inv",children:[it.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[it.jsxs("span",{style:{fontWeight:700,fontSize:11},children:[d.type," @ ",h(d)]}),it.jsx("select",{value:d.category||"misc",onChange:_=>v(h(d),_.target.value),style:{fontSize:11},children:zM.map(_=>it.jsx("option",{value:_,children:_},_))})]}),it.jsx("div",{className:"mc-grid-9",children:Array.from({length:d.slotsCount||27},(_,g)=>{const x=(d.items||[]).find(M=>M.slot===g);return it.jsx("div",{className:"mc-slot",title:x?`${x.displayName||x.name} x${x.count}`:"Empty",children:x&&it.jsxs(it.Fragment,{children:[it.jsx("span",{className:"mc-slot-label",children:x.name.replace(/_/g," ")}),x.count>1&&it.jsx("span",{className:"mc-count",children:x.count})]})},g)})})]})]})}function BM({sendCommand:o}){const[e,i]=Le.useState(""),[r,u]=Le.useState(""),f=h=>{h.preventDefault(),e.trim()&&(o({type:"chat",text:e.trim()}),i(""))};return it.jsx("div",{className:"panel",style:{gridColumn:"1 / -1",gap:10},children:it.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8},children:[it.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[it.jsx("button",{className:"btn danger",onClick:()=>o({type:"emergency_stop"}),children:"EMERGENCY STOP"}),it.jsx("button",{className:"btn",onClick:()=>o({type:"task",taskType:"collect_resource",params:{resource:"oak_log",count:16},reason:"Collect 16 oak logs"}),children:"Collect 16 Oak Logs"}),it.jsx("button",{className:"btn",onClick:()=>o({type:"task",taskType:"mine_ore",params:{ore:"iron_ore",count:10},reason:"Mine 10 iron ore"}),children:"Mine 10 Iron"}),it.jsx("button",{className:"btn",onClick:()=>o({type:"task",taskType:"collect_resource",params:{resource:"sand",count:16},reason:"Gather 16 sand"}),children:"Gather Sand"}),it.jsx("button",{className:"btn",onClick:()=>o({type:"task",taskType:"go_home",reason:"Return to home base"}),children:"Go Home"}),it.jsx("button",{className:"btn",onClick:()=>o({type:"task",taskType:"fish",params:{count:5},reason:"Fish 5 items"}),children:"Fish"}),it.jsx("button",{className:"btn",onClick:()=>o({type:"task",taskType:"build_blueprint",params:{blueprint:"shelter"},reason:"Build shelter blueprint"}),children:"Build Shelter"}),it.jsxs("div",{style:{display:"flex",gap:4},children:[it.jsx("input",{type:"text",value:r,onChange:h=>u(h.target.value),placeholder:"Player...",style:{width:90,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"5px 8px"}}),it.jsx("button",{className:"btn",onClick:()=>r.trim()&&o({type:"task",taskType:"follow_player",params:{username:r.trim()},reason:`Follow ${r.trim()}`}),children:"Follow"})]})]}),it.jsxs("form",{onSubmit:f,style:{display:"flex",gap:6,flex:1,maxWidth:420},children:[it.jsx("input",{type:"text",value:e,onChange:h=>i(h.target.value),placeholder:"Send chat message as bot...",style:{flex:1,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"6px 10px"}}),it.jsx("button",{className:"btn primary",type:"submit",children:"Send"})]})]})})}function FM({state:o}){const e=(o==null?void 0:o.llm)||{},i=(o==null?void 0:o.llmConfig)||{},[r,u]=Le.useState(i.baseUrl||"http://localhost:11434/v1"),[f,h]=Le.useState(i.model||"qwen3:4b"),[d,p]=Le.useState(i.temperature??.6),[v,_]=Le.useState(""),[g,x]=Le.useState(!1),M=Le.useRef(!1);Le.useEffect(()=>{!g&&!M.current&&(o!=null&&o.llmConfig)&&(u(o.llmConfig.baseUrl||"http://localhost:11434/v1"),h(o.llmConfig.model||"qwen3:4b"),p(o.llmConfig.temperature??.6),x(!0))},[o==null?void 0:o.llmConfig,g]);const b=async S=>{S.preventDefault(),await fetch("/api/llm/config",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({baseUrl:r,model:f,temperature:Number(d)})})},C=async S=>{S.preventDefault(),v.trim()&&(await fetch("/api/nl-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:v.trim()})}),_(""))};return it.jsxs("div",{className:"panel",style:{gap:8},children:[it.jsx("h3",{children:"Local LLM Strategist (Qwen3 4B)"}),it.jsxs("form",{onSubmit:C,style:{display:"flex",gap:6},children:[it.jsx("input",{type:"text",value:v,onChange:S=>_(S.target.value),placeholder:'Natural language command (e.g. "get me 10 iron and smelt it")...',style:{flex:1,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"5px 8px"}}),it.jsx("button",{className:"btn primary",type:"submit",children:"Plan"})]}),it.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:8,background:"#11141c",padding:8,borderRadius:6,fontSize:12},children:[it.jsxs("div",{children:[it.jsx("span",{style:{color:"#9ca3af"},children:"Intent:"})," ",e.lastIntent||"—"]}),it.jsxs("div",{children:[it.jsx("span",{style:{color:"#9ca3af"},children:"Latency:"})," ",e.lastLatencyMs?`${e.lastLatencyMs}ms`:"—"]}),it.jsxs("div",{children:[it.jsx("span",{style:{color:"#9ca3af"},children:"Tokens:"})," ",e.lastTokens||0]})]}),it.jsxs("div",{style:{background:"#11141c",padding:8,borderRadius:6,fontSize:12},children:[it.jsx("strong",{children:"Thought:"})," ",e.lastThought||"No LLM thoughts yet"]}),e.lastInvalidResponse&&it.jsxs("div",{style:{background:"#2a1215",border:"1px solid #7f1d1d",padding:6,borderRadius:6,fontSize:11,color:"#fca5a5"},children:[it.jsx("strong",{children:"Last Invalid Response:"})," ",e.lastInvalidResponse]}),it.jsxs("form",{onSubmit:b,style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:11},children:[it.jsx("input",{type:"text",value:r,onChange:S=>{M.current=!0,u(S.target.value)},placeholder:"Base URL",style:{flex:2,minWidth:150,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 6px"}}),it.jsx("input",{type:"text",value:f,onChange:S=>{M.current=!0,h(S.target.value)},placeholder:"Model",style:{flex:1,minWidth:100,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 6px"}}),it.jsx("input",{type:"number",step:"0.05",min:"0",max:"2",value:d,onChange:S=>{M.current=!0,p(S.target.value)},style:{width:60,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 6px"}}),it.jsx("button",{className:"btn",type:"submit",children:"Save LLM"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dp="172",io={ROTATE:0,DOLLY:1,PAN:2},eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},HM=0,r0=1,GM=2,uy=1,VM=2,xa=3,hs=0,ti=1,Sa=2,us=0,ao=1,o0=2,l0=3,u0=4,XM=5,Ys=100,kM=101,YM=102,qM=103,jM=104,WM=200,ZM=201,KM=202,QM=203,Vd=204,Xd=205,JM=206,$M=207,tE=208,eE=209,nE=210,iE=211,aE=212,sE=213,rE=214,kd=0,Yd=1,qd=2,oo=3,jd=4,Wd=5,Zd=6,Kd=7,Up=0,oE=1,lE=2,cs=0,uE=1,cE=2,fE=3,hE=4,dE=5,pE=6,mE=7,cy=300,lo=301,uo=302,Qd=303,Jd=304,Rc=306,$d=1e3,js=1001,tp=1002,hi=1003,gE=1004,ku=1005,Wi=1006,cd=1007,Ws=1008,Aa=1009,fy=1010,hy=1011,_l=1012,Np=1013,Ks=1014,Ma=1015,vl=1016,Lp=1017,Op=1018,co=1020,dy=35902,py=1021,my=1022,Oi=1023,gy=1024,_y=1025,so=1026,fo=1027,vy=1028,Pp=1029,yy=1030,zp=1031,Ip=1033,mc=33776,gc=33777,_c=33778,vc=33779,ep=35840,np=35841,ip=35842,ap=35843,sp=36196,rp=37492,op=37496,lp=37808,up=37809,cp=37810,fp=37811,hp=37812,dp=37813,pp=37814,mp=37815,gp=37816,_p=37817,vp=37818,yp=37819,xp=37820,Sp=37821,yc=36492,Mp=36494,Ep=36495,xy=36283,Tp=36284,bp=36285,Ap=36286,_E=3200,vE=3201,Sy=0,yE=1,ls="",fi="srgb",ho="srgb-linear",Mc="linear",He="srgb",Hr=7680,c0=519,xE=512,SE=513,ME=514,My=515,EE=516,TE=517,bE=518,AE=519,f0=35044,h0="300 es",Ea=2e3,Ec=2001;class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const u=this._listeners[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xc=Math.PI/180,Rp=180/Math.PI;function yl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function ve(o,e,i){return Math.max(e,Math.min(i,o))}function RE(o,e){return(o%e+e)%e}function fd(o,e,i){return(1-i)*o+i*e}function cl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Kn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const CE={DEG2RAD:xc};class ce{constructor(e=0,i=0){ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(e,i,r,u,f,h,d,p,v){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,p,v)}set(e,i,r,u,f,h,d,p,v){const _=this.elements;return _[0]=e,_[1]=u,_[2]=d,_[3]=i,_[4]=f,_[5]=p,_[6]=r,_[7]=h,_[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],v=r[1],_=r[4],g=r[7],x=r[2],M=r[5],b=r[8],C=u[0],S=u[3],y=u[6],z=u[1],O=u[4],N=u[7],Q=u[2],F=u[5],P=u[8];return f[0]=h*C+d*z+p*Q,f[3]=h*S+d*O+p*F,f[6]=h*y+d*N+p*P,f[1]=v*C+_*z+g*Q,f[4]=v*S+_*O+g*F,f[7]=v*y+_*N+g*P,f[2]=x*C+M*z+b*Q,f[5]=x*S+M*O+b*F,f[8]=x*y+M*N+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],v=e[7],_=e[8];return i*h*_-i*d*v-r*f*_+r*d*p+u*f*v-u*h*p}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],v=e[7],_=e[8],g=_*h-d*v,x=d*p-_*f,M=v*f-h*p,b=i*g+r*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=g*C,e[1]=(u*v-_*r)*C,e[2]=(d*r-u*h)*C,e[3]=x*C,e[4]=(_*i-u*p)*C,e[5]=(u*f-d*i)*C,e[6]=M*C,e[7]=(r*p-v*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const p=Math.cos(f),v=Math.sin(f);return this.set(r*p,r*v,-r*(p*h+v*d)+h+e,-u*v,u*p,-u*(-v*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(hd.makeScale(e,i)),this}rotate(e){return this.premultiply(hd.makeRotation(-e)),this}translate(e,i){return this.premultiply(hd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hd=new ue;function Ey(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Tc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function wE(){const o=Tc("canvas");return o.style.display="block",o}const d0={};function to(o){o in d0||(d0[o]=!0,console.warn(o))}function DE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function UE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function NE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const p0=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LE(){const o={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(u.r=ba(u.r),u.g=ba(u.g),u.b=ba(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(u.r=ro(u.r),u.g=ro(u.g),u.b=ro(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===ls?Mc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ho]:{primaries:e,whitePoint:r,transfer:Mc,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:r,transfer:He,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),o}const De=LE();function ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ro(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gr;class OE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=Tc("canvas")),Gr.width=e.width,Gr.height=e.height;const r=Gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Tc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=ba(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ba(i[r]/255)*255):i[r]=ba(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let PE=0;class Ty{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=yl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(dd(u[h].image)):f.push(dd(u[h]))}else f=dd(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function dd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?OE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zE=0;class kn extends $s{constructor(e=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,r=js,u=js,f=Wi,h=Ws,d=Oi,p=Aa,v=kn.DEFAULT_ANISOTROPY,_=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=yl(),this.name="",this.source=new Ty(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=v,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $d:e.x=e.x-Math.floor(e.x);break;case js:e.x=e.x<0?0:1;break;case tp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $d:e.y=e.y-Math.floor(e.y);break;case js:e.y=e.y<0?0:1;break;case tp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=cy;kn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,i=0,r=0,u=1){an.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const p=e.elements,v=p[0],_=p[4],g=p[8],x=p[1],M=p[5],b=p[9],C=p[2],S=p[6],y=p[10];if(Math.abs(_-x)<.01&&Math.abs(g-C)<.01&&Math.abs(b-S)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+C)<.1&&Math.abs(b+S)<.1&&Math.abs(v+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(v+1)/2,N=(M+1)/2,Q=(y+1)/2,F=(_+x)/4,P=(g+C)/4,X=(b+S)/4;return O>N&&O>Q?O<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(O),u=F/r,f=P/r):N>Q?N<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(N),r=F/u,f=X/u):Q<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(Q),r=P/f,u=X/f),this.set(r,u,f,i),this}let z=Math.sqrt((S-b)*(S-b)+(g-C)*(g-C)+(x-_)*(x-_));return Math.abs(z)<.001&&(z=1),this.x=(S-b)/z,this.y=(g-C)/z,this.z=(x-_)/z,this.w=Math.acos((v+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this.w=ve(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this.w=ve(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class IE extends $s{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new an(0,0,e,i),this.scissorTest=!1,this.viewport=new an(0,0,e,i);const u={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new kn(u,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,u=e.textures.length;r<u;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new Ty(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends IE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class by extends kn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=hi,this.minFilter=hi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BE extends kn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=hi,this.minFilter=hi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let p=r[u+0],v=r[u+1],_=r[u+2],g=r[u+3];const x=f[h+0],M=f[h+1],b=f[h+2],C=f[h+3];if(d===0){e[i+0]=p,e[i+1]=v,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=b,e[i+3]=C;return}if(g!==C||p!==x||v!==M||_!==b){let S=1-d;const y=p*x+v*M+_*b+g*C,z=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){const Q=Math.sqrt(O),F=Math.atan2(Q,y*z);S=Math.sin(S*F)/Q,d=Math.sin(d*F)/Q}const N=d*z;if(p=p*S+x*N,v=v*S+M*N,_=_*S+b*N,g=g*S+C*N,S===1-d){const Q=1/Math.sqrt(p*p+v*v+_*_+g*g);p*=Q,v*=Q,_*=Q,g*=Q}}e[i]=p,e[i+1]=v,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],p=r[u+1],v=r[u+2],_=r[u+3],g=f[h],x=f[h+1],M=f[h+2],b=f[h+3];return e[i]=d*b+_*g+p*M-v*x,e[i+1]=p*b+_*x+v*g-d*M,e[i+2]=v*b+_*M+d*x-p*g,e[i+3]=_*b-d*g-p*x-v*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,v=d(r/2),_=d(u/2),g=d(f/2),x=p(r/2),M=p(u/2),b=p(f/2);switch(h){case"XYZ":this._x=x*_*g+v*M*b,this._y=v*M*g-x*_*b,this._z=v*_*b+x*M*g,this._w=v*_*g-x*M*b;break;case"YXZ":this._x=x*_*g+v*M*b,this._y=v*M*g-x*_*b,this._z=v*_*b-x*M*g,this._w=v*_*g+x*M*b;break;case"ZXY":this._x=x*_*g-v*M*b,this._y=v*M*g+x*_*b,this._z=v*_*b+x*M*g,this._w=v*_*g-x*M*b;break;case"ZYX":this._x=x*_*g-v*M*b,this._y=v*M*g+x*_*b,this._z=v*_*b-x*M*g,this._w=v*_*g+x*M*b;break;case"YZX":this._x=x*_*g+v*M*b,this._y=v*M*g+x*_*b,this._z=v*_*b-x*M*g,this._w=v*_*g-x*M*b;break;case"XZY":this._x=x*_*g-v*M*b,this._y=v*M*g-x*_*b,this._z=v*_*b+x*M*g,this._w=v*_*g+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],p=i[9],v=i[2],_=i[6],g=i[10],x=r+d+g;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(_-p)*M,this._y=(f-v)*M,this._z=(h-u)*M}else if(r>d&&r>g){const M=2*Math.sqrt(1+r-d-g);this._w=(_-p)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+v)/M}else if(d>g){const M=2*Math.sqrt(1+d-r-g);this._w=(f-v)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+g-r-d);this._w=(h-u)/M,this._x=(f+v)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,p=i._y,v=i._z,_=i._w;return this._x=r*_+h*d+u*v-f*p,this._y=u*_+h*p+f*d-r*v,this._z=f*_+h*v+r*p-u*d,this._w=h*_-r*d-u*p-f*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=u,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const v=Math.sqrt(p),_=Math.atan2(v,d),g=Math.sin((1-i)*_)/v,x=Math.sin(i*_)/v;return this._w=h*g+this._w*x,this._x=r*g+this._x*x,this._y=u*g+this._y*x,this._z=f*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,r=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(g0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(g0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,p=e.w,v=2*(h*u-d*r),_=2*(d*i-f*u),g=2*(f*r-h*i);return this.x=i+p*v+h*g-d*_,this.y=r+p*_+d*v-f*g,this.z=u+p*g+f*_-h*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=u*p-f*d,this.y=f*h-r*p,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pd.copy(this).projectOnVector(e),this.sub(pd)}reflect(e){return this.sub(pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pd=new nt,g0=new Js;class xl{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Yu.copy(r.boundingBox)),Yu.applyMatrix4(e.matrixWorld),this.union(Yu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),qu.subVectors(this.max,fl),Vr.subVectors(e.a,fl),Xr.subVectors(e.b,fl),kr.subVectors(e.c,fl),es.subVectors(Xr,Vr),ns.subVectors(kr,Xr),Bs.subVectors(Vr,kr);let i=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Bs.z,Bs.y,es.z,0,-es.x,ns.z,0,-ns.x,Bs.z,0,-Bs.x,-es.y,es.x,0,-ns.y,ns.x,0,-Bs.y,Bs.x,0];return!md(i,Vr,Xr,kr,qu)||(i=[1,0,0,0,1,0,0,0,1],!md(i,Vr,Xr,kr,qu))?!1:(ju.crossVectors(es,ns),i=[ju.x,ju.y,ju.z],md(i,Vr,Xr,kr,qu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ma=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Di=new nt,Yu=new xl,Vr=new nt,Xr=new nt,kr=new nt,es=new nt,ns=new nt,Bs=new nt,fl=new nt,qu=new nt,ju=new nt,Fs=new nt;function md(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){Fs.fromArray(o,f);const d=u.x*Math.abs(Fs.x)+u.y*Math.abs(Fs.y)+u.z*Math.abs(Fs.z),p=e.dot(Fs),v=i.dot(Fs),_=r.dot(Fs);if(Math.max(-Math.max(p,v,_),Math.min(p,v,_))>d)return!1}return!0}const FE=new xl,hl=new nt,gd=new nt;class Cc{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):FE.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(hl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(gd)),this.expandByPoint(hl.copy(e.center).sub(gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ga=new nt,_d=new nt,Wu=new nt,is=new nt,vd=new nt,Zu=new nt,yd=new nt;class Bp{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ga.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,i),ga.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){_d.copy(e).add(i).multiplyScalar(.5),Wu.copy(i).sub(e).normalize(),is.copy(this.origin).sub(_d);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Wu),d=is.dot(this.direction),p=-is.dot(Wu),v=is.lengthSq(),_=Math.abs(1-h*h);let g,x,M,b;if(_>0)if(g=h*p-d,x=h*d-p,b=f*_,g>=0)if(x>=-b)if(x<=b){const C=1/_;g*=C,x*=C,M=g*(g+h*x+2*d)+x*(h*g+x+2*p)+v}else x=f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+v;else x=-f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+v;else x<=-b?(g=Math.max(0,-(-h*f+d)),x=g>0?-f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+v):x<=b?(g=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+v):(g=Math.max(0,-(h*f+d)),x=g>0?f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+v);else x=h>0?-f:f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+v;return r&&r.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(_d).addScaledVector(Wu,x),M}intersectSphere(e,i){ga.subVectors(e.center,this.origin);const r=ga.dot(this.direction),u=ga.dot(ga)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,p;const v=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return v>=0?(r=(e.min.x-x.x)*v,u=(e.max.x-x.x)*v):(r=(e.max.x-x.x)*v,u=(e.min.x-x.x)*v),_>=0?(f=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(f=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),r>p||d>u)||((d>r||r!==r)&&(r=d),(p<u||u!==u)&&(u=p),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,i,r,u,f){vd.subVectors(i,e),Zu.subVectors(r,e),yd.crossVectors(vd,Zu);let h=this.direction.dot(yd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;is.subVectors(this.origin,e);const p=d*this.direction.dot(Zu.crossVectors(is,Zu));if(p<0)return null;const v=d*this.direction.dot(vd.cross(is));if(v<0||p+v>h)return null;const _=-d*is.dot(yd);return _<0?null:this.at(_/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,r,u,f,h,d,p,v,_,g,x,M,b,C,S){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,p,v,_,g,x,M,b,C,S)}set(e,i,r,u,f,h,d,p,v,_,g,x,M,b,C,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=u,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=v,y[6]=_,y[10]=g,y[14]=x,y[3]=M,y[7]=b,y[11]=C,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,u=1/Yr.setFromMatrixColumn(e,0).length(),f=1/Yr.setFromMatrixColumn(e,1).length(),h=1/Yr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(u),v=Math.sin(u),_=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const x=h*_,M=h*g,b=d*_,C=d*g;i[0]=p*_,i[4]=-p*g,i[8]=v,i[1]=M+b*v,i[5]=x-C*v,i[9]=-d*p,i[2]=C-x*v,i[6]=b+M*v,i[10]=h*p}else if(e.order==="YXZ"){const x=p*_,M=p*g,b=v*_,C=v*g;i[0]=x+C*d,i[4]=b*d-M,i[8]=h*v,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=M*d-b,i[6]=C+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*_,M=p*g,b=v*_,C=v*g;i[0]=x-C*d,i[4]=-h*g,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*_,i[9]=C-x*d,i[2]=-h*v,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*_,M=h*g,b=d*_,C=d*g;i[0]=p*_,i[4]=b*v-M,i[8]=x*v+C,i[1]=p*g,i[5]=C*v+x,i[9]=M*v-b,i[2]=-v,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*v,b=d*p,C=d*v;i[0]=p*_,i[4]=C-x*g,i[8]=b*g+M,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-v*_,i[6]=M*g+b,i[10]=x-C*g}else if(e.order==="XZY"){const x=h*p,M=h*v,b=d*p,C=d*v;i[0]=p*_,i[4]=-g,i[8]=v*_,i[1]=x*g+C,i[5]=h*_,i[9]=M*g-b,i[2]=b*g-M,i[6]=d*_,i[10]=C*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HE,e,GE)}lookAt(e,i,r){const u=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),as.crossVectors(r,ui),as.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),as.crossVectors(r,ui)),as.normalize(),Ku.crossVectors(ui,as),u[0]=as.x,u[4]=Ku.x,u[8]=ui.x,u[1]=as.y,u[5]=Ku.y,u[9]=ui.y,u[2]=as.z,u[6]=Ku.z,u[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],v=r[12],_=r[1],g=r[5],x=r[9],M=r[13],b=r[2],C=r[6],S=r[10],y=r[14],z=r[3],O=r[7],N=r[11],Q=r[15],F=u[0],P=u[4],X=u[8],D=u[12],A=u[1],H=u[5],ut=u[9],rt=u[13],ot=u[2],ft=u[6],G=u[10],lt=u[14],Z=u[3],xt=u[7],St=u[11],Gt=u[15];return f[0]=h*F+d*A+p*ot+v*Z,f[4]=h*P+d*H+p*ft+v*xt,f[8]=h*X+d*ut+p*G+v*St,f[12]=h*D+d*rt+p*lt+v*Gt,f[1]=_*F+g*A+x*ot+M*Z,f[5]=_*P+g*H+x*ft+M*xt,f[9]=_*X+g*ut+x*G+M*St,f[13]=_*D+g*rt+x*lt+M*Gt,f[2]=b*F+C*A+S*ot+y*Z,f[6]=b*P+C*H+S*ft+y*xt,f[10]=b*X+C*ut+S*G+y*St,f[14]=b*D+C*rt+S*lt+y*Gt,f[3]=z*F+O*A+N*ot+Q*Z,f[7]=z*P+O*H+N*ft+Q*xt,f[11]=z*X+O*ut+N*G+Q*St,f[15]=z*D+O*rt+N*lt+Q*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],p=e[9],v=e[13],_=e[2],g=e[6],x=e[10],M=e[14],b=e[3],C=e[7],S=e[11],y=e[15];return b*(+f*p*g-u*v*g-f*d*x+r*v*x+u*d*M-r*p*M)+C*(+i*p*M-i*v*x+f*h*x-u*h*M+u*v*_-f*p*_)+S*(+i*v*g-i*d*M-f*h*g+r*h*M+f*d*_-r*v*_)+y*(-u*d*_-i*p*g+i*d*x+u*h*g-r*h*x+r*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],v=e[7],_=e[8],g=e[9],x=e[10],M=e[11],b=e[12],C=e[13],S=e[14],y=e[15],z=g*S*v-C*x*v+C*p*M-d*S*M-g*p*y+d*x*y,O=b*x*v-_*S*v-b*p*M+h*S*M+_*p*y-h*x*y,N=_*C*v-b*g*v+b*d*M-h*C*M-_*d*y+h*g*y,Q=b*g*p-_*C*p-b*d*x+h*C*x+_*d*S-h*g*S,F=i*z+r*O+u*N+f*Q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=z*P,e[1]=(C*x*f-g*S*f-C*u*M+r*S*M+g*u*y-r*x*y)*P,e[2]=(d*S*f-C*p*f+C*u*v-r*S*v-d*u*y+r*p*y)*P,e[3]=(g*p*f-d*x*f-g*u*v+r*x*v+d*u*M-r*p*M)*P,e[4]=O*P,e[5]=(_*S*f-b*x*f+b*u*M-i*S*M-_*u*y+i*x*y)*P,e[6]=(b*p*f-h*S*f-b*u*v+i*S*v+h*u*y-i*p*y)*P,e[7]=(h*x*f-_*p*f+_*u*v-i*x*v-h*u*M+i*p*M)*P,e[8]=N*P,e[9]=(b*g*f-_*C*f-b*r*M+i*C*M+_*r*y-i*g*y)*P,e[10]=(h*C*f-b*d*f+b*r*v-i*C*v-h*r*y+i*d*y)*P,e[11]=(_*d*f-h*g*f-_*r*v+i*g*v+h*r*M-i*d*M)*P,e[12]=Q*P,e[13]=(_*C*u-b*g*u+b*r*x-i*C*x-_*r*S+i*g*S)*P,e[14]=(b*d*u-h*C*u-b*r*p+i*C*p+h*r*S-i*d*S)*P,e[15]=(h*g*u-_*d*u+_*r*p-i*g*p-h*r*x+i*d*x)*P,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,v=f*h,_=f*d;return this.set(v*h+r,v*d-u*p,v*p+u*d,0,v*d+u*p,_*d+r,_*p-u*h,0,v*p-u*d,_*p+u*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,v=f+f,_=h+h,g=d+d,x=f*v,M=f*_,b=f*g,C=h*_,S=h*g,y=d*g,z=p*v,O=p*_,N=p*g,Q=r.x,F=r.y,P=r.z;return u[0]=(1-(C+y))*Q,u[1]=(M+N)*Q,u[2]=(b-O)*Q,u[3]=0,u[4]=(M-N)*F,u[5]=(1-(x+y))*F,u[6]=(S+z)*F,u[7]=0,u[8]=(b+O)*P,u[9]=(S-z)*P,u[10]=(1-(x+C))*P,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;let f=Yr.set(u[0],u[1],u[2]).length();const h=Yr.set(u[4],u[5],u[6]).length(),d=Yr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ui.copy(this);const v=1/f,_=1/h,g=1/d;return Ui.elements[0]*=v,Ui.elements[1]*=v,Ui.elements[2]*=v,Ui.elements[4]*=_,Ui.elements[5]*=_,Ui.elements[6]*=_,Ui.elements[8]*=g,Ui.elements[9]*=g,Ui.elements[10]*=g,i.setFromRotationMatrix(Ui),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,u,f,h,d=Ea){const p=this.elements,v=2*f/(i-e),_=2*f/(r-u),g=(i+e)/(i-e),x=(r+u)/(r-u);let M,b;if(d===Ea)M=-(h+f)/(h-f),b=-2*h*f/(h-f);else if(d===Ec)M=-h/(h-f),b=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=Ea){const p=this.elements,v=1/(i-e),_=1/(r-u),g=1/(h-f),x=(i+e)*v,M=(r+u)*_;let b,C;if(d===Ea)b=(h+f)*g,C=-2*g;else if(d===Ec)b=f*g,C=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=C,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Yr=new nt,Ui=new tn,HE=new nt(0,0,0),GE=new nt(1,1,1),as=new nt,Ku=new nt,ui=new nt,_0=new tn,v0=new Js;class Zi{constructor(e=0,i=0,r=0,u=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],p=u[1],v=u[5],_=u[9],g=u[2],x=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(ve(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,v)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,v));break;case"YZX":this._z=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,v),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return _0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_0,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return v0.setFromEuler(this),this.setFromQuaternion(v0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Ay{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let VE=0;const y0=new nt,qr=new Js,_a=new tn,Qu=new nt,dl=new nt,XE=new nt,kE=new Js,x0=new nt(1,0,0),S0=new nt(0,1,0),M0=new nt(0,0,1),E0={type:"added"},YE={type:"removed"},jr={type:"childadded",child:null},xd={type:"childremoved",child:null};class bn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=yl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new nt,i=new Zi,r=new Js,u=new nt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new tn},normalMatrix:{value:new ue}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ay,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(x0,e)}rotateY(e){return this.rotateOnAxis(S0,e)}rotateZ(e){return this.rotateOnAxis(M0,e)}translateOnAxis(e,i){return y0.copy(e).applyQuaternion(this.quaternion),this.position.add(y0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(x0,e)}translateY(e){return this.translateOnAxis(S0,e)}translateZ(e){return this.translateOnAxis(M0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Qu.copy(e):Qu.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(dl,Qu,this.up):_a.lookAt(Qu,dl,this.up),this.quaternion.setFromRotationMatrix(_a),u&&(_a.extractRotation(u.matrixWorld),qr.setFromRotationMatrix(_a),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(E0),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(YE),xd.child=e,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(E0),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,XE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,kE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let v=0,_=p.length;v<_;v++){const g=p[v];f(e.shapes,g)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,v=this.material.length;p<v;p++)d.push(f(e.materials,this.material[p]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];u.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),v=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),v.length>0&&(r.textures=v),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=u,r;function h(d){const p=[];for(const v in d){const _=d[v];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}bn.DEFAULT_UP=new nt(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new nt,va=new nt,Sd=new nt,ya=new nt,Wr=new nt,Zr=new nt,T0=new nt,Md=new nt,Ed=new nt,Td=new nt,bd=new an,Ad=new an,Rd=new an;class Li{constructor(e=new nt,i=new nt,r=new nt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Ni.subVectors(e,i),u.cross(Ni);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Ni.subVectors(u,i),va.subVectors(r,i),Sd.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(va),p=Ni.dot(Sd),v=va.dot(va),_=va.dot(Sd),g=h*v-d*d;if(g===0)return f.set(0,0,0),null;const x=1/g,M=(v*p-d*_)*x,b=(h*_-d*p)*x;return f.set(1-M-b,b,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,r,u,f,h,d,p){return this.getBarycoord(e,i,r,u,ya)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,ya.x),p.addScaledVector(h,ya.y),p.addScaledVector(d,ya.z),p)}static getInterpolatedAttribute(e,i,r,u,f,h){return bd.setScalar(0),Ad.setScalar(0),Rd.setScalar(0),bd.fromBufferAttribute(e,i),Ad.fromBufferAttribute(e,r),Rd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(bd,f.x),h.addScaledVector(Ad,f.y),h.addScaledVector(Rd,f.z),h}static isFrontFacing(e,i,r,u){return Ni.subVectors(r,i),va.subVectors(e,i),Ni.cross(va).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ni.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Li.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;Wr.subVectors(u,r),Zr.subVectors(f,r),Md.subVectors(e,r);const p=Wr.dot(Md),v=Zr.dot(Md);if(p<=0&&v<=0)return i.copy(r);Ed.subVectors(e,u);const _=Wr.dot(Ed),g=Zr.dot(Ed);if(_>=0&&g<=_)return i.copy(u);const x=p*g-_*v;if(x<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(r).addScaledVector(Wr,h);Td.subVectors(e,f);const M=Wr.dot(Td),b=Zr.dot(Td);if(b>=0&&M<=b)return i.copy(f);const C=M*v-p*b;if(C<=0&&v>=0&&b<=0)return d=v/(v-b),i.copy(r).addScaledVector(Zr,d);const S=_*b-M*g;if(S<=0&&g-_>=0&&M-b>=0)return T0.subVectors(f,u),d=(g-_)/(g-_+(M-b)),i.copy(u).addScaledVector(T0,d);const y=1/(S+C+x);return h=C*y,d=x*y,i.copy(r).addScaledVector(Wr,h).addScaledVector(Zr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ju={h:0,s:0,l:0};function Cd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ae{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,i),this}setRGB(e,i,r,u=De.workingColorSpace){return this.r=e,this.g=i,this.b=r,De.toWorkingColorSpace(this,u),this}setHSL(e,i,r,u=De.workingColorSpace){if(e=RE(e,1),i=ve(i,0,1),r=ve(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Cd(h,f,e+1/3),this.g=Cd(h,f,e),this.b=Cd(h,f,e-1/3)}return De.toWorkingColorSpace(this,u),this}setStyle(e,i=fi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=fi){const r=Ry[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return De.fromWorkingColorSpace(Bn.copy(this),e),Math.round(ve(Bn.r*255,0,255))*65536+Math.round(ve(Bn.g*255,0,255))*256+Math.round(ve(Bn.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.fromWorkingColorSpace(Bn.copy(this),i);const r=Bn.r,u=Bn.g,f=Bn.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let p,v;const _=(d+h)/2;if(d===h)p=0,v=0;else{const g=h-d;switch(v=_<=.5?g/(h+d):g/(2-h-d),h){case r:p=(u-f)/g+(u<f?6:0);break;case u:p=(f-r)/g+2;break;case f:p=(r-u)/g+4;break}p/=6}return e.h=p,e.s=v,e.l=_,e}getRGB(e,i=De.workingColorSpace){return De.fromWorkingColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=fi){De.fromWorkingColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,u=Bn.b;return e!==fi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+i,ss.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ss),e.getHSL(Ju);const r=fd(ss.h,Ju.h,i),u=fd(ss.s,Ju.s,i),f=fd(ss.l,Ju.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ae;Ae.NAMES=Ry;let qE=0;class mo extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=yl(),this.name="",this.type="Material",this.blending=ao,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Xd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(r.blending=this.blending),this.side!==hs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Vd&&(r.blendSrc=this.blendSrc),this.blendDst!==Xd&&(r.blendDst=this.blendDst),this.blendEquation!==Ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==c0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fp extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new nt,$u=new ce;class $n{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=f0,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)$u.fromBufferAttribute(this,i),$u.applyMatrix3(e),this.setXY(i,$u.x,$u.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=cl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Kn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=cl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=cl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=cl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=cl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array),u=Kn(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),r=Kn(r,this.array),u=Kn(u,this.array),f=Kn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==f0&&(e.usage=this.usage),e}}class Cy extends $n{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class wy extends $n{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class fs extends $n{constructor(e,i,r){super(new Float32Array(e),i,r)}}let jE=0;const Mi=new tn,wd=new bn,Kr=new nt,ci=new xl,pl=new xl,Tn=new nt;class Ki extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=yl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ey(e)?wy:Cy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ue().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,r){return Mi.makeTranslation(e,i,r),this.applyMatrix4(Mi),this}scale(e,i,r){return Mi.makeScale(e,i,r),this.applyMatrix4(Mi),this}lookAt(e){return wd.lookAt(e),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new fs(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const r=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];pl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ci.min,pl.min),ci.expandByPoint(Tn),Tn.addVectors(ci.max,pl.max),ci.expandByPoint(Tn)):(ci.expandByPoint(pl.min),ci.expandByPoint(pl.max))}ci.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let v=0,_=d.count;v<_;v++)Tn.fromBufferAttribute(d,v),p&&(Kr.fromBufferAttribute(e,v),Tn.add(Kr)),u=Math.max(u,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $n(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let X=0;X<r.count;X++)d[X]=new nt,p[X]=new nt;const v=new nt,_=new nt,g=new nt,x=new ce,M=new ce,b=new ce,C=new nt,S=new nt;function y(X,D,A){v.fromBufferAttribute(r,X),_.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),x.fromBufferAttribute(f,X),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,A),_.sub(v),g.sub(v),M.sub(x),b.sub(x);const H=1/(M.x*b.y-b.x*M.y);isFinite(H)&&(C.copy(_).multiplyScalar(b.y).addScaledVector(g,-M.y).multiplyScalar(H),S.copy(g).multiplyScalar(M.x).addScaledVector(_,-b.x).multiplyScalar(H),d[X].add(C),d[D].add(C),d[A].add(C),p[X].add(S),p[D].add(S),p[A].add(S))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let X=0,D=z.length;X<D;++X){const A=z[X],H=A.start,ut=A.count;for(let rt=H,ot=H+ut;rt<ot;rt+=3)y(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const O=new nt,N=new nt,Q=new nt,F=new nt;function P(X){Q.fromBufferAttribute(u,X),F.copy(Q);const D=d[X];O.copy(D),O.sub(Q.multiplyScalar(Q.dot(D))).normalize(),N.crossVectors(F,D);const H=N.dot(p[X])<0?-1:1;h.setXYZW(X,O.x,O.y,O.z,H)}for(let X=0,D=z.length;X<D;++X){const A=z[X],H=A.start,ut=A.count;for(let rt=H,ot=H+ut;rt<ot;rt+=3)P(e.getX(rt+0)),P(e.getX(rt+1)),P(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new $n(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const u=new nt,f=new nt,h=new nt,d=new nt,p=new nt,v=new nt,_=new nt,g=new nt;if(e)for(let x=0,M=e.count;x<M;x+=3){const b=e.getX(x+0),C=e.getX(x+1),S=e.getX(x+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),_.subVectors(h,f),g.subVectors(u,f),_.cross(g),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,S),d.add(_),p.add(_),v.add(_),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(S,v.x,v.y,v.z)}else for(let x=0,M=i.count;x<M;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,f),g.subVectors(u,f),_.cross(g),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const v=d.array,_=d.itemSize,g=d.normalized,x=new v.constructor(p.length*_);let M=0,b=0;for(let C=0,S=p.length;C<S;C++){d.isInterleavedBufferAttribute?M=p[C]*d.data.stride+d.offset:M=p[C]*_;for(let y=0;y<_;y++)x[b++]=v[M++]}return new $n(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ki,r=this.index.array,u=this.attributes;for(const d in u){const p=u[d],v=e(p,r);i.setAttribute(d,v)}const f=this.morphAttributes;for(const d in f){const p=[],v=f[d];for(let _=0,g=v.length;_<g;_++){const x=v[_],M=e(x,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const v=r[p];e.data.attributes[p]=v.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],_=[];for(let g=0,x=v.length;g<x;g++){const M=v[g];_.push(M.toJSON(e.data))}_.length>0&&(u[p]=_,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const u=e.attributes;for(const v in u){const _=u[v];this.setAttribute(v,_.clone(i))}const f=e.morphAttributes;for(const v in f){const _=[],g=f[v];for(let x=0,M=g.length;x<M;x++)_.push(g[x].clone(i));this.morphAttributes[v]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let v=0,_=h.length;v<_;v++){const g=h[v];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new tn,Hs=new Bp,tc=new Cc,A0=new nt,ec=new nt,nc=new nt,ic=new nt,Dd=new nt,ac=new nt,R0=new nt,sc=new nt;class Jn extends bn{constructor(e=new Ki,i=new Fp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){ac.set(0,0,0);for(let p=0,v=f.length;p<v;p++){const _=d[p],g=f[p];_!==0&&(Dd.fromBufferAttribute(g,e),h?ac.addScaledVector(Dd,_):ac.addScaledVector(Dd.sub(i),_))}i.add(ac)}return i}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),tc.copy(r.boundingSphere),tc.applyMatrix4(f),Hs.copy(e.ray).recast(e.near),!(tc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(tc,A0)===null||Hs.origin.distanceToSquared(A0)>(e.far-e.near)**2))&&(b0.copy(f).invert(),Hs.copy(e.ray).applyMatrix4(b0),!(r.boundingBox!==null&&Hs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Hs)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,v=f.attributes.uv,_=f.attributes.uv1,g=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,C=x.length;b<C;b++){const S=x[b],y=h[S.materialIndex],z=Math.max(S.start,M.start),O=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let N=z,Q=O;N<Q;N+=3){const F=d.getX(N),P=d.getX(N+1),X=d.getX(N+2);u=rc(this,y,e,r,v,_,g,F,P,X),u&&(u.faceIndex=Math.floor(N/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let S=b,y=C;S<y;S+=3){const z=d.getX(S),O=d.getX(S+1),N=d.getX(S+2);u=rc(this,h,e,r,v,_,g,z,O,N),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,C=x.length;b<C;b++){const S=x[b],y=h[S.materialIndex],z=Math.max(S.start,M.start),O=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let N=z,Q=O;N<Q;N+=3){const F=N,P=N+1,X=N+2;u=rc(this,y,e,r,v,_,g,F,P,X),u&&(u.faceIndex=Math.floor(N/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let S=b,y=C;S<y;S+=3){const z=S,O=S+1,N=S+2;u=rc(this,h,e,r,v,_,g,z,O,N),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}}}function WE(o,e,i,r,u,f,h,d){let p;if(e.side===ti?p=r.intersectTriangle(h,f,u,!0,d):p=r.intersectTriangle(u,f,h,e.side===hs,d),p===null)return null;sc.copy(d),sc.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(sc);return v<i.near||v>i.far?null:{distance:v,point:sc.clone(),object:o}}function rc(o,e,i,r,u,f,h,d,p,v){o.getVertexPosition(d,ec),o.getVertexPosition(p,nc),o.getVertexPosition(v,ic);const _=WE(o,e,i,r,ec,nc,ic,R0);if(_){const g=new nt;Li.getBarycoord(R0,ec,nc,ic,g),u&&(_.uv=Li.getInterpolatedAttribute(u,d,p,v,g,new ce)),f&&(_.uv1=Li.getInterpolatedAttribute(f,d,p,v,g,new ce)),h&&(_.normal=Li.getInterpolatedAttribute(h,d,p,v,g,new nt),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:p,c:v,normal:new nt,materialIndex:0};Li.getNormal(ec,nc,ic,x.normal),_.face=x,_.barycoord=g}return _}class Ta extends Ki{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const p=[],v=[],_=[],g=[];let x=0,M=0;b("z","y","x",-1,-1,r,i,e,h,f,0),b("z","y","x",1,-1,r,i,-e,h,f,1),b("x","z","y",1,1,e,r,i,u,h,2),b("x","z","y",1,-1,e,r,-i,u,h,3),b("x","y","z",1,-1,e,i,r,u,f,4),b("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(p),this.setAttribute("position",new fs(v,3)),this.setAttribute("normal",new fs(_,3)),this.setAttribute("uv",new fs(g,2));function b(C,S,y,z,O,N,Q,F,P,X,D){const A=N/P,H=Q/X,ut=N/2,rt=Q/2,ot=F/2,ft=P+1,G=X+1;let lt=0,Z=0;const xt=new nt;for(let St=0;St<G;St++){const Gt=St*H-rt;for(let ee=0;ee<ft;ee++){const Ee=ee*A-ut;xt[C]=Ee*z,xt[S]=Gt*O,xt[y]=ot,v.push(xt.x,xt.y,xt.z),xt[C]=0,xt[S]=0,xt[y]=F>0?1:-1,_.push(xt.x,xt.y,xt.z),g.push(ee/P),g.push(1-St/X),lt+=1}}for(let St=0;St<X;St++)for(let Gt=0;Gt<P;Gt++){const ee=x+Gt+ft*St,Ee=x+Gt+ft*(St+1),w=x+(Gt+1)+ft*(St+1),W=x+(Gt+1)+ft*St;p.push(ee,Ee,W),p.push(Ee,w,W),Z+=6}d.addGroup(M,Z,D),M+=Z,x+=lt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function po(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone():Array.isArray(u)?e[i][r]=u.slice():e[i][r]=u}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=po(o[i]);for(const u in r)e[u]=r[u]}return e}function ZE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Dy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const KE={clone:po,merge:Xn};var QE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QE,this.fragmentShader=JE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=ZE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Uy extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ea}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new nt,C0=new ce,w0=new ce;class Ei extends Uy{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Rp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rp*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,i){return this.getViewBounds(e,C0,w0),i.subVectors(w0,C0)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(xc*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,v=h.fullHeight;f+=h.offsetX*u/p,i-=h.offsetY*r/v,u*=h.width/p,r*=h.height/v}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qr=-90,Jr=1;class $E extends bn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ei(Qr,Jr,e,i);u.layers=this.layers,this.add(u);const f=new Ei(Qr,Jr,e,i);f.layers=this.layers,this.add(f);const h=new Ei(Qr,Jr,e,i);h.layers=this.layers,this.add(h);const d=new Ei(Qr,Jr,e,i);d.layers=this.layers,this.add(d);const p=new Ei(Qr,Jr,e,i);p.layers=this.layers,this.add(p);const v=new Ei(Qr,Jr,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,p]=i;for(const v of i)this.remove(v);if(e===Ea)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ec)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,v,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(i,f),e.setRenderTarget(r,1,u),e.render(i,h),e.setRenderTarget(r,2,u),e.render(i,d),e.setRenderTarget(r,3,u),e.render(i,p),e.setRenderTarget(r,4,u),e.render(i,v),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,u),e.render(i,_),e.setRenderTarget(g,x,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class Ny extends kn{constructor(e,i,r,u,f,h,d,p,v,_){e=e!==void 0?e:[],i=i!==void 0?i:lo,super(e,i,r,u,f,h,d,p,v,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tT extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new Ny(u,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Wi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ta(5,5,5),f=new ds({name:"CubemapFromEquirect",uniforms:po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:us});f.uniforms.tEquirect.value=i;const h=new Jn(u,f),d=i.minFilter;return i.minFilter===Ws&&(i.minFilter=Wi),new $E(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,u){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}class Hp{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=i,this.far=r}clone(){return new Hp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class eT extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ud=new nt,nT=new nt,iT=new ue;class os{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Ud.subVectors(r,i).cross(nT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Ud),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||iT.getNormalMatrix(e),u=this.coplanarPoint(Ud).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new Cc,oc=new nt;class Gp{constructor(e=new os,i=new os,r=new os,u=new os,f=new os,h=new os){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ea){const r=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],p=u[3],v=u[4],_=u[5],g=u[6],x=u[7],M=u[8],b=u[9],C=u[10],S=u[11],y=u[12],z=u[13],O=u[14],N=u[15];if(r[0].setComponents(p-f,x-v,S-M,N-y).normalize(),r[1].setComponents(p+f,x+v,S+M,N+y).normalize(),r[2].setComponents(p+h,x+_,S+b,N+z).normalize(),r[3].setComponents(p-h,x-_,S-b,N-z).normalize(),r[4].setComponents(p-d,x-g,S-C,N-O).normalize(),i===Ea)r[5].setComponents(p+d,x+g,S+C,N+O).normalize();else if(i===Ec)r[5].setComponents(d,g,C,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(oc.x=u.normal.x>0?e.max.x:e.min.x,oc.y=u.normal.y>0?e.max.y:e.min.y,oc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ly extends mo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const bc=new nt,Ac=new nt,D0=new tn,ml=new Bp,lc=new Cc,Nd=new nt,U0=new nt;class aT extends bn{constructor(e=new Ki,i=new Ly){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let u=1,f=i.count;u<f;u++)bc.fromBufferAttribute(i,u-1),Ac.fromBufferAttribute(i,u),r[u]=r[u-1],r[u]+=bc.distanceTo(Ac);e.setAttribute("lineDistance",new fs(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,u=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),lc.copy(r.boundingSphere),lc.applyMatrix4(u),lc.radius+=f,e.ray.intersectsSphere(lc)===!1)return;D0.copy(u).invert(),ml.copy(e.ray).applyMatrix4(D0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,v=this.isLineSegments?2:1,_=r.index,x=r.attributes.position;if(_!==null){const M=Math.max(0,h.start),b=Math.min(_.count,h.start+h.count);for(let C=M,S=b-1;C<S;C+=v){const y=_.getX(C),z=_.getX(C+1),O=uc(this,e,ml,p,y,z);O&&i.push(O)}if(this.isLineLoop){const C=_.getX(b-1),S=_.getX(M),y=uc(this,e,ml,p,C,S);y&&i.push(y)}}else{const M=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let C=M,S=b-1;C<S;C+=v){const y=uc(this,e,ml,p,C,C+1);y&&i.push(y)}if(this.isLineLoop){const C=uc(this,e,ml,p,b-1,M);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function uc(o,e,i,r,u,f){const h=o.geometry.attributes.position;if(bc.fromBufferAttribute(h,u),Ac.fromBufferAttribute(h,f),i.distanceSqToSegment(bc,Ac,Nd,U0)>r)return;Nd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Nd);if(!(p<e.near||p>e.far))return{distance:p,point:U0.clone().applyMatrix4(o.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:o}}class Zs extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class sT extends kn{constructor(e,i,r,u,f,h,d,p,v){super(e,i,r,u,f,h,d,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oy extends kn{constructor(e,i,r,u,f,h,d,p,v,_=so){if(_!==so&&_!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===so&&(r=Ks),r===void 0&&_===fo&&(r=co),super(null,u,f,h,d,p,_,r,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:hi,this.minFilter=p!==void 0?p:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class wc extends Ki{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(u),v=d+1,_=p+1,g=e/d,x=i/p,M=[],b=[],C=[],S=[];for(let y=0;y<_;y++){const z=y*x-h;for(let O=0;O<v;O++){const N=O*g-f;b.push(N,-z,0),C.push(0,0,1),S.push(O/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let z=0;z<d;z++){const O=z+v*y,N=z+v*(y+1),Q=z+1+v*(y+1),F=z+1+v*y;M.push(O,N,F),M.push(N,Q,F)}this.setIndex(M),this.setAttribute("position",new fs(b,3)),this.setAttribute("normal",new fs(C,3)),this.setAttribute("uv",new fs(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.width,e.height,e.widthSegments,e.heightSegments)}}class cc extends mo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sy,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rT extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class oT extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Py extends bn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class lT extends Py{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Ld=new tn,N0=new nt,L0=new nt;class uT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gp,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;N0.setFromMatrixPosition(e.matrixWorld),i.position.copy(N0),L0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(L0),i.updateMatrixWorld(),Ld.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class zy extends Uy{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=v*this.view.offsetX,h=f+v*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class cT extends uT{constructor(){super(new zy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fT extends Py{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new cT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hT extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class O0{constructor(e=1,i=0,r=0){return this.radius=e,this.phi=i,this.theta=r,this}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(ve(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class dT extends $s{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function P0(o,e,i,r){const u=pT(r);switch(i){case py:return o*e;case gy:return o*e;case _y:return o*e*2;case vy:return o*e/u.components*u.byteLength;case Pp:return o*e/u.components*u.byteLength;case yy:return o*e*2/u.components*u.byteLength;case zp:return o*e*2/u.components*u.byteLength;case my:return o*e*3/u.components*u.byteLength;case Oi:return o*e*4/u.components*u.byteLength;case Ip:return o*e*4/u.components*u.byteLength;case mc:case gc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case _c:case vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case np:case ap:return Math.max(o,16)*Math.max(e,8)/4;case ep:case ip:return Math.max(o,8)*Math.max(e,8)/2;case sp:case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case up:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case cp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case hp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case vp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case xp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Sp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case yc:case Mp:case Ep:return Math.ceil(o/4)*Math.ceil(e/4)*16;case xy:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case bp:case Ap:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pT(o){switch(o){case Aa:case fy:return{byteLength:1,components:1};case _l:case hy:case vl:return{byteLength:2,components:1};case Lp:case Op:return{byteLength:2,components:4};case Ks:case Np:case Ma:return{byteLength:4,components:1};case dy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Iy(){let o=null,e=!1,i=null,r=null;function u(f,h){i(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function mT(o){const e=new WeakMap;function i(d,p){const v=d.array,_=d.usage,g=v.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,v,_),d.onUploadCallback();let M;if(v instanceof Float32Array)M=o.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)M=o.SHORT;else if(v instanceof Uint32Array)M=o.UNSIGNED_INT;else if(v instanceof Int32Array)M=o.INT;else if(v instanceof Int8Array)M=o.BYTE;else if(v instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:M,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,p,v){const _=p.array,g=p.updateRanges;if(o.bindBuffer(v,d),g.length===0)o.bufferSubData(v,0,_);else{g.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<g.length;M++){const b=g[x],C=g[M];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++x,g[x]=C)}g.length=x+1;for(let M=0,b=g.length;M<b;M++){const C=g[M];o.bufferSubData(v,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=e.get(d);if(v===void 0)e.set(d,i(d,p));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(v.buffer,d,p),v.version=d.version}}return{get:u,remove:f,update:h}}var gT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_T=`#ifdef USE_ALPHAHASH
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
#endif`,vT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ST=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MT=`#ifdef USE_AOMAP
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
#endif`,ET=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TT=`#ifdef USE_BATCHING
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
#endif`,bT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wT=`#ifdef USE_IRIDESCENCE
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
#endif`,DT=`#ifdef USE_BUMPMAP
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
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,IT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,BT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,FT=`#define PI 3.141592653589793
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
} // validated`,HT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,GT=`vec3 transformedNormal = objectNormal;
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
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qT="gl_FragColor = linearToOutputTexel( gl_FragColor );",jT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ib=`#ifdef USE_GRADIENTMAP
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
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ob=`uniform bool receiveShadow;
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
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,db=`PhysicalMaterial material;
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
#endif`,pb=`struct PhysicalMaterial {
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
}`,mb=`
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bb=`#if defined( USE_POINTS_UV )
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
#endif`,Ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ub=`#ifdef USE_MORPHTARGETS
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
#endif`,Nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bb=`#ifdef USE_NORMALMAP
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
#endif`,Fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E1=`#define DISTANCE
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
}`,T1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,B1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,V1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:gT,alphahash_pars_fragment:_T,alphamap_fragment:vT,alphamap_pars_fragment:yT,alphatest_fragment:xT,alphatest_pars_fragment:ST,aomap_fragment:MT,aomap_pars_fragment:ET,batching_pars_vertex:TT,batching_vertex:bT,begin_vertex:AT,beginnormal_vertex:RT,bsdfs:CT,iridescence_fragment:wT,bumpmap_pars_fragment:DT,clipping_planes_fragment:UT,clipping_planes_pars_fragment:NT,clipping_planes_pars_vertex:LT,clipping_planes_vertex:OT,color_fragment:PT,color_pars_fragment:zT,color_pars_vertex:IT,color_vertex:BT,common:FT,cube_uv_reflection_fragment:HT,defaultnormal_vertex:GT,displacementmap_pars_vertex:VT,displacementmap_vertex:XT,emissivemap_fragment:kT,emissivemap_pars_fragment:YT,colorspace_fragment:qT,colorspace_pars_fragment:jT,envmap_fragment:WT,envmap_common_pars_fragment:ZT,envmap_pars_fragment:KT,envmap_pars_vertex:QT,envmap_physical_pars_fragment:lb,envmap_vertex:JT,fog_vertex:$T,fog_pars_vertex:tb,fog_fragment:eb,fog_pars_fragment:nb,gradientmap_pars_fragment:ib,lightmap_pars_fragment:ab,lights_lambert_fragment:sb,lights_lambert_pars_fragment:rb,lights_pars_begin:ob,lights_toon_fragment:ub,lights_toon_pars_fragment:cb,lights_phong_fragment:fb,lights_phong_pars_fragment:hb,lights_physical_fragment:db,lights_physical_pars_fragment:pb,lights_fragment_begin:mb,lights_fragment_maps:gb,lights_fragment_end:_b,logdepthbuf_fragment:vb,logdepthbuf_pars_fragment:yb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:Sb,map_fragment:Mb,map_pars_fragment:Eb,map_particle_fragment:Tb,map_particle_pars_fragment:bb,metalnessmap_fragment:Ab,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Cb,morphcolor_vertex:wb,morphnormal_vertex:Db,morphtarget_pars_vertex:Ub,morphtarget_vertex:Nb,normal_fragment_begin:Lb,normal_fragment_maps:Ob,normal_pars_fragment:Pb,normal_pars_vertex:zb,normal_vertex:Ib,normalmap_pars_fragment:Bb,clearcoat_normal_fragment_begin:Fb,clearcoat_normal_fragment_maps:Hb,clearcoat_pars_fragment:Gb,iridescence_pars_fragment:Vb,opaque_fragment:Xb,packing:kb,premultiplied_alpha_fragment:Yb,project_vertex:qb,dithering_fragment:jb,dithering_pars_fragment:Wb,roughnessmap_fragment:Zb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:Qb,shadowmap_pars_vertex:Jb,shadowmap_vertex:$b,shadowmask_pars_fragment:t1,skinbase_vertex:e1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:a1,specularmap_fragment:s1,specularmap_pars_fragment:r1,tonemapping_fragment:o1,tonemapping_pars_fragment:l1,transmission_fragment:u1,transmission_pars_fragment:c1,uv_pars_fragment:f1,uv_pars_vertex:h1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:_1,backgroundCube_frag:v1,cube_vert:y1,cube_frag:x1,depth_vert:S1,depth_frag:M1,distanceRGBA_vert:E1,distanceRGBA_frag:T1,equirect_vert:b1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:C1,meshbasic_vert:w1,meshbasic_frag:D1,meshlambert_vert:U1,meshlambert_frag:N1,meshmatcap_vert:L1,meshmatcap_frag:O1,meshnormal_vert:P1,meshnormal_frag:z1,meshphong_vert:I1,meshphong_frag:B1,meshphysical_vert:F1,meshphysical_frag:H1,meshtoon_vert:G1,meshtoon_frag:V1,points_vert:X1,points_frag:k1,shadow_vert:Y1,shadow_frag:q1,sprite_vert:j1,sprite_frag:W1},Lt={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ji={basic:{uniforms:Xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Xn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Xn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Xn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Xn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Xn([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Xn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Xn([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Xn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Xn([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Xn([Lt.common,Lt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Xn([Lt.lights,Lt.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ji.physical={uniforms:Xn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const fc={r:0,b:0,g:0},Vs=new Zi,Z1=new tn;function K1(o,e,i,r,u,f,h){const d=new Ae(0);let p=f===!0?0:1,v,_,g=null,x=0,M=null;function b(O){let N=O.isScene===!0?O.background:null;return N&&N.isTexture&&(N=(O.backgroundBlurriness>0?i:e).get(N)),N}function C(O){let N=!1;const Q=b(O);Q===null?y(d,p):Q&&Q.isColor&&(y(Q,1),N=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,h):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(O,N){const Q=b(N);Q&&(Q.isCubeTexture||Q.mapping===Rc)?(_===void 0&&(_=new Jn(new Ta(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:po(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,P,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Vs.copy(N.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),_.material.uniforms.envMap.value=Q,_.material.uniforms.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(Vs)),_.material.toneMapped=De.getTransfer(Q.colorSpace)!==He,(g!==Q||x!==Q.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=Q,x=Q.version,M=o.toneMapping),_.layers.enableAll(),O.unshift(_,_.geometry,_.material,0,0,null)):Q&&Q.isTexture&&(v===void 0&&(v=new Jn(new wc(2,2),new ds({name:"BackgroundMaterial",uniforms:po(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(v)),v.material.uniforms.t2D.value=Q,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.toneMapped=De.getTransfer(Q.colorSpace)!==He,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),v.material.uniforms.uvTransform.value.copy(Q.matrix),(g!==Q||x!==Q.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,g=Q,x=Q.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null))}function y(O,N){O.getRGB(fc,Dy(o)),r.buffers.color.setClear(fc.r,fc.g,fc.b,N,h)}function z(){_!==void 0&&(_.geometry.dispose(),_.material.dispose()),v!==void 0&&(v.geometry.dispose(),v.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(O,N=1){d.set(O),p=N,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,y(d,p)},render:C,addToRenderList:S,dispose:z}}function Q1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=x(null);let f=u,h=!1;function d(A,H,ut,rt,ot){let ft=!1;const G=g(rt,ut,H);f!==G&&(f=G,v(f.object)),ft=M(A,rt,ut,ot),ft&&b(A,rt,ut,ot),ot!==null&&e.update(ot,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,N(A,H,ut,rt),ot!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function p(){return o.createVertexArray()}function v(A){return o.bindVertexArray(A)}function _(A){return o.deleteVertexArray(A)}function g(A,H,ut){const rt=ut.wireframe===!0;let ot=r[A.id];ot===void 0&&(ot={},r[A.id]=ot);let ft=ot[H.id];ft===void 0&&(ft={},ot[H.id]=ft);let G=ft[rt];return G===void 0&&(G=x(p()),ft[rt]=G),G}function x(A){const H=[],ut=[],rt=[];for(let ot=0;ot<i;ot++)H[ot]=0,ut[ot]=0,rt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ut,attributeDivisors:rt,object:A,attributes:{},index:null}}function M(A,H,ut,rt){const ot=f.attributes,ft=H.attributes;let G=0;const lt=ut.getAttributes();for(const Z in lt)if(lt[Z].location>=0){const St=ot[Z];let Gt=ft[Z];if(Gt===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(Gt=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(Gt=A.instanceColor)),St===void 0||St.attribute!==Gt||Gt&&St.data!==Gt.data)return!0;G++}return f.attributesNum!==G||f.index!==rt}function b(A,H,ut,rt){const ot={},ft=H.attributes;let G=0;const lt=ut.getAttributes();for(const Z in lt)if(lt[Z].location>=0){let St=ft[Z];St===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(St=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(St=A.instanceColor));const Gt={};Gt.attribute=St,St&&St.data&&(Gt.data=St.data),ot[Z]=Gt,G++}f.attributes=ot,f.attributesNum=G,f.index=rt}function C(){const A=f.newAttributes;for(let H=0,ut=A.length;H<ut;H++)A[H]=0}function S(A){y(A,0)}function y(A,H){const ut=f.newAttributes,rt=f.enabledAttributes,ot=f.attributeDivisors;ut[A]=1,rt[A]===0&&(o.enableVertexAttribArray(A),rt[A]=1),ot[A]!==H&&(o.vertexAttribDivisor(A,H),ot[A]=H)}function z(){const A=f.newAttributes,H=f.enabledAttributes;for(let ut=0,rt=H.length;ut<rt;ut++)H[ut]!==A[ut]&&(o.disableVertexAttribArray(ut),H[ut]=0)}function O(A,H,ut,rt,ot,ft,G){G===!0?o.vertexAttribIPointer(A,H,ut,ot,ft):o.vertexAttribPointer(A,H,ut,rt,ot,ft)}function N(A,H,ut,rt){C();const ot=rt.attributes,ft=ut.getAttributes(),G=H.defaultAttributeValues;for(const lt in ft){const Z=ft[lt];if(Z.location>=0){let xt=ot[lt];if(xt===void 0&&(lt==="instanceMatrix"&&A.instanceMatrix&&(xt=A.instanceMatrix),lt==="instanceColor"&&A.instanceColor&&(xt=A.instanceColor)),xt!==void 0){const St=xt.normalized,Gt=xt.itemSize,ee=e.get(xt);if(ee===void 0)continue;const Ee=ee.buffer,w=ee.type,W=ee.bytesPerElement,gt=w===o.INT||w===o.UNSIGNED_INT||xt.gpuType===Np;if(xt.isInterleavedBufferAttribute){const ht=xt.data,At=ht.stride,Nt=xt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ft=0;Ft<Z.locationSize;Ft++)y(Z.location+Ft,ht.meshPerAttribute);A.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ft=0;Ft<Z.locationSize;Ft++)S(Z.location+Ft);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let Ft=0;Ft<Z.locationSize;Ft++)O(Z.location+Ft,Gt/Z.locationSize,w,St,At*W,(Nt+Gt/Z.locationSize*Ft)*W,gt)}else{if(xt.isInstancedBufferAttribute){for(let ht=0;ht<Z.locationSize;ht++)y(Z.location+ht,xt.meshPerAttribute);A.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ht=0;ht<Z.locationSize;ht++)S(Z.location+ht);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let ht=0;ht<Z.locationSize;ht++)O(Z.location+ht,Gt/Z.locationSize,w,St,Gt*W,Gt/Z.locationSize*ht*W,gt)}}else if(G!==void 0){const St=G[lt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}z()}function Q(){X();for(const A in r){const H=r[A];for(const ut in H){const rt=H[ut];for(const ot in rt)_(rt[ot].object),delete rt[ot];delete H[ut]}delete r[A]}}function F(A){if(r[A.id]===void 0)return;const H=r[A.id];for(const ut in H){const rt=H[ut];for(const ot in rt)_(rt[ot].object),delete rt[ot];delete H[ut]}delete r[A.id]}function P(A){for(const H in r){const ut=r[H];if(ut[A.id]===void 0)continue;const rt=ut[A.id];for(const ot in rt)_(rt[ot].object),delete rt[ot];delete ut[A.id]}}function X(){D(),h=!0,f!==u&&(f=u,v(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:X,resetDefaultState:D,dispose:Q,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:S,disableUnusedAttributes:z}}function J1(o,e,i){let r;function u(v){r=v}function f(v,_){o.drawArrays(r,v,_),i.update(_,r,1)}function h(v,_,g){g!==0&&(o.drawArraysInstanced(r,v,_,g),i.update(_,r,g))}function d(v,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,v,0,_,0,g);let M=0;for(let b=0;b<g;b++)M+=_[b];i.update(M,r,1)}function p(v,_,g,x){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<v.length;b++)h(v[b],_[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(r,v,0,_,0,x,0,g);let b=0;for(let C=0;C<g;C++)b+=_[C]*x[C];i.update(b,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function $1(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Oi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const X=P===vl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Aa&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ma&&!X)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const _=p(v);_!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",_,"instead."),v=_);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Q=b>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:z,maxVaryings:O,maxFragmentUniforms:N,vertexTextures:Q,maxSamples:F}}function tA(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new os,d=new ue,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const M=g.length!==0||x||r!==0||u;return u=x,r=g.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,M){const b=g.clippingPlanes,C=g.clipIntersection,S=g.clipShadows,y=o.get(g);if(!u||b===null||b.length===0||f&&!S)f?_(null):v();else{const z=f?0:r,O=z*4;let N=y.clippingState||null;p.value=N,N=_(b,x,O,M);for(let Q=0;Q!==O;++Q)N[Q]=i[Q];y.clippingState=N,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=z}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(g,x,M,b){const C=g!==null?g.length:0;let S=null;if(C!==0){if(S=p.value,b!==!0||S===null){const y=M+C*4,z=x.matrixWorldInverse;d.getNormalMatrix(z),(S===null||S.length<y)&&(S=new Float32Array(y));for(let O=0,N=M;O!==C;++O,N+=4)h.copy(g[O]).applyMatrix4(z,d),h.normal.toArray(S,N),S[N+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}function eA(o){let e=new WeakMap;function i(h,d){return d===Qd?h.mapping=lo:d===Jd&&(h.mapping=uo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Qd||d===Jd)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new tT(p.height);return v.fromEquirectangularTexture(o,h),e.set(h,v),h.addEventListener("dispose",u),i(v.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const no=4,z0=[.125,.215,.35,.446,.526,.582],qs=20,Od=new zy,I0=new Ae;let Pd=null,zd=0,Id=0,Bd=!1;const ks=(1+Math.sqrt(5))/2,$r=1/ks,B0=[new nt(-ks,$r,0),new nt(ks,$r,0),new nt(-$r,0,ks),new nt($r,0,ks),new nt(0,ks,-$r),new nt(0,ks,$r),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)];class F0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,u=100){Pd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,r,u,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pd,zd,Id),this._renderer.xr.enabled=Bd,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===lo||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Id=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:vl,format:Oi,colorSpace:ho,depthBuffer:!1},u=H0(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nA(f)),this._blurMaterial=iA(f,e,i)}return u}_compileMaterial(e){const i=new Jn(this._lodPlanes[0],e);this._renderer.compile(i,Od)}_sceneToCubeUV(e,i,r,u){const d=new Ei(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,x=_.toneMapping;_.getClearColor(I0),_.toneMapping=cs,_.autoClear=!1;const M=new Fp({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),b=new Jn(new Ta,M);let C=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,C=!0):(M.color.copy(I0),C=!0);for(let y=0;y<6;y++){const z=y%3;z===0?(d.up.set(0,p[y],0),d.lookAt(v[y],0,0)):z===1?(d.up.set(0,0,p[y]),d.lookAt(0,v[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,v[y]));const O=this._cubeSize;hc(u,z*O,y>2?O:0,O,O),_.setRenderTarget(u),C&&_.render(b,d),_.render(e,d)}b.geometry.dispose(),b.material.dispose(),_.toneMapping=x,_.autoClear=g,e.background=S}_textureToCubeUV(e,i){const r=this._renderer,u=e.mapping===lo||e.mapping===uo;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Jn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;hc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Od)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=B0[(u-f-1)%B0.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,i,r,u,f,h,d){const p=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new Jn(this._lodPlanes[u],v),x=v.uniforms,M=this._sizeLods[r]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qs-1),C=f/b,S=isFinite(f)?1+Math.floor(_*C):qs;S>qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qs}`);const y=[];let z=0;for(let P=0;P<qs;++P){const X=P/C,D=Math.exp(-X*X/2);y.push(D),P===0?z+=D:P<S&&(z+=2*D)}for(let P=0;P<y.length;P++)y[P]=y[P]/z;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:O}=this;x.dTheta.value=b,x.mipInt.value=O-r;const N=this._sizeLods[u],Q=3*N*(u>O-no?u-O+no:0),F=4*(this._cubeSize-N);hc(i,Q,F,3*N,2*N),p.setRenderTarget(i),p.render(g,Od)}}function nA(o){const e=[],i=[],r=[];let u=o;const f=o-no+1+z0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let p=1/d;h>o-no?p=z0[h-o+no-1]:h===0&&(p=0),r.push(p);const v=1/(d-2),_=-v,g=1+v,x=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,b=6,C=3,S=2,y=1,z=new Float32Array(C*b*M),O=new Float32Array(S*b*M),N=new Float32Array(y*b*M);for(let F=0;F<M;F++){const P=F%3*2/3-1,X=F>2?0:-1,D=[P,X,0,P+2/3,X,0,P+2/3,X+1,0,P,X,0,P+2/3,X+1,0,P,X+1,0];z.set(D,C*b*F),O.set(x,S*b*F);const A=[F,F,F,F,F,F];N.set(A,y*b*F)}const Q=new Ki;Q.setAttribute("position",new $n(z,C)),Q.setAttribute("uv",new $n(O,S)),Q.setAttribute("faceIndex",new $n(N,y)),e.push(Q),u>no&&u--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function H0(o,e,i){const r=new Qs(o,e,i);return r.texture.mapping=Rc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function hc(o,e,i,r,u){o.viewport.set(e,i,r,u),o.scissor.set(e,i,r,u)}function iA(o,e,i){const r=new Float32Array(qs),u=new nt(0,1,0);return new ds({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function G0(){return new ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function V0(){return new ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Vp(){return`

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
	`}function aA(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,v=p===Qd||p===Jd,_=p===lo||p===uo;if(v||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new F0(o)),g=v?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return v&&M&&M.height>0||_&&M&&u(M)?(i===null&&(i=new F0(o)),g=v?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function u(d){let p=0;const v=6;for(let _=0;_<v;_++)d[_]!==void 0&&p++;return p===v}function f(d){const p=d.target;p.removeEventListener("dispose",f);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function sA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let u;switch(r){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(r)}return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&to("THREE.WebGLRenderer: "+r+" extension not supported."),u}}}function rA(o,e,i,r){const u={},f=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function v(g){const x=[],M=g.index,b=g.attributes.position;let C=0;if(M!==null){const z=M.array;C=M.version;for(let O=0,N=z.length;O<N;O+=3){const Q=z[O+0],F=z[O+1],P=z[O+2];x.push(Q,F,F,P,P,Q)}}else if(b!==void 0){const z=b.array;C=b.version;for(let O=0,N=z.length/3-1;O<N;O+=3){const Q=O+0,F=O+1,P=O+2;x.push(Q,F,F,P,P,Q)}}else return;const S=new(Ey(x)?wy:Cy)(x,1);S.version=C;const y=f.get(g);y&&e.remove(y),f.set(g,S)}function _(g){const x=f.get(g);if(x){const M=g.index;M!==null&&x.version<M.version&&v(g)}else v(g);return f.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function oA(o,e,i){let r;function u(x){r=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(r,M,f,x*h),i.update(M,r,1)}function v(x,M,b){b!==0&&(o.drawElementsInstanced(r,M,f,x*h,b),i.update(M,r,b))}function _(x,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,x,0,b);let S=0;for(let y=0;y<b;y++)S+=M[y];i.update(S,r,1)}function g(x,M,b,C){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)v(x[y]/h,M[y],C[y]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,x,0,C,0,b);let y=0;for(let z=0;z<b;z++)y+=M[z]*C[z];i.update(y,r,1)}}this.setMode=u,this.setIndex=d,this.render=p,this.renderInstances=v,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function lA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function uA(o,e,i){const r=new WeakMap,u=new an;function f(h,d,p){const v=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=r.get(d);if(x===void 0||x.count!==g){let D=function(){P.dispose(),r.delete(d),d.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();const M=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,C=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],y=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let O=0;M===!0&&(O=1),b===!0&&(O=2),C===!0&&(O=3);let N=d.attributes.position.count*O,Q=1;N>e.maxTextureSize&&(Q=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const F=new Float32Array(N*Q*4*g),P=new by(F,N,Q,g);P.type=Ma,P.needsUpdate=!0;const X=O*4;for(let A=0;A<g;A++){const H=S[A],ut=y[A],rt=z[A],ot=N*Q*4*A;for(let ft=0;ft<H.count;ft++){const G=ft*X;M===!0&&(u.fromBufferAttribute(H,ft),F[ot+G+0]=u.x,F[ot+G+1]=u.y,F[ot+G+2]=u.z,F[ot+G+3]=0),b===!0&&(u.fromBufferAttribute(ut,ft),F[ot+G+4]=u.x,F[ot+G+5]=u.y,F[ot+G+6]=u.z,F[ot+G+7]=0),C===!0&&(u.fromBufferAttribute(rt,ft),F[ot+G+8]=u.x,F[ot+G+9]=u.y,F[ot+G+10]=u.z,F[ot+G+11]=rt.itemSize===4?u.w:1)}}x={count:g,texture:P,size:new ce(N,Q)},r.set(d,x),d.addEventListener("dispose",D)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let M=0;for(let C=0;C<v.length;C++)M+=v[C];const b=d.morphTargetsRelative?1:1-M;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function cA(o,e,i,r){let u=new WeakMap;function f(p){const v=r.render.frame,_=p.geometry,g=e.get(p,_);if(u.get(g)!==v&&(e.update(g),u.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),u.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==v&&(x.update(),u.set(x,v))}return g}function h(){u=new WeakMap}function d(p){const v=p.target;v.removeEventListener("dispose",d),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:h}}const By=new kn,X0=new Oy(1,1),Fy=new by,Hy=new BE,Gy=new Ny,k0=[],Y0=[],q0=new Float32Array(16),j0=new Float32Array(9),W0=new Float32Array(4);function go(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=k0[u];if(f===void 0&&(f=new Float32Array(u),k0[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Dc(o,e){let i=Y0[e];i===void 0&&(i=new Int32Array(e),Y0[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function fA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function hA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function dA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(gn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function pA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function mA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,r))return;W0.set(r),o.uniformMatrix2fv(this.addr,!1,W0),_n(i,r)}}function gA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,r))return;j0.set(r),o.uniformMatrix3fv(this.addr,!1,j0),_n(i,r)}}function _A(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(gn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(gn(i,r))return;q0.set(r),o.uniformMatrix4fv(this.addr,!1,q0),_n(i,r)}}function vA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function yA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function xA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function SA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function MA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function EA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(gn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function TA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(gn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function bA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(gn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function AA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(X0.compareFunction=My,f=X0):f=By,i.setTexture2D(e||f,u)}function RA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||Hy,u)}function CA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTextureCube(e||Gy,u)}function wA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||Fy,u)}function DA(o){switch(o){case 5126:return fA;case 35664:return hA;case 35665:return dA;case 35666:return pA;case 35674:return mA;case 35675:return gA;case 35676:return _A;case 5124:case 35670:return vA;case 35667:case 35671:return yA;case 35668:case 35672:return xA;case 35669:case 35673:return SA;case 5125:return MA;case 36294:return EA;case 36295:return TA;case 36296:return bA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return wA}}function UA(o,e){o.uniform1fv(this.addr,e)}function NA(o,e){const i=go(e,this.size,2);o.uniform2fv(this.addr,i)}function LA(o,e){const i=go(e,this.size,3);o.uniform3fv(this.addr,i)}function OA(o,e){const i=go(e,this.size,4);o.uniform4fv(this.addr,i)}function PA(o,e){const i=go(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function zA(o,e){const i=go(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function IA(o,e){const i=go(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function BA(o,e){o.uniform1iv(this.addr,e)}function FA(o,e){o.uniform2iv(this.addr,e)}function HA(o,e){o.uniform3iv(this.addr,e)}function GA(o,e){o.uniform4iv(this.addr,e)}function VA(o,e){o.uniform1uiv(this.addr,e)}function XA(o,e){o.uniform2uiv(this.addr,e)}function kA(o,e){o.uniform3uiv(this.addr,e)}function YA(o,e){o.uniform4uiv(this.addr,e)}function qA(o,e,i){const r=this.cache,u=e.length,f=Dc(i,u);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||By,f[h])}function jA(o,e,i){const r=this.cache,u=e.length,f=Dc(i,u);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||Hy,f[h])}function WA(o,e,i){const r=this.cache,u=e.length,f=Dc(i,u);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||Gy,f[h])}function ZA(o,e,i){const r=this.cache,u=e.length,f=Dc(i,u);gn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Fy,f[h])}function KA(o){switch(o){case 5126:return UA;case 35664:return NA;case 35665:return LA;case 35666:return OA;case 35674:return PA;case 35675:return zA;case 35676:return IA;case 5124:case 35670:return BA;case 35667:case 35671:return FA;case 35668:case 35672:return HA;case 35669:case 35673:return GA;case 5125:return VA;case 36294:return XA;case 36295:return kA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return jA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return ZA}}class QA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=DA(i.type)}}class JA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=KA(i.type)}}class $A{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const Fd=/(\w+)(\])?(\[|\.)?/g;function Z0(o,e){o.seq.push(e),o.map[e.id]=e}function tR(o,e,i){const r=o.name,u=r.length;for(Fd.lastIndex=0;;){const f=Fd.exec(r),h=Fd.lastIndex;let d=f[1];const p=f[2]==="]",v=f[3];if(p&&(d=d|0),v===void 0||v==="["&&h+2===u){Z0(i,v===void 0?new QA(d,o,e):new JA(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new $A(d),Z0(i,g)),i=g}}}class Sc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);tR(f,h,this)}}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function K0(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const eR=37297;let nR=0;function iR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Q0=new ue;function aR(o){De._getMatrix(Q0,De.workingColorSpace,o);const e=`mat3( ${Q0.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case Mc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function J0(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(r&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+iR(o.getShaderSource(e),h)}else return u}function sR(o,e){const i=aR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function rR(o,e){let i;switch(e){case uE:i="Linear";break;case cE:i="Reinhard";break;case fE:i="Cineon";break;case hE:i="ACESFilmic";break;case pE:i="AgX";break;case mE:i="Neutral";break;case dE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const dc=new nt;function oR(){De.getLuminanceCoefficients(dc);const o=dc.x.toFixed(4),e=dc.y.toFixed(4),i=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function uR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function cR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function gl(o){return o!==""}function $0(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ty(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cp(o){return o.replace(fR,dR)}const hR=new Map;function dR(o,e){let i=fe[e];if(i===void 0){const r=hR.get(e);if(r!==void 0)i=fe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Cp(i)}const pR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ey(o){return o.replace(pR,mR)}function mR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function ny(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===uy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===VM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===xa&&(e="SHADOWMAP_TYPE_VSM"),e}function _R(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case lo:case uo:e="ENVMAP_TYPE_CUBE";break;case Rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function yR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Up:e="ENVMAP_BLENDING_MULTIPLY";break;case oE:e="ENVMAP_BLENDING_MIX";break;case lE:e="ENVMAP_BLENDING_ADD";break}return e}function xR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function SR(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=gR(i),v=_R(i),_=vR(i),g=yR(i),x=xR(i),M=lR(i),b=uR(f),C=u.createProgram();let S,y,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(gl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(gl).join(`
`),y.length>0&&(y+=`
`)):(S=[ny(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),y=[ny(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cs?"#define TONE_MAPPING":"",i.toneMapping!==cs?fe.tonemapping_pars_fragment:"",i.toneMapping!==cs?rR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,sR("linearToOutputTexel",i.outputColorSpace),oR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gl).join(`
`)),h=Cp(h),h=$0(h,i),h=ty(h,i),d=Cp(d),d=$0(d,i),d=ty(d,i),h=ey(h),d=ey(d),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===h0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===h0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=z+S+h,N=z+y+d,Q=K0(u,u.VERTEX_SHADER,O),F=K0(u,u.FRAGMENT_SHADER,N);u.attachShader(C,Q),u.attachShader(C,F),i.index0AttributeName!==void 0?u.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function P(H){if(o.debug.checkShaderErrors){const ut=u.getProgramInfoLog(C).trim(),rt=u.getShaderInfoLog(Q).trim(),ot=u.getShaderInfoLog(F).trim();let ft=!0,G=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(ft=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,Q,F);else{const lt=J0(u,Q,"vertex"),Z=J0(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ut+`
`+lt+`
`+Z)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(rt===""||ot==="")&&(G=!1);G&&(H.diagnostics={runnable:ft,programLog:ut,vertexShader:{log:rt,prefix:S},fragmentShader:{log:ot,prefix:y}})}u.deleteShader(Q),u.deleteShader(F),X=new Sc(u,C),D=cR(u,C)}let X;this.getUniforms=function(){return X===void 0&&P(this),X};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=u.getProgramParameter(C,eR)),A},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=nR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=Q,this.fragmentShader=F,this}let MR=0;class ER{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new TR(e),i.set(e,r)),r}}class TR{constructor(e){this.id=MR++,this.code=e,this.usedTimes=0}}function bR(o,e,i,r,u,f,h){const d=new Ay,p=new ER,v=new Set,_=[],g=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(D){return v.add(D),D===0?"uv":`uv${D}`}function S(D,A,H,ut,rt){const ot=ut.fog,ft=rt.geometry,G=D.isMeshStandardMaterial?ut.environment:null,lt=(D.isMeshStandardMaterial?i:e).get(D.envMap||G),Z=lt&&lt.mapping===Rc?lt.image.height:null,xt=b[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Gt=St!==void 0?St.length:0;let ee=0;ft.morphAttributes.position!==void 0&&(ee=1),ft.morphAttributes.normal!==void 0&&(ee=2),ft.morphAttributes.color!==void 0&&(ee=3);let Ee,w,W,gt;if(xt){const Te=ji[xt];Ee=Te.vertexShader,w=Te.fragmentShader}else Ee=D.vertexShader,w=D.fragmentShader,p.update(D),W=p.getVertexShaderID(D),gt=p.getFragmentShaderID(D);const ht=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),Nt=rt.isInstancedMesh===!0,Ft=rt.isBatchedMesh===!0,Tt=!!D.map,Ct=!!D.matcap,Ue=!!lt,B=!!D.aoMap,hn=!!D.lightMap,ae=!!D.bumpMap,Kt=!!D.normalMap,wt=!!D.displacementMap,ye=!!D.emissiveMap,Yt=!!D.metalnessMap,U=!!D.roughnessMap,T=D.anisotropy>0,tt=D.clearcoat>0,_t=D.dispersion>0,yt=D.iridescence>0,mt=D.sheen>0,qt=D.transmission>0,Ot=T&&!!D.anisotropyMap,It=tt&&!!D.clearcoatMap,pe=tt&&!!D.clearcoatNormalMap,Et=tt&&!!D.clearcoatRoughnessMap,Xt=yt&&!!D.iridescenceMap,Qt=yt&&!!D.iridescenceThicknessMap,te=mt&&!!D.sheenColorMap,Vt=mt&&!!D.sheenRoughnessMap,de=!!D.specularMap,re=!!D.specularColorMap,Be=!!D.specularIntensityMap,V=qt&&!!D.transmissionMap,Pt=qt&&!!D.thicknessMap,ct=!!D.gradientMap,vt=!!D.alphaMap,zt=D.alphaTest>0,Bt=!!D.alphaHash,se=!!D.extensions;let Ke=cs;D.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const vn={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:Ee,fragmentShader:w,defines:D.defines,customVertexShaderID:W,customFragmentShaderID:gt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Ft,batchingColor:Ft&&rt._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&rt.instanceColor!==null,instancingMorph:Nt&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ho,alphaToCoverage:!!D.alphaToCoverage,map:Tt,matcap:Ct,envMap:Ue,envMapMode:Ue&&lt.mapping,envMapCubeUVHeight:Z,aoMap:B,lightMap:hn,bumpMap:ae,normalMap:Kt,displacementMap:x&&wt,emissiveMap:ye,normalMapObjectSpace:Kt&&D.normalMapType===yE,normalMapTangentSpace:Kt&&D.normalMapType===Sy,metalnessMap:Yt,roughnessMap:U,anisotropy:T,anisotropyMap:Ot,clearcoat:tt,clearcoatMap:It,clearcoatNormalMap:pe,clearcoatRoughnessMap:Et,dispersion:_t,iridescence:yt,iridescenceMap:Xt,iridescenceThicknessMap:Qt,sheen:mt,sheenColorMap:te,sheenRoughnessMap:Vt,specularMap:de,specularColorMap:re,specularIntensityMap:Be,transmission:qt,transmissionMap:V,thicknessMap:Pt,gradientMap:ct,opaque:D.transparent===!1&&D.blending===ao&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:zt,alphaHash:Bt,combine:D.combine,mapUv:Tt&&C(D.map.channel),aoMapUv:B&&C(D.aoMap.channel),lightMapUv:hn&&C(D.lightMap.channel),bumpMapUv:ae&&C(D.bumpMap.channel),normalMapUv:Kt&&C(D.normalMap.channel),displacementMapUv:wt&&C(D.displacementMap.channel),emissiveMapUv:ye&&C(D.emissiveMap.channel),metalnessMapUv:Yt&&C(D.metalnessMap.channel),roughnessMapUv:U&&C(D.roughnessMap.channel),anisotropyMapUv:Ot&&C(D.anisotropyMap.channel),clearcoatMapUv:It&&C(D.clearcoatMap.channel),clearcoatNormalMapUv:pe&&C(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&C(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&C(D.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&C(D.iridescenceThicknessMap.channel),sheenColorMapUv:te&&C(D.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&C(D.sheenRoughnessMap.channel),specularMapUv:de&&C(D.specularMap.channel),specularColorMapUv:re&&C(D.specularColorMap.channel),specularIntensityMapUv:Be&&C(D.specularIntensityMap.channel),transmissionMapUv:V&&C(D.transmissionMap.channel),thicknessMapUv:Pt&&C(D.thicknessMap.channel),alphaMapUv:vt&&C(D.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Kt||T),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!ft.attributes.uv&&(Tt||vt),fog:!!ot,useFog:D.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:At,skinning:rt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:ee,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Tt&&D.map.isVideoTexture===!0&&De.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:ye&&D.emissiveMap.isVideoTexture===!0&&De.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Sa,flipSided:D.side===ti,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:se&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&D.extensions.multiDraw===!0||Ft)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return vn.vertexUv1s=v.has(1),vn.vertexUv2s=v.has(2),vn.vertexUv3s=v.has(3),v.clear(),vn}function y(D){const A=[];if(D.shaderID?A.push(D.shaderID):(A.push(D.customVertexShaderID),A.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)A.push(H),A.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(z(A,D),O(A,D),A.push(o.outputColorSpace)),A.push(D.customProgramCacheKey),A.join()}function z(D,A){D.push(A.precision),D.push(A.outputColorSpace),D.push(A.envMapMode),D.push(A.envMapCubeUVHeight),D.push(A.mapUv),D.push(A.alphaMapUv),D.push(A.lightMapUv),D.push(A.aoMapUv),D.push(A.bumpMapUv),D.push(A.normalMapUv),D.push(A.displacementMapUv),D.push(A.emissiveMapUv),D.push(A.metalnessMapUv),D.push(A.roughnessMapUv),D.push(A.anisotropyMapUv),D.push(A.clearcoatMapUv),D.push(A.clearcoatNormalMapUv),D.push(A.clearcoatRoughnessMapUv),D.push(A.iridescenceMapUv),D.push(A.iridescenceThicknessMapUv),D.push(A.sheenColorMapUv),D.push(A.sheenRoughnessMapUv),D.push(A.specularMapUv),D.push(A.specularColorMapUv),D.push(A.specularIntensityMapUv),D.push(A.transmissionMapUv),D.push(A.thicknessMapUv),D.push(A.combine),D.push(A.fogExp2),D.push(A.sizeAttenuation),D.push(A.morphTargetsCount),D.push(A.morphAttributeCount),D.push(A.numDirLights),D.push(A.numPointLights),D.push(A.numSpotLights),D.push(A.numSpotLightMaps),D.push(A.numHemiLights),D.push(A.numRectAreaLights),D.push(A.numDirLightShadows),D.push(A.numPointLightShadows),D.push(A.numSpotLightShadows),D.push(A.numSpotLightShadowsWithMaps),D.push(A.numLightProbes),D.push(A.shadowMapType),D.push(A.toneMapping),D.push(A.numClippingPlanes),D.push(A.numClipIntersection),D.push(A.depthPacking)}function O(D,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),D.push(d.mask)}function N(D){const A=b[D.type];let H;if(A){const ut=ji[A];H=KE.clone(ut.uniforms)}else H=D.uniforms;return H}function Q(D,A){let H;for(let ut=0,rt=_.length;ut<rt;ut++){const ot=_[ut];if(ot.cacheKey===A){H=ot,++H.usedTimes;break}}return H===void 0&&(H=new SR(o,A,D,f),_.push(H)),H}function F(D){if(--D.usedTimes===0){const A=_.indexOf(D);_[A]=_[_.length-1],_.pop(),D.destroy()}}function P(D){p.remove(D)}function X(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:N,acquireProgram:Q,releaseProgram:F,releaseShaderCache:P,programs:_,dispose:X}}function AR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function RR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function iy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ay(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(g,x,M,b,C,S){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:x,material:M,groupOrder:b,renderOrder:g.renderOrder,z:C,group:S},o[e]=y):(y.id=g.id,y.object=g,y.geometry=x,y.material=M,y.groupOrder=b,y.renderOrder=g.renderOrder,y.z=C,y.group=S),e++,y}function d(g,x,M,b,C,S){const y=h(g,x,M,b,C,S);M.transmission>0?r.push(y):M.transparent===!0?u.push(y):i.push(y)}function p(g,x,M,b,C,S){const y=h(g,x,M,b,C,S);M.transmission>0?r.unshift(y):M.transparent===!0?u.unshift(y):i.unshift(y)}function v(g,x){i.length>1&&i.sort(g||RR),r.length>1&&r.sort(x||iy),u.length>1&&u.sort(x||iy)}function _(){for(let g=e,x=o.length;g<x;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:d,unshift:p,finish:_,sort:v}}function CR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new ay,o.set(r,[h])):u>=f.length?(h=new ay,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function wR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new Ae};break;case"SpotLight":i={position:new nt,direction:new nt,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":i={color:new Ae,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=i,i}}}function DR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let UR=0;function NR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function LR(o){const e=new wR,i=DR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)r.probe.push(new nt);const u=new nt,f=new tn,h=new tn;function d(v){let _=0,g=0,x=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,b=0,C=0,S=0,y=0,z=0,O=0,N=0,Q=0,F=0,P=0;v.sort(NR);for(let D=0,A=v.length;D<A;D++){const H=v[D],ut=H.color,rt=H.intensity,ot=H.distance,ft=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=ut.r*rt,g+=ut.g*rt,x+=ut.b*rt;else if(H.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(H.sh.coefficients[G],rt);P++}else if(H.isDirectionalLight){const G=e.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const lt=H.shadow,Z=i.get(H);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize=lt.mapSize,r.directionalShadow[M]=Z,r.directionalShadowMap[M]=ft,r.directionalShadowMatrix[M]=H.shadow.matrix,z++}r.directional[M]=G,M++}else if(H.isSpotLight){const G=e.get(H);G.position.setFromMatrixPosition(H.matrixWorld),G.color.copy(ut).multiplyScalar(rt),G.distance=ot,G.coneCos=Math.cos(H.angle),G.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),G.decay=H.decay,r.spot[C]=G;const lt=H.shadow;if(H.map&&(r.spotLightMap[Q]=H.map,Q++,lt.updateMatrices(H),H.castShadow&&F++),r.spotLightMatrix[C]=lt.matrix,H.castShadow){const Z=i.get(H);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize=lt.mapSize,r.spotShadow[C]=Z,r.spotShadowMap[C]=ft,N++}C++}else if(H.isRectAreaLight){const G=e.get(H);G.color.copy(ut).multiplyScalar(rt),G.halfWidth.set(H.width*.5,0,0),G.halfHeight.set(0,H.height*.5,0),r.rectArea[S]=G,S++}else if(H.isPointLight){const G=e.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),G.distance=H.distance,G.decay=H.decay,H.castShadow){const lt=H.shadow,Z=i.get(H);Z.shadowIntensity=lt.intensity,Z.shadowBias=lt.bias,Z.shadowNormalBias=lt.normalBias,Z.shadowRadius=lt.radius,Z.shadowMapSize=lt.mapSize,Z.shadowCameraNear=lt.camera.near,Z.shadowCameraFar=lt.camera.far,r.pointShadow[b]=Z,r.pointShadowMap[b]=ft,r.pointShadowMatrix[b]=H.shadow.matrix,O++}r.point[b]=G,b++}else if(H.isHemisphereLight){const G=e.get(H);G.skyColor.copy(H.color).multiplyScalar(rt),G.groundColor.copy(H.groundColor).multiplyScalar(rt),r.hemi[y]=G,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=x;const X=r.hash;(X.directionalLength!==M||X.pointLength!==b||X.spotLength!==C||X.rectAreaLength!==S||X.hemiLength!==y||X.numDirectionalShadows!==z||X.numPointShadows!==O||X.numSpotShadows!==N||X.numSpotMaps!==Q||X.numLightProbes!==P)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=S,r.point.length=b,r.hemi.length=y,r.directionalShadow.length=z,r.directionalShadowMap.length=z,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=z,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=N+Q-F,r.spotLightMap.length=Q,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=P,X.directionalLength=M,X.pointLength=b,X.spotLength=C,X.rectAreaLength=S,X.hemiLength=y,X.numDirectionalShadows=z,X.numPointShadows=O,X.numSpotShadows=N,X.numSpotMaps=Q,X.numLightProbes=P,r.version=UR++)}function p(v,_){let g=0,x=0,M=0,b=0,C=0;const S=_.matrixWorldInverse;for(let y=0,z=v.length;y<z;y++){const O=v[y];if(O.isDirectionalLight){const N=r.directional[g];N.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(u),N.direction.transformDirection(S),g++}else if(O.isSpotLight){const N=r.spot[M];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(u),N.direction.transformDirection(S),M++}else if(O.isRectAreaLight){const N=r.rectArea[b];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(S),h.identity(),f.copy(O.matrixWorld),f.premultiply(S),h.extractRotation(f),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),b++}else if(O.isPointLight){const N=r.point[x];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(S),x++}else if(O.isHemisphereLight){const N=r.hemi[C];N.direction.setFromMatrixPosition(O.matrixWorld),N.direction.transformDirection(S),C++}}}return{setup:d,setupView:p,state:r}}function sy(o){const e=new LR(o),i=[],r=[];function u(_){v.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function p(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:v,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function OR(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new sy(o),e.set(u,[d])):f>=h.length?(d=new sy(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const PR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zR=`uniform sampler2D shadow_pass;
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
}`;function IR(o,e,i){let r=new Gp;const u=new ce,f=new ce,h=new an,d=new rT({depthPacking:vE}),p=new oT,v={},_=i.maxTextureSize,g={[hs]:ti,[ti]:hs,[Sa]:Sa},x=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:PR,fragmentShader:zR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ki;b.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Jn(b,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uy;let y=this.type;this.render=function(F,P,X){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const D=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),ut=o.state;ut.setBlending(us),ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);const rt=y!==xa&&this.type===xa,ot=y===xa&&this.type!==xa;for(let ft=0,G=F.length;ft<G;ft++){const lt=F[ft],Z=lt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;u.copy(Z.mapSize);const xt=Z.getFrameExtents();if(u.multiply(xt),f.copy(Z.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/xt.x),u.x=f.x*xt.x,Z.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/xt.y),u.y=f.y*xt.y,Z.mapSize.y=f.y)),Z.map===null||rt===!0||ot===!0){const Gt=this.type!==xa?{minFilter:hi,magFilter:hi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Qs(u.x,u.y,Gt),Z.map.texture.name=lt.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Gt=0;Gt<St;Gt++){const ee=Z.getViewport(Gt);h.set(f.x*ee.x,f.y*ee.y,f.x*ee.z,f.y*ee.w),ut.viewport(h),Z.updateMatrices(lt,Gt),r=Z.getFrustum(),N(P,X,Z.camera,lt,this.type)}Z.isPointLightShadow!==!0&&this.type===xa&&z(Z,X),Z.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(D,A,H)};function z(F,P){const X=e.update(C);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Qs(u.x,u.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,X,x,C,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,X,M,C,null)}function O(F,P,X,D){let A=null;const H=X.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)A=H;else if(A=X.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const ut=A.uuid,rt=P.uuid;let ot=v[ut];ot===void 0&&(ot={},v[ut]=ot);let ft=ot[rt];ft===void 0&&(ft=A.clone(),ot[rt]=ft,P.addEventListener("dispose",Q)),A=ft}if(A.visible=P.visible,A.wireframe=P.wireframe,D===xa?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:g[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,X.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ut=o.properties.get(A);ut.light=X}return A}function N(F,P,X,D,A){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&A===xa)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,F.matrixWorld);const rt=e.update(F),ot=F.material;if(Array.isArray(ot)){const ft=rt.groups;for(let G=0,lt=ft.length;G<lt;G++){const Z=ft[G],xt=ot[Z.materialIndex];if(xt&&xt.visible){const St=O(F,xt,D,A);F.onBeforeShadow(o,F,P,X,rt,St,Z),o.renderBufferDirect(X,null,rt,St,F,Z),F.onAfterShadow(o,F,P,X,rt,St,Z)}}}else if(ot.visible){const ft=O(F,ot,D,A);F.onBeforeShadow(o,F,P,X,rt,ft,null),o.renderBufferDirect(X,null,rt,ft,F,null),F.onAfterShadow(o,F,P,X,rt,ft,null)}}const ut=F.children;for(let rt=0,ot=ut.length;rt<ot;rt++)N(ut[rt],P,X,D,A)}function Q(F){F.target.removeEventListener("dispose",Q);for(const X in v){const D=v[X],A=F.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}const BR={[kd]:Yd,[qd]:Zd,[jd]:Kd,[oo]:Wd,[Yd]:kd,[Zd]:qd,[Kd]:jd,[Wd]:oo};function FR(o,e){function i(){let V=!1;const Pt=new an;let ct=null;const vt=new an(0,0,0,0);return{setMask:function(zt){ct!==zt&&!V&&(o.colorMask(zt,zt,zt,zt),ct=zt)},setLocked:function(zt){V=zt},setClear:function(zt,Bt,se,Ke,vn){vn===!0&&(zt*=Ke,Bt*=Ke,se*=Ke),Pt.set(zt,Bt,se,Ke),vt.equals(Pt)===!1&&(o.clearColor(zt,Bt,se,Ke),vt.copy(Pt))},reset:function(){V=!1,ct=null,vt.set(-1,0,0,0)}}}function r(){let V=!1,Pt=!1,ct=null,vt=null,zt=null;return{setReversed:function(Bt){if(Pt!==Bt){const se=e.get("EXT_clip_control");Pt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Ke=zt;zt=null,this.setClear(Ke)}Pt=Bt},getReversed:function(){return Pt},setTest:function(Bt){Bt?ht(o.DEPTH_TEST):At(o.DEPTH_TEST)},setMask:function(Bt){ct!==Bt&&!V&&(o.depthMask(Bt),ct=Bt)},setFunc:function(Bt){if(Pt&&(Bt=BR[Bt]),vt!==Bt){switch(Bt){case kd:o.depthFunc(o.NEVER);break;case Yd:o.depthFunc(o.ALWAYS);break;case qd:o.depthFunc(o.LESS);break;case oo:o.depthFunc(o.LEQUAL);break;case jd:o.depthFunc(o.EQUAL);break;case Wd:o.depthFunc(o.GEQUAL);break;case Zd:o.depthFunc(o.GREATER);break;case Kd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Bt}},setLocked:function(Bt){V=Bt},setClear:function(Bt){zt!==Bt&&(Pt&&(Bt=1-Bt),o.clearDepth(Bt),zt=Bt)},reset:function(){V=!1,ct=null,vt=null,zt=null,Pt=!1}}}function u(){let V=!1,Pt=null,ct=null,vt=null,zt=null,Bt=null,se=null,Ke=null,vn=null;return{setTest:function(Te){V||(Te?ht(o.STENCIL_TEST):At(o.STENCIL_TEST))},setMask:function(Te){Pt!==Te&&!V&&(o.stencilMask(Te),Pt=Te)},setFunc:function(Te,We,yn){(ct!==Te||vt!==We||zt!==yn)&&(o.stencilFunc(Te,We,yn),ct=Te,vt=We,zt=yn)},setOp:function(Te,We,yn){(Bt!==Te||se!==We||Ke!==yn)&&(o.stencilOp(Te,We,yn),Bt=Te,se=We,Ke=yn)},setLocked:function(Te){V=Te},setClear:function(Te){vn!==Te&&(o.clearStencil(Te),vn=Te)},reset:function(){V=!1,Pt=null,ct=null,vt=null,zt=null,Bt=null,se=null,Ke=null,vn=null}}}const f=new i,h=new r,d=new u,p=new WeakMap,v=new WeakMap;let _={},g={},x=new WeakMap,M=[],b=null,C=!1,S=null,y=null,z=null,O=null,N=null,Q=null,F=null,P=new Ae(0,0,0),X=0,D=!1,A=null,H=null,ut=null,rt=null,ot=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,lt=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=lt>=1):Z.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=lt>=2);let xt=null,St={};const Gt=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),Ee=new an().fromArray(Gt),w=new an().fromArray(ee);function W(V,Pt,ct,vt){const zt=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(V,Bt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ct;se++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(Pt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Bt}const gt={};gt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(oo),ae(!1),Kt(r0),ht(o.CULL_FACE),B(us);function ht(V){_[V]!==!0&&(o.enable(V),_[V]=!0)}function At(V){_[V]!==!1&&(o.disable(V),_[V]=!1)}function Nt(V,Pt){return g[V]!==Pt?(o.bindFramebuffer(V,Pt),g[V]=Pt,V===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Pt),V===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Ft(V,Pt){let ct=M,vt=!1;if(V){ct=x.get(Pt),ct===void 0&&(ct=[],x.set(Pt,ct));const zt=V.textures;if(ct.length!==zt.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,se=zt.length;Bt<se;Bt++)ct[Bt]=o.COLOR_ATTACHMENT0+Bt;ct.length=zt.length,vt=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ct)}function Tt(V){return b!==V?(o.useProgram(V),b=V,!0):!1}const Ct={[Ys]:o.FUNC_ADD,[kM]:o.FUNC_SUBTRACT,[YM]:o.FUNC_REVERSE_SUBTRACT};Ct[qM]=o.MIN,Ct[jM]=o.MAX;const Ue={[WM]:o.ZERO,[ZM]:o.ONE,[KM]:o.SRC_COLOR,[Vd]:o.SRC_ALPHA,[nE]:o.SRC_ALPHA_SATURATE,[tE]:o.DST_COLOR,[JM]:o.DST_ALPHA,[QM]:o.ONE_MINUS_SRC_COLOR,[Xd]:o.ONE_MINUS_SRC_ALPHA,[eE]:o.ONE_MINUS_DST_COLOR,[$M]:o.ONE_MINUS_DST_ALPHA,[iE]:o.CONSTANT_COLOR,[aE]:o.ONE_MINUS_CONSTANT_COLOR,[sE]:o.CONSTANT_ALPHA,[rE]:o.ONE_MINUS_CONSTANT_ALPHA};function B(V,Pt,ct,vt,zt,Bt,se,Ke,vn,Te){if(V===us){C===!0&&(At(o.BLEND),C=!1);return}if(C===!1&&(ht(o.BLEND),C=!0),V!==XM){if(V!==S||Te!==D){if((y!==Ys||N!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,N=Ys),Te)switch(V){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case o0:o.blendFunc(o.ONE,o.ONE);break;case l0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case u0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case o0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case l0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case u0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}z=null,O=null,Q=null,F=null,P.set(0,0,0),X=0,S=V,D=Te}return}zt=zt||Pt,Bt=Bt||ct,se=se||vt,(Pt!==y||zt!==N)&&(o.blendEquationSeparate(Ct[Pt],Ct[zt]),y=Pt,N=zt),(ct!==z||vt!==O||Bt!==Q||se!==F)&&(o.blendFuncSeparate(Ue[ct],Ue[vt],Ue[Bt],Ue[se]),z=ct,O=vt,Q=Bt,F=se),(Ke.equals(P)===!1||vn!==X)&&(o.blendColor(Ke.r,Ke.g,Ke.b,vn),P.copy(Ke),X=vn),S=V,D=!1}function hn(V,Pt){V.side===Sa?At(o.CULL_FACE):ht(o.CULL_FACE);let ct=V.side===ti;Pt&&(ct=!ct),ae(ct),V.blending===ao&&V.transparent===!1?B(us):B(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const vt=V.stencilWrite;d.setTest(vt),vt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ye(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):At(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(V){A!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),A=V)}function Kt(V){V!==HM?(ht(o.CULL_FACE),V!==H&&(V===r0?o.cullFace(o.BACK):V===GM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):At(o.CULL_FACE),H=V}function wt(V){V!==ut&&(G&&o.lineWidth(V),ut=V)}function ye(V,Pt,ct){V?(ht(o.POLYGON_OFFSET_FILL),(rt!==Pt||ot!==ct)&&(o.polygonOffset(Pt,ct),rt=Pt,ot=ct)):At(o.POLYGON_OFFSET_FILL)}function Yt(V){V?ht(o.SCISSOR_TEST):At(o.SCISSOR_TEST)}function U(V){V===void 0&&(V=o.TEXTURE0+ft-1),xt!==V&&(o.activeTexture(V),xt=V)}function T(V,Pt,ct){ct===void 0&&(xt===null?ct=o.TEXTURE0+ft-1:ct=xt);let vt=St[ct];vt===void 0&&(vt={type:void 0,texture:void 0},St[ct]=vt),(vt.type!==V||vt.texture!==Pt)&&(xt!==ct&&(o.activeTexture(ct),xt=ct),o.bindTexture(V,Pt||gt[V]),vt.type=V,vt.texture=Pt)}function tt(){const V=St[xt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qt(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(V){Ee.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),Ee.copy(V))}function Vt(V){w.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),w.copy(V))}function de(V,Pt){let ct=v.get(Pt);ct===void 0&&(ct=new WeakMap,v.set(Pt,ct));let vt=ct.get(V);vt===void 0&&(vt=o.getUniformBlockIndex(Pt,V.name),ct.set(V,vt))}function re(V,Pt){const vt=v.get(Pt).get(V);p.get(Pt)!==vt&&(o.uniformBlockBinding(Pt,vt,V.__bindingPointIndex),p.set(Pt,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},xt=null,St={},g={},x=new WeakMap,M=[],b=null,C=!1,S=null,y=null,z=null,O=null,N=null,Q=null,F=null,P=new Ae(0,0,0),X=0,D=!1,A=null,H=null,ut=null,rt=null,ot=null,Ee.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:At,bindFramebuffer:Nt,drawBuffers:Ft,useProgram:Tt,setBlending:B,setMaterial:hn,setFlipSided:ae,setCullFace:Kt,setLineWidth:wt,setPolygonOffset:ye,setScissorTest:Yt,activeTexture:U,bindTexture:T,unbindTexture:tt,compressedTexImage2D:_t,compressedTexImage3D:yt,texImage2D:Xt,texImage3D:Qt,updateUBOMapping:de,uniformBlockBinding:re,texStorage2D:pe,texStorage3D:Et,texSubImage2D:mt,texSubImage3D:qt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:It,scissor:te,viewport:Vt,reset:Be}}function HR(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new ce,_=new WeakMap;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,T){return M?new OffscreenCanvas(U,T):Tc("canvas")}function C(U,T,tt){let _t=1;const yt=Yt(U);if((yt.width>tt||yt.height>tt)&&(_t=tt/Math.max(yt.width,yt.height)),_t<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const mt=Math.floor(_t*yt.width),qt=Math.floor(_t*yt.height);g===void 0&&(g=b(mt,qt));const Ot=T?b(mt,qt):g;return Ot.width=mt,Ot.height=qt,Ot.getContext("2d").drawImage(U,0,0,mt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+qt+")."),Ot}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),U;return U}function S(U){return U.generateMipmaps}function y(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(U,T,tt,_t,yt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let mt=T;if(T===o.RED&&(tt===o.FLOAT&&(mt=o.R32F),tt===o.HALF_FLOAT&&(mt=o.R16F),tt===o.UNSIGNED_BYTE&&(mt=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(mt=o.R8UI),tt===o.UNSIGNED_SHORT&&(mt=o.R16UI),tt===o.UNSIGNED_INT&&(mt=o.R32UI),tt===o.BYTE&&(mt=o.R8I),tt===o.SHORT&&(mt=o.R16I),tt===o.INT&&(mt=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(mt=o.RG32F),tt===o.HALF_FLOAT&&(mt=o.RG16F),tt===o.UNSIGNED_BYTE&&(mt=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(mt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(mt=o.RG16UI),tt===o.UNSIGNED_INT&&(mt=o.RG32UI),tt===o.BYTE&&(mt=o.RG8I),tt===o.SHORT&&(mt=o.RG16I),tt===o.INT&&(mt=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),tt===o.UNSIGNED_INT&&(mt=o.RGB32UI),tt===o.BYTE&&(mt=o.RGB8I),tt===o.SHORT&&(mt=o.RGB16I),tt===o.INT&&(mt=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(mt=o.RGBA32UI),tt===o.BYTE&&(mt=o.RGBA8I),tt===o.SHORT&&(mt=o.RGBA16I),tt===o.INT&&(mt=o.RGBA32I)),T===o.RGB&&tt===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),T===o.RGBA){const qt=yt?Mc:De.getTransfer(_t);tt===o.FLOAT&&(mt=o.RGBA32F),tt===o.HALF_FLOAT&&(mt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(mt=qt===He?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function N(U,T){let tt;return U?T===null||T===Ks||T===co?tt=o.DEPTH24_STENCIL8:T===Ma?tt=o.DEPTH32F_STENCIL8:T===_l&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ks||T===co?tt=o.DEPTH_COMPONENT24:T===Ma?tt=o.DEPTH_COMPONENT32F:T===_l&&(tt=o.DEPTH_COMPONENT16),tt}function Q(U,T){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==hi&&U.minFilter!==Wi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function F(U){const T=U.target;T.removeEventListener("dispose",F),X(T),T.isVideoTexture&&_.delete(T)}function P(U){const T=U.target;T.removeEventListener("dispose",P),A(T)}function X(U){const T=r.get(U);if(T.__webglInit===void 0)return;const tt=U.source,_t=x.get(tt);if(_t){const yt=_t[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(U),Object.keys(_t).length===0&&x.delete(tt)}r.remove(U)}function D(U){const T=r.get(U);o.deleteTexture(T.__webglTexture);const tt=U.source,_t=x.get(tt);delete _t[T.__cacheKey],h.memory.textures--}function A(U){const T=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(T.__webglFramebuffer[_t]))for(let yt=0;yt<T.__webglFramebuffer[_t].length;yt++)o.deleteFramebuffer(T.__webglFramebuffer[_t][yt]);else o.deleteFramebuffer(T.__webglFramebuffer[_t]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[_t])}else{if(Array.isArray(T.__webglFramebuffer))for(let _t=0;_t<T.__webglFramebuffer.length;_t++)o.deleteFramebuffer(T.__webglFramebuffer[_t]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _t=0;_t<T.__webglColorRenderbuffer.length;_t++)T.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[_t]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=U.textures;for(let _t=0,yt=tt.length;_t<yt;_t++){const mt=r.get(tt[_t]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),r.remove(tt[_t])}r.remove(U)}let H=0;function ut(){H=0}function rt(){const U=H;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),H+=1,U}function ot(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ft(U,T){const tt=r.get(U);if(U.isVideoTexture&&wt(U),U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){const _t=U.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(tt,U,T);return}}i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function G(U,T){const tt=r.get(U);if(U.version>0&&tt.__version!==U.version){w(tt,U,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function lt(U,T){const tt=r.get(U);if(U.version>0&&tt.__version!==U.version){w(tt,U,T);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function Z(U,T){const tt=r.get(U);if(U.version>0&&tt.__version!==U.version){W(tt,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const xt={[$d]:o.REPEAT,[js]:o.CLAMP_TO_EDGE,[tp]:o.MIRRORED_REPEAT},St={[hi]:o.NEAREST,[gE]:o.NEAREST_MIPMAP_NEAREST,[ku]:o.NEAREST_MIPMAP_LINEAR,[Wi]:o.LINEAR,[cd]:o.LINEAR_MIPMAP_NEAREST,[Ws]:o.LINEAR_MIPMAP_LINEAR},Gt={[xE]:o.NEVER,[AE]:o.ALWAYS,[SE]:o.LESS,[My]:o.LEQUAL,[ME]:o.EQUAL,[bE]:o.GEQUAL,[EE]:o.GREATER,[TE]:o.NOTEQUAL};function ee(U,T){if(T.type===Ma&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Wi||T.magFilter===cd||T.magFilter===ku||T.magFilter===Ws||T.minFilter===Wi||T.minFilter===cd||T.minFilter===ku||T.minFilter===Ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,xt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,xt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,xt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hi||T.minFilter!==ku&&T.minFilter!==Ws||T.type===Ma&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(U,T){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",F));const _t=T.source;let yt=x.get(_t);yt===void 0&&(yt={},x.set(_t,yt));const mt=ot(T);if(mt!==U.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,tt=!0),yt[mt].usedTimes++;const qt=yt[U.__cacheKey];qt!==void 0&&(yt[U.__cacheKey].usedTimes--,qt.usedTimes===0&&D(T)),U.__cacheKey=mt,U.__webglTexture=yt[mt].texture}return tt}function w(U,T,tt){let _t=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=o.TEXTURE_3D);const yt=Ee(U,T),mt=T.source;i.bindTexture(_t,U.__webglTexture,o.TEXTURE0+tt);const qt=r.get(mt);if(mt.version!==qt.__version||yt===!0){i.activeTexture(o.TEXTURE0+tt);const Ot=De.getPrimaries(De.workingColorSpace),It=T.colorSpace===ls?null:De.getPrimaries(T.colorSpace),pe=T.colorSpace===ls||Ot===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Et=C(T.image,!1,u.maxTextureSize);Et=ye(T,Et);const Xt=f.convert(T.format,T.colorSpace),Qt=f.convert(T.type);let te=O(T.internalFormat,Xt,Qt,T.colorSpace,T.isVideoTexture);ee(_t,T);let Vt;const de=T.mipmaps,re=T.isVideoTexture!==!0,Be=qt.__version===void 0||yt===!0,V=mt.dataReady,Pt=Q(T,Et);if(T.isDepthTexture)te=N(T.format===fo,T.type),Be&&(re?i.texStorage2D(o.TEXTURE_2D,1,te,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,te,Et.width,Et.height,0,Xt,Qt,null));else if(T.isDataTexture)if(de.length>0){re&&Be&&i.texStorage2D(o.TEXTURE_2D,Pt,te,de[0].width,de[0].height);for(let ct=0,vt=de.length;ct<vt;ct++)Vt=de[ct],re?V&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Vt.width,Vt.height,Xt,Qt,Vt.data):i.texImage2D(o.TEXTURE_2D,ct,te,Vt.width,Vt.height,0,Xt,Qt,Vt.data);T.generateMipmaps=!1}else re?(Be&&i.texStorage2D(o.TEXTURE_2D,Pt,te,Et.width,Et.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,Xt,Qt,Et.data)):i.texImage2D(o.TEXTURE_2D,0,te,Et.width,Et.height,0,Xt,Qt,Et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,te,de[0].width,de[0].height,Et.depth);for(let ct=0,vt=de.length;ct<vt;ct++)if(Vt=de[ct],T.format!==Oi)if(Xt!==null)if(re){if(V)if(T.layerUpdates.size>0){const zt=P0(Vt.width,Vt.height,T.format,T.type);for(const Bt of T.layerUpdates){const se=Vt.data.subarray(Bt*zt/Vt.data.BYTES_PER_ELEMENT,(Bt+1)*zt/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Bt,Vt.width,Vt.height,1,Xt,se)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Vt.width,Vt.height,Et.depth,Xt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,te,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Vt.width,Vt.height,Et.depth,Xt,Qt,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,te,Vt.width,Vt.height,Et.depth,0,Xt,Qt,Vt.data)}else{re&&Be&&i.texStorage2D(o.TEXTURE_2D,Pt,te,de[0].width,de[0].height);for(let ct=0,vt=de.length;ct<vt;ct++)Vt=de[ct],T.format!==Oi?Xt!==null?re?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Vt.width,Vt.height,Xt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,te,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?V&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Vt.width,Vt.height,Xt,Qt,Vt.data):i.texImage2D(o.TEXTURE_2D,ct,te,Vt.width,Vt.height,0,Xt,Qt,Vt.data)}else if(T.isDataArrayTexture)if(re){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,te,Et.width,Et.height,Et.depth),V)if(T.layerUpdates.size>0){const ct=P0(Et.width,Et.height,T.format,T.type);for(const vt of T.layerUpdates){const zt=Et.data.subarray(vt*ct/Et.data.BYTES_PER_ELEMENT,(vt+1)*ct/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,Xt,Qt,zt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Xt,Qt,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,te,Et.width,Et.height,Et.depth,0,Xt,Qt,Et.data);else if(T.isData3DTexture)re?(Be&&i.texStorage3D(o.TEXTURE_3D,Pt,te,Et.width,Et.height,Et.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Xt,Qt,Et.data)):i.texImage3D(o.TEXTURE_3D,0,te,Et.width,Et.height,Et.depth,0,Xt,Qt,Et.data);else if(T.isFramebufferTexture){if(Be)if(re)i.texStorage2D(o.TEXTURE_2D,Pt,te,Et.width,Et.height);else{let ct=Et.width,vt=Et.height;for(let zt=0;zt<Pt;zt++)i.texImage2D(o.TEXTURE_2D,zt,te,ct,vt,0,Xt,Qt,null),ct>>=1,vt>>=1}}else if(de.length>0){if(re&&Be){const ct=Yt(de[0]);i.texStorage2D(o.TEXTURE_2D,Pt,te,ct.width,ct.height)}for(let ct=0,vt=de.length;ct<vt;ct++)Vt=de[ct],re?V&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Xt,Qt,Vt):i.texImage2D(o.TEXTURE_2D,ct,te,Xt,Qt,Vt);T.generateMipmaps=!1}else if(re){if(Be){const ct=Yt(Et);i.texStorage2D(o.TEXTURE_2D,Pt,te,ct.width,ct.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,Qt,Et)}else i.texImage2D(o.TEXTURE_2D,0,te,Xt,Qt,Et);S(T)&&y(_t),qt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function W(U,T,tt){if(T.image.length!==6)return;const _t=Ee(U,T),yt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+tt);const mt=r.get(yt);if(yt.version!==mt.__version||_t===!0){i.activeTexture(o.TEXTURE0+tt);const qt=De.getPrimaries(De.workingColorSpace),Ot=T.colorSpace===ls?null:De.getPrimaries(T.colorSpace),It=T.colorSpace===ls||qt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,Et=T.image[0]&&T.image[0].isDataTexture,Xt=[];for(let vt=0;vt<6;vt++)!pe&&!Et?Xt[vt]=C(T.image[vt],!0,u.maxCubemapSize):Xt[vt]=Et?T.image[vt].image:T.image[vt],Xt[vt]=ye(T,Xt[vt]);const Qt=Xt[0],te=f.convert(T.format,T.colorSpace),Vt=f.convert(T.type),de=O(T.internalFormat,te,Vt,T.colorSpace),re=T.isVideoTexture!==!0,Be=mt.__version===void 0||_t===!0,V=yt.dataReady;let Pt=Q(T,Qt);ee(o.TEXTURE_CUBE_MAP,T);let ct;if(pe){re&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,de,Qt.width,Qt.height);for(let vt=0;vt<6;vt++){ct=Xt[vt].mipmaps;for(let zt=0;zt<ct.length;zt++){const Bt=ct[zt];T.format!==Oi?te!==null?re?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,0,0,Bt.width,Bt.height,te,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,de,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,0,0,Bt.width,Bt.height,te,Vt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,de,Bt.width,Bt.height,0,te,Vt,Bt.data)}}}else{if(ct=T.mipmaps,re&&Be){ct.length>0&&Pt++;const vt=Yt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,de,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Xt[vt].width,Xt[vt].height,te,Vt,Xt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,de,Xt[vt].width,Xt[vt].height,0,te,Vt,Xt[vt].data);for(let zt=0;zt<ct.length;zt++){const se=ct[zt].image[vt].image;re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,0,0,se.width,se.height,te,Vt,se.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,de,se.width,se.height,0,te,Vt,se.data)}}else{re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,te,Vt,Xt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,de,te,Vt,Xt[vt]);for(let zt=0;zt<ct.length;zt++){const Bt=ct[zt];re?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,0,0,te,Vt,Bt.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,de,te,Vt,Bt.image[vt])}}}S(T)&&y(o.TEXTURE_CUBE_MAP),mt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function gt(U,T,tt,_t,yt,mt){const qt=f.convert(tt.format,tt.colorSpace),Ot=f.convert(tt.type),It=O(tt.internalFormat,qt,Ot,tt.colorSpace),pe=r.get(T),Et=r.get(tt);if(Et.__renderTarget=T,!pe.__hasExternalTextures){const Xt=Math.max(1,T.width>>mt),Qt=Math.max(1,T.height>>mt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,mt,It,Xt,Qt,T.depth,0,qt,Ot,null):i.texImage2D(yt,mt,It,Xt,Qt,0,qt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Kt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,yt,Et.__webglTexture,0,ae(T)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,yt,Et.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(U,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const _t=T.depthTexture,yt=_t&&_t.isDepthTexture?_t.type:null,mt=N(T.stencilBuffer,yt),qt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=ae(T);Kt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,mt,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,mt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,mt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,U)}else{const _t=T.textures;for(let yt=0;yt<_t.length;yt++){const mt=_t[yt],qt=f.convert(mt.format,mt.colorSpace),Ot=f.convert(mt.type),It=O(mt.internalFormat,qt,Ot,mt.colorSpace),pe=ae(T);tt&&Kt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,It,T.width,T.height):Kt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pe,It,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,It,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=r.get(T.depthTexture);_t.__renderTarget=T,(!_t.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ft(T.depthTexture,0);const yt=_t.__webglTexture,mt=ae(T);if(T.depthTexture.format===so)Kt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(T.depthTexture.format===fo)Kt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Nt(U){const T=r.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const _t=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",yt)};_t.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=_t}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");At(T.__webglFramebuffer,U)}else if(tt){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=o.createRenderbuffer(),ht(T.__webglDepthbuffer[_t],U,!1);else{const yt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ht(T.__webglDepthbuffer,U,!1);else{const _t=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,yt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(U,T,tt){const _t=r.get(U);T!==void 0&&gt(_t.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Nt(U)}function Tt(U){const T=U.texture,tt=r.get(U),_t=r.get(T);U.addEventListener("dispose",P);const yt=U.textures,mt=U.isWebGLCubeRenderTarget===!0,qt=yt.length>1;if(qt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=T.version,h.memory.textures++),mt){tt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Ot]=[];for(let It=0;It<T.mipmaps.length;It++)tt.__webglFramebuffer[Ot][It]=o.createFramebuffer()}else tt.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)tt.__webglFramebuffer[Ot]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Ot=0,It=yt.length;Ot<It;Ot++){const pe=r.get(yt[Ot]);pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Kt(U)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){const It=yt[Ot];tt.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Ot]);const pe=f.convert(It.format,It.colorSpace),Et=f.convert(It.type),Xt=O(It.internalFormat,pe,Et,It.colorSpace,U.isXRRenderTarget===!0),Qt=ae(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Xt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(tt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),ee(o.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)gt(tt.__webglFramebuffer[Ot][It],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,It);else gt(tt.__webglFramebuffer[Ot],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);S(T)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Ot=0,It=yt.length;Ot<It;Ot++){const pe=yt[Ot],Et=r.get(pe);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),ee(o.TEXTURE_2D,pe),gt(tt.__webglFramebuffer,U,pe,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,0),S(pe)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ot=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,_t.__webglTexture),ee(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)gt(tt.__webglFramebuffer[It],U,T,o.COLOR_ATTACHMENT0,Ot,It);else gt(tt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Ot,0);S(T)&&y(Ot),i.unbindTexture()}U.depthBuffer&&Nt(U)}function Ct(U){const T=U.textures;for(let tt=0,_t=T.length;tt<_t;tt++){const yt=T[tt];if(S(yt)){const mt=z(U),qt=r.get(yt).__webglTexture;i.bindTexture(mt,qt),y(mt),i.unbindTexture()}}}const Ue=[],B=[];function hn(U){if(U.samples>0){if(Kt(U)===!1){const T=U.textures,tt=U.width,_t=U.height;let yt=o.COLOR_BUFFER_BIT;const mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=r.get(U),Ot=T.length>1;if(Ot)for(let It=0;It<T.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[It]);const pe=r.get(T[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,pe,0)}o.blitFramebuffer(0,0,tt,_t,0,0,tt,_t,yt,o.NEAREST),p===!0&&(Ue.length=0,B.length=0,Ue.push(o.COLOR_ATTACHMENT0+It),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ue.push(mt),B.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,B)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ue))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let It=0;It<T.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,qt.__webglColorRenderbuffer[It]);const pe=r.get(T[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,pe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(U){return Math.min(u.maxSamples,U.samples)}function Kt(U){const T=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(U){const T=h.render.frame;_.get(U)!==T&&(_.set(U,T),U.update())}function ye(U,T){const tt=U.colorSpace,_t=U.format,yt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==ho&&tt!==ls&&(De.getTransfer(tt)===He?(_t!==Oi||yt!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function Yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(v.width=U.naturalWidth||U.width,v.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(v.width=U.displayWidth,v.height=U.displayHeight):(v.width=U.width,v.height=U.height),v}this.allocateTextureUnit=rt,this.resetTextureUnits=ut,this.setTexture2D=ft,this.setTexture2DArray=G,this.setTexture3D=lt,this.setTextureCube=Z,this.rebindTextures=Ft,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Kt}function GR(o,e){function i(r,u=ls){let f;const h=De.getTransfer(u);if(r===Aa)return o.UNSIGNED_BYTE;if(r===Lp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Op)return o.UNSIGNED_SHORT_5_5_5_1;if(r===dy)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===fy)return o.BYTE;if(r===hy)return o.SHORT;if(r===_l)return o.UNSIGNED_SHORT;if(r===Np)return o.INT;if(r===Ks)return o.UNSIGNED_INT;if(r===Ma)return o.FLOAT;if(r===vl)return o.HALF_FLOAT;if(r===py)return o.ALPHA;if(r===my)return o.RGB;if(r===Oi)return o.RGBA;if(r===gy)return o.LUMINANCE;if(r===_y)return o.LUMINANCE_ALPHA;if(r===so)return o.DEPTH_COMPONENT;if(r===fo)return o.DEPTH_STENCIL;if(r===vy)return o.RED;if(r===Pp)return o.RED_INTEGER;if(r===yy)return o.RG;if(r===zp)return o.RG_INTEGER;if(r===Ip)return o.RGBA_INTEGER;if(r===mc||r===gc||r===_c||r===vc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===gc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_c)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ep||r===np||r===ip||r===ap)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===ep)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===np)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ip)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ap)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sp||r===rp||r===op)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===sp||r===rp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lp||r===up||r===cp||r===fp||r===hp||r===dp||r===pp||r===mp||r===gp||r===_p||r===vp||r===yp||r===xp||r===Sp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_p)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===yc||r===Mp||r===Ep)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===yc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ep)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xy||r===Tp||r===bp||r===Ap)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===yc)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Tp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ap)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===co?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const VR={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){h=!0;for(const C of e.hand.values()){const S=i.getJointPose(C,r),y=this._getHandJoint(v,C);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const _=v.joints["index-finger-tip"],g=v.joints["thumb-tip"],x=_.position.distanceTo(g.position),M=.02,b=.005;v.inputState.pinching&&x>M+b?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&x<=M-b&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(VR)))}return d!==null&&(d.visible=u!==null),p!==null&&(p.visible=f!==null),v!==null&&(v.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Zs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const XR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kR=`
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

}`;class YR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const u=new kn,f=e.properties.get(u);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ds({vertexShader:XR,fragmentShader:kR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Jn(new wc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qR extends $s{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",p=1,v=null,_=null,g=null,x=null,M=null,b=null;const C=new YR,S=i.getContextAttributes();let y=null,z=null;const O=[],N=[],Q=new ce;let F=null;const P=new Ei;P.viewport=new an;const X=new Ei;X.viewport=new an;const D=[P,X],A=new hT;let H=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=O[w];return W===void 0&&(W=new Hd,O[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=O[w];return W===void 0&&(W=new Hd,O[w]=W),W.getGripSpace()},this.getHand=function(w){let W=O[w];return W===void 0&&(W=new Hd,O[w]=W),W.getHandSpace()};function rt(w){const W=N.indexOf(w.inputSource);if(W===-1)return;const gt=O[W];gt!==void 0&&(gt.update(w.inputSource,w.frame,v||h),gt.dispatchEvent({type:w.type,data:w.inputSource}))}function ot(){u.removeEventListener("select",rt),u.removeEventListener("selectstart",rt),u.removeEventListener("selectend",rt),u.removeEventListener("squeeze",rt),u.removeEventListener("squeezestart",rt),u.removeEventListener("squeezeend",rt),u.removeEventListener("end",ot),u.removeEventListener("inputsourceschange",ft);for(let w=0;w<O.length;w++){const W=N[w];W!==null&&(N[w]=null,O[w].disconnect(W))}H=null,ut=null,C.reset(),e.setRenderTarget(y),M=null,x=null,g=null,u=null,z=null,Ee.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(Q.width,Q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(w){v=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return g},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(y=e.getRenderTarget(),u.addEventListener("select",rt),u.addEventListener("selectstart",rt),u.addEventListener("selectend",rt),u.addEventListener("squeeze",rt),u.addEventListener("squeezestart",rt),u.addEventListener("squeezeend",rt),u.addEventListener("end",ot),u.addEventListener("inputsourceschange",ft),S.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(Q),u.enabledFeatures!==void 0&&u.enabledFeatures.includes("layers")){let gt=null,ht=null,At=null;S.depth&&(At=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=S.stencil?fo:so,ht=S.stencil?co:Ks);const Nt={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};g=new XRWebGLBinding(u,i),x=g.createProjectionLayer(Nt),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),z=new Qs(x.textureWidth,x.textureHeight,{format:Oi,type:Aa,depthTexture:new Oy(x.textureWidth,x.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,gt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),z=new Qs(M.framebufferWidth,M.framebufferHeight,{format:Oi,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}z.isXRRenderTarget=!0,this.setFoveation(p),v=null,h=await u.requestReferenceSpace(d),Ee.setContext(u),Ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function ft(w){for(let W=0;W<w.removed.length;W++){const gt=w.removed[W],ht=N.indexOf(gt);ht>=0&&(N[ht]=null,O[ht].disconnect(gt))}for(let W=0;W<w.added.length;W++){const gt=w.added[W];let ht=N.indexOf(gt);if(ht===-1){for(let Nt=0;Nt<O.length;Nt++)if(Nt>=N.length){N.push(gt),ht=Nt;break}else if(N[Nt]===null){N[Nt]=gt,ht=Nt;break}if(ht===-1)break}const At=O[ht];At&&At.connect(gt)}}const G=new nt,lt=new nt;function Z(w,W,gt){G.setFromMatrixPosition(W.matrixWorld),lt.setFromMatrixPosition(gt.matrixWorld);const ht=G.distanceTo(lt),At=W.projectionMatrix.elements,Nt=gt.projectionMatrix.elements,Ft=At[14]/(At[10]-1),Tt=At[14]/(At[10]+1),Ct=(At[9]+1)/At[5],Ue=(At[9]-1)/At[5],B=(At[8]-1)/At[0],hn=(Nt[8]+1)/Nt[0],ae=Ft*B,Kt=Ft*hn,wt=ht/(-B+hn),ye=wt*-B;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ye),w.translateZ(wt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),At[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Yt=Ft+wt,U=Tt+wt,T=ae-ye,tt=Kt+(ht-ye),_t=Ct*Tt/U*Yt,yt=Ue*Tt/U*Yt;w.projectionMatrix.makePerspective(T,tt,_t,yt,Yt,U),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function xt(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let W=w.near,gt=w.far;C.texture!==null&&(C.depthNear>0&&(W=C.depthNear),C.depthFar>0&&(gt=C.depthFar)),A.near=X.near=P.near=W,A.far=X.far=P.far=gt,(H!==A.near||ut!==A.far)&&(u.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,ut=A.far),P.layers.mask=w.layers.mask|2,X.layers.mask=w.layers.mask|4,A.layers.mask=P.layers.mask|X.layers.mask;const ht=w.parent,At=A.cameras;xt(A,ht);for(let Nt=0;Nt<At.length;Nt++)xt(At[Nt],ht);At.length===2?Z(A,P,X):A.projectionMatrix.copy(P.projectionMatrix),St(w,A,ht)};function St(w,W,gt){gt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(gt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Rp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(A)};let Gt=null;function ee(w,W){if(_=W.getViewerPose(v||h),b=W,_!==null){const gt=_.views;M!==null&&(e.setRenderTargetFramebuffer(z,M.framebuffer),e.setRenderTarget(z));let ht=!1;gt.length!==A.cameras.length&&(A.cameras.length=0,ht=!0);for(let Nt=0;Nt<gt.length;Nt++){const Ft=gt[Nt];let Tt=null;if(M!==null)Tt=M.getViewport(Ft);else{const Ue=g.getViewSubImage(x,Ft);Tt=Ue.viewport,Nt===0&&(e.setRenderTargetTextures(z,Ue.colorTexture,x.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(z))}let Ct=D[Nt];Ct===void 0&&(Ct=new Ei,Ct.layers.enable(Nt),Ct.viewport=new an,D[Nt]=Ct),Ct.matrix.fromArray(Ft.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(Ft.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Nt===0&&(A.matrix.copy(Ct.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ht===!0&&A.cameras.push(Ct)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")){const Nt=g.getDepthInformation(gt[0]);Nt&&Nt.isValid&&Nt.texture&&C.init(e,Nt,u.renderState)}}for(let gt=0;gt<O.length;gt++){const ht=N[gt],At=O[gt];ht!==null&&At!==void 0&&At.update(ht,W,v||h)}Gt&&Gt(w,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),b=null}const Ee=new Iy;Ee.setAnimationLoop(ee),this.setAnimationLoop=function(w){Gt=w},this.dispose=function(){}}}const Xs=new Zi,jR=new tn;function WR(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,Dy(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function u(S,y,z,O,N){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),g(S,y)):y.isMeshPhongMaterial?(f(S,y),_(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,N)):y.isMeshMatcapMaterial?(f(S,y),b(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),C(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,z,O):y.isSpriteMaterial?v(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ti&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ti&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const z=e.get(y),O=z.envMap,N=z.envMapRotation;O&&(S.envMap.value=O,Xs.copy(N),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),S.envMapRotation.value.setFromMatrix4(jR.makeRotationFromEuler(Xs)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,z,O){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*z,S.scale.value=O*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,z){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=z.texture,S.transmissionSamplerSize.value.set(z.width,z.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function C(S,y){const z=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(z.matrixWorld),S.nearDistance.value=z.shadow.camera.near,S.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function ZR(o,e,i,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(z,O){const N=O.program;r.uniformBlockBinding(z,N)}function v(z,O){let N=u[z.id];N===void 0&&(b(z),N=_(z),u[z.id]=N,z.addEventListener("dispose",S));const Q=O.program;r.updateUBOMapping(z,Q);const F=e.render.frame;f[z.id]!==F&&(x(z),f[z.id]=F)}function _(z){const O=g();z.__bindingPointIndex=O;const N=o.createBuffer(),Q=z.__size,F=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,Q,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,N),N}function g(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const O=u[z.id],N=z.uniforms,Q=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let F=0,P=N.length;F<P;F++){const X=Array.isArray(N[F])?N[F]:[N[F]];for(let D=0,A=X.length;D<A;D++){const H=X[D];if(M(H,F,D,Q)===!0){const ut=H.__offset,rt=Array.isArray(H.value)?H.value:[H.value];let ot=0;for(let ft=0;ft<rt.length;ft++){const G=rt[ft],lt=C(G);typeof G=="number"||typeof G=="boolean"?(H.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,ut+ot,H.__data)):G.isMatrix3?(H.__data[0]=G.elements[0],H.__data[1]=G.elements[1],H.__data[2]=G.elements[2],H.__data[3]=0,H.__data[4]=G.elements[3],H.__data[5]=G.elements[4],H.__data[6]=G.elements[5],H.__data[7]=0,H.__data[8]=G.elements[6],H.__data[9]=G.elements[7],H.__data[10]=G.elements[8],H.__data[11]=0):(G.toArray(H.__data,ot),ot+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ut,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,O,N,Q){const F=z.value,P=O+"_"+N;if(Q[P]===void 0)return typeof F=="number"||typeof F=="boolean"?Q[P]=F:Q[P]=F.clone(),!0;{const X=Q[P];if(typeof F=="number"||typeof F=="boolean"){if(X!==F)return Q[P]=F,!0}else if(X.equals(F)===!1)return X.copy(F),!0}return!1}function b(z){const O=z.uniforms;let N=0;const Q=16;for(let P=0,X=O.length;P<X;P++){const D=Array.isArray(O[P])?O[P]:[O[P]];for(let A=0,H=D.length;A<H;A++){const ut=D[A],rt=Array.isArray(ut.value)?ut.value:[ut.value];for(let ot=0,ft=rt.length;ot<ft;ot++){const G=rt[ot],lt=C(G),Z=N%Q,xt=Z%lt.boundary,St=Z+xt;N+=xt,St!==0&&Q-St<lt.storage&&(N+=Q-St),ut.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=N,N+=lt.storage}}}const F=N%Q;return F>0&&(N+=Q-F),z.__size=N,z.__cache={},this}function C(z){const O={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(O.boundary=4,O.storage=4):z.isVector2?(O.boundary=8,O.storage=8):z.isVector3||z.isColor?(O.boundary=16,O.storage=12):z.isVector4?(O.boundary=16,O.storage=16):z.isMatrix3?(O.boundary=48,O.storage=48):z.isMatrix4?(O.boundary=64,O.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),O}function S(z){const O=z.target;O.removeEventListener("dispose",S);const N=h.indexOf(O.__bindingPointIndex);h.splice(N,1),o.deleteBuffer(u[O.id]),delete u[O.id],delete f[O.id]}function y(){for(const z in u)o.deleteBuffer(u[z]);h=[],u={},f={}}return{bind:p,update:v,dispose:y}}class KR{constructor(e={}){const{canvas:i=wE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),C=new Int32Array(4);let S=null,y=null;const z=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=cs,this.toneMappingExposure=1;const N=this;let Q=!1,F=0,P=0,X=null,D=-1,A=null;const H=new an,ut=new an;let rt=null;const ot=new Ae(0);let ft=0,G=i.width,lt=i.height,Z=1,xt=null,St=null;const Gt=new an(0,0,G,lt),ee=new an(0,0,G,lt);let Ee=!1;const w=new Gp;let W=!1,gt=!1;this.transmissionResolutionScale=1;const ht=new tn,At=new tn,Nt=new nt,Ft=new an,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Ue(){return X===null?Z:1}let B=r;function hn(R,j){return i.getContext(R,j)}try{const R={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Dp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),B===null){const j="webgl2";if(B=hn(j,R),B===null)throw hn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,Kt,wt,ye,Yt,U,T,tt,_t,yt,mt,qt,Ot,It,pe,Et,Xt,Qt,te,Vt,de,re,Be,V;function Pt(){ae=new sA(B),ae.init(),re=new GR(B,ae),Kt=new $1(B,ae,e,re),wt=new FR(B,ae),Kt.reverseDepthBuffer&&x&&wt.buffers.depth.setReversed(!0),ye=new lA(B),Yt=new AR,U=new HR(B,ae,wt,Yt,Kt,re,ye),T=new eA(N),tt=new aA(N),_t=new mT(B),Be=new Q1(B,_t),yt=new rA(B,_t,ye,Be),mt=new cA(B,yt,_t,ye),te=new uA(B,Kt,U),Et=new tA(Yt),qt=new bR(N,T,tt,ae,Kt,Be,Et),Ot=new WR(N,Yt),It=new CR,pe=new OR(ae),Qt=new K1(N,T,tt,wt,mt,M,p),Xt=new IR(N,mt,Kt),V=new ZR(B,ye,Kt,wt),Vt=new J1(B,ae,ye),de=new oA(B,ae,ye),ye.programs=qt.programs,N.capabilities=Kt,N.extensions=ae,N.properties=Yt,N.renderLists=It,N.shadowMap=Xt,N.state=wt,N.info=ye}Pt();const ct=new qR(N,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(G,lt,!1))},this.getSize=function(R){return R.set(G,lt)},this.setSize=function(R,j,at=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,lt=j,i.width=Math.floor(R*Z),i.height=Math.floor(j*Z),at===!0&&(i.style.width=R+"px",i.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(G*Z,lt*Z).floor()},this.setDrawingBufferSize=function(R,j,at){G=R,lt=j,Z=at,i.width=Math.floor(R*at),i.height=Math.floor(j*at),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,j,at,st){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,j,at,st),wt.viewport(H.copy(Gt).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,j,at,st){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,j,at,st),wt.scissor(ut.copy(ee).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){wt.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(R=!0,j=!0,at=!0){let st=0;if(R){let K=!1;if(X!==null){const Mt=X.texture.format;K=Mt===Ip||Mt===zp||Mt===Pp}if(K){const Mt=X.texture.type,Rt=Mt===Aa||Mt===Ks||Mt===_l||Mt===co||Mt===Lp||Mt===Op,bt=Qt.getClearColor(),Ut=Qt.getClearAlpha(),Jt=bt.r,ne=bt.g,Zt=bt.b;Rt?(b[0]=Jt,b[1]=ne,b[2]=Zt,b[3]=Ut,B.clearBufferuiv(B.COLOR,0,b)):(C[0]=Jt,C[1]=ne,C[2]=Zt,C[3]=Ut,B.clearBufferiv(B.COLOR,0,C))}else st|=B.COLOR_BUFFER_BIT}j&&(st|=B.DEPTH_BUFFER_BIT),at&&(st|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Qt.dispose(),It.dispose(),pe.dispose(),Yt.dispose(),T.dispose(),tt.dispose(),mt.dispose(),Be.dispose(),V.dispose(),qt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",On),ct.removeEventListener("sessionend",Sl),Qi.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const R=ye.autoReset,j=Xt.enabled,at=Xt.autoUpdate,st=Xt.needsUpdate,K=Xt.type;Pt(),ye.autoReset=R,Xt.enabled=j,Xt.autoUpdate=at,Xt.needsUpdate=st,Xt.type=K}function Bt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){const j=R.target;j.removeEventListener("dispose",se),Ke(j)}function Ke(R){vn(R),Yt.remove(R)}function vn(R){const j=Yt.get(R).programs;j!==void 0&&(j.forEach(function(at){qt.releaseProgram(at)}),R.isShaderMaterial&&qt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,at,st,K,Mt){j===null&&(j=Tt);const Rt=K.isMesh&&K.matrixWorld.determinant()<0,bt=Uc(R,j,at,st,K);wt.setMaterial(st,Rt);let Ut=at.index,Jt=1;if(st.wireframe===!0){if(Ut=yt.getWireframeAttribute(at),Ut===void 0)return;Jt=2}const ne=at.drawRange,Zt=at.attributes.position;let be=ne.start*Jt,Ce=(ne.start+ne.count)*Jt;Mt!==null&&(be=Math.max(be,Mt.start*Jt),Ce=Math.min(Ce,(Mt.start+Mt.count)*Jt)),Ut!==null?(be=Math.max(be,0),Ce=Math.min(Ce,Ut.count)):Zt!=null&&(be=Math.max(be,0),Ce=Math.min(Ce,Zt.count));const Ye=Ce-be;if(Ye<0||Ye===1/0)return;Be.setup(K,st,bt,at,Ut);let Ve,me=Vt;if(Ut!==null&&(Ve=_t.get(Ut),me=de,me.setIndex(Ve)),K.isMesh)st.wireframe===!0?(wt.setLineWidth(st.wireframeLinewidth*Ue()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(K.isLine){let jt=st.linewidth;jt===void 0&&(jt=1),wt.setLineWidth(jt*Ue()),K.isLineSegments?me.setMode(B.LINES):K.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else K.isPoints?me.setMode(B.POINTS):K.isSprite&&me.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)me.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,Qe=K._multiDrawCounts,xe=K._multiDrawCount,xn=Ut?_t.get(Ut).bytesPerElement:1,Ze=Yt.get(st).currentProgram.getUniforms();for(let Pn=0;Pn<xe;Pn++)Ze.setValue(B,"_gl_DrawID",Pn),me.render(jt[Pn]/xn,Qe[Pn])}else if(K.isInstancedMesh)me.renderInstances(be,Ye,K.count);else if(at.isInstancedBufferGeometry){const jt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Qe=Math.min(at.instanceCount,jt);me.renderInstances(be,Ye,Qe)}else me.render(be,Ye)};function Te(R,j,at){R.transparent===!0&&R.side===Sa&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,$i(R,j,at),R.side=hs,R.needsUpdate=!0,$i(R,j,at),R.side=Sa):$i(R,j,at)}this.compile=function(R,j,at=null){at===null&&(at=R),y=pe.get(at),y.init(j),O.push(y),at.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),R!==at&&R.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();const st=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){const bt=Mt[Rt];Te(bt,at,K),st.add(bt)}else Te(Mt,at,K),st.add(Mt)}),O.pop(),y=null,st},this.compileAsync=function(R,j,at=null){const st=this.compile(R,j,at);return new Promise(K=>{function Mt(){if(st.forEach(function(Rt){Yt.get(Rt).currentProgram.isReady()&&st.delete(Rt)}),st.size===0){K(R);return}setTimeout(Mt,10)}ae.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let We=null;function yn(R){We&&We(R)}function On(){Qi.stop()}function Sl(){Qi.start()}const Qi=new Iy;Qi.setAnimationLoop(yn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){We=R,ct.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},ct.addEventListener("sessionstart",On),ct.addEventListener("sessionend",Sl),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(j),j=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,j,X),y=pe.get(R,O.length),y.init(j),O.push(y),At.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),w.setFromProjectionMatrix(At),gt=this.localClippingEnabled,W=Et.init(this.clippingPlanes,gt),S=It.get(R,z.length),S.init(),z.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Mt=N.xr.getDepthSensingMesh();Mt!==null&&_o(Mt,j,-1/0,N.sortObjects)}_o(R,j,0,N.sortObjects),S.finish(),N.sortObjects===!0&&S.sort(xt,St),Ct=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ct&&Qt.addToRenderList(S,R),this.info.render.frame++,W===!0&&Et.beginShadows();const at=y.state.shadowsArray;Xt.render(at,R,j),W===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,K=S.transmissive;if(y.setupLights(),j.isArrayCamera){const Mt=j.cameras;if(K.length>0)for(let Rt=0,bt=Mt.length;Rt<bt;Rt++){const Ut=Mt[Rt];ms(st,K,R,Ut)}Ct&&Qt.render(R);for(let Rt=0,bt=Mt.length;Rt<bt;Rt++){const Ut=Mt[Rt];ps(S,R,Ut,Ut.viewport)}}else K.length>0&&ms(st,K,R,j),Ct&&Qt.render(R),ps(S,R,j);X!==null&&P===0&&(U.updateMultisampleRenderTarget(X),U.updateRenderTargetMipmap(X)),R.isScene===!0&&R.onAfterRender(N,R,j),Be.resetDefaultState(),D=-1,A=null,O.pop(),O.length>0?(y=O[O.length-1],W===!0&&Et.setGlobalState(N.clippingPlanes,y.state.camera)):y=null,z.pop(),z.length>0?S=z[z.length-1]:S=null};function _o(R,j,at,st){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){st&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(At);const Rt=mt.update(R),bt=R.material;bt.visible&&S.push(R,Rt,bt,at,Ft.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const Rt=mt.update(R),bt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ft.copy(Rt.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(At)),Array.isArray(bt)){const Ut=Rt.groups;for(let Jt=0,ne=Ut.length;Jt<ne;Jt++){const Zt=Ut[Jt],be=bt[Zt.materialIndex];be&&be.visible&&S.push(R,Rt,be,at,Ft.z,Zt)}}else bt.visible&&S.push(R,Rt,bt,at,Ft.z,null)}}const Mt=R.children;for(let Rt=0,bt=Mt.length;Rt<bt;Rt++)_o(Mt[Rt],j,at,st)}function ps(R,j,at,st){const K=R.opaque,Mt=R.transmissive,Rt=R.transparent;y.setupLightsView(at),W===!0&&Et.setGlobalState(N.clippingPlanes,at),st&&wt.viewport(H.copy(st)),K.length>0&&Ji(K,j,at),Mt.length>0&&Ji(Mt,j,at),Rt.length>0&&Ji(Rt,j,at),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ms(R,j,at,st){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[st.id]===void 0&&(y.state.transmissionRenderTarget[st.id]=new Qs(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?vl:Aa,minFilter:Ws,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Mt=y.state.transmissionRenderTarget[st.id],Rt=st.viewport||H;Mt.setSize(Rt.z*N.transmissionResolutionScale,Rt.w*N.transmissionResolutionScale);const bt=N.getRenderTarget();N.setRenderTarget(Mt),N.getClearColor(ot),ft=N.getClearAlpha(),ft<1&&N.setClearColor(16777215,.5),N.clear(),Ct&&Qt.render(at);const Ut=N.toneMapping;N.toneMapping=cs;const Jt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),y.setupLightsView(st),W===!0&&Et.setGlobalState(N.clippingPlanes,st),Ji(R,at,st),U.updateMultisampleRenderTarget(Mt),U.updateRenderTargetMipmap(Mt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Zt=0,be=j.length;Zt<be;Zt++){const Ce=j[Zt],Ye=Ce.object,Ve=Ce.geometry,me=Ce.material,jt=Ce.group;if(me.side===Sa&&Ye.layers.test(st.layers)){const Qe=me.side;me.side=ti,me.needsUpdate=!0,Pi(Ye,at,st,Ve,me,jt),me.side=Qe,me.needsUpdate=!0,ne=!0}}ne===!0&&(U.updateMultisampleRenderTarget(Mt),U.updateRenderTargetMipmap(Mt))}N.setRenderTarget(bt),N.setClearColor(ot,ft),Jt!==void 0&&(st.viewport=Jt),N.toneMapping=Ut}function Ji(R,j,at){const st=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Mt=R.length;K<Mt;K++){const Rt=R[K],bt=Rt.object,Ut=Rt.geometry,Jt=st===null?Rt.material:st,ne=Rt.group;bt.layers.test(at.layers)&&Pi(bt,j,at,Ut,Jt,ne)}}function Pi(R,j,at,st,K,Mt){R.onBeforeRender(N,j,at,st,K,Mt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(N,j,at,st,R,Mt),K.transparent===!0&&K.side===Sa&&K.forceSinglePass===!1?(K.side=ti,K.needsUpdate=!0,N.renderBufferDirect(at,j,st,K,R,Mt),K.side=hs,K.needsUpdate=!0,N.renderBufferDirect(at,j,st,K,R,Mt),K.side=Sa):N.renderBufferDirect(at,j,st,K,R,Mt),R.onAfterRender(N,j,at,st,K,Mt)}function $i(R,j,at){j.isScene!==!0&&(j=Tt);const st=Yt.get(R),K=y.state.lights,Mt=y.state.shadowsArray,Rt=K.state.version,bt=qt.getParameters(R,K.state,Mt,j,at),Ut=qt.getProgramCacheKey(bt);let Jt=st.programs;st.environment=R.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(R.isMeshStandardMaterial?tt:T).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",se),Jt=new Map,st.programs=Jt);let ne=Jt.get(Ut);if(ne!==void 0){if(st.currentProgram===ne&&st.lightsStateVersion===Rt)return vo(R,bt),ne}else bt.uniforms=qt.getUniforms(R),R.onBeforeCompile(bt,N),ne=qt.acquireProgram(bt,Ut),Jt.set(Ut,ne),st.uniforms=bt.uniforms;const Zt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Et.uniform),vo(R,bt),st.needsLights=yo(R),st.lightsStateVersion=Rt,st.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.directionalShadowMap.value=K.state.directionalShadowMap,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotShadowMap.value=K.state.spotShadowMap,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMap.value=K.state.pointShadowMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=ne,st.uniformsList=null,ne}function Ra(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Sc.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function vo(R,j){const at=Yt.get(R);at.outputColorSpace=j.outputColorSpace,at.batching=j.batching,at.batchingColor=j.batchingColor,at.instancing=j.instancing,at.instancingColor=j.instancingColor,at.instancingMorph=j.instancingMorph,at.skinning=j.skinning,at.morphTargets=j.morphTargets,at.morphNormals=j.morphNormals,at.morphColors=j.morphColors,at.morphTargetsCount=j.morphTargetsCount,at.numClippingPlanes=j.numClippingPlanes,at.numIntersection=j.numClipIntersection,at.vertexAlphas=j.vertexAlphas,at.vertexTangents=j.vertexTangents,at.toneMapping=j.toneMapping}function Uc(R,j,at,st,K){j.isScene!==!0&&(j=Tt),U.resetTextureUnits();const Mt=j.fog,Rt=st.isMeshStandardMaterial?j.environment:null,bt=X===null?N.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ho,Ut=(st.isMeshStandardMaterial?tt:T).get(st.envMap||Rt),Jt=st.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ne=!!at.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Zt=!!at.morphAttributes.position,be=!!at.morphAttributes.normal,Ce=!!at.morphAttributes.color;let Ye=cs;st.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ye=N.toneMapping);const Ve=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,me=Ve!==void 0?Ve.length:0,jt=Yt.get(st),Qe=y.state.lights;if(W===!0&&(gt===!0||R!==A)){const An=R===A&&st.id===D;Et.setState(st,R,An)}let xe=!1;st.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Qe.state.version||jt.outputColorSpace!==bt||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==Ut||st.fog===!0&&jt.fog!==Mt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Et.numPlanes||jt.numIntersection!==Et.numIntersection)||jt.vertexAlphas!==Jt||jt.vertexTangents!==ne||jt.morphTargets!==Zt||jt.morphNormals!==be||jt.morphColors!==Ce||jt.toneMapping!==Ye||jt.morphTargetsCount!==me)&&(xe=!0):(xe=!0,jt.__version=st.version);let xn=jt.currentProgram;xe===!0&&(xn=$i(st,j,K));let Ze=!1,Pn=!1,Ca=!1;const Xe=xn.getUniforms(),rn=jt.uniforms;if(wt.useProgram(xn.program)&&(Ze=!0,Pn=!0,Ca=!0),st.id!==D&&(D=st.id,Pn=!0),Ze||A!==R){wt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),UE(ht),NE(ht),Xe.setValue(B,"projectionMatrix",ht)):Xe.setValue(B,"projectionMatrix",R.projectionMatrix),Xe.setValue(B,"viewMatrix",R.matrixWorldInverse);const Rn=Xe.map.cameraPosition;Rn!==void 0&&Rn.setValue(B,Nt.setFromMatrixPosition(R.matrixWorld)),Kt.logarithmicDepthBuffer&&Xe.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Xe.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,Pn=!0,Ca=!0)}if(K.isSkinnedMesh){Xe.setOptional(B,K,"bindMatrix"),Xe.setOptional(B,K,"bindMatrixInverse");const An=K.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Xe.setValue(B,"boneTexture",An.boneTexture,U))}K.isBatchedMesh&&(Xe.setOptional(B,K,"batchingTexture"),Xe.setValue(B,"batchingTexture",K._matricesTexture,U),Xe.setOptional(B,K,"batchingIdTexture"),Xe.setValue(B,"batchingIdTexture",K._indirectTexture,U),Xe.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Xe.setValue(B,"batchingColorTexture",K._colorsTexture,U));const dn=at.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&te.update(K,at,xn),(Pn||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,Xe.setValue(B,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(rn.envMap.value=Ut,rn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(rn.envMapIntensity.value=j.environmentIntensity),Pn&&(Xe.setValue(B,"toneMappingExposure",N.toneMappingExposure),jt.needsLights&&Ml(rn,Ca),Mt&&st.fog===!0&&Ot.refreshFogUniforms(rn,Mt),Ot.refreshMaterialUniforms(rn,st,Z,lt,y.state.transmissionRenderTarget[R.id]),Sc.upload(B,Ra(jt),rn,U)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Sc.upload(B,Ra(jt),rn,U),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Xe.setValue(B,"center",K.center),Xe.setValue(B,"modelViewMatrix",K.modelViewMatrix),Xe.setValue(B,"normalMatrix",K.normalMatrix),Xe.setValue(B,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const An=st.uniformsGroups;for(let Rn=0,tr=An.length;Rn<tr;Rn++){const ta=An[Rn];V.update(ta,xn),V.bind(ta,xn)}}return xn}function Ml(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function yo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,j,at){Yt.get(R.texture).__webglTexture=j,Yt.get(R.depthTexture).__webglTexture=at;const st=Yt.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=at===void 0,st.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){const at=Yt.get(R);at.__webglFramebuffer=j,at.__useDefaultFramebuffer=j===void 0};const gs=B.createFramebuffer();this.setRenderTarget=function(R,j=0,at=0){X=R,F=j,P=at;let st=!0,K=null,Mt=!1,Rt=!1;if(R){const Ut=Yt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(B.FRAMEBUFFER,null),st=!1;else if(Ut.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Ut.__hasExternalTextures)U.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Zt=R.depthTexture;if(Ut.__boundDepthTexture!==Zt){if(Zt!==null&&Yt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Rt=!0);const ne=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[j])?K=ne[j][at]:K=ne[j],Mt=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?K=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[at]:K=ne,H.copy(R.viewport),ut.copy(R.scissor),rt=R.scissorTest}else H.copy(Gt).multiplyScalar(Z).floor(),ut.copy(ee).multiplyScalar(Z).floor(),rt=Ee;if(at!==0&&(K=gs),wt.bindFramebuffer(B.FRAMEBUFFER,K)&&st&&wt.drawBuffers(R,K),wt.viewport(H),wt.scissor(ut),wt.setScissorTest(rt),Mt){const Ut=Yt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ut.__webglTexture,at)}else if(Rt){const Ut=Yt.get(R.texture),Jt=j;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.__webglTexture,at,Jt)}else if(R!==null&&at!==0){const Ut=Yt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ut.__webglTexture,at)}D=-1},this.readRenderTargetPixels=function(R,j,at,st,K,Mt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){wt.bindFramebuffer(B.FRAMEBUFFER,bt);try{const Ut=R.texture,Jt=Ut.format,ne=Ut.type;if(!Kt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-st&&at>=0&&at<=R.height-K&&B.readPixels(j,at,st,K,re.convert(Jt),re.convert(ne),Mt)}finally{const Ut=X!==null?Yt.get(X).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,j,at,st,K,Mt,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){const Ut=R.texture,Jt=Ut.format,ne=Ut.type;if(!Kt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-st&&at>=0&&at<=R.height-K){wt.bindFramebuffer(B.FRAMEBUFFER,bt);const Zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),B.readPixels(j,at,st,K,re.convert(Jt),re.convert(ne),0);const be=X!==null?Yt.get(X).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,be);const Ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await DE(B,Ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.deleteBuffer(Zt),B.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,at=0){R.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);const st=Math.pow(2,-at),K=Math.floor(R.image.width*st),Mt=Math.floor(R.image.height*st),Rt=j!==null?j.x:0,bt=j!==null?j.y:0;U.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,at,0,0,Rt,bt,K,Mt),wt.unbindTexture()};const Nc=B.createFramebuffer(),El=B.createFramebuffer();this.copyTextureToTexture=function(R,j,at=null,st=null,K=0,Mt=null){R.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],j=arguments[2],Mt=arguments[3]||0,at=null),Mt===null&&(K!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=K,K=0):Mt=0);let Rt,bt,Ut,Jt,ne,Zt,be,Ce,Ye;const Ve=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(at!==null)Rt=at.max.x-at.min.x,bt=at.max.y-at.min.y,Ut=at.isBox3?at.max.z-at.min.z:1,Jt=at.min.x,ne=at.min.y,Zt=at.isBox3?at.min.z:0;else{const dn=Math.pow(2,-K);Rt=Math.floor(Ve.width*dn),bt=Math.floor(Ve.height*dn),R.isDataArrayTexture?Ut=Ve.depth:R.isData3DTexture?Ut=Math.floor(Ve.depth*dn):Ut=1,Jt=0,ne=0,Zt=0}st!==null?(be=st.x,Ce=st.y,Ye=st.z):(be=0,Ce=0,Ye=0);const me=re.convert(j.format),jt=re.convert(j.type);let Qe;j.isData3DTexture?(U.setTexture3D(j,0),Qe=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(U.setTexture2DArray(j,0),Qe=B.TEXTURE_2D_ARRAY):(U.setTexture2D(j,0),Qe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);const xe=B.getParameter(B.UNPACK_ROW_LENGTH),xn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ze=B.getParameter(B.UNPACK_SKIP_PIXELS),Pn=B.getParameter(B.UNPACK_SKIP_ROWS),Ca=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ve.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ve.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ne),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Zt);const Xe=R.isDataArrayTexture||R.isData3DTexture,rn=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const dn=Yt.get(R),An=Yt.get(j),Rn=Yt.get(dn.__renderTarget),tr=Yt.get(An.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let ta=0;ta<Ut;ta++)Xe&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,K,Zt+ta),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Yt.get(j).__webglTexture,Mt,Ye+ta)),B.blitFramebuffer(Jt,ne,Rt,bt,be,Ce,Rt,bt,B.DEPTH_BUFFER_BIT,B.NEAREST);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Yt.has(R)){const dn=Yt.get(R),An=Yt.get(j);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Nc),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,El);for(let Rn=0;Rn<Ut;Rn++)Xe?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,K,Zt+Rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,K),rn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,An.__webglTexture,Mt,Ye+Rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,An.__webglTexture,Mt),K!==0?B.blitFramebuffer(Jt,ne,Rt,bt,be,Ce,Rt,bt,B.COLOR_BUFFER_BIT,B.NEAREST):rn?B.copyTexSubImage3D(Qe,Mt,be,Ce,Ye+Rn,Jt,ne,Rt,bt):B.copyTexSubImage2D(Qe,Mt,be,Ce,Jt,ne,Rt,bt);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else rn?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Qe,Mt,be,Ce,Ye,Rt,bt,Ut,me,jt,Ve.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(Qe,Mt,be,Ce,Ye,Rt,bt,Ut,me,Ve.data):B.texSubImage3D(Qe,Mt,be,Ce,Ye,Rt,bt,Ut,me,jt,Ve):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,be,Ce,Rt,bt,me,jt,Ve.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,be,Ce,Ve.width,Ve.height,me,Ve.data):B.texSubImage2D(B.TEXTURE_2D,Mt,be,Ce,Rt,bt,me,jt,Ve);B.pixelStorei(B.UNPACK_ROW_LENGTH,xe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ze),B.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ca),Mt===0&&j.generateMipmaps&&B.generateMipmap(Qe),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,j,at=null,st=null,K=0){return R.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,st=arguments[1]||null,R=arguments[2],j=arguments[3],K=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,at,st,K)},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){F=0,P=0,X=null,wt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}const ry={type:"change"},Xp={type:"start"},Vy={type:"end"},pc=new Bp,oy=new os,QR=Math.cos(70*CE.DEG2RAD),mn=new nt,Qn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gd=1e-6;class JR extends dT{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:io.ROTATE,MIDDLE:io.DOLLY,RIGHT:io.PAN},this.touches={ONE:eo.ROTATE,TWO:eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Js,this._lastTargetPosition=new nt,this._quat=new Js().setFromUnitVectors(e.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new O0,this._sphericalDelta=new O0,this._scale=1,this._panOffset=new nt,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new nt,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tC.bind(this),this._onPointerDown=$R.bind(this),this._onPointerUp=eC.bind(this),this._onContextMenu=lC.bind(this),this._onMouseWheel=aC.bind(this),this._onKeyDown=sC.bind(this),this._onTouchStart=rC.bind(this),this._onTouchMove=oC.bind(this),this._onMouseDown=nC.bind(this),this._onMouseMove=iC.bind(this),this._interceptControlDown=uC.bind(this),this._interceptControlUp=cC.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ry),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(r)&&isFinite(u)&&(r<-Math.PI?r+=Qn:r>Math.PI&&(r-=Qn),u<-Math.PI?u+=Qn:u>Math.PI&&(u-=Qn),r<=u?this._spherical.theta=Math.max(r,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+u)/2?Math.max(r,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const v=new nt(this._mouse.x,this._mouse.y,0);v.unproject(this.object),this.object.position.sub(v).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(pc.origin.copy(this.object.position),pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pc.direction))<QR?this.object.lookAt(this.target):(oy.setFromNormalAndCoplanarPoint(this.object.up,this.target),pc.intersectPlane(oy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gd||this._lastTargetPosition.distanceToSquared(this.target)>Gd?(this.dispatchEvent(ry),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qn/60*this.autoRotateSpeed*e:Qn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;mn.copy(u).sub(this.target);let f=mn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),u=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(r,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(r,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),u=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(r,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ce,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function $R(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function tC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function eC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vy),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function nC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case io.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case io.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case io.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Xp)}function iC(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function aC(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(Xp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Vy))}function sC(o){this.enabled!==!1&&this._handleKeyDown(o)}function rC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case eo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case eo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Xp)}function oC(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function lC(o){this.enabled!==!1&&o.preventDefault()}function uC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ly={grass_block:"#5d9b47",dirt:"#866043",stone:"#7d7d7d",cobblestone:"#6b6b6b",oak_log:"#6d5533",oak_planks:"#a2824e",oak_leaves:"#4a7a34",sand:"#dbd3a0",water:"#2b58de",lava:"#d9571c",iron_ore:"#8c7d72",coal_ore:"#505050",diamond_ore:"#4aedd9",chest:"#a87832",crafting_table:"#9b6d3c",furnace:"#666666",glass:"#bfe6ff"};function fC(o){if(ly[o])return ly[o];let e=0;for(let f=0;f<o.length;f++)e=e*31+o.charCodeAt(f)|0;const i=80+Math.abs(e)%130,r=80+Math.abs(e>>4)%130,u=80+Math.abs(e>>8)%130;return`rgb(${i},${r},${u})`}async function hC(){try{const o=await fetch("/assets/manifest.json");if(!o.ok)return{hasAssets:!1,blockMap:new Map,atlasTexture:null};const e=await o.json(),i=e.blocks||[],r=32,u=16,f=Math.max(1,Math.ceil(i.length/r)),h=document.createElement("canvas");h.width=r*u,h.height=f*u;const d=h.getContext("2d"),p=new Map;await Promise.all(i.slice(0,512).map((_,g)=>new Promise(x=>{const M=new Image;M.onload=()=>{const b=g%r*u,C=Math.floor(g/r)*u;d.drawImage(M,0,0,u,u,b,C,u,u),p.set(_,{u0:b/h.width,v0:1-(C+u)/h.height,u1:(b+u)/h.width,v1:1-C/h.height}),x()},M.onerror=()=>x(),M.src=`/assets/minecraft/textures/block/${_}.png`})));const v=new sT(h);return v.magFilter=hi,v.minFilter=hi,v.colorSpace=fi,{hasAssets:!0,blockMap:p,atlasTexture:v,manifest:e}}catch{return{hasAssets:!1,blockMap:new Map,atlasTexture:null}}}function dC({state:o}){const e=Le.useRef(null),[i,r]=Le.useState("third"),u=Le.useRef("third"),f=Le.useRef(o);return Le.useEffect(()=>{u.current=i},[i]),Le.useEffect(()=>{f.current=o},[o]),Le.useEffect(()=>{const h=e.current;if(!h)return;const d=new eT;d.background=new Ae("#78a7ff"),d.fog=new Hp("#78a7ff",28,72);const p=new Ei(75,h.clientWidth/Math.max(1,h.clientHeight),.1,150);p.position.set(12,75,12);const v=new KR({antialias:!1});v.setSize(h.clientWidth,h.clientHeight),v.setPixelRatio(Math.min(window.devicePixelRatio,2)),h.appendChild(v.domElement);const _=new JR(p,v.domElement);_.enableDamping=!0;const g=new lT("#ffffff","#444444",1.1);d.add(g);const x=new fT("#fff8e7",.8);x.position.set(20,40,15),d.add(x);const M=new Zs,b=new Jn(new Ta(.6,1.4,.3),new cc({color:"#38bdf8"}));b.position.y=.7;const C=new Jn(new Ta(.5,.5,.5),new cc({color:"#facc15"}));C.position.y=1.65,M.add(b,C),d.add(M);const S=new Zs;d.add(S);let y=null,z=null,O=new Zs;d.add(O);const N=new Worker(new URL("/assets/ChunkMesher.worker-CQ7RAT7h.js",import.meta.url),{type:"module"});N.onmessage=D=>{const{posArr:A,normArr:H,colArr:ut,idxArr:rt}=D.data;z&&(z.geometry.dispose(),d.remove(z));const ot=new Ki;ot.setAttribute("position",new $n(A,3)),ot.setAttribute("normal",new $n(H,3)),ot.setAttribute("color",new $n(ut,3)),ot.setIndex(new $n(rt,1));const ft=new cc({vertexColors:!0});z=new Jn(ot,ft),d.add(z)},hC();const Q=setInterval(()=>{var H;const D=(H=f.current)==null?void 0:H.worldBlocks;if(!D||D.length===0)return;const A={};for(const ut of D)A[ut.name]||(A[ut.name]=fC(ut.name));N.postMessage({blocks:D,colors:A})},800);let F=0;const P=()=>{var ut,rt;F=requestAnimationFrame(P);const D=f.current,A=D==null?void 0:D.snapshot;if(A!=null&&A.connected&&A.position){const{x:ot,y:ft,z:G}=A.position;if(M.position.set(ot,ft,G),M.rotation.y=A.yaw||0,u.current==="first"){M.visible=!1,_.enabled=!1,p.position.set(ot,ft+1.62,G);const lt=A.yaw||0,Z=A.pitch||0,xt=ot-Math.sin(lt)*Math.cos(Z),St=ft+1.62+Math.sin(Z),Gt=G-Math.cos(lt)*Math.cos(Z);p.lookAt(xt,St,Gt)}else M.visible=!0,_.enabled=!0,_.target.set(ot,ft+1,G),_.update()}for(;S.children.length>0;)(ut=S.children.pop().geometry)==null||ut.dispose();for(const ot of(A==null?void 0:A.nearbyEntities)||[]){const ft=new Jn(new Ta(.6,ot.isHostile?1.8:.9,.6),new cc({color:ot.isHostile?"#ef4444":"#22c55e"}));ft.position.set(ot.position.x,ot.position.y+.6,ot.position.z),S.add(ft)}y&&(y.geometry.dispose(),d.remove(y),y=null);const H=(D==null?void 0:D.currentPath)||[];if(H.length>1){const ot=H.map(G=>new nt(G.x+.5,G.y+.15,G.z+.5)),ft=new Ki().setFromPoints(ot);y=new aT(ft,new Ly({color:"#38bdf8"})),d.add(y)}for(;O.children.length>0;)(rt=O.children.pop().geometry)==null||rt.dispose();for(const ot of(D==null?void 0:D.ghostBlocks)||[]){const ft=new Jn(new Ta(.95,.95,.95),new Fp({color:"#38bdf8",transparent:!0,opacity:.35,wireframe:!1}));ft.position.set(ot.x+.5,ot.y+.5,ot.z+.5),O.add(ft)}v.render(d,p)};P();const X=()=>{h&&(p.aspect=h.clientWidth/Math.max(1,h.clientHeight),p.updateProjectionMatrix(),v.setSize(h.clientWidth,h.clientHeight))};return window.addEventListener("resize",X),()=>{cancelAnimationFrame(F),clearInterval(Q),window.removeEventListener("resize",X),N.terminate(),v.dispose(),v.domElement.parentNode===h&&h.removeChild(v.domElement)}},[]),it.jsxs("div",{className:"panel",style:{position:"relative",height:360,padding:0,overflow:"hidden"},children:[it.jsxs("div",{style:{position:"absolute",top:8,left:8,zIndex:10,display:"flex",gap:6},children:[it.jsx("button",{className:`btn ${i==="third"?"primary":""}`,onClick:()=>r("third"),children:"3rd Person / Orbit"}),it.jsx("button",{className:`btn ${i==="first"?"primary":""}`,onClick:()=>r("first"),children:"1st Person"})]}),it.jsx("div",{ref:e,style:{width:"100%",height:"100%",minHeight:240}})]})}function pC(){var F;const{state:o,wsConnected:e,sendCommand:i}=LM(),r=!!((F=o==null?void 0:o.snapshot)!=null&&F.connected),[u,f]=Le.useState("localhost"),[h,d]=Le.useState("25565"),[p,v]=Le.useState("26.1"),[_,g]=Le.useState("AegisBot"),[x,M]=Le.useState("offline"),[b,C]=Le.useState(""),[S,y]=Le.useState(!1),z=Le.useRef(!1);Le.useEffect(()=>{!S&&!z.current&&(o!=null&&o.server)&&(f(o.server.host||"localhost"),d(String(o.server.port||25565)),v(String(o.server.version||"26.1")),g(o.server.username||"AegisBot"),M(o.server.auth||"offline"),y(!0))},[o==null?void 0:o.server,S]);const O=async P=>{P.preventDefault(),C("");try{const X=await fetch("/api/connect",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host:u.trim(),port:Number(h)||25565,version:p.trim()||"auto",username:_.trim()||"AegisBot",auth:x})}),D=await X.json();!X.ok||!D.ok?C((D==null?void 0:D.error)||"Failed to connect"):D.server&&(f(D.server.host||u.trim()),d(String(D.server.port||25565)))}catch(X){C(X.message||"Network error")}},N=async()=>{await fetch("/api/disconnect",{method:"POST"})},Q=async()=>{await fetch("/api/llm/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:!(o!=null&&o.llmMode)})})};return it.jsxs("div",{className:"app-shell",children:[it.jsxs("header",{className:"topbar",style:{flexWrap:"wrap"},children:[it.jsxs("div",{className:"brand",children:[it.jsx("span",{children:"AegisBot"}),it.jsx("span",{className:`badge ${r?"online":"offline"}`,children:r?"MC Connected":"MC Disconnected"}),it.jsx("span",{className:`badge ${e?"online":"offline"}`,children:e?"WS Live":"WS Offline"})]}),it.jsxs("form",{onSubmit:O,style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[it.jsx("input",{type:"text",value:u,onChange:P=>{z.current=!0,f(P.target.value)},placeholder:"Server IP / Host",style:{width:150,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 8px"}}),it.jsx("input",{type:"number",value:h,onChange:P=>{z.current=!0,d(P.target.value)},placeholder:"Port",style:{width:70,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 8px"}}),it.jsx("input",{type:"text",value:p,onChange:P=>{z.current=!0,v(P.target.value)},placeholder:"Ver (26.1 / auto)",style:{width:85,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 8px"}}),it.jsx("input",{type:"text",value:_,onChange:P=>{z.current=!0,g(P.target.value)},placeholder:"Username",style:{width:95,background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 8px"}}),it.jsxs("select",{value:x,onChange:P=>{z.current=!0,M(P.target.value)},style:{background:"#0f1117",border:"1px solid #262b38",color:"#e5e7eb",borderRadius:6,padding:"4px 6px"},children:[it.jsx("option",{value:"offline",children:"Offline"}),it.jsx("option",{value:"microsoft",children:"Microsoft"})]}),it.jsx("button",{className:"btn primary",type:"submit",children:"Connect"}),it.jsx("button",{className:"btn",type:"button",onClick:N,children:"Disconnect"}),b&&it.jsx("span",{className:"badge offline",children:b})]}),it.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[(o==null?void 0:o.llmAutoFallbackAlert)&&it.jsx("span",{className:"badge offline",children:"LLM unreachable — auto-switched to Built-in AI"}),it.jsx("button",{className:`btn ${o!=null&&o.llmMode?"primary":""}`,onClick:Q,children:o!=null&&o.llmMode?"Mode: Local LLM (Switch to Built-in)":"Mode: Built-in AI (Switch to Local LLM)"})]})]}),it.jsxs("main",{className:"grid",children:[it.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[it.jsx(dC,{state:o}),it.jsx(PM,{snapshot:o==null?void 0:o.snapshot}),it.jsx(IM,{chests:(o==null?void 0:o.chests)||[],sendCommand:i})]}),it.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[it.jsx(OM,{state:o}),it.jsx(FM,{state:o})]}),it.jsx(BM,{sendCommand:i})]})]})}NM.createRoot(document.getElementById("root")).render(it.jsx(pC,{}));
