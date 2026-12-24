(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))l(d);new MutationObserver(d=>{for(const f of d)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&l(h)}).observe(document,{childList:!0,subtree:!0});function o(d){const f={};return d.integrity&&(f.integrity=d.integrity),d.referrerPolicy&&(f.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?f.credentials="include":d.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function l(d){if(d.ep)return;d.ep=!0;const f=o(d);fetch(d.href,f)}})();var iu={exports:{}},Di={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R0;function uv(){if(R0)return Di;R0=1;var a=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");function o(l,d,f){var h=null;if(f!==void 0&&(h=""+f),d.key!==void 0&&(h=""+d.key),"key"in d){f={};for(var p in d)p!=="key"&&(f[p]=d[p])}else f=d;return d=f.ref,{$$typeof:a,type:l,key:h,ref:d!==void 0?d:null,props:f}}return Di.Fragment=i,Di.jsx=o,Di.jsxs=o,Di}var z0;function dv(){return z0||(z0=1,iu.exports=uv()),iu.exports}var c=dv(),lu={exports:{}},he={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O0;function fv(){if(O0)return he;O0=1;var a=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),S=Symbol.iterator;function T(j){return j===null||typeof j!="object"?null:(j=S&&j[S]||j["@@iterator"],typeof j=="function"?j:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},O=Object.assign,B={};function U(j,_,$){this.props=j,this.context=_,this.refs=B,this.updater=$||C}U.prototype.isReactComponent={},U.prototype.setState=function(j,_){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,_,"setState")},U.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function X(){}X.prototype=U.prototype;function G(j,_,$){this.props=j,this.context=_,this.refs=B,this.updater=$||C}var L=G.prototype=new X;L.constructor=G,O(L,U.prototype),L.isPureReactComponent=!0;var Q=Array.isArray;function J(){}var Z={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function ne(j,_,$){var te=$.ref;return{$$typeof:a,type:j,key:_,ref:te!==void 0?te:null,props:$}}function k(j,_){return ne(j.type,_,j.props)}function re(j){return typeof j=="object"&&j!==null&&j.$$typeof===a}function P(j){var _={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function($){return _[$]})}var Ne=/\/+/g;function de(j,_){return typeof j=="object"&&j!==null&&j.key!=null?P(""+j.key):_.toString(36)}function Me(j){switch(j.status){case"fulfilled":return j.value;case"rejected":throw j.reason;default:switch(typeof j.status=="string"?j.then(J,J):(j.status="pending",j.then(function(_){j.status==="pending"&&(j.status="fulfilled",j.value=_)},function(_){j.status==="pending"&&(j.status="rejected",j.reason=_)})),j.status){case"fulfilled":return j.value;case"rejected":throw j.reason}}throw j}function R(j,_,$,te,fe){var ge=typeof j;(ge==="undefined"||ge==="boolean")&&(j=null);var we=!1;if(j===null)we=!0;else switch(ge){case"bigint":case"string":case"number":we=!0;break;case"object":switch(j.$$typeof){case a:case i:we=!0;break;case b:return we=j._init,R(we(j._payload),_,$,te,fe)}}if(we)return fe=fe(j),we=te===""?"."+de(j,0):te,Q(fe)?($="",we!=null&&($=we.replace(Ne,"$&/")+"/"),R(fe,_,$,"",function(ua){return ua})):fe!=null&&(re(fe)&&(fe=k(fe,$+(fe.key==null||j&&j.key===fe.key?"":(""+fe.key).replace(Ne,"$&/")+"/")+we)),_.push(fe)),1;we=0;var st=te===""?".":te+":";if(Q(j))for(var Re=0;Re<j.length;Re++)te=j[Re],ge=st+de(te,Re),we+=R(te,_,$,ge,fe);else if(Re=T(j),typeof Re=="function")for(j=Re.call(j),Re=0;!(te=j.next()).done;)te=te.value,ge=st+de(te,Re++),we+=R(te,_,$,ge,fe);else if(ge==="object"){if(typeof j.then=="function")return R(Me(j),_,$,te,fe);throw _=String(j),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.")}return we}function F(j,_,$){if(j==null)return j;var te=[],fe=0;return R(j,te,"","",function(ge){return _.call($,ge,fe++)}),te}function I(j){if(j._status===-1){var _=j._result;_=_(),_.then(function($){(j._status===0||j._status===-1)&&(j._status=1,j._result=$)},function($){(j._status===0||j._status===-1)&&(j._status=2,j._result=$)}),j._status===-1&&(j._status=0,j._result=_)}if(j._status===1)return j._result.default;throw j._result}var oe=typeof reportError=="function"?reportError:function(j){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var _=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof j=="object"&&j!==null&&typeof j.message=="string"?String(j.message):String(j),error:j});if(!window.dispatchEvent(_))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",j);return}console.error(j)},K={map:F,forEach:function(j,_,$){F(j,function(){_.apply(this,arguments)},$)},count:function(j){var _=0;return F(j,function(){_++}),_},toArray:function(j){return F(j,function(_){return _})||[]},only:function(j){if(!re(j))throw Error("React.Children.only expected to receive a single React element child.");return j}};return he.Activity=v,he.Children=K,he.Component=U,he.Fragment=o,he.Profiler=d,he.PureComponent=G,he.StrictMode=l,he.Suspense=g,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,he.__COMPILER_RUNTIME={__proto__:null,c:function(j){return Z.H.useMemoCache(j)}},he.cache=function(j){return function(){return j.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(j,_,$){if(j==null)throw Error("The argument must be a React element, but you passed "+j+".");var te=O({},j.props),fe=j.key;if(_!=null)for(ge in _.key!==void 0&&(fe=""+_.key),_)!W.call(_,ge)||ge==="key"||ge==="__self"||ge==="__source"||ge==="ref"&&_.ref===void 0||(te[ge]=_[ge]);var ge=arguments.length-2;if(ge===1)te.children=$;else if(1<ge){for(var we=Array(ge),st=0;st<ge;st++)we[st]=arguments[st+2];te.children=we}return ne(j.type,fe,te)},he.createContext=function(j){return j={$$typeof:h,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null},j.Provider=j,j.Consumer={$$typeof:f,_context:j},j},he.createElement=function(j,_,$){var te,fe={},ge=null;if(_!=null)for(te in _.key!==void 0&&(ge=""+_.key),_)W.call(_,te)&&te!=="key"&&te!=="__self"&&te!=="__source"&&(fe[te]=_[te]);var we=arguments.length-2;if(we===1)fe.children=$;else if(1<we){for(var st=Array(we),Re=0;Re<we;Re++)st[Re]=arguments[Re+2];fe.children=st}if(j&&j.defaultProps)for(te in we=j.defaultProps,we)fe[te]===void 0&&(fe[te]=we[te]);return ne(j,ge,fe)},he.createRef=function(){return{current:null}},he.forwardRef=function(j){return{$$typeof:p,render:j}},he.isValidElement=re,he.lazy=function(j){return{$$typeof:b,_payload:{_status:-1,_result:j},_init:I}},he.memo=function(j,_){return{$$typeof:x,type:j,compare:_===void 0?null:_}},he.startTransition=function(j){var _=Z.T,$={};Z.T=$;try{var te=j(),fe=Z.S;fe!==null&&fe($,te),typeof te=="object"&&te!==null&&typeof te.then=="function"&&te.then(J,oe)}catch(ge){oe(ge)}finally{_!==null&&$.types!==null&&(_.types=$.types),Z.T=_}},he.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},he.use=function(j){return Z.H.use(j)},he.useActionState=function(j,_,$){return Z.H.useActionState(j,_,$)},he.useCallback=function(j,_){return Z.H.useCallback(j,_)},he.useContext=function(j){return Z.H.useContext(j)},he.useDebugValue=function(){},he.useDeferredValue=function(j,_){return Z.H.useDeferredValue(j,_)},he.useEffect=function(j,_){return Z.H.useEffect(j,_)},he.useEffectEvent=function(j){return Z.H.useEffectEvent(j)},he.useId=function(){return Z.H.useId()},he.useImperativeHandle=function(j,_,$){return Z.H.useImperativeHandle(j,_,$)},he.useInsertionEffect=function(j,_){return Z.H.useInsertionEffect(j,_)},he.useLayoutEffect=function(j,_){return Z.H.useLayoutEffect(j,_)},he.useMemo=function(j,_){return Z.H.useMemo(j,_)},he.useOptimistic=function(j,_){return Z.H.useOptimistic(j,_)},he.useReducer=function(j,_,$){return Z.H.useReducer(j,_,$)},he.useRef=function(j){return Z.H.useRef(j)},he.useState=function(j){return Z.H.useState(j)},he.useSyncExternalStore=function(j,_,$){return Z.H.useSyncExternalStore(j,_,$)},he.useTransition=function(){return Z.H.useTransition()},he.version="19.2.7",he}var k0;function sd(){return k0||(k0=1,lu.exports=fv()),lu.exports}var M=sd(),ru={exports:{}},Ri={},ou={exports:{}},cu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V0;function hv(){return V0||(V0=1,(function(a){function i(R,F){var I=R.length;R.push(F);e:for(;0<I;){var oe=I-1>>>1,K=R[oe];if(0<d(K,F))R[oe]=F,R[I]=K,I=oe;else break e}}function o(R){return R.length===0?null:R[0]}function l(R){if(R.length===0)return null;var F=R[0],I=R.pop();if(I!==F){R[0]=I;e:for(var oe=0,K=R.length,j=K>>>1;oe<j;){var _=2*(oe+1)-1,$=R[_],te=_+1,fe=R[te];if(0>d($,I))te<K&&0>d(fe,$)?(R[oe]=fe,R[te]=I,oe=te):(R[oe]=$,R[_]=I,oe=_);else if(te<K&&0>d(fe,I))R[oe]=fe,R[te]=I,oe=te;else break e}}return F}function d(R,F){var I=R.sortIndex-F.sortIndex;return I!==0?I:R.id-F.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;a.unstable_now=function(){return f.now()}}else{var h=Date,p=h.now();a.unstable_now=function(){return h.now()-p}}var g=[],x=[],b=1,v=null,S=3,T=!1,C=!1,O=!1,B=!1,U=typeof setTimeout=="function"?setTimeout:null,X=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;function L(R){for(var F=o(x);F!==null;){if(F.callback===null)l(x);else if(F.startTime<=R)l(x),F.sortIndex=F.expirationTime,i(g,F);else break;F=o(x)}}function Q(R){if(O=!1,L(R),!C)if(o(g)!==null)C=!0,J||(J=!0,P());else{var F=o(x);F!==null&&Me(Q,F.startTime-R)}}var J=!1,Z=-1,W=5,ne=-1;function k(){return B?!0:!(a.unstable_now()-ne<W)}function re(){if(B=!1,J){var R=a.unstable_now();ne=R;var F=!0;try{e:{C=!1,O&&(O=!1,X(Z),Z=-1),T=!0;var I=S;try{t:{for(L(R),v=o(g);v!==null&&!(v.expirationTime>R&&k());){var oe=v.callback;if(typeof oe=="function"){v.callback=null,S=v.priorityLevel;var K=oe(v.expirationTime<=R);if(R=a.unstable_now(),typeof K=="function"){v.callback=K,L(R),F=!0;break t}v===o(g)&&l(g),L(R)}else l(g);v=o(g)}if(v!==null)F=!0;else{var j=o(x);j!==null&&Me(Q,j.startTime-R),F=!1}}break e}finally{v=null,S=I,T=!1}F=void 0}}finally{F?P():J=!1}}}var P;if(typeof G=="function")P=function(){G(re)};else if(typeof MessageChannel<"u"){var Ne=new MessageChannel,de=Ne.port2;Ne.port1.onmessage=re,P=function(){de.postMessage(null)}}else P=function(){U(re,0)};function Me(R,F){Z=U(function(){R(a.unstable_now())},F)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(R){R.callback=null},a.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<R?Math.floor(1e3/R):5},a.unstable_getCurrentPriorityLevel=function(){return S},a.unstable_next=function(R){switch(S){case 1:case 2:case 3:var F=3;break;default:F=S}var I=S;S=F;try{return R()}finally{S=I}},a.unstable_requestPaint=function(){B=!0},a.unstable_runWithPriority=function(R,F){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var I=S;S=R;try{return F()}finally{S=I}},a.unstable_scheduleCallback=function(R,F,I){var oe=a.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?oe+I:oe):I=oe,R){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=I+K,R={id:b++,callback:F,priorityLevel:R,startTime:I,expirationTime:K,sortIndex:-1},I>oe?(R.sortIndex=I,i(x,R),o(g)===null&&R===o(x)&&(O?(X(Z),Z=-1):O=!0,Me(Q,I-oe))):(R.sortIndex=K,i(g,R),C||T||(C=!0,J||(J=!0,P()))),R},a.unstable_shouldYield=k,a.unstable_wrapCallback=function(R){var F=S;return function(){var I=S;S=F;try{return R.apply(this,arguments)}finally{S=I}}}})(cu)),cu}var _0;function mv(){return _0||(_0=1,ou.exports=hv()),ou.exports}var uu={exports:{}},ht={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B0;function pv(){if(B0)return ht;B0=1;var a=sd();function i(g){var x="https://react.dev/errors/"+g;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)x+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+g+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var l={d:{f:o,r:function(){throw Error(i(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},d=Symbol.for("react.portal");function f(g,x,b){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:v==null?null:""+v,children:g,containerInfo:x,implementation:b}}var h=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(g,x){if(g==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,ht.createPortal=function(g,x){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(i(299));return f(g,x,null,b)},ht.flushSync=function(g){var x=h.T,b=l.p;try{if(h.T=null,l.p=2,g)return g()}finally{h.T=x,l.p=b,l.d.f()}},ht.preconnect=function(g,x){typeof g=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,l.d.C(g,x))},ht.prefetchDNS=function(g){typeof g=="string"&&l.d.D(g)},ht.preinit=function(g,x){if(typeof g=="string"&&x&&typeof x.as=="string"){var b=x.as,v=p(b,x.crossOrigin),S=typeof x.integrity=="string"?x.integrity:void 0,T=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;b==="style"?l.d.S(g,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:v,integrity:S,fetchPriority:T}):b==="script"&&l.d.X(g,{crossOrigin:v,integrity:S,fetchPriority:T,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},ht.preinitModule=function(g,x){if(typeof g=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var b=p(x.as,x.crossOrigin);l.d.M(g,{crossOrigin:b,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0})}}else x==null&&l.d.M(g)},ht.preload=function(g,x){if(typeof g=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var b=x.as,v=p(b,x.crossOrigin);l.d.L(g,b,{crossOrigin:v,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},ht.preloadModule=function(g,x){if(typeof g=="string")if(x){var b=p(x.as,x.crossOrigin);l.d.m(g,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:b,integrity:typeof x.integrity=="string"?x.integrity:void 0})}else l.d.m(g)},ht.requestFormReset=function(g){l.d.r(g)},ht.unstable_batchedUpdates=function(g,x){return g(x)},ht.useFormState=function(g,x,b){return h.H.useFormState(g,x,b)},ht.useFormStatus=function(){return h.H.useHostTransitionStatus()},ht.version="19.2.7",ht}var L0;function xv(){if(L0)return uu.exports;L0=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(i){console.error(i)}}return a(),uu.exports=pv(),uu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var U0;function gv(){if(U0)return Ri;U0=1;var a=mv(),i=sd(),o=xv();function l(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function h(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function p(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(f(e)!==e)throw Error(l(188))}function x(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(l(188));return t!==e?null:e}for(var n=e,s=t;;){var r=n.return;if(r===null)break;var u=r.alternate;if(u===null){if(s=r.return,s!==null){n=s;continue}break}if(r.child===u.child){for(u=r.child;u;){if(u===n)return g(r),e;if(u===s)return g(r),t;u=u.sibling}throw Error(l(188))}if(n.return!==s.return)n=r,s=u;else{for(var m=!1,y=r.child;y;){if(y===n){m=!0,n=r,s=u;break}if(y===s){m=!0,s=r,n=u;break}y=y.sibling}if(!m){for(y=u.child;y;){if(y===n){m=!0,n=u,s=r;break}if(y===s){m=!0,s=u,n=r;break}y=y.sibling}if(!m)throw Error(l(189))}}if(n.alternate!==s)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?e:t}function b(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=b(e),t!==null)return t;e=e.sibling}return null}var v=Object.assign,S=Symbol.for("react.element"),T=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),G=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),ne=Symbol.for("react.activity"),k=Symbol.for("react.memo_cache_sentinel"),re=Symbol.iterator;function P(e){return e===null||typeof e!="object"?null:(e=re&&e[re]||e["@@iterator"],typeof e=="function"?e:null)}var Ne=Symbol.for("react.client.reference");function de(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ne?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case O:return"Fragment";case U:return"Profiler";case B:return"StrictMode";case Q:return"Suspense";case J:return"SuspenseList";case ne:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case G:return e.displayName||"Context";case X:return(e._context.displayName||"Context")+".Consumer";case L:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Z:return t=e.displayName||null,t!==null?t:de(e.type)||"Memo";case W:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}var Me=Array.isArray,R=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I={pending:!1,data:null,method:null,action:null},oe=[],K=-1;function j(e){return{current:e}}function _(e){0>K||(e.current=oe[K],oe[K]=null,K--)}function $(e,t){K++,oe[K]=e.current,e.current=t}var te=j(null),fe=j(null),ge=j(null),we=j(null);function st(e,t){switch($(ge,t),$(fe,e),$(te,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?e0(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=e0(t),e=t0(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}_(te),$(te,e)}function Re(){_(te),_(fe),_(ge)}function ua(e){e.memoizedState!==null&&$(we,e);var t=te.current,n=t0(t,e.type);t!==n&&($(fe,e),$(te,n))}function On(e){fe.current===e&&(_(te),_(fe)),we.current===e&&(_(we),Ai._currentValue=I)}var Qi,Yr;function tn(e){if(Qi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Qi=t&&t[1]||"",Yr=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qi+e+Yr}var Ke=!1;function Ha(e,t){if(!e||Ke)return"";Ke=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(t){var Y=function(){throw Error()};if(Object.defineProperty(Y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Y,[])}catch(V){var z=V}Reflect.construct(e,[],Y)}else{try{Y.call()}catch(V){z=V}e.call(Y.prototype)}}else{try{throw Error()}catch(V){z=V}(Y=e())&&typeof Y.catch=="function"&&Y.catch(function(){})}}catch(V){if(V&&z&&typeof V.stack=="string")return[V.stack,z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),m=u[0],y=u[1];if(m&&y){var N=m.split(`
`),D=y.split(`
`);for(r=s=0;s<N.length&&!N[s].includes("DetermineComponentFrameRoot");)s++;for(;r<D.length&&!D[r].includes("DetermineComponentFrameRoot");)r++;if(s===N.length||r===D.length)for(s=N.length-1,r=D.length-1;1<=s&&0<=r&&N[s]!==D[r];)r--;for(;1<=s&&0<=r;s--,r--)if(N[s]!==D[r]){if(s!==1||r!==1)do if(s--,r--,0>r||N[s]!==D[r]){var H=`
`+N[s].replace(" at new "," at ");return e.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",e.displayName)),H}while(1<=s&&0<=r);break}}}finally{Ke=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?tn(n):""}function _t(e,t){switch(e.tag){case 26:case 27:case 5:return tn(e.type);case 16:return tn("Lazy");case 13:return e.child!==t&&t!==null?tn("Suspense Fallback"):tn("Suspense");case 19:return tn("SuspenseList");case 0:case 15:return Ha(e.type,!1);case 11:return Ha(e.type.render,!1);case 1:return Ha(e.type,!0);case 31:return tn("Activity");default:return""}}function Zi(e){try{var t="",n=null;do t+=_t(e,n),n=e,e=e.return;while(e);return t}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var da=Object.prototype.hasOwnProperty,kn=a.unstable_scheduleCallback,qa=a.unstable_cancelCallback,Ls=a.unstable_shouldYield,Pi=a.unstable_requestPaint,it=a.unstable_now,Ji=a.unstable_getCurrentPriorityLevel,fn=a.unstable_ImmediatePriority,Us=a.unstable_UserBlockingPriority,fa=a.unstable_NormalPriority,Fi=a.unstable_LowPriority,Hs=a.unstable_IdlePriority,$i=a.log,Le=a.unstable_setDisableYieldValue,ha=null,mt=null;function nn(e){if(typeof $i=="function"&&Le(e),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(ha,e)}catch{}}var pt=Math.clz32?Math.clz32:Qr,Xr=Math.log,Kr=Math.LN2;function Qr(e){return e>>>=0,e===0?32:31-(Xr(e)/Kr|0)|0}var Ga=256,Ya=262144,ee=4194304;function pe(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function xt(e,t,n){var s=e.pendingLanes;if(s===0)return 0;var r=0,u=e.suspendedLanes,m=e.pingedLanes;e=e.warmLanes;var y=s&134217727;return y!==0?(s=y&~u,s!==0?r=pe(s):(m&=y,m!==0?r=pe(m):n||(n=y&~e,n!==0&&(r=pe(n))))):(y=s&~u,y!==0?r=pe(y):m!==0?r=pe(m):n||(n=s&~e,n!==0&&(r=pe(n)))),r===0?0:t!==0&&t!==r&&(t&u)===0&&(u=r&-r,n=t&-t,u>=n||u===32&&(n&4194048)!==0)?t:r}function Mt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ma(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hn(){var e=ee;return ee<<=1,(ee&62914560)===0&&(ee=4194304),e}function Xa(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pa(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Wi(e,t,n,s,r,u){var m=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var y=e.entanglements,N=e.expirationTimes,D=e.hiddenUpdates;for(n=m&~n;0<n;){var H=31-pt(n),Y=1<<H;y[H]=0,N[H]=-1;var z=D[H];if(z!==null)for(D[H]=null,H=0;H<z.length;H++){var V=z[H];V!==null&&(V.lane&=-536870913)}n&=~Y}s!==0&&Ii(e,s,0),u!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=u&~(m&~t))}function Ii(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var s=31-pt(t);e.entangledLanes|=t,e.entanglements[s]=e.entanglements[s]|1073741824|n&261930}function _d(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var s=31-pt(n),r=1<<s;r&t|e[s]&t&&(e[s]|=t),n&=~r}}function Bd(e,t){var n=t&-t;return n=(n&42)!==0?1:Zr(n),(n&(e.suspendedLanes|t))!==0?0:n}function Zr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Pr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ld(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:w0(e.type))}function Ud(e,t){var n=F.p;try{return F.p=e,t()}finally{F.p=n}}var Vn=Math.random().toString(36).slice(2),lt="__reactFiber$"+Vn,vt="__reactProps$"+Vn,Ka="__reactContainer$"+Vn,Jr="__reactEvents$"+Vn,Ig="__reactListeners$"+Vn,ey="__reactHandles$"+Vn,Hd="__reactResources$"+Vn,qs="__reactMarker$"+Vn;function Fr(e){delete e[lt],delete e[vt],delete e[Jr],delete e[Ig],delete e[ey]}function Qa(e){var t=e[lt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ka]||n[lt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=o0(e);e!==null;){if(n=e[lt])return n;e=o0(e)}return t}e=n,n=e.parentNode}return null}function Za(e){if(e=e[lt]||e[Ka]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gs(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(l(33))}function Pa(e){var t=e[Hd];return t||(t=e[Hd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function tt(e){e[qs]=!0}var qd=new Set,Gd={};function xa(e,t){Ja(e,t),Ja(e+"Capture",t)}function Ja(e,t){for(Gd[e]=t,e=0;e<t.length;e++)qd.add(t[e])}var ty=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Yd={},Xd={};function ny(e){return da.call(Xd,e)?!0:da.call(Yd,e)?!1:ty.test(e)?Xd[e]=!0:(Yd[e]=!0,!1)}function el(e,t,n){if(ny(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var s=t.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function tl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function mn(e,t,n,s){if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+s)}}function Bt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Kd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ay(e,t,n){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var r=s.get,u=s.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(m){n=""+m,u.call(this,m)}}),Object.defineProperty(e,t,{enumerable:s.enumerable}),{getValue:function(){return n},setValue:function(m){n=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $r(e){if(!e._valueTracker){var t=Kd(e)?"checked":"value";e._valueTracker=ay(e,t,""+e[t])}}function Qd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),s="";return e&&(s=Kd(e)?e.checked?"true":"false":e.value),e=s,e!==n?(t.setValue(e),!0):!1}function nl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var sy=/[\n"\\]/g;function Lt(e){return e.replace(sy,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Wr(e,t,n,s,r,u,m,y){e.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.type=m:e.removeAttribute("type"),t!=null?m==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Bt(t)):e.value!==""+Bt(t)&&(e.value=""+Bt(t)):m!=="submit"&&m!=="reset"||e.removeAttribute("value"),t!=null?Ir(e,m,Bt(t)):n!=null?Ir(e,m,Bt(n)):s!=null&&e.removeAttribute("value"),r==null&&u!=null&&(e.defaultChecked=!!u),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.name=""+Bt(y):e.removeAttribute("name")}function Zd(e,t,n,s,r,u,m,y){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){$r(e);return}n=n!=null?""+Bt(n):"",t=t!=null?""+Bt(t):n,y||t===e.value||(e.value=t),e.defaultValue=t}s=s??r,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=y?e.checked:!!s,e.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.name=m),$r(e)}function Ir(e,t,n){t==="number"&&nl(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Fa(e,t,n,s){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&s&&(e[n].defaultSelected=!0)}else{for(n=""+Bt(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,s&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Pd(e,t,n){if(t!=null&&(t=""+Bt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Bt(n):""}function Jd(e,t,n,s){if(t==null){if(s!=null){if(n!=null)throw Error(l(92));if(Me(s)){if(1<s.length)throw Error(l(93));s=s[0]}n=s}n==null&&(n=""),t=n}n=Bt(t),e.defaultValue=n,s=e.textContent,s===n&&s!==""&&s!==null&&(e.value=s),$r(e)}function $a(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var iy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fd(e,t,n){var s=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?s?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":s?e.setProperty(t,n):typeof n!="number"||n===0||iy.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function $d(e,t,n){if(t!=null&&typeof t!="object")throw Error(l(62));if(e=e.style,n!=null){for(var s in n)!n.hasOwnProperty(s)||t!=null&&t.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var r in t)s=t[r],t.hasOwnProperty(r)&&n[r]!==s&&Fd(e,r,s)}else for(var u in t)t.hasOwnProperty(u)&&Fd(e,u,t[u])}function eo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ly=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ry=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function al(e){return ry.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function pn(){}var to=null;function no(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Wa=null,Ia=null;function Wd(e){var t=Za(e);if(t&&(e=t.stateNode)){var n=e[vt]||null;e:switch(e=t.stateNode,t.type){case"input":if(Wr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Lt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var s=n[t];if(s!==e&&s.form===e.form){var r=s[vt]||null;if(!r)throw Error(l(90));Wr(s,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)s=n[t],s.form===e.form&&Qd(s)}break e;case"textarea":Pd(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Fa(e,!!n.multiple,t,!1)}}}var ao=!1;function Id(e,t,n){if(ao)return e(t,n);ao=!0;try{var s=e(t);return s}finally{if(ao=!1,(Wa!==null||Ia!==null)&&(Xl(),Wa&&(t=Wa,e=Ia,Ia=Wa=null,Wd(t),e)))for(t=0;t<e.length;t++)Wd(e[t])}}function Ys(e,t){var n=e.stateNode;if(n===null)return null;var s=n[vt]||null;if(s===null)return null;n=s[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(l(231,t,typeof n));return n}var xn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),so=!1;if(xn)try{var Xs={};Object.defineProperty(Xs,"passive",{get:function(){so=!0}}),window.addEventListener("test",Xs,Xs),window.removeEventListener("test",Xs,Xs)}catch{so=!1}var _n=null,io=null,sl=null;function ef(){if(sl)return sl;var e,t=io,n=t.length,s,r="value"in _n?_n.value:_n.textContent,u=r.length;for(e=0;e<n&&t[e]===r[e];e++);var m=n-e;for(s=1;s<=m&&t[n-s]===r[u-s];s++);return sl=r.slice(e,1<s?1-s:void 0)}function il(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ll(){return!0}function tf(){return!1}function St(e){function t(n,s,r,u,m){this._reactName=n,this._targetInst=r,this.type=s,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var y in e)e.hasOwnProperty(y)&&(n=e[y],this[y]=n?n(u):u[y]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?ll:tf,this.isPropagationStopped=tf,this}return v(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ll)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ll)},persist:function(){},isPersistent:ll}),t}var ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=St(ga),Ks=v({},ga,{view:0,detail:0}),oy=St(Ks),lo,ro,Qs,ol=v({},Ks,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:co,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Qs&&(Qs&&e.type==="mousemove"?(lo=e.screenX-Qs.screenX,ro=e.screenY-Qs.screenY):ro=lo=0,Qs=e),lo)},movementY:function(e){return"movementY"in e?e.movementY:ro}}),nf=St(ol),cy=v({},ol,{dataTransfer:0}),uy=St(cy),dy=v({},Ks,{relatedTarget:0}),oo=St(dy),fy=v({},ga,{animationName:0,elapsedTime:0,pseudoElement:0}),hy=St(fy),my=v({},ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),py=St(my),xy=v({},ga,{data:0}),af=St(xy),gy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},by={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=by[e])?!!t[e]:!1}function co(){return vy}var Sy=v({},Ks,{key:function(e){if(e.key){var t=gy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=il(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:co,charCode:function(e){return e.type==="keypress"?il(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?il(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jy=St(Sy),Ny=v({},ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sf=St(Ny),wy=v({},Ks,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:co}),Ty=St(wy),Ay=v({},ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),My=St(Ay),Cy=v({},ol,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ey=St(Cy),Dy=v({},ga,{newState:0,oldState:0}),Ry=St(Dy),zy=[9,13,27,32],uo=xn&&"CompositionEvent"in window,Zs=null;xn&&"documentMode"in document&&(Zs=document.documentMode);var Oy=xn&&"TextEvent"in window&&!Zs,lf=xn&&(!uo||Zs&&8<Zs&&11>=Zs),rf=" ",of=!1;function cf(e,t){switch(e){case"keyup":return zy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var es=!1;function ky(e,t){switch(e){case"compositionend":return uf(t);case"keypress":return t.which!==32?null:(of=!0,rf);case"textInput":return e=t.data,e===rf&&of?null:e;default:return null}}function Vy(e,t){if(es)return e==="compositionend"||!uo&&cf(e,t)?(e=ef(),sl=io=_n=null,es=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lf&&t.locale!=="ko"?null:t.data;default:return null}}var _y={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function df(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!_y[e.type]:t==="textarea"}function ff(e,t,n,s){Wa?Ia?Ia.push(s):Ia=[s]:Wa=s,t=$l(t,"onChange"),0<t.length&&(n=new rl("onChange","change",null,n,s),e.push({event:n,listeners:t}))}var Ps=null,Js=null;function By(e){Pm(e,0)}function cl(e){var t=Gs(e);if(Qd(t))return e}function hf(e,t){if(e==="change")return t}var mf=!1;if(xn){var fo;if(xn){var ho="oninput"in document;if(!ho){var pf=document.createElement("div");pf.setAttribute("oninput","return;"),ho=typeof pf.oninput=="function"}fo=ho}else fo=!1;mf=fo&&(!document.documentMode||9<document.documentMode)}function xf(){Ps&&(Ps.detachEvent("onpropertychange",gf),Js=Ps=null)}function gf(e){if(e.propertyName==="value"&&cl(Js)){var t=[];ff(t,Js,e,no(e)),Id(By,t)}}function Ly(e,t,n){e==="focusin"?(xf(),Ps=t,Js=n,Ps.attachEvent("onpropertychange",gf)):e==="focusout"&&xf()}function Uy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return cl(Js)}function Hy(e,t){if(e==="click")return cl(t)}function qy(e,t){if(e==="input"||e==="change")return cl(t)}function Gy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ct=typeof Object.is=="function"?Object.is:Gy;function Fs(e,t){if(Ct(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),s=Object.keys(t);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var r=n[s];if(!da.call(t,r)||!Ct(e[r],t[r]))return!1}return!0}function yf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bf(e,t){var n=yf(e);e=0;for(var s;n;){if(n.nodeType===3){if(s=e+n.textContent.length,e<=t&&s>=t)return{node:n,offset:t-e};e=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=yf(n)}}function vf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?vf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Sf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=nl(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=nl(e.document)}return t}function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Yy=xn&&"documentMode"in document&&11>=document.documentMode,ts=null,po=null,$s=null,xo=!1;function jf(e,t,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;xo||ts==null||ts!==nl(s)||(s=ts,"selectionStart"in s&&mo(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),$s&&Fs($s,s)||($s=s,s=$l(po,"onSelect"),0<s.length&&(t=new rl("onSelect","select",null,t,n),e.push({event:t,listeners:s}),t.target=ts)))}function ya(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ns={animationend:ya("Animation","AnimationEnd"),animationiteration:ya("Animation","AnimationIteration"),animationstart:ya("Animation","AnimationStart"),transitionrun:ya("Transition","TransitionRun"),transitionstart:ya("Transition","TransitionStart"),transitioncancel:ya("Transition","TransitionCancel"),transitionend:ya("Transition","TransitionEnd")},go={},Nf={};xn&&(Nf=document.createElement("div").style,"AnimationEvent"in window||(delete ns.animationend.animation,delete ns.animationiteration.animation,delete ns.animationstart.animation),"TransitionEvent"in window||delete ns.transitionend.transition);function ba(e){if(go[e])return go[e];if(!ns[e])return e;var t=ns[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Nf)return go[e]=t[n];return e}var wf=ba("animationend"),Tf=ba("animationiteration"),Af=ba("animationstart"),Xy=ba("transitionrun"),Ky=ba("transitionstart"),Qy=ba("transitioncancel"),Mf=ba("transitionend"),Cf=new Map,yo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yo.push("scrollEnd");function Jt(e,t){Cf.set(e,t),xa(t,[e])}var ul=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ut=[],as=0,bo=0;function dl(){for(var e=as,t=bo=as=0;t<e;){var n=Ut[t];Ut[t++]=null;var s=Ut[t];Ut[t++]=null;var r=Ut[t];Ut[t++]=null;var u=Ut[t];if(Ut[t++]=null,s!==null&&r!==null){var m=s.pending;m===null?r.next=r:(r.next=m.next,m.next=r),s.pending=r}u!==0&&Ef(n,r,u)}}function fl(e,t,n,s){Ut[as++]=e,Ut[as++]=t,Ut[as++]=n,Ut[as++]=s,bo|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function vo(e,t,n,s){return fl(e,t,n,s),hl(e)}function va(e,t){return fl(e,null,null,t),hl(e)}function Ef(e,t,n){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n);for(var r=!1,u=e.return;u!==null;)u.childLanes|=n,s=u.alternate,s!==null&&(s.childLanes|=n),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(r=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,r&&t!==null&&(r=31-pt(n),e=u.hiddenUpdates,s=e[r],s===null?e[r]=[t]:s.push(t),t.lane=n|536870912),u):null}function hl(e){if(50<bi)throw bi=0,Ec=null,Error(l(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ss={};function Zy(e,t,n,s){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Et(e,t,n,s){return new Zy(e,t,n,s)}function So(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gn(e,t){var n=e.alternate;return n===null?(n=Et(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Df(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ml(e,t,n,s,r,u){var m=0;if(s=e,typeof e=="function")So(e)&&(m=1);else if(typeof e=="string")m=Wb(e,n,te.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ne:return e=Et(31,n,t,r),e.elementType=ne,e.lanes=u,e;case O:return Sa(n.children,r,u,t);case B:m=8,r|=24;break;case U:return e=Et(12,n,t,r|2),e.elementType=U,e.lanes=u,e;case Q:return e=Et(13,n,t,r),e.elementType=Q,e.lanes=u,e;case J:return e=Et(19,n,t,r),e.elementType=J,e.lanes=u,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case G:m=10;break e;case X:m=9;break e;case L:m=11;break e;case Z:m=14;break e;case W:m=16,s=null;break e}m=29,n=Error(l(130,e===null?"null":typeof e,"")),s=null}return t=Et(m,n,t,r),t.elementType=e,t.type=s,t.lanes=u,t}function Sa(e,t,n,s){return e=Et(7,e,s,t),e.lanes=n,e}function jo(e,t,n){return e=Et(6,e,null,t),e.lanes=n,e}function Rf(e){var t=Et(18,null,null,0);return t.stateNode=e,t}function No(e,t,n){return t=Et(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var zf=new WeakMap;function Ht(e,t){if(typeof e=="object"&&e!==null){var n=zf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Zi(t)},zf.set(e,t),t)}return{value:e,source:t,stack:Zi(t)}}var is=[],ls=0,pl=null,Ws=0,qt=[],Gt=0,Bn=null,an=1,sn="";function yn(e,t){is[ls++]=Ws,is[ls++]=pl,pl=e,Ws=t}function Of(e,t,n){qt[Gt++]=an,qt[Gt++]=sn,qt[Gt++]=Bn,Bn=e;var s=an;e=sn;var r=32-pt(s)-1;s&=~(1<<r),n+=1;var u=32-pt(t)+r;if(30<u){var m=r-r%5;u=(s&(1<<m)-1).toString(32),s>>=m,r-=m,an=1<<32-pt(t)+r|n<<r|s,sn=u+e}else an=1<<u|n<<r|s,sn=e}function wo(e){e.return!==null&&(yn(e,1),Of(e,1,0))}function To(e){for(;e===pl;)pl=is[--ls],is[ls]=null,Ws=is[--ls],is[ls]=null;for(;e===Bn;)Bn=qt[--Gt],qt[Gt]=null,sn=qt[--Gt],qt[Gt]=null,an=qt[--Gt],qt[Gt]=null}function kf(e,t){qt[Gt++]=an,qt[Gt++]=sn,qt[Gt++]=Bn,an=t.id,sn=t.overflow,Bn=e}var rt=null,Ue=null,je=!1,Ln=null,Yt=!1,Ao=Error(l(519));function Un(e){var t=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Is(Ht(t,e)),Ao}function Vf(e){var t=e.stateNode,n=e.type,s=e.memoizedProps;switch(t[lt]=e,t[vt]=s,n){case"dialog":be("cancel",t),be("close",t);break;case"iframe":case"object":case"embed":be("load",t);break;case"video":case"audio":for(n=0;n<Si.length;n++)be(Si[n],t);break;case"source":be("error",t);break;case"img":case"image":case"link":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"input":be("invalid",t),Zd(t,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":be("invalid",t);break;case"textarea":be("invalid",t),Jd(t,s.value,s.defaultValue,s.children)}n=s.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||s.suppressHydrationWarning===!0||Wm(t.textContent,n)?(s.popover!=null&&(be("beforetoggle",t),be("toggle",t)),s.onScroll!=null&&be("scroll",t),s.onScrollEnd!=null&&be("scrollend",t),s.onClick!=null&&(t.onclick=pn),t=!0):t=!1,t||Un(e,!0)}function _f(e){for(rt=e.return;rt;)switch(rt.tag){case 5:case 31:case 13:Yt=!1;return;case 27:case 3:Yt=!0;return;default:rt=rt.return}}function rs(e){if(e!==rt)return!1;if(!je)return _f(e),je=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Xc(e.type,e.memoizedProps)),n=!n),n&&Ue&&Un(e),_f(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));Ue=r0(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));Ue=r0(e)}else t===27?(t=Ue,In(e.type)?(e=Jc,Jc=null,Ue=e):Ue=t):Ue=rt?Kt(e.stateNode.nextSibling):null;return!0}function ja(){Ue=rt=null,je=!1}function Mo(){var e=Ln;return e!==null&&(Tt===null?Tt=e:Tt.push.apply(Tt,e),Ln=null),e}function Is(e){Ln===null?Ln=[e]:Ln.push(e)}var Co=j(null),Na=null,bn=null;function Hn(e,t,n){$(Co,t._currentValue),t._currentValue=n}function vn(e){e._currentValue=Co.current,_(Co)}function Eo(e,t,n){for(;e!==null;){var s=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,s!==null&&(s.childLanes|=t)):s!==null&&(s.childLanes&t)!==t&&(s.childLanes|=t),e===n)break;e=e.return}}function Do(e,t,n,s){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var u=r.dependencies;if(u!==null){var m=r.child;u=u.firstContext;e:for(;u!==null;){var y=u;u=r;for(var N=0;N<t.length;N++)if(y.context===t[N]){u.lanes|=n,y=u.alternate,y!==null&&(y.lanes|=n),Eo(u.return,n,e),s||(m=null);break e}u=y.next}}else if(r.tag===18){if(m=r.return,m===null)throw Error(l(341));m.lanes|=n,u=m.alternate,u!==null&&(u.lanes|=n),Eo(m,n,e),m=null}else m=r.child;if(m!==null)m.return=r;else for(m=r;m!==null;){if(m===e){m=null;break}if(r=m.sibling,r!==null){r.return=m.return,m=r;break}m=m.return}r=m}}function os(e,t,n,s){e=null;for(var r=t,u=!1;r!==null;){if(!u){if((r.flags&524288)!==0)u=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var m=r.alternate;if(m===null)throw Error(l(387));if(m=m.memoizedProps,m!==null){var y=r.type;Ct(r.pendingProps.value,m.value)||(e!==null?e.push(y):e=[y])}}else if(r===we.current){if(m=r.alternate,m===null)throw Error(l(387));m.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Ai):e=[Ai])}r=r.return}e!==null&&Do(t,e,n,s),t.flags|=262144}function xl(e){for(e=e.firstContext;e!==null;){if(!Ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function wa(e){Na=e,bn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ot(e){return Bf(Na,e)}function gl(e,t){return Na===null&&wa(e),Bf(e,t)}function Bf(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},bn===null){if(e===null)throw Error(l(308));bn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else bn=bn.next=t;return n}var Py=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,s){e.push(s)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Jy=a.unstable_scheduleCallback,Fy=a.unstable_NormalPriority,Pe={$$typeof:G,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ro(){return{controller:new Py,data:new Map,refCount:0}}function ei(e){e.refCount--,e.refCount===0&&Jy(Fy,function(){e.controller.abort()})}var ti=null,zo=0,cs=0,us=null;function $y(e,t){if(ti===null){var n=ti=[];zo=0,cs=Vc(),us={status:"pending",value:void 0,then:function(s){n.push(s)}}}return zo++,t.then(Lf,Lf),t}function Lf(){if(--zo===0&&ti!==null){us!==null&&(us.status="fulfilled");var e=ti;ti=null,cs=0,us=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wy(e,t){var n=[],s={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){s.status="fulfilled",s.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(s.status="rejected",s.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),s}var Uf=R.S;R.S=function(e,t){jm=it(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$y(e,t),Uf!==null&&Uf(e,t)};var Ta=j(null);function Oo(){var e=Ta.current;return e!==null?e:Ve.pooledCache}function yl(e,t){t===null?$(Ta,Ta.current):$(Ta,t.pool)}function Hf(){var e=Oo();return e===null?null:{parent:Pe._currentValue,pool:e}}var ds=Error(l(460)),ko=Error(l(474)),bl=Error(l(542)),vl={then:function(){}};function qf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Gf(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(pn,pn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xf(e),e;default:if(typeof t.status=="string")t.then(pn,pn);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(l(482));e=t,e.status="pending",e.then(function(s){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=s}},function(s){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=s}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xf(e),e}throw Ma=t,ds}}function Aa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ma=n,ds):n}}var Ma=null;function Yf(){if(Ma===null)throw Error(l(459));var e=Ma;return Ma=null,e}function Xf(e){if(e===ds||e===bl)throw Error(l(483))}var fs=null,ni=0;function Sl(e){var t=ni;return ni+=1,fs===null&&(fs=[]),Gf(fs,e,t)}function ai(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function jl(e,t){throw t.$$typeof===S?Error(l(525)):(e=Object.prototype.toString.call(t),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Kf(e){function t(A,w){if(e){var E=A.deletions;E===null?(A.deletions=[w],A.flags|=16):E.push(w)}}function n(A,w){if(!e)return null;for(;w!==null;)t(A,w),w=w.sibling;return null}function s(A){for(var w=new Map;A!==null;)A.key!==null?w.set(A.key,A):w.set(A.index,A),A=A.sibling;return w}function r(A,w){return A=gn(A,w),A.index=0,A.sibling=null,A}function u(A,w,E){return A.index=E,e?(E=A.alternate,E!==null?(E=E.index,E<w?(A.flags|=67108866,w):E):(A.flags|=67108866,w)):(A.flags|=1048576,w)}function m(A){return e&&A.alternate===null&&(A.flags|=67108866),A}function y(A,w,E,q){return w===null||w.tag!==6?(w=jo(E,A.mode,q),w.return=A,w):(w=r(w,E),w.return=A,w)}function N(A,w,E,q){var le=E.type;return le===O?H(A,w,E.props.children,q,E.key):w!==null&&(w.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===W&&Aa(le)===w.type)?(w=r(w,E.props),ai(w,E),w.return=A,w):(w=ml(E.type,E.key,E.props,null,A.mode,q),ai(w,E),w.return=A,w)}function D(A,w,E,q){return w===null||w.tag!==4||w.stateNode.containerInfo!==E.containerInfo||w.stateNode.implementation!==E.implementation?(w=No(E,A.mode,q),w.return=A,w):(w=r(w,E.children||[]),w.return=A,w)}function H(A,w,E,q,le){return w===null||w.tag!==7?(w=Sa(E,A.mode,q,le),w.return=A,w):(w=r(w,E),w.return=A,w)}function Y(A,w,E){if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return w=jo(""+w,A.mode,E),w.return=A,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case T:return E=ml(w.type,w.key,w.props,null,A.mode,E),ai(E,w),E.return=A,E;case C:return w=No(w,A.mode,E),w.return=A,w;case W:return w=Aa(w),Y(A,w,E)}if(Me(w)||P(w))return w=Sa(w,A.mode,E,null),w.return=A,w;if(typeof w.then=="function")return Y(A,Sl(w),E);if(w.$$typeof===G)return Y(A,gl(A,w),E);jl(A,w)}return null}function z(A,w,E,q){var le=w!==null?w.key:null;if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return le!==null?null:y(A,w,""+E,q);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case T:return E.key===le?N(A,w,E,q):null;case C:return E.key===le?D(A,w,E,q):null;case W:return E=Aa(E),z(A,w,E,q)}if(Me(E)||P(E))return le!==null?null:H(A,w,E,q,null);if(typeof E.then=="function")return z(A,w,Sl(E),q);if(E.$$typeof===G)return z(A,w,gl(A,E),q);jl(A,E)}return null}function V(A,w,E,q,le){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return A=A.get(E)||null,y(w,A,""+q,le);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case T:return A=A.get(q.key===null?E:q.key)||null,N(w,A,q,le);case C:return A=A.get(q.key===null?E:q.key)||null,D(w,A,q,le);case W:return q=Aa(q),V(A,w,E,q,le)}if(Me(q)||P(q))return A=A.get(E)||null,H(w,A,q,le,null);if(typeof q.then=="function")return V(A,w,E,Sl(q),le);if(q.$$typeof===G)return V(A,w,E,gl(w,q),le);jl(w,q)}return null}function ae(A,w,E,q){for(var le=null,Te=null,ie=w,xe=w=0,Se=null;ie!==null&&xe<E.length;xe++){ie.index>xe?(Se=ie,ie=null):Se=ie.sibling;var Ae=z(A,ie,E[xe],q);if(Ae===null){ie===null&&(ie=Se);break}e&&ie&&Ae.alternate===null&&t(A,ie),w=u(Ae,w,xe),Te===null?le=Ae:Te.sibling=Ae,Te=Ae,ie=Se}if(xe===E.length)return n(A,ie),je&&yn(A,xe),le;if(ie===null){for(;xe<E.length;xe++)ie=Y(A,E[xe],q),ie!==null&&(w=u(ie,w,xe),Te===null?le=ie:Te.sibling=ie,Te=ie);return je&&yn(A,xe),le}for(ie=s(ie);xe<E.length;xe++)Se=V(ie,A,xe,E[xe],q),Se!==null&&(e&&Se.alternate!==null&&ie.delete(Se.key===null?xe:Se.key),w=u(Se,w,xe),Te===null?le=Se:Te.sibling=Se,Te=Se);return e&&ie.forEach(function(sa){return t(A,sa)}),je&&yn(A,xe),le}function ce(A,w,E,q){if(E==null)throw Error(l(151));for(var le=null,Te=null,ie=w,xe=w=0,Se=null,Ae=E.next();ie!==null&&!Ae.done;xe++,Ae=E.next()){ie.index>xe?(Se=ie,ie=null):Se=ie.sibling;var sa=z(A,ie,Ae.value,q);if(sa===null){ie===null&&(ie=Se);break}e&&ie&&sa.alternate===null&&t(A,ie),w=u(sa,w,xe),Te===null?le=sa:Te.sibling=sa,Te=sa,ie=Se}if(Ae.done)return n(A,ie),je&&yn(A,xe),le;if(ie===null){for(;!Ae.done;xe++,Ae=E.next())Ae=Y(A,Ae.value,q),Ae!==null&&(w=u(Ae,w,xe),Te===null?le=Ae:Te.sibling=Ae,Te=Ae);return je&&yn(A,xe),le}for(ie=s(ie);!Ae.done;xe++,Ae=E.next())Ae=V(ie,A,xe,Ae.value,q),Ae!==null&&(e&&Ae.alternate!==null&&ie.delete(Ae.key===null?xe:Ae.key),w=u(Ae,w,xe),Te===null?le=Ae:Te.sibling=Ae,Te=Ae);return e&&ie.forEach(function(cv){return t(A,cv)}),je&&yn(A,xe),le}function ke(A,w,E,q){if(typeof E=="object"&&E!==null&&E.type===O&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case T:e:{for(var le=E.key;w!==null;){if(w.key===le){if(le=E.type,le===O){if(w.tag===7){n(A,w.sibling),q=r(w,E.props.children),q.return=A,A=q;break e}}else if(w.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===W&&Aa(le)===w.type){n(A,w.sibling),q=r(w,E.props),ai(q,E),q.return=A,A=q;break e}n(A,w);break}else t(A,w);w=w.sibling}E.type===O?(q=Sa(E.props.children,A.mode,q,E.key),q.return=A,A=q):(q=ml(E.type,E.key,E.props,null,A.mode,q),ai(q,E),q.return=A,A=q)}return m(A);case C:e:{for(le=E.key;w!==null;){if(w.key===le)if(w.tag===4&&w.stateNode.containerInfo===E.containerInfo&&w.stateNode.implementation===E.implementation){n(A,w.sibling),q=r(w,E.children||[]),q.return=A,A=q;break e}else{n(A,w);break}else t(A,w);w=w.sibling}q=No(E,A.mode,q),q.return=A,A=q}return m(A);case W:return E=Aa(E),ke(A,w,E,q)}if(Me(E))return ae(A,w,E,q);if(P(E)){if(le=P(E),typeof le!="function")throw Error(l(150));return E=le.call(E),ce(A,w,E,q)}if(typeof E.then=="function")return ke(A,w,Sl(E),q);if(E.$$typeof===G)return ke(A,w,gl(A,E),q);jl(A,E)}return typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint"?(E=""+E,w!==null&&w.tag===6?(n(A,w.sibling),q=r(w,E),q.return=A,A=q):(n(A,w),q=jo(E,A.mode,q),q.return=A,A=q),m(A)):n(A,w)}return function(A,w,E,q){try{ni=0;var le=ke(A,w,E,q);return fs=null,le}catch(ie){if(ie===ds||ie===bl)throw ie;var Te=Et(29,ie,null,A.mode);return Te.lanes=q,Te.return=A,Te}finally{}}}var Ca=Kf(!0),Qf=Kf(!1),qn=!1;function Vo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Gn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Yn(e,t,n){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Ce&2)!==0){var r=s.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),s.pending=t,t=hl(e),Ef(e,null,n),t}return fl(e,s,t,n),hl(e)}function si(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,_d(e,n)}}function Bo(e,t){var n=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var r=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var m={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?r=u=m:u=u.next=m,n=n.next}while(n!==null);u===null?r=u=t:u=u.next=t}else r=u=t;n={baseState:s.baseState,firstBaseUpdate:r,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Lo=!1;function ii(){if(Lo){var e=us;if(e!==null)throw e}}function li(e,t,n,s){Lo=!1;var r=e.updateQueue;qn=!1;var u=r.firstBaseUpdate,m=r.lastBaseUpdate,y=r.shared.pending;if(y!==null){r.shared.pending=null;var N=y,D=N.next;N.next=null,m===null?u=D:m.next=D,m=N;var H=e.alternate;H!==null&&(H=H.updateQueue,y=H.lastBaseUpdate,y!==m&&(y===null?H.firstBaseUpdate=D:y.next=D,H.lastBaseUpdate=N))}if(u!==null){var Y=r.baseState;m=0,H=D=N=null,y=u;do{var z=y.lane&-536870913,V=z!==y.lane;if(V?(ve&z)===z:(s&z)===z){z!==0&&z===cs&&(Lo=!0),H!==null&&(H=H.next={lane:0,tag:y.tag,payload:y.payload,callback:null,next:null});e:{var ae=e,ce=y;z=t;var ke=n;switch(ce.tag){case 1:if(ae=ce.payload,typeof ae=="function"){Y=ae.call(ke,Y,z);break e}Y=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ce.payload,z=typeof ae=="function"?ae.call(ke,Y,z):ae,z==null)break e;Y=v({},Y,z);break e;case 2:qn=!0}}z=y.callback,z!==null&&(e.flags|=64,V&&(e.flags|=8192),V=r.callbacks,V===null?r.callbacks=[z]:V.push(z))}else V={lane:z,tag:y.tag,payload:y.payload,callback:y.callback,next:null},H===null?(D=H=V,N=Y):H=H.next=V,m|=z;if(y=y.next,y===null){if(y=r.shared.pending,y===null)break;V=y,y=V.next,V.next=null,r.lastBaseUpdate=V,r.shared.pending=null}}while(!0);H===null&&(N=Y),r.baseState=N,r.firstBaseUpdate=D,r.lastBaseUpdate=H,u===null&&(r.shared.lanes=0),Pn|=m,e.lanes=m,e.memoizedState=Y}}function Zf(e,t){if(typeof e!="function")throw Error(l(191,e));e.call(t)}function Pf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Zf(n[e],t)}var hs=j(null),Nl=j(0);function Jf(e,t){e=En,$(Nl,e),$(hs,t),En=e|t.baseLanes}function Uo(){$(Nl,En),$(hs,hs.current)}function Ho(){En=Nl.current,_(hs),_(Nl)}var Dt=j(null),Xt=null;function Xn(e){var t=e.alternate;$(Qe,Qe.current&1),$(Dt,e),Xt===null&&(t===null||hs.current!==null||t.memoizedState!==null)&&(Xt=e)}function qo(e){$(Qe,Qe.current),$(Dt,e),Xt===null&&(Xt=e)}function Ff(e){e.tag===22?($(Qe,Qe.current),$(Dt,e),Xt===null&&(Xt=e)):Kn()}function Kn(){$(Qe,Qe.current),$(Dt,Dt.current)}function Rt(e){_(Dt),Xt===e&&(Xt=null),_(Qe)}var Qe=j(0);function wl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Zc(n)||Pc(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Sn=0,me=null,ze=null,Je=null,Tl=!1,ms=!1,Ea=!1,Al=0,ri=0,ps=null,Iy=0;function Ge(){throw Error(l(321))}function Go(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ct(e[n],t[n]))return!1;return!0}function Yo(e,t,n,s,r,u){return Sn=u,me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?Oh:sc,Ea=!1,u=n(s,r),Ea=!1,ms&&(u=Wf(t,n,s,r)),$f(e),u}function $f(e){R.H=ui;var t=ze!==null&&ze.next!==null;if(Sn=0,Je=ze=me=null,Tl=!1,ri=0,ps=null,t)throw Error(l(300));e===null||Fe||(e=e.dependencies,e!==null&&xl(e)&&(Fe=!0))}function Wf(e,t,n,s){me=e;var r=0;do{if(ms&&(ps=null),ri=0,ms=!1,25<=r)throw Error(l(301));if(r+=1,Je=ze=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}R.H=kh,u=t(n,s)}while(ms);return u}function eb(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?oi(t):t,e=e.useState()[0],(ze!==null?ze.memoizedState:null)!==e&&(me.flags|=1024),t}function Xo(){var e=Al!==0;return Al=0,e}function Ko(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Qo(e){if(Tl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Tl=!1}Sn=0,Je=ze=me=null,ms=!1,ri=Al=0,ps=null}function gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?me.memoizedState=Je=e:Je=Je.next=e,Je}function Ze(){if(ze===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=ze.next;var t=Je===null?me.memoizedState:Je.next;if(t!==null)Je=t,ze=e;else{if(e===null)throw me.alternate===null?Error(l(467)):Error(l(310));ze=e,e={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},Je===null?me.memoizedState=Je=e:Je=Je.next=e}return Je}function Ml(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function oi(e){var t=ri;return ri+=1,ps===null&&(ps=[]),e=Gf(ps,e,t),t=me,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?Oh:sc),e}function Cl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return oi(e);if(e.$$typeof===G)return ot(e)}throw Error(l(438,String(e)))}function Zo(e){var t=null,n=me.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var s=me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(t={data:s.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Ml(),me.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),s=0;s<e;s++)n[s]=k;return t.index++,n}function jn(e,t){return typeof t=="function"?t(e):t}function El(e){var t=Ze();return Po(t,ze,e)}function Po(e,t,n){var s=e.queue;if(s===null)throw Error(l(311));s.lastRenderedReducer=n;var r=e.baseQueue,u=s.pending;if(u!==null){if(r!==null){var m=r.next;r.next=u.next,u.next=m}t.baseQueue=r=u,s.pending=null}if(u=e.baseState,r===null)e.memoizedState=u;else{t=r.next;var y=m=null,N=null,D=t,H=!1;do{var Y=D.lane&-536870913;if(Y!==D.lane?(ve&Y)===Y:(Sn&Y)===Y){var z=D.revertLane;if(z===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),Y===cs&&(H=!0);else if((Sn&z)===z){D=D.next,z===cs&&(H=!0);continue}else Y={lane:0,revertLane:D.revertLane,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},N===null?(y=N=Y,m=u):N=N.next=Y,me.lanes|=z,Pn|=z;Y=D.action,Ea&&n(u,Y),u=D.hasEagerState?D.eagerState:n(u,Y)}else z={lane:Y,revertLane:D.revertLane,gesture:D.gesture,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},N===null?(y=N=z,m=u):N=N.next=z,me.lanes|=Y,Pn|=Y;D=D.next}while(D!==null&&D!==t);if(N===null?m=u:N.next=y,!Ct(u,e.memoizedState)&&(Fe=!0,H&&(n=us,n!==null)))throw n;e.memoizedState=u,e.baseState=m,e.baseQueue=N,s.lastRenderedState=u}return r===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function Jo(e){var t=Ze(),n=t.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=e;var s=n.dispatch,r=n.pending,u=t.memoizedState;if(r!==null){n.pending=null;var m=r=r.next;do u=e(u,m.action),m=m.next;while(m!==r);Ct(u,t.memoizedState)||(Fe=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),n.lastRenderedState=u}return[u,s]}function If(e,t,n){var s=me,r=Ze(),u=je;if(u){if(n===void 0)throw Error(l(407));n=n()}else n=t();var m=!Ct((ze||r).memoizedState,n);if(m&&(r.memoizedState=n,Fe=!0),r=r.queue,Wo(nh.bind(null,s,r,e),[e]),r.getSnapshot!==t||m||Je!==null&&Je.memoizedState.tag&1){if(s.flags|=2048,xs(9,{destroy:void 0},th.bind(null,s,r,n,t),null),Ve===null)throw Error(l(349));u||(Sn&127)!==0||eh(s,t,n)}return n}function eh(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=me.updateQueue,t===null?(t=Ml(),me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function th(e,t,n,s){t.value=n,t.getSnapshot=s,ah(t)&&sh(e)}function nh(e,t,n){return n(function(){ah(t)&&sh(e)})}function ah(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ct(e,n)}catch{return!0}}function sh(e){var t=va(e,2);t!==null&&At(t,e,2)}function Fo(e){var t=gt();if(typeof e=="function"){var n=e;if(e=n(),Ea){nn(!0);try{n()}finally{nn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jn,lastRenderedState:e},t}function ih(e,t,n,s){return e.baseState=n,Po(e,ze,typeof s=="function"?s:jn)}function tb(e,t,n,s,r){if(zl(e))throw Error(l(485));if(e=t.action,e!==null){var u={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};R.T!==null?n(!0):u.isTransition=!1,s(u),n=t.pending,n===null?(u.next=t.pending=u,lh(t,u)):(u.next=n.next,t.pending=n.next=u)}}function lh(e,t){var n=t.action,s=t.payload,r=e.state;if(t.isTransition){var u=R.T,m={};R.T=m;try{var y=n(r,s),N=R.S;N!==null&&N(m,y),rh(e,t,y)}catch(D){$o(e,t,D)}finally{u!==null&&m.types!==null&&(u.types=m.types),R.T=u}}else try{u=n(r,s),rh(e,t,u)}catch(D){$o(e,t,D)}}function rh(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(s){oh(e,t,s)},function(s){return $o(e,t,s)}):oh(e,t,n)}function oh(e,t,n){t.status="fulfilled",t.value=n,ch(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,lh(e,n)))}function $o(e,t,n){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do t.status="rejected",t.reason=n,ch(t),t=t.next;while(t!==s)}e.action=null}function ch(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function uh(e,t){return t}function dh(e,t){if(je){var n=Ve.formState;if(n!==null){e:{var s=me;if(je){if(Ue){t:{for(var r=Ue,u=Yt;r.nodeType!==8;){if(!u){r=null;break t}if(r=Kt(r.nextSibling),r===null){r=null;break t}}u=r.data,r=u==="F!"||u==="F"?r:null}if(r){Ue=Kt(r.nextSibling),s=r.data==="F!";break e}}Un(s)}s=!1}s&&(t=n[0])}}return n=gt(),n.memoizedState=n.baseState=t,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uh,lastRenderedState:t},n.queue=s,n=Dh.bind(null,me,s),s.dispatch=n,s=Fo(!1),u=ac.bind(null,me,!1,s.queue),s=gt(),r={state:t,dispatch:null,action:e,pending:null},s.queue=r,n=tb.bind(null,me,r,u,n),r.dispatch=n,s.memoizedState=e,[t,n,!1]}function fh(e){var t=Ze();return hh(t,ze,e)}function hh(e,t,n){if(t=Po(e,t,uh)[0],e=El(jn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var s=oi(t)}catch(m){throw m===ds?bl:m}else s=t;t=Ze();var r=t.queue,u=r.dispatch;return n!==t.memoizedState&&(me.flags|=2048,xs(9,{destroy:void 0},nb.bind(null,r,n),null)),[s,u,e]}function nb(e,t){e.action=t}function mh(e){var t=Ze(),n=ze;if(n!==null)return hh(t,n,e);Ze(),t=t.memoizedState,n=Ze();var s=n.queue.dispatch;return n.memoizedState=e,[t,s,!1]}function xs(e,t,n,s){return e={tag:e,create:n,deps:s,inst:t,next:null},t=me.updateQueue,t===null&&(t=Ml(),me.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(s=n.next,n.next=e,e.next=s,t.lastEffect=e),e}function ph(){return Ze().memoizedState}function Dl(e,t,n,s){var r=gt();me.flags|=e,r.memoizedState=xs(1|t,{destroy:void 0},n,s===void 0?null:s)}function Rl(e,t,n,s){var r=Ze();s=s===void 0?null:s;var u=r.memoizedState.inst;ze!==null&&s!==null&&Go(s,ze.memoizedState.deps)?r.memoizedState=xs(t,u,n,s):(me.flags|=e,r.memoizedState=xs(1|t,u,n,s))}function xh(e,t){Dl(8390656,8,e,t)}function Wo(e,t){Rl(2048,8,e,t)}function ab(e){me.flags|=4;var t=me.updateQueue;if(t===null)t=Ml(),me.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function gh(e){var t=Ze().memoizedState;return ab({ref:t,nextImpl:e}),function(){if((Ce&2)!==0)throw Error(l(440));return t.impl.apply(void 0,arguments)}}function yh(e,t){return Rl(4,2,e,t)}function bh(e,t){return Rl(4,4,e,t)}function vh(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Sh(e,t,n){n=n!=null?n.concat([e]):null,Rl(4,4,vh.bind(null,t,e),n)}function Io(){}function jh(e,t){var n=Ze();t=t===void 0?null:t;var s=n.memoizedState;return t!==null&&Go(t,s[1])?s[0]:(n.memoizedState=[e,t],e)}function Nh(e,t){var n=Ze();t=t===void 0?null:t;var s=n.memoizedState;if(t!==null&&Go(t,s[1]))return s[0];if(s=e(),Ea){nn(!0);try{e()}finally{nn(!1)}}return n.memoizedState=[s,t],s}function ec(e,t,n){return n===void 0||(Sn&1073741824)!==0&&(ve&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=wm(),me.lanes|=e,Pn|=e,n)}function wh(e,t,n,s){return Ct(n,t)?n:hs.current!==null?(e=ec(e,n,s),Ct(e,t)||(Fe=!0),e):(Sn&42)===0||(Sn&1073741824)!==0&&(ve&261930)===0?(Fe=!0,e.memoizedState=n):(e=wm(),me.lanes|=e,Pn|=e,t)}function Th(e,t,n,s,r){var u=F.p;F.p=u!==0&&8>u?u:8;var m=R.T,y={};R.T=y,ac(e,!1,t,n);try{var N=r(),D=R.S;if(D!==null&&D(y,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var H=Wy(N,s);ci(e,t,H,kt(e))}else ci(e,t,s,kt(e))}catch(Y){ci(e,t,{then:function(){},status:"rejected",reason:Y},kt())}finally{F.p=u,m!==null&&y.types!==null&&(m.types=y.types),R.T=m}}function sb(){}function tc(e,t,n,s){if(e.tag!==5)throw Error(l(476));var r=Ah(e).queue;Th(e,r,t,I,n===null?sb:function(){return Mh(e),n(s)})}function Ah(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:I,baseState:I,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jn,lastRenderedState:I},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Mh(e){var t=Ah(e);t.next===null&&(t=e.alternate.memoizedState),ci(e,t.next.queue,{},kt())}function nc(){return ot(Ai)}function Ch(){return Ze().memoizedState}function Eh(){return Ze().memoizedState}function ib(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kt();e=Gn(n);var s=Yn(t,e,n);s!==null&&(At(s,t,n),si(s,t,n)),t={cache:Ro()},e.payload=t;return}t=t.return}}function lb(e,t,n){var s=kt();n={lane:s,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zl(e)?Rh(t,n):(n=vo(e,t,n,s),n!==null&&(At(n,e,s),zh(n,t,s)))}function Dh(e,t,n){var s=kt();ci(e,t,n,s)}function ci(e,t,n,s){var r={lane:s,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zl(e))Rh(t,r);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var m=t.lastRenderedState,y=u(m,n);if(r.hasEagerState=!0,r.eagerState=y,Ct(y,m))return fl(e,t,r,0),Ve===null&&dl(),!1}catch{}finally{}if(n=vo(e,t,r,s),n!==null)return At(n,e,s),zh(n,t,s),!0}return!1}function ac(e,t,n,s){if(s={lane:2,revertLane:Vc(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},zl(e)){if(t)throw Error(l(479))}else t=vo(e,n,s,2),t!==null&&At(t,e,2)}function zl(e){var t=e.alternate;return e===me||t!==null&&t===me}function Rh(e,t){ms=Tl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zh(e,t,n){if((n&4194048)!==0){var s=t.lanes;s&=e.pendingLanes,n|=s,t.lanes=n,_d(e,n)}}var ui={readContext:ot,use:Cl,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge};ui.useEffectEvent=Ge;var Oh={readContext:ot,use:Cl,useCallback:function(e,t){return gt().memoizedState=[e,t===void 0?null:t],e},useContext:ot,useEffect:xh,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Dl(4194308,4,vh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Dl(4194308,4,e,t)},useInsertionEffect:function(e,t){Dl(4,2,e,t)},useMemo:function(e,t){var n=gt();t=t===void 0?null:t;var s=e();if(Ea){nn(!0);try{e()}finally{nn(!1)}}return n.memoizedState=[s,t],s},useReducer:function(e,t,n){var s=gt();if(n!==void 0){var r=n(t);if(Ea){nn(!0);try{n(t)}finally{nn(!1)}}}else r=t;return s.memoizedState=s.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},s.queue=e,e=e.dispatch=lb.bind(null,me,e),[s.memoizedState,e]},useRef:function(e){var t=gt();return e={current:e},t.memoizedState=e},useState:function(e){e=Fo(e);var t=e.queue,n=Dh.bind(null,me,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Io,useDeferredValue:function(e,t){var n=gt();return ec(n,e,t)},useTransition:function(){var e=Fo(!1);return e=Th.bind(null,me,e.queue,!0,!1),gt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var s=me,r=gt();if(je){if(n===void 0)throw Error(l(407));n=n()}else{if(n=t(),Ve===null)throw Error(l(349));(ve&127)!==0||eh(s,t,n)}r.memoizedState=n;var u={value:n,getSnapshot:t};return r.queue=u,xh(nh.bind(null,s,u,e),[e]),s.flags|=2048,xs(9,{destroy:void 0},th.bind(null,s,u,n,t),null),n},useId:function(){var e=gt(),t=Ve.identifierPrefix;if(je){var n=sn,s=an;n=(s&~(1<<32-pt(s)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Al++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Iy++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:nc,useFormState:dh,useActionState:dh,useOptimistic:function(e){var t=gt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ac.bind(null,me,!0,n),n.dispatch=t,[e,t]},useMemoCache:Zo,useCacheRefresh:function(){return gt().memoizedState=ib.bind(null,me)},useEffectEvent:function(e){var t=gt(),n={impl:e};return t.memoizedState=n,function(){if((Ce&2)!==0)throw Error(l(440));return n.impl.apply(void 0,arguments)}}},sc={readContext:ot,use:Cl,useCallback:jh,useContext:ot,useEffect:Wo,useImperativeHandle:Sh,useInsertionEffect:yh,useLayoutEffect:bh,useMemo:Nh,useReducer:El,useRef:ph,useState:function(){return El(jn)},useDebugValue:Io,useDeferredValue:function(e,t){var n=Ze();return wh(n,ze.memoizedState,e,t)},useTransition:function(){var e=El(jn)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:oi(e),t]},useSyncExternalStore:If,useId:Ch,useHostTransitionStatus:nc,useFormState:fh,useActionState:fh,useOptimistic:function(e,t){var n=Ze();return ih(n,ze,e,t)},useMemoCache:Zo,useCacheRefresh:Eh};sc.useEffectEvent=gh;var kh={readContext:ot,use:Cl,useCallback:jh,useContext:ot,useEffect:Wo,useImperativeHandle:Sh,useInsertionEffect:yh,useLayoutEffect:bh,useMemo:Nh,useReducer:Jo,useRef:ph,useState:function(){return Jo(jn)},useDebugValue:Io,useDeferredValue:function(e,t){var n=Ze();return ze===null?ec(n,e,t):wh(n,ze.memoizedState,e,t)},useTransition:function(){var e=Jo(jn)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:oi(e),t]},useSyncExternalStore:If,useId:Ch,useHostTransitionStatus:nc,useFormState:mh,useActionState:mh,useOptimistic:function(e,t){var n=Ze();return ze!==null?ih(n,ze,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Zo,useCacheRefresh:Eh};kh.useEffectEvent=gh;function ic(e,t,n,s){t=e.memoizedState,n=n(s,t),n=n==null?t:v({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var lc={enqueueSetState:function(e,t,n){e=e._reactInternals;var s=kt(),r=Gn(s);r.payload=t,n!=null&&(r.callback=n),t=Yn(e,r,s),t!==null&&(At(t,e,s),si(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var s=kt(),r=Gn(s);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=Yn(e,r,s),t!==null&&(At(t,e,s),si(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kt(),s=Gn(n);s.tag=2,t!=null&&(s.callback=t),t=Yn(e,s,n),t!==null&&(At(t,e,n),si(t,e,n))}};function Vh(e,t,n,s,r,u,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,u,m):t.prototype&&t.prototype.isPureReactComponent?!Fs(n,s)||!Fs(r,u):!0}function _h(e,t,n,s){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,s),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,s),t.state!==e&&lc.enqueueReplaceState(t,t.state,null)}function Da(e,t){var n=t;if("ref"in t){n={};for(var s in t)s!=="ref"&&(n[s]=t[s])}if(e=e.defaultProps){n===t&&(n=v({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function Bh(e){ul(e)}function Lh(e){console.error(e)}function Uh(e){ul(e)}function Ol(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(s){setTimeout(function(){throw s})}}function Hh(e,t,n){try{var s=e.onCaughtError;s(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function rc(e,t,n){return n=Gn(n),n.tag=3,n.payload={element:null},n.callback=function(){Ol(e,t)},n}function qh(e){return e=Gn(e),e.tag=3,e}function Gh(e,t,n,s){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var u=s.value;e.payload=function(){return r(u)},e.callback=function(){Hh(t,n,s)}}var m=n.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(e.callback=function(){Hh(t,n,s),typeof r!="function"&&(Jn===null?Jn=new Set([this]):Jn.add(this));var y=s.stack;this.componentDidCatch(s.value,{componentStack:y!==null?y:""})})}function rb(e,t,n,s,r){if(n.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(t=n.alternate,t!==null&&os(t,n,r,!0),n=Dt.current,n!==null){switch(n.tag){case 31:case 13:return Xt===null?Kl():n.alternate===null&&Ye===0&&(Ye=3),n.flags&=-257,n.flags|=65536,n.lanes=r,s===vl?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([s]):t.add(s),zc(e,s,r)),!1;case 22:return n.flags|=65536,s===vl?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([s])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([s]):n.add(s)),zc(e,s,r)),!1}throw Error(l(435,n.tag))}return zc(e,s,r),Kl(),!1}if(je)return t=Dt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,s!==Ao&&(e=Error(l(422),{cause:s}),Is(Ht(e,n)))):(s!==Ao&&(t=Error(l(423),{cause:s}),Is(Ht(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,s=Ht(s,n),r=rc(e.stateNode,s,r),Bo(e,r),Ye!==4&&(Ye=2)),!1;var u=Error(l(520),{cause:s});if(u=Ht(u,n),yi===null?yi=[u]:yi.push(u),Ye!==4&&(Ye=2),t===null)return!0;s=Ht(s,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=rc(n.stateNode,s,e),Bo(n,e),!1;case 1:if(t=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Jn===null||!Jn.has(u))))return n.flags|=65536,r&=-r,n.lanes|=r,r=qh(r),Gh(r,e,n,s),Bo(n,r),!1}n=n.return}while(n!==null);return!1}var oc=Error(l(461)),Fe=!1;function ct(e,t,n,s){t.child=e===null?Qf(t,null,n,s):Ca(t,e.child,n,s)}function Yh(e,t,n,s,r){n=n.render;var u=t.ref;if("ref"in s){var m={};for(var y in s)y!=="ref"&&(m[y]=s[y])}else m=s;return wa(t),s=Yo(e,t,n,m,u,r),y=Xo(),e!==null&&!Fe?(Ko(e,t,r),Nn(e,t,r)):(je&&y&&wo(t),t.flags|=1,ct(e,t,s,r),t.child)}function Xh(e,t,n,s,r){if(e===null){var u=n.type;return typeof u=="function"&&!So(u)&&u.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=u,Kh(e,t,u,s,r)):(e=ml(n.type,null,s,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!xc(e,r)){var m=u.memoizedProps;if(n=n.compare,n=n!==null?n:Fs,n(m,s)&&e.ref===t.ref)return Nn(e,t,r)}return t.flags|=1,e=gn(u,s),e.ref=t.ref,e.return=t,t.child=e}function Kh(e,t,n,s,r){if(e!==null){var u=e.memoizedProps;if(Fs(u,s)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=s=u,xc(e,r))(e.flags&131072)!==0&&(Fe=!0);else return t.lanes=e.lanes,Nn(e,t,r)}return cc(e,t,n,s,r)}function Qh(e,t,n,s){var r=s.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,e!==null){for(s=t.child=e.child,r=0;s!==null;)r=r|s.lanes|s.childLanes,s=s.sibling;s=r&~u}else s=0,t.child=null;return Zh(e,t,u,n,s)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&yl(t,u!==null?u.cachePool:null),u!==null?Jf(t,u):Uo(),Ff(t);else return s=t.lanes=536870912,Zh(e,t,u!==null?u.baseLanes|n:n,n,s)}else u!==null?(yl(t,u.cachePool),Jf(t,u),Kn(),t.memoizedState=null):(e!==null&&yl(t,null),Uo(),Kn());return ct(e,t,r,n),t.child}function di(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Zh(e,t,n,s,r){var u=Oo();return u=u===null?null:{parent:Pe._currentValue,pool:u},t.memoizedState={baseLanes:n,cachePool:u},e!==null&&yl(t,null),Uo(),Ff(t),e!==null&&os(e,t,s,!0),t.childLanes=r,null}function kl(e,t){return t=_l({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ph(e,t,n){return Ca(t,e.child,null,n),e=kl(t,t.pendingProps),e.flags|=2,Rt(t),t.memoizedState=null,e}function ob(e,t,n){var s=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(je){if(s.mode==="hidden")return e=kl(t,s),t.lanes=536870912,di(null,e);if(qo(t),(e=Ue)?(e=l0(e,Yt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bn!==null?{id:an,overflow:sn}:null,retryLane:536870912,hydrationErrors:null},n=Rf(e),n.return=t,t.child=n,rt=t,Ue=null)):e=null,e===null)throw Un(t);return t.lanes=536870912,null}return kl(t,s)}var u=e.memoizedState;if(u!==null){var m=u.dehydrated;if(qo(t),r)if(t.flags&256)t.flags&=-257,t=Ph(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(l(558));else if(Fe||os(e,t,n,!1),r=(n&e.childLanes)!==0,Fe||r){if(s=Ve,s!==null&&(m=Bd(s,n),m!==0&&m!==u.retryLane))throw u.retryLane=m,va(e,m),At(s,e,m),oc;Kl(),t=Ph(e,t,n)}else e=u.treeContext,Ue=Kt(m.nextSibling),rt=t,je=!0,Ln=null,Yt=!1,e!==null&&kf(t,e),t=kl(t,s),t.flags|=4096;return t}return e=gn(e.child,{mode:s.mode,children:s.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Vl(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(l(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function cc(e,t,n,s,r){return wa(t),n=Yo(e,t,n,s,void 0,r),s=Xo(),e!==null&&!Fe?(Ko(e,t,r),Nn(e,t,r)):(je&&s&&wo(t),t.flags|=1,ct(e,t,n,r),t.child)}function Jh(e,t,n,s,r,u){return wa(t),t.updateQueue=null,n=Wf(t,s,n,r),$f(e),s=Xo(),e!==null&&!Fe?(Ko(e,t,u),Nn(e,t,u)):(je&&s&&wo(t),t.flags|=1,ct(e,t,n,u),t.child)}function Fh(e,t,n,s,r){if(wa(t),t.stateNode===null){var u=ss,m=n.contextType;typeof m=="object"&&m!==null&&(u=ot(m)),u=new n(s,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=lc,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=s,u.state=t.memoizedState,u.refs={},Vo(t),m=n.contextType,u.context=typeof m=="object"&&m!==null?ot(m):ss,u.state=t.memoizedState,m=n.getDerivedStateFromProps,typeof m=="function"&&(ic(t,n,m,s),u.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&lc.enqueueReplaceState(u,u.state,null),li(t,s,u,r),ii(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),s=!0}else if(e===null){u=t.stateNode;var y=t.memoizedProps,N=Da(n,y);u.props=N;var D=u.context,H=n.contextType;m=ss,typeof H=="object"&&H!==null&&(m=ot(H));var Y=n.getDerivedStateFromProps;H=typeof Y=="function"||typeof u.getSnapshotBeforeUpdate=="function",y=t.pendingProps!==y,H||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(y||D!==m)&&_h(t,u,s,m),qn=!1;var z=t.memoizedState;u.state=z,li(t,s,u,r),ii(),D=t.memoizedState,y||z!==D||qn?(typeof Y=="function"&&(ic(t,n,Y,s),D=t.memoizedState),(N=qn||Vh(t,n,N,s,z,D,m))?(H||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=s,t.memoizedState=D),u.props=s,u.state=D,u.context=m,s=N):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),s=!1)}else{u=t.stateNode,_o(e,t),m=t.memoizedProps,H=Da(n,m),u.props=H,Y=t.pendingProps,z=u.context,D=n.contextType,N=ss,typeof D=="object"&&D!==null&&(N=ot(D)),y=n.getDerivedStateFromProps,(D=typeof y=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==Y||z!==N)&&_h(t,u,s,N),qn=!1,z=t.memoizedState,u.state=z,li(t,s,u,r),ii();var V=t.memoizedState;m!==Y||z!==V||qn||e!==null&&e.dependencies!==null&&xl(e.dependencies)?(typeof y=="function"&&(ic(t,n,y,s),V=t.memoizedState),(H=qn||Vh(t,n,H,s,z,V,N)||e!==null&&e.dependencies!==null&&xl(e.dependencies))?(D||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,V,N),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,V,N)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),t.memoizedProps=s,t.memoizedState=V),u.props=s,u.state=V,u.context=N,s=H):(typeof u.componentDidUpdate!="function"||m===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),s=!1)}return u=s,Vl(e,t),s=(t.flags&128)!==0,u||s?(u=t.stateNode,n=s&&typeof n.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&s?(t.child=Ca(t,e.child,null,r),t.child=Ca(t,null,n,r)):ct(e,t,n,r),t.memoizedState=u.state,e=t.child):e=Nn(e,t,r),e}function $h(e,t,n,s){return ja(),t.flags|=256,ct(e,t,n,s),t.child}var uc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dc(e){return{baseLanes:e,cachePool:Hf()}}function fc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ot),e}function Wh(e,t,n){var s=t.pendingProps,r=!1,u=(t.flags&128)!==0,m;if((m=u)||(m=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),m&&(r=!0,t.flags&=-129),m=(t.flags&32)!==0,t.flags&=-33,e===null){if(je){if(r?Xn(t):Kn(),(e=Ue)?(e=l0(e,Yt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bn!==null?{id:an,overflow:sn}:null,retryLane:536870912,hydrationErrors:null},n=Rf(e),n.return=t,t.child=n,rt=t,Ue=null)):e=null,e===null)throw Un(t);return Pc(e)?t.lanes=32:t.lanes=536870912,null}var y=s.children;return s=s.fallback,r?(Kn(),r=t.mode,y=_l({mode:"hidden",children:y},r),s=Sa(s,r,n,null),y.return=t,s.return=t,y.sibling=s,t.child=y,s=t.child,s.memoizedState=dc(n),s.childLanes=fc(e,m,n),t.memoizedState=uc,di(null,s)):(Xn(t),hc(t,y))}var N=e.memoizedState;if(N!==null&&(y=N.dehydrated,y!==null)){if(u)t.flags&256?(Xn(t),t.flags&=-257,t=mc(e,t,n)):t.memoizedState!==null?(Kn(),t.child=e.child,t.flags|=128,t=null):(Kn(),y=s.fallback,r=t.mode,s=_l({mode:"visible",children:s.children},r),y=Sa(y,r,n,null),y.flags|=2,s.return=t,y.return=t,s.sibling=y,t.child=s,Ca(t,e.child,null,n),s=t.child,s.memoizedState=dc(n),s.childLanes=fc(e,m,n),t.memoizedState=uc,t=di(null,s));else if(Xn(t),Pc(y)){if(m=y.nextSibling&&y.nextSibling.dataset,m)var D=m.dgst;m=D,s=Error(l(419)),s.stack="",s.digest=m,Is({value:s,source:null,stack:null}),t=mc(e,t,n)}else if(Fe||os(e,t,n,!1),m=(n&e.childLanes)!==0,Fe||m){if(m=Ve,m!==null&&(s=Bd(m,n),s!==0&&s!==N.retryLane))throw N.retryLane=s,va(e,s),At(m,e,s),oc;Zc(y)||Kl(),t=mc(e,t,n)}else Zc(y)?(t.flags|=192,t.child=e.child,t=null):(e=N.treeContext,Ue=Kt(y.nextSibling),rt=t,je=!0,Ln=null,Yt=!1,e!==null&&kf(t,e),t=hc(t,s.children),t.flags|=4096);return t}return r?(Kn(),y=s.fallback,r=t.mode,N=e.child,D=N.sibling,s=gn(N,{mode:"hidden",children:s.children}),s.subtreeFlags=N.subtreeFlags&65011712,D!==null?y=gn(D,y):(y=Sa(y,r,n,null),y.flags|=2),y.return=t,s.return=t,s.sibling=y,t.child=s,di(null,s),s=t.child,y=e.child.memoizedState,y===null?y=dc(n):(r=y.cachePool,r!==null?(N=Pe._currentValue,r=r.parent!==N?{parent:N,pool:N}:r):r=Hf(),y={baseLanes:y.baseLanes|n,cachePool:r}),s.memoizedState=y,s.childLanes=fc(e,m,n),t.memoizedState=uc,di(e.child,s)):(Xn(t),n=e.child,e=n.sibling,n=gn(n,{mode:"visible",children:s.children}),n.return=t,n.sibling=null,e!==null&&(m=t.deletions,m===null?(t.deletions=[e],t.flags|=16):m.push(e)),t.child=n,t.memoizedState=null,n)}function hc(e,t){return t=_l({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function _l(e,t){return e=Et(22,e,null,t),e.lanes=0,e}function mc(e,t,n){return Ca(t,e.child,null,n),e=hc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ih(e,t,n){e.lanes|=t;var s=e.alternate;s!==null&&(s.lanes|=t),Eo(e.return,t,n)}function pc(e,t,n,s,r,u){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:r,treeForkCount:u}:(m.isBackwards=t,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=n,m.tailMode=r,m.treeForkCount=u)}function em(e,t,n){var s=t.pendingProps,r=s.revealOrder,u=s.tail;s=s.children;var m=Qe.current,y=(m&2)!==0;if(y?(m=m&1|2,t.flags|=128):m&=1,$(Qe,m),ct(e,t,s,n),s=je?Ws:0,!y&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ih(e,n,t);else if(e.tag===19)Ih(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&wl(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),pc(t,!1,r,n,u,s);break;case"backwards":case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&wl(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}pc(t,!0,n,null,u,s);break;case"together":pc(t,!1,null,null,void 0,s);break;default:t.memoizedState=null}return t.child}function Nn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Pn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(os(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(l(153));if(t.child!==null){for(e=t.child,n=gn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function xc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&xl(e)))}function cb(e,t,n){switch(t.tag){case 3:st(t,t.stateNode.containerInfo),Hn(t,Pe,e.memoizedState.cache),ja();break;case 27:case 5:ua(t);break;case 4:st(t,t.stateNode.containerInfo);break;case 10:Hn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,qo(t),null;break;case 13:var s=t.memoizedState;if(s!==null)return s.dehydrated!==null?(Xn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Wh(e,t,n):(Xn(t),e=Nn(e,t,n),e!==null?e.sibling:null);Xn(t);break;case 19:var r=(e.flags&128)!==0;if(s=(n&t.childLanes)!==0,s||(os(e,t,n,!1),s=(n&t.childLanes)!==0),r){if(s)return em(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),$(Qe,Qe.current),s)break;return null;case 22:return t.lanes=0,Qh(e,t,n,t.pendingProps);case 24:Hn(t,Pe,e.memoizedState.cache)}return Nn(e,t,n)}function tm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Fe=!0;else{if(!xc(e,n)&&(t.flags&128)===0)return Fe=!1,cb(e,t,n);Fe=(e.flags&131072)!==0}else Fe=!1,je&&(t.flags&1048576)!==0&&Of(t,Ws,t.index);switch(t.lanes=0,t.tag){case 16:e:{var s=t.pendingProps;if(e=Aa(t.elementType),t.type=e,typeof e=="function")So(e)?(s=Da(e,s),t.tag=1,t=Fh(null,t,e,s,n)):(t.tag=0,t=cc(null,t,e,s,n));else{if(e!=null){var r=e.$$typeof;if(r===L){t.tag=11,t=Yh(null,t,e,s,n);break e}else if(r===Z){t.tag=14,t=Xh(null,t,e,s,n);break e}}throw t=de(e)||e,Error(l(306,t,""))}}return t;case 0:return cc(e,t,t.type,t.pendingProps,n);case 1:return s=t.type,r=Da(s,t.pendingProps),Fh(e,t,s,r,n);case 3:e:{if(st(t,t.stateNode.containerInfo),e===null)throw Error(l(387));s=t.pendingProps;var u=t.memoizedState;r=u.element,_o(e,t),li(t,s,null,n);var m=t.memoizedState;if(s=m.cache,Hn(t,Pe,s),s!==u.cache&&Do(t,[Pe],n,!0),ii(),s=m.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:m.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=$h(e,t,s,n);break e}else if(s!==r){r=Ht(Error(l(424)),t),Is(r),t=$h(e,t,s,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ue=Kt(e.firstChild),rt=t,je=!0,Ln=null,Yt=!0,n=Qf(t,null,s,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ja(),s===r){t=Nn(e,t,n);break e}ct(e,t,s,n)}t=t.child}return t;case 26:return Vl(e,t),e===null?(n=f0(t.type,null,t.pendingProps,null))?t.memoizedState=n:je||(n=t.type,e=t.pendingProps,s=Wl(ge.current).createElement(n),s[lt]=t,s[vt]=e,ut(s,n,e),tt(s),t.stateNode=s):t.memoizedState=f0(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ua(t),e===null&&je&&(s=t.stateNode=c0(t.type,t.pendingProps,ge.current),rt=t,Yt=!0,r=Ue,In(t.type)?(Jc=r,Ue=Kt(s.firstChild)):Ue=r),ct(e,t,t.pendingProps.children,n),Vl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&je&&((r=s=Ue)&&(s=Ub(s,t.type,t.pendingProps,Yt),s!==null?(t.stateNode=s,rt=t,Ue=Kt(s.firstChild),Yt=!1,r=!0):r=!1),r||Un(t)),ua(t),r=t.type,u=t.pendingProps,m=e!==null?e.memoizedProps:null,s=u.children,Xc(r,u)?s=null:m!==null&&Xc(r,m)&&(t.flags|=32),t.memoizedState!==null&&(r=Yo(e,t,eb,null,null,n),Ai._currentValue=r),Vl(e,t),ct(e,t,s,n),t.child;case 6:return e===null&&je&&((e=n=Ue)&&(n=Hb(n,t.pendingProps,Yt),n!==null?(t.stateNode=n,rt=t,Ue=null,e=!0):e=!1),e||Un(t)),null;case 13:return Wh(e,t,n);case 4:return st(t,t.stateNode.containerInfo),s=t.pendingProps,e===null?t.child=Ca(t,null,s,n):ct(e,t,s,n),t.child;case 11:return Yh(e,t,t.type,t.pendingProps,n);case 7:return ct(e,t,t.pendingProps,n),t.child;case 8:return ct(e,t,t.pendingProps.children,n),t.child;case 12:return ct(e,t,t.pendingProps.children,n),t.child;case 10:return s=t.pendingProps,Hn(t,t.type,s.value),ct(e,t,s.children,n),t.child;case 9:return r=t.type._context,s=t.pendingProps.children,wa(t),r=ot(r),s=s(r),t.flags|=1,ct(e,t,s,n),t.child;case 14:return Xh(e,t,t.type,t.pendingProps,n);case 15:return Kh(e,t,t.type,t.pendingProps,n);case 19:return em(e,t,n);case 31:return ob(e,t,n);case 22:return Qh(e,t,n,t.pendingProps);case 24:return wa(t),s=ot(Pe),e===null?(r=Oo(),r===null&&(r=Ve,u=Ro(),r.pooledCache=u,u.refCount++,u!==null&&(r.pooledCacheLanes|=n),r=u),t.memoizedState={parent:s,cache:r},Vo(t),Hn(t,Pe,r)):((e.lanes&n)!==0&&(_o(e,t),li(t,null,null,n),ii()),r=e.memoizedState,u=t.memoizedState,r.parent!==s?(r={parent:s,cache:s},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),Hn(t,Pe,s)):(s=u.cache,Hn(t,Pe,s),s!==r.cache&&Do(t,[Pe],n,!0))),ct(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(l(156,t.tag))}function wn(e){e.flags|=4}function gc(e,t,n,s,r){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Cm())e.flags|=8192;else throw Ma=vl,ko}else e.flags&=-16777217}function nm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!g0(t))if(Cm())e.flags|=8192;else throw Ma=vl,ko}function Bl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?hn():536870912,e.lanes|=t,vs|=t)}function fi(e,t){if(!je)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,s=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,s|=r.subtreeFlags&65011712,s|=r.flags&65011712,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,s|=r.subtreeFlags,s|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=s,e.childLanes=n,t}function ub(e,t,n){var s=t.pendingProps;switch(To(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return n=t.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),t.memoizedState.cache!==s&&(t.flags|=2048),vn(Pe),Re(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(rs(t)?wn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Mo())),He(t),null;case 26:var r=t.type,u=t.memoizedState;return e===null?(wn(t),u!==null?(He(t),nm(t,u)):(He(t),gc(t,r,null,s,n))):u?u!==e.memoizedState?(wn(t),He(t),nm(t,u)):(He(t),t.flags&=-16777217):(e=e.memoizedProps,e!==s&&wn(t),He(t),gc(t,r,e,s,n)),null;case 27:if(On(t),n=ge.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&wn(t);else{if(!s){if(t.stateNode===null)throw Error(l(166));return He(t),null}e=te.current,rs(t)?Vf(t):(e=c0(r,s,n),t.stateNode=e,wn(t))}return He(t),null;case 5:if(On(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==s&&wn(t);else{if(!s){if(t.stateNode===null)throw Error(l(166));return He(t),null}if(u=te.current,rs(t))Vf(t);else{var m=Wl(ge.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?m.createElement(r,{is:s.is}):m.createElement(r)}}u[lt]=t,u[vt]=s;e:for(m=t.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}t.stateNode=u;e:switch(ut(u,r,s),r){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&wn(t)}}return He(t),gc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==s&&wn(t);else{if(typeof s!="string"&&t.stateNode===null)throw Error(l(166));if(e=ge.current,rs(t)){if(e=t.stateNode,n=t.memoizedProps,s=null,r=rt,r!==null)switch(r.tag){case 27:case 5:s=r.memoizedProps}e[lt]=t,e=!!(e.nodeValue===n||s!==null&&s.suppressHydrationWarning===!0||Wm(e.nodeValue,n)),e||Un(t,!0)}else e=Wl(e).createTextNode(s),e[lt]=t,t.stateNode=e}return He(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(s=rs(t),n!==null){if(e===null){if(!s)throw Error(l(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(557));e[lt]=t}else ja(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),e=!1}else n=Mo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Rt(t),t):(Rt(t),null);if((t.flags&128)!==0)throw Error(l(558))}return He(t),null;case 13:if(s=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=rs(t),s!==null&&s.dehydrated!==null){if(e===null){if(!r)throw Error(l(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(l(317));r[lt]=t}else ja(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),r=!1}else r=Mo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Rt(t),t):(Rt(t),null)}return Rt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=s!==null,e=e!==null&&e.memoizedState!==null,n&&(s=t.child,r=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(r=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==r&&(s.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Bl(t,t.updateQueue),He(t),null);case 4:return Re(),e===null&&Uc(t.stateNode.containerInfo),He(t),null;case 10:return vn(t.type),He(t),null;case 19:if(_(Qe),s=t.memoizedState,s===null)return He(t),null;if(r=(t.flags&128)!==0,u=s.rendering,u===null)if(r)fi(s,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=wl(e),u!==null){for(t.flags|=128,fi(s,!1),e=u.updateQueue,t.updateQueue=e,Bl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Df(n,e),n=n.sibling;return $(Qe,Qe.current&1|2),je&&yn(t,s.treeForkCount),t.child}e=e.sibling}s.tail!==null&&it()>Gl&&(t.flags|=128,r=!0,fi(s,!1),t.lanes=4194304)}else{if(!r)if(e=wl(u),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Bl(t,e),fi(s,!0),s.tail===null&&s.tailMode==="hidden"&&!u.alternate&&!je)return He(t),null}else 2*it()-s.renderingStartTime>Gl&&n!==536870912&&(t.flags|=128,r=!0,fi(s,!1),t.lanes=4194304);s.isBackwards?(u.sibling=t.child,t.child=u):(e=s.last,e!==null?e.sibling=u:t.child=u,s.last=u)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=it(),e.sibling=null,n=Qe.current,$(Qe,r?n&1|2:n&1),je&&yn(t,s.treeForkCount),e):(He(t),null);case 22:case 23:return Rt(t),Ho(),s=t.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(t.flags|=8192):s&&(t.flags|=8192),s?(n&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),n=t.updateQueue,n!==null&&Bl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),s=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),s!==n&&(t.flags|=2048),e!==null&&_(Ta),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),vn(Pe),He(t),null;case 25:return null;case 30:return null}throw Error(l(156,t.tag))}function db(e,t){switch(To(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return vn(Pe),Re(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return On(t),null;case 31:if(t.memoizedState!==null){if(Rt(t),t.alternate===null)throw Error(l(340));ja()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Rt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(l(340));ja()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _(Qe),null;case 4:return Re(),null;case 10:return vn(t.type),null;case 22:case 23:return Rt(t),Ho(),e!==null&&_(Ta),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return vn(Pe),null;case 25:return null;default:return null}}function am(e,t){switch(To(t),t.tag){case 3:vn(Pe),Re();break;case 26:case 27:case 5:On(t);break;case 4:Re();break;case 31:t.memoizedState!==null&&Rt(t);break;case 13:Rt(t);break;case 19:_(Qe);break;case 10:vn(t.type);break;case 22:case 23:Rt(t),Ho(),e!==null&&_(Ta);break;case 24:vn(Pe)}}function hi(e,t){try{var n=t.updateQueue,s=n!==null?n.lastEffect:null;if(s!==null){var r=s.next;n=r;do{if((n.tag&e)===e){s=void 0;var u=n.create,m=n.inst;s=u(),m.destroy=s}n=n.next}while(n!==r)}}catch(y){De(t,t.return,y)}}function Qn(e,t,n){try{var s=t.updateQueue,r=s!==null?s.lastEffect:null;if(r!==null){var u=r.next;s=u;do{if((s.tag&e)===e){var m=s.inst,y=m.destroy;if(y!==void 0){m.destroy=void 0,r=t;var N=n,D=y;try{D()}catch(H){De(r,N,H)}}}s=s.next}while(s!==u)}}catch(H){De(t,t.return,H)}}function sm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Pf(t,n)}catch(s){De(e,e.return,s)}}}function im(e,t,n){n.props=Da(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(s){De(e,t,s)}}function mi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof n=="function"?e.refCleanup=n(s):n.current=s}}catch(r){De(e,t,r)}}function ln(e,t){var n=e.ref,s=e.refCleanup;if(n!==null)if(typeof s=="function")try{s()}catch(r){De(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){De(e,t,r)}else n.current=null}function lm(e){var t=e.type,n=e.memoizedProps,s=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&s.focus();break e;case"img":n.src?s.src=n.src:n.srcSet&&(s.srcset=n.srcSet)}}catch(r){De(e,e.return,r)}}function yc(e,t,n){try{var s=e.stateNode;Ob(s,e.type,n,t),s[vt]=t}catch(r){De(e,e.return,r)}}function rm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&In(e.type)||e.tag===4}function bc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&In(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vc(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pn));else if(s!==4&&(s===27&&In(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(vc(e,t,n),e=e.sibling;e!==null;)vc(e,t,n),e=e.sibling}function Ll(e,t,n){var s=e.tag;if(s===5||s===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(s!==4&&(s===27&&In(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Ll(e,t,n),e=e.sibling;e!==null;)Ll(e,t,n),e=e.sibling}function om(e){var t=e.stateNode,n=e.memoizedProps;try{for(var s=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);ut(t,s,n),t[lt]=e,t[vt]=n}catch(u){De(e,e.return,u)}}var Tn=!1,$e=!1,Sc=!1,cm=typeof WeakSet=="function"?WeakSet:Set,nt=null;function fb(e,t){if(e=e.containerInfo,Gc=ir,e=Sf(e),mo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var r=s.anchorOffset,u=s.focusNode;s=s.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break e}var m=0,y=-1,N=-1,D=0,H=0,Y=e,z=null;t:for(;;){for(var V;Y!==n||r!==0&&Y.nodeType!==3||(y=m+r),Y!==u||s!==0&&Y.nodeType!==3||(N=m+s),Y.nodeType===3&&(m+=Y.nodeValue.length),(V=Y.firstChild)!==null;)z=Y,Y=V;for(;;){if(Y===e)break t;if(z===n&&++D===r&&(y=m),z===u&&++H===s&&(N=m),(V=Y.nextSibling)!==null)break;Y=z,z=Y.parentNode}Y=V}n=y===-1||N===-1?null:{start:y,end:N}}else n=null}n=n||{start:0,end:0}}else n=null;for(Yc={focusedElem:e,selectionRange:n},ir=!1,nt=t;nt!==null;)if(t=nt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,nt=e;else for(;nt!==null;){switch(t=nt,u=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)r=e[n],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&u!==null){e=void 0,n=t,r=u.memoizedProps,u=u.memoizedState,s=n.stateNode;try{var ae=Da(n.type,r);e=s.getSnapshotBeforeUpdate(ae,u),s.__reactInternalSnapshotBeforeUpdate=e}catch(ce){De(n,n.return,ce)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Qc(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Qc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(l(163))}if(e=t.sibling,e!==null){e.return=t.return,nt=e;break}nt=t.return}}function um(e,t,n){var s=n.flags;switch(n.tag){case 0:case 11:case 15:Mn(e,n),s&4&&hi(5,n);break;case 1:if(Mn(e,n),s&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(m){De(n,n.return,m)}else{var r=Da(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(m){De(n,n.return,m)}}s&64&&sm(n),s&512&&mi(n,n.return);break;case 3:if(Mn(e,n),s&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Pf(e,t)}catch(m){De(n,n.return,m)}}break;case 27:t===null&&s&4&&om(n);case 26:case 5:Mn(e,n),t===null&&s&4&&lm(n),s&512&&mi(n,n.return);break;case 12:Mn(e,n);break;case 31:Mn(e,n),s&4&&hm(e,n);break;case 13:Mn(e,n),s&4&&mm(e,n),s&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Sb.bind(null,n),qb(e,n))));break;case 22:if(s=n.memoizedState!==null||Tn,!s){t=t!==null&&t.memoizedState!==null||$e,r=Tn;var u=$e;Tn=s,($e=t)&&!u?Cn(e,n,(n.subtreeFlags&8772)!==0):Mn(e,n),Tn=r,$e=u}break;case 30:break;default:Mn(e,n)}}function dm(e){var t=e.alternate;t!==null&&(e.alternate=null,dm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Fr(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,jt=!1;function An(e,t,n){for(n=n.child;n!==null;)fm(e,t,n),n=n.sibling}function fm(e,t,n){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(ha,n)}catch{}switch(n.tag){case 26:$e||ln(n,t),An(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:$e||ln(n,t);var s=qe,r=jt;In(n.type)&&(qe=n.stateNode,jt=!1),An(e,t,n),Ni(n.stateNode),qe=s,jt=r;break;case 5:$e||ln(n,t);case 6:if(s=qe,r=jt,qe=null,An(e,t,n),qe=s,jt=r,qe!==null)if(jt)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(n.stateNode)}catch(u){De(n,t,u)}else try{qe.removeChild(n.stateNode)}catch(u){De(n,t,u)}break;case 18:qe!==null&&(jt?(e=qe,s0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Cs(e)):s0(qe,n.stateNode));break;case 4:s=qe,r=jt,qe=n.stateNode.containerInfo,jt=!0,An(e,t,n),qe=s,jt=r;break;case 0:case 11:case 14:case 15:Qn(2,n,t),$e||Qn(4,n,t),An(e,t,n);break;case 1:$e||(ln(n,t),s=n.stateNode,typeof s.componentWillUnmount=="function"&&im(n,t,s)),An(e,t,n);break;case 21:An(e,t,n);break;case 22:$e=(s=$e)||n.memoizedState!==null,An(e,t,n),$e=s;break;default:An(e,t,n)}}function hm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Cs(e)}catch(n){De(t,t.return,n)}}}function mm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Cs(e)}catch(n){De(t,t.return,n)}}function hb(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new cm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new cm),t;default:throw Error(l(435,e.tag))}}function Ul(e,t){var n=hb(e);t.forEach(function(s){if(!n.has(s)){n.add(s);var r=jb.bind(null,e,s);s.then(r,r)}})}function Nt(e,t){var n=t.deletions;if(n!==null)for(var s=0;s<n.length;s++){var r=n[s],u=e,m=t,y=m;e:for(;y!==null;){switch(y.tag){case 27:if(In(y.type)){qe=y.stateNode,jt=!1;break e}break;case 5:qe=y.stateNode,jt=!1;break e;case 3:case 4:qe=y.stateNode.containerInfo,jt=!0;break e}y=y.return}if(qe===null)throw Error(l(160));fm(u,m,r),qe=null,jt=!1,u=r.alternate,u!==null&&(u.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)pm(t,e),t=t.sibling}var Ft=null;function pm(e,t){var n=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Nt(t,e),wt(e),s&4&&(Qn(3,e,e.return),hi(3,e),Qn(5,e,e.return));break;case 1:Nt(t,e),wt(e),s&512&&($e||n===null||ln(n,n.return)),s&64&&Tn&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?s:n.concat(s))));break;case 26:var r=Ft;if(Nt(t,e),wt(e),s&512&&($e||n===null||ln(n,n.return)),s&4){var u=n!==null?n.memoizedState:null;if(s=e.memoizedState,n===null)if(s===null)if(e.stateNode===null){e:{s=e.type,n=e.memoizedProps,r=r.ownerDocument||r;t:switch(s){case"title":u=r.getElementsByTagName("title")[0],(!u||u[qs]||u[lt]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=r.createElement(s),r.head.insertBefore(u,r.querySelector("head > title"))),ut(u,s,n),u[lt]=e,tt(u),s=u;break e;case"link":var m=p0("link","href",r).get(s+(n.href||""));if(m){for(var y=0;y<m.length;y++)if(u=m[y],u.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&u.getAttribute("rel")===(n.rel==null?null:n.rel)&&u.getAttribute("title")===(n.title==null?null:n.title)&&u.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){m.splice(y,1);break t}}u=r.createElement(s),ut(u,s,n),r.head.appendChild(u);break;case"meta":if(m=p0("meta","content",r).get(s+(n.content||""))){for(y=0;y<m.length;y++)if(u=m[y],u.getAttribute("content")===(n.content==null?null:""+n.content)&&u.getAttribute("name")===(n.name==null?null:n.name)&&u.getAttribute("property")===(n.property==null?null:n.property)&&u.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&u.getAttribute("charset")===(n.charSet==null?null:n.charSet)){m.splice(y,1);break t}}u=r.createElement(s),ut(u,s,n),r.head.appendChild(u);break;default:throw Error(l(468,s))}u[lt]=e,tt(u),s=u}e.stateNode=s}else x0(r,e.type,e.stateNode);else e.stateNode=m0(r,s,e.memoizedProps);else u!==s?(u===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):u.count--,s===null?x0(r,e.type,e.stateNode):m0(r,s,e.memoizedProps)):s===null&&e.stateNode!==null&&yc(e,e.memoizedProps,n.memoizedProps)}break;case 27:Nt(t,e),wt(e),s&512&&($e||n===null||ln(n,n.return)),n!==null&&s&4&&yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Nt(t,e),wt(e),s&512&&($e||n===null||ln(n,n.return)),e.flags&32){r=e.stateNode;try{$a(r,"")}catch(ae){De(e,e.return,ae)}}s&4&&e.stateNode!=null&&(r=e.memoizedProps,yc(e,r,n!==null?n.memoizedProps:r)),s&1024&&(Sc=!0);break;case 6:if(Nt(t,e),wt(e),s&4){if(e.stateNode===null)throw Error(l(162));s=e.memoizedProps,n=e.stateNode;try{n.nodeValue=s}catch(ae){De(e,e.return,ae)}}break;case 3:if(tr=null,r=Ft,Ft=Il(t.containerInfo),Nt(t,e),Ft=r,wt(e),s&4&&n!==null&&n.memoizedState.isDehydrated)try{Cs(t.containerInfo)}catch(ae){De(e,e.return,ae)}Sc&&(Sc=!1,xm(e));break;case 4:s=Ft,Ft=Il(e.stateNode.containerInfo),Nt(t,e),wt(e),Ft=s;break;case 12:Nt(t,e),wt(e);break;case 31:Nt(t,e),wt(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Ul(e,s)));break;case 13:Nt(t,e),wt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(ql=it()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Ul(e,s)));break;case 22:r=e.memoizedState!==null;var N=n!==null&&n.memoizedState!==null,D=Tn,H=$e;if(Tn=D||r,$e=H||N,Nt(t,e),$e=H,Tn=D,wt(e),s&8192)e:for(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,r&&(n===null||N||Tn||$e||Ra(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){N=n=t;try{if(u=N.stateNode,r)m=u.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none";else{y=N.stateNode;var Y=N.memoizedProps.style,z=Y!=null&&Y.hasOwnProperty("display")?Y.display:null;y.style.display=z==null||typeof z=="boolean"?"":(""+z).trim()}}catch(ae){De(N,N.return,ae)}}}else if(t.tag===6){if(n===null){N=t;try{N.stateNode.nodeValue=r?"":N.memoizedProps}catch(ae){De(N,N.return,ae)}}}else if(t.tag===18){if(n===null){N=t;try{var V=N.stateNode;r?i0(V,!0):i0(N.stateNode,!1)}catch(ae){De(N,N.return,ae)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}s&4&&(s=e.updateQueue,s!==null&&(n=s.retryQueue,n!==null&&(s.retryQueue=null,Ul(e,n))));break;case 19:Nt(t,e),wt(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Ul(e,s)));break;case 30:break;case 21:break;default:Nt(t,e),wt(e)}}function wt(e){var t=e.flags;if(t&2){try{for(var n,s=e.return;s!==null;){if(rm(s)){n=s;break}s=s.return}if(n==null)throw Error(l(160));switch(n.tag){case 27:var r=n.stateNode,u=bc(e);Ll(e,u,r);break;case 5:var m=n.stateNode;n.flags&32&&($a(m,""),n.flags&=-33);var y=bc(e);Ll(e,y,m);break;case 3:case 4:var N=n.stateNode.containerInfo,D=bc(e);vc(e,D,N);break;default:throw Error(l(161))}}catch(H){De(e,e.return,H)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xm(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Mn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)um(e,t.alternate,t),t=t.sibling}function Ra(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Qn(4,t,t.return),Ra(t);break;case 1:ln(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&im(t,t.return,n),Ra(t);break;case 27:Ni(t.stateNode);case 26:case 5:ln(t,t.return),Ra(t);break;case 22:t.memoizedState===null&&Ra(t);break;case 30:Ra(t);break;default:Ra(t)}e=e.sibling}}function Cn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var s=t.alternate,r=e,u=t,m=u.flags;switch(u.tag){case 0:case 11:case 15:Cn(r,u,n),hi(4,u);break;case 1:if(Cn(r,u,n),s=u,r=s.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(D){De(s,s.return,D)}if(s=u,r=s.updateQueue,r!==null){var y=s.stateNode;try{var N=r.shared.hiddenCallbacks;if(N!==null)for(r.shared.hiddenCallbacks=null,r=0;r<N.length;r++)Zf(N[r],y)}catch(D){De(s,s.return,D)}}n&&m&64&&sm(u),mi(u,u.return);break;case 27:om(u);case 26:case 5:Cn(r,u,n),n&&s===null&&m&4&&lm(u),mi(u,u.return);break;case 12:Cn(r,u,n);break;case 31:Cn(r,u,n),n&&m&4&&hm(r,u);break;case 13:Cn(r,u,n),n&&m&4&&mm(r,u);break;case 22:u.memoizedState===null&&Cn(r,u,n),mi(u,u.return);break;case 30:break;default:Cn(r,u,n)}t=t.sibling}}function jc(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ei(n))}function Nc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ei(e))}function $t(e,t,n,s){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)gm(e,t,n,s),t=t.sibling}function gm(e,t,n,s){var r=t.flags;switch(t.tag){case 0:case 11:case 15:$t(e,t,n,s),r&2048&&hi(9,t);break;case 1:$t(e,t,n,s);break;case 3:$t(e,t,n,s),r&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ei(e)));break;case 12:if(r&2048){$t(e,t,n,s),e=t.stateNode;try{var u=t.memoizedProps,m=u.id,y=u.onPostCommit;typeof y=="function"&&y(m,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(N){De(t,t.return,N)}}else $t(e,t,n,s);break;case 31:$t(e,t,n,s);break;case 13:$t(e,t,n,s);break;case 23:break;case 22:u=t.stateNode,m=t.alternate,t.memoizedState!==null?u._visibility&2?$t(e,t,n,s):pi(e,t):u._visibility&2?$t(e,t,n,s):(u._visibility|=2,gs(e,t,n,s,(t.subtreeFlags&10256)!==0||!1)),r&2048&&jc(m,t);break;case 24:$t(e,t,n,s),r&2048&&Nc(t.alternate,t);break;default:$t(e,t,n,s)}}function gs(e,t,n,s,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,m=t,y=n,N=s,D=m.flags;switch(m.tag){case 0:case 11:case 15:gs(u,m,y,N,r),hi(8,m);break;case 23:break;case 22:var H=m.stateNode;m.memoizedState!==null?H._visibility&2?gs(u,m,y,N,r):pi(u,m):(H._visibility|=2,gs(u,m,y,N,r)),r&&D&2048&&jc(m.alternate,m);break;case 24:gs(u,m,y,N,r),r&&D&2048&&Nc(m.alternate,m);break;default:gs(u,m,y,N,r)}t=t.sibling}}function pi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,s=t,r=s.flags;switch(s.tag){case 22:pi(n,s),r&2048&&jc(s.alternate,s);break;case 24:pi(n,s),r&2048&&Nc(s.alternate,s);break;default:pi(n,s)}t=t.sibling}}var xi=8192;function ys(e,t,n){if(e.subtreeFlags&xi)for(e=e.child;e!==null;)ym(e,t,n),e=e.sibling}function ym(e,t,n){switch(e.tag){case 26:ys(e,t,n),e.flags&xi&&e.memoizedState!==null&&Ib(n,Ft,e.memoizedState,e.memoizedProps);break;case 5:ys(e,t,n);break;case 3:case 4:var s=Ft;Ft=Il(e.stateNode.containerInfo),ys(e,t,n),Ft=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=xi,xi=16777216,ys(e,t,n),xi=s):ys(e,t,n));break;default:ys(e,t,n)}}function bm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function gi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];nt=s,Sm(s,e)}bm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vm(e),e=e.sibling}function vm(e){switch(e.tag){case 0:case 11:case 15:gi(e),e.flags&2048&&Qn(9,e,e.return);break;case 3:gi(e);break;case 12:gi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Hl(e)):gi(e);break;default:gi(e)}}function Hl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var s=t[n];nt=s,Sm(s,e)}bm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Qn(8,t,t.return),Hl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Hl(t));break;default:Hl(t)}e=e.sibling}}function Sm(e,t){for(;nt!==null;){var n=nt;switch(n.tag){case 0:case 11:case 15:Qn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var s=n.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:ei(n.memoizedState.cache)}if(s=n.child,s!==null)s.return=n,nt=s;else e:for(n=e;nt!==null;){s=nt;var r=s.sibling,u=s.return;if(dm(s),s===n){nt=null;break e}if(r!==null){r.return=u,nt=r;break e}nt=u}}}var mb={getCacheForType:function(e){var t=ot(Pe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ot(Pe).controller.signal}},pb=typeof WeakMap=="function"?WeakMap:Map,Ce=0,Ve=null,ye=null,ve=0,Ee=0,zt=null,Zn=!1,bs=!1,wc=!1,En=0,Ye=0,Pn=0,za=0,Tc=0,Ot=0,vs=0,yi=null,Tt=null,Ac=!1,ql=0,jm=0,Gl=1/0,Yl=null,Jn=null,Ie=0,Fn=null,Ss=null,Dn=0,Mc=0,Cc=null,Nm=null,bi=0,Ec=null;function kt(){return(Ce&2)!==0&&ve!==0?ve&-ve:R.T!==null?Vc():Ld()}function wm(){if(Ot===0)if((ve&536870912)===0||je){var e=Ya;Ya<<=1,(Ya&3932160)===0&&(Ya=262144),Ot=e}else Ot=536870912;return e=Dt.current,e!==null&&(e.flags|=32),Ot}function At(e,t,n){(e===Ve&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(js(e,0),$n(e,ve,Ot,!1)),pa(e,n),((Ce&2)===0||e!==Ve)&&(e===Ve&&((Ce&2)===0&&(za|=n),Ye===4&&$n(e,ve,Ot,!1)),rn(e))}function Tm(e,t,n){if((Ce&6)!==0)throw Error(l(327));var s=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Mt(e,t),r=s?yb(e,t):Rc(e,t,!0),u=s;do{if(r===0){bs&&!s&&$n(e,t,0,!1);break}else{if(n=e.current.alternate,u&&!xb(n)){r=Rc(e,t,!1),u=!1;continue}if(r===2){if(u=t,e.errorRecoveryDisabledLanes&u)var m=0;else m=e.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){t=m;e:{var y=e;r=yi;var N=y.current.memoizedState.isDehydrated;if(N&&(js(y,m).flags|=256),m=Rc(y,m,!1),m!==2){if(wc&&!N){y.errorRecoveryDisabledLanes|=u,za|=u,r=4;break e}u=Tt,Tt=r,u!==null&&(Tt===null?Tt=u:Tt.push.apply(Tt,u))}r=m}if(u=!1,r!==2)continue}}if(r===1){js(e,0),$n(e,t,0,!0);break}e:{switch(s=e,u=r,u){case 0:case 1:throw Error(l(345));case 4:if((t&4194048)!==t)break;case 6:$n(s,t,Ot,!Zn);break e;case 2:Tt=null;break;case 3:case 5:break;default:throw Error(l(329))}if((t&62914560)===t&&(r=ql+300-it(),10<r)){if($n(s,t,Ot,!Zn),xt(s,0,!0)!==0)break e;Dn=t,s.timeoutHandle=n0(Am.bind(null,s,n,Tt,Yl,Ac,t,Ot,za,vs,Zn,u,"Throttled",-0,0),r);break e}Am(s,n,Tt,Yl,Ac,t,Ot,za,vs,Zn,u,null,-0,0)}}break}while(!0);rn(e)}function Am(e,t,n,s,r,u,m,y,N,D,H,Y,z,V){if(e.timeoutHandle=-1,Y=t.subtreeFlags,Y&8192||(Y&16785408)===16785408){Y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pn},ym(t,u,Y);var ae=(u&62914560)===u?ql-it():(u&4194048)===u?jm-it():0;if(ae=ev(Y,ae),ae!==null){Dn=u,e.cancelPendingCommit=ae(km.bind(null,e,t,u,n,s,r,m,y,N,H,Y,null,z,V)),$n(e,u,m,!D);return}}km(e,t,u,n,s,r,m,y,N)}function xb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var s=0;s<n.length;s++){var r=n[s],u=r.getSnapshot;r=r.value;try{if(!Ct(u(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function $n(e,t,n,s){t&=~Tc,t&=~za,e.suspendedLanes|=t,e.pingedLanes&=~t,s&&(e.warmLanes|=t),s=e.expirationTimes;for(var r=t;0<r;){var u=31-pt(r),m=1<<u;s[u]=-1,r&=~m}n!==0&&Ii(e,n,t)}function Xl(){return(Ce&6)===0?(vi(0),!1):!0}function Dc(){if(ye!==null){if(Ee===0)var e=ye.return;else e=ye,bn=Na=null,Qo(e),fs=null,ni=0,e=ye;for(;e!==null;)am(e.alternate,e),e=e.return;ye=null}}function js(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,_b(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Dn=0,Dc(),Ve=e,ye=n=gn(e.current,null),ve=t,Ee=0,zt=null,Zn=!1,bs=Mt(e,t),wc=!1,vs=Ot=Tc=za=Pn=Ye=0,Tt=yi=null,Ac=!1,(t&8)!==0&&(t|=t&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=t;0<s;){var r=31-pt(s),u=1<<r;t|=e[r],s&=~u}return En=t,dl(),n}function Mm(e,t){me=null,R.H=ui,t===ds||t===bl?(t=Yf(),Ee=3):t===ko?(t=Yf(),Ee=4):Ee=t===oc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,zt=t,ye===null&&(Ye=1,Ol(e,Ht(t,e.current)))}function Cm(){var e=Dt.current;return e===null?!0:(ve&4194048)===ve?Xt===null:(ve&62914560)===ve||(ve&536870912)!==0?e===Xt:!1}function Em(){var e=R.H;return R.H=ui,e===null?ui:e}function Dm(){var e=R.A;return R.A=mb,e}function Kl(){Ye=4,Zn||(ve&4194048)!==ve&&Dt.current!==null||(bs=!0),(Pn&134217727)===0&&(za&134217727)===0||Ve===null||$n(Ve,ve,Ot,!1)}function Rc(e,t,n){var s=Ce;Ce|=2;var r=Em(),u=Dm();(Ve!==e||ve!==t)&&(Yl=null,js(e,t)),t=!1;var m=Ye;e:do try{if(Ee!==0&&ye!==null){var y=ye,N=zt;switch(Ee){case 8:Dc(),m=6;break e;case 3:case 2:case 9:case 6:Dt.current===null&&(t=!0);var D=Ee;if(Ee=0,zt=null,Ns(e,y,N,D),n&&bs){m=0;break e}break;default:D=Ee,Ee=0,zt=null,Ns(e,y,N,D)}}gb(),m=Ye;break}catch(H){Mm(e,H)}while(!0);return t&&e.shellSuspendCounter++,bn=Na=null,Ce=s,R.H=r,R.A=u,ye===null&&(Ve=null,ve=0,dl()),m}function gb(){for(;ye!==null;)Rm(ye)}function yb(e,t){var n=Ce;Ce|=2;var s=Em(),r=Dm();Ve!==e||ve!==t?(Yl=null,Gl=it()+500,js(e,t)):bs=Mt(e,t);e:do try{if(Ee!==0&&ye!==null){t=ye;var u=zt;t:switch(Ee){case 1:Ee=0,zt=null,Ns(e,t,u,1);break;case 2:case 9:if(qf(u)){Ee=0,zt=null,zm(t);break}t=function(){Ee!==2&&Ee!==9||Ve!==e||(Ee=7),rn(e)},u.then(t,t);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:qf(u)?(Ee=0,zt=null,zm(t)):(Ee=0,zt=null,Ns(e,t,u,7));break;case 5:var m=null;switch(ye.tag){case 26:m=ye.memoizedState;case 5:case 27:var y=ye;if(m?g0(m):y.stateNode.complete){Ee=0,zt=null;var N=y.sibling;if(N!==null)ye=N;else{var D=y.return;D!==null?(ye=D,Ql(D)):ye=null}break t}}Ee=0,zt=null,Ns(e,t,u,5);break;case 6:Ee=0,zt=null,Ns(e,t,u,6);break;case 8:Dc(),Ye=6;break e;default:throw Error(l(462))}}bb();break}catch(H){Mm(e,H)}while(!0);return bn=Na=null,R.H=s,R.A=r,Ce=n,ye!==null?0:(Ve=null,ve=0,dl(),Ye)}function bb(){for(;ye!==null&&!Ls();)Rm(ye)}function Rm(e){var t=tm(e.alternate,e,En);e.memoizedProps=e.pendingProps,t===null?Ql(e):ye=t}function zm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jh(n,t,t.pendingProps,t.type,void 0,ve);break;case 11:t=Jh(n,t,t.pendingProps,t.type.render,t.ref,ve);break;case 5:Qo(t);default:am(n,t),t=ye=Df(t,En),t=tm(n,t,En)}e.memoizedProps=e.pendingProps,t===null?Ql(e):ye=t}function Ns(e,t,n,s){bn=Na=null,Qo(t),fs=null,ni=0;var r=t.return;try{if(rb(e,r,t,n,ve)){Ye=1,Ol(e,Ht(n,e.current)),ye=null;return}}catch(u){if(r!==null)throw ye=r,u;Ye=1,Ol(e,Ht(n,e.current)),ye=null;return}t.flags&32768?(je||s===1?e=!0:bs||(ve&536870912)!==0?e=!1:(Zn=e=!0,(s===2||s===9||s===3||s===6)&&(s=Dt.current,s!==null&&s.tag===13&&(s.flags|=16384))),Om(t,e)):Ql(t)}function Ql(e){var t=e;do{if((t.flags&32768)!==0){Om(t,Zn);return}e=t.return;var n=ub(t.alternate,t,En);if(n!==null){ye=n;return}if(t=t.sibling,t!==null){ye=t;return}ye=t=e}while(t!==null);Ye===0&&(Ye=5)}function Om(e,t){do{var n=db(e.alternate,e);if(n!==null){n.flags&=32767,ye=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ye=e;return}ye=e=n}while(e!==null);Ye=6,ye=null}function km(e,t,n,s,r,u,m,y,N){e.cancelPendingCommit=null;do Zl();while(Ie!==0);if((Ce&6)!==0)throw Error(l(327));if(t!==null){if(t===e.current)throw Error(l(177));if(u=t.lanes|t.childLanes,u|=bo,Wi(e,n,u,m,y,N),e===Ve&&(ye=Ve=null,ve=0),Ss=t,Fn=e,Dn=n,Mc=u,Cc=r,Nm=s,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Nb(fa,function(){return Um(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||s){s=R.T,R.T=null,r=F.p,F.p=2,m=Ce,Ce|=4;try{fb(e,t,n)}finally{Ce=m,F.p=r,R.T=s}}Ie=1,Vm(),_m(),Bm()}}function Vm(){if(Ie===1){Ie=0;var e=Fn,t=Ss,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=R.T,R.T=null;var s=F.p;F.p=2;var r=Ce;Ce|=4;try{pm(t,e);var u=Yc,m=Sf(e.containerInfo),y=u.focusedElem,N=u.selectionRange;if(m!==y&&y&&y.ownerDocument&&vf(y.ownerDocument.documentElement,y)){if(N!==null&&mo(y)){var D=N.start,H=N.end;if(H===void 0&&(H=D),"selectionStart"in y)y.selectionStart=D,y.selectionEnd=Math.min(H,y.value.length);else{var Y=y.ownerDocument||document,z=Y&&Y.defaultView||window;if(z.getSelection){var V=z.getSelection(),ae=y.textContent.length,ce=Math.min(N.start,ae),ke=N.end===void 0?ce:Math.min(N.end,ae);!V.extend&&ce>ke&&(m=ke,ke=ce,ce=m);var A=bf(y,ce),w=bf(y,ke);if(A&&w&&(V.rangeCount!==1||V.anchorNode!==A.node||V.anchorOffset!==A.offset||V.focusNode!==w.node||V.focusOffset!==w.offset)){var E=Y.createRange();E.setStart(A.node,A.offset),V.removeAllRanges(),ce>ke?(V.addRange(E),V.extend(w.node,w.offset)):(E.setEnd(w.node,w.offset),V.addRange(E))}}}}for(Y=[],V=y;V=V.parentNode;)V.nodeType===1&&Y.push({element:V,left:V.scrollLeft,top:V.scrollTop});for(typeof y.focus=="function"&&y.focus(),y=0;y<Y.length;y++){var q=Y[y];q.element.scrollLeft=q.left,q.element.scrollTop=q.top}}ir=!!Gc,Yc=Gc=null}finally{Ce=r,F.p=s,R.T=n}}e.current=t,Ie=2}}function _m(){if(Ie===2){Ie=0;var e=Fn,t=Ss,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=R.T,R.T=null;var s=F.p;F.p=2;var r=Ce;Ce|=4;try{um(e,t.alternate,t)}finally{Ce=r,F.p=s,R.T=n}}Ie=3}}function Bm(){if(Ie===4||Ie===3){Ie=0,Pi();var e=Fn,t=Ss,n=Dn,s=Nm;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ie=5:(Ie=0,Ss=Fn=null,Lm(e,e.pendingLanes));var r=e.pendingLanes;if(r===0&&(Jn=null),Pr(n),t=t.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(ha,t,void 0,(t.current.flags&128)===128)}catch{}if(s!==null){t=R.T,r=F.p,F.p=2,R.T=null;try{for(var u=e.onRecoverableError,m=0;m<s.length;m++){var y=s[m];u(y.value,{componentStack:y.stack})}}finally{R.T=t,F.p=r}}(Dn&3)!==0&&Zl(),rn(e),r=e.pendingLanes,(n&261930)!==0&&(r&42)!==0?e===Ec?bi++:(bi=0,Ec=e):bi=0,vi(0)}}function Lm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ei(t)))}function Zl(){return Vm(),_m(),Bm(),Um()}function Um(){if(Ie!==5)return!1;var e=Fn,t=Mc;Mc=0;var n=Pr(Dn),s=R.T,r=F.p;try{F.p=32>n?32:n,R.T=null,n=Cc,Cc=null;var u=Fn,m=Dn;if(Ie=0,Ss=Fn=null,Dn=0,(Ce&6)!==0)throw Error(l(331));var y=Ce;if(Ce|=4,vm(u.current),gm(u,u.current,m,n),Ce=y,vi(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(ha,u)}catch{}return!0}finally{F.p=r,R.T=s,Lm(e,t)}}function Hm(e,t,n){t=Ht(n,t),t=rc(e.stateNode,t,2),e=Yn(e,t,2),e!==null&&(pa(e,2),rn(e))}function De(e,t,n){if(e.tag===3)Hm(e,e,n);else for(;t!==null;){if(t.tag===3){Hm(t,e,n);break}else if(t.tag===1){var s=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Jn===null||!Jn.has(s))){e=Ht(n,e),n=qh(2),s=Yn(t,n,2),s!==null&&(Gh(n,s,t,e),pa(s,2),rn(s));break}}t=t.return}}function zc(e,t,n){var s=e.pingCache;if(s===null){s=e.pingCache=new pb;var r=new Set;s.set(t,r)}else r=s.get(t),r===void 0&&(r=new Set,s.set(t,r));r.has(n)||(wc=!0,r.add(n),e=vb.bind(null,e,t,n),t.then(e,e))}function vb(e,t,n){var s=e.pingCache;s!==null&&s.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ve===e&&(ve&n)===n&&(Ye===4||Ye===3&&(ve&62914560)===ve&&300>it()-ql?(Ce&2)===0&&js(e,0):Tc|=n,vs===ve&&(vs=0)),rn(e)}function qm(e,t){t===0&&(t=hn()),e=va(e,t),e!==null&&(pa(e,t),rn(e))}function Sb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qm(e,n)}function jb(e,t){var n=0;switch(e.tag){case 31:case 13:var s=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(l(314))}s!==null&&s.delete(t),qm(e,n)}function Nb(e,t){return kn(e,t)}var Pl=null,ws=null,Oc=!1,Jl=!1,kc=!1,Wn=0;function rn(e){e!==ws&&e.next===null&&(ws===null?Pl=ws=e:ws=ws.next=e),Jl=!0,Oc||(Oc=!0,Tb())}function vi(e,t){if(!kc&&Jl){kc=!0;do for(var n=!1,s=Pl;s!==null;){if(e!==0){var r=s.pendingLanes;if(r===0)var u=0;else{var m=s.suspendedLanes,y=s.pingedLanes;u=(1<<31-pt(42|e)+1)-1,u&=r&~(m&~y),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,Km(s,u))}else u=ve,u=xt(s,s===Ve?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Mt(s,u)||(n=!0,Km(s,u));s=s.next}while(n);kc=!1}}function wb(){Gm()}function Gm(){Jl=Oc=!1;var e=0;Wn!==0&&Vb()&&(e=Wn);for(var t=it(),n=null,s=Pl;s!==null;){var r=s.next,u=Ym(s,t);u===0?(s.next=null,n===null?Pl=r:n.next=r,r===null&&(ws=n)):(n=s,(e!==0||(u&3)!==0)&&(Jl=!0)),s=r}Ie!==0&&Ie!==5||vi(e),Wn!==0&&(Wn=0)}function Ym(e,t){for(var n=e.suspendedLanes,s=e.pingedLanes,r=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var m=31-pt(u),y=1<<m,N=r[m];N===-1?((y&n)===0||(y&s)!==0)&&(r[m]=ma(y,t)):N<=t&&(e.expiredLanes|=y),u&=~y}if(t=Ve,n=ve,n=xt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,n===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&qa(s),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Mt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(s!==null&&qa(s),Pr(n)){case 2:case 8:n=Us;break;case 32:n=fa;break;case 268435456:n=Hs;break;default:n=fa}return s=Xm.bind(null,e),n=kn(n,s),e.callbackPriority=t,e.callbackNode=n,t}return s!==null&&s!==null&&qa(s),e.callbackPriority=2,e.callbackNode=null,2}function Xm(e,t){if(Ie!==0&&Ie!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Zl()&&e.callbackNode!==n)return null;var s=ve;return s=xt(e,e===Ve?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Tm(e,s,t),Ym(e,it()),e.callbackNode!=null&&e.callbackNode===n?Xm.bind(null,e):null)}function Km(e,t){if(Zl())return null;Tm(e,t,!0)}function Tb(){Bb(function(){(Ce&6)!==0?kn(fn,wb):Gm()})}function Vc(){if(Wn===0){var e=cs;e===0&&(e=Ga,Ga<<=1,(Ga&261888)===0&&(Ga=256)),Wn=e}return Wn}function Qm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:al(""+e)}function Zm(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Ab(e,t,n,s,r){if(t==="submit"&&n&&n.stateNode===r){var u=Qm((r[vt]||null).action),m=s.submitter;m&&(t=(t=m[vt]||null)?Qm(t.formAction):m.getAttribute("formAction"),t!==null&&(u=t,m=null));var y=new rl("action","action",null,s,r);e.push({event:y,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Wn!==0){var N=m?Zm(r,m):new FormData(r);tc(n,{pending:!0,data:N,method:r.method,action:u},null,N)}}else typeof u=="function"&&(y.preventDefault(),N=m?Zm(r,m):new FormData(r),tc(n,{pending:!0,data:N,method:r.method,action:u},u,N))},currentTarget:r}]})}}for(var _c=0;_c<yo.length;_c++){var Bc=yo[_c],Mb=Bc.toLowerCase(),Cb=Bc[0].toUpperCase()+Bc.slice(1);Jt(Mb,"on"+Cb)}Jt(wf,"onAnimationEnd"),Jt(Tf,"onAnimationIteration"),Jt(Af,"onAnimationStart"),Jt("dblclick","onDoubleClick"),Jt("focusin","onFocus"),Jt("focusout","onBlur"),Jt(Xy,"onTransitionRun"),Jt(Ky,"onTransitionStart"),Jt(Qy,"onTransitionCancel"),Jt(Mf,"onTransitionEnd"),Ja("onMouseEnter",["mouseout","mouseover"]),Ja("onMouseLeave",["mouseout","mouseover"]),Ja("onPointerEnter",["pointerout","pointerover"]),Ja("onPointerLeave",["pointerout","pointerover"]),xa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),xa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),xa("onBeforeInput",["compositionend","keypress","textInput","paste"]),xa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),xa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),xa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Si="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Eb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Si));function Pm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var s=e[n],r=s.event;s=s.listeners;e:{var u=void 0;if(t)for(var m=s.length-1;0<=m;m--){var y=s[m],N=y.instance,D=y.currentTarget;if(y=y.listener,N!==u&&r.isPropagationStopped())break e;u=y,r.currentTarget=D;try{u(r)}catch(H){ul(H)}r.currentTarget=null,u=N}else for(m=0;m<s.length;m++){if(y=s[m],N=y.instance,D=y.currentTarget,y=y.listener,N!==u&&r.isPropagationStopped())break e;u=y,r.currentTarget=D;try{u(r)}catch(H){ul(H)}r.currentTarget=null,u=N}}}}function be(e,t){var n=t[Jr];n===void 0&&(n=t[Jr]=new Set);var s=e+"__bubble";n.has(s)||(Jm(t,e,2,!1),n.add(s))}function Lc(e,t,n){var s=0;t&&(s|=4),Jm(n,e,s,t)}var Fl="_reactListening"+Math.random().toString(36).slice(2);function Uc(e){if(!e[Fl]){e[Fl]=!0,qd.forEach(function(n){n!=="selectionchange"&&(Eb.has(n)||Lc(n,!1,e),Lc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Fl]||(t[Fl]=!0,Lc("selectionchange",!1,t))}}function Jm(e,t,n,s){switch(w0(t)){case 2:var r=av;break;case 8:r=sv;break;default:r=eu}n=r.bind(null,t,n,e),r=void 0,!so||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),s?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Hc(e,t,n,s,r){var u=s;if((t&1)===0&&(t&2)===0&&s!==null)e:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var y=s.stateNode.containerInfo;if(y===r)break;if(m===4)for(m=s.return;m!==null;){var N=m.tag;if((N===3||N===4)&&m.stateNode.containerInfo===r)return;m=m.return}for(;y!==null;){if(m=Qa(y),m===null)return;if(N=m.tag,N===5||N===6||N===26||N===27){s=u=m;continue e}y=y.parentNode}}s=s.return}Id(function(){var D=u,H=no(n),Y=[];e:{var z=Cf.get(e);if(z!==void 0){var V=rl,ae=e;switch(e){case"keypress":if(il(n)===0)break e;case"keydown":case"keyup":V=jy;break;case"focusin":ae="focus",V=oo;break;case"focusout":ae="blur",V=oo;break;case"beforeblur":case"afterblur":V=oo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":V=nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":V=uy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":V=Ty;break;case wf:case Tf:case Af:V=hy;break;case Mf:V=My;break;case"scroll":case"scrollend":V=oy;break;case"wheel":V=Ey;break;case"copy":case"cut":case"paste":V=py;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":V=sf;break;case"toggle":case"beforetoggle":V=Ry}var ce=(t&4)!==0,ke=!ce&&(e==="scroll"||e==="scrollend"),A=ce?z!==null?z+"Capture":null:z;ce=[];for(var w=D,E;w!==null;){var q=w;if(E=q.stateNode,q=q.tag,q!==5&&q!==26&&q!==27||E===null||A===null||(q=Ys(w,A),q!=null&&ce.push(ji(w,q,E))),ke)break;w=w.return}0<ce.length&&(z=new V(z,ae,null,n,H),Y.push({event:z,listeners:ce}))}}if((t&7)===0){e:{if(z=e==="mouseover"||e==="pointerover",V=e==="mouseout"||e==="pointerout",z&&n!==to&&(ae=n.relatedTarget||n.fromElement)&&(Qa(ae)||ae[Ka]))break e;if((V||z)&&(z=H.window===H?H:(z=H.ownerDocument)?z.defaultView||z.parentWindow:window,V?(ae=n.relatedTarget||n.toElement,V=D,ae=ae?Qa(ae):null,ae!==null&&(ke=f(ae),ce=ae.tag,ae!==ke||ce!==5&&ce!==27&&ce!==6)&&(ae=null)):(V=null,ae=D),V!==ae)){if(ce=nf,q="onMouseLeave",A="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(ce=sf,q="onPointerLeave",A="onPointerEnter",w="pointer"),ke=V==null?z:Gs(V),E=ae==null?z:Gs(ae),z=new ce(q,w+"leave",V,n,H),z.target=ke,z.relatedTarget=E,q=null,Qa(H)===D&&(ce=new ce(A,w+"enter",ae,n,H),ce.target=E,ce.relatedTarget=ke,q=ce),ke=q,V&&ae)t:{for(ce=Db,A=V,w=ae,E=0,q=A;q;q=ce(q))E++;q=0;for(var le=w;le;le=ce(le))q++;for(;0<E-q;)A=ce(A),E--;for(;0<q-E;)w=ce(w),q--;for(;E--;){if(A===w||w!==null&&A===w.alternate){ce=A;break t}A=ce(A),w=ce(w)}ce=null}else ce=null;V!==null&&Fm(Y,z,V,ce,!1),ae!==null&&ke!==null&&Fm(Y,ke,ae,ce,!0)}}e:{if(z=D?Gs(D):window,V=z.nodeName&&z.nodeName.toLowerCase(),V==="select"||V==="input"&&z.type==="file")var Te=hf;else if(df(z))if(mf)Te=qy;else{Te=Uy;var ie=Ly}else V=z.nodeName,!V||V.toLowerCase()!=="input"||z.type!=="checkbox"&&z.type!=="radio"?D&&eo(D.elementType)&&(Te=hf):Te=Hy;if(Te&&(Te=Te(e,D))){ff(Y,Te,n,H);break e}ie&&ie(e,z,D),e==="focusout"&&D&&z.type==="number"&&D.memoizedProps.value!=null&&Ir(z,"number",z.value)}switch(ie=D?Gs(D):window,e){case"focusin":(df(ie)||ie.contentEditable==="true")&&(ts=ie,po=D,$s=null);break;case"focusout":$s=po=ts=null;break;case"mousedown":xo=!0;break;case"contextmenu":case"mouseup":case"dragend":xo=!1,jf(Y,n,H);break;case"selectionchange":if(Yy)break;case"keydown":case"keyup":jf(Y,n,H)}var xe;if(uo)e:{switch(e){case"compositionstart":var Se="onCompositionStart";break e;case"compositionend":Se="onCompositionEnd";break e;case"compositionupdate":Se="onCompositionUpdate";break e}Se=void 0}else es?cf(e,n)&&(Se="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(Se="onCompositionStart");Se&&(lf&&n.locale!=="ko"&&(es||Se!=="onCompositionStart"?Se==="onCompositionEnd"&&es&&(xe=ef()):(_n=H,io="value"in _n?_n.value:_n.textContent,es=!0)),ie=$l(D,Se),0<ie.length&&(Se=new af(Se,e,null,n,H),Y.push({event:Se,listeners:ie}),xe?Se.data=xe:(xe=uf(n),xe!==null&&(Se.data=xe)))),(xe=Oy?ky(e,n):Vy(e,n))&&(Se=$l(D,"onBeforeInput"),0<Se.length&&(ie=new af("onBeforeInput","beforeinput",null,n,H),Y.push({event:ie,listeners:Se}),ie.data=xe)),Ab(Y,e,D,n,H)}Pm(Y,t)})}function ji(e,t,n){return{instance:e,listener:t,currentTarget:n}}function $l(e,t){for(var n=t+"Capture",s=[];e!==null;){var r=e,u=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||u===null||(r=Ys(e,n),r!=null&&s.unshift(ji(e,r,u)),r=Ys(e,t),r!=null&&s.push(ji(e,r,u))),e.tag===3)return s;e=e.return}return[]}function Db(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Fm(e,t,n,s,r){for(var u=t._reactName,m=[];n!==null&&n!==s;){var y=n,N=y.alternate,D=y.stateNode;if(y=y.tag,N!==null&&N===s)break;y!==5&&y!==26&&y!==27||D===null||(N=D,r?(D=Ys(n,u),D!=null&&m.unshift(ji(n,D,N))):r||(D=Ys(n,u),D!=null&&m.push(ji(n,D,N)))),n=n.return}m.length!==0&&e.push({event:t,listeners:m})}var Rb=/\r\n?/g,zb=/\u0000|\uFFFD/g;function $m(e){return(typeof e=="string"?e:""+e).replace(Rb,`
`).replace(zb,"")}function Wm(e,t){return t=$m(t),$m(e)===t}function Oe(e,t,n,s,r,u){switch(n){case"children":typeof s=="string"?t==="body"||t==="textarea"&&s===""||$a(e,s):(typeof s=="number"||typeof s=="bigint")&&t!=="body"&&$a(e,""+s);break;case"className":tl(e,"class",s);break;case"tabIndex":tl(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":tl(e,n,s);break;case"style":$d(e,s,u);break;case"data":if(t!=="object"){tl(e,"data",s);break}case"src":case"href":if(s===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(n);break}s=al(""+s),e.setAttribute(n,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(t!=="input"&&Oe(e,t,"name",r.name,r,null),Oe(e,t,"formEncType",r.formEncType,r,null),Oe(e,t,"formMethod",r.formMethod,r,null),Oe(e,t,"formTarget",r.formTarget,r,null)):(Oe(e,t,"encType",r.encType,r,null),Oe(e,t,"method",r.method,r,null),Oe(e,t,"target",r.target,r,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(n);break}s=al(""+s),e.setAttribute(n,s);break;case"onClick":s!=null&&(e.onclick=pn);break;case"onScroll":s!=null&&be("scroll",e);break;case"onScrollEnd":s!=null&&be("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(l(61));if(n=s.__html,n!=null){if(r.children!=null)throw Error(l(60));e.innerHTML=n}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}n=al(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,""+s):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":s===!0?e.setAttribute(n,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(n,s):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(n,s):e.removeAttribute(n);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(n):e.setAttribute(n,s);break;case"popover":be("beforetoggle",e),be("toggle",e),el(e,"popover",s);break;case"xlinkActuate":mn(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":mn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":mn(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":mn(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":mn(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":mn(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":mn(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":mn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":mn(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":el(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=ly.get(n)||n,el(e,n,s))}}function qc(e,t,n,s,r,u){switch(n){case"style":$d(e,s,u);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(l(61));if(n=s.__html,n!=null){if(r.children!=null)throw Error(l(60));e.innerHTML=n}}break;case"children":typeof s=="string"?$a(e,s):(typeof s=="number"||typeof s=="bigint")&&$a(e,""+s);break;case"onScroll":s!=null&&be("scroll",e);break;case"onScrollEnd":s!=null&&be("scrollend",e);break;case"onClick":s!=null&&(e.onclick=pn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Gd.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),t=n.slice(2,r?n.length-7:void 0),u=e[vt]||null,u=u!=null?u[n]:null,typeof u=="function"&&e.removeEventListener(t,u,r),typeof s=="function")){typeof u!="function"&&u!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,s,r);break e}n in e?e[n]=s:s===!0?e.setAttribute(n,""):el(e,n,s)}}}function ut(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",e),be("load",e);var s=!1,r=!1,u;for(u in n)if(n.hasOwnProperty(u)){var m=n[u];if(m!=null)switch(u){case"src":s=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,t));default:Oe(e,t,u,m,n,null)}}r&&Oe(e,t,"srcSet",n.srcSet,n,null),s&&Oe(e,t,"src",n.src,n,null);return;case"input":be("invalid",e);var y=u=m=r=null,N=null,D=null;for(s in n)if(n.hasOwnProperty(s)){var H=n[s];if(H!=null)switch(s){case"name":r=H;break;case"type":m=H;break;case"checked":N=H;break;case"defaultChecked":D=H;break;case"value":u=H;break;case"defaultValue":y=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(l(137,t));break;default:Oe(e,t,s,H,n,null)}}Zd(e,u,y,N,D,m,r,!1);return;case"select":be("invalid",e),s=m=u=null;for(r in n)if(n.hasOwnProperty(r)&&(y=n[r],y!=null))switch(r){case"value":u=y;break;case"defaultValue":m=y;break;case"multiple":s=y;default:Oe(e,t,r,y,n,null)}t=u,n=m,e.multiple=!!s,t!=null?Fa(e,!!s,t,!1):n!=null&&Fa(e,!!s,n,!0);return;case"textarea":be("invalid",e),u=r=s=null;for(m in n)if(n.hasOwnProperty(m)&&(y=n[m],y!=null))switch(m){case"value":s=y;break;case"defaultValue":r=y;break;case"children":u=y;break;case"dangerouslySetInnerHTML":if(y!=null)throw Error(l(91));break;default:Oe(e,t,m,y,n,null)}Jd(e,s,r,u);return;case"option":for(N in n)if(n.hasOwnProperty(N)&&(s=n[N],s!=null))switch(N){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Oe(e,t,N,s,n,null)}return;case"dialog":be("beforetoggle",e),be("toggle",e),be("cancel",e),be("close",e);break;case"iframe":case"object":be("load",e);break;case"video":case"audio":for(s=0;s<Si.length;s++)be(Si[s],e);break;case"image":be("error",e),be("load",e);break;case"details":be("toggle",e);break;case"embed":case"source":case"link":be("error",e),be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(D in n)if(n.hasOwnProperty(D)&&(s=n[D],s!=null))switch(D){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,t));default:Oe(e,t,D,s,n,null)}return;default:if(eo(t)){for(H in n)n.hasOwnProperty(H)&&(s=n[H],s!==void 0&&qc(e,t,H,s,n,void 0));return}}for(y in n)n.hasOwnProperty(y)&&(s=n[y],s!=null&&Oe(e,t,y,s,n,null))}function Ob(e,t,n,s){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,u=null,m=null,y=null,N=null,D=null,H=null;for(V in n){var Y=n[V];if(n.hasOwnProperty(V)&&Y!=null)switch(V){case"checked":break;case"value":break;case"defaultValue":N=Y;default:s.hasOwnProperty(V)||Oe(e,t,V,null,s,Y)}}for(var z in s){var V=s[z];if(Y=n[z],s.hasOwnProperty(z)&&(V!=null||Y!=null))switch(z){case"type":u=V;break;case"name":r=V;break;case"checked":D=V;break;case"defaultChecked":H=V;break;case"value":m=V;break;case"defaultValue":y=V;break;case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(l(137,t));break;default:V!==Y&&Oe(e,t,z,V,s,Y)}}Wr(e,m,y,N,D,H,u,r);return;case"select":V=m=y=z=null;for(u in n)if(N=n[u],n.hasOwnProperty(u)&&N!=null)switch(u){case"value":break;case"multiple":V=N;default:s.hasOwnProperty(u)||Oe(e,t,u,null,s,N)}for(r in s)if(u=s[r],N=n[r],s.hasOwnProperty(r)&&(u!=null||N!=null))switch(r){case"value":z=u;break;case"defaultValue":y=u;break;case"multiple":m=u;default:u!==N&&Oe(e,t,r,u,s,N)}t=y,n=m,s=V,z!=null?Fa(e,!!n,z,!1):!!s!=!!n&&(t!=null?Fa(e,!!n,t,!0):Fa(e,!!n,n?[]:"",!1));return;case"textarea":V=z=null;for(y in n)if(r=n[y],n.hasOwnProperty(y)&&r!=null&&!s.hasOwnProperty(y))switch(y){case"value":break;case"children":break;default:Oe(e,t,y,null,s,r)}for(m in s)if(r=s[m],u=n[m],s.hasOwnProperty(m)&&(r!=null||u!=null))switch(m){case"value":z=r;break;case"defaultValue":V=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(l(91));break;default:r!==u&&Oe(e,t,m,r,s,u)}Pd(e,z,V);return;case"option":for(var ae in n)if(z=n[ae],n.hasOwnProperty(ae)&&z!=null&&!s.hasOwnProperty(ae))switch(ae){case"selected":e.selected=!1;break;default:Oe(e,t,ae,null,s,z)}for(N in s)if(z=s[N],V=n[N],s.hasOwnProperty(N)&&z!==V&&(z!=null||V!=null))switch(N){case"selected":e.selected=z&&typeof z!="function"&&typeof z!="symbol";break;default:Oe(e,t,N,z,s,V)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ce in n)z=n[ce],n.hasOwnProperty(ce)&&z!=null&&!s.hasOwnProperty(ce)&&Oe(e,t,ce,null,s,z);for(D in s)if(z=s[D],V=n[D],s.hasOwnProperty(D)&&z!==V&&(z!=null||V!=null))switch(D){case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(l(137,t));break;default:Oe(e,t,D,z,s,V)}return;default:if(eo(t)){for(var ke in n)z=n[ke],n.hasOwnProperty(ke)&&z!==void 0&&!s.hasOwnProperty(ke)&&qc(e,t,ke,void 0,s,z);for(H in s)z=s[H],V=n[H],!s.hasOwnProperty(H)||z===V||z===void 0&&V===void 0||qc(e,t,H,z,s,V);return}}for(var A in n)z=n[A],n.hasOwnProperty(A)&&z!=null&&!s.hasOwnProperty(A)&&Oe(e,t,A,null,s,z);for(Y in s)z=s[Y],V=n[Y],!s.hasOwnProperty(Y)||z===V||z==null&&V==null||Oe(e,t,Y,z,s,V)}function Im(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function kb(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),s=0;s<n.length;s++){var r=n[s],u=r.transferSize,m=r.initiatorType,y=r.duration;if(u&&y&&Im(m)){for(m=0,y=r.responseEnd,s+=1;s<n.length;s++){var N=n[s],D=N.startTime;if(D>y)break;var H=N.transferSize,Y=N.initiatorType;H&&Im(Y)&&(N=N.responseEnd,m+=H*(N<y?1:(y-D)/(N-D)))}if(--s,t+=8*(u+m)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Gc=null,Yc=null;function Wl(e){return e.nodeType===9?e:e.ownerDocument}function e0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function t0(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Xc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Kc=null;function Vb(){var e=window.event;return e&&e.type==="popstate"?e===Kc?!1:(Kc=e,!0):(Kc=null,!1)}var n0=typeof setTimeout=="function"?setTimeout:void 0,_b=typeof clearTimeout=="function"?clearTimeout:void 0,a0=typeof Promise=="function"?Promise:void 0,Bb=typeof queueMicrotask=="function"?queueMicrotask:typeof a0<"u"?function(e){return a0.resolve(null).then(e).catch(Lb)}:n0;function Lb(e){setTimeout(function(){throw e})}function In(e){return e==="head"}function s0(e,t){var n=t,s=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(s===0){e.removeChild(r),Cs(t);return}s--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")s++;else if(n==="html")Ni(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ni(n);for(var u=n.firstChild;u;){var m=u.nextSibling,y=u.nodeName;u[qs]||y==="SCRIPT"||y==="STYLE"||y==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=m}}else n==="body"&&Ni(e.ownerDocument.body);n=r}while(n);Cs(t)}function i0(e,t){var n=e;e=0;do{var s=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=s}while(n)}function Qc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Qc(n),Fr(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Ub(e,t,n,s){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[qs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function Hb(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Kt(e.nextSibling),e===null))return null;return e}function l0(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function Zc(e){return e.data==="$?"||e.data==="$~"}function Pc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function qb(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var s=function(){t(),n.removeEventListener("DOMContentLoaded",s)};n.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Jc=null;function r0(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Kt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function o0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function c0(e,t,n){switch(t=Wl(n),e){case"html":if(e=t.documentElement,!e)throw Error(l(452));return e;case"head":if(e=t.head,!e)throw Error(l(453));return e;case"body":if(e=t.body,!e)throw Error(l(454));return e;default:throw Error(l(451))}}function Ni(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Fr(e)}var Qt=new Map,u0=new Set;function Il(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Rn=F.d;F.d={f:Gb,r:Yb,D:Xb,C:Kb,L:Qb,m:Zb,X:Jb,S:Pb,M:Fb};function Gb(){var e=Rn.f(),t=Xl();return e||t}function Yb(e){var t=Za(e);t!==null&&t.tag===5&&t.type==="form"?Mh(t):Rn.r(e)}var Ts=typeof document>"u"?null:document;function d0(e,t,n){var s=Ts;if(s&&typeof t=="string"&&t){var r=Lt(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),u0.has(r)||(u0.add(r),e={rel:e,crossOrigin:n,href:t},s.querySelector(r)===null&&(t=s.createElement("link"),ut(t,"link",e),tt(t),s.head.appendChild(t)))}}function Xb(e){Rn.D(e),d0("dns-prefetch",e,null)}function Kb(e,t){Rn.C(e,t),d0("preconnect",e,t)}function Qb(e,t,n){Rn.L(e,t,n);var s=Ts;if(s&&e&&t){var r='link[rel="preload"][as="'+Lt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+Lt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+Lt(n.imageSizes)+'"]')):r+='[href="'+Lt(e)+'"]';var u=r;switch(t){case"style":u=As(e);break;case"script":u=Ms(e)}Qt.has(u)||(e=v({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Qt.set(u,e),s.querySelector(r)!==null||t==="style"&&s.querySelector(wi(u))||t==="script"&&s.querySelector(Ti(u))||(t=s.createElement("link"),ut(t,"link",e),tt(t),s.head.appendChild(t)))}}function Zb(e,t){Rn.m(e,t);var n=Ts;if(n&&e){var s=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+Lt(s)+'"][href="'+Lt(e)+'"]',u=r;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ms(e)}if(!Qt.has(u)&&(e=v({rel:"modulepreload",href:e},t),Qt.set(u,e),n.querySelector(r)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ti(u)))return}s=n.createElement("link"),ut(s,"link",e),tt(s),n.head.appendChild(s)}}}function Pb(e,t,n){Rn.S(e,t,n);var s=Ts;if(s&&e){var r=Pa(s).hoistableStyles,u=As(e);t=t||"default";var m=r.get(u);if(!m){var y={loading:0,preload:null};if(m=s.querySelector(wi(u)))y.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Qt.get(u))&&Fc(e,n);var N=m=s.createElement("link");tt(N),ut(N,"link",e),N._p=new Promise(function(D,H){N.onload=D,N.onerror=H}),N.addEventListener("load",function(){y.loading|=1}),N.addEventListener("error",function(){y.loading|=2}),y.loading|=4,er(m,t,s)}m={type:"stylesheet",instance:m,count:1,state:y},r.set(u,m)}}}function Jb(e,t){Rn.X(e,t);var n=Ts;if(n&&e){var s=Pa(n).hoistableScripts,r=Ms(e),u=s.get(r);u||(u=n.querySelector(Ti(r)),u||(e=v({src:e,async:!0},t),(t=Qt.get(r))&&$c(e,t),u=n.createElement("script"),tt(u),ut(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(r,u))}}function Fb(e,t){Rn.M(e,t);var n=Ts;if(n&&e){var s=Pa(n).hoistableScripts,r=Ms(e),u=s.get(r);u||(u=n.querySelector(Ti(r)),u||(e=v({src:e,async:!0,type:"module"},t),(t=Qt.get(r))&&$c(e,t),u=n.createElement("script"),tt(u),ut(u,"link",e),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(r,u))}}function f0(e,t,n,s){var r=(r=ge.current)?Il(r):null;if(!r)throw Error(l(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=As(n.href),n=Pa(r).hoistableStyles,s=n.get(t),s||(s={type:"style",instance:null,count:0,state:null},n.set(t,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=As(n.href);var u=Pa(r).hoistableStyles,m=u.get(e);if(m||(r=r.ownerDocument||r,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,m),(u=r.querySelector(wi(e)))&&!u._p&&(m.instance=u,m.state.loading=5),Qt.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Qt.set(e,n),u||$b(r,e,n,m.state))),t&&s===null)throw Error(l(528,""));return m}if(t&&s!==null)throw Error(l(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ms(n),n=Pa(r).hoistableScripts,s=n.get(t),s||(s={type:"script",instance:null,count:0,state:null},n.set(t,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,e))}}function As(e){return'href="'+Lt(e)+'"'}function wi(e){return'link[rel="stylesheet"]['+e+"]"}function h0(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function $b(e,t,n,s){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?s.loading=1:(t=e.createElement("link"),s.preload=t,t.addEventListener("load",function(){return s.loading|=1}),t.addEventListener("error",function(){return s.loading|=2}),ut(t,"link",n),tt(t),e.head.appendChild(t))}function Ms(e){return'[src="'+Lt(e)+'"]'}function Ti(e){return"script[async]"+e}function m0(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var s=e.querySelector('style[data-href~="'+Lt(n.href)+'"]');if(s)return t.instance=s,tt(s),s;var r=v({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),tt(s),ut(s,"style",r),er(s,n.precedence,e),t.instance=s;case"stylesheet":r=As(n.href);var u=e.querySelector(wi(r));if(u)return t.state.loading|=4,t.instance=u,tt(u),u;s=h0(n),(r=Qt.get(r))&&Fc(s,r),u=(e.ownerDocument||e).createElement("link"),tt(u);var m=u;return m._p=new Promise(function(y,N){m.onload=y,m.onerror=N}),ut(u,"link",s),t.state.loading|=4,er(u,n.precedence,e),t.instance=u;case"script":return u=Ms(n.src),(r=e.querySelector(Ti(u)))?(t.instance=r,tt(r),r):(s=n,(r=Qt.get(u))&&(s=v({},n),$c(s,r)),e=e.ownerDocument||e,r=e.createElement("script"),tt(r),ut(r,"link",s),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(l(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(s=t.instance,t.state.loading|=4,er(s,n.precedence,e));return t.instance}function er(e,t,n){for(var s=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=s.length?s[s.length-1]:null,u=r,m=0;m<s.length;m++){var y=s[m];if(y.dataset.precedence===t)u=y;else if(u!==r)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Fc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $c(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var tr=null;function p0(e,t,n){if(tr===null){var s=new Map,r=tr=new Map;r.set(n,s)}else r=tr,s=r.get(n),s||(s=new Map,r.set(n,s));if(s.has(e))return s;for(s.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var u=n[r];if(!(u[qs]||u[lt]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(t)||"";m=e+m;var y=s.get(m);y?y.push(u):s.set(m,[u])}}return s}function x0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Wb(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function g0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ib(e,t,n,s){if(n.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=As(s.href),u=t.querySelector(wi(r));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=nr.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=u,tt(u);return}u=t.ownerDocument||t,s=h0(s),(r=Qt.get(r))&&Fc(s,r),u=u.createElement("link"),tt(u);var m=u;m._p=new Promise(function(y,N){m.onload=y,m.onerror=N}),ut(u,"link",s),n.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=nr.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Wc=0;function ev(e,t){return e.stylesheets&&e.count===0&&sr(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var s=setTimeout(function(){if(e.stylesheets&&sr(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&Wc===0&&(Wc=62500*kb());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&sr(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Wc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(r)}}:null}function nr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)sr(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var ar=null;function sr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ar=new Map,t.forEach(tv,e),ar=null,nr.call(e))}function tv(e,t){if(!(t.state.loading&4)){var n=ar.get(e);if(n)var s=n.get(null);else{n=new Map,ar.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<r.length;u++){var m=r[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(n.set(m.dataset.precedence,m),s=m)}s&&n.set(null,s)}r=t.instance,m=r.getAttribute("data-precedence"),u=n.get(m)||s,u===s&&n.set(null,r),n.set(m,r),this.count++,s=nr.bind(this),r.addEventListener("load",s),r.addEventListener("error",s),u?u.parentNode.insertBefore(r,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Ai={$$typeof:G,Provider:null,Consumer:null,_currentValue:I,_currentValue2:I,_threadCount:0};function nv(e,t,n,s,r,u,m,y,N){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xa(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xa(0),this.hiddenUpdates=Xa(null),this.identifierPrefix=s,this.onUncaughtError=r,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.incompleteTransitions=new Map}function y0(e,t,n,s,r,u,m,y,N,D,H,Y){return e=new nv(e,t,n,m,N,D,H,Y,y),t=1,u===!0&&(t|=24),u=Et(3,null,null,t),e.current=u,u.stateNode=e,t=Ro(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:s,isDehydrated:n,cache:t},Vo(u),e}function b0(e){return e?(e=ss,e):ss}function v0(e,t,n,s,r,u){r=b0(r),s.context===null?s.context=r:s.pendingContext=r,s=Gn(t),s.payload={element:n},u=u===void 0?null:u,u!==null&&(s.callback=u),n=Yn(e,s,t),n!==null&&(At(n,e,t),si(n,e,t))}function S0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ic(e,t){S0(e,t),(e=e.alternate)&&S0(e,t)}function j0(e){if(e.tag===13||e.tag===31){var t=va(e,67108864);t!==null&&At(t,e,67108864),Ic(e,67108864)}}function N0(e){if(e.tag===13||e.tag===31){var t=kt();t=Zr(t);var n=va(e,t);n!==null&&At(n,e,t),Ic(e,t)}}var ir=!0;function av(e,t,n,s){var r=R.T;R.T=null;var u=F.p;try{F.p=2,eu(e,t,n,s)}finally{F.p=u,R.T=r}}function sv(e,t,n,s){var r=R.T;R.T=null;var u=F.p;try{F.p=8,eu(e,t,n,s)}finally{F.p=u,R.T=r}}function eu(e,t,n,s){if(ir){var r=tu(s);if(r===null)Hc(e,t,s,lr,n),T0(e,s);else if(lv(r,e,t,n,s))s.stopPropagation();else if(T0(e,s),t&4&&-1<iv.indexOf(e)){for(;r!==null;){var u=Za(r);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=pe(u.pendingLanes);if(m!==0){var y=u;for(y.pendingLanes|=2,y.entangledLanes|=2;m;){var N=1<<31-pt(m);y.entanglements[1]|=N,m&=~N}rn(u),(Ce&6)===0&&(Gl=it()+500,vi(0))}}break;case 31:case 13:y=va(u,2),y!==null&&At(y,u,2),Xl(),Ic(u,2)}if(u=tu(s),u===null&&Hc(e,t,s,lr,n),u===r)break;r=u}r!==null&&s.stopPropagation()}else Hc(e,t,s,null,n)}}function tu(e){return e=no(e),nu(e)}var lr=null;function nu(e){if(lr=null,e=Qa(e),e!==null){var t=f(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=h(t),e!==null)return e;e=null}else if(n===31){if(e=p(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return lr=e,null}function w0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ji()){case fn:return 2;case Us:return 8;case fa:case Fi:return 32;case Hs:return 268435456;default:return 32}default:return 32}}var au=!1,ea=null,ta=null,na=null,Mi=new Map,Ci=new Map,aa=[],iv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function T0(e,t){switch(e){case"focusin":case"focusout":ea=null;break;case"dragenter":case"dragleave":ta=null;break;case"mouseover":case"mouseout":na=null;break;case"pointerover":case"pointerout":Mi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ci.delete(t.pointerId)}}function Ei(e,t,n,s,r,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:n,eventSystemFlags:s,nativeEvent:u,targetContainers:[r]},t!==null&&(t=Za(t),t!==null&&j0(t)),e):(e.eventSystemFlags|=s,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function lv(e,t,n,s,r){switch(t){case"focusin":return ea=Ei(ea,e,t,n,s,r),!0;case"dragenter":return ta=Ei(ta,e,t,n,s,r),!0;case"mouseover":return na=Ei(na,e,t,n,s,r),!0;case"pointerover":var u=r.pointerId;return Mi.set(u,Ei(Mi.get(u)||null,e,t,n,s,r)),!0;case"gotpointercapture":return u=r.pointerId,Ci.set(u,Ei(Ci.get(u)||null,e,t,n,s,r)),!0}return!1}function A0(e){var t=Qa(e.target);if(t!==null){var n=f(t);if(n!==null){if(t=n.tag,t===13){if(t=h(n),t!==null){e.blockedOn=t,Ud(e.priority,function(){N0(n)});return}}else if(t===31){if(t=p(n),t!==null){e.blockedOn=t,Ud(e.priority,function(){N0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function rr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=tu(e.nativeEvent);if(n===null){n=e.nativeEvent;var s=new n.constructor(n.type,n);to=s,n.target.dispatchEvent(s),to=null}else return t=Za(n),t!==null&&j0(t),e.blockedOn=n,!1;t.shift()}return!0}function M0(e,t,n){rr(e)&&n.delete(t)}function rv(){au=!1,ea!==null&&rr(ea)&&(ea=null),ta!==null&&rr(ta)&&(ta=null),na!==null&&rr(na)&&(na=null),Mi.forEach(M0),Ci.forEach(M0)}function or(e,t){e.blockedOn===t&&(e.blockedOn=null,au||(au=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,rv)))}var cr=null;function C0(e){cr!==e&&(cr=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){cr===e&&(cr=null);for(var t=0;t<e.length;t+=3){var n=e[t],s=e[t+1],r=e[t+2];if(typeof s!="function"){if(nu(s||n)===null)continue;break}var u=Za(n);u!==null&&(e.splice(t,3),t-=3,tc(u,{pending:!0,data:r,method:n.method,action:s},s,r))}}))}function Cs(e){function t(N){return or(N,e)}ea!==null&&or(ea,e),ta!==null&&or(ta,e),na!==null&&or(na,e),Mi.forEach(t),Ci.forEach(t);for(var n=0;n<aa.length;n++){var s=aa[n];s.blockedOn===e&&(s.blockedOn=null)}for(;0<aa.length&&(n=aa[0],n.blockedOn===null);)A0(n),n.blockedOn===null&&aa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(s=0;s<n.length;s+=3){var r=n[s],u=n[s+1],m=r[vt]||null;if(typeof u=="function")m||C0(n);else if(m){var y=null;if(u&&u.hasAttribute("formAction")){if(r=u,m=u[vt]||null)y=m.formAction;else if(nu(r)!==null)continue}else y=m.action;typeof y=="function"?n[s+1]=y:(n.splice(s,3),s-=3),C0(n)}}}function E0(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return r=m})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),s||setTimeout(n,20)}function n(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function su(e){this._internalRoot=e}ur.prototype.render=su.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(l(409));var n=t.current,s=kt();v0(n,s,e,t,null,null)},ur.prototype.unmount=su.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;v0(e.current,2,null,e,null,null),Xl(),t[Ka]=null}};function ur(e){this._internalRoot=e}ur.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ld();e={blockedOn:null,target:e,priority:t};for(var n=0;n<aa.length&&t!==0&&t<aa[n].priority;n++);aa.splice(n,0,e),n===0&&A0(e)}};var D0=i.version;if(D0!=="19.2.7")throw Error(l(527,D0,"19.2.7"));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=x(t),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var ov={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dr.isDisabled&&dr.supportsFiber)try{ha=dr.inject(ov),mt=dr}catch{}}return Ri.createRoot=function(e,t){if(!d(e))throw Error(l(299));var n=!1,s="",r=Bh,u=Lh,m=Uh;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(m=t.onRecoverableError)),t=y0(e,1,!1,null,null,n,s,null,r,u,m,E0),e[Ka]=t.current,Uc(e),new su(t)},Ri.hydrateRoot=function(e,t,n){if(!d(e))throw Error(l(299));var s=!1,r="",u=Bh,m=Lh,y=Uh,N=null;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(m=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError),n.formState!==void 0&&(N=n.formState)),t=y0(e,1,!0,t,n??null,s,r,N,u,m,y,E0),t.context=b0(null),n=t.current,s=kt(),s=Zr(s),r=Gn(s),r.callback=null,Yn(n,r,s),n=s,t.current.lanes=n,pa(t,n),rn(t),e[Ka]=t.current,Uc(e),new ur(t)},Ri.version="19.2.7",Ri}var H0;function yv(){if(H0)return ru.exports;H0=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(i){console.error(i)}}return a(),ru.exports=gv(),ru.exports}var bv=yv();/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */const Ua={bn:{appName:"সাদীনগর অগ্নী বীর সংঘ",subTitle:"ডিজিটাল চাঁদা রেজিস্টার ও নোটিশ বোর্ড",loginTitle:"সদস্য ভেরিফিকেশন ও প্রবেশদ্বার",phoneNumber:"মোবাইল নম্বর",enterPhone:"মোবাইল নম্বর (যেমন: 17XXXXXXXX / 5XXXXXXXX)",pinNumber:"পাসওয়ার্ড (অক্ষর + সংখ্যা)",enterPin:"আপনার পাসওয়ার্ড লিখুন (যেমন: Joy1234)",verifyAndLogin:"ভেরিফাই করে প্রবেশ করুন",registerTab:"নতুন সদস্য রেজিষ্ট্রেশন",loginTab:"সদস্য লগইন",name:"আপনার নাম",enterName:"সম্পূর্ণ নাম লিখুন (বাংলা/ইংরেজি)",adminPasscode:"এডমিন পাসকোড (ঐচ্ছিক)",enterAdminPasscode:"যদি আপনি এডমিন/অর্গানাইজার হন",registerButton:"রেজিষ্ট্রেশন সম্পন্ন করুন",logout:"লগআউট",roleAdmin:"পরিচালক (Admin)",roleMember:"সাধারণ সদস্য",statusActive:"সক্রিয়",statusInactive:"নিষ্ক্রিয়",tabHome:"হোম পেজ (Home)",tabNotices:"বিজ্ঞপ্তি বোর্ড (Notices)",tabLedger:"চাঁদা খাতা (Ledger)",tabStats:"হিসাব নিকাশ (Stats)",tabMembers:"সদস্য পরিচালনা",addNotice:"নতুন বিজ্ঞপ্তি বা নোটিশ পোস্ট করুন",noticeTitle:"নোটিশের শিরোনাম",noticeContent:"নোটিশের বিস্তারিত বিবরণ ও সময়সূচী",noticeCategory:"ক্যাটাগরি",catPuja:"পূজা প্রস্তুতি (Puja)",catMeeting:"সাধারণ সভা (Meeting)",catNotice:"জরুরি নোটিশ",catGeneral:"অন্যান্য (General)",postButton:"নোটিশটি পোস্ট করুন",postedBy:"পোস্ট করেছেন",postedOn:"তারিখ",ledgerTitle:"মাসিক চাঁদা আদায়ের তালিকা",ledgerSub:"সদস্যদের মাস-ভিত্তিক চাঁদা ও বকেয়া হিসাব",addPayment:"নতুন চাঁদা রেকর্ড করুন",selectMember:"সদস্য নির্বাচন করুন",paymentMonth:"চাঁদার মাস",paymentYear:"বছর",paymentAmount:"টাকার পরিমাণ (টাকা)",receiptNo:"রসিদ নম্বর (ঐচ্ছিক)",enterReceiptNo:"রসিদ বইয়ের ক্রমিক নং",recordPaymentButton:"চাঁদা খাতায় জমা করুন",paymentHistory:"টাকা জমার সাম্প্রতিক ইতিহাস",receiptLabel:"রসিদ নম্বর",recordedBy:"রেকর্ড করেছেন",tableMemberName:"সদস্যের নাম",tableId:"আইডি",totalPaid:"মোট প্রদান",jan:"জানুয়ারি",feb:"ফেব্রুয়ারি",mar:"মার্চ",apr:"এপ্রিল",may:"মে",jun:"জুনি",jul:"জুলাই",aug:"আগস্ট",sep:"সেপ্টেম্বর",oct:"অক্টোবর",nov:"নভেম্বর",dec:"ডিসেম্বর",analyticsTitle:"সংঘের আর্থিক পরিসংখ্যান",totalMembers:"মোট নিবন্ধিত সদস্য",totalCollection:"সর্বমোট চাঁদা আদায়",curTotalTitle:"পূজার বাজেট সঞ্চয়",avgCollection:"সদস্য প্রতি গড় চাঁদা",chartTitle:"মাসিক চাঁদা আদায়ের অগ্রগতির গ্রাফ",rupeesSymbol:"৳",memberManagerTitle:"নিবন্ধিত সদস্যদের তালিকা ও পিন কোড",memberManagerSub:"এডমিন এখান থেকে সদস্য যুক্ত, পিন কোড উদ্ধার এবং স্ট্যাটাস পরিবর্তন করতে পারবেন।",addMemberTitle:"নতুন সদস্য সরাসরি যুক্ত করুন",makeAdmin:"এডমিন করুন",makeMember:"সদস্য করুন",deactivate:"নিষ্ক্রিয় করুন",activate:"সক্রিয় করুন",pinCodeIs:"পাসওয়ার্ড",allLedgerTrans:"সকল চাঁদা জমা ও রসিদ সমূহ",actionVoid:"বাতিল করুন",confirmVoid:"আপনি কি নিশ্চিত যে এই পেমেন্ট রেকর্ডটি বাতিল করতে চান?",errorGeneric:"অনুগ্রহ করে সকল তথ্য সঠিক উপায়ে পূরণ করুন।",successReg:"রেজিষ্ট্রেশন সফলভাবে সম্পন্ন হয়েছে!",invalidLogin:"ইউজারনেম / মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়!",noNotices:"বর্তমানে কোনো নোটিশ বা ঘোষণা নেই।"},en:{appName:"Sadinagar Agni Veer Sangha",subTitle:"Digital Subscription Registry & Notice Board",loginTitle:"Member Verification & Portal",phoneNumber:"Mobile Number",enterPhone:"Enter mobile number (e.g. 17XXXXXXXX / 5XXXXXXXX)",pinNumber:"Password (Letters + Numbers)",enterPin:"Enter your password (e.g. Joy1234)",verifyAndLogin:"Verify & Enter App",registerTab:"New Member Registration",loginTab:"Member Login",name:"Your Name",enterName:"Enter full name (Bengali/English)",adminPasscode:"Admin Passcode (Optional)",enterAdminPasscode:"Enter passcode if organizing admin",registerButton:"Complete Registration",logout:"Logout",roleAdmin:"Organizer (Admin)",roleMember:"General Member",statusActive:"Active",statusInactive:"Inactive",tabHome:"Home Page",tabNotices:"Notice Board",tabLedger:"Subscription Ledger",tabStats:"Financial Analytics",tabMembers:"Member Director",addNotice:"Publish New Notice or Event Details",noticeTitle:"Notice Title",noticeContent:"Notice Message, Schedule & Details",noticeCategory:"Category",catPuja:"Puja Preparation",catMeeting:"General Meeting",catNotice:"Urgent Notice",catGeneral:"General Updates",postButton:"Publish / Post Notice",postedBy:"Posted By",postedOn:"Date",ledgerTitle:"Monthly Subscriptions Ledger",ledgerSub:"Month-by-month member subscription ledger & clearance",addPayment:"Record New Subscription Payment",selectMember:"Select Member",paymentMonth:"Subscription Month",paymentYear:"Year",paymentAmount:"Paid Amount (INR)",receiptNo:"Receipt Number (Optional)",enterReceiptNo:"Manual Book Receipt No",recordPaymentButton:"Save to Ledger Book",paymentHistory:"Recent Contribution Logs",receiptLabel:"Receipt No",recordedBy:"Recorded By",tableMemberName:"Member Name",tableId:"M-ID",totalPaid:"Total Paid",jan:"Jan",feb:"Feb",mar:"Mar",apr:"Apr",may:"May",jun:"Jun",jul:"Jul",aug:"Aug",sep:"Sep",oct:"Oct",nov:"Nov",dec:"Dec",analyticsTitle:"Sangha Financial Dashboard",totalMembers:"Total Registered Members",totalCollection:"Total Subscriptions Collected",curTotalTitle:"Puja Budget Savings",avgCollection:"Average Contribution / Member",chartTitle:"Monthly Subscription Collection Trend",rupeesSymbol:"₹",memberManagerTitle:"Registered Member Directory & Login PINs",memberManagerSub:"Admins can view member details, recover forgotten PINs, toggle statuses or roles",addMemberTitle:"Add Member Manually",makeAdmin:"Make Admin",makeMember:"Demote to Member",deactivate:"Disable Account",activate:"Activate Account",pinCodeIs:"Password",allLedgerTrans:"All Subscription Transactions",actionVoid:"Void Entries",confirmVoid:"Are you sure you want to void this payment record?",errorGeneric:"Please fill in all details correctly.",successReg:"Registration successful!",invalidLogin:"Invalid username / mobile or password!",noNotices:"No current updates on notice board."}};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Sv=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(i,o,l)=>l?l.toUpperCase():o.toLowerCase()),q0=a=>{const i=Sv(a);return i.charAt(0).toUpperCase()+i.slice(1)},lx=(...a)=>a.filter((i,o,l)=>!!i&&i.trim()!==""&&l.indexOf(i)===o).join(" ").trim(),jv=a=>{for(const i in a)if(i.startsWith("aria-")||i==="role"||i==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=M.forwardRef(({color:a="currentColor",size:i=24,strokeWidth:o=2,absoluteStrokeWidth:l,className:d="",children:f,iconNode:h,...p},g)=>M.createElement("svg",{ref:g,...Nv,width:i,height:i,stroke:a,strokeWidth:l?Number(o)*24/Number(i):o,className:lx("lucide",d),...!f&&!jv(p)&&{"aria-hidden":"true"},...p},[...h.map(([x,b])=>M.createElement(x,b)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=(a,i)=>{const o=M.forwardRef(({className:l,...d},f)=>M.createElement(wv,{ref:f,iconNode:i,className:lx(`lucide-${vv(q0(a))}`,`lucide-${a}`,l),...d}));return o.displayName=q0(a),o};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Av=ue("award",Tv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Cv=ue("bell",Mv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],id=ue("book-open",Ev);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z",key:"169p4p"}],["path",{d:"m9 10 2 2 4-4",key:"1gnqz4"}]],Rv=ue("bookmark-check",Dv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=[["path",{d:"M16 19h6",key:"xwg31i"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M19 16v6",key:"tddt3s"}],["path",{d:"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5",key:"1glfrc"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 2v4",key:"1cmpym"}]],Ov=ue("calendar-plus",zv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Vv=ue("calendar",kv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Bv=ue("camera",_v);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Uv=ue("check",Lv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Mu=ue("circle-alert",Hv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],rx=ue("circle-check-big",qv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ld=ue("circle-check",Gv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]],Xv=ue("circle-plus",Yv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Cu=ue("clock",Kv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Zv=ue("copy",Qv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]],Jv=ue("dollar-sign",Pv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],$v=ue("download",Fv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["path",{d:"M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3.072",key:"n6s66f"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m6.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.88.001l-1.846.85a.5.5 0 0 1-.693-.593l1.29-4.88",key:"1e6yvx"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],Iv=ue("file-badge",Wv);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],_r=ue("flame",e1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1",key:"bkv52"}],["path",{d:"M12 8v13",key:"1c76mn"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",key:"6wjy6b"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",key:"1ihvrl"}]],n1=ue("gift",t1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],s1=ue("globe",a1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],ox=ue("heart",i1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],r1=ue("house",l1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M6 3h12",key:"ggurg9"}],["path",{d:"M6 8h12",key:"6g4wlu"}],["path",{d:"m6 13 8.5 8",key:"u1kupk"}],["path",{d:"M6 13h3",key:"wdp6ag"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10",key:"1nkvk2"}]],c1=ue("indian-rupee",o1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],d1=ue("info",u1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]],cx=ue("key",f1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],ux=ue("landmark",h1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],p1=ue("lock",m1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],g1=ue("log-out",x1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],b1=ue("map-pin",y1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",key:"q8bfy3"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",key:"1853fq"}],["path",{d:"M8 6v8",key:"15ugcq"}]],Eu=ue("megaphone",v1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M14 14a2 2 0 0 0 2-2V8h-2",key:"1r06pg"}],["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}],["path",{d:"M8 14a2 2 0 0 0 2-2V8H8",key:"1jzu5j"}]],j1=ue("message-square-quote",S1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],G0=ue("phone",N1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],T1=ue("printer",w1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],M1=ue("rotate-ccw",A1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"7g6ntu"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"ijws7r"}],["path",{d:"M7 21h10",key:"1b0cd5"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",key:"3gwbw2"}]],E1=ue("scale",C1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],dx=ue("search",D1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],z1=ue("send",R1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],rd=ue("shield-check",O1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Du=ue("shield",k1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],Y0=ue("smartphone",V1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Ru=ue("sparkles",_1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],L1=ue("target",B1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],H1=ue("trash-2",U1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Tr=ue("trending-up",q1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Y1=ue("user-check",G1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],zu=ue("user-plus",X1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],fx=ue("user",K1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Br=ue("users",Q1);function Z1({lang:a}){const[i,o]=M.useState(null),[l,d]=M.useState(!0),f=Ua[a];if(M.useEffect(()=>{fetch("/api/public-stats").then(p=>p.json()).then(p=>{o(p),d(!1)}).catch(p=>{console.error("Error loading welcome page stats:",p),d(!1)})},[]),l)return c.jsx("div",{className:"bg-white rounded-3xl border border-stone-200 p-6 flex justify-center items-center",children:c.jsx(GadaFireLoader,{compact:!0,label:a==="bn"?"পরিসংখ্যান লোড হচ্ছে...":"Loading Stats..."})});if(!i)return null;const h=Object.values(i.monthWise).reduce((p,g)=>Math.max(p,g),1);return c.jsxs("div",{id:"welcome-stats",className:"bg-white rounded-3xl border border-stone-200/90 shadow-sm overflow-hidden",children:[c.jsxs("div",{className:"bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-stone-50 px-5 sm:px-6 py-5 border-b border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"text-[11px] font-extrabold text-orange-800 uppercase tracking-wider inline-flex items-center gap-1.5",children:[c.jsx(rd,{className:"h-3.5 w-3.5 text-orange-700"}),a==="bn"?"সংঘের উন্মুক্ত আর্থিক প্রতিবেদন":"Official Transparency Register"]}),c.jsx("h3",{className:"text-lg sm:text-xl font-black text-slate-900 mt-1 tracking-tight",children:a==="bn"?"অগ্নি বীর সংঘ এক নজরে":"Agni Veer Sangha at a Glance"}),c.jsx("p",{className:"text-xs text-slate-600 mt-0.5",children:a==="bn"?"সংঘের সদস্য ও মাসিক চাঁদার স্বচ্ছ হিসাব":"Live summary of verified members & Puja funds"})]}),c.jsxs("div",{className:"sm:text-right bg-white/90 px-4 py-2.5 rounded-2xl border border-orange-200/80 shadow-xs shrink-0",children:[c.jsx("div",{className:"text-[10px] uppercase font-extrabold text-slate-500 tracking-wider",children:f.totalCollection}),c.jsxs("div",{className:"text-2xl font-black text-rose-700 font-mono tabular-nums leading-tight mt-0.5",children:[f.rupeesSymbol,i.totalCollected.toLocaleString()]})]})]}),c.jsxs("div",{className:"p-5 sm:p-6 space-y-5",children:[c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3.5",children:[c.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-2xl border border-stone-200/80 flex items-center gap-3.5",children:[c.jsx("div",{className:"h-11 w-11 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center shrink-0",children:c.jsx(Br,{className:"h-5 w-5"})}),c.jsxs("div",{children:[c.jsx("div",{className:"text-xl font-black text-slate-900 font-mono tabular-nums leading-none",children:i.activeMembersCount}),c.jsx("div",{className:"text-xs font-semibold text-slate-600 mt-1",children:f.totalMembers})]})]}),c.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-2xl border border-stone-200/80 flex items-center gap-3.5",children:[c.jsx("div",{className:"h-11 w-11 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center shrink-0",children:c.jsx(ux,{className:"h-5 w-5"})}),c.jsxs("div",{children:[c.jsxs("div",{className:"text-xl font-black text-slate-900 font-mono tabular-nums leading-none",children:[f.rupeesSymbol,i.totalCollected.toLocaleString()]}),c.jsx("div",{className:"text-xs font-semibold text-slate-600 mt-1",children:a==="bn"?"বর্তমান পূজা সঞ্চয়":"Puja Savings Balance"})]})]}),c.jsxs("div",{className:"bg-stone-50/80 p-4 rounded-2xl border border-stone-200/80 flex items-center gap-3.5",children:[c.jsx("div",{className:"h-11 w-11 bg-rose-100 text-rose-700 rounded-xl flex items-center justify-center shrink-0",children:c.jsx(Tr,{className:"h-5 w-5"})}),c.jsxs("div",{children:[c.jsxs("div",{className:"text-xl font-black text-slate-900 font-mono tabular-nums leading-none",children:[f.rupeesSymbol,i.activeMembersCount?Math.round(i.totalCollected/i.activeMembersCount).toLocaleString():0]}),c.jsx("div",{className:"text-xs font-semibold text-slate-600 mt-1",children:f.avgCollection})]})]})]}),c.jsxs("div",{className:"bg-stone-50/70 rounded-2xl border border-stone-200/70 p-4 sm:p-5",children:[c.jsxs("h4",{className:"text-xs font-extrabold uppercase text-slate-600 tracking-wider mb-3.5 flex items-center gap-1.5",children:[c.jsx(Tr,{className:"h-4 w-4 text-orange-600"}),f.chartTitle]}),Object.keys(i.monthWise).length===0?c.jsx("p",{className:"text-xs text-center text-slate-500 py-3",children:a==="bn"?"কোন চাঁদা জমা তথ্য এখনো নেই":"No contributions captured yet."}):c.jsx("div",{className:"space-y-3",children:Object.entries(i.monthWise).map(([p,g])=>{const x=g,b=Math.max(12,x/h*100);return c.jsxs("div",{className:"space-y-1.5",children:[c.jsxs("div",{className:"flex justify-between items-center text-xs font-semibold",children:[c.jsx("span",{className:"text-slate-700",children:p}),c.jsxs("span",{className:"text-slate-900 font-mono font-bold tabular-nums",children:[f.rupeesSymbol,x.toLocaleString()]})]}),c.jsx("div",{className:"w-full bg-stone-200/80 rounded-full h-2.5 overflow-hidden",children:c.jsx("div",{className:"bg-gradient-to-r from-rose-700 via-orange-600 to-amber-500 h-2.5 rounded-full transition-all",style:{width:`${b}%`}})})]},p)})})]})]})]})}function P1({currentUser:a,lang:i}){const[o,l]=M.useState([]),[d,f]=M.useState(!0),[h,p]=M.useState("all"),[g,x]=M.useState(""),[b,v]=M.useState(""),[S,T]=M.useState("general"),[C,O]=M.useState(!1),[B,U]=M.useState(""),[X,G]=M.useState(""),[confirmDelNotice,setConfirmDelNotice]=M.useState(null),L=Ua[i],Q=()=>{f(!0),fetch("/api/announcements").then(k=>k.json()).then(k=>{l(Array.isArray(k)?k:[]),f(!1)}).catch(k=>{console.error("Error fetching notices:",k),f(!1)})};M.useEffect(()=>{Q()},[]);const delNotice=async id=>{U(""),G("");try{const r=await fetch(`/api/announcements/${id}?requesterId=${a.id}`,{method:"DELETE"}),resJ=await r.json();if(!r.ok)throw new Error(resJ.error||"Failed to delete notice");setConfirmDelNotice(null),G(i==="bn"?"নোটিশটি মুছে ফেলা হয়েছে!":"Notice deleted!"),Q()}catch(er){U(er.message||L.errorGeneric)}},J=async k=>{if(k.preventDefault(),!g.trim()||!b.trim()){U(L.errorGeneric);return}O(!0),U(""),G("");try{const re=await fetch("/api/announcements/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:g,content:b,category:S,requesterId:a.id})}),P=await re.json();if(!re.ok)throw new Error(P.error||"Failed to publish notice");G(i==="bn"?"নোটিশটি সফলভাবে প্রকাশ করা হয়েছে!":"Notice published successfully!"),x(""),v(""),T("general"),Q()}catch(re){U(re.message||L.errorGeneric)}finally{O(!1)}},Z=k=>{switch(k){case"puja":return"bg-amber-100 text-amber-800 border-amber-200";case"meeting":return"bg-sky-100 text-sky-800 border-sky-250";case"notice":return"bg-rose-100 text-rose-800 border-rose-200";default:return"bg-slate-100 text-slate-800 border-slate-200"}},W=k=>{switch(k){case"puja":return c.jsx(Ru,{className:"h-4 w-4 text-amber-600"});case"meeting":return c.jsx(Ov,{className:"h-4 w-4 text-sky-600"});case"notice":return c.jsx(Cv,{className:"h-4 w-4 text-rose-600"});default:return c.jsx(Eu,{className:"h-4 w-4 text-slate-600"})}},ne=o.filter(k=>h==="all"||String(k.category||"").toLowerCase()===h);return c.jsxs("div",{className:"space-y-6",children:[(a.role==="admin"||a.role==="super_admin")&&c.jsxs("div",{id:"notice-composer",className:"bg-white rounded-2xl border border-orange-100 p-6 shadow-sm",children:[c.jsxs("h3",{className:"text-lg font-bold text-slate-800 flex items-center gap-2 mb-4",children:[c.jsx(Eu,{className:"h-5 w-5 text-orange-600"}),L.addNotice]}),c.jsxs("form",{onSubmit:J,className:"space-y-4",children:[B&&c.jsx("div",{className:"p-3 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100",children:B}),X&&c.jsx("div",{className:"p-3 bg-green-50 text-green-700 text-sm rounded-xl border border-green-100",children:X}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[c.jsxs("div",{className:"md:col-span-2",children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:L.noticeTitle}),c.jsx("input",{type:"text",required:!0,placeholder:i==="bn"?"যেমন: শ্রী শ্রী দুর্গোৎসব ২০২৬ বাজেট সভা":"e.g. Durga Puja 25 Budget Meeting",value:g,onChange:k=>x(k.target.value),className:"w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-orange-500"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:L.noticeCategory}),c.jsxs("select",{value:S,onChange:k=>T(k.target.value),className:"w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-orange-500 bg-white",children:[c.jsx("option",{value:"general",children:L.catGeneral}),c.jsx("option",{value:"puja",children:L.catPuja}),c.jsx("option",{value:"meeting",children:L.catMeeting}),c.jsx("option",{value:"notice",children:L.catNotice})]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:L.noticeContent}),c.jsx("textarea",{required:!0,rows:4,placeholder:i==="bn"?"এখানে আপনার সভার নোটিশ বিস্তারিতভাবে লিখুন এবং সবার কাছে ছড়িয়ে দিন...":"Enter full announcement update detail here...",value:b,onChange:k=>v(k.target.value),className:"w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-orange-500"})]}),c.jsx("div",{className:"flex justify-end",children:c.jsx("button",{type:"submit",disabled:C,className:"bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all",children:C?c.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}):c.jsxs(c.Fragment,{children:[c.jsx(z1,{className:"h-4 w-4"}),L.postButton]})})})]})]}),c.jsx("div",{className:"flex flex-wrap items-center gap-2 pb-2",children:[{key:"all",label:i==="bn"?"সব নোটিশ":"All Notices"},{key:"puja",label:L.catPuja},{key:"meeting",label:L.catMeeting},{key:"notice",label:L.catNotice},{key:"general",label:L.catGeneral}].map(k=>c.jsx("button",{onClick:()=>p(k.key),className:`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide border-2 transition-all cursor-pointer shadow-xs ${h===k.key?"bg-orange-600 text-white border-orange-700 shadow-md ring-2 ring-orange-300":"bg-white text-slate-800 border-slate-300 hover:border-orange-400 hover:bg-orange-50"}`,children:k.label},k.key))}),d?c.jsx(GadaFireLoader,{label:i==="bn"?"নোটিশ বোর্ড লোড হচ্ছে...":"Loading Notices..."}):ne.length===0?c.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 p-12 text-center",children:[c.jsx(j1,{className:"h-12 w-12 text-slate-300 mx-auto mb-3"}),c.jsx("p",{className:"text-sm font-medium text-slate-500",children:L.noNotices})]}):c.jsx("div",{className:"space-y-4",children:ne.map((k,re)=>{const _dt=new Date(k.postedAt||k.createdAt||"");const P=isNaN(_dt.getTime())?(i==="bn"?"সাম্প্রতিক":"Recent"):_dt.toLocaleDateString(i==="bn"?"bn-BD":"en-IN",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"});return c.jsxs("div",{id:`notice-card-${k.id}`,className:"bg-white rounded-2xl border border-slate-100 p-6 shadow-xs hover:shadow-sm transition-shadow relative overflow-hidden",children:[c.jsx("div",{className:`absolute top-0 left-0 w-1.5 h-full ${k.category==="puja"?"bg-amber-500":k.category==="meeting"?"bg-sky-500":k.category==="notice"?"bg-rose-500":"bg-slate-400"}`}),c.jsxs("div",{className:"pl-2",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[c.jsxs("span",{className:`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1.5 ${Z(k.category)}`,children:[W(k.category),k.category==="general"&&L.catGeneral,k.category==="meeting"&&L.catMeeting,k.category==="notice"&&L.catNotice,k.category==="puja"&&L.catPuja]}),c.jsxs("span",{className:"text-[10px] uppercase font-bold text-slate-400 tracking-wider",children:[L.postedOn,": ",P]})]}),c.jsx("h4",{className:"text-base font-bold text-slate-800 hover:text-orange-500 transition-colors mb-2",children:k.title}),c.jsx("p",{className:"text-sm text-slate-600 leading-relaxed whitespace-pre-line bg-stone-50 p-4 rounded-xl border border-stone-100",children:k.content}),c.jsxs("div",{className:"flex items-center justify-between border-t border-slate-100 pt-3 mt-4 text-[11px] text-slate-400",children:[c.jsxs("div",{children:[L.postedBy,": ",c.jsx("span",{className:"font-semibold text-slate-700",children:k.postedBy||k.authorId||(i==="bn"?"সংঘ প্রশাসন":"Sangha Admin")})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[(a.role==="admin"||a.role==="super_admin")&&(confirmDelNotice===k.id?c.jsxs("span",{className:"inline-flex items-center gap-1",children:[c.jsx("button",{type:"button",onClick:()=>delNotice(k.id),className:"px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer",children:i==="bn"?"মুছুন":"Delete"}),c.jsx("button",{type:"button",onClick:()=>setConfirmDelNotice(null),className:"px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer",children:i==="bn"?"না":"No"})]}):c.jsx("button",{type:"button",onClick:()=>setConfirmDelNotice(k.id),className:"p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 border border-rose-200 rounded-lg shadow-xs transition-colors cursor-pointer",title:i==="bn"?"নোটিশ মুছুন":"Delete notice",children:c.jsx(H1,{className:"h-3.5 w-3.5"})})),c.jsx("div",{className:"bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[9px] font-mono leading-none",children:k.id})]})]})]})]},k.id)})})]})}function J1({currentUser:a,lang:i}){const[o,l]=M.useState([]),[d,f]=M.useState([]),[h,p]=M.useState(!0),[g,x]=M.useState(""),[b,v]=M.useState(2026),[S,T]=M.useState(""),[C,O]=M.useState(["January","February","March","April","May","June","July","August","September","October","November","December"][new Date().getMonth()]),[B,U]=M.useState("500"),[X,G]=M.useState(""),[L,Q]=M.useState(!1),[J,Z]=M.useState(""),[W,ne]=M.useState(""),[confirmPayDel,setConfirmPayDel]=M.useState(null),[verifyingId,setVerifyingId]=M.useState(null),[rejectingId,setRejectingId]=M.useState(null),[rejectReason,setRejectReason]=M.useState(""),[previewProof,setPreviewProof]=M.useState(null),[entryMethod,setEntryMethod]=M.useState("নগদ (Cash)"),k=Ua[i],re=[{key:"January",label:k.jan},{key:"February",label:k.feb},{key:"March",label:k.mar},{key:"April",label:k.apr},{key:"May",label:k.may},{key:"June",label:k.jun},{key:"July",label:k.jul},{key:"August",label:k.aug},{key:"September",label:k.sep},{key:"October",label:k.oct},{key:"November",label:k.nov},{key:"December",label:k.dec}],P=[2025,2026,2027],Ne=async()=>{p(!0);try{const[K,j]=await Promise.all([fetch("/api/members"),fetch("/api/payments")]),_=await K.json(),$=await j.json();l(_.filter(te=>te.status==="active")),f($),p(!1)}catch(K){console.error("Error loading ledger data:",K),p(!1)}};M.useEffect(()=>{Ne()},[]);const de=async K=>{if(K.preventDefault(),!S||!B){ne(k.errorGeneric);return}Q(!0),ne(""),Z("");try{const j=await fetch("/api/payments/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({memberId:S,year:b,month:C,amount:Number(B),receiptNo:X,paymentMethod:entryMethod,entrySource:"admin_ledger",requesterId:a.id})}),_=await j.json();if(!j.ok)throw new Error(_.error||"Failed to save subscription payment");Z(i==="bn"?"চাঁদা খাতায় সফলভাবে জমা হয়েছে!":"Subscription saved successfully!"),G(""),Ne()}catch(j){ne(j.message||k.errorGeneric)}finally{Q(!1)}},verifyPay=async(pid,act,rsn)=>{setVerifyingId(pid),ne(""),Z("");try{const j=await fetch("/api/payments/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({paymentId:pid,action:act,requesterId:a.id,rejectedReason:rsn})}),_=await j.json();if(!j.ok)throw new Error(_.error||"Verification failed");setRejectingId(null),setRejectReason(""),Z(act==="approve"?(i==="bn"?"✅ পেমেন্ট গৃহীত হয়েছে এবং সদস্য আইডিতে নোটিফিকেশন ও রসিদ/মেমো পাঠানো হয়েছে!":"✅ Payment approved! Notification & receipt sent to member."):(i==="bn"?"❌ পেমেন্টটি বাতিল করা হয়েছে এবং সদস্যকে জানানো হয়েছে।":"❌ Payment rejected & member notified.")),window.dispatchEvent(new CustomEvent("sabs:refresh-notifications")),Ne()}catch(j){ne(j.message||"Verification error")}finally{setVerifyingId(null)}},Me=async K=>{ne(""),Z("");try{const j=await fetch(`/api/payments/${K}?requesterId=${a.id}`,{method:"DELETE"}),_=await j.json();if(!j.ok)throw new Error(_.error);setConfirmPayDel(null),Z(i==="bn"?"চাঁদার এন্ট্রি বাতিল করা হয়েছে!":"Payment deleted!"),Ne()}catch(j){ne(j.message||"Failed to delete payment")}},pendingList=d.filter(_=>_.status==="pending"),R=o.filter(K=>K.name.toLowerCase().includes(g.toLowerCase())||K.phone.includes(g)||K.id.toLowerCase().includes(g.toLowerCase())),F=(K,j)=>d.find(_=>_.memberId===K&&String(_.month||"").slice(0,3).toLowerCase()===j.slice(0,3).toLowerCase()&&Number(_.year)===b&&_.status!=="pending"&&_.status!=="rejected")||d.find(_=>_.memberId===K&&String(_.month||"").slice(0,3).toLowerCase()===j.slice(0,3).toLowerCase()&&Number(_.year)===b&&_.status==="pending"),I=K=>d.filter(j=>j.memberId===K&&Number(j.year)===b&&j.status!=="pending"&&j.status!=="rejected").reduce((j,_)=>j+Number(_.amount||0),0),oe=(K,j)=>{if(a.role!=="admin"&&a.role!=="super_admin")return;T(K.id),O(j);const _=d.find(te=>te.memberId===K.id);U(_?String(_.amount):"500"),Z(""),ne("");const $=document.getElementById("subscription-form-card");$&&$.scrollIntoView({behavior:"smooth"})};return c.jsxs("div",{className:"space-y-6",children:[c.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-xs",children:[c.jsxs("div",{className:"relative flex-1",children:[c.jsx(dx,{className:"absolute left-3.5 top-3 h-4 w-4 text-slate-400"}),c.jsx("input",{type:"text",placeholder:i==="bn"?"নাম, মোবাইল বা মেম্বার আইডি দিয়ে খুঁজুন...":"Search member by name, mobile, id...",value:g,onChange:K=>x(K.target.value),className:"w-full text-sm border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-orange-500"})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("label",{className:"text-xs font-bold text-slate-400 uppercase tracking-widest leading-none",children:i==="bn"?"বছর সিলেক্ট করুন":"Select Year"}),c.jsx("div",{className:"inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50",children:P.map(K=>c.jsx("button",{onClick:()=>v(K),className:`px-3.5 py-1 text-xs font-bold rounded-md transition-all ${b===K?"bg-white text-orange-600 shadow-xs":"text-slate-600 hover:text-orange-500"}`,children:K},K))})]})]}),null,(sabsIsPaymentVerifier(a))&&pendingList.length>0&&c.jsxs("div",{className:"bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 border-2 border-amber-300 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("span",{className:"text-lg",children:"⏳"}),c.jsxs("div",{children:[c.jsxs("h3",{className:"font-black text-sm sm:text-base text-amber-950",children:[i==="bn"?"যাচাইয়ের অপেক্ষায় থাকা বিকাশ পেমেন্ট":"Pending bKash Verification"," (",pendingList.length,")"]}),c.jsx("p",{className:"text-[11px] text-amber-800 font-semibold",children:i==="bn"?"৫ সদস্যের বিশেষ পরিষদ: বিকাশ SMS-এর সাথে TxnID, তারিখ, টাকার অঙ্ক ও প্রমাণ (ছবি/PDF) মিলিয়ে গ্রহণ করলে সদস্য আইডিতে নোটিফিকেশন ও রসিদ/মেমো চলে যাবে।":"5-Member Special Council: Check TxnID, date, amount & proof (image/PDF). Approval sends notification & receipt/memo to member."})]})]})]}),c.jsx("div",{className:"space-y-2.5",children:pendingList.map(pp=>c.jsxs("div",{className:"bg-white rounded-xl border-2 border-amber-200 p-3.5 shadow-xs space-y-2.5",children:[c.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[c.jsxs("div",{className:"space-y-0.5 text-xs",children:[c.jsxs("div",{className:"font-black text-slate-900",children:[pp.memberName," (",pp.memberId,") — ",c.jsxs("span",{className:"text-rose-600 font-mono",children:["৳",pp.amount]})]}),c.jsxs("div",{className:"text-[11px] text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5",children:[c.jsxs("span",{children:[i==="bn"?"মাস: ":"Month: ",c.jsxs("strong",{children:[pp.month," ",pp.year]})]}),c.jsxs("span",{className:"font-mono font-black text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded",children:["TxnID: ",pp.receiptNo||"-"]}),pp.paymentDate&&c.jsxs("span",{className:"font-bold text-slate-700",children:[i==="bn"?"তারিখ: ":"Date: ",pp.paymentDate]}),pp.senderPhone&&c.jsxs("span",{className:"font-mono font-bold text-slate-800",children:[i==="bn"?"প্রেরক: ":"From: ",pp.senderPhone]})]})]}),c.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[pp.proofImage&&c.jsx("button",{type:"button",onClick:()=>openSabsProofPreview(pp.proofImage,pp.proofName,i==="bn"),className:"px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 border border-sky-300 text-xs font-extrabold cursor-pointer",children:pp.proofMime==="application/pdf"?(i==="bn"?"📄 PDF প্রমাণ":"📄 PDF Proof"):(i==="bn"?"🖼️ স্ক্রিনশট":"🖼️ Proof")}),c.jsx("button",{type:"button",onClick:()=>openSabsReceiptEditModal(pp,i==="bn",()=>Ne()),className:"px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-extrabold cursor-pointer",children:i==="bn"?"✏️ ইডিট":"✏️ Edit"}),c.jsx("button",{type:"button",disabled:verifyingId===pp.id,onClick:()=>verifyPay(pp.id,"approve"),className:"px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs cursor-pointer disabled:opacity-50",children:verifyingId===pp.id?(i==="bn"?"যাচাই হচ্ছে...":"Wait..."):(i==="bn"?"✅ যাচাই ও Approve":"✅ Approve")}),c.jsx("button",{type:"button",disabled:verifyingId===pp.id,onClick:()=>{setRejectingId(pp.id),setRejectReason("")},className:"px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 text-xs font-extrabold cursor-pointer transition-all disabled:opacity-50",children:i==="bn"?"❌ বাতিল / ভুয়া":"❌ Reject"})]})]}),rejectingId===pp.id&&c.jsxs("div",{className:"pt-2 border-t border-rose-100 flex flex-wrap items-center gap-2",children:[c.jsx("input",{type:"text",value:rejectReason,onChange:e=>setRejectReason(e.target.value),placeholder:i==="bn"?"বাতিলের কারণ লিখুন (যেমন: বিকাশ SMS আসেনি / TxnID ভুল)":"Rejection reason (e.g. TxnID mismatch)",className:"flex-1 min-w-[200px] text-xs border border-rose-300 rounded-xl px-3 py-1.5 focus:outline-none focus:border-rose-500"}),c.jsx("button",{type:"button",disabled:verifyingId===pp.id,onClick:()=>verifyPay(pp.id,"reject",rejectReason),className:"px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer",children:i==="bn"?"নিশ্চিত বাতিল করুন":"Confirm Reject"}),c.jsx("button",{type:"button",onClick:()=>setRejectingId(null),className:"px-2.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold cursor-pointer",children:"✕"})]})]},pp.id))})]}),c.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden",children:[c.jsxs("div",{className:"p-5 border-b border-slate-100 flex items-center justify-between",children:[c.jsxs("div",{children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 flex items-center gap-2",children:[c.jsx(id,{className:"h-5 w-5 text-orange-600"}),k.ledgerTitle," (",b,")"]}),c.jsx("p",{className:"text-xs text-slate-500 mt-1",children:k.ledgerSub})]}),(a.role==="admin"||a.role==="super_admin")&&c.jsxs("span",{className:"text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-1 rounded border border-indigo-100 hidden sm:inline",children:["⚡ ",i==="bn"?"টেবিলের ঘরে ক্লিক করে পেমেন্ট করুন":"Click table cell to quickly capture payment"]})]}),c.jsx("div",{className:"overflow-x-auto",children:c.jsxs("table",{className:"w-full text-left border-collapse",children:[c.jsx("thead",{children:c.jsxs("tr",{className:"bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider border-b border-slate-100",children:[c.jsx("th",{className:"py-3 px-4 min-w-[150px]",children:k.tableMemberName}),c.jsx("th",{className:"py-3 px-2 text-center",children:k.totalPaid}),re.map(K=>c.jsx("th",{className:"py-3 px-1 text-center font-sans",children:K.label},K.key))]})}),c.jsx("tbody",{className:"divide-y divide-slate-100 text-xs",children:h?c.jsx("tr",{children:c.jsx("td",{colSpan:14,className:"py-6 text-center text-slate-500",children:c.jsx(GadaFireLoader,{compact:!0,label:i==="bn"?"হিসাব লোড হচ্ছে...":"Loading Ledger..."})})}):R.length===0?c.jsx("tr",{children:c.jsx("td",{colSpan:14,className:"py-10 text-center text-slate-400",children:i==="bn"?"কোন সচল সদস্যের রেকর্ড পাওয়া যায়নি!":"No active members found."})}):R.map(K=>{const j=I(K.id);return c.jsxs("tr",{className:"hover:bg-amber-50/20 transition-colors",children:[c.jsxs("td",{className:"py-3.5 px-4 font-medium text-slate-700",children:[c.jsx("div",{className:"font-bold text-slate-800",children:K.name}),c.jsxs("div",{className:"text-[10px] text-slate-400 font-mono flex items-center gap-1.5 mt-0.5",children:[c.jsxs("span",{children:["ID: ",K.id]}),c.jsx("span",{children:"•"}),c.jsx("span",{children:K.phone})]})]}),c.jsxs("td",{className:"py-3.5 px-2 text-center font-semibold text-rose-600 font-mono text-sm",children:[k.rupeesSymbol,j.toLocaleString()]}),re.map(_=>{const $=F(K.id,_.key);return c.jsx("td",{onClick:()=>oe(K,_.key),className:`py-3.5 px-1 text-center ${(a.role==="admin"||a.role==="super_admin")?"cursor-pointer hover:bg-orange-50/50":"cursor-default"}`,children:$?($.status==="pending"?c.jsxs("div",{className:"inline-flex flex-col items-center justify-center text-amber-600",title:`Pending Verification. TxnID: ${$.receiptNo}`,children:[c.jsx("span",{className:"text-sm leading-none",children:"⏳"}),c.jsxs("span",{className:"text-[9px] font-bold font-mono mt-0.5",children:[k.rupeesSymbol,$.amount]})]}):c.jsxs("div",{className:"inline-flex flex-col items-center justify-center text-emerald-600",title:`Paid on ${new Date($.paidAt).toLocaleDateString()}. Ref: ${$.receiptNo}`,children:[c.jsx(ld,{className:"h-4.5 w-4.5 fill-emerald-50 text-emerald-600"}),c.jsxs("span",{className:"text-[9px] font-bold font-mono mt-0.5",children:[k.rupeesSymbol,$.amount]})]})):c.jsxs("div",{className:"inline-flex flex-col items-center justify-center text-slate-300",children:[c.jsx(Mu,{className:"h-4.5 w-4.5 text-slate-200"}),c.jsx("span",{className:"text-[9px] text-slate-400 mt-0.5",children:"-"})]})},_.key)})]},K.id)})})]})})]}),c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[(a.role==="admin"||a.role==="super_admin")&&c.jsxs("div",{id:"subscription-form-card",className:"bg-white rounded-2xl border border-orange-100 p-6 shadow-sm lg:col-span-1 self-start",children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 flex items-center gap-2 mb-4",children:[c.jsx(Xv,{className:"h-5 w-5 text-orange-600"}),k.addPayment]}),c.jsxs("form",{onSubmit:de,className:"space-y-4",children:[J&&c.jsx("div",{className:"p-3 bg-green-50 text-green-700 text-xs rounded-xl border border-green-100",children:J}),W&&c.jsx("div",{className:"p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100",children:W}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:k.selectMember}),c.jsxs("select",{required:!0,value:S,onChange:K=>T(K.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:border-orange-500",children:[c.jsxs("option",{value:"",children:["-- ",i==="bn"?"সদস্য নির্বাচন করুন":"Select member"," --"]}),o.map(K=>c.jsxs("option",{value:K.id,children:[K.name," (",K.id,")"]},K.id))]})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:k.paymentMonth}),c.jsx("select",{value:C,onChange:K=>O(K.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:border-orange-500",children:re.map(K=>c.jsxs("option",{value:K.key,children:[K.label," (",K.key,")"]},K.key))})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:k.paymentAmount}),c.jsx("input",{type:"number",required:!0,placeholder:"500",value:B,onChange:K=>U(K.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-500 font-mono"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:i==="bn"?"পেমেন্ট মাধ্যম":"Method"}),c.jsxs("select",{value:entryMethod,onChange:K=>setEntryMethod(K.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:border-orange-500",children:[c.jsx("option",{value:"নগদ (Cash)",children:i==="bn"?"💵 নগদ (Cash)":"Cash"}),c.jsx("option",{value:"বিকাশ যাচাইকৃত (bKash)",children:i==="bn"?"📱 বিকাশ যাচাইকৃত (SMS মিলিয়ে)":"bKash (Verified)"}),c.jsx("option",{value:"ব্যাংক / অন্যান্য",children:i==="bn"?"🏦 ব্যাংক / অন্যান্য":"Bank / Other"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:k.receiptNo}),c.jsx("input",{type:"text",placeholder:i==="bn"?"যেমন: রশিদ / TxnID":"e.g. REC-123 / TxnID",value:X,onChange:K=>G(K.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-500"})]})]}),c.jsx("button",{type:"submit",disabled:L,className:"w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2",children:L?c.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}):c.jsxs(c.Fragment,{children:[c.jsx(c1,{className:"h-4 w-4"}),k.recordPaymentButton]})})]})]}),c.jsxs("div",{className:`bg-white rounded-2xl border border-slate-100 p-6 shadow-sm ${(a.role==="admin"||a.role==="super_admin")?"lg:col-span-2":"lg:col-span-3"}`,children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 flex items-center gap-2 mb-4",children:[c.jsx(Cu,{className:"h-5 w-5 text-orange-600"}),k.paymentHistory]}),J&&c.jsx("div",{className:"mb-3 p-2.5 bg-green-50 text-green-700 text-xs rounded-xl border border-green-100",children:J}),W&&c.jsx("div",{className:"mb-3 p-2.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100",children:W}),c.jsx("div",{className:"overflow-y-auto max-h-[460px] divide-y divide-slate-100 pr-1",children:d.length===0?c.jsx("p",{className:"text-xs text-slate-400 text-center py-8",children:i==="bn"?"কোন চাঁদা আদায়ের ইতিহাস পাওয়া যায়নি":"No payment transaction history."}):[...d].reverse().map(K=>{const _pdt=new Date(K.paidAt||K.createdAt||"");const j=isNaN(_pdt.getTime())?(i==="bn"?"নথিভুক্ত":"Recorded"):_pdt.toLocaleDateString(i==="bn"?"bn-BD":"en-IN",{hour:"2-digit",minute:"2-digit"});const _mFound=re.find($=>$.key.slice(0,3).toLowerCase()===String(K.month||"").slice(0,3).toLowerCase());return c.jsxs("div",{className:"py-3 flex items-center justify-between gap-4 text-xs",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"font-bold text-slate-800 flex flex-wrap items-center gap-1.5",children:[c.jsx("span",{children:K.memberName}),c.jsx("span",{className:`px-2 py-0.5 rounded-full text-[9px] font-black border ${K.status==="pending"?"bg-amber-100 text-amber-800 border-amber-300":K.status==="rejected"?"bg-rose-100 text-rose-800 border-rose-300":"bg-emerald-50 text-emerald-700 border-emerald-200"}`,children:K.status==="pending"?(i==="bn"?"⏳ অপেক্ষমাণ":"Pending"):K.status==="rejected"?(i==="bn"?"❌ বাতিল":"Rejected"):(i==="bn"?"✅ অনুমোদিত":"Approved")})]}),c.jsxs("div",{className:"text-[10px] text-slate-500 mt-0.5",children:[i==="bn"?"চাঁদা মাস":"Sub Month",": ",c.jsxs("span",{className:"font-semibold text-slate-700",children:[i==="bn"?(_mFound?_mFound.label:K.month):K.month," ",K.year]}),K.receiptNo&&` • Txn/Ref: ${K.receiptNo}`,K.paymentDate&&` • তারিখ: ${K.paymentDate}`,K.senderPhone&&` • প্রেরক: ${K.senderPhone}`,K.revision>1?` • সংশোধিত v${K.revision}`:""]}),c.jsxs("div",{className:"text-[9px] text-slate-400 mt-0.5",children:[i==="bn"?"নিবন্ধিত":"Filed",": ",j," (",K.paymentMethod||"Admin",K.approvedBy?` • ${i==="bn"?"অনুমোদন":"Approved"}: ${K.approvedBy}`:"",")"]}),K.status==="rejected"&&K.rejectedReason&&c.jsxs("div",{className:"text-[10px] text-rose-700 font-bold mt-0.5",children:["কারণ: ",K.rejectedReason]})]}),c.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[K.proofImage&&c.jsx("button",{type:"button",onClick:()=>openSabsProofPreview(K.proofImage,K.proofName,i==="bn"),className:"px-2 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 text-[10px] font-bold cursor-pointer",children:K.proofMime==="application/pdf"?"📄 PDF":"🖼️"}),K.status!=="pending"&&K.status!=="rejected"&&(sabsIsPaymentVerifier(a)||K.memberId===a.id)&&c.jsx("button",{type:"button",onClick:()=>openSabsPaymentReceipt(K,o.find(m=>m.id===K.memberId)||{id:K.memberId,name:K.memberName||K.memberId},i==="bn",{canEdit:sabsIsPaymentVerifier(a),onUpdated:()=>Ne()}),className:"px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-extrabold cursor-pointer",children:i==="bn"?"🧾 রসিদ":"🧾 Receipt"}),sabsIsPaymentVerifier(a)&&c.jsx("button",{type:"button",onClick:()=>openSabsReceiptEditModal(K,i==="bn",()=>Ne()),className:"px-2 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-[10px] font-bold cursor-pointer",title:i==="bn"?"রসিদ/মেমো ইডিট":"Edit Receipt",children:"✏️"}),c.jsxs("span",{className:`font-bold font-mono text-sm px-2.5 py-1 rounded ${K.status==="rejected"?"text-rose-500 bg-rose-50 line-through":K.status==="pending"?"text-amber-700 bg-amber-50":"text-emerald-600 bg-emerald-50"}`,children:[K.status==="rejected"?"":"+",k.rupeesSymbol,K.amount]}),sabsIsPaymentVerifier(a)&&K.status==="pending"&&c.jsxs("span",{className:"inline-flex items-center gap-1",children:[c.jsx("button",{type:"button",disabled:verifyingId===K.id,onClick:()=>verifyPay(K.id,"approve"),className:"px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold cursor-pointer",children:"✅"}),c.jsx("button",{type:"button",disabled:verifyingId===K.id,onClick:()=>{setRejectingId(K.id),setRejectReason("")},className:"px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-300 text-[10px] font-bold cursor-pointer",children:"❌"})]}),sabsIsPaymentVerifier(a)&&(confirmPayDel===K.id?c.jsxs("span",{className:"inline-flex items-center gap-1",children:[c.jsx("button",{type:"button",onClick:()=>Me(K.id),className:"px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer",children:i==="bn"?"বাতিল করুন":"Delete"}),c.jsx("button",{type:"button",onClick:()=>setConfirmPayDel(null),className:"px-2 py-1 rounded bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer",children:i==="bn"?"না":"No"})]}):c.jsx("button",{type:"button",onClick:()=>setConfirmPayDel(K.id),className:"p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-red-700 border border-rose-200 rounded-lg shadow-xs transition-colors cursor-pointer",title:k.actionVoid,children:c.jsx(H1,{className:"h-4.5 w-4.5"})}))]}),]},K.id)})})]})]})]})}function F1({currentUser:a,lang:i}){const[o,l]=M.useState([]),[d,f]=M.useState([]),[h,p]=M.useState(!0),g=Ua[i],[x,setBudget]=M.useState(35e3),[budgetPurpose,setBudgetPurpose]=M.useState("আসন্ন শ্রী শ্রী দুর্গোৎসব"),[showBudgetModal,setShowBudgetModal]=M.useState(!1),[tempBudget,setTempBudget]=M.useState(35e3),[tempPurpose,setTempPurpose]=M.useState("আসন্ন শ্রী শ্রী দুর্গোৎসব"),[budgetSaving,setBudgetSaving]=M.useState(!1),[budgetMsg,setBudgetMsg]=M.useState(""),[budgetErr,setBudgetErr]=M.useState("");M.useEffect(()=>{if(!showBudgetModal)return;const onEsc=e=>{if(e.key==="Escape")setShowBudgetModal(!1)};window.addEventListener("keydown",onEsc);return()=>window.removeEventListener("keydown",onEsc);},[showBudgetModal]);if(M.useEffect(()=>{(async()=>{try{const[B,U,PStats]=await Promise.all([fetch("/api/members"),fetch("/api/payments"),fetch("/api/public-stats")]);const _s=await PStats.json();if(_s){if(typeof _s.monthlyTarget=="number"){setBudget(_s.monthlyTarget);setTempBudget(_s.monthlyTarget);};if(_s.targetPurpose){setBudgetPurpose(_s.targetPurpose);setTempPurpose(_s.targetPurpose);};};const X=await B.json(),G=await U.json();l(X.filter(L=>L.status==="active")),f(G),p(!1)}catch(B){console.error("Error loading dashboard metrics:",B),p(!1)}})()},[]),h)return c.jsx(GadaFireLoader,{label:i==="bn"?"পরিসংখ্যান লোড হচ্ছে...":"Loading Analytics..."});const _approvedPays=d.filter(O=>O.status!=="pending"&&O.status!=="rejected"),_pendingCount=d.filter(O=>O.status==="pending").length,b=_approvedPays.reduce((O,B)=>O+Number(B.amount||0),0),v=o.length>0?Math.round(b/o.length):0,_rawPct=x>0?Number((b/x*100).toFixed(1).replace(/\.0$/,"")):0,_extraAmt=x>0&&b>x?Math.round((b-x)*100)/100:0,_extraPct=x>0&&b>x?Number(((b-x)/x*100).toFixed(1).replace(/\.0$/,"")):0,S=x>0?Math.min(100,Math.round(b/x*100)):0,C=["January","February","March","April","May","June","July","August","September","October","November","December"],T={};_approvedPays.forEach(O=>{const _cm=C.find(m=>m.slice(0,3).toLowerCase()===String(O.month||"").slice(0,3).toLowerCase())||O.month;T[_cm]=(T[_cm]||0)+Number(O.amount||0)});return c.jsxs("div",{className:"space-y-6",children:[_pendingCount>0&&c.jsx("div",{className:"p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 text-xs font-bold flex items-center gap-2",children:i==="bn"?`⏳ বর্তমানে ${_pendingCount}টি বিকাশ পেমেন্ট অ্যাডমিন যাচাইয়ের অপেক্ষায় রয়েছে (যাচাই সম্পন্ন হলেই মূল ফান্ডে যোগ হবে)।`:`⏳ ${_pendingCount} bKash payment(s) are pending admin verification.`}),budgetMsg&&c.jsx("div",{className:"p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold",children:budgetMsg}),budgetErr&&c.jsx("div",{className:"p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold",children:budgetErr}),c.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[c.jsxs("div",{className:"bg-gradient-to-br from-orange-500 to-rose-600 rounded-2xl p-5 text-white shadow-md relative overflow-hidden",children:[c.jsx("div",{className:"absolute right-2 bottom-2 opacity-15",children:c.jsx(ux,{className:"h-28 w-28"})}),c.jsx("span",{className:"bg-white/20 text-white font-bold text-[9px] uppercase px-2 py-0.5 rounded tracking-widest inline-block mb-3",children:i==="bn"?"পূজা ব্যাংক ফান্ড":"Puja Bank Fund"}),c.jsxs("div",{className:"text-3xl font-black font-mono",children:[g.rupeesSymbol,b.toLocaleString()]}),c.jsx("p",{className:"text-xs text-orange-100 mt-2 font-medium",children:g.totalCollection})]}),c.jsxs("div",{className:"bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden",children:[c.jsx("div",{className:"absolute right-2 bottom-2 text-slate-50 opacity-5 bg-orange-100/50 p-2 rounded-full",children:c.jsx(n1,{className:"h-10 w-10 text-orange-600"})}),c.jsxs("div",{className:"flex items-center justify-between gap-1 mb-2",children:[c.jsx("span",{className:"bg-orange-50 text-orange-700 font-extrabold text-[10px] px-2 py-0.5 rounded-md truncate max-w-[140px]",children:budgetPurpose}),(a.role==="admin"||a.role==="super_admin")&&c.jsx("button",{onClick:()=>{setTempBudget(x);setTempPurpose(budgetPurpose);setBudgetErr("");setShowBudgetModal(!0);},className:"px-2 py-0.5 text-[10px] font-bold rounded bg-orange-600 hover:bg-orange-700 text-white shadow-xs transition-colors cursor-pointer shrink-0",children:i==="bn"?"✏️ বাজেট পরিবর্তন":"✏️ Edit"})]}),c.jsxs("div",{className:"text-2xl font-black font-mono "+(_extraAmt>0?"text-emerald-700":"text-slate-800"),children:[_rawPct,"%"]}),c.jsx("div",{className:"text-xs text-slate-500 mt-1 font-semibold",children:i==="bn"?`টার্গেট: ৳${x.toLocaleString()}`:`Target: ₹${x.toLocaleString()}`}),_extraAmt>0&&c.jsx("div",{className:"mt-1.5 inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700",children:i==="bn"?`🎉 +৳${_extraAmt.toLocaleString()} (+${_extraPct}% বেশি)`:`🎉 +₹${_extraAmt.toLocaleString()} (+${_extraPct}% extra)`})]}),c.jsxs("div",{className:"bg-white rounded-2xl p-5 border border-slate-100 shadow-sm",children:[c.jsx("span",{className:"bg-amber-50 text-amber-700 font-bold text-[9.5px] uppercase px-2 py-0.5 rounded tracking-widest inline-block mb-3",children:i==="bn"?"সদস্য সংগ্রহ গড়":"Average Rate per Member"}),c.jsxs("div",{className:"text-2xl font-black text-slate-800 font-mono",children:[g.rupeesSymbol,v.toLocaleString()]}),c.jsx("div",{className:"text-xs text-slate-400 mt-1 font-medium",children:i==="bn"?"নিবন্ধিত প্রতি সদস্য":"Per registered active member"})]}),c.jsxs("div",{className:"bg-white rounded-2xl p-5 border border-slate-100 shadow-sm",children:[c.jsx("span",{className:"bg-emerald-50 text-emerald-700 font-bold text-[9.5px] uppercase px-2 py-0.5 rounded tracking-widest inline-block mb-3",children:i==="bn"?"মোট চাঁদা প্রদান":"Total Subscriptions Record"}),c.jsx("div",{className:"text-2xl font-black text-slate-800 font-mono",children:d.length}),c.jsx("div",{className:"text-xs text-slate-400 mt-1 font-medium",children:i==="bn"?"মোট সংগৃহীত রশিদ সংখ্যা":"Manual/Digital receipts recorded"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[c.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 p-6 shadow-sm lg:col-span-1",children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 mb-4 flex items-center gap-2",children:[c.jsx(L1,{className:"h-5 w-5 text-rose-500"}),i==="bn"?"পুজো ফান্ড সঞ্চয় অগ্রগতি":"Puja Funding Progress"]}),c.jsxs("div",{className:"flex items-center gap-6 py-4",children:[c.jsx("div",{className:"w-10 bg-slate-100 rounded-full h-56 relative border border-slate-200 overflow-hidden shadow-inner flex flex-col justify-end",children:c.jsx("div",{className:"w-full rounded-b-full transition-all duration-1000 "+(_extraAmt>0?"bg-gradient-to-t from-emerald-600 via-emerald-500 to-teal-400":"bg-gradient-to-t from-rose-500 via-orange-500 to-amber-500"),style:{height:`${S}%`},children:c.jsx("div",{className:"absolute inset-0 bg-white/20 rounded-full pointer-events-none"})})}),c.jsxs("div",{className:"flex-1 space-y-4 text-xs text-slate-600",children:[c.jsxs("div",{children:[c.jsx("span",{className:"block font-bold text-[10px] text-slate-400 uppercase tracking-widest",children:i==="bn"?"সংগৃহীত টাকা":"Current Savings"}),c.jsxs("span",{className:"text-lg font-extrabold text-slate-800 font-mono",children:[g.rupeesSymbol,b.toLocaleString()]})]}),c.jsxs("div",{children:[c.jsx("span",{className:"block font-bold text-[10px] text-slate-400 uppercase tracking-widest",children:i==="bn"?"বাজেট টার্গেট":"Puja Target"}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("span",{className:"text-md font-bold text-slate-700 font-mono",children:[g.rupeesSymbol,x.toLocaleString()]}),(a.role==="admin"||a.role==="super_admin")&&c.jsx("button",{onClick:()=>{setTempBudget(x);setTempPurpose(budgetPurpose);setBudgetErr("");setShowBudgetModal(!0);},className:"px-2 py-0.5 text-[10px] font-bold rounded-md bg-orange-100 hover:bg-orange-200 text-orange-800 border border-orange-300 transition-colors cursor-pointer",children:i==="bn"?"✏️ বাজেট পরিবর্তন":"✏️ Edit Budget"})]}),showBudgetModal&&c.jsx("div",{onClick:e=>{if(e.target===e.currentTarget)setShowBudgetModal(!1)},className:"fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4",children:c.jsxs("div",{className:"bg-white rounded-3xl max-w-lg w-full p-7 space-y-6 border border-orange-200/90 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150",children:[c.jsxs("div",{className:"border-b border-orange-100 pb-3 flex items-start justify-between gap-3",children:[c.jsxs("div",{children:[c.jsx("h4",{className:"font-black text-lg sm:text-xl text-slate-800 tracking-tight",children:i==="bn"?"✨ বাজেট ও উদ্দেশ্যের বিবরণ পরিবর্তন":"✨ Update Budget & Purpose Details"}),c.jsx("p",{className:"text-xs text-slate-500 mt-1",children:i==="bn"?"উপলক্ষ ও বাজেটের পরিমাণ উল্লেখ করে সংরক্ষণ করুন।":"Specify event category and target budget amount."})]}),c.jsx("button",{type:"button",onClick:()=>setShowBudgetModal(!1),title:i==="bn"?"বন্ধ করুন (ফিরে যান)":"Close",className:"h-9 w-9 shrink-0 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 flex items-center justify-center font-black text-sm shadow-sm cursor-pointer transition-all",children:"✕"})]}),c.jsxs("div",{className:"space-y-5",children:[c.jsxs("div",{className:"space-y-1.5",children:[c.jsx("label",{className:"text-xs sm:text-sm font-extrabold text-slate-700 flex items-center gap-1.5",children:[c.jsx("span",{className:"text-orange-600",children:"📌"}),i==="bn"?"কীসের জন্য বাজেট (উপলক্ষ / খাত):":"Budget Purpose / Event Name:"]}),c.jsx("input",{type:"text",value:tempPurpose,placeholder:i==="bn"?"যেমন: আসন্ন শ্রী শ্রী দুর্গোৎসব, সরস্বতী পূজা...":"e.g. Annual Durga Puja, Kali Puja...",onChange:e=>setTempPurpose(e.target.value),className:"w-full px-4 py-3 border-2 border-slate-200 focus:border-orange-500 rounded-2xl text-sm font-medium text-slate-800 shadow-inner bg-slate-50/50 focus:bg-white focus:outline-none transition-all"})]}),c.jsxs("div",{className:"space-y-1.5",children:[c.jsx("label",{className:"text-xs sm:text-sm font-extrabold text-slate-700 flex items-center gap-1.5",children:[c.jsx("span",{className:"text-orange-600",children:"💰"}),i==="bn"?"বাজেট পরিমাণ (টাকা):":"Budget Target Amount (BDT):"]}),c.jsx("input",{type:"number",value:tempBudget,onChange:e=>setTempBudget(Number(e.target.value)),className:"w-full px-4 py-3 border-2 border-slate-200 focus:border-orange-500 rounded-2xl text-base sm:text-lg font-bold font-mono text-slate-800 shadow-inner bg-slate-50/50 focus:bg-white focus:outline-none transition-all"})]})]}),c.jsxs("div",{className:"flex items-center justify-end gap-3 pt-3 border-t border-slate-100",children:[c.jsx("button",{type:"button",onClick:()=>setShowBudgetModal(!1),className:"px-5 py-2.5 text-xs sm:text-sm font-bold bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200 rounded-xl transition-all cursor-pointer",children:i==="bn"?"বাতিল":"Cancel"}),c.jsx("button",{type:"button",disabled:budgetSaving,onClick:async()=>{setBudgetSaving(!0);setBudgetErr("");setBudgetMsg("");try{const res=await fetch("/api/settings/target",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({monthlyTarget:tempBudget,targetPurpose:tempPurpose})});const resJ=await res.json().catch(()=>({}));if(!res.ok)throw new Error(resJ.error||"Failed to save budget");setBudget(tempBudget);setBudgetPurpose(tempPurpose);setShowBudgetModal(!1);setBudgetMsg(i==="bn"?"✅ বাজেট ও উপলক্ষ সফলভাবে সংরক্ষিত হয়েছে!":"✅ Budget and purpose saved successfully!");}catch(er){setBudgetErr(er.message||"Failed to save budget");}finally{setBudgetSaving(!1);}},className:"px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-orange-600 to-rose-600 hover:from-orange-700 hover:to-rose-700 rounded-xl shadow-md transition-all cursor-pointer active:scale-95",children:budgetSaving?(i==="bn"?"সেভ হচ্ছে...":"Saving..."):(i==="bn"?"সংরক্ষণ করুন":"Save")})]})]})})]}),c.jsxs("div",{children:[c.jsx("span",{className:"block font-bold text-[10px] uppercase tracking-widest "+(_extraAmt>0?"text-emerald-600":"text-slate-400"),children:_extraAmt>0?(i==="bn"?"অতিরিক্ত সংগ্রহ (বেশি এসেছে)":"Extra Collected (Surplus)"):(i==="bn"?"প্রয়োজনীয় বাকি":"Remaining Deficit")}),_extraAmt>0?c.jsxs("div",{className:"mt-0.5 flex flex-wrap items-center gap-1.5",children:[c.jsxs("span",{className:"text-sm font-black text-emerald-700 font-mono",children:["+",g.rupeesSymbol,_extraAmt.toLocaleString()]}),c.jsxs("span",{className:"inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-200 text-[11px] font-black text-emerald-800 font-mono",children:["+",_extraPct,"% ",i==="bn"?"বেশি":"extra"]})]}):c.jsxs("span",{className:"text-sm font-bold text-rose-600 font-mono",children:[g.rupeesSymbol,Math.max(0,x-b).toLocaleString()]})]}),c.jsxs("div",{className:"p-3 rounded-xl text-[11px] leading-relaxed border "+(_extraAmt>0?"bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold":"bg-amber-50/50 border-amber-100 text-amber-800"),children:[_extraAmt>0?"🎉 ":"📢 ",_extraAmt>0?(i==="bn"?`দারুণ! আমাদের টার্গেট ১০০% পূরণ হয়ে অতিরিক্ত ৳${_extraAmt.toLocaleString()} (+${_extraPct}%) বেশি এসেছে (মোট ${_rawPct}%)!`:`Great! Target is 100% fulfilled with +₹${_extraAmt.toLocaleString()} (+${_extraPct}%) extra collected (total ${_rawPct}%)!`):(i==="bn"?`আমাদের দুর্গোৎসব এবং রথযাত্রা সফল করতে সদস্য চাঁদা দ্রুত আদায় করার প্রয়োজন। আমাদের টার্গেট ${S}% পূরণ হয়েছে!`:`Our target is ${S}% fulfilled! All members are request to clear their dues ahead of festivities.`)]})]})]})]}),c.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 p-6 shadow-sm lg:col-span-2",children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 mb-4 flex items-center gap-2",children:[c.jsx(Tr,{className:"h-5 w-5 text-orange-600"}),g.chartTitle]}),c.jsx("div",{className:"space-y-4 pt-2",children:C.map(O=>{const B=T[O]||0,U=Math.max(...Object.values(T),1),X=Math.max(0,B/U*100),G=Ua.bn[O.toLowerCase().substring(0,3)];return c.jsxs("div",{className:"grid grid-cols-12 items-center gap-3 text-xs",children:[c.jsx("div",{className:"col-span-3 font-semibold text-slate-600",children:i==="bn"?G:O}),c.jsx("div",{className:"col-span-7",children:c.jsx("div",{className:"w-full bg-slate-100 h-4 rounded-md overflow-hidden relative shadow-inner",children:B>0&&c.jsx("div",{className:"bg-gradient-to-r from-orange-400 to-orange-600 h-full rounded-md transition-all duration-700",style:{width:`${X}%`}})})}),c.jsx("div",{className:"col-span-2 text-right font-bold text-slate-700 font-mono",children:B>0?`${g.rupeesSymbol}${B}`:"-"})]},O)})})]})]})]})}function $1({currentUser:a,lang:i}){const[o,l]=M.useState([]),[d,f]=M.useState(!0),[h,p]=M.useState(""),[editingMember,setEditingMember]=M.useState(null),[g,x]=M.useState(""),[b,v]=M.useState(""),[S,T]=M.useState(""),[C,O]=M.useState("member"),[B,U]=M.useState(""),[X,G]=M.useState(""),[L,Q]=M.useState(!1),[resetPinId,setResetPinId]=M.useState(null),[resetPinVal,setResetPinVal]=M.useState(""),[confirmDelMem,setConfirmDelMem]=M.useState(null),J=Ua[i],Z=()=>{f(!0),fetch(`/api/members?requesterId=${encodeURIComponent(a.id)}&requesterRole=${a.role}`).then(P=>P.json()).then(P=>{l(Array.isArray(P)?P:[]),f(!1)}).catch(P=>{console.error("Error loading register directory:",P),f(!1)})};M.useEffect(()=>{Z()},[]);const W=async P=>{if(P.preventDefault(),!g.trim()||!b.trim()||!S.trim()){G(J.errorGeneric);return}if(S.trim().length<4||S.trim().length>24||/\s/.test(S.trim())){G(i==="bn"?"পাসওয়ার্ড ৪ থেকে ২৪ অক্ষরের হতে হবে (স্পেস ছাড়া)।":"Password must be 4-24 characters without spaces.");return}Q(!0),G(""),U("");try{const Ne=await fetch("/api/members/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:g,phone:b,pin:S,role:C,requesterId:a.id})}),de=await Ne.json();if(!Ne.ok)throw new Error(de.error||"Failed to register member");U(i==="bn"?"নতুন সদস্য সফলভাবে নিবন্ধিত হয়েছেন!":"New member registered successfully!"),x(""),v(""),T(""),O("member"),Z()}catch(Ne){G(Ne.message||J.errorGeneric)}finally{Q(!1)}},saveMemberPin=async P=>{G(""),U("");if(resetPinVal.trim().length<4||resetPinVal.trim().length>24||/\s/.test(resetPinVal.trim())){G(i==="bn"?"পাসওয়ার্ড ৪ থেকে ২৪ অক্ষরের হতে হবে (স্পেস ছাড়া)।":"Password must be 4-24 characters without spaces.");return}try{const r=await fetch("/api/members/admin-reset-pin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetMemberId:P,newPin:resetPinVal.trim(),requesterId:a.id,requesterName:a.name})}),j=await r.json();if(!r.ok)throw new Error(j.error||"Failed");setResetPinId(null);setResetPinVal("");U(i==="bn"?"নতুন পিন সফলভাবে সেট করা হয়েছে!":"New PIN set successfully!");Z()}catch(e){G(e.message||J.errorGeneric)}},delMemberRow=async P=>{G(""),U("");try{const r=await fetch(`/api/members/${encodeURIComponent(P)}?requesterId=${encodeURIComponent(a.id)}&requesterName=${encodeURIComponent(a.name)}`,{method:"DELETE"}),j=await r.json();if(!r.ok)throw new Error(j.error||"Failed");setConfirmDelMem(null);U(i==="bn"?"সদস্য তালিকা থেকে মুছে ফেলা হয়েছে।":"Member deleted.");Z()}catch(e){G(e.message||J.errorGeneric)}},ne=async(P,Ne)=>{G(""),U("");try{const de=await fetch("/api/members/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetMemberId:P,status:Ne,requesterId:a.id})}),Me=await de.json();if(!de.ok)throw new Error(Me.error);U(i==="bn"?"সদস্যের স্ট্যাটাস আপডেট হয়েছে!":"Member status updated!");Z()}catch(de){G(de.message||"Failed to update member status")}},k=async(P,Ne)=>{G(""),U("");try{const de=await fetch("/api/members/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetMemberId:P,role:Ne,requesterId:a.id})}),Me=await de.json();if(!de.ok)throw new Error(Me.error);U(i==="bn"?"সদস্যের রোল আপডেট হয়েছে!":"Member role updated!");Z()}catch(de){G(de.message||"Failed to change member role")}},chDesig=async(P,val)=>{if(!val)return;G(""),U("");try{const execL=["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"],specL=["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"];const ct=specL.includes(val)?"gold":execL.includes(val)?"silver":"normal";const de=await fetch("/api/members/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetMemberId:P,customDesignation:val,cardType:ct,requesterId:a.id,requesterName:a.name})}),Me=await de.json();if(!de.ok)throw new Error(Me.error);if(Me.member&&P===a.id){localStorage.setItem("sans_user",JSON.stringify(Me.member))}U(i==="bn"?"পদবী সফলভাবে পরিবর্তন হয়েছে!":"Designation updated!");Z()}catch(de){G(de.message||"Failed to change designation")}},re=o.filter(P=>P.name.toLowerCase().includes(h.toLowerCase())||P.phone.includes(h)||(P.username||"").toLowerCase().includes(h.toLowerCase())||P.id.toLowerCase().includes(h.toLowerCase()));return c.jsx("div",{className:"space-y-6",children:c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[c.jsxs("div",{className:"bg-white rounded-2xl border border-orange-100 p-6 shadow-sm self-start lg:col-span-1",children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 flex items-center gap-2 mb-4",children:[c.jsx(zu,{className:"h-5 w-5 text-orange-600"}),J.addMemberTitle]}),c.jsxs("form",{onSubmit:W,className:"space-y-4",children:[B&&c.jsx("div",{className:"p-3 bg-green-50 text-green-700 text-xs rounded-xl border border-green-100",children:B}),X&&c.jsx("div",{className:"p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100",children:X}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:i==="bn"?"সদস্যের সম্পূর্ণ নাম":"Member Full Name"}),c.jsx("input",{type:"text",required:!0,placeholder:J.enterName,value:g,onChange:P=>x(P.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-500"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:J.phoneNumber}),c.jsx(SabsPhoneField,{value:b,onChange:v,required:!0,placeholder:J.enterPhone,compact:!0,isBn:i==="bn"})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:i==="bn"?"পাসওয়ার্ড (অক্ষর + সংখ্যা)":"Password (Letters + Numbers)"}),c.jsx("input",{type:"text",required:!0,placeholder:"e.g. Joy1234",maxLength:24,value:S,onChange:P=>T(P.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-500 font-mono"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:i==="bn"?"সংঘ পদবী":"Community Role"}),c.jsxs("select",{value:C,onChange:P=>O(P.target.value),className:"w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-white focus:outline-none focus:border-orange-500",children:[c.jsx("option",{value:"member",children:J.roleMember}),c.jsx("option",{value:"admin",children:J.roleAdmin})]})]})]}),c.jsx("button",{type:"submit",disabled:L,className:"w-full bg-slate-800 hover:bg-slate-900 border border-slate-900 text-white font-bold text-xs py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs",children:L?c.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}):c.jsxs(c.Fragment,{children:[c.jsx(zu,{className:"h-4 w-4"}),i==="bn"?"নতুন সদস্য যুক্ত করুন":"Add Direct Member"]})})]})]}),c.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 p-6 shadow-sm lg:col-span-2 space-y-4",children:[c.jsx("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:c.jsxs("div",{children:[c.jsxs("h3",{className:"text-base font-bold text-slate-800 flex items-center gap-2",children:[c.jsx(Du,{className:"h-5 w-5 text-orange-600"}),J.memberManagerTitle]}),c.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:J.memberManagerSub})]})}),B&&c.jsx("div",{className:"p-2.5 bg-green-50 text-green-700 text-xs rounded-xl border border-green-100",children:B}),X&&c.jsx("div",{className:"p-2.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100",children:X}),c.jsxs("div",{className:"relative",children:[c.jsx(dx,{className:"absolute left-3 top-2.5 h-4 w-4 text-slate-400"}),c.jsx("input",{type:"text",placeholder:i==="bn"?"সদস্যের নাম বা মোবাইল দিয়ে খুঁজুন...":"Search directories...",value:h,onChange:P=>p(P.target.value),className:"w-full text-xs border border-slate-200 rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-orange-500"})]}),c.jsx("div",{className:"divide-y divide-slate-100 max-h-[480px] overflow-y-auto pr-2",children:d?c.jsx(GadaFireLoader,{compact:!0,label:i==="bn"?"সদস্য তালিকা লোড হচ্ছে...":"Loading Members..."}):re.length===0?c.jsx("p",{className:"text-xs text-slate-400 text-center py-6",children:i==="bn"?"কোন সদস্যের সন্ধান মেলেনি!":"No member matches the filter query."}):re.map(P=>c.jsxs("div",{className:"py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",children:[c.jsxs("div",{className:"flex items-start gap-3",children:[c.jsx("div",{className:`p-2.5 rounded-full ${P.role==="super_admin"?"bg-purple-50 text-purple-700":P.role==="admin"?"bg-orange-50 text-orange-600":"bg-slate-50 text-slate-500"}`,children:(P.role==="admin"||P.role==="super_admin")?c.jsx(Du,{className:"h-4.5 w-4.5"}):c.jsx(fx,{className:"h-4.5 w-4.5"})}),c.jsxs("div",{children:[c.jsxs("div",{className:"font-bold text-slate-800 flex items-center gap-2",children:[P.name,P.id===a.id&&c.jsx("span",{className:"text-[9px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-1.5 py-0.2 rounded-md font-bold",children:i==="bn"?"আপনি":"You"}),c.jsx("span",{className:`text-[9px] font-bold px-2 py-0.2 rounded-full ${P.status==="active"?"bg-emerald-50 text-emerald-700":"bg-red-50 text-red-700"}`,children:P.status==="active"?J.statusActive:J.statusInactive})]}),c.jsxs("div",{className:"text-[10px] text-slate-400 mt-0.5 font-mono flex flex-wrap items-center gap-2",children:[c.jsxs("span",{children:["ID: ",P.id]}),P.username&&c.jsxs(c.Fragment,{children:[c.jsx("span",{children:"•"}),c.jsxs("span",{className:"font-mono font-bold text-indigo-700",children:["@",P.username]})]}),c.jsx("span",{children:"•"}),c.jsxs("span",{children:["Mobile: ",P.phone]}),c.jsx("span",{children:"•"}),c.jsx("span",{className:`px-1.5 py-0.1 border rounded font-bold font-sans ${P.role==="super_admin"?"text-purple-800 bg-purple-50 border-purple-200":P.role==="admin"?"text-orange-700 bg-orange-50 border-orange-100":"text-slate-700 bg-slate-50 border-slate-200"}`,children:P.role==="super_admin"?(i==="bn"?"সুপার অ্যাডমিন":"Super Admin"):P.role==="admin"?J.roleAdmin:J.roleMember}),P.customDesignation&&c.jsx("span",{className:"text-slate-800 bg-slate-100 px-1.5 py-0.1 border border-slate-200 rounded font-bold font-sans",children:P.customDesignation})]})]})]}),c.jsxs("div",{className:"flex items-center gap-2 self-end sm:self-center",children:[c.jsxs("div",{className:"bg-amber-50 border border-amber-200 text-amber-800 px-2 py-1.5 rounded-lg flex items-center gap-1",children:[c.jsx(cx,{className:"h-3.5 w-3.5 text-amber-600"}),c.jsxs("span",{className:"font-bold font-mono text-[10px] tracking-wider",children:["🔒 ",i==="bn"?"অগ্নি হ্যাশ সুরক্ষিত":"AGNI Encrypted"]})]}),c.jsx("button",{onClick:()=>setEditingMember(P),className:"p-1.5 rounded-lg border text-[10px] font-bold bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100 transition-all cursor-pointer",children:i==="bn"?"✏️ ফরম ইডিট":"✏️ Edit Form"}),(P.id!==a.id)&&c.jsxs("select",{value:P.customDesignation||"",onChange:e=>chDesig(P.id,e.target.value),className:"p-1.5 rounded-lg border border-orange-200 bg-white text-[10px] font-bold text-slate-700 max-w-[140px]",title:i==="bn"?"পদ পরিবর্তন করুন":"Change Designation",children:[c.jsx("option",{value:"",children:i==="bn"?"পদ পরিবর্তন...":"Set Role..."}),c.jsx("optgroup",{label:i==="bn"?"কার্যকরী পরিষদের পদ":"Executive Committee",children:["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"].map(r=>c.jsx("option",{value:r,children:r},r))}),c.jsx("optgroup",{label:i==="bn"?"বিশেষ পরিষদের পদ":"Special Council",children:["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"].map(r=>c.jsx("option",{value:r,children:r},r))}),c.jsx("optgroup",{label:i==="bn"?"সাধারণ সদস্য":"General",children:["সাধারণ সদস্য (General)","ছাত্র সদস্য (Student)"].map(r=>c.jsx("option",{value:r,children:r},r))})]}),resetPinId===P.id?c.jsxs("div",{className:"inline-flex items-center gap-1 bg-amber-50 border border-amber-300 rounded-lg p-1",children:[c.jsx("input",{type:"text",maxLength:24,value:resetPinVal,onChange:e=>setResetPinVal(e.target.value.replace(/\s/g,"").slice(0,24)),placeholder:"New pass",className:"w-20 px-1.5 py-0.5 text-[10px] font-mono font-bold border border-amber-300 rounded bg-white text-center"}),c.jsx("button",{type:"button",onClick:()=>saveMemberPin(P.id),className:"px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold cursor-pointer",children:"✓"}),c.jsx("button",{type:"button",onClick:()=>{setResetPinId(null);setResetPinVal("")},className:"px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer",children:"✕"})]}):c.jsx("button",{type:"button",onClick:()=>{setResetPinId(P.id);setResetPinVal("")},className:"p-1.5 rounded-lg border text-[10px] font-bold bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100 transition-all cursor-pointer",children:i==="bn"?"🔑 পাসওয়ার্ড সেট":"🔑 Set Pass"}),P.id!==a.id&&c.jsxs(c.Fragment,{children:[c.jsx("button",{onClick:()=>ne(P.id,P.status==="active"?"inactive":"active"),className:`p-1.5 rounded-lg border text-[10px] font-bold ${P.status==="active"?"bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100":"bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"} transition-all cursor-pointer`,children:P.status==="active"?J.deactivate:J.activate}),P.role!=="super_admin"&&c.jsx("button",{onClick:()=>k(P.id,P.role==="admin"?"member":"admin"),className:"px-2.5 py-1.5 rounded-lg border text-[10px] font-extrabold bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100 transition-all font-mono cursor-pointer shadow-xs",children:P.role==="admin"?"Member":"Admin"}),P.id!=="SANS-001"&&P.role!=="super_admin"&&(confirmDelMem===P.id?c.jsxs("span",{className:"inline-flex items-center gap-1",children:[c.jsx("button",{type:"button",onClick:()=>delMemberRow(P.id),className:"px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer",children:i==="bn"?"মুছুন?":"Delete?"}),c.jsx("button",{type:"button",onClick:()=>setConfirmDelMem(null),className:"px-2 py-1 rounded bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer",children:i==="bn"?"না":"No"})]}):c.jsx("button",{type:"button",onClick:()=>setConfirmDelMem(P.id),className:"p-1.5 rounded-lg border text-[10px] font-bold bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 transition-all cursor-pointer",children:i==="bn"?"🗑️ মুছুন":"🗑️ Delete"}))]})]})]},P.id))})]}),editingMember&&c.jsx(RegistrationEditModal,{member:editingMember,currentUser:a,lang:i,onClose:()=>setEditingMember(null),onSaved:u=>{setEditingMember(null);if(u.id===a.id){localStorage.setItem("sans_user",JSON.stringify(u))}Z()}})]})})}const SABS_GOOGLE_FONTS_URL = "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700;800&display=swap";
let _sabsFontEmbedCache = null;

async function sabsWaitForFonts() {
  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 4000))]);
    }
    if (document.fonts && document.fonts.load) {
      await Promise.race([
        Promise.allSettled([
          document.fonts.load('400 14px "Hind Siliguri"'),
          document.fonts.load('600 14px "Hind Siliguri"'),
          document.fonts.load('700 14px "Hind Siliguri"'),
          document.fonts.load('400 14px "Noto Sans Bengali"'),
          document.fonts.load('700 14px "Noto Sans Bengali"'),
          document.fonts.load('700 14px "Cinzel"')
        ]),
        new Promise(r => setTimeout(r, 4000))
      ]);
    }
  } catch (e) {}
}

function sabsBlobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsDataURL(blob);
  });
}

async function sabsFetchAsDataUrl(url) {
  if (!url) return "";
  if (url.startsWith("data:")) return url;
  const target = url.startsWith("http") && !url.startsWith(window.location.origin)
    ? "/api/proxy-asset?url=" + encodeURIComponent(url)
    : url;
  try {
    const res = await fetch(target);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const blob = await res.blob();
    return await sabsBlobToDataUrl(blob);
  } catch (e) {
    return url;
  }
}

async function sabsBuildFontEmbedCSS() {
  if (_sabsFontEmbedCache) return _sabsFontEmbedCache;
  try {
    const cssRes = await fetch("/api/proxy-asset?url=" + encodeURIComponent(SABS_GOOGLE_FONTS_URL));
    if (!cssRes.ok) return "";
    let cssText = await cssRes.text();
    const urlMatches = [...new Set([...cssText.matchAll(/url\((https:\/\/[^)]+)\)/g)].map(m => m[1]))];
    const urlMap = {};
    await Promise.all(urlMatches.map(async u => {
      try {
        const r = await fetch("/api/proxy-asset?url=" + encodeURIComponent(u));
        if (r.ok) {
          const b = await r.blob();
          urlMap[u] = await sabsBlobToDataUrl(b);
        }
      } catch (e) {}
    }));
    for (const [orig, dataUrl] of Object.entries(urlMap)) {
      cssText = cssText.split(orig).join(dataUrl);
    }
    _sabsFontEmbedCache = cssText;
    return cssText;
  } catch (e) {
    return "";
  }
}

async function sabsInlineNodeImages(root) {
  const imgs = Array.from(root.querySelectorAll("img"));
  await Promise.all(imgs.map(async img => {
    const src = img.getAttribute("src") || "";
    if (src && !src.startsWith("data:")) {
      const dataUrl = await sabsFetchAsDataUrl(src);
      if (dataUrl && dataUrl.startsWith("data:")) {
        img.setAttribute("src", dataUrl);
      }
    }
    img.removeAttribute("crossorigin");
    img.removeAttribute("referrerpolicy");
    try {
      if (img.decode) await img.decode();
    } catch (e) {}
  }));
}

function sabsBuildPdfFromJpegs(items, landscape) {
  const pageW = landscape ? 841.89 : 595.28;
  const pageH = landscape ? 595.28 : 841.89;
  const enc = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const pushBytes = bytes => { chunks.push(bytes); offset += bytes.length; };
  const pushStr = str => pushBytes(enc.encode(str));

  pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const offsets = [0];
  const startObj = id => { offsets[id] = offset; pushStr(id + " 0 obj\n"); };
  const endObj = () => pushStr("\nendobj\n");

  // 1: Catalog, 2: Pages, 3: Page
  startObj(1); pushStr("<< /Type /Catalog /Pages 2 0 R >>"); endObj();
  startObj(2); pushStr("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"); endObj();

  const imgObjIds = items.map((_, idx) => 5 + idx);
  const xObjEntries = imgObjIds.map((id, idx) => "/Im" + idx + " " + id + " 0 R").join(" ");

  startObj(3);
  pushStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pageW.toFixed(2) + " " + pageH.toFixed(2) + "] /Resources << /XObject << " + xObjEntries + " >> >> /Contents 4 0 R >>");
  endObj();

  // Compute card placement preserving exact 310:480 aspect ratio
  const cardRatio = 310 / 480;
  let drawCmds = "1 1 1 rg 0 0 " + pageW.toFixed(2) + " " + pageH.toFixed(2) + " re f\n";
  if (items.length === 2) {
    const drawH = 420;
    const drawW = drawH * cardRatio; // 271.25pt
    const gap = 36;
    const startX = (pageW - (drawW * 2 + gap)) / 2;
    const startY = (pageH - drawH) / 2;
    items.forEach((_, idx) => {
      const x = startX + idx * (drawW + gap);
      drawCmds += "q " + drawW.toFixed(2) + " 0 0 " + drawH.toFixed(2) + " " + x.toFixed(2) + " " + startY.toFixed(2) + " cm /Im" + idx + " Do Q\n";
    });
  } else if (items.length === 1) {
    const drawH = 480;
    const drawW = drawH * cardRatio; // 310pt
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;
    drawCmds += "q " + drawW.toFixed(2) + " 0 0 " + drawH.toFixed(2) + " " + x.toFixed(2) + " " + y.toFixed(2) + " cm /Im0 Do Q\n";
  }

  startObj(4);
  pushStr("<< /Length " + drawCmds.length + " >>\nstream\n" + drawCmds + "endstream");
  endObj();

  items.forEach((item, idx) => {
    const id = imgObjIds[idx];
    const bin = atob(item.base64);
    const imgBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) imgBytes[i] = bin.charCodeAt(i);
    startObj(id);
    pushStr("<< /Type /XObject /Subtype /Image /Width " + item.width + " /Height " + item.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + imgBytes.length + " >>\nstream\n");
    pushBytes(imgBytes);
    pushStr("\nendstream");
    endObj();
  });

  const xrefStart = offset;
  const totalObjs = offsets.length;
  pushStr("xref\n0 " + totalObjs + "\n");
  pushStr("0000000000 65535 f \n");
  for (let i = 1; i < totalObjs; i++) {
    pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
  }
  pushStr("trailer\n<< /Size " + totalObjs + " /Root 1 0 R >>\nstartxref\n" + xrefStart + "\n%%EOF");
  return new Blob(chunks, { type: "application/pdf" });
}

function W1({member:a,lang:i,onUpdateUser:onUU,onOpenSettings}){
  const o=i==="bn",l=M.useRef(null),[d,f]=M.useState("both"),[editRegOpen,setEditRegOpen]=M.useState(!1),[editRegSuccess,setEditRegSuccess]=M.useState(""),[newDesig,setNewDesig]=M.useState(a.customDesignation||""),[desigCard,setDesigCard]=M.useState(a.cardType||"silver"),[desigSaving,setDesigSaving]=M.useState(!1),[desigErr,setDesigErr]=M.useState(""),[exporting,setExporting]=M.useState(""),[exportErr,setExportErr]=M.useState(""),h=a.cardType||"normal",p=a.customDesignation||(a.role==="super_admin"?o?"প্রধান পরিচালক":"Chief Director":a.role==="admin"?o?"পরিচালক":"Organizer":o?"সাধারণ সদস্য":"General Member"),g=o?"ॐ ধর্ম রক্ষতি রক্ষিতঃ ॐ":"ॐ Dharmo Rakshati Rakshitah ॐ",x=o?"ধর্ম • ঐক্য • সেবা • শৃঙ্খলা":"Dharma • Unity • Service • Discipline",b=o?"ধর্মাচরণে আত্মনিবেদিত ও সংঘের নিয়মে চুক্তিবদ্ধ":"Dedicated to Dharma & Devoted to Community Welfare",v="https://www.facebook.com/sadinagaragnibirctg",qrRawUrl=`https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=d32f2f&data=${encodeURIComponent(v)}`,S="/api/proxy-asset?url="+encodeURIComponent(qrRawUrl),T=["https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3","https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"],C=a.avatarUrl||T[parseInt((a.phone||"0000000").substring(5,7))%4||0];
  const cardToneClass=h==="gold"?"sabs-card-gold":h==="silver"?"sabs-card-silver":h==="normal"?"sabs-card-normal":"sabs-card-default";
  const badgeToneClass=h==="gold"?"sabs-badge-gold":h==="silver"?"sabs-badge-silver":h==="normal"?"sabs-badge-normal":"sabs-badge-default";
  const addrText=(a.district&&a.district!=="চট্টগ্রাম"&&a.district!=="Chattogram")?a.district:(a.permanentAddress||(o?"সাদীনগর, শান্তিরহাট, ভূজপুর, ফটিকছড়ি, চট্টগ্রাম":"Sadinagar, Shantirhat, Bhujpur, Fatikchhari, Chattogram"));

  const captureOffscreenCanvases=async(mode)=>{
    await sabsWaitForFonts();
    const fontEmbedCSS=await sabsBuildFontEmbedCSS();
    const container=l.current;
    if(!container)throw new Error("Card container not found");
    const cards=Array.from(container.querySelectorAll(".id-card-frame"));
    if(!cards.length)throw new Error("No cards rendered");

    const stage=document.createElement("div");
    stage.style.cssText="position:fixed;left:-10000px;top:0;z-index:-1;background:#ffffff;pointer-events:none;";
    const styleEl=document.getElementById("sabs-id-card-styles");
    if(styleEl)stage.appendChild(styleEl.cloneNode(!0));

    const captureSingle=async(cardEl)=>{
      const holder=document.createElement("div");
      holder.style.cssText="width:310px;height:480px;background:transparent;display:block;overflow:hidden;";
      const cloned=cardEl.cloneNode(!0);
      holder.appendChild(cloned);
      stage.innerHTML="";
      if(styleEl)stage.appendChild(styleEl.cloneNode(!0));
      stage.appendChild(holder);
      await sabsInlineNodeImages(holder);
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      return await window.htmlToImage.toCanvas(cloned,{pixelRatio:3,width:310,height:480,fontEmbedCSS,skipAutoScale:!0,cacheBust:!1});
    };

    document.body.appendChild(stage);
    try{
      if(mode==="sheet"&&cards.length>1){
        const row=document.createElement("div");
        row.style.cssText="display:inline-flex;flex-direction:row;flex-wrap:nowrap;align-items:center;justify-content:center;gap:24px;padding:24px;background:#ffffff;width:max-content;";
        cards.forEach(card=>row.appendChild(card.cloneNode(!0)));
        stage.innerHTML="";
        if(styleEl)stage.appendChild(styleEl.cloneNode(!0));
        stage.appendChild(row);
        await sabsInlineNodeImages(row);
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const rect=row.getBoundingClientRect();
        const canvas=await window.htmlToImage.toCanvas(row,{pixelRatio:3,width:Math.ceil(rect.width),height:Math.ceil(rect.height),backgroundColor:"#ffffff",fontEmbedCSS,skipAutoScale:!0,cacheBust:!1});
        return [canvas];
      }else{
        const out=[];
        for(const card of cards){
          out.push(await captureSingle(card));
        }
        return out;
      }
    }finally{
      if(stage.parentNode)stage.parentNode.removeChild(stage);
    }
  };

  const B=async()=>{
    setExportErr("");
    setExporting("print");
    try{
      await sabsWaitForFonts();
      const canvases=await captureOffscreenCanvases("cards");
      const imgTags=canvases.map(cv=>`<img src="${cv.toDataURL("image/png")}" style="width:310px;height:480px;display:block;border-radius:24px;box-shadow:0 4px 16px rgba(0,0,0,0.18);" />`).join("");
      const safeTitleId=sabsEscapeHtml(a.id||"MEMBER");
      const printHtml=`<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'none'; base-uri 'none'; form-action 'none';"><title>SABS ID Card - ${safeTitleId}</title><style>@page{size:${canvases.length>1?"A4 landscape":"A4 portrait"};margin:12mm;}body{margin:0;padding:24px;background:#ffffff;display:flex;align-items:center;justify-content:center;min-height:100vh;}.print-row{display:flex;flex-direction:row;flex-wrap:nowrap;justify-content:center;align-items:center;gap:28px;}@media print{body{padding:0;}.print-row{gap:24px;}img{box-shadow:none !important;-webkit-print-color-adjust:exact;print-color-adjust:exact;}}</style></head><body><div class="print-row">${imgTags}</div></body></html>`;
      const prevPf=document.getElementById("sabs-id-print-frame");
      if(prevPf)prevPf.remove();
      const pf=document.createElement("iframe");
      pf.id="sabs-id-print-frame";
      pf.setAttribute("sandbox","allow-same-origin allow-modals");
      pf.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
      pf.srcdoc=printHtml;
      document.body.appendChild(pf);
      pf.onload=()=>{setTimeout(()=>{try{if(pf.contentWindow){pf.contentWindow.focus();pf.contentWindow.print();}}catch(_){setExportErr(o?"ব্রাউজার প্রিন্ট ব্লক করেছে — দয়া করে PNG বা PDF ডাউনলোড বাটন ব্যবহার করুন।":"Print blocked by browser — please use PNG or PDF download.");}setTimeout(()=>{pf.parentNode&&pf.parentNode.removeChild(pf);},60000);},350);};
    }catch(e){
      setExportErr(o?"প্রিন্ট প্রস্তুত করতে সমস্যা হয়েছে।":"Failed to prepare print view.");
    }finally{
      setExporting("");
    }
  };

  const U=async()=>{
    setExportErr("");
    if(!window.htmlToImage){
      setExportErr(o?"ইমেজ এক্সপোর্ট লাইব্রেরি লোড হয়নি। অনুগ্রহ করে পেজ রিলোড করুন।":"Image export library not loaded. Please reload.");
      return;
    }
    setExporting("png");
    try{
      const canvases=await captureOffscreenCanvases("sheet");
      const cv=canvases[0];
      const dataUrl=cv.toDataURL("image/png");
      const link=document.createElement("a");
      link.href=dataUrl;
      link.download=`SABS_ID_Card_${sabsSafeFilename(a.id)}_${sabsSafeFilename(d)}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }catch(e){
      console.error("PNG export error:",e);
      setExportErr(o?"ইমেজ ডাউনলোডে ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।":"Failed to export PNG image.");
    }finally{
      setExporting("");
    }
  };

  const downloadCardPdf=async()=>{
    setExportErr("");
    if(!window.htmlToImage){
      setExportErr(o?"PDF এক্সপোর্ট লাইব্রেরি লোড হয়নি। অনুগ্রহ করে পেজ রিলোড করুন।":"Export library not loaded. Please reload.");
      return;
    }
    setExporting("pdf");
    try{
      const canvases=await captureOffscreenCanvases("cards");
      const jpegs=canvases.map(cv=>{
        // Paint on white corner background so rounded corners look clean in JPEG PDF
        const flat=document.createElement("canvas");
        flat.width=cv.width;
        flat.height=cv.height;
        const ctx=flat.getContext("2d");
        ctx.fillStyle="#ffffff";
        ctx.fillRect(0,0,flat.width,flat.height);
        ctx.drawImage(cv,0,0);
        const jpgUrl=flat.toDataURL("image/jpeg",0.96);
        return{base64:jpgUrl.split(",")[1],width:flat.width,height:flat.height};
      });
      const pdfBlob=sabsBuildPdfFromJpegs(jpegs,jpegs.length>1);
      const blobUrl=URL.createObjectURL(pdfBlob);
      const link=document.createElement("a");
      link.href=blobUrl;
      link.download=`SABS_ID_Card_${sabsSafeFilename(a.id)}_${sabsSafeFilename(d)}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(()=>URL.revokeObjectURL(blobUrl),15000);
    }catch(e){
      console.error("PDF export error:",e);
      setExportErr(o?"কার্ড PDF ডাউনলোডে ত্রুটি হয়েছে।":"Failed to export card PDF.");
    }finally{
      setExporting("");
    }
  };

  if(h==="none")return c.jsxs("div",{id:"digital-id-card-view",className:"p-6 bg-amber-50/30 rounded-3xl border border-orange-100 text-center space-y-4",children:[editRegSuccess&&c.jsx("div",{className:"p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold",children:editRegSuccess}),c.jsx("p",{className:"text-sm font-bold text-slate-700",children:o?"সাধারণ সদস্যদের জন্য কোনো ডিজিটাল আইডি কার্ড বরাদ্দ নেই (শুধুমাত্র ৫ সদস্য গোল্ডেন ও কার্যকরী পরিষদের সদস্য সিলভার কার্ড পাবেন)।":"General members do not have an ID card (only Special Council & Executive Committee members receive cards)."}),c.jsxs("div",{className:"flex flex-wrap justify-center gap-2.5",children:[c.jsxs("button",{onClick:()=>onOpenSettings?onOpenSettings():setEditRegOpen(!0),className:"inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-extrabold shadow-sm cursor-pointer",children:[c.jsx("span",{children:"⚙️"}),c.jsx("span",{children:o?"সেটিংস ও তথ্য সংশোধন":"Settings & Edit Profile"})]}),c.jsxs("button",{onClick:()=>openSabsRegistrationPdf(a,o),className:"inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-700 to-amber-700 text-white rounded-xl text-xs font-extrabold shadow-sm cursor-pointer",children:[c.jsx("span",{children:"📄"}),c.jsx("span",{children:o?"অফিশিয়াল ২-পৃষ্ঠা রেজিস্ট্রেশন PDF":"Official 2-Page PDF"})]})]}),c.jsx("div",{className:"p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 max-w-xl mx-auto",children:o?"ℹ️ পদ বা কার্ড পরিবর্তন করতে চাইলে সেটিংস থেকে আপনার অ্যাকাউন্ট ডিলিট করে বের হয়ে নতুন করে রেজিস্ট্রেশন করুন।":"ℹ️ To change your role or card type, delete your account from Settings and register again."}),editRegOpen&&c.jsx(RegistrationEditModal,{member:a,currentUser:a,lang:i,onClose:()=>setEditRegOpen(!1),onSaved:u=>{setEditRegOpen(!1);setEditRegSuccess(o?"✅ রেজিস্ট্রেশন ফরমের তথ্য সফলভাবে সংশোধন করা হয়েছে!":"✅ Registration details updated!");if(onUU)onUU(u);else{localStorage.setItem("sans_user",JSON.stringify(u));window.location.reload()}}})]});

  return c.jsxs("div",{id:"digital-id-card-view",className:"p-4 sm:p-6 bg-amber-50/20 rounded-3xl border border-orange-100 shadow-sm space-y-6",children:[
    c.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 border-b border-orange-100 pb-5",children:[
      c.jsxs("div",{children:[
        c.jsxs("h3",{className:"text-lg sm:text-xl font-black text-slate-800 flex items-center gap-2 justify-center md:justify-start",children:[c.jsx("span",{className:"text-orange-600",children:"🔱"}),c.jsx("span",{children:o?"সনাতনী পরিচয়পত্র ও নিয়মাবলী":"Sanatana Digital ID & Rules"}),c.jsx("span",{className:"text-xs bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full font-bold",children:o?"দ্বি-পার্শ্ব":"Double Sided"})]}),
        c.jsx("p",{className:"text-xs text-slate-500 text-center md:text-left mt-0.5",children:o?"নিচে কার্ডের সম্মুখভাগ ও নিয়মাবলী সম্বলিত পিছনভাগ দেওয়া হলো। প্রিভিউ, ইমেজ (PNG) ও PDF ডাউনলোড হুবহু একই মাপে প্রস্তুত।":"Front and back sides below. Preview, PNG Image, and PDF Download preserve identical dimensions and typography."})
      ]}),
      c.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2",children:[
        c.jsxs("div",{className:"bg-orange-50 border-2 border-orange-200 rounded-xl p-1 flex gap-1 shadow-xs",children:[
          c.jsx("button",{onClick:()=>f("both"),className:`px-3 py-1.5 rounded-lg text-xs font-extrabold capitalize transition-all cursor-pointer ${d==="both"?"bg-orange-600 text-white shadow-sm":"bg-white text-slate-800 border border-orange-200 hover:bg-orange-100 hover:text-orange-700"}`,children:o?"উভয় পিঠ":"Both Sides"}),
          c.jsx("button",{onClick:()=>f("front"),className:`px-3 py-1.5 rounded-lg text-xs font-extrabold capitalize transition-all cursor-pointer ${d==="front"?"bg-orange-600 text-white shadow-sm":"bg-white text-slate-800 border border-orange-200 hover:bg-orange-100 hover:text-orange-700"}`,children:o?"সম্মুখভাগ":"Front Side"}),
          c.jsx("button",{onClick:()=>f("back"),className:`px-3 py-1.5 rounded-lg text-xs font-extrabold capitalize transition-all cursor-pointer ${d==="back"?"bg-orange-600 text-white shadow-sm":"bg-white text-slate-800 border border-orange-200 hover:bg-orange-100 hover:text-orange-700"}`,children:o?"পিছনভাগ":"Back Side"})
        ]}),
        c.jsxs("button",{onClick:U,disabled:Boolean(exporting),className:"inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer disabled:opacity-50",children:[c.jsx($v,{className:"h-4 w-4"}),c.jsx("span",{children:exporting==="png"?(o?"তৈরি হচ্ছে...":"Exporting..."):(o?"ইমেজ ডাউনলোড (PNG)":"Download PNG")})]}),
        c.jsxs("button",{onClick:downloadCardPdf,disabled:Boolean(exporting),className:"inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer disabled:opacity-50",children:[c.jsx("span",{className:"text-sm",children:"📥"}),c.jsx("span",{children:exporting==="pdf"?(o?"PDF তৈরি হচ্ছে...":"Building PDF..."):(o?"কার্ড PDF ডাউনলোড":"Download Card PDF")})]}),
        c.jsxs("button",{onClick:B,disabled:Boolean(exporting),className:"inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer disabled:opacity-50",children:[c.jsx(T1,{className:"h-4 w-4"}),c.jsx("span",{children:exporting==="print"?(o?"প্রস্তুত হচ্ছে...":"Preparing..."):(o?"দ্বি-পার্শ্ব প্রিন্ট করুন":"Print Card")})]}),
        c.jsxs("button",{onClick:()=>{setEditRegSuccess("");setEditRegOpen(!0)},className:"inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-extrabold transition-all shadow-md cursor-pointer active:scale-95",children:[c.jsx("span",{className:"text-sm",children:"✏️"}),c.jsx("span",{children:o?"রেজিস্ট্রেশন ফরম ইডিট":"Edit Registration Form"})]}),
        c.jsxs("button",{onClick:()=>openSabsRegistrationPdf(a,o),className:"inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-700 via-rose-700 to-amber-700 hover:from-red-800 hover:to-amber-800 text-white rounded-xl text-xs font-extrabold transition-all shadow-md cursor-pointer active:scale-95",children:[c.jsx("span",{className:"text-sm",children:"📄"}),c.jsx("span",{children:o?"অফিশিয়াল ২-পৃষ্ঠা রেজিস্ট্রেশন PDF":"Official 2-Page PDF"})]})
      ]})
    ]}),
    exportErr&&c.jsx("div",{className:"p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold text-center",children:exportErr}),
    c.jsx("div",{className:"py-2",children:c.jsxs("div",{ref:l,className:"flex flex-col sm:flex-row flex-wrap items-center justify-center gap-8 mx-auto",children:[
      (d==="both"||d==="front")&&c.jsxs("div",{className:`id-card-frame ${cardToneClass}`,children:[
        c.jsx("div",{className:"sabs-bg-front"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-tl"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-tr"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-bl"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-br"}),
        c.jsx("div",{className:"sabs-dots"}),
        c.jsx("div",{className:"sabs-bg-watermark",children:c.jsx("img",{src:"/assets/aistudio/sabs-logo-transparent.png",alt:"",className:"sabs-bg-watermark-img"})}),
        c.jsx("div",{className:"sabs-top-strip",children:g}),
        c.jsxs("div",{className:"sabs-header",children:[
          c.jsxs("div",{className:"sabs-org-row",children:[
            c.jsx("span",{className:"sabs-trishul",children:"🔱"}),
            c.jsx("h4",{className:"sabs-org-title",children:"Sadinagar Agni Veer Sangha"}),
            c.jsx("span",{className:"sabs-trishul",children:"🔱"})
          ]}),
          c.jsx("p",{className:"sabs-org-sub",children:o?"সীমান্তের বিশ্বস্ত সনাতনী দুর্গ":"Sadinagar Agni Veer Sangha"})
        ]}),
        c.jsxs("div",{className:"sabs-body-front",children:[
          c.jsx("div",{className:`sabs-badge ${badgeToneClass}`,children:o?h==="gold"?"⚜️ স্বর্ণ উপদেষ্টা":h==="silver"?"🛡️ পরিচালনা উপদেষ্টা":"⚔️ অগ্নিবীর সাধারণ সদস্য":`${h.toUpperCase()} COUNCIL`}),
          c.jsx("div",{className:"sabs-photos-row",children:
            c.jsxs("div",{className:"sabs-avatar-wrap",children:[
              c.jsx("img",{src:C,alt:a.name,className:"sabs-avatar-img",crossOrigin:"anonymous",referrerPolicy:"no-referrer"}),
              c.jsx("span",{className:"sabs-verified-dot",children:c.jsx(rx,{className:"h-2.5 w-2.5 fill-amber-500 text-stone-950 stroke-[3]"})})
            ]})
          }),
          c.jsxs("div",{className:"sabs-name-block",children:[
            c.jsx("h3",{className:"sabs-member-name",children:a.name}),
            c.jsxs("div",{className:"sabs-member-role",children:[c.jsx(Du,{className:"h-3 w-3 text-amber-400 shrink-0"}),c.jsx("span",{children:p})]})
          ]}),
          c.jsxs("div",{className:"sabs-info-box",children:[
            c.jsxs("div",{className:"sabs-info-row",children:[
              c.jsx("span",{className:"sabs-info-label",children:o?"আইডি নম্বর:":"ID CARD NO:"}),
              c.jsx("span",{className:"sabs-info-id",children:a.id})
            ]}),
            c.jsxs("div",{className:"sabs-info-row",children:[
              c.jsx("span",{className:"sabs-info-label",children:o?"মোবাইল:":"PHONE:"}),
              c.jsx("span",{className:"sabs-info-phone",children:a.phone})
            ]}),
            c.jsxs("div",{className:"sabs-info-row",children:[
              c.jsx("span",{className:"sabs-info-label",children:o?"পিতা:":"FATHER:"}),
              c.jsx("span",{className:"sabs-info-val",children:a.fatherName||"—"})
            ]}),
            c.jsxs("div",{className:"sabs-info-row",children:[
              c.jsx("span",{className:"sabs-info-label",children:o?"ঠিকানা:":"ADDRESS:"}),
              c.jsx("span",{className:"sabs-info-val",children:addrText})
            ]})
          ]})
        ]}),
        c.jsxs("div",{className:"sabs-footer-front",children:[
          c.jsx("span",{className:"sabs-footer-motto",children:x}),
          c.jsx("div",{className:"sabs-footer-sub",children:b})
        ]})
      ]}),
      (d==="both"||d==="back")&&c.jsxs("div",{className:`id-card-frame ${cardToneClass}`,children:[
        c.jsx("div",{className:"sabs-bg-back"}),
        c.jsx("div",{className:"sabs-bg-watermark",children:c.jsx("img",{src:"/assets/aistudio/sabs-logo-transparent.png",alt:"",className:"sabs-bg-watermark-img"})}),
        c.jsx("div",{className:"sabs-corner sabs-corner-tl"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-tr"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-bl"}),
        c.jsx("div",{className:"sabs-corner sabs-corner-br"}),
        c.jsx("div",{className:"sabs-top-strip sabs-top-strip-back",children:o?"🔱 অগ্নিবীর প্রতিজ্ঞা ও নৈতিক নির্দেশাবলি 🔱":"🔱 CODE OF CONDUCT & PLEDGES 🔱"}),
        c.jsxs("div",{className:"sabs-back-body",children:[
          c.jsx("h5",{className:"sabs-back-quote",children:"“ধর্ম রক্ষা করো, ধর্ম তোমাকে রক্ষা করবে”"}),
          c.jsxs("div",{className:"sabs-rules-list",children:[
            c.jsxs("div",{className:"sabs-rule-item",children:[c.jsx("span",{className:"sabs-rule-num",children:"১."}),c.jsx("span",{className:"sabs-rule-text",children:o?"সনাতন বৈদিক সংস্কৃতির ঐতিহ্য, অহিংসা ও নৈতিক মর্যাদা সর্বাবস্থায় রক্ষা করা।":"Uphold the spiritual values, peace, & non-violence of Vedic culture."})]}),
            c.jsxs("div",{className:"sabs-rule-item",children:[c.jsx("span",{className:"sabs-rule-num",children:"২."}),c.jsx("span",{className:"sabs-rule-text",children:o?"সংঘের সেবামূলক উদ্যোগে অংশ নেওয়া ও কল্যাণ তহবিলে মাসিক শ্রদ্ধার চাঁদা প্রদান করা।":"Active participation in social service & timely monthly contribution."})]}),
            c.jsxs("div",{className:"sabs-rule-item",children:[c.jsx("span",{className:"sabs-rule-num",children:"৩."}),c.jsx("span",{className:"sabs-rule-text",children:o?"সকল অসৎ কর্ম পরিহার করা এবং অসহায় প্রাণীদের রক্ষায় ব্রতী থাকা।":"Shun all immoral activities and pledge welfare towards helpless animals."})]}),
            c.jsxs("div",{className:"sabs-rule-item",children:[c.jsx("span",{className:"sabs-rule-num",children:"৪."}),c.jsx("span",{className:"sabs-rule-text",children:o?"সাম্প্রদায়িক সম্প্রীতি অক্ষুণ্ন রাখতে ও সমাজ সুরক্ষায় সুশৃঙ্খল থাকা।":"Maintain peaceful multi-faith communal harmony and high discipline."})]})
          ]}),
          c.jsxs("div",{className:"sabs-qr-box",children:[
            c.jsx("div",{className:"sabs-qr-wrap",children:c.jsx("img",{src:S,alt:"Facebook QR Code",className:"sabs-qr-img",crossOrigin:"anonymous"})}),
            c.jsxs("div",{className:"sabs-qr-meta",children:[
              c.jsxs("span",{className:"sabs-qr-title",children:["🔵 ",o?"অফিসিয়াল ফেসবুক পেইজ":"Official Facebook page"]}),
              c.jsx("p",{className:"sabs-qr-desc",children:o?"আমাদের ফেসবুক কমিউনিটিতে যুক্ত হতে ও খবরাখবর জানতে এই QR স্ক্যান করুন।":"Scan to follow our verified social portal inside Chattagram divisions."})
            ]})
          ]})
        ]}),
        c.jsxs("div",{className:"sabs-sig-footer",children:[
          c.jsxs("div",{className:"sabs-sig-col",children:[
            c.jsx("span",{className:"sabs-sig-script",children:"Swapan S."}),
            c.jsxs("div",{className:"sabs-sig-line",children:[
              c.jsx("span",{className:"sabs-sig-role",children:o?"সভাপতি":"President"}),
              c.jsx("span",{className:"sabs-sig-org",children:"SADINAGAR COMMITTEE"})
            ]})
          ]}),
          c.jsxs("div",{className:"sabs-sig-col",children:[
            c.jsx("span",{className:"sabs-sig-script",children:"Joy Sen"}),
            c.jsxs("div",{className:"sabs-sig-line",children:[
              c.jsx("span",{className:"sabs-sig-role",children:o?"পরিচালক":"Director"}),
              c.jsx("span",{className:"sabs-sig-org",children:"SADINAGAR COMMITTEE"})
            ]})
          ]})
        ]})
      ]})
    ]})}),
    c.jsxs("div",{className:"bg-gradient-to-r from-red-50/50 via-amber-50/50 to-red-50/50 rounded-2xl p-4 sm:p-5 border border-red-100 flex gap-3 text-xs leading-relaxed text-slate-700",children:[
      c.jsx("span",{className:"text-xl",children:"🕉️"}),
      c.jsxs("div",{children:[
        c.jsx("strong",{className:"text-red-900 block font-bold text-sm mb-1",children:o?"দ্বি-পার্শ্ব ডিজিটাল পরিচয়পত্র নির্দেশনাবলী:":"Double-Sided ID Card Details:"}),
        o?c.jsxs("ul",{className:"list-disc pl-4 space-y-1 text-slate-600 text-[11.5px]",children:[
          c.jsxs("li",{children:[c.jsx("strong",{children:"১০০% প্রিন্ট ও ডাউনলোড-বান্ধব:"})," আপনি উপরে দেওয়া ",c.jsx("strong",{children:'"ইমেজ ডাউনলোড (PNG)"'})," বা ",c.jsx("strong",{children:'"কার্ড PDF ডাউনলোড"'})," অথবা ",c.jsx("strong",{children:'"দ্বি-পার্শ্ব প্রিন্ট করুন"'})," বাটনে ক্লিক করে হুবহু প্রিভিউয়ের মতো ফাইল পেতে পারবেন।"]}),
          c.jsxs("li",{children:[c.jsx("strong",{children:"পার্সোনাল ছবি সাপোর্ট:"})," রেজিস্ট্রেশন ফর্মে গিয়ে সরাসরি মোবাইল গ্যালারি অথবা ক্যামেরা দিয়ে নিজের ছবি তুলে নিখুঁতভাবে বসানোর ব্যবস্থা যুক্ত করা হয়েছে।"]}),
          c.jsxs("li",{children:[c.jsx("strong",{children:"লাল-সিঁদুর QR কোড:"})," কার্ডের পিছনে থাকা পবিত্র লাল রঙের কিউআর কোডটি সরাসরি স্ক্যান করলে আমাদের অফিসিয়াল ফেসবুক পেইজে নিয়ে যাবে।"]})
        ]}):c.jsxs("ul",{className:"list-disc pl-4 space-y-1 text-slate-600 text-[11.5px]",children:[
          c.jsxs("li",{children:[c.jsx("strong",{children:"100% Export & Print Ready:"})," Click PNG Download, Card PDF Download, or Print Card to get crisp files identical to the preview."]}),
          c.jsxs("li",{children:[c.jsx("strong",{children:"Local Photo upload:"})," Capture or choose any portrait picture right from your phone storage during registration."]}),
          c.jsxs("li",{children:[c.jsx("strong",{children:"Auspicious QR Engine:"})," Point any smartphone camera to the crimson Red QR on the back to browse our Facebook community instantly."]})
        ]})
      ]})
    ]}),
    c.jsxs("div",{className:"mt-4 p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[
      c.jsx("p",{className:"text-xs font-semibold text-amber-950",children:o?"ℹ️ পদ বা কার্ড পরিবর্তন অপশন বন্ধ রয়েছে। পদ পরিবর্তন করতে চাইলে সেটিংস থেকে অ্যাকাউন্ট ডিলিট করে নতুন করে রেজিস্ট্রেশন করুন।":"ℹ️ Direct role change is disabled. Delete your account from Settings and re-register to change your role."}),
      onOpenSettings&&c.jsx("button",{type:"button",onClick:onOpenSettings,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold shadow-xs cursor-pointer shrink-0",children:o?"⚙️ সেটিংস খুলুন":"⚙️ Open Settings"})
    ]}),
    editRegSuccess&&c.jsxs("div",{className:"p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between gap-2",children:[c.jsx("span",{children:editRegSuccess}),c.jsx("button",{onClick:()=>setEditRegSuccess(""),className:"text-emerald-700 font-black cursor-pointer",children:"✕"})]}),
    editRegOpen&&c.jsx(RegistrationEditModal,{member:a,currentUser:a,lang:i,onClose:()=>setEditRegOpen(!1),onSaved:u=>{setEditRegOpen(!1);setEditRegSuccess(o?"✅ রেজিস্ট্রেশন ফরমের তথ্য সফলভাবে সংশোধন করা হয়েছে! নতুন তথ্য আইডি কার্ড ও অফিশিয়াল PDF-এ যুক্ত হয়েছে।":"✅ Registration details updated successfully!");if(onUU)onUU(u);else{localStorage.setItem("sans_user",JSON.stringify(u));window.location.reload()}}})
  ]});
}
const od=M.createContext({});function cd(a){const i=M.useRef(null);return i.current===null&&(i.current=a()),i.current}const I1=typeof window<"u",hx=I1?M.useLayoutEffect:M.useEffect,Lr=M.createContext(null);function ud(a,i){a.indexOf(i)===-1&&a.push(i)}function Ar(a,i){const o=a.indexOf(i);o>-1&&a.splice(o,1)}const dn=(a,i,o)=>o>i?i:o<a?a:o;let dd=()=>{};const ra={},mx=a=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a),px=a=>typeof a=="object"&&a!==null,xx=a=>/^0[^.\s]+$/u.test(a);function gx(a){let i;return()=>(i===void 0&&(i=a()),i)}const Pt=a=>a,Gi=(...a)=>a.reduce((i,o)=>l=>o(i(l))),Li=(a,i,o)=>{const l=i-a;return l?(o-a)/l:1};class fd{constructor(){this.subscriptions=[]}add(i){return ud(this.subscriptions,i),()=>Ar(this.subscriptions,i)}notify(i,o,l){const d=this.subscriptions.length;if(d)if(d===1)this.subscriptions[0](i,o,l);else for(let f=0;f<d;f++){const h=this.subscriptions[f];h&&h(i,o,l)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Vt=a=>a*1e3,Zt=a=>a/1e3,yx=(a,i)=>i?a*(1e3/i):0,bx=(a,i,o)=>(((1-3*o+3*i)*a+(3*o-6*i))*a+3*i)*a,e2=1e-7,t2=12;function n2(a,i,o,l,d){let f,h,p=0;do h=i+(o-i)/2,f=bx(h,l,d)-a,f>0?o=h:i=h;while(Math.abs(f)>e2&&++p<t2);return h}function Yi(a,i,o,l){if(a===i&&o===l)return Pt;const d=f=>n2(f,0,1,a,o);return f=>f===0||f===1?f:bx(d(f),i,l)}const vx=a=>i=>i<=.5?a(2*i)/2:(2-a(2*(1-i)))/2,Sx=a=>i=>1-a(1-i),jx=Yi(.33,1.53,.69,.99),hd=Sx(jx),Nx=vx(hd),wx=a=>a>=1?1:(a*=2)<1?.5*hd(a):.5*(2-Math.pow(2,-10*(a-1))),md=a=>1-Math.sin(Math.acos(a)),Tx=Sx(md),Ax=vx(md),a2=Yi(.42,0,1,1),s2=Yi(0,0,.58,1),Mx=Yi(.42,0,.58,1),i2=a=>Array.isArray(a)&&typeof a[0]!="number",Cx=a=>Array.isArray(a)&&typeof a[0]=="number",l2={linear:Pt,easeIn:a2,easeInOut:Mx,easeOut:s2,circIn:md,circInOut:Ax,circOut:Tx,backIn:hd,backInOut:Nx,backOut:jx,anticipate:wx},r2=a=>typeof a=="string",X0=a=>{if(Cx(a)){dd(a.length===4);const[i,o,l,d]=a;return Yi(i,o,l,d)}else if(r2(a))return l2[a];return a},fr=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function o2(a,i){let o=new Set,l=new Set,d=!1,f=!1;const h=new WeakSet;let p={delta:0,timestamp:0,isProcessing:!1};function g(b){h.has(b)&&(x.schedule(b),a()),b(p)}const x={schedule:(b,v=!1,S=!1)=>{const C=S&&d?o:l;return v&&h.add(b),C.add(b),b},cancel:b=>{l.delete(b),h.delete(b)},process:b=>{if(p=b,d){f=!0;return}d=!0;const v=o;o=l,l=v,o.forEach(g),o.clear(),d=!1,f&&(f=!1,x.process(b))}};return x}const c2=40;function Ex(a,i){let o=!1,l=!0;const d={delta:0,timestamp:0,isProcessing:!1},f=()=>o=!0,h=fr.reduce((G,L)=>(G[L]=o2(f),G),{}),{setup:p,read:g,resolveKeyframes:x,preUpdate:b,update:v,preRender:S,render:T,postRender:C}=h,O=()=>{const G=ra.useManualTiming,L=G?d.timestamp:performance.now();o=!1,G||(d.delta=l?1e3/60:Math.max(Math.min(L-d.timestamp,c2),1)),d.timestamp=L,d.isProcessing=!0,p.process(d),g.process(d),x.process(d),b.process(d),v.process(d),S.process(d),T.process(d),C.process(d),d.isProcessing=!1,o&&i&&(l=!1,a(O))},B=()=>{o=!0,l=!0,d.isProcessing||a(O)};return{schedule:fr.reduce((G,L)=>{const Q=h[L];return G[L]=(J,Z=!1,W=!1)=>(o||B(),Q.schedule(J,Z,W)),G},{}),cancel:G=>{for(let L=0;L<fr.length;L++)h[fr[L]].cancel(G)},state:d,steps:h}}const{schedule:Be,cancel:oa,state:dt,steps:du}=Ex(typeof requestAnimationFrame<"u"?requestAnimationFrame:Pt,!0);let gr;function u2(){gr=void 0}const yt={now:()=>(gr===void 0&&yt.set(dt.isProcessing||ra.useManualTiming?dt.timestamp:performance.now()),gr),set:a=>{gr=a,queueMicrotask(u2)}},Dx=a=>i=>typeof i=="string"&&i.startsWith(a),Rx=Dx("--"),d2=Dx("var(--"),pd=a=>d2(a)?f2.test(a.split("/*")[0].trim()):!1,f2=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function K0(a){return typeof a!="string"?!1:a.split("/*")[0].includes("var(--")}const Vs={test:a=>typeof a=="number",parse:parseFloat,transform:a=>a},Ui={...Vs,transform:a=>dn(0,1,a)},hr={...Vs,default:1},ki=a=>Math.round(a*1e5)/1e5,xd=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function h2(a){return a==null}const m2=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,gd=(a,i)=>o=>!!(typeof o=="string"&&m2.test(o)&&o.startsWith(a)||i&&!h2(o)&&Object.prototype.hasOwnProperty.call(o,i)),zx=(a,i,o)=>l=>{if(typeof l!="string")return l;const[d,f,h,p]=l.match(xd);return{[a]:parseFloat(d),[i]:parseFloat(f),[o]:parseFloat(h),alpha:p!==void 0?parseFloat(p):1}},p2=a=>dn(0,255,a),fu={...Vs,transform:a=>Math.round(p2(a))},Va={test:gd("rgb","red"),parse:zx("red","green","blue"),transform:({red:a,green:i,blue:o,alpha:l=1})=>"rgba("+fu.transform(a)+", "+fu.transform(i)+", "+fu.transform(o)+", "+ki(Ui.transform(l))+")"};function x2(a){let i="",o="",l="",d="";return a.length>5?(i=a.substring(1,3),o=a.substring(3,5),l=a.substring(5,7),d=a.substring(7,9)):(i=a.substring(1,2),o=a.substring(2,3),l=a.substring(3,4),d=a.substring(4,5),i+=i,o+=o,l+=l,d+=d),{red:parseInt(i,16),green:parseInt(o,16),blue:parseInt(l,16),alpha:d?parseInt(d,16)/255:1}}const Ou={test:gd("#"),parse:x2,transform:Va.transform},Xi=a=>({test:i=>typeof i=="string"&&i.endsWith(a)&&i.split(" ").length===1,parse:parseFloat,transform:i=>`${i}${a}`}),zn=Xi("deg"),un=Xi("%"),se=Xi("px"),g2=Xi("vh"),y2=Xi("vw"),Q0={...un,parse:a=>un.parse(a)/100,transform:a=>un.transform(a*100)},Ds={test:gd("hsl","hue"),parse:zx("hue","saturation","lightness"),transform:({hue:a,saturation:i,lightness:o,alpha:l=1})=>"hsla("+Math.round(a)+", "+un.transform(ki(i))+", "+un.transform(ki(o))+", "+ki(Ui.transform(l))+")"},We={test:a=>Va.test(a)||Ou.test(a)||Ds.test(a),parse:a=>Va.test(a)?Va.parse(a):Ds.test(a)?Ds.parse(a):Ou.parse(a),transform:a=>typeof a=="string"?a:a.hasOwnProperty("red")?Va.transform(a):Ds.transform(a),getAnimatableNone:a=>{const i=We.parse(a);return i.alpha=0,We.transform(i)}},b2=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function v2(a){var i,o;return isNaN(a)&&typeof a=="string"&&(((i=a.match(xd))==null?void 0:i.length)||0)+(((o=a.match(b2))==null?void 0:o.length)||0)>0}const Ox="number",kx="color",S2="var",j2="var(",Z0="${}",N2=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Os(a){const i=a.toString(),o=[],l={color:[],number:[],var:[]},d=[];let f=0;const p=i.replace(N2,g=>(We.test(g)?(l.color.push(f),d.push(kx),o.push(We.parse(g))):g.startsWith(j2)?(l.var.push(f),d.push(S2),o.push(g)):(l.number.push(f),d.push(Ox),o.push(parseFloat(g))),++f,Z0)).split(Z0);return{values:o,split:p,indexes:l,types:d}}function w2(a){return Os(a).values}function Vx({split:a,types:i}){const o=a.length;return l=>{let d="";for(let f=0;f<o;f++)if(d+=a[f],l[f]!==void 0){const h=i[f];h===Ox?d+=ki(l[f]):h===kx?d+=We.transform(l[f]):d+=l[f]}return d}}function T2(a){return Vx(Os(a))}const A2=a=>typeof a=="number"?0:We.test(a)?We.getAnimatableNone(a):a,M2=(a,i)=>typeof a=="number"?i!=null&&i.trim().endsWith("/")?a:0:A2(a);function C2(a){const i=Os(a);return Vx(i)(i.values.map((l,d)=>M2(l,i.split[d])))}const en={test:v2,parse:w2,createTransformer:T2,getAnimatableNone:C2};function hu(a,i,o){return o<0&&(o+=1),o>1&&(o-=1),o<1/6?a+(i-a)*6*o:o<1/2?i:o<2/3?a+(i-a)*(2/3-o)*6:a}function E2({hue:a,saturation:i,lightness:o,alpha:l}){a/=360,i/=100,o/=100;let d=0,f=0,h=0;if(!i)d=f=h=o;else{const p=o<.5?o*(1+i):o+i-o*i,g=2*o-p;d=hu(g,p,a+1/3),f=hu(g,p,a),h=hu(g,p,a-1/3)}return{red:Math.round(d*255),green:Math.round(f*255),blue:Math.round(h*255),alpha:l}}function Mr(a,i){return o=>o>0?i:a}const _e=(a,i,o)=>a+(i-a)*o,mu=(a,i,o)=>{const l=a*a,d=o*(i*i-l)+l;return d<0?0:Math.sqrt(d)},D2=[Ou,Va,Ds],R2=a=>D2.find(i=>i.test(a));function P0(a){const i=R2(a);if(!i)return!1;let o=i.parse(a);return i===Ds&&(o=E2(o)),o}const J0=(a,i)=>{const o=P0(a),l=P0(i);if(!o||!l)return Mr(a,i);const d={...o};return f=>(d.red=mu(o.red,l.red,f),d.green=mu(o.green,l.green,f),d.blue=mu(o.blue,l.blue,f),d.alpha=_e(o.alpha,l.alpha,f),Va.transform(d))},ku=new Set(["none","hidden"]);function z2(a,i){return ku.has(a)?o=>o<=0?a:i:o=>o>=1?i:a}function O2(a,i){return o=>_e(a,i,o)}function yd(a){return typeof a=="number"?O2:typeof a=="string"?pd(a)?Mr:We.test(a)?J0:_2:Array.isArray(a)?_x:typeof a=="object"?We.test(a)?J0:k2:Mr}function _x(a,i){const o=[...a],l=o.length,d=a.map((f,h)=>yd(f)(f,i[h]));return f=>{for(let h=0;h<l;h++)o[h]=d[h](f);return o}}function k2(a,i){const o={...a,...i},l={};for(const d in o)a[d]!==void 0&&i[d]!==void 0&&(l[d]=yd(a[d])(a[d],i[d]));return d=>{for(const f in l)o[f]=l[f](d);return o}}function V2(a,i){const o=[],l={color:0,var:0,number:0};for(let d=0;d<i.values.length;d++){const f=i.types[d],h=a.indexes[f][l[f]],p=a.values[h]??0;o[d]=p,l[f]++}return o}const _2=(a,i)=>{const o=en.createTransformer(i),l=Os(a),d=Os(i);return l.indexes.var.length===d.indexes.var.length&&l.indexes.color.length===d.indexes.color.length&&l.indexes.number.length>=d.indexes.number.length?ku.has(a)&&!d.values.length||ku.has(i)&&!l.values.length?z2(a,i):Gi(_x(V2(l,d),d.values),o):Mr(a,i)};function Bx(a,i,o){return typeof a=="number"&&typeof i=="number"&&typeof o=="number"?_e(a,i,o):yd(a)(a,i)}const B2=a=>{const i=({timestamp:o})=>a(o);return{start:(o=!0)=>Be.update(i,o),stop:()=>oa(i),now:()=>dt.isProcessing?dt.timestamp:yt.now()}},Lx=(a,i,o=10)=>{let l="";const d=Math.max(Math.round(i/o),2);for(let f=0;f<d;f++)l+=Math.round(a(f/(d-1))*1e4)/1e4+", ";return`linear(${l.substring(0,l.length-2)})`},Cr=2e4;function bd(a){let i=0;const o=50;let l=a.next(i);for(;!l.done&&i<Cr;)i+=o,l=a.next(i);return i>=Cr?1/0:i}function L2(a,i=100,o){const l=o({...a,keyframes:[0,i]}),d=Math.min(bd(l),Cr);return{type:"keyframes",ease:f=>l.next(d*f).value/i,duration:Zt(d)}}const Xe={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Vu(a,i){return a*Math.sqrt(1-i*i)}const U2=12;function H2(a,i,o){let l=o;for(let d=1;d<U2;d++)l=l-a(l)/i(l);return l}const pu=.001;function q2({duration:a=Xe.duration,bounce:i=Xe.bounce,velocity:o=Xe.velocity,mass:l=Xe.mass}){let d,f,h=1-i;h=dn(Xe.minDamping,Xe.maxDamping,h),a=dn(Xe.minDuration,Xe.maxDuration,Zt(a)),h<1?(d=x=>{const b=x*h,v=b*a,S=b-o,T=Vu(x,h),C=Math.exp(-v);return pu-S/T*C},f=x=>{const v=x*h*a,S=v*o+o,T=Math.pow(h,2)*Math.pow(x,2)*a,C=Math.exp(-v),O=Vu(Math.pow(x,2),h);return(-d(x)+pu>0?-1:1)*((S-T)*C)/O}):(d=x=>{const b=Math.exp(-x*a),v=(x-o)*a+1;return-pu+b*v},f=x=>{const b=Math.exp(-x*a),v=(o-x)*(a*a);return b*v});const p=5/a,g=H2(d,f,p);if(a=Vt(a),isNaN(g))return{stiffness:Xe.stiffness,damping:Xe.damping,duration:a};{const x=Math.pow(g,2)*l;return{stiffness:x,damping:h*2*Math.sqrt(l*x),duration:a}}}const G2=["duration","bounce"],Y2=["stiffness","damping","mass"];function F0(a,i){return i.some(o=>a[o]!==void 0)}function X2(a){let i={velocity:Xe.velocity,stiffness:Xe.stiffness,damping:Xe.damping,mass:Xe.mass,isResolvedFromDuration:!1,...a};if(!F0(a,Y2)&&F0(a,G2))if(i.velocity=0,a.visualDuration){const o=a.visualDuration,l=2*Math.PI/(o*1.2),d=l*l,f=2*dn(.05,1,1-(a.bounce||0))*Math.sqrt(d);i={...i,mass:Xe.mass,stiffness:d,damping:f}}else{const o=q2({...a,velocity:0});i={...i,...o,mass:Xe.mass},i.isResolvedFromDuration=!0}return i}function Er(a=Xe.visualDuration,i=Xe.bounce){const o=typeof a!="object"?{visualDuration:a,keyframes:[0,1],bounce:i}:a;let{restSpeed:l,restDelta:d}=o;const f=o.keyframes[0],h=o.keyframes[o.keyframes.length-1],p={done:!1,value:f},{stiffness:g,damping:x,mass:b,duration:v,velocity:S,isResolvedFromDuration:T}=X2({...o,velocity:-Zt(o.velocity||0)}),C=S||0,O=x/(2*Math.sqrt(g*b)),B=h-f,U=Zt(Math.sqrt(g/b)),X=Math.abs(B)<5;l||(l=X?Xe.restSpeed.granular:Xe.restSpeed.default),d||(d=X?Xe.restDelta.granular:Xe.restDelta.default);let G,L,Q,J,Z,W;if(O<1)Q=Vu(U,O),J=(C+O*U*B)/Q,G=k=>{const re=Math.exp(-O*U*k);return h-re*(J*Math.sin(Q*k)+B*Math.cos(Q*k))},Z=O*U*J+B*Q,W=O*U*B-J*Q,L=k=>Math.exp(-O*U*k)*(Z*Math.sin(Q*k)+W*Math.cos(Q*k));else if(O===1){G=re=>h-Math.exp(-U*re)*(B+(C+U*B)*re);const k=C+U*B;L=re=>Math.exp(-U*re)*(U*k*re-C)}else{const k=U*Math.sqrt(O*O-1);G=de=>{const Me=Math.exp(-O*U*de),R=Math.min(k*de,300);return h-Me*((C+O*U*B)*Math.sinh(R)+k*B*Math.cosh(R))/k};const re=(C+O*U*B)/k,P=O*U*re-B*k,Ne=O*U*B-re*k;L=de=>{const Me=Math.exp(-O*U*de),R=Math.min(k*de,300);return Me*(P*Math.sinh(R)+Ne*Math.cosh(R))}}const ne={calculatedDuration:T&&v||null,velocity:k=>Vt(L(k)),next:k=>{if(!T&&O<1){const P=Math.exp(-O*U*k),Ne=Math.sin(Q*k),de=Math.cos(Q*k),Me=h-P*(J*Ne+B*de),R=Vt(P*(Z*Ne+W*de));return p.done=Math.abs(R)<=l&&Math.abs(h-Me)<=d,p.value=p.done?h:Me,p}const re=G(k);if(T)p.done=k>=v;else{const P=Vt(L(k));p.done=Math.abs(P)<=l&&Math.abs(h-re)<=d}return p.value=p.done?h:re,p},toString:()=>{const k=Math.min(bd(ne),Cr),re=Lx(P=>ne.next(k*P).value,k,30);return k+"ms "+re},toTransition:()=>{}};return ne}Er.applyToOptions=a=>{const i=L2(a,100,Er);return a.ease=i.ease,a.duration=Vt(i.duration),a.type="keyframes",a};const K2=5;function Ux(a,i,o){const l=Math.max(i-K2,0);return yx(o-a(l),i-l)}function _u({keyframes:a,velocity:i=0,power:o=.8,timeConstant:l=325,bounceDamping:d=10,bounceStiffness:f=500,modifyTarget:h,min:p,max:g,restDelta:x=.5,restSpeed:b}){const v=a[0],S={done:!1,value:v},T=W=>p!==void 0&&W<p||g!==void 0&&W>g,C=W=>p===void 0?g:g===void 0||Math.abs(p-W)<Math.abs(g-W)?p:g;let O=o*i;const B=v+O,U=h===void 0?B:h(B);U!==B&&(O=U-v);const X=W=>-O*Math.exp(-W/l),G=W=>U+X(W),L=W=>{const ne=X(W),k=G(W);S.done=Math.abs(ne)<=x,S.value=S.done?U:k};let Q,J;const Z=W=>{T(S.value)&&(Q=W,J=Er({keyframes:[S.value,C(S.value)],velocity:Ux(G,W,S.value),damping:d,stiffness:f,restDelta:x,restSpeed:b}))};return Z(0),{calculatedDuration:null,next:W=>{let ne=!1;return!J&&Q===void 0&&(ne=!0,L(W),Z(W)),Q!==void 0&&W>=Q?J.next(W-Q):(!ne&&L(W),S)}}}function Q2(a,i,o){const l=[],d=o||ra.mix||Bx,f=a.length-1;for(let h=0;h<f;h++){let p=d(a[h],a[h+1]);if(i){const g=Array.isArray(i)?i[h]||Pt:i;p=Gi(g,p)}l.push(p)}return l}function Z2(a,i,{clamp:o=!0,ease:l,mixer:d}={}){const f=a.length;if(dd(f===i.length),f===1)return()=>i[0];if(f===2&&i[0]===i[1])return()=>i[1];const h=a[0]===a[1];a[0]>a[f-1]&&(a=[...a].reverse(),i=[...i].reverse());const p=Q2(i,l,d),g=p.length,x=b=>{if(h&&b<a[0])return i[0];let v=0;if(g>1)for(;v<a.length-2&&!(b<a[v+1]);v++);const S=Li(a[v],a[v+1],b);return p[v](S)};return o?b=>x(dn(a[0],a[f-1],b)):x}function P2(a,i){const o=a[a.length-1];for(let l=1;l<=i;l++){const d=Li(0,i,l);a.push(_e(o,1,d))}}function J2(a){const i=[0];return P2(i,a.length-1),i}function F2(a,i){return a.map(o=>o*i)}function $2(a,i){return a.map(()=>i||Mx).splice(0,a.length-1)}function Vi({duration:a=300,keyframes:i,times:o,ease:l="easeInOut"}){const d=i2(l)?l.map(X0):X0(l),f={done:!1,value:i[0]},h=F2(o&&o.length===i.length?o:J2(i),a),p=Z2(h,i,{ease:Array.isArray(d)?d:$2(i,d)});return{calculatedDuration:a,next:g=>(f.value=p(g),f.done=g>=a,f)}}const W2=a=>a!==null;function Ur(a,{repeat:i,repeatType:o="loop"},l,d=1){const f=a.filter(W2),p=d<0||i&&o!=="loop"&&i%2===1?0:f.length-1;return!p||l===void 0?f[p]:l}const I2={decay:_u,inertia:_u,tween:Vi,keyframes:Vi,spring:Er};function Hx(a){typeof a.type=="string"&&(a.type=I2[a.type])}class vd{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(i=>{this.resolve=i})}notifyFinished(){this.resolve()}then(i,o){return this.finished.then(i,o)}}const eS=a=>a/100;class Dr extends vd{constructor(i){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var l,d;const{motionValue:o}=this.options;o&&o.updatedAt!==yt.now()&&this.tick(yt.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(d=(l=this.options).onStop)==null||d.call(l))},this.options=i,this.initAnimation(),this.play(),i.autoplay===!1&&this.pause()}initAnimation(){const{options:i}=this;Hx(i);const{type:o=Vi,repeat:l=0,repeatDelay:d=0,repeatType:f,velocity:h=0}=i;let{keyframes:p}=i;const g=o||Vi;g!==Vi&&typeof p[0]!="number"&&(this.mixKeyframes=Gi(eS,Bx(p[0],p[1])),p=[0,100]);const x=g({...i,keyframes:p});f==="mirror"&&(this.mirroredGenerator=g({...i,keyframes:[...p].reverse(),velocity:-h})),x.calculatedDuration===null&&(x.calculatedDuration=bd(x));const{calculatedDuration:b}=x;this.calculatedDuration=b,this.resolvedDuration=b+d,this.totalDuration=this.resolvedDuration*(l+1)-d,this.generator=x}updateTime(i){const o=Math.round(i-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=o}tick(i,o=!1){const{generator:l,totalDuration:d,mixKeyframes:f,mirroredGenerator:h,resolvedDuration:p,calculatedDuration:g}=this;if(this.startTime===null)return l.next(0);const{delay:x=0,keyframes:b,repeat:v,repeatType:S,repeatDelay:T,type:C,onUpdate:O,finalKeyframe:B}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,i):this.speed<0&&(this.startTime=Math.min(i-d/this.speed,this.startTime)),o?this.currentTime=i:this.updateTime(i);const U=this.currentTime-x*(this.playbackSpeed>=0?1:-1),X=this.playbackSpeed>=0?U<0:U>d;this.currentTime=Math.max(U,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=d);let G=this.currentTime,L=l;if(v){const W=Math.min(this.currentTime,d)/p;let ne=Math.floor(W),k=W%1;!k&&W>=1&&(k=1),k===1&&ne--,ne=Math.min(ne,v+1),!!(ne%2)&&(S==="reverse"?(k=1-k,T&&(k-=T/p)):S==="mirror"&&(L=h)),G=dn(0,1,k)*p}let Q;X?(this.delayState.value=b[0],Q=this.delayState):Q=L.next(G),f&&!X&&(Q.value=f(Q.value));let{done:J}=Q;!X&&g!==null&&(J=this.playbackSpeed>=0?this.currentTime>=d:this.currentTime<=0);const Z=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&J);return Z&&C!==_u&&(Q.value=Ur(b,this.options,B,this.speed)),O&&O(Q.value),Z&&this.finish(),Q}then(i,o){return this.finished.then(i,o)}get duration(){return Zt(this.calculatedDuration)}get iterationDuration(){const{delay:i=0}=this.options||{};return this.duration+Zt(i)}get time(){return Zt(this.currentTime)}set time(i){i=Vt(i),this.currentTime=i,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=i:this.driver&&(this.startTime=this.driver.now()-i/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=i,this.tick(i))}getGeneratorVelocity(){const i=this.currentTime;if(i<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(i);const o=this.generator.next(i).value;return Ux(l=>this.generator.next(l).value,i,o)}get speed(){return this.playbackSpeed}set speed(i){const o=this.playbackSpeed!==i;o&&this.driver&&this.updateTime(yt.now()),this.playbackSpeed=i,o&&this.driver&&(this.time=Zt(this.currentTime))}play(){var d,f;if(this.isStopped)return;const{driver:i=B2,startTime:o}=this.options;this.driver||(this.driver=i(h=>this.tick(h))),(f=(d=this.options).onPlay)==null||f.call(d);const l=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=l):this.holdTime!==null?this.startTime=l-this.holdTime:this.startTime||(this.startTime=o??l),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(yt.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var i,o;this.notifyFinished(),this.teardown(),this.state="finished",(o=(i=this.options).onComplete)==null||o.call(i)}cancel(){var i,o;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(o=(i=this.options).onCancel)==null||o.call(i)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(i){return this.startTime=0,this.tick(i,!0)}attachTimeline(i){var o;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(o=this.driver)==null||o.stop(),i.observe(this)}}function tS(a){for(let i=1;i<a.length;i++)a[i]??(a[i]=a[i-1])}const _a=a=>a*180/Math.PI,Bu=a=>{const i=_a(Math.atan2(a[1],a[0]));return Lu(i)},nS={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:a=>(Math.abs(a[0])+Math.abs(a[3]))/2,rotate:Bu,rotateZ:Bu,skewX:a=>_a(Math.atan(a[1])),skewY:a=>_a(Math.atan(a[2])),skew:a=>(Math.abs(a[1])+Math.abs(a[2]))/2},Lu=a=>(a=a%360,a<0&&(a+=360),a),$0=Bu,W0=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]),I0=a=>Math.sqrt(a[4]*a[4]+a[5]*a[5]),aS={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:W0,scaleY:I0,scale:a=>(W0(a)+I0(a))/2,rotateX:a=>Lu(_a(Math.atan2(a[6],a[5]))),rotateY:a=>Lu(_a(Math.atan2(-a[2],a[0]))),rotateZ:$0,rotate:$0,skewX:a=>_a(Math.atan(a[4])),skewY:a=>_a(Math.atan(a[1])),skew:a=>(Math.abs(a[1])+Math.abs(a[4]))/2};function Uu(a){return a.includes("scale")?1:0}function Hu(a,i){if(!a||a==="none")return Uu(i);const o=a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let l,d;if(o)l=aS,d=o;else{const p=a.match(/^matrix\(([-\d.e\s,]+)\)$/u);l=nS,d=p}if(!d)return Uu(i);const f=l[i],h=d[1].split(",").map(iS);return typeof f=="function"?f(h):h[f]}const sS=(a,i)=>{const{transform:o="none"}=getComputedStyle(a);return Hu(o,i)};function iS(a){return parseFloat(a.trim())}const _s=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Bs=new Set([..._s,"pathRotation"]),ep=a=>a===Vs||a===se,lS=new Set(["x","y","z"]),rS=_s.filter(a=>!lS.has(a));function oS(a){const i=[];return rS.forEach(o=>{const l=a.getValue(o);l!==void 0&&(i.push([o,l.get()]),l.set(o.startsWith("scale")?1:0))}),i}const la={width:({x:a},{paddingLeft:i="0",paddingRight:o="0",boxSizing:l})=>{const d=a.max-a.min;return l==="border-box"?d:d-parseFloat(i)-parseFloat(o)},height:({y:a},{paddingTop:i="0",paddingBottom:o="0",boxSizing:l})=>{const d=a.max-a.min;return l==="border-box"?d:d-parseFloat(i)-parseFloat(o)},top:(a,{top:i})=>parseFloat(i),left:(a,{left:i})=>parseFloat(i),bottom:({y:a},{top:i})=>parseFloat(i)+(a.max-a.min),right:({x:a},{left:i})=>parseFloat(i)+(a.max-a.min),x:(a,{transform:i})=>Hu(i,"x"),y:(a,{transform:i})=>Hu(i,"y")};la.translateX=la.x;la.translateY=la.y;const Ba=new Set;let qu=!1,Gu=!1,Yu=!1;function qx(){if(Gu){const a=Array.from(Ba).filter(l=>l.needsMeasurement),i=new Set(a.map(l=>l.element)),o=new Map;i.forEach(l=>{const d=oS(l);d.length&&(o.set(l,d),l.render())}),a.forEach(l=>l.measureInitialState()),i.forEach(l=>{l.render();const d=o.get(l);d&&d.forEach(([f,h])=>{var p;(p=l.getValue(f))==null||p.set(h)})}),a.forEach(l=>l.measureEndState()),a.forEach(l=>{l.suspendedScrollY!==void 0&&window.scrollTo(0,l.suspendedScrollY)})}Gu=!1,qu=!1,Ba.forEach(a=>a.complete(Yu)),Ba.clear()}function Gx(){Ba.forEach(a=>{a.readKeyframes(),a.needsMeasurement&&(Gu=!0)})}function cS(){Yu=!0,Gx(),qx(),Yu=!1}class Sd{constructor(i,o,l,d,f,h=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...i],this.onComplete=o,this.name=l,this.motionValue=d,this.element=f,this.isAsync=h}scheduleResolve(){this.state="scheduled",this.isAsync?(Ba.add(this),qu||(qu=!0,Be.read(Gx),Be.resolveKeyframes(qx))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:i,name:o,element:l,motionValue:d}=this;if(i[0]===null){const f=d==null?void 0:d.get(),h=i[i.length-1];if(f!==void 0)i[0]=f;else if(l&&o){const p=l.readValue(o,h);p!=null&&(i[0]=p)}i[0]===void 0&&(i[0]=h),d&&f===void 0&&d.set(i[0])}tS(i)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(i=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,i),Ba.delete(this)}cancel(){this.state==="scheduled"&&(Ba.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const uS=a=>a.startsWith("--");function Yx(a,i,o){uS(i)?a.style.setProperty(i,o):a.style[i]=o}const dS={};function Xx(a,i){const o=gx(a);return()=>dS[i]??o()}const fS=Xx(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Kx=Xx(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Oi=([a,i,o,l])=>`cubic-bezier(${a}, ${i}, ${o}, ${l})`,tp={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Oi([0,.65,.55,1]),circOut:Oi([.55,0,1,.45]),backIn:Oi([.31,.01,.66,-.59]),backOut:Oi([.33,1.53,.69,.99])};function Qx(a,i){if(a)return typeof a=="function"?Kx()?Lx(a,i):"ease-out":Cx(a)?Oi(a):Array.isArray(a)?a.map(o=>Qx(o,i)||tp.easeOut):tp[a]}function hS(a,i,o,{delay:l=0,duration:d=300,repeat:f=0,repeatType:h="loop",ease:p="easeOut",times:g}={},x=void 0){const b={[i]:o};g&&(b.offset=g);const v=Qx(p,d);Array.isArray(v)&&(b.easing=v);const S={delay:l,duration:d,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:f+1,direction:h==="reverse"?"alternate":"normal"};return x&&(S.pseudoElement=x),a.animate(b,S)}function Zx(a){return typeof a=="function"&&"applyToOptions"in a}function mS({type:a,...i}){return Zx(a)&&Kx()?a.applyToOptions(i):(i.duration??(i.duration=300),i.ease??(i.ease="easeOut"),i)}class Px extends vd{constructor(i){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!i)return;const{element:o,name:l,keyframes:d,pseudoElement:f,allowFlatten:h=!1,finalKeyframe:p,onComplete:g}=i;this.isPseudoElement=!!f,this.allowFlatten=h,this.options=i,dd(typeof i.type!="string");const x=mS(i);this.animation=hS(o,l,d,x,f),x.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!f){const b=Ur(d,this.options,p,this.speed);this.updateMotionValue&&this.updateMotionValue(b),Yx(o,l,b),this.animation.cancel()}g==null||g(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var i,o;(o=(i=this.animation).finish)==null||o.call(i)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:i}=this;i==="idle"||i==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var o,l,d;const i=(o=this.options)==null?void 0:o.element;!this.isPseudoElement&&(i!=null&&i.isConnected)&&((d=(l=this.animation).commitStyles)==null||d.call(l))}get duration(){var o,l;const i=((l=(o=this.animation.effect)==null?void 0:o.getComputedTiming)==null?void 0:l.call(o).duration)||0;return Zt(Number(i))}get iterationDuration(){const{delay:i=0}=this.options||{};return this.duration+Zt(i)}get time(){return Zt(Number(this.animation.currentTime)||0)}set time(i){const o=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Vt(i),o&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(i){i<0&&(this.finishedTime=null),this.animation.playbackRate=i}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(i){this.manualStartTime=this.animation.startTime=i}attachTimeline({timeline:i,rangeStart:o,rangeEnd:l,observe:d}){var f;return this.allowFlatten&&((f=this.animation.effect)==null||f.updateTiming({easing:"linear"})),this.animation.onfinish=null,i&&fS()?(this.animation.timeline=i,o&&(this.animation.rangeStart=o),l&&(this.animation.rangeEnd=l),Pt):d(this)}}const Jx={anticipate:wx,backInOut:Nx,circInOut:Ax};function pS(a){return a in Jx}function xS(a){typeof a.ease=="string"&&pS(a.ease)&&(a.ease=Jx[a.ease])}const xu=10;class gS extends Px{constructor(i){xS(i),Hx(i),super(i),i.startTime!==void 0&&i.autoplay!==!1&&(this.startTime=i.startTime),this.options=i}updateMotionValue(i){const{motionValue:o,onUpdate:l,onComplete:d,element:f,...h}=this.options;if(!o)return;if(i!==void 0){o.set(i);return}const p=new Dr({...h,autoplay:!1}),g=Math.max(xu,yt.now()-this.startTime),x=dn(0,xu,g-xu),b=p.sample(g).value,{name:v}=this.options;f&&v&&Yx(f,v,b),o.setWithVelocity(p.sample(Math.max(0,g-x)).value,b,x),p.stop()}}const np=(a,i)=>i==="zIndex"?!1:!!(typeof a=="number"||Array.isArray(a)||typeof a=="string"&&(en.test(a)||a==="0")&&!a.startsWith("url("));function yS(a){const i=a[0];if(a.length===1)return!0;for(let o=0;o<a.length;o++)if(a[o]!==i)return!0}function bS(a,i,o,l){const d=a[0];if(d===null)return!1;if(i==="display"||i==="visibility")return!0;const f=a[a.length-1],h=np(d,i),p=np(f,i);return!h||!p?!1:yS(a)||(o==="spring"||Zx(o))&&l}function Xu(a){a.duration=0,a.type="keyframes"}const Fx=new Set(["opacity","clipPath","filter","transform"]),vS=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function SS(a){for(let i=0;i<a.length;i++)if(typeof a[i]=="string"&&vS.test(a[i]))return!0;return!1}const jS=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),NS=gx(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function wS(a){var v;const{motionValue:i,name:o,repeatDelay:l,repeatType:d,damping:f,type:h,keyframes:p}=a;if(!(((v=i==null?void 0:i.owner)==null?void 0:v.current)instanceof HTMLElement))return!1;const{onUpdate:x,transformTemplate:b}=i.owner.getProps();return NS()&&o&&(Fx.has(o)||jS.has(o)&&SS(p))&&(o!=="transform"||!b)&&!x&&!l&&d!=="mirror"&&f!==0&&h!=="inertia"}const TS=40;class AS extends vd{constructor({autoplay:i=!0,delay:o=0,type:l="keyframes",repeat:d=0,repeatDelay:f=0,repeatType:h="loop",keyframes:p,name:g,motionValue:x,element:b,...v}){var C;super(),this.stop=()=>{var O,B;this._animation&&(this._animation.stop(),(O=this.stopTimeline)==null||O.call(this)),(B=this.keyframeResolver)==null||B.cancel()},this.createdAt=yt.now();const S={autoplay:i,delay:o,type:l,repeat:d,repeatDelay:f,repeatType:h,name:g,motionValue:x,element:b,...v},T=(b==null?void 0:b.KeyframeResolver)||Sd;this.keyframeResolver=new T(p,(O,B,U)=>this.onKeyframesResolved(O,B,S,!U),g,x,b),(C=this.keyframeResolver)==null||C.scheduleResolve()}onKeyframesResolved(i,o,l,d){var U,X;this.keyframeResolver=void 0;const{name:f,type:h,velocity:p,delay:g,isHandoff:x,onUpdate:b}=l;this.resolvedAt=yt.now();let v=!0;bS(i,f,h,p)||(v=!1,(ra.instantAnimations||!g)&&(b==null||b(Ur(i,l,o))),i[0]=i[i.length-1],Xu(l),l.repeat=0);const T={startTime:d?this.resolvedAt?this.resolvedAt-this.createdAt>TS?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:o,...l,keyframes:i},C=v&&!x&&wS(T),O=(X=(U=T.motionValue)==null?void 0:U.owner)==null?void 0:X.current;let B;if(C)try{B=new gS({...T,element:O})}catch{B=new Dr(T)}else B=new Dr(T);B.finished.then(()=>{this.notifyFinished()}).catch(Pt),this.pendingTimeline&&(this.stopTimeline=B.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=B}get finished(){return this._animation?this.animation.finished:this._finished}then(i,o){return this.finished.finally(i).then(()=>{})}get animation(){var i;return this._animation||((i=this.keyframeResolver)==null||i.resume(),cS()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(i){this.animation.time=i}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(i){this.animation.speed=i}get startTime(){return this.animation.startTime}attachTimeline(i){return this._animation?this.stopTimeline=this.animation.attachTimeline(i):this.pendingTimeline=i,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var i;this._animation&&this.animation.cancel(),(i=this.keyframeResolver)==null||i.cancel()}}function $x(a,i,o,l=0,d=1){const f=Array.from(a).sort((x,b)=>x.sortNodePosition(b)).indexOf(i),h=a.size,p=(h-1)*l;return typeof o=="function"?o(f,h):d===1?f*l:p-f*l}const ap=30,MS=a=>!isNaN(parseFloat(a));class CS{constructor(i,o={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=l=>{var f;const d=yt.now();if(this.updatedAt!==d&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(l),this.current!==this.prev&&((f=this.events.change)==null||f.notify(this.current),this.dependents))for(const h of this.dependents)h.dirty()},this.hasAnimated=!1,this.setCurrent(i),this.owner=o.owner}setCurrent(i){this.current=i,this.updatedAt=yt.now(),this.canTrackVelocity===null&&i!==void 0&&(this.canTrackVelocity=MS(this.current))}setPrevFrameValue(i=this.current){this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt}onChange(i){return this.on("change",i)}on(i,o){this.events[i]||(this.events[i]=new fd);const l=this.events[i].add(o);return i==="change"?()=>{l(),Be.read(()=>{this.events.change.getSize()||this.stop()})}:l}clearListeners(){for(const i in this.events)this.events[i].clear()}attach(i,o){this.passiveEffect=i,this.stopPassiveEffect=o}set(i){this.passiveEffect?this.passiveEffect(i,this.updateAndNotify):this.updateAndNotify(i)}setWithVelocity(i,o,l){this.set(o),this.prev=void 0,this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt-l}jump(i,o=!0){this.updateAndNotify(i),this.prev=i,this.prevUpdatedAt=this.prevFrameValue=void 0,o&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var i;(i=this.events.change)==null||i.notify(this.current)}addDependent(i){this.dependents||(this.dependents=new Set),this.dependents.add(i)}removeDependent(i){this.dependents&&this.dependents.delete(i)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const i=yt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||i-this.updatedAt>ap)return 0;const o=Math.min(this.updatedAt-this.prevUpdatedAt,ap);return yx(parseFloat(this.current)-parseFloat(this.prevFrameValue),o)}start(i){return this.stop(),new Promise(o=>{this.hasAnimated=!0,this.animation=i(o),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var i,o;(i=this.dependents)==null||i.clear(),(o=this.events.destroy)==null||o.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function ks(a,i){return new CS(a,i)}function Wx(a,i){if(a!=null&&a.inherit&&i){const{inherit:o,...l}=a;return{...i,...l}}return a}function jd(a,i){const o=(a==null?void 0:a[i])??(a==null?void 0:a.default)??a;return o!==a?Wx(o,a):o}const ES={type:"spring",stiffness:500,damping:25,restSpeed:10},DS=a=>({type:"spring",stiffness:550,damping:a===0?2*Math.sqrt(550):30,restSpeed:10}),RS={type:"keyframes",duration:.8},zS={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},OS=(a,{keyframes:i})=>i.length>2?RS:Bs.has(a)?a.startsWith("scale")?DS(i[1]):ES:zS,kS=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function VS(a){for(const i in a)if(!kS.has(i))return!0;return!1}const Nd=(a,i,o,l={},d,f)=>h=>{const p=jd(l,a)||{},g=p.delay||l.delay||0;let{elapsed:x=0}=l;x=x-Vt(g);const b={keyframes:Array.isArray(o)?o:[null,o],ease:"easeOut",velocity:i.getVelocity(),...p,delay:-x,onUpdate:S=>{i.set(S),p.onUpdate&&p.onUpdate(S)},onComplete:()=>{h(),p.onComplete&&p.onComplete()},name:a,motionValue:i,element:f?void 0:d};VS(p)||Object.assign(b,OS(a,b)),b.duration&&(b.duration=Vt(b.duration)),b.repeatDelay&&(b.repeatDelay=Vt(b.repeatDelay)),b.from!==void 0&&(b.keyframes[0]=b.from);let v=!1;if((b.type===!1||b.duration===0&&!b.repeatDelay)&&(Xu(b),b.delay===0&&(v=!0)),(ra.instantAnimations||ra.skipAnimations||d!=null&&d.shouldSkipAnimations||p.skipAnimations)&&(v=!0,Xu(b),b.delay=0),b.allowFlatten=!p.type&&!p.ease,v&&!f&&i.get()!==void 0){const S=Ur(b.keyframes,p);if(S!==void 0){Be.update(()=>{b.onUpdate(S),b.onComplete()});return}}return p.isSync?new Dr(b):new AS(b)},_S=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function BS(a){const i=_S.exec(a);if(!i)return[,];const[,o,l,d]=i;return[`--${o??l}`,d]}function Ix(a,i,o=1){const[l,d]=BS(a);if(!l)return;const f=window.getComputedStyle(i).getPropertyValue(l);if(f){const h=f.trim();return mx(h)?parseFloat(h):h}return pd(d)?Ix(d,i,o+1):d}function sp(a){const i=[{},{}];return a==null||a.values.forEach((o,l)=>{i[0][l]=o.get(),i[1][l]=o.getVelocity()}),i}function wd(a,i,o,l){if(typeof i=="function"){const[d,f]=sp(l);i=i(o!==void 0?o:a.custom,d,f)}if(typeof i=="string"&&(i=a.variants&&a.variants[i]),typeof i=="function"){const[d,f]=sp(l);i=i(o!==void 0?o:a.custom,d,f)}return i}function La(a,i,o){const l=a.getProps();return wd(l,i,o!==void 0?o:l.custom,a)}const eg=new Set(["width","height","top","left","right","bottom",..._s]),Ku=a=>Array.isArray(a);function LS(a,i,o){a.hasValue(i)?a.getValue(i).set(o):a.addValue(i,ks(o))}function US(a){return Ku(a)?a[a.length-1]||0:a}function HS(a,i){const o=La(a,i);let{transitionEnd:l={},transition:d={},...f}=o||{};f={...f,...l};for(const h in f){const p=US(f[h]);LS(a,h,p)}}const ft=a=>!!(a&&a.getVelocity);function qS(a){return!!(ft(a)&&a.add)}function Qu(a,i){const o=a.getValue("willChange");if(qS(o))return o.add(i);if(!o&&ra.WillChange){const l=new ra.WillChange("auto");a.addValue("willChange",l),l.add(i)}}function Td(a){return a.replace(/([A-Z])/g,i=>`-${i.toLowerCase()}`)}const GS="framerAppearId",tg="data-"+Td(GS);function ng(a){return a.props[tg]}function YS({protectedKeys:a,needsAnimating:i},o){const l=a.hasOwnProperty(o)&&i[o]!==!0;return i[o]=!1,l}function ag(a,i,{delay:o=0,transitionOverride:l,type:d}={}){let{transition:f,transitionEnd:h,...p}=i;const g=a.getDefaultTransition();f=f?Wx(f,g):g;const x=f==null?void 0:f.reduceMotion,b=f==null?void 0:f.skipAnimations;l&&(f=l);const v=[],S=d&&a.animationState&&a.animationState.getState()[d],T=f==null?void 0:f.path;T&&T.animateVisualElement(a,p,f,o,v);for(const C in p){const O=a.getValue(C,a.latestValues[C]??null),B=p[C];if(B===void 0||S&&YS(S,C))continue;const U={delay:o,...jd(f||{},C)};b&&(U.skipAnimations=!0);const X=O.get();if(X!==void 0&&!O.isAnimating()&&!Array.isArray(B)&&B===X&&!U.velocity){Be.update(()=>O.set(B));continue}let G=!1;if(window.MotionHandoffAnimation){const J=ng(a);if(J){const Z=window.MotionHandoffAnimation(J,C,Be);Z!==null&&(U.startTime=Z,G=!0)}}Qu(a,C);const L=x??a.shouldReduceMotion;O.start(Nd(C,O,B,L&&eg.has(C)?{type:!1}:U,a,G));const Q=O.animation;Q&&v.push(Q)}if(h){const C=()=>Be.update(()=>{h&&HS(a,h)});v.length?Promise.all(v).then(C):C()}return v}function Zu(a,i,o={}){var g;const l=La(a,i,o.type==="exit"?(g=a.presenceContext)==null?void 0:g.custom:void 0);let{transition:d=a.getDefaultTransition()||{}}=l||{};o.transitionOverride&&(d=o.transitionOverride);const f=l?()=>Promise.all(ag(a,l,o)):()=>Promise.resolve(),h=a.variantChildren&&a.variantChildren.size?(x=0)=>{const{delayChildren:b=0,staggerChildren:v,staggerDirection:S}=d;return XS(a,i,x,b,v,S,o)}:()=>Promise.resolve(),{when:p}=d;if(p){const[x,b]=p==="beforeChildren"?[f,h]:[h,f];return x().then(()=>b())}else return Promise.all([f(),h(o.delay)])}function XS(a,i,o=0,l=0,d=0,f=1,h){const p=[];for(const g of a.variantChildren)g.notify("AnimationStart",i),p.push(Zu(g,i,{...h,delay:o+(typeof l=="function"?0:l)+$x(a.variantChildren,g,l,d,f)}).then(()=>g.notify("AnimationComplete",i)));return Promise.all(p)}function KS(a,i,o={}){a.notify("AnimationStart",i);let l;if(Array.isArray(i)){const d=i.map(f=>Zu(a,f,o));l=Promise.all(d)}else if(typeof i=="string")l=Zu(a,i,o);else{const d=typeof i=="function"?La(a,i,o.custom):i;l=Promise.all(ag(a,d,o))}return l.then(()=>{a.notify("AnimationComplete",i)})}const QS={test:a=>a==="auto",parse:a=>a},sg=a=>i=>i.test(a),ig=[Vs,se,un,zn,y2,g2,QS],ip=a=>ig.find(sg(a));function ZS(a){return typeof a=="number"?a===0:a!==null?a==="none"||a==="0"||xx(a):!0}const PS=new Set(["brightness","contrast","saturate","opacity"]);function JS(a){const[i,o]=a.slice(0,-1).split("(");if(i==="drop-shadow")return a;const[l]=o.match(xd)||[];if(!l)return a;const d=o.replace(l,"");let f=PS.has(i)?1:0;return l!==o&&(f*=100),i+"("+f+d+")"}const FS=/\b([a-z-]*)\(.*?\)/gu,Pu={...en,getAnimatableNone:a=>{const i=a.match(FS);return i?i.map(JS).join(" "):a}},Ju={...en,getAnimatableNone:a=>{const i=en.parse(a);return en.createTransformer(a)(i.map(l=>typeof l=="number"?0:typeof l=="object"?{...l,alpha:1}:l))}},lp={...Vs,transform:Math.round},$S={rotate:zn,pathRotation:zn,rotateX:zn,rotateY:zn,rotateZ:zn,scale:hr,scaleX:hr,scaleY:hr,scaleZ:hr,skew:zn,skewX:zn,skewY:zn,distance:se,translateX:se,translateY:se,translateZ:se,x:se,y:se,z:se,perspective:se,transformPerspective:se,opacity:Ui,originX:Q0,originY:Q0,originZ:se},Rr={borderWidth:se,borderTopWidth:se,borderRightWidth:se,borderBottomWidth:se,borderLeftWidth:se,borderRadius:se,borderTopLeftRadius:se,borderTopRightRadius:se,borderBottomRightRadius:se,borderBottomLeftRadius:se,width:se,maxWidth:se,height:se,maxHeight:se,top:se,right:se,bottom:se,left:se,inset:se,insetBlock:se,insetBlockStart:se,insetBlockEnd:se,insetInline:se,insetInlineStart:se,insetInlineEnd:se,padding:se,paddingTop:se,paddingRight:se,paddingBottom:se,paddingLeft:se,paddingBlock:se,paddingBlockStart:se,paddingBlockEnd:se,paddingInline:se,paddingInlineStart:se,paddingInlineEnd:se,margin:se,marginTop:se,marginRight:se,marginBottom:se,marginLeft:se,marginBlock:se,marginBlockStart:se,marginBlockEnd:se,marginInline:se,marginInlineStart:se,marginInlineEnd:se,fontSize:se,backgroundPositionX:se,backgroundPositionY:se,...$S,zIndex:lp,fillOpacity:Ui,strokeOpacity:Ui,numOctaves:lp},WS={...Rr,color:We,backgroundColor:We,outlineColor:We,fill:We,stroke:We,borderColor:We,borderTopColor:We,borderRightColor:We,borderBottomColor:We,borderLeftColor:We,filter:Pu,WebkitFilter:Pu,mask:Ju,WebkitMask:Ju},lg=a=>WS[a],IS=new Set([Pu,Ju]);function rg(a,i){let o=lg(a);return IS.has(o)||(o=en),o.getAnimatableNone?o.getAnimatableNone(i):void 0}const ej=new Set(["auto","none","0"]);function tj(a,i,o){let l=0,d;for(;l<a.length&&!d;){const f=a[l];typeof f=="string"&&!ej.has(f)&&Os(f).values.length&&(d=a[l]),l++}if(d&&o)for(const f of i)a[f]=rg(o,d)}class nj extends Sd{constructor(i,o,l,d,f){super(i,o,l,d,f,!0)}readKeyframes(){const{unresolvedKeyframes:i,element:o,name:l}=this;if(!o||!o.current)return;super.readKeyframes();for(let b=0;b<i.length;b++){let v=i[b];if(typeof v=="string"&&(v=v.trim(),pd(v))){const S=Ix(v,o.current);S!==void 0&&(i[b]=S),b===i.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!eg.has(l)||i.length!==2)return;const[d,f]=i,h=ip(d),p=ip(f),g=K0(d),x=K0(f);if(g!==x&&la[l]){this.needsMeasurement=!0;return}if(h!==p)if(ep(h)&&ep(p))for(let b=0;b<i.length;b++){const v=i[b];typeof v=="string"&&(i[b]=parseFloat(v))}else la[l]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:i,name:o}=this,l=[];for(let d=0;d<i.length;d++)(i[d]===null||ZS(i[d]))&&l.push(d);l.length&&tj(i,l,o)}measureInitialState(){const{element:i,unresolvedKeyframes:o,name:l}=this;if(!i||!i.current)return;l==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=la[l](i.measureViewportBox(),window.getComputedStyle(i.current)),o[0]=this.measuredOrigin;const d=o[o.length-1];d!==void 0&&i.getValue(l,d).jump(d,!1)}measureEndState(){var p;const{element:i,name:o,unresolvedKeyframes:l}=this;if(!i||!i.current)return;const d=i.getValue(o);d&&d.jump(this.measuredOrigin,!1);const f=l.length-1,h=l[f];l[f]=la[o](i.measureViewportBox(),window.getComputedStyle(i.current)),h!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=h),(p=this.removedTransforms)!=null&&p.length&&this.removedTransforms.forEach(([g,x])=>{i.getValue(g).set(x)}),this.resolveNoneKeyframes()}}function og(a,i,o){if(a==null)return[];if(a instanceof EventTarget)return[a];if(typeof a=="string"){let l=document;const d=(o==null?void 0:o[a])??l.querySelectorAll(a);return d?Array.from(d):[]}return Array.from(a).filter(l=>l!=null)}const Fu=(a,i)=>i&&typeof a=="number"?i.transform(a):a;function yr(a){return px(a)&&"offsetHeight"in a&&!("ownerSVGElement"in a)}const{schedule:Ad}=Ex(queueMicrotask,!1),It={x:!1,y:!1};function cg(){return It.x||It.y}function aj(a){return a==="x"||a==="y"?It[a]?null:(It[a]=!0,()=>{It[a]=!1}):It.x||It.y?null:(It.x=It.y=!0,()=>{It.x=It.y=!1})}function ug(a,i){const o=og(a),l=new AbortController,d={passive:!0,...i,signal:l.signal};return[o,d,()=>l.abort()]}function sj(a){return!(a.pointerType==="touch"||cg())}function ij(a,i,o={}){const[l,d,f]=ug(a,o);return l.forEach(h=>{let p=!1,g=!1,x;const b=()=>{h.removeEventListener("pointerleave",C)},v=B=>{x&&(x(B),x=void 0),b()},S=B=>{p=!1,window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",S),g&&(g=!1,v(B))},T=()=>{p=!0,window.addEventListener("pointerup",S,d),window.addEventListener("pointercancel",S,d)},C=B=>{if(B.pointerType!=="touch"){if(p){g=!0;return}v(B)}},O=B=>{if(!sj(B))return;g=!1;const U=i(h,B);typeof U=="function"&&(x=U,h.addEventListener("pointerleave",C,d))};h.addEventListener("pointerenter",O,d),h.addEventListener("pointerdown",T,d)}),f}const dg=(a,i)=>i?a===i?!0:dg(a,i.parentElement):!1,Md=a=>a.pointerType==="mouse"?typeof a.button!="number"||a.button<=0:a.isPrimary!==!1,lj=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function rj(a){return lj.has(a.tagName)||a.isContentEditable===!0}const oj=new Set(["INPUT","SELECT","TEXTAREA"]);function cj(a){return oj.has(a.tagName)||a.isContentEditable===!0}const br=new WeakSet;function rp(a){return i=>{i.key==="Enter"&&a(i)}}function gu(a,i){a.dispatchEvent(new PointerEvent("pointer"+i,{isPrimary:!0,bubbles:!0}))}const uj=(a,i)=>{const o=a.currentTarget;if(!o)return;const l=rp(()=>{if(br.has(o))return;gu(o,"down");const d=rp(()=>{gu(o,"up")}),f=()=>gu(o,"cancel");o.addEventListener("keyup",d,i),o.addEventListener("blur",f,i)});o.addEventListener("keydown",l,i),o.addEventListener("blur",()=>o.removeEventListener("keydown",l),i)};function op(a){return Md(a)&&!cg()}const cp=new WeakSet;function dj(a,i,o={}){const[l,d,f]=ug(a,o),h=p=>{const g=p.currentTarget;if(!op(p)||cp.has(p))return;br.add(g),o.stopPropagation&&cp.add(p);const x=i(g,p),b=(T,C)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",S),br.has(g)&&br.delete(g),op(T)&&typeof x=="function"&&x(T,{success:C})},v=T=>{b(T,g===window||g===document||o.useGlobalTarget||dg(g,T.target))},S=T=>{b(T,!1)};window.addEventListener("pointerup",v,d),window.addEventListener("pointercancel",S,d)};return l.forEach(p=>{(o.useGlobalTarget?window:p).addEventListener("pointerdown",h,d),yr(p)&&(p.addEventListener("focus",x=>uj(x,d)),!rj(p)&&!p.hasAttribute("tabindex")&&(p.tabIndex=0))}),f}function Cd(a){return px(a)&&"ownerSVGElement"in a}const vr=new WeakMap;let ia;const fg=(a,i,o)=>(l,d)=>d&&d[0]?d[0][a+"Size"]:Cd(l)&&"getBBox"in l?l.getBBox()[i]:l[o],fj=fg("inline","width","offsetWidth"),hj=fg("block","height","offsetHeight");function mj({target:a,borderBoxSize:i}){var o;(o=vr.get(a))==null||o.forEach(l=>{l(a,{get width(){return fj(a,i)},get height(){return hj(a,i)}})})}function pj(a){a.forEach(mj)}function xj(){typeof ResizeObserver>"u"||(ia=new ResizeObserver(pj))}function gj(a,i){ia||xj();const o=og(a);return o.forEach(l=>{let d=vr.get(l);d||(d=new Set,vr.set(l,d)),d.add(i),ia==null||ia.observe(l)}),()=>{o.forEach(l=>{const d=vr.get(l);d==null||d.delete(i),d!=null&&d.size||ia==null||ia.unobserve(l)})}}const Sr=new Set;let Rs;function yj(){Rs=()=>{const a={get width(){return window.innerWidth},get height(){return window.innerHeight}};Sr.forEach(i=>i(a))},window.addEventListener("resize",Rs)}function bj(a){return Sr.add(a),Rs||yj(),()=>{Sr.delete(a),!Sr.size&&typeof Rs=="function"&&(window.removeEventListener("resize",Rs),Rs=void 0)}}function up(a,i){return typeof a=="function"?bj(a):gj(a,i)}function vj(a){return Cd(a)&&a.tagName==="svg"}const Sj=[...ig,We,en],jj=a=>Sj.find(sg(a)),dp=()=>({translate:0,scale:1,origin:0,originPoint:0}),zs=()=>({x:dp(),y:dp()}),fp=()=>({min:0,max:0}),et=()=>({x:fp(),y:fp()}),Nj=new WeakMap;function Hr(a){return a!==null&&typeof a=="object"&&typeof a.start=="function"}function Hi(a){return typeof a=="string"||Array.isArray(a)}const Ed=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Dd=["initial",...Ed];function qr(a){return Hr(a.animate)||Dd.some(i=>Hi(a[i]))}function hg(a){return!!(qr(a)||a.variants)}function wj(a,i,o){for(const l in i){const d=i[l],f=o[l];if(ft(d))a.addValue(l,d);else if(ft(f))a.addValue(l,ks(d,{owner:a}));else if(f!==d)if(a.hasValue(l)){const h=a.getValue(l);h.liveStyle===!0?h.jump(d):h.hasAnimated||h.set(d)}else{const h=a.getStaticValue(l);a.addValue(l,ks(h!==void 0?h:d,{owner:a}))}}for(const l in o)i[l]===void 0&&a.removeValue(l);return i}const $u={current:null},mg={current:!1},Tj=typeof window<"u";function Aj(){if(mg.current=!0,!!Tj)if(window.matchMedia){const a=window.matchMedia("(prefers-reduced-motion)"),i=()=>$u.current=a.matches;a.addEventListener("change",i),i()}else $u.current=!1}const hp=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let zr={};function pg(a){zr=a}function Mj(){return zr}class Cj{scrapeMotionValuesFromProps(i,o,l){return{}}constructor({parent:i,props:o,presenceContext:l,reducedMotionConfig:d,skipAnimations:f,blockInitialAnimation:h,visualState:p},g={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Sd,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const T=yt.now();this.renderScheduledAt<T&&(this.renderScheduledAt=T,Be.render(this.render,!1,!0))};const{latestValues:x,renderState:b}=p;this.latestValues=x,this.baseTarget={...x},this.initialValues=o.initial?{...x}:{},this.renderState=b,this.parent=i,this.props=o,this.presenceContext=l,this.depth=i?i.depth+1:0,this.reducedMotionConfig=d,this.skipAnimationsConfig=f,this.options=g,this.blockInitialAnimation=!!h,this.isControllingVariants=qr(o),this.isVariantNode=hg(o),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(i&&i.current);const{willChange:v,...S}=this.scrapeMotionValuesFromProps(o,{},this);for(const T in S){const C=S[T];x[T]!==void 0&&ft(C)&&C.set(x[T])}}mount(i){var o,l;if(this.hasBeenMounted)for(const d in this.initialValues)(o=this.values.get(d))==null||o.jump(this.initialValues[d]),this.latestValues[d]=this.initialValues[d];this.current=i,Nj.set(i,this),this.projection&&!this.projection.instance&&this.projection.mount(i),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((d,f)=>this.bindToMotionValue(f,d)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(mg.current||Aj(),this.shouldReduceMotion=$u.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(l=this.parent)==null||l.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var i;this.projection&&this.projection.unmount(),oa(this.notifyUpdate),oa(this.render),this.valueSubscriptions.forEach(o=>o()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(i=this.parent)==null||i.removeChild(this);for(const o in this.events)this.events[o].clear();for(const o in this.features){const l=this.features[o];l&&(l.unmount(),l.isMounted=!1)}this.current=null}addChild(i){this.children.add(i),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(i)}removeChild(i){this.children.delete(i),this.enteringChildren&&this.enteringChildren.delete(i)}bindToMotionValue(i,o){if(this.valueSubscriptions.has(i)&&this.valueSubscriptions.get(i)(),o.accelerate&&Fx.has(i)&&this.current instanceof HTMLElement){const{factory:h,keyframes:p,times:g,ease:x,duration:b}=o.accelerate,v=new Px({element:this.current,name:i,keyframes:p,times:g,ease:x,duration:Vt(b)}),S=h(v);this.valueSubscriptions.set(i,()=>{S(),v.cancel()});return}const l=Bs.has(i);l&&this.onBindTransform&&this.onBindTransform();const d=o.on("change",h=>{this.latestValues[i]=h,this.props.onUpdate&&Be.preRender(this.notifyUpdate),l&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let f;typeof window<"u"&&window.MotionCheckAppearSync&&(f=window.MotionCheckAppearSync(this,i,o)),this.valueSubscriptions.set(i,()=>{d(),f&&f()})}sortNodePosition(i){return!this.current||!this.sortInstanceNodePosition||this.type!==i.type?0:this.sortInstanceNodePosition(this.current,i.current)}updateFeatures(){let i="animation";for(i in zr){const o=zr[i];if(!o)continue;const{isEnabled:l,Feature:d}=o;if(!this.features[i]&&d&&l(this.props)&&(this.features[i]=new d(this)),this.features[i]){const f=this.features[i];f.isMounted?f.update():(f.mount(),f.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):et()}getStaticValue(i){return this.latestValues[i]}setStaticValue(i,o){this.latestValues[i]=o}update(i,o){(i.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=i,this.prevPresenceContext=this.presenceContext,this.presenceContext=o;for(let l=0;l<hp.length;l++){const d=hp[l];this.propEventSubscriptions[d]&&(this.propEventSubscriptions[d](),delete this.propEventSubscriptions[d]);const f="on"+d,h=i[f];h&&(this.propEventSubscriptions[d]=this.on(d,h))}this.prevMotionValues=wj(this,this.scrapeMotionValuesFromProps(i,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(i){return this.props.variants?this.props.variants[i]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(i){const o=this.getClosestVariantNode();if(o)return o.variantChildren&&o.variantChildren.add(i),()=>o.variantChildren.delete(i)}addValue(i,o){const l=this.values.get(i);o!==l&&(l&&this.removeValue(i),this.bindToMotionValue(i,o),this.values.set(i,o),this.latestValues[i]=o.get())}removeValue(i){this.values.delete(i);const o=this.valueSubscriptions.get(i);o&&(o(),this.valueSubscriptions.delete(i)),delete this.latestValues[i],this.removeValueFromRenderState(i,this.renderState)}hasValue(i){return this.values.has(i)}getValue(i,o){if(this.props.values&&this.props.values[i])return this.props.values[i];let l=this.values.get(i);return l===void 0&&o!==void 0&&(l=ks(o===null?void 0:o,{owner:this}),this.addValue(i,l)),l}readValue(i,o){let l=this.latestValues[i]!==void 0||!this.current?this.latestValues[i]:this.getBaseTargetFromProps(this.props,i)??this.readValueFromInstance(this.current,i,this.options);return l!=null&&(typeof l=="string"&&(mx(l)||xx(l))?l=parseFloat(l):!jj(l)&&en.test(o)&&(l=rg(i,o)),this.setBaseTarget(i,ft(l)?l.get():l)),ft(l)?l.get():l}setBaseTarget(i,o){this.baseTarget[i]=o}getBaseTarget(i){var f;const{initial:o}=this.props;let l;if(typeof o=="string"||typeof o=="object"){const h=wd(this.props,o,(f=this.presenceContext)==null?void 0:f.custom);h&&(l=h[i])}if(o&&l!==void 0)return l;const d=this.getBaseTargetFromProps(this.props,i);return d!==void 0&&!ft(d)?d:this.initialValues[i]!==void 0&&l===void 0?void 0:this.baseTarget[i]}on(i,o){return this.events[i]||(this.events[i]=new fd),this.events[i].add(o)}notify(i,...o){this.events[i]&&this.events[i].notify(...o)}scheduleRenderMicrotask(){Ad.render(this.render)}}class xg extends Cj{constructor(){super(...arguments),this.KeyframeResolver=nj}sortInstanceNodePosition(i,o){return i.compareDocumentPosition(o)&2?1:-1}getBaseTargetFromProps(i,o){const l=i.style;return l?l[o]:void 0}removeValueFromRenderState(i,{vars:o,style:l}){delete o[i],delete l[i]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:i}=this.props;ft(i)&&(this.childSubscription=i.on("change",o=>{this.current&&(this.current.textContent=`${o}`)}))}}class ca{constructor(i){this.isMounted=!1,this.node=i}update(){}}function gg({top:a,left:i,right:o,bottom:l}){return{x:{min:i,max:o},y:{min:a,max:l}}}function Ej({x:a,y:i}){return{top:i.min,right:a.max,bottom:i.max,left:a.min}}function Dj(a,i){if(!i)return a;const o=i({x:a.left,y:a.top}),l=i({x:a.right,y:a.bottom});return{top:o.y,left:o.x,bottom:l.y,right:l.x}}function yu(a){return a===void 0||a===1}function Wu({scale:a,scaleX:i,scaleY:o}){return!yu(a)||!yu(i)||!yu(o)}function ka(a){return Wu(a)||yg(a)||a.z||a.rotate||a.rotateX||a.rotateY||a.skewX||a.skewY}function yg(a){return mp(a.x)||mp(a.y)}function mp(a){return a&&a!=="0%"}function Or(a,i,o){const l=a-o,d=i*l;return o+d}function pp(a,i,o,l,d){return d!==void 0&&(a=Or(a,d,l)),Or(a,o,l)+i}function Iu(a,i=0,o=1,l,d){a.min=pp(a.min,i,o,l,d),a.max=pp(a.max,i,o,l,d)}function bg(a,{x:i,y:o}){Iu(a.x,i.translate,i.scale,i.originPoint),Iu(a.y,o.translate,o.scale,o.originPoint)}const xp=.999999999999,gp=1.0000000000001;function Rj(a,i,o,l=!1){var p;const d=o.length;if(!d)return;i.x=i.y=1;let f,h;for(let g=0;g<d;g++){f=o[g],h=f.projectionDelta;const{visualElement:x}=f.options;x&&x.props.style&&x.props.style.display==="contents"||(l&&f.options.layoutScroll&&f.scroll&&f!==f.root&&(cn(a.x,-f.scroll.offset.x),cn(a.y,-f.scroll.offset.y)),h&&(i.x*=h.x.scale,i.y*=h.y.scale,bg(a,h)),l&&ka(f.latestValues)&&jr(a,f.latestValues,(p=f.layout)==null?void 0:p.layoutBox))}i.x<gp&&i.x>xp&&(i.x=1),i.y<gp&&i.y>xp&&(i.y=1)}function cn(a,i){a.min+=i,a.max+=i}function yp(a,i,o,l,d=.5){const f=_e(a.min,a.max,d);Iu(a,i,o,f,l)}function bp(a,i){return typeof a=="string"?parseFloat(a)/100*(i.max-i.min):a}function jr(a,i,o){const l=o??a;yp(a.x,bp(i.x,l.x),i.scaleX,i.scale,i.originX),yp(a.y,bp(i.y,l.y),i.scaleY,i.scale,i.originY)}function vg(a,i){return gg(Dj(a.getBoundingClientRect(),i))}function zj(a,i,o){const l=vg(a,o),{scroll:d}=i;return d&&(cn(l.x,d.offset.x),cn(l.y,d.offset.y)),l}const Oj={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},kj=_s.length;function Vj(a,i,o){let l="",d=!0;for(let h=0;h<kj;h++){const p=_s[h],g=a[p];if(g===void 0)continue;let x=!0;if(typeof g=="number")x=g===(p.startsWith("scale")?1:0);else{const b=parseFloat(g);x=p.startsWith("scale")?b===1:b===0}if(!x||o){const b=Fu(g,Rr[p]);if(!x){d=!1;const v=Oj[p]||p;l+=`${v}(${b}) `}o&&(i[p]=b)}}const f=a.pathRotation;return f&&(d=!1,l+=`rotate(${Fu(f,Rr.pathRotation)}) `),l=l.trim(),o?l=o(i,d?"":l):d&&(l="none"),l}function Rd(a,i,o){const{style:l,vars:d,transformOrigin:f}=a;let h=!1,p=!1;for(const g in i){const x=i[g];if(Bs.has(g)){h=!0;continue}else if(Rx(g)){d[g]=x;continue}else{const b=Fu(x,Rr[g]);g.startsWith("origin")?(p=!0,f[g]=b):l[g]=b}}if(i.transform||(h||o?l.transform=Vj(i,a.transform,o):l.transform&&(l.transform="none")),p){const{originX:g="50%",originY:x="50%",originZ:b=0}=f;l.transformOrigin=`${g} ${x} ${b}`}}function Sg(a,{style:i,vars:o},l,d){const f=a.style;let h;for(h in i)f[h]=i[h];d==null||d.applyProjectionStyles(f,l);for(h in o)f.setProperty(h,o[h])}function vp(a,i){return i.max===i.min?0:a/(i.max-i.min)*100}const zi={correct:(a,i)=>{if(!i.target)return a;if(typeof a=="string")if(se.test(a))a=parseFloat(a);else return a;const o=vp(a,i.target.x),l=vp(a,i.target.y);return`${o}% ${l}%`}},_j={correct:(a,{treeScale:i,projectionDelta:o})=>{const l=a,d=en.parse(a);if(d.length>5)return l;const f=en.createTransformer(a),h=typeof d[0]!="number"?1:0,p=o.x.scale*i.x,g=o.y.scale*i.y;d[0+h]/=p,d[1+h]/=g;const x=_e(p,g,.5);return typeof d[2+h]=="number"&&(d[2+h]/=x),typeof d[3+h]=="number"&&(d[3+h]/=x),f(d)}},ed={borderRadius:{...zi,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:zi,borderTopRightRadius:zi,borderBottomLeftRadius:zi,borderBottomRightRadius:zi,boxShadow:_j};function jg(a,{layout:i,layoutId:o}){return Bs.has(a)||a.startsWith("origin")||(i||o!==void 0)&&(!!ed[a]||a==="opacity")}function zd(a,i,o){var h;const l=a.style,d=i==null?void 0:i.style,f={};if(!l)return f;for(const p in l)(ft(l[p])||d&&ft(d[p])||jg(p,a)||((h=o==null?void 0:o.getValue(p))==null?void 0:h.liveStyle)!==void 0)&&(f[p]=l[p]);return f}function Bj(a){return window.getComputedStyle(a)}class Lj extends xg{constructor(){super(...arguments),this.type="html",this.renderInstance=Sg}readValueFromInstance(i,o){var l;if(Bs.has(o))return(l=this.projection)!=null&&l.isProjecting?Uu(o):sS(i,o);{const d=Bj(i),f=(Rx(o)?d.getPropertyValue(o):d[o])||0;return typeof f=="string"?f.trim():f}}measureInstanceViewportBox(i,{transformPagePoint:o}){return vg(i,o)}build(i,o,l){Rd(i,o,l.transformTemplate)}scrapeMotionValuesFromProps(i,o,l){return zd(i,o,l)}}const Uj={offset:"stroke-dashoffset",array:"stroke-dasharray"},Hj={offset:"strokeDashoffset",array:"strokeDasharray"};function qj(a,i,o=1,l=0,d=!0){a.pathLength=1;const f=d?Uj:Hj;a[f.offset]=`${-l}`,a[f.array]=`${i} ${o}`}const Gj=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Ng(a,{attrX:i,attrY:o,attrScale:l,pathLength:d,pathSpacing:f=1,pathOffset:h=0,...p},g,x,b){if(Rd(a,p,x),g){a.style.viewBox&&(a.attrs.viewBox=a.style.viewBox);return}a.attrs=a.style,a.style={};const{attrs:v,style:S}=a;v.transform&&(S.transform=v.transform,delete v.transform),(S.transform||v.transformOrigin)&&(S.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),S.transform&&(S.transformBox=(b==null?void 0:b.transformBox)??"fill-box",delete v.transformBox);for(const T of Gj)v[T]!==void 0&&(S[T]=v[T],delete v[T]);i!==void 0&&(v.x=i),o!==void 0&&(v.y=o),l!==void 0&&(v.scale=l),d!==void 0&&qj(v,d,f,h,!1)}const wg=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),Tg=a=>typeof a=="string"&&a.toLowerCase()==="svg";function Yj(a,i,o,l){Sg(a,i,void 0,l);for(const d in i.attrs)a.setAttribute(wg.has(d)?d:Td(d),i.attrs[d])}function Ag(a,i,o){const l=zd(a,i,o);for(const d in a)if(ft(a[d])||ft(i[d])){const f=_s.indexOf(d)!==-1?"attr"+d.charAt(0).toUpperCase()+d.substring(1):d;l[f]=a[d]}return l}class Xj extends xg{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=et}getBaseTargetFromProps(i,o){return i[o]}readValueFromInstance(i,o){if(Bs.has(o)){const l=lg(o);return l&&l.default||0}return o=wg.has(o)?o:Td(o),i.getAttribute(o)}scrapeMotionValuesFromProps(i,o,l){return Ag(i,o,l)}build(i,o,l){Ng(i,o,this.isSVGTag,l.transformTemplate,l.style)}renderInstance(i,o,l,d){Yj(i,o,l,d)}mount(i){this.isSVGTag=Tg(i.tagName),super.mount(i)}}const Kj=Dd.length;function Mg(a){if(!a)return;if(!a.isControllingVariants){const o=a.parent?Mg(a.parent)||{}:{};return a.props.initial!==void 0&&(o.initial=a.props.initial),o}const i={};for(let o=0;o<Kj;o++){const l=Dd[o],d=a.props[l];(Hi(d)||d===!1)&&(i[l]=d)}return i}function Cg(a,i){if(!Array.isArray(i))return!1;const o=i.length;if(o!==a.length)return!1;for(let l=0;l<o;l++)if(i[l]!==a[l])return!1;return!0}const Qj=[...Ed].reverse(),Zj=Ed.length;function Pj(a){return i=>Promise.all(i.map(({animation:o,options:l})=>KS(a,o,l)))}function Jj(a){let i=Pj(a),o=Sp(),l=!0,d=!1;const f=x=>(b,v)=>{var T;const S=La(a,v,x==="exit"?(T=a.presenceContext)==null?void 0:T.custom:void 0);if(S){const{transition:C,transitionEnd:O,...B}=S;b={...b,...B,...O}}return b};function h(x){i=x(a)}function p(x){const{props:b}=a,v=Mg(a.parent)||{},S=[],T=new Set;let C={},O=1/0;for(let U=0;U<Zj;U++){const X=Qj[U],G=o[X],L=b[X]!==void 0?b[X]:v[X],Q=Hi(L),J=X===x?G.isActive:null;J===!1&&(O=U);let Z=L===v[X]&&L!==b[X]&&Q;if(Z&&(l||d)&&a.manuallyAnimateOnMount&&(Z=!1),G.protectedKeys={...C},!G.isActive&&J===null||!L&&!G.prevProp||Hr(L)||typeof L=="boolean")continue;if(X==="exit"&&G.isActive&&J!==!0){G.prevResolvedValues&&(C={...C,...G.prevResolvedValues});continue}const W=Fj(G.prevProp,L);let ne=W||X===x&&G.isActive&&!Z&&Q||U>O&&Q,k=!1;const re=Array.isArray(L)?L:[L];let P=re.reduce(f(X),{});J===!1&&(P={});const{prevResolvedValues:Ne={}}=G,de={...Ne,...P},Me=I=>{ne=!0,T.has(I)&&(k=!0,T.delete(I)),G.needsAnimating[I]=!0;const oe=a.getValue(I);oe&&(oe.liveStyle=!1)};for(const I in de){const oe=P[I],K=Ne[I];if(C.hasOwnProperty(I))continue;let j=!1;Ku(oe)&&Ku(K)?j=!Cg(oe,K)||W:j=oe!==K,j?oe!=null?Me(I):T.add(I):oe!==void 0&&T.has(I)?Me(I):G.protectedKeys[I]=!0}G.prevProp=L,G.prevResolvedValues=P,G.isActive&&(C={...C,...P}),(l||d)&&a.blockInitialAnimation&&(ne=!1);const R=Z&&W;ne&&(!R||k)&&S.push(...re.map(I=>{const oe={type:X};if(typeof I=="string"&&(l||d)&&!R&&a.manuallyAnimateOnMount&&a.parent){const{parent:K}=a,j=La(K,I);if(K.enteringChildren&&j){const{delayChildren:_}=j.transition||{};oe.delay=$x(K.enteringChildren,a,_)}}return{animation:I,options:oe}}))}if(T.size){const U={};if(typeof b.initial!="boolean"){const X=La(a,Array.isArray(b.initial)?b.initial[0]:b.initial);X&&X.transition&&(U.transition=X.transition)}T.forEach(X=>{const G=a.getBaseTarget(X),L=a.getValue(X);L&&(L.liveStyle=!0),U[X]=G??null}),S.push({animation:U})}let B=!!S.length;return l&&(b.initial===!1||b.initial===b.animate)&&!a.manuallyAnimateOnMount&&(B=!1),l=!1,d=!1,B?i(S):Promise.resolve()}function g(x,b){var S;if(o[x].isActive===b)return Promise.resolve();(S=a.variantChildren)==null||S.forEach(T=>{var C;return(C=T.animationState)==null?void 0:C.setActive(x,b)}),o[x].isActive=b;const v=p(x);for(const T in o)o[T].protectedKeys={};return v}return{animateChanges:p,setActive:g,setAnimateFunction:h,getState:()=>o,reset:()=>{o=Sp(),d=!0}}}function Fj(a,i){return typeof i=="string"?i!==a:Array.isArray(i)?!Cg(i,a):!1}function Oa(a=!1){return{isActive:a,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Sp(){return{animate:Oa(!0),whileInView:Oa(),whileHover:Oa(),whileTap:Oa(),whileDrag:Oa(),whileFocus:Oa(),exit:Oa()}}function td(a,i){a.min=i.min,a.max=i.max}function Wt(a,i){td(a.x,i.x),td(a.y,i.y)}function jp(a,i){a.translate=i.translate,a.scale=i.scale,a.originPoint=i.originPoint,a.origin=i.origin}const Eg=1e-4,$j=1-Eg,Wj=1+Eg,Dg=.01,Ij=0-Dg,e5=0+Dg;function bt(a){return a.max-a.min}function t5(a,i,o){return Math.abs(a-i)<=o}function Np(a,i,o,l=.5){a.origin=l,a.originPoint=_e(i.min,i.max,a.origin),a.scale=bt(o)/bt(i),a.translate=_e(o.min,o.max,a.origin)-a.originPoint,(a.scale>=$j&&a.scale<=Wj||isNaN(a.scale))&&(a.scale=1),(a.translate>=Ij&&a.translate<=e5||isNaN(a.translate))&&(a.translate=0)}function _i(a,i,o,l){Np(a.x,i.x,o.x,l?l.originX:void 0),Np(a.y,i.y,o.y,l?l.originY:void 0)}function wp(a,i,o,l=0){const d=l?_e(o.min,o.max,l):o.min;a.min=d+i.min,a.max=a.min+bt(i)}function n5(a,i,o,l){wp(a.x,i.x,o.x,l==null?void 0:l.x),wp(a.y,i.y,o.y,l==null?void 0:l.y)}function Tp(a,i,o,l=0){const d=l?_e(o.min,o.max,l):o.min;a.min=i.min-d,a.max=a.min+bt(i)}function kr(a,i,o,l){Tp(a.x,i.x,o.x,l==null?void 0:l.x),Tp(a.y,i.y,o.y,l==null?void 0:l.y)}function Ap(a,i,o,l,d){return a-=i,a=Or(a,1/o,l),d!==void 0&&(a=Or(a,1/d,l)),a}function a5(a,i=0,o=1,l=.5,d,f=a,h=a){if(un.test(i)&&(i=parseFloat(i),i=_e(h.min,h.max,i/100)-h.min),typeof i!="number")return;let p=_e(f.min,f.max,l);a===f&&(p-=i),a.min=Ap(a.min,i,o,p,d),a.max=Ap(a.max,i,o,p,d)}function Mp(a,i,[o,l,d],f,h){a5(a,i[o],i[l],i[d],i.scale,f,h)}const s5=["x","scaleX","originX"],i5=["y","scaleY","originY"];function Cp(a,i,o,l){Mp(a.x,i,s5,o?o.x:void 0,l?l.x:void 0),Mp(a.y,i,i5,o?o.y:void 0,l?l.y:void 0)}function Ep(a){return a.translate===0&&a.scale===1}function Rg(a){return Ep(a.x)&&Ep(a.y)}function Dp(a,i){return a.min===i.min&&a.max===i.max}function l5(a,i){return Dp(a.x,i.x)&&Dp(a.y,i.y)}function Rp(a,i){return Math.round(a.min)===Math.round(i.min)&&Math.round(a.max)===Math.round(i.max)}function zg(a,i){return Rp(a.x,i.x)&&Rp(a.y,i.y)}function zp(a){return bt(a.x)/bt(a.y)}function Op(a,i){return a.translate===i.translate&&a.scale===i.scale&&a.originPoint===i.originPoint}function on(a){return[a("x"),a("y")]}function r5(a,i,o){let l="";const d=a.x.translate/i.x,f=a.y.translate/i.y,h=(o==null?void 0:o.z)||0;if((d||f||h)&&(l=`translate3d(${d}px, ${f}px, ${h}px) `),(i.x!==1||i.y!==1)&&(l+=`scale(${1/i.x}, ${1/i.y}) `),o){const{transformPerspective:x,rotate:b,pathRotation:v,rotateX:S,rotateY:T,skewX:C,skewY:O}=o;x&&(l=`perspective(${x}px) ${l}`),b&&(l+=`rotate(${b}deg) `),v&&(l+=`rotate(${v}deg) `),S&&(l+=`rotateX(${S}deg) `),T&&(l+=`rotateY(${T}deg) `),C&&(l+=`skewX(${C}deg) `),O&&(l+=`skewY(${O}deg) `)}const p=a.x.scale*i.x,g=a.y.scale*i.y;return(p!==1||g!==1)&&(l+=`scale(${p}, ${g})`),l||"none"}const Og=["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"],o5=Og.length,kp=a=>typeof a=="string"?parseFloat(a):a,Vp=a=>typeof a=="number"||se.test(a);function c5(a,i,o,l,d,f){d?(a.opacity=_e(0,o.opacity??1,u5(l)),a.opacityExit=_e(i.opacity??1,0,d5(l))):f&&(a.opacity=_e(i.opacity??1,o.opacity??1,l));for(let h=0;h<o5;h++){const p=Og[h];let g=_p(i,p),x=_p(o,p);if(g===void 0&&x===void 0)continue;g||(g=0),x||(x=0),g===0||x===0||Vp(g)===Vp(x)?(a[p]=Math.max(_e(kp(g),kp(x),l),0),(un.test(x)||un.test(g))&&(a[p]+="%")):a[p]=x}(i.rotate||o.rotate)&&(a.rotate=_e(i.rotate||0,o.rotate||0,l))}function _p(a,i){return a[i]!==void 0?a[i]:a.borderRadius}const u5=kg(0,.5,Tx),d5=kg(.5,.95,Pt);function kg(a,i,o){return l=>l<a?0:l>i?1:o(Li(a,i,l))}function f5(a,i,o){const l=ft(a)?a:ks(a);return l.start(Nd("",l,i,o)),l.animation}function qi(a,i,o,l={passive:!0}){return a.addEventListener(i,o,l),()=>a.removeEventListener(i,o)}const h5=(a,i)=>a.depth-i.depth;class m5{constructor(){this.children=[],this.isDirty=!1}add(i){ud(this.children,i),this.isDirty=!0}remove(i){Ar(this.children,i),this.isDirty=!0}forEach(i){this.isDirty&&this.children.sort(h5),this.isDirty=!1,this.children.forEach(i)}}function p5(a,i){const o=yt.now(),l=({timestamp:d})=>{const f=d-o;f>=i&&(oa(l),a(f-i))};return Be.setup(l,!0),()=>oa(l)}function Nr(a){return ft(a)?a.get():a}class x5{constructor(){this.members=[]}add(i){ud(this.members,i);for(let o=this.members.length-1;o>=0;o--){const l=this.members[o];if(l===i||l===this.lead||l===this.prevLead)continue;const d=l.instance;(!d||d.isConnected===!1)&&!l.snapshot&&(Ar(this.members,l),l.unmount())}i.scheduleRender()}remove(i){if(Ar(this.members,i),i===this.prevLead&&(this.prevLead=void 0),i===this.lead){const o=this.members[this.members.length-1];o&&this.promote(o)}}relegate(i){var o;for(let l=this.members.indexOf(i)-1;l>=0;l--){const d=this.members[l];if(d.isPresent!==!1&&((o=d.instance)==null?void 0:o.isConnected)!==!1)return this.promote(d),!0}return!1}promote(i,o){var d;const l=this.lead;if(i!==l&&(this.prevLead=l,this.lead=i,i.show(),l)){l.updateSnapshot(),i.scheduleRender();const{layoutDependency:f}=l.options,{layoutDependency:h}=i.options;(f===void 0||f!==h)&&(i.resumeFrom=l,o&&(l.preserveOpacity=!0),l.snapshot&&(i.snapshot=l.snapshot,i.snapshot.latestValues=l.animationValues||l.latestValues),(d=i.root)!=null&&d.isUpdating&&(i.isLayoutDirty=!0)),i.options.crossfade===!1&&l.hide()}}exitAnimationComplete(){this.members.forEach(i=>{var o,l,d,f,h;(l=(o=i.options).onExitComplete)==null||l.call(o),(h=(d=i.resumingFrom)==null?void 0:(f=d.options).onExitComplete)==null||h.call(f)})}scheduleRender(){this.members.forEach(i=>i.instance&&i.scheduleRender(!1))}removeLeadSnapshot(){var i;(i=this.lead)!=null&&i.snapshot&&(this.lead.snapshot=void 0)}}const wr={hasAnimatedSinceResize:!0,hasEverUpdated:!1},bu=["","X","Y","Z"],g5=1e3;let y5=0;function vu(a,i,o,l){const{latestValues:d}=i;d[a]&&(o[a]=d[a],i.setStaticValue(a,0),l&&(l[a]=0))}function Vg(a){if(a.hasCheckedOptimisedAppear=!0,a.root===a)return;const{visualElement:i}=a.options;if(!i)return;const o=ng(i);if(window.MotionHasOptimisedAnimation(o,"transform")){const{layout:d,layoutId:f}=a.options;window.MotionCancelOptimisedAnimation(o,"transform",Be,!(d||f))}const{parent:l}=a;l&&!l.hasCheckedOptimisedAppear&&Vg(l)}function _g({attachResizeListener:a,defaultParent:i,measureScroll:o,checkIsScrollRoot:l,resetTransform:d}){return class{constructor(h={},p=i==null?void 0:i()){this.id=y5++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(S5),this.nodes.forEach(M5),this.nodes.forEach(C5),this.nodes.forEach(j5)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=h,this.root=p?p.root||p:this,this.path=p?[...p.path,p]:[],this.parent=p,this.depth=p?p.depth+1:0;for(let g=0;g<this.path.length;g++)this.path[g].shouldResetTransform=!0;this.root===this&&(this.nodes=new m5)}addEventListener(h,p){return this.eventHandlers.has(h)||this.eventHandlers.set(h,new fd),this.eventHandlers.get(h).add(p)}notifyListeners(h,...p){const g=this.eventHandlers.get(h);g&&g.notify(...p)}hasListeners(h){return this.eventHandlers.has(h)}mount(h){if(this.instance)return;this.isSVG=Cd(h)&&!vj(h),this.instance=h;const{layoutId:p,layout:g,visualElement:x}=this.options;if(x&&!x.current&&x.mount(h),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(g||p)&&(this.isLayoutDirty=!0),a){let b,v=0;const S=()=>this.root.updateBlockedByResize=!1;Be.read(()=>{v=window.innerWidth}),a(h,()=>{const T=window.innerWidth;T!==v&&(v=T,this.root.updateBlockedByResize=!0,b&&b(),b=p5(S,250),wr.hasAnimatedSinceResize&&(wr.hasAnimatedSinceResize=!1,this.nodes.forEach(Up)))})}p&&this.root.registerSharedNode(p,this),this.options.animate!==!1&&x&&(p||g)&&this.addEventListener("didUpdate",({delta:b,hasLayoutChanged:v,hasRelativeLayoutChanged:S,layout:T})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const C=this.options.transition||x.getDefaultTransition()||O5,{onLayoutAnimationStart:O,onLayoutAnimationComplete:B}=x.getProps(),U=!this.targetLayout||!zg(this.targetLayout,T),X=!v&&S;if(this.options.layoutRoot||this.resumeFrom||X||v&&(U||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const G={...jd(C,"layout"),onPlay:O,onComplete:B};(x.shouldReduceMotion||this.options.layoutRoot)&&(G.delay=0,G.type=!1),this.startAnimation(G),this.setAnimationOrigin(b,X,G.path)}else v||Up(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=T})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const h=this.getStack();h&&h.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),oa(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(E5),this.animationId++)}getTransformTemplate(){const{visualElement:h}=this.options;return h&&h.getProps().transformTemplate}willUpdate(h=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Vg(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let b=0;b<this.path.length;b++){const v=this.path[b];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:p,layout:g}=this.options;if(p===void 0&&!g)return;const x=this.getTransformTemplate();this.prevTransformTemplateValue=x?x(this.latestValues,""):void 0,this.updateSnapshot(),h&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const g=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),g&&this.nodes.forEach(w5),this.nodes.forEach(Bp);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Lp);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(T5),this.nodes.forEach(A5),this.nodes.forEach(b5),this.nodes.forEach(v5)):this.nodes.forEach(Lp),this.clearAllSnapshots();const p=yt.now();dt.delta=dn(0,1e3/60,p-dt.timestamp),dt.timestamp=p,dt.isProcessing=!0,du.update.process(dt),du.preRender.process(dt),du.render.process(dt),dt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Ad.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(N5),this.sharedNodes.forEach(D5)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Be.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Be.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!bt(this.snapshot.measuredBox.x)&&!bt(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let g=0;g<this.path.length;g++)this.path[g].updateScroll();const h=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=et()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:p}=this.options;p&&p.notify("LayoutMeasure",this.layout.layoutBox,h?h.layoutBox:void 0)}updateScroll(h="measure"){let p=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===h&&(p=!1),p&&this.instance){const g=l(this.instance);this.scroll={animationId:this.root.animationId,phase:h,isRoot:g,offset:o(this.instance),wasRoot:this.scroll?this.scroll.isRoot:g}}}resetTransform(){if(!d)return;const h=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,p=this.projectionDelta&&!Rg(this.projectionDelta),g=this.getTransformTemplate(),x=g?g(this.latestValues,""):void 0,b=x!==this.prevTransformTemplateValue;h&&this.instance&&(p||ka(this.latestValues)||b)&&(d(this.instance,x),this.shouldResetTransform=!1,this.scheduleRender())}measure(h=!0){const p=this.measurePageBox();let g=this.removeElementScroll(p);return h&&(g=this.removeTransform(g)),k5(g),{animationId:this.root.animationId,measuredBox:p,layoutBox:g,latestValues:{},source:this.id}}measurePageBox(){var x;const{visualElement:h}=this.options;if(!h)return et();const p=h.measureViewportBox();if(!(((x=this.scroll)==null?void 0:x.wasRoot)||this.path.some(V5))){const{scroll:b}=this.root;b&&(cn(p.x,b.offset.x),cn(p.y,b.offset.y))}return p}removeElementScroll(h){var g;const p=et();if(Wt(p,h),(g=this.scroll)!=null&&g.wasRoot)return p;for(let x=0;x<this.path.length;x++){const b=this.path[x],{scroll:v,options:S}=b;b!==this.root&&v&&S.layoutScroll&&(v.wasRoot&&Wt(p,h),cn(p.x,v.offset.x),cn(p.y,v.offset.y))}return p}applyTransform(h,p=!1,g){var b,v;const x=g||et();Wt(x,h);for(let S=0;S<this.path.length;S++){const T=this.path[S];!p&&T.options.layoutScroll&&T.scroll&&T!==T.root&&(cn(x.x,-T.scroll.offset.x),cn(x.y,-T.scroll.offset.y)),ka(T.latestValues)&&jr(x,T.latestValues,(b=T.layout)==null?void 0:b.layoutBox)}return ka(this.latestValues)&&jr(x,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),x}removeTransform(h){var g;const p=et();Wt(p,h);for(let x=0;x<this.path.length;x++){const b=this.path[x];if(!ka(b.latestValues))continue;let v;b.instance&&(Wu(b.latestValues)&&b.updateSnapshot(),v=et(),Wt(v,b.measurePageBox())),Cp(p,b.latestValues,(g=b.snapshot)==null?void 0:g.layoutBox,v)}return ka(this.latestValues)&&Cp(p,this.latestValues),p}setTargetDelta(h){this.targetDelta=h,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(h){this.options={...this.options,...h,crossfade:h.crossfade!==void 0?h.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==dt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(h=!1){var T;const p=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=p.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=p.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=p.isSharedProjectionDirty);const g=!!this.resumingFrom||this!==p;if(!(h||g&&this.isSharedProjectionDirty||this.isProjectionDirty||(T=this.parent)!=null&&T.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:b,layoutId:v}=this.options;if(!this.layout||!(b||v))return;this.resolvedRelativeTargetAt=dt.timestamp;const S=this.getClosestProjectingParent();S&&this.linkedParentVersion!==S.layoutVersion&&!S.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&S&&S.layout?this.createRelativeTarget(S,this.layout.layoutBox,S.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=et(),this.targetWithTransforms=et()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),n5(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Wt(this.target,this.layout.layoutBox),bg(this.target,this.targetDelta)):Wt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&S&&!!S.resumingFrom==!!this.resumingFrom&&!S.options.layoutScroll&&S.target&&this.animationProgress!==1?this.createRelativeTarget(S,this.target,S.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Wu(this.parent.latestValues)||yg(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(h,p,g){this.relativeParent=h,this.linkedParentVersion=h.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=et(),this.relativeTargetOrigin=et(),kr(this.relativeTargetOrigin,p,g,this.options.layoutAnchor||void 0),Wt(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var C;const h=this.getLead(),p=!!this.resumingFrom||this!==h;let g=!0;if((this.isProjectionDirty||(C=this.parent)!=null&&C.isProjectionDirty)&&(g=!1),p&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(g=!1),this.resolvedRelativeTargetAt===dt.timestamp&&(g=!1),g)return;const{layout:x,layoutId:b}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(x||b))return;Wt(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,S=this.treeScale.y;Rj(this.layoutCorrected,this.treeScale,this.path,p),h.layout&&!h.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(h.target=h.layout.layoutBox,h.targetWithTransforms=et());const{target:T}=h;if(!T){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(jp(this.prevProjectionDelta.x,this.projectionDelta.x),jp(this.prevProjectionDelta.y,this.projectionDelta.y)),_i(this.projectionDelta,this.layoutCorrected,T,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==S||!Op(this.projectionDelta.x,this.prevProjectionDelta.x)||!Op(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",T))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(h=!0){var p;if((p=this.options.visualElement)==null||p.scheduleRender(),h){const g=this.getStack();g&&g.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=zs(),this.projectionDelta=zs(),this.projectionDeltaWithTransform=zs()}setAnimationOrigin(h,p=!1,g){const x=this.snapshot,b=x?x.latestValues:{},v={...this.latestValues},S=zs();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!p;const T=et(),C=x?x.source:void 0,O=this.layout?this.layout.source:void 0,B=C!==O,U=this.getStack(),X=!U||U.members.length<=1,G=!!(B&&!X&&this.options.crossfade===!0&&!this.path.some(z5));this.animationProgress=0;let L;const Q=g==null?void 0:g.interpolateProjection(h);this.mixTargetDelta=J=>{const Z=J/1e3,W=Q==null?void 0:Q(Z);W?(S.x.translate=W.x,S.x.scale=_e(h.x.scale,1,Z),S.x.origin=h.x.origin,S.x.originPoint=h.x.originPoint,S.y.translate=W.y,S.y.scale=_e(h.y.scale,1,Z),S.y.origin=h.y.origin,S.y.originPoint=h.y.originPoint):(Hp(S.x,h.x,Z),Hp(S.y,h.y,Z)),this.setTargetDelta(S),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(kr(T,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),R5(this.relativeTarget,this.relativeTargetOrigin,T,Z),L&&l5(this.relativeTarget,L)&&(this.isProjectionDirty=!1),L||(L=et()),Wt(L,this.relativeTarget)),B&&(this.animationValues=v,c5(v,b,this.latestValues,Z,G,X)),W&&W.rotate!==void 0&&(this.animationValues||(this.animationValues=v),this.animationValues.pathRotation=W.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=Z},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(h){var p,g,x;this.notifyListeners("animationStart"),(p=this.currentAnimation)==null||p.stop(),(x=(g=this.resumingFrom)==null?void 0:g.currentAnimation)==null||x.stop(),this.pendingAnimation&&(oa(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Be.update(()=>{wr.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=ks(0)),this.motionValue.jump(0,!1),this.currentAnimation=f5(this.motionValue,[0,1e3],{...h,velocity:0,isSync:!0,onUpdate:b=>{this.mixTargetDelta(b),h.onUpdate&&h.onUpdate(b)},onStop:()=>{},onComplete:()=>{h.onComplete&&h.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const h=this.getStack();h&&h.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(g5),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const h=this.getLead();let{targetWithTransforms:p,target:g,layout:x,latestValues:b}=h;if(!(!p||!g||!x)){if(this!==h&&this.layout&&x&&Bg(this.options.animationType,this.layout.layoutBox,x.layoutBox)){g=this.target||et();const v=bt(this.layout.layoutBox.x);g.x.min=h.target.x.min,g.x.max=g.x.min+v;const S=bt(this.layout.layoutBox.y);g.y.min=h.target.y.min,g.y.max=g.y.min+S}Wt(p,g),jr(p,b),_i(this.projectionDeltaWithTransform,this.layoutCorrected,p,b)}}registerSharedNode(h,p){this.sharedNodes.has(h)||this.sharedNodes.set(h,new x5),this.sharedNodes.get(h).add(p);const x=p.options.initialPromotionConfig;p.promote({transition:x?x.transition:void 0,preserveFollowOpacity:x&&x.shouldPreserveFollowOpacity?x.shouldPreserveFollowOpacity(p):void 0})}isLead(){const h=this.getStack();return h?h.lead===this:!0}getLead(){var p;const{layoutId:h}=this.options;return h?((p=this.getStack())==null?void 0:p.lead)||this:this}getPrevLead(){var p;const{layoutId:h}=this.options;return h?(p=this.getStack())==null?void 0:p.prevLead:void 0}getStack(){const{layoutId:h}=this.options;if(h)return this.root.sharedNodes.get(h)}promote({needsReset:h,transition:p,preserveFollowOpacity:g}={}){const x=this.getStack();x&&x.promote(this,g),h&&(this.projectionDelta=void 0,this.needsReset=!0),p&&this.setOptions({transition:p})}relegate(){const h=this.getStack();return h?h.relegate(this):!1}resetSkewAndRotation(){const{visualElement:h}=this.options;if(!h)return;let p=!1;const{latestValues:g}=h;if((g.z||g.rotate||g.rotateX||g.rotateY||g.rotateZ||g.skewX||g.skewY)&&(p=!0),!p)return;const x={};g.z&&vu("z",h,x,this.animationValues);for(let b=0;b<bu.length;b++)vu(`rotate${bu[b]}`,h,x,this.animationValues),vu(`skew${bu[b]}`,h,x,this.animationValues);h.render();for(const b in x)h.setStaticValue(b,x[b]),this.animationValues&&(this.animationValues[b]=x[b]);h.scheduleRender()}applyProjectionStyles(h,p){if(!this.instance||this.isSVG)return;if(!this.isVisible){h.visibility="hidden";return}const g=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,h.visibility="",h.opacity="",h.pointerEvents=Nr(p==null?void 0:p.pointerEvents)||"",h.transform=g?g(this.latestValues,""):"none";return}const x=this.getLead();if(!this.projectionDelta||!this.layout||!x.target){this.options.layoutId&&(h.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,h.pointerEvents=Nr(p==null?void 0:p.pointerEvents)||""),this.hasProjected&&!ka(this.latestValues)&&(h.transform=g?g({},""):"none",this.hasProjected=!1);return}h.visibility="";const b=x.animationValues||x.latestValues;this.applyTransformsToTarget();let v=r5(this.projectionDeltaWithTransform,this.treeScale,b);g&&(v=g(b,v)),h.transform=v;const{x:S,y:T}=this.projectionDelta;h.transformOrigin=`${S.origin*100}% ${T.origin*100}% 0`,x.animationValues?h.opacity=x===this?b.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:b.opacityExit:h.opacity=x===this?b.opacity!==void 0?b.opacity:"":b.opacityExit!==void 0?b.opacityExit:0;for(const C in ed){if(b[C]===void 0)continue;const{correct:O,applyTo:B,isCSSVariable:U}=ed[C],X=v==="none"?b[C]:O(b[C],x);if(B){const G=B.length;for(let L=0;L<G;L++)h[B[L]]=X}else U?this.options.visualElement.renderState.vars[C]=X:h[C]=X}this.options.layoutId&&(h.pointerEvents=x===this?Nr(p==null?void 0:p.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(h=>{var p;return(p=h.currentAnimation)==null?void 0:p.stop()}),this.root.nodes.forEach(Bp),this.root.sharedNodes.clear()}}}function b5(a){a.updateLayout()}function v5(a){var o;const i=((o=a.resumeFrom)==null?void 0:o.snapshot)||a.snapshot;if(a.isLead()&&a.layout&&i&&a.hasListeners("didUpdate")){const{layoutBox:l,measuredBox:d}=a.layout,{animationType:f}=a.options,h=i.source!==a.layout.source;if(f==="size")on(v=>{const S=h?i.measuredBox[v]:i.layoutBox[v],T=bt(S);S.min=l[v].min,S.max=S.min+T});else if(f==="x"||f==="y"){const v=f==="x"?"y":"x";td(h?i.measuredBox[v]:i.layoutBox[v],l[v])}else Bg(f,i.layoutBox,l)&&on(v=>{const S=h?i.measuredBox[v]:i.layoutBox[v],T=bt(l[v]);S.max=S.min+T,a.relativeTarget&&!a.currentAnimation&&(a.isProjectionDirty=!0,a.relativeTarget[v].max=a.relativeTarget[v].min+T)});const p=zs();_i(p,l,i.layoutBox);const g=zs();h?_i(g,a.applyTransform(d,!0),i.measuredBox):_i(g,l,i.layoutBox);const x=!Rg(p);let b=!1;if(!a.resumeFrom){const v=a.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:S,layout:T}=v;if(S&&T){const C=a.options.layoutAnchor||void 0,O=et();kr(O,i.layoutBox,S.layoutBox,C);const B=et();kr(B,l,T.layoutBox,C),zg(O,B)||(b=!0),v.options.layoutRoot&&(a.relativeTarget=B,a.relativeTargetOrigin=O,a.relativeParent=v)}}}a.notifyListeners("didUpdate",{layout:l,snapshot:i,delta:g,layoutDelta:p,hasLayoutChanged:x,hasRelativeLayoutChanged:b})}else if(a.isLead()){const{onExitComplete:l}=a.options;l&&l()}a.options.transition=void 0}function S5(a){a.parent&&(a.isProjecting()||(a.isProjectionDirty=a.parent.isProjectionDirty),a.isSharedProjectionDirty||(a.isSharedProjectionDirty=!!(a.isProjectionDirty||a.parent.isProjectionDirty||a.parent.isSharedProjectionDirty)),a.isTransformDirty||(a.isTransformDirty=a.parent.isTransformDirty))}function j5(a){a.isProjectionDirty=a.isSharedProjectionDirty=a.isTransformDirty=!1}function N5(a){a.clearSnapshot()}function Bp(a){a.clearMeasurements()}function w5(a){a.isLayoutDirty=!0,a.updateLayout()}function Lp(a){a.isLayoutDirty=!1}function T5(a){a.isAnimationBlocked&&a.layout&&!a.isLayoutDirty&&(a.snapshot=a.layout,a.isLayoutDirty=!0)}function A5(a){const{visualElement:i}=a.options;i&&i.getProps().onBeforeLayoutMeasure&&i.notify("BeforeLayoutMeasure"),a.resetTransform()}function Up(a){a.finishAnimation(),a.targetDelta=a.relativeTarget=a.target=void 0,a.isProjectionDirty=!0}function M5(a){a.resolveTargetDelta()}function C5(a){a.calcProjection()}function E5(a){a.resetSkewAndRotation()}function D5(a){a.removeLeadSnapshot()}function Hp(a,i,o){a.translate=_e(i.translate,0,o),a.scale=_e(i.scale,1,o),a.origin=i.origin,a.originPoint=i.originPoint}function qp(a,i,o,l){a.min=_e(i.min,o.min,l),a.max=_e(i.max,o.max,l)}function R5(a,i,o,l){qp(a.x,i.x,o.x,l),qp(a.y,i.y,o.y,l)}function z5(a){return a.animationValues&&a.animationValues.opacityExit!==void 0}const O5={duration:.45,ease:[.4,0,.1,1]},Gp=a=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(a),Yp=Gp("applewebkit/")&&!Gp("chrome/")?Math.round:Pt;function Xp(a){a.min=Yp(a.min),a.max=Yp(a.max)}function k5(a){Xp(a.x),Xp(a.y)}function Bg(a,i,o){return a==="position"||a==="preserve-aspect"&&!t5(zp(i),zp(o),.2)}function V5(a){var i;return a!==a.root&&((i=a.scroll)==null?void 0:i.wasRoot)}const _5=_g({attachResizeListener:(a,i)=>qi(a,"resize",i),measureScroll:()=>{var a,i;return{x:document.documentElement.scrollLeft||((a=document.body)==null?void 0:a.scrollLeft)||0,y:document.documentElement.scrollTop||((i=document.body)==null?void 0:i.scrollTop)||0}},checkIsScrollRoot:()=>!0}),Su={current:void 0},Lg=_g({measureScroll:a=>({x:a.scrollLeft,y:a.scrollTop}),defaultParent:()=>{if(!Su.current){const a=new _5({});a.mount(window),a.setOptions({layoutScroll:!0}),Su.current=a}return Su.current},resetTransform:(a,i)=>{a.style.transform=i!==void 0?i:"none"},checkIsScrollRoot:a=>window.getComputedStyle(a).position==="fixed"}),Od=M.createContext({transformPagePoint:a=>a,isStatic:!1,reducedMotion:"never"});function Kp(a,i){if(typeof a=="function")return a(i);a!=null&&(a.current=i)}function B5(...a){return i=>{let o=!1;const l=a.map(d=>{const f=Kp(d,i);return!o&&typeof f=="function"&&(o=!0),f});if(o)return()=>{for(let d=0;d<l.length;d++){const f=l[d];typeof f=="function"?f():Kp(a[d],null)}}}}function L5(...a){return M.useCallback(B5(...a),a)}class U5 extends M.Component{getSnapshotBeforeUpdate(i){const o=this.props.childRef.current;if(yr(o)&&i.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const l=o.offsetParent,d=yr(l)&&l.offsetWidth||0,f=yr(l)&&l.offsetHeight||0,h=getComputedStyle(o),p=this.props.sizeRef.current;p.height=parseFloat(h.height),p.width=parseFloat(h.width),p.top=o.offsetTop,p.left=o.offsetLeft,p.right=d-p.width-p.left,p.bottom=f-p.height-p.top,p.direction=h.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function H5({children:a,isPresent:i,anchorX:o,anchorY:l,root:d,pop:f}){var S;const h=M.useId(),p=M.useRef(null),g=M.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:x}=M.useContext(Od),b=((S=a.props)==null?void 0:S.ref)??(a==null?void 0:a.ref),v=L5(p,b);return M.useInsertionEffect(()=>{const{width:T,height:C,top:O,left:B,right:U,bottom:X,direction:G}=g.current;if(i||f===!1||!p.current||!T||!C)return;const L=G==="rtl",Q=o==="left"?L?`right: ${U}`:`left: ${B}`:L?`left: ${B}`:`right: ${U}`,J=l==="bottom"?`bottom: ${X}`:`top: ${O}`;p.current.dataset.motionPopId=h;const Z=document.createElement("style");x&&(Z.nonce=x);const W=d??document.head;return W.appendChild(Z),Z.sheet&&Z.sheet.insertRule(`
          [data-motion-pop-id="${h}"] {
            position: absolute !important;
            width: ${T}px !important;
            height: ${C}px !important;
            ${Q}px !important;
            ${J}px !important;
          }
        `),()=>{var ne;(ne=p.current)==null||ne.removeAttribute("data-motion-pop-id"),W.contains(Z)&&W.removeChild(Z)}},[i]),c.jsx(U5,{isPresent:i,childRef:p,sizeRef:g,pop:f,children:f===!1?a:M.cloneElement(a,{ref:v})})}const q5=({children:a,initial:i,isPresent:o,onExitComplete:l,custom:d,presenceAffectsLayout:f,mode:h,anchorX:p,anchorY:g,root:x})=>{const b=cd(G5),v=M.useId();let S=!0,T=M.useMemo(()=>(S=!1,{id:v,initial:i,isPresent:o,custom:d,onExitComplete:C=>{b.set(C,!0);for(const O of b.values())if(!O)return;l&&l()},register:C=>(b.set(C,!1),()=>b.delete(C))}),[o,b,l]);return f&&S&&(T={...T}),M.useMemo(()=>{b.forEach((C,O)=>b.set(O,!1))},[o]),M.useEffect(()=>{!o&&!b.size&&l&&l()},[o]),a=c.jsx(H5,{pop:h==="popLayout",isPresent:o,anchorX:p,anchorY:g,root:x,children:a}),c.jsx(Lr.Provider,{value:T,children:a})};function G5(){return new Map}function Ug(a=!0){const i=M.useContext(Lr);if(i===null)return[!0,null];const{isPresent:o,onExitComplete:l,register:d}=i,f=M.useId();M.useEffect(()=>{if(a)return d(f)},[a]);const h=M.useCallback(()=>a&&l&&l(f),[f,l,a]);return!o&&l?[!1,h]:[!0]}const mr=a=>a.key||"";function Qp(a){const i=[];return M.Children.forEach(a,o=>{M.isValidElement(o)&&i.push(o)}),i}const Hg=({children:a,custom:i,initial:o=!0,onExitComplete:l,presenceAffectsLayout:d=!0,mode:f="sync",propagate:h=!1,anchorX:p="left",anchorY:g="top",root:x})=>{const[b,v]=Ug(h),S=M.useMemo(()=>Qp(a),[a]),T=h&&!b?[]:S.map(mr),C=M.useRef(!0),O=M.useRef(S),B=cd(()=>new Map),U=M.useRef(new Set),[X,G]=M.useState(S),[L,Q]=M.useState(S);hx(()=>{C.current=!1,O.current=S;for(let W=0;W<L.length;W++){const ne=mr(L[W]);T.includes(ne)?(B.delete(ne),U.current.delete(ne)):B.get(ne)!==!0&&B.set(ne,!1)}},[L,T.length,T.join("-")]);const J=[];if(S!==X){let W=[...S];for(let ne=0;ne<L.length;ne++){const k=L[ne],re=mr(k);T.includes(re)||(W.splice(ne,0,k),J.push(k))}return f==="wait"&&J.length&&(W=J),Q(Qp(W)),G(S),null}const{forceRender:Z}=M.useContext(od);return c.jsx(c.Fragment,{children:L.map(W=>{const ne=mr(W),k=h&&!b?!1:S===L||T.includes(ne),re=()=>{if(U.current.has(ne))return;if(B.has(ne))U.current.add(ne),B.set(ne,!0);else return;let P=!0;B.forEach(Ne=>{Ne||(P=!1)}),P&&(Z==null||Z(),Q(O.current),h&&(v==null||v()),l&&l())};return c.jsx(q5,{isPresent:k,initial:!C.current||o?void 0:!1,custom:i,presenceAffectsLayout:d,mode:f,root:x,onExitComplete:k?void 0:re,anchorX:p,anchorY:g,children:W},ne)})})},qg=M.createContext({strict:!1}),Zp={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Pp=!1;function Y5(){if(Pp)return;const a={};for(const i in Zp)a[i]={isEnabled:o=>Zp[i].some(l=>!!o[l])};pg(a),Pp=!0}function Gg(){return Y5(),Mj()}function X5(a){const i=Gg();for(const o in a)i[o]={...i[o],...a[o]};pg(i)}const K5=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Vr(a){return a.startsWith("while")||a.startsWith("drag")&&a!=="draggable"||a.startsWith("layout")||a.startsWith("onTap")||a.startsWith("onPan")||a.startsWith("onLayout")||K5.has(a)}let Yg=a=>!Vr(a);function Q5(a){typeof a=="function"&&(Yg=i=>i.startsWith("on")?!Vr(i):a(i))}try{Q5(require("@emotion/is-prop-valid").default)}catch{}function Z5(a,i,o){const l={};for(const d in a)d==="values"&&typeof a.values=="object"||ft(a[d])||(Yg(d)||o===!0&&Vr(d)||!i&&!Vr(d)||a.draggable&&d.startsWith("onDrag"))&&(l[d]=a[d]);return l}const Gr=M.createContext({});function P5(a,i){if(qr(a)){const{initial:o,animate:l}=a;return{initial:o===!1||Hi(o)?o:void 0,animate:Hi(l)?l:void 0}}return a.inherit!==!1?i:{}}function J5(a){const{initial:i,animate:o}=P5(a,M.useContext(Gr));return M.useMemo(()=>({initial:i,animate:o}),[Jp(i),Jp(o)])}function Jp(a){return Array.isArray(a)?a.join(" "):a}const kd=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Xg(a,i,o){for(const l in i)!ft(i[l])&&!jg(l,o)&&(a[l]=i[l])}function F5({transformTemplate:a},i){return M.useMemo(()=>{const o=kd();return Rd(o,i,a),Object.assign({},o.vars,o.style)},[i])}function $5(a,i){const o=a.style||{},l={};return Xg(l,o,a),Object.assign(l,F5(a,i)),l}function W5(a,i){const o={},l=$5(a,i);return a.drag&&a.dragListener!==!1&&(o.draggable=!1,l.userSelect=l.WebkitUserSelect=l.WebkitTouchCallout="none",l.touchAction=a.drag===!0?"none":`pan-${a.drag==="x"?"y":"x"}`),a.tabIndex===void 0&&(a.onTap||a.onTapStart||a.whileTap)&&(o.tabIndex=0),o.style=l,o}const Kg=()=>({...kd(),attrs:{}});function I5(a,i,o,l){const d=M.useMemo(()=>{const f=Kg();return Ng(f,i,Tg(l),a.transformTemplate,a.style),{...f.attrs,style:{...f.style}}},[i]);if(a.style){const f={};Xg(f,a.style,a),d.style={...f,...d.style}}return d}const eN=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Vd(a){return typeof a!="string"||a.includes("-")?!1:!!(eN.indexOf(a)>-1||/[A-Z]/u.test(a))}function tN(a,i,o,{latestValues:l},d,f=!1,h){const g=(h??Vd(a)?I5:W5)(i,l,d,a),x=Z5(i,typeof a=="string",f),b=a!==M.Fragment?{...x,...g,ref:o}:{},{children:v}=i,S=M.useMemo(()=>ft(v)?v.get():v,[v]);return M.createElement(a,{...b,children:S})}function nN({scrapeMotionValuesFromProps:a,createRenderState:i},o,l,d){return{latestValues:aN(o,l,d,a),renderState:i()}}function aN(a,i,o,l){const d={},f=l(a,{});for(const S in f)d[S]=Nr(f[S]);let{initial:h,animate:p}=a;const g=qr(a),x=hg(a);i&&x&&!g&&a.inherit!==!1&&(h===void 0&&(h=i.initial),p===void 0&&(p=i.animate));let b=o?o.initial===!1:!1;b=b||h===!1;const v=b?p:h;if(v&&typeof v!="boolean"&&!Hr(v)){const S=Array.isArray(v)?v:[v];for(let T=0;T<S.length;T++){const C=wd(a,S[T]);if(C){const{transitionEnd:O,transition:B,...U}=C;for(const X in U){let G=U[X];if(Array.isArray(G)){const L=b?G.length-1:0;G=G[L]}G!==null&&(d[X]=G)}for(const X in O)d[X]=O[X]}}}return d}const Qg=a=>(i,o)=>{const l=M.useContext(Gr),d=M.useContext(Lr),f=()=>nN(a,i,l,d);return o?f():cd(f)},sN=Qg({scrapeMotionValuesFromProps:zd,createRenderState:kd}),iN=Qg({scrapeMotionValuesFromProps:Ag,createRenderState:Kg}),lN=Symbol.for("motionComponentSymbol");function rN(a,i,o){const l=M.useRef(o);M.useInsertionEffect(()=>{l.current=o});const d=M.useRef(null);return M.useCallback(f=>{var p;f&&((p=a.onMount)==null||p.call(a,f)),i&&(f?i.mount(f):i.unmount());const h=l.current;if(typeof h=="function")if(f){const g=h(f);typeof g=="function"&&(d.current=g)}else d.current?(d.current(),d.current=null):h(f);else h&&(h.current=f)},[i])}const Zg=M.createContext({});function Es(a){return a&&typeof a=="object"&&Object.prototype.hasOwnProperty.call(a,"current")}function oN(a,i,o,l,d,f){var G,L;const{visualElement:h}=M.useContext(Gr),p=M.useContext(qg),g=M.useContext(Lr),x=M.useContext(Od),b=x.reducedMotion,v=x.skipAnimations,S=M.useRef(null),T=M.useRef(!1);l=l||p.renderer,!S.current&&l&&(S.current=l(a,{visualState:i,parent:h,props:o,presenceContext:g,blockInitialAnimation:g?g.initial===!1:!1,reducedMotionConfig:b,skipAnimations:v,isSVG:f}),T.current&&S.current&&(S.current.manuallyAnimateOnMount=!0));const C=S.current,O=M.useContext(Zg);C&&!C.projection&&d&&(C.type==="html"||C.type==="svg")&&cN(S.current,o,d,O);const B=M.useRef(!1);M.useInsertionEffect(()=>{C&&B.current&&C.update(o,g)});const U=o[tg],X=M.useRef(!!U&&typeof window<"u"&&!((G=window.MotionHandoffIsComplete)!=null&&G.call(window,U))&&((L=window.MotionHasOptimisedAnimation)==null?void 0:L.call(window,U)));return hx(()=>{T.current=!0,C&&(B.current=!0,window.MotionIsMounted=!0,C.updateFeatures(),C.scheduleRenderMicrotask(),X.current&&C.animationState&&C.animationState.animateChanges())}),M.useEffect(()=>{C&&(!X.current&&C.animationState&&C.animationState.animateChanges(),X.current&&(queueMicrotask(()=>{var Q;(Q=window.MotionHandoffMarkAsComplete)==null||Q.call(window,U)}),X.current=!1),C.enteringChildren=void 0)}),C}function cN(a,i,o,l){const{layoutId:d,layout:f,drag:h,dragConstraints:p,layoutScroll:g,layoutRoot:x,layoutAnchor:b,layoutCrossfade:v}=i;a.projection=new o(a.latestValues,i["data-framer-portal-id"]?void 0:Pg(a.parent)),a.projection.setOptions({layoutId:d,layout:f,alwaysMeasureLayout:!!h||p&&Es(p),visualElement:a,animationType:typeof f=="string"?f:"both",initialPromotionConfig:l,crossfade:v,layoutScroll:g,layoutRoot:x,layoutAnchor:b})}function Pg(a){if(a)return a.options.allowProjection!==!1?a.projection:Pg(a.parent)}function ju(a,{forwardMotionProps:i=!1,type:o}={},l,d){l&&X5(l);const f=o?o==="svg":Vd(a),h=f?iN:sN;function p(x,b){let v;const S={...M.useContext(Od),...x,layoutId:uN(x)},{isStatic:T}=S,C=J5(x),O=h(x,T);if(!T&&typeof window<"u"){dN();const B=fN(S);v=B.MeasureLayout,C.visualElement=oN(a,O,S,d,B.ProjectionNode,f)}return c.jsxs(Gr.Provider,{value:C,children:[v&&C.visualElement?c.jsx(v,{visualElement:C.visualElement,...S}):null,tN(a,x,rN(O,C.visualElement,b),O,T,i,f)]})}p.displayName=`motion.${typeof a=="string"?a:`create(${a.displayName??a.name??""})`}`;const g=M.forwardRef(p);return g[lN]=a,g}function uN({layoutId:a}){const i=M.useContext(od).id;return i&&a!==void 0?i+"-"+a:a}function dN(a,i){M.useContext(qg).strict}function fN(a){const i=Gg(),{drag:o,layout:l}=i;if(!o&&!l)return{};const d={...o,...l};return{MeasureLayout:o!=null&&o.isEnabled(a)||l!=null&&l.isEnabled(a)?d.MeasureLayout:void 0,ProjectionNode:d.ProjectionNode}}function hN(a,i){if(typeof Proxy>"u")return ju;const o=new Map,l=(f,h)=>ju(f,h,a,i),d=(f,h)=>l(f,h);return new Proxy(d,{get:(f,h)=>h==="create"?l:(o.has(h)||o.set(h,ju(h,void 0,a,i)),o.get(h))})}const mN=(a,i)=>i.isSVG??Vd(a)?new Xj(i):new Lj(i,{allowProjection:a!==M.Fragment});class pN extends ca{constructor(i){super(i),i.animationState||(i.animationState=Jj(i))}updateAnimationControlsSubscription(){const{animate:i}=this.node.getProps();Hr(i)&&(this.unmountControls=i.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:i}=this.node.getProps(),{animate:o}=this.node.prevProps||{};i!==o&&this.updateAnimationControlsSubscription()}unmount(){var i;this.node.animationState.reset(),(i=this.unmountControls)==null||i.call(this)}}let xN=0;class gN extends ca{constructor(){super(...arguments),this.id=xN++,this.isExitComplete=!1}update(){var f;if(!this.node.presenceContext)return;const{isPresent:i,onExitComplete:o}=this.node.presenceContext,{isPresent:l}=this.node.prevPresenceContext||{};if(!this.node.animationState||i===l)return;if(i&&l===!1){if(this.isExitComplete){const{initial:h,custom:p}=this.node.getProps();if(typeof h=="string"||typeof h=="object"&&h!==null&&!Array.isArray(h)){const g=La(this.node,h,p);if(g){const{transition:x,transitionEnd:b,...v}=g;for(const S in v)(f=this.node.getValue(S))==null||f.jump(v[S])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const d=this.node.animationState.setActive("exit",!i);o&&!i&&d.then(()=>{this.isExitComplete=!0,o(this.id)})}mount(){const{register:i,onExitComplete:o}=this.node.presenceContext||{};o&&o(this.id),i&&(this.unmount=i(this.id))}unmount(){}}const yN={animation:{Feature:pN},exit:{Feature:gN}};function Ki(a){return{point:{x:a.pageX,y:a.pageY}}}const bN=a=>i=>Md(i)&&a(i,Ki(i));function Bi(a,i,o,l){return qi(a,i,bN(o),l)}const Jg=({current:a})=>a?a.ownerDocument.defaultView:null,Fp=(a,i)=>Math.abs(a-i);function vN(a,i){const o=Fp(a.x,i.x),l=Fp(a.y,i.y);return Math.sqrt(o**2+l**2)}const $p=new Set(["auto","scroll"]);class Fg{constructor(i,o,{transformPagePoint:l,contextWindow:d=window,dragSnapToOrigin:f=!1,distanceThreshold:h=3,element:p}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=T=>{this.handleScroll(T.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=pr(this.lastRawMoveEventInfo,this.transformPagePoint));const T=Nu(this.lastMoveEventInfo,this.history),C=this.startEvent!==null,O=vN(T.offset,{x:0,y:0})>=this.distanceThreshold;if(!C&&!O)return;const{point:B}=T,{timestamp:U}=dt;this.history.push({...B,timestamp:U});const{onStart:X,onMove:G}=this.handlers;C||(X&&X(this.lastMoveEvent,T),this.startEvent=this.lastMoveEvent),G&&G(this.lastMoveEvent,T)},this.handlePointerMove=(T,C)=>{this.lastMoveEvent=T,this.lastRawMoveEventInfo=C,this.lastMoveEventInfo=pr(C,this.transformPagePoint),Be.update(this.updatePoint,!0)},this.handlePointerUp=(T,C)=>{this.end();const{onEnd:O,onSessionEnd:B,resumeAnimation:U}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&U&&U(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const X=Nu(T.type==="pointercancel"?this.lastMoveEventInfo:pr(C,this.transformPagePoint),this.history);this.startEvent&&O&&O(T,X),B&&B(T,X)},!Md(i))return;this.dragSnapToOrigin=f,this.handlers=o,this.transformPagePoint=l,this.distanceThreshold=h,this.contextWindow=d||window;const g=Ki(i),x=pr(g,this.transformPagePoint),{point:b}=x,{timestamp:v}=dt;this.history=[{...b,timestamp:v}];const{onSessionStart:S}=o;S&&S(i,Nu(x,this.history)),this.removeListeners=Gi(Bi(this.contextWindow,"pointermove",this.handlePointerMove),Bi(this.contextWindow,"pointerup",this.handlePointerUp),Bi(this.contextWindow,"pointercancel",this.handlePointerUp)),p&&this.startScrollTracking(p)}startScrollTracking(i){let o=i.parentElement;for(;o;){const l=getComputedStyle(o);($p.has(l.overflowX)||$p.has(l.overflowY))&&this.scrollPositions.set(o,{x:o.scrollLeft,y:o.scrollTop}),o=o.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(i){const o=this.scrollPositions.get(i);if(!o)return;const l=i===window,d=l?{x:window.scrollX,y:window.scrollY}:{x:i.scrollLeft,y:i.scrollTop},f={x:d.x-o.x,y:d.y-o.y};f.x===0&&f.y===0||(l?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=f.x,this.lastMoveEventInfo.point.y+=f.y):this.history.length>0&&(this.history[0].x-=f.x,this.history[0].y-=f.y),this.scrollPositions.set(i,d),Be.update(this.updatePoint,!0))}updateHandlers(i){this.handlers=i}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),oa(this.updatePoint)}}function pr(a,i){return i?{point:i(a.point)}:a}function Wp(a,i){return{x:a.x-i.x,y:a.y-i.y}}function Nu({point:a},i){return{point:a,delta:Wp(a,$g(i)),offset:Wp(a,SN(i)),velocity:jN(i,.1)}}function SN(a){return a[0]}function $g(a){return a[a.length-1]}function jN(a,i){if(a.length<2)return{x:0,y:0};let o=a.length-1,l=null;const d=$g(a);for(;o>=0&&(l=a[o],!(d.timestamp-l.timestamp>Vt(i)));)o--;if(!l)return{x:0,y:0};l===a[0]&&a.length>2&&d.timestamp-l.timestamp>Vt(i)*2&&(l=a[1]);const f=Zt(d.timestamp-l.timestamp);if(f===0)return{x:0,y:0};const h={x:(d.x-l.x)/f,y:(d.y-l.y)/f};return h.x===1/0&&(h.x=0),h.y===1/0&&(h.y=0),h}function NN(a,{min:i,max:o},l){return i!==void 0&&a<i?a=l?_e(i,a,l.min):Math.max(a,i):o!==void 0&&a>o&&(a=l?_e(o,a,l.max):Math.min(a,o)),a}function Ip(a,i,o){return{min:i!==void 0?a.min+i:void 0,max:o!==void 0?a.max+o-(a.max-a.min):void 0}}function wN(a,{top:i,left:o,bottom:l,right:d}){return{x:Ip(a.x,o,d),y:Ip(a.y,i,l)}}function ex(a,i){let o=i.min-a.min,l=i.max-a.max;return i.max-i.min<a.max-a.min&&([o,l]=[l,o]),{min:o,max:l}}function TN(a,i){return{x:ex(a.x,i.x),y:ex(a.y,i.y)}}function AN(a,i){let o=.5;const l=bt(a),d=bt(i);return d>l?o=Li(i.min,i.max-l,a.min):l>d&&(o=Li(a.min,a.max-d,i.min)),dn(0,1,o)}function MN(a,i){const o={};return i.min!==void 0&&(o.min=i.min-a.min),i.max!==void 0&&(o.max=i.max-a.min),o}const nd=.35;function CN(a=nd){return a===!1?a=0:a===!0&&(a=nd),{x:tx(a,"left","right"),y:tx(a,"top","bottom")}}function tx(a,i,o){return{min:nx(a,i),max:nx(a,o)}}function nx(a,i){return typeof a=="number"?a:a[i]||0}const EN=new WeakMap;class DN{constructor(i){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=et(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=i}start(i,{snapToCursor:o=!1,distanceThreshold:l}={}){const{presenceContext:d}=this.visualElement;if(d&&d.isPresent===!1)return;const f=v=>{o&&this.snapToCursor(Ki(v).point),this.stopAnimation()},h=(v,S)=>{const{drag:T,dragPropagation:C,onDragStart:O}=this.getProps();if(T&&!C&&(this.openDragLock&&this.openDragLock(),this.openDragLock=aj(T),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=S,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),on(U=>{let X=this.getAxisMotionValue(U).get()||0;if(un.test(X)){const{projection:G}=this.visualElement;if(G&&G.layout){const L=G.layout.layoutBox[U];L&&(X=bt(L)*(parseFloat(X)/100))}}this.originPoint[U]=X}),O&&Be.update(()=>O(v,S),!1,!0),Qu(this.visualElement,"transform");const{animationState:B}=this.visualElement;B&&B.setActive("whileDrag",!0)},p=(v,S)=>{this.latestPointerEvent=v,this.latestPanInfo=S;const{dragPropagation:T,dragDirectionLock:C,onDirectionLock:O,onDrag:B}=this.getProps();if(!T&&!this.openDragLock)return;const{offset:U}=S;if(C&&this.currentDirection===null){this.currentDirection=zN(U),this.currentDirection!==null&&O&&O(this.currentDirection);return}this.updateAxis("x",S.point,U),this.updateAxis("y",S.point,U),this.visualElement.render(),B&&Be.update(()=>B(v,S),!1,!0)},g=(v,S)=>{this.latestPointerEvent=v,this.latestPanInfo=S,this.stop(v,S),this.latestPointerEvent=null,this.latestPanInfo=null},x=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:b}=this.getProps();this.panSession=new Fg(i,{onSessionStart:f,onStart:h,onMove:p,onSessionEnd:g,resumeAnimation:x},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:b,distanceThreshold:l,contextWindow:Jg(this.visualElement),element:this.visualElement.current})}stop(i,o){const l=i||this.latestPointerEvent,d=o||this.latestPanInfo,f=this.isDragging;if(this.cancel(),!f||!d||!l)return;const{velocity:h}=d;this.startAnimation(h);const{onDragEnd:p}=this.getProps();p&&Be.postRender(()=>p(l,d))}cancel(){this.isDragging=!1;const{projection:i,animationState:o}=this.visualElement;i&&(i.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:l}=this.getProps();!l&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),o&&o.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(i,o,l){const{drag:d}=this.getProps();if(!l||!xr(i,d,this.currentDirection))return;const f=this.getAxisMotionValue(i);let h=this.originPoint[i]+l[i];this.constraints&&this.constraints[i]&&(h=NN(h,this.constraints[i],this.elastic[i])),f.set(h)}resolveConstraints(){var f;const{dragConstraints:i,dragElastic:o}=this.getProps(),l=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(f=this.visualElement.projection)==null?void 0:f.layout,d=this.constraints;i&&Es(i)?this.constraints||(this.constraints=this.resolveRefConstraints()):i&&l?this.constraints=wN(l.layoutBox,i):this.constraints=!1,this.elastic=CN(o),d!==this.constraints&&!Es(i)&&l&&this.constraints&&!this.hasMutatedConstraints&&on(h=>{this.constraints!==!1&&this.getAxisMotionValue(h)&&(this.constraints[h]=MN(l.layoutBox[h],this.constraints[h]))})}resolveRefConstraints(){const{dragConstraints:i,onMeasureDragConstraints:o}=this.getProps();if(!i||!Es(i))return!1;const l=i.current,{projection:d}=this.visualElement;if(!d||!d.layout)return!1;d.root&&(d.root.scroll=void 0,d.root.updateScroll());const f=zj(l,d.root,this.visualElement.getTransformPagePoint());let h=TN(d.layout.layoutBox,f);if(o){const p=o(Ej(h));this.hasMutatedConstraints=!!p,p&&(h=gg(p))}return h}startAnimation(i){const{drag:o,dragMomentum:l,dragElastic:d,dragTransition:f,dragSnapToOrigin:h,onDragTransitionEnd:p}=this.getProps(),g=this.constraints||{},x=on(b=>{if(!xr(b,o,this.currentDirection))return;let v=g&&g[b]||{};(h===!0||h===b)&&(v={min:0,max:0});const S=d?200:1e6,T=d?40:1e7,C={type:"inertia",velocity:l?i[b]:0,bounceStiffness:S,bounceDamping:T,timeConstant:750,restDelta:1,restSpeed:10,...f,...v};return this.startAxisValueAnimation(b,C)});return Promise.all(x).then(p)}startAxisValueAnimation(i,o){const l=this.getAxisMotionValue(i);return Qu(this.visualElement,i),l.start(Nd(i,l,0,o,this.visualElement,!1))}stopAnimation(){on(i=>this.getAxisMotionValue(i).stop())}getAxisMotionValue(i){const o=`_drag${i.toUpperCase()}`,d=this.visualElement.getProps()[o];return d||this.visualElement.getValue(i,this.visualElement.latestValues[i]??0)}snapToCursor(i){on(o=>{const{drag:l}=this.getProps();if(!xr(o,l,this.currentDirection))return;const{projection:d}=this.visualElement,f=this.getAxisMotionValue(o);if(d&&d.layout){const{min:h,max:p}=d.layout.layoutBox[o],g=f.get()||0;f.set(i[o]-_e(h,p,.5)+g)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:i,dragConstraints:o}=this.getProps(),{projection:l}=this.visualElement;if(!Es(o)||!l||!this.constraints)return;this.stopAnimation();const d={x:0,y:0};on(h=>{const p=this.getAxisMotionValue(h);if(p&&this.constraints!==!1){const g=p.get();d[h]=AN({min:g,max:g},this.constraints[h])}});const{transformTemplate:f}=this.visualElement.getProps();this.visualElement.current.style.transform=f?f({},""):"none",l.root&&l.root.updateScroll(),l.updateLayout(),this.constraints=!1,this.resolveConstraints(),on(h=>{if(!xr(h,i,null))return;const p=this.getAxisMotionValue(h),{min:g,max:x}=this.constraints[h];p.set(_e(g,x,d[h]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;EN.set(this.visualElement,this);const i=this.visualElement.current,o=Bi(i,"pointerdown",x=>{const{drag:b,dragListener:v=!0}=this.getProps(),S=x.target,T=S!==i&&cj(S);b&&v&&!T&&this.start(x)});let l;const d=()=>{const{dragConstraints:x}=this.getProps();Es(x)&&x.current&&(this.constraints=this.resolveRefConstraints(),l||(l=RN(i,x.current,()=>this.scalePositionWithinConstraints())))},{projection:f}=this.visualElement,h=f.addEventListener("measure",d);f&&!f.layout&&(f.root&&f.root.updateScroll(),f.updateLayout()),Be.read(d);const p=qi(window,"resize",()=>this.scalePositionWithinConstraints()),g=f.addEventListener("didUpdate",(({delta:x,hasLayoutChanged:b})=>{this.isDragging&&b&&(on(v=>{const S=this.getAxisMotionValue(v);S&&(this.originPoint[v]+=x[v].translate,S.set(S.get()+x[v].translate))}),this.visualElement.render())}));return()=>{p(),o(),h(),g&&g(),l&&l()}}getProps(){const i=this.visualElement.getProps(),{drag:o=!1,dragDirectionLock:l=!1,dragPropagation:d=!1,dragConstraints:f=!1,dragElastic:h=nd,dragMomentum:p=!0}=i;return{...i,drag:o,dragDirectionLock:l,dragPropagation:d,dragConstraints:f,dragElastic:h,dragMomentum:p}}}function ax(a){let i=!0;return()=>{if(i){i=!1;return}a()}}function RN(a,i,o){const l=up(a,ax(o)),d=up(i,ax(o));return()=>{l(),d()}}function xr(a,i,o){return(i===!0||i===a)&&(o===null||o===a)}function zN(a,i=10){let o=null;return Math.abs(a.y)>i?o="y":Math.abs(a.x)>i&&(o="x"),o}class ON extends ca{constructor(i){super(i),this.removeGroupControls=Pt,this.removeListeners=Pt,this.controls=new DN(i)}mount(){const{dragControls:i}=this.node.getProps();i&&(this.removeGroupControls=i.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Pt}update(){const{dragControls:i}=this.node.getProps(),{dragControls:o}=this.node.prevProps||{};i!==o&&(this.removeGroupControls(),i&&(this.removeGroupControls=i.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const wu=a=>(i,o)=>{a&&Be.update(()=>a(i,o),!1,!0)};class kN extends ca{constructor(){super(...arguments),this.removePointerDownListener=Pt}onPointerDown(i){this.session=new Fg(i,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Jg(this.node)})}createPanHandlers(){const{onPanSessionStart:i,onPanStart:o,onPan:l,onPanEnd:d}=this.node.getProps();return{onSessionStart:wu(i),onStart:wu(o),onMove:wu(l),onEnd:(f,h)=>{delete this.session,d&&Be.postRender(()=>d(f,h))}}}mount(){this.removePointerDownListener=Bi(this.node.current,"pointerdown",i=>this.onPointerDown(i))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let Tu=!1;class VN extends M.Component{componentDidMount(){const{visualElement:i,layoutGroup:o,switchLayoutGroup:l,layoutId:d}=this.props,{projection:f}=i;f&&(o.group&&o.group.add(f),l&&l.register&&d&&l.register(f),Tu&&f.root.didUpdate(),f.addEventListener("animationComplete",()=>{this.safeToRemove()}),f.setOptions({...f.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),wr.hasEverUpdated=!0}getSnapshotBeforeUpdate(i){const{layoutDependency:o,visualElement:l,drag:d,isPresent:f}=this.props,{projection:h}=l;return h&&(h.isPresent=f,i.layoutDependency!==o&&h.setOptions({...h.options,layoutDependency:o}),Tu=!0,d||i.layoutDependency!==o||o===void 0||i.isPresent!==f?h.willUpdate():this.safeToRemove(),i.isPresent!==f&&(f?h.promote():h.relegate()||Be.postRender(()=>{const p=h.getStack();(!p||!p.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:i,layoutAnchor:o}=this.props,{projection:l}=i;l&&(l.options.layoutAnchor=o,l.root.didUpdate(),Ad.postRender(()=>{!l.currentAnimation&&l.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:i,layoutGroup:o,switchLayoutGroup:l}=this.props,{projection:d}=i;Tu=!0,d&&(d.scheduleCheckAfterUnmount(),o&&o.group&&o.group.remove(d),l&&l.deregister&&l.deregister(d))}safeToRemove(){const{safeToRemove:i}=this.props;i&&i()}render(){return null}}function Wg(a){const[i,o]=Ug(),l=M.useContext(od);return c.jsx(VN,{...a,layoutGroup:l,switchLayoutGroup:M.useContext(Zg),isPresent:i,safeToRemove:o})}const _N={pan:{Feature:kN},drag:{Feature:ON,ProjectionNode:Lg,MeasureLayout:Wg}};function sx(a,i,o){const{props:l}=a;a.animationState&&l.whileHover&&a.animationState.setActive("whileHover",o==="Start");const d="onHover"+o,f=l[d];f&&Be.postRender(()=>f(i,Ki(i)))}class BN extends ca{mount(){const{current:i}=this.node;i&&(this.unmount=ij(i,(o,l)=>(sx(this.node,l,"Start"),d=>sx(this.node,d,"End"))))}unmount(){}}class LN extends ca{constructor(){super(...arguments),this.isActive=!1}onFocus(){let i=!1;try{i=this.node.current.matches(":focus-visible")}catch{i=!0}!i||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Gi(qi(this.node.current,"focus",()=>this.onFocus()),qi(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function ix(a,i,o){const{props:l}=a;if(a.current instanceof HTMLButtonElement&&a.current.disabled)return;a.animationState&&l.whileTap&&a.animationState.setActive("whileTap",o==="Start");const d="onTap"+(o==="End"?"":o),f=l[d];f&&Be.postRender(()=>f(i,Ki(i)))}class UN extends ca{mount(){const{current:i}=this.node;if(!i)return;const{globalTapTarget:o,propagate:l}=this.node.props;this.unmount=dj(i,(d,f)=>(ix(this.node,f,"Start"),(h,{success:p})=>ix(this.node,h,p?"End":"Cancel")),{useGlobalTarget:o,stopPropagation:(l==null?void 0:l.tap)===!1})}unmount(){}}const ad=new WeakMap,Au=new WeakMap,HN=a=>{const i=ad.get(a.target);i&&i(a)},qN=a=>{a.forEach(HN)};function GN({root:a,...i}){const o=a||document;Au.has(o)||Au.set(o,{});const l=Au.get(o),d=JSON.stringify(i);return l[d]||(l[d]=new IntersectionObserver(qN,{root:a,...i})),l[d]}function YN(a,i,o){const l=GN(i);return ad.set(a,o),l.observe(a),()=>{ad.delete(a),l.unobserve(a)}}const XN={some:0,all:1};class KN extends ca{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var g;(g=this.stopObserver)==null||g.call(this);const{viewport:i={}}=this.node.getProps(),{root:o,margin:l,amount:d="some",once:f}=i,h={root:o?o.current:void 0,rootMargin:l,threshold:typeof d=="number"?d:XN[d]},p=x=>{const{isIntersecting:b}=x;if(this.isInView===b||(this.isInView=b,f&&!b&&this.hasEnteredView))return;b&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",b);const{onViewportEnter:v,onViewportLeave:S}=this.node.getProps(),T=b?v:S;T&&T(x)};this.stopObserver=YN(this.node.current,h,p)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:i,prevProps:o}=this.node;["amount","margin","root"].some(QN(i,o))&&this.startObserver()}unmount(){var i;(i=this.stopObserver)==null||i.call(this),this.hasEnteredView=!1,this.isInView=!1}}function QN({viewport:a={}},{viewport:i={}}={}){return o=>a[o]!==i[o]}const ZN={inView:{Feature:KN},tap:{Feature:UN},focus:{Feature:LN},hover:{Feature:BN}},PN={layout:{ProjectionNode:Lg,MeasureLayout:Wg}},JN={...yN,...ZN,..._N,...PN},at=hN(JN,mN);function FN({currentUser:a,lang:i,onPaymentSuccess:o,onClose}){const l=i==="bn",d="+8801616227973",[f,h]=M.useState("monthly"),[p,g]=M.useState("general"),[x,b]=M.useState(""),[v,S]=M.useState(a.phone||""),[T,C]=M.useState(""),[O,B]=M.useState(["January","February","March","April","May","June","July","August","September","October","November","December"][new Date().getMonth()]),[U,X]=M.useState(String(new Date().getFullYear())),[G,L]=M.useState(1),[Q,J]=M.useState(!1),[Z,W]=M.useState(!1),[ne,k]=M.useState(""),[proofImg,setProofImg]=M.useState(""),[proofName,setProofName]=M.useState(""),[proofMime,setProofMime]=M.useState(""),[payDate,setPayDate]=M.useState(new Date().toISOString().slice(0,10)),[myPays,setMyPays]=M.useState([]),re=["January","February","March","April","May","June","July","August","September","October","November","December"],loadMyPays=()=>{fetch("/api/payments").then(r=>r.json()).then(list=>{if(Array.isArray(list))setMyPays(list.filter(item=>item.memberId===a.id).reverse())}).catch(()=>{})};M.useEffect(()=>{loadMyPays()},[a.id]);const onProofFile=R=>{const file=R.target.files&&R.target.files[0];if(!file)return;k("");const ft=(file.type||"").toLowerCase();const fn=file.name||"proof";const isPdf=ft==="application/pdf"||/\.pdf$/i.test(fn);const isImg=/^image\/(png|jpeg|jpg|webp|gif)$/.test(ft)||/\.(png|jpe?g|webp|gif)$/i.test(fn);if(!isPdf&&!isImg){k(l?"শুধুমাত্র ছবি (JPG/PNG/WEBP/GIF) অথবা PDF ফাইল আপলোড করুন!":"Only Image (JPG/PNG/WEBP/GIF) or PDF files are allowed!");R.target.value="";return}if(file.size>4.5*1024*1024){k(l?"ফাইলের সাইজ ৪.৫ মেগাবাইটের কম হতে হবে!":"File must be under 4.5MB!");R.target.value="";return}const reader=new FileReader;reader.onloadend=()=>{if(typeof reader.result!="string")return;if(isPdf){const raw=reader.result.startsWith("data:application/pdf;base64,")?reader.result:("data:application/pdf;base64,"+(reader.result.split(",")[1]||""));setProofImg(raw);setProofName(fn);setProofMime("application/pdf");return}const img=new Image;img.src=reader.result;img.onload=()=>{const cvs=document.createElement("canvas");const tw=960;const sc=Math.min(1,tw/img.width);cvs.width=Math.max(1,Math.round(img.width*sc));cvs.height=Math.max(1,Math.round(img.height*sc));const ctx=cvs.getContext("2d");if(ctx){ctx.drawImage(img,0,0,cvs.width,cvs.height);setProofImg(cvs.toDataURL("image/jpeg",.82));setProofMime("image/jpeg")}else{setProofImg(reader.result);setProofMime(ft||"image/jpeg")}setProofName(fn)};img.onerror=()=>{k(l?"ছবিটি পড়া যায়নি! সঠিক ছবি দিন।":"Could not read image.");setProofImg("");setProofName("");setProofMime("")}};reader.readAsDataURL(file)},P=()=>f==="monthly"?p==="general"?"50":"20":f==="festival"?"250":"",Ne=()=>{navigator.clipboard.writeText(d),W(!0),setTimeout(()=>W(!1),2e3)},de=R=>{R.preventDefault(),k("");const F=f==="voluntary"||f==="festival"?x:P();if(!F||isNaN(Number(F))||Number(F)<=0){k(l?"অনুগ্রহ করে সঠিক অনুদান সংখ্যা প্রবেশ করান।":"Please enter a valid donation amount.");return}L(2)},Me=async R=>{if(R.preventDefault(),!v||!T){k(l?"অনুগ্রহ করে বিকাশ মোবাইল ও ট্রানজেকশন আইডি প্রবেশ করান।":"Please supply sender mobile and BKash Transaction ID.");return}const cleanTxn=T.trim().toUpperCase().replace(/\s+/g,"");if(!/^[A-Z0-9]{6,25}$/.test(cleanTxn)){k(l?"সঠিক বিকাশ ট্রানজেকশন আইডি (TxnID) লিখুন — যেমন BKA48D3F9J (কমপক্ষে ৬ অক্ষর, ফাঁকা বা চিহ্ন ছাড়া)।":"Enter a valid alphanumeric bKash TxnID (6-25 chars, no spaces).");return}if(v.trim().length<10){k(l?"সঠিক বিকাশ প্রেরকের মোবাইল নম্বর দিন।":"Enter valid sender mobile number.");return}if(!payDate||!/^\d{4}-\d{2}-\d{2}$/.test(payDate)){k(l?"টাকা দেওয়ার সঠিক তারিখ নির্বাচন করুন।":"Please select the payment date.");return}if(!proofImg){k(l?"টাকা পাঠানোর প্রমাণ হিসেবে ছবি অথবা PDF ফাইল সংযুক্ত করা বাধ্যতামূলক!":"Proof screenshot image or PDF is required!");return}J(!0),k("");const F=Number(f==="voluntary"||f==="festival"?x:P());try{const pType=f==="festival"?"festival_donation":f==="voluntary"?"voluntary":"monthly_fee";const I={memberId:a.id,year:Number(U),month:O,amount:F,receiptNo:cleanTxn,paymentMethod:"bKash",paymentType:pType,paymentDate:payDate,entrySource:"bkash_portal",requesterId:a.id,senderPhone:v.trim(),proofImage:proofImg,proofName:proofName||undefined},oe=await fetch("/api/payments/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)}),K=await oe.json();if(!oe.ok)throw new Error(K.error||"Submission error occurred.");L(3),loadMyPays(),window.dispatchEvent(new CustomEvent("sabs:refresh-notifications")),o&&o()}catch(I){k(I.message||(l?"চাঁদা নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন!":"Network error, please retry again."))}finally{J(!1)}};return c.jsxs("div",{className:"bg-white rounded-3xl border border-rose-100 p-6 shadow-sm overflow-hidden relative",children:[c.jsx("div",{className:"absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-rose-500 via-pink-600 to-rose-700"}),c.jsxs("div",{className:"flex items-center justify-between border-b border-rose-100 pb-5 mb-5",children:[c.jsxs("div",{className:"flex items-center gap-3",children:[c.jsx("div",{className:"h-12 w-12 bg-gradient-to-tr from-rose-600 to-pink-500 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-md shadow-rose-200",children:"৳"}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-black text-base sm:text-lg text-slate-900 tracking-tight",children:l?"বিকাশে চাঁদা ও অনুদান জমা":"bKash Online Subscription Portal"}),c.jsx("p",{className:"text-xs text-rose-600 font-bold flex items-center gap-1 mt-0.5",children:[c.jsx("span",{className:"inline-block h-2 w-2 rounded-full bg-emerald-500 animate-ping"}),l?"স্বচ্ছ ও তাত্ক্ষণিক ডিজিটাল হিসাব ভেরিফিকেশন":"Secure Instant Digital Clearance"]})]})]}),c.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[c.jsx("span",{className:"hidden sm:inline-block px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-black",children:l?"অফিসিয়াল গেটওয়ে":"Official Gateway"}),onClose&&c.jsx("button",{type:"button",onClick:onClose,title:l?"বন্ধ করুন":"Close",className:"h-9 w-9 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 flex items-center justify-center font-black text-sm shadow-sm cursor-pointer transition-all",children:"✕"})]})]}),c.jsxs(Hg,{mode:"wait",children:[G===1&&c.jsxs(at.form,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},exit:{opacity:0,x:10},transition:{duration:.2,ease:"easeOut"},onSubmit:de,className:"space-y-4",children:[ne&&c.jsxs("div",{className:"p-3 bg-rose-50 text-rose-700 text-xs rounded-xl flex items-center gap-1.5 font-medium border border-rose-200",children:[c.jsx(Mu,{className:"h-4 w-4 text-rose-600 shrink-0"}),c.jsx("span",{children:ne})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5",children:l?"অনুদানের ধরণ নির্বাচন করুন":"Donation Type"}),c.jsxs("div",{className:"grid grid-cols-3 gap-2.5 sm:gap-3",children:[c.jsxs("button",{type:"button",onClick:()=>h("monthly"),className:`py-4 px-2.5 text-xs sm:text-sm font-black rounded-2xl text-center border-2 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 shadow-xs active:scale-95 ${f==="monthly"?"border-rose-600 bg-gradient-to-b from-rose-50 to-pink-50 text-rose-700 shadow-md shadow-rose-100 font-extrabold ring-2 ring-rose-400/30":"border-slate-200 bg-white hover:border-rose-200 hover:bg-rose-50/30 text-slate-700"}`,children:[c.jsx("span",{className:"text-xl",children:"🗓️"}),c.jsx("span",{children:l?"মাসিক চাঁদা":"Monthly Dues"})]}),c.jsxs("button",{type:"button",onClick:()=>h("festival"),className:`py-4 px-2.5 text-xs sm:text-sm font-black rounded-2xl text-center border-2 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 shadow-xs active:scale-95 ${f==="festival"?"border-rose-600 bg-gradient-to-b from-rose-50 to-pink-50 text-rose-700 shadow-md shadow-rose-100 font-extrabold ring-2 ring-rose-400/30":"border-slate-200 bg-white hover:border-rose-200 hover:bg-rose-50/30 text-slate-700"}`,children:[c.jsx("span",{className:"text-xl",children:"🔱"}),c.jsx("span",{children:l?"পূজা অনুদান":"Puja Grant"})]}),c.jsxs("button",{type:"button",onClick:()=>h("voluntary"),className:`py-4 px-2.5 text-xs sm:text-sm font-black rounded-2xl text-center border-2 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 shadow-xs active:scale-95 ${f==="voluntary"?"border-rose-600 bg-gradient-to-b from-rose-50 to-pink-50 text-rose-700 shadow-md shadow-rose-100 font-extrabold ring-2 ring-rose-400/30":"border-slate-200 bg-white hover:border-rose-200 hover:bg-rose-50/30 text-slate-700"}`,children:[c.jsx("span",{className:"text-xl",children:"🤝"}),c.jsx("span",{children:l?"স্বেচ্ছায় দান":"Voluntary"})]})]})]}),f==="monthly"&&c.jsxs("div",{className:"p-3.5 bg-slate-50 rounded-2xl border border-slate-200/60 space-y-3.5",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:l?"আপনার সদস্যের প্রকার নির্বাচন করুন":"Dues Category"}),c.jsxs("div",{className:"flex gap-4",children:[c.jsxs("label",{className:"flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer",children:[c.jsx("input",{type:"radio",name:"feeGroup",checked:p==="general",onChange:()=>g("general"),className:"accent-rose-600 h-4 w-4"}),c.jsx("span",{children:l?"সাধারণ সদস্য (৫০৳ প্রতি মাসে)":"General Member (50 BDT)"})]}),c.jsxs("label",{className:"flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer",children:[c.jsx("input",{type:"radio",name:"feeGroup",checked:p==="student",onChange:()=>g("student"),className:"accent-rose-600 h-4 w-4"}),c.jsx("span",{children:l?"ছাত্র সদস্য (২০৳ প্রতি মাসে)":"Student Member (20 BDT)"})]})]})]}),c.jsxs("div",{className:"grid grid-cols-2 gap-3.5 text-xs font-semibold",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1",children:l?"চাঁদার মাস":"Monthly Dues For"}),c.jsx("select",{value:O,onChange:R=>B(R.target.value),className:"w-full border border-slate-200 bg-white rounded-xl py-2 px-3 focus:outline-none focus:border-rose-500",children:re.map(R=>c.jsx("option",{value:R,children:R},R))})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1",children:l?"বছর":"Year"}),c.jsxs("select",{value:U,onChange:R=>X(R.target.value),className:"w-full border border-slate-200 bg-white rounded-xl py-2 px-3 focus:outline-none focus:border-rose-500",children:[c.jsx("option",{value:"2026",children:"2026"}),c.jsx("option",{value:"2027",children:"2027"})]})]})]})]}),(f==="festival"||f==="voluntary")&&c.jsxs("div",{className:"p-3.5 bg-slate-50 rounded-2xl border border-slate-200/60 space-y-3",children:[c.jsx("label",{className:"block text-xs font-bold text-slate-700",children:l?"অনুদানের মোট পরিমাণ লিখুন (টাকা)":"Enter Donation Amount (BDT/INR)"}),c.jsxs("div",{className:"relative",children:[c.jsx("span",{className:"absolute left-3.5 top-3 text-slate-500 font-bold text-sm",children:"৳"}),c.jsx("input",{type:"number",required:!0,placeholder:l?"যেমন: ৫০০":"e.g. 500",value:x,onChange:R=>b(R.target.value),className:"w-full text-sm font-bold border border-slate-200 rounded-xl pl-8 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-mono"})]}),c.jsx("p",{className:"text-[10px] text-slate-500 leading-normal",children:l?"✓ সংগৃহীত অতিরিক্ত অর্থ সরাসরি শ্রী শ্রী পূজা প্রাঙ্গণের মণ্ডপ, সাউন্ড, প্রসাদ ও দরিদ্র সাহায্যতাকরণ ফান্ডে ব্যবহার হবে।":"✓ Every penny is accounted for with written digital receipts automatically published to notifications."})]}),c.jsxs("div",{className:"bg-rose-50 rounded-2xl p-4.5 border border-rose-100 space-y-2 text-slate-700",children:[c.jsx("span",{className:"text-xs font-black text-rose-800 block",children:l?"📲 বিকাশ সেন্ড মানি নির্দেশনা:":"📲 BKash Send-Money Guide:"}),c.jsxs("ul",{className:"text-[11px] list-disc list-inside space-y-1.5 leading-relaxed text-slate-600",children:[c.jsxs("li",{children:[l?"প্রথমে আপনার বিকাশ অ্যাপ বা ডায়াল ":"Dial *247# or open BKash app and choose ",c.jsx("strong",{children:"Send Money"})]}),c.jsxs("li",{className:"flex flex-wrap items-center justify-between gap-2 mt-2 font-bold text-rose-950 bg-white p-3 rounded-2xl border-2 border-rose-200 shadow-xs",children:[c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("span",{className:"text-base",children:"📱"}),c.jsxs("div",{children:[c.jsx("span",{className:"block text-[10px] text-slate-500 font-extrabold uppercase tracking-wider",children:l?"বিকাশ পার্সোনাল নম্বর (Send Money):":"bKash Personal Mobile:"}),c.jsx("span",{className:"text-rose-700 font-mono text-sm sm:text-base font-black tracking-wide",children:d})]})]}),c.jsxs("button",{type:"button",onClick:Ne,className:"inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all active:scale-95",children:[c.jsx(Zv,{className:"h-3.5 w-3.5"}),c.jsx("span",{children:Z?l?"কপি হয়েছে!":"Copied!":l?"নম্বর কপি করুন":"Copy Number"})]})]}),c.jsx("li",{children:l?"টাকার পরিমাণ লিখুন: "+(f==="monthly"?p==="general"?"৫০৳":"২০৳":"আপনার পছন্দমত"):"Enter exact amount: "+(f==="monthly"?p==="general"?"50 BDT":"20 BDT":"As preferred")}),c.jsx("li",{children:l?"লেনদেন সম্পূর্ণ হলে ট্রানজেকশন আইডি (TxnID) টি কপি করে নিচের বাটনে ক্লিক করুন।":"After sending, click below to verify and complete input."})]})]}),c.jsxs("button",{type:"submit",className:"w-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-black text-sm py-4 rounded-2xl shadow-lg shadow-rose-200 cursor-pointer tracking-wide flex items-center justify-center gap-2 transform active:scale-98 transition-all",children:[c.jsx("span",{children:l?"পরবর্তী ধাপ (ট্রানজেকশন আইডি প্রদান করুন)":"Proceed to TxnID Entry"}),c.jsx("span",{className:"text-lg",children:"➔"})]})]},"step1"),G===2&&c.jsxs(at.form,{initial:{opacity:0,x:10},animate:{opacity:1,x:0},exit:{opacity:0,x:-10},transition:{duration:.2,ease:"easeOut"},onSubmit:Me,className:"space-y-4",children:[ne&&c.jsxs("div",{className:"p-3 bg-rose-50 text-rose-700 text-xs rounded-xl flex items-center gap-1.5 font-medium border border-rose-200",children:[c.jsx(Mu,{className:"h-4 w-4 text-rose-600 shrink-0"}),c.jsx("span",{children:ne})]}),c.jsxs("div",{className:"p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col gap-1 text-xs",children:[c.jsxs("div",{className:"flex justify-between font-bold",children:[c.jsx("span",{className:"text-slate-600",children:l?"পেমেন্ট পদ্ধতি:":"Service Type:"}),c.jsx("span",{className:"text-rose-600",children:"bKash Send Money"})]}),c.jsxs("div",{className:"flex justify-between font-bold",children:[c.jsx("span",{className:"text-slate-600",children:l?"চাঁদা বাবদ পরিমাণ:":"Amount to Verify:"}),c.jsxs("span",{className:"text-slate-900 font-mono",children:["৳",f==="voluntary"||f==="festival"?x:P()]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 mb-1",children:l?"আপনার বিকাশ নম্বর (যেখান থেকে টাকা পাঠিয়েছেন)":"Your BKash Mobile Number"}),c.jsx("input",{type:"tel",required:!0,placeholder:"017XXXXXXXX",value:v,onChange:R=>S(R.target.value),className:"w-full text-sm font-semibold border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-500 font-mono"})]}),c.jsxs("div",{children:[c.jsxs("label",{className:"block text-xs font-bold text-slate-500 mb-1 flex items-center justify-between",children:[c.jsx("span",{children:l?"বিকাশ ট্রানজেকশন আইডি (TxnID)":"BKash Transaction ID"}),c.jsx("span",{className:"text-[10px] text-slate-400 font-normal",children:"e.g. BKx72A99Y"})]}),c.jsx("input",{type:"text",required:!0,placeholder:"যেমন: BKA48D3F9J",value:T,onChange:R=>C(R.target.value.toUpperCase().replace(/\s+/g,"")),className:"w-full text-sm font-extrabold border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-500 uppercase font-mono tracking-widest text-slate-900"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 mb-1",children:l?"📅 টাকা দেওয়ার তারিখ *":"📅 Payment Date *"}),c.jsx("input",{type:"date",required:!0,value:payDate,max:new Date().toISOString().slice(0,10),onChange:R=>setPayDate(R.target.value),className:"w-full text-sm font-bold border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-500 text-slate-900"})]}),c.jsxs("div",{className:"p-3 rounded-xl bg-amber-50 border-2 border-amber-300 space-y-2",children:[c.jsx("label",{className:"block text-xs font-black text-amber-950",children:l?"📎 টাকা পাঠানোর প্রমাণ: ছবি অথবা PDF (আবশ্যক *)":"📎 Payment Proof: Image or PDF (Required *)"}),c.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[c.jsxs("label",{className:"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border-2 border-amber-400 text-amber-950 hover:bg-amber-100 text-xs font-extrabold cursor-pointer shadow-xs",children:[c.jsx("span",{children:proofMime==="application/pdf"?"📄":"🖼️"}),c.jsx("span",{children:proofImg?(l?"ফাইল পরিবর্তন করুন":"Change File"):(l?"ছবি / PDF আপলোড করুন *":"Upload Image / PDF *")}),c.jsx("input",{type:"file",accept:"image/png,image/jpeg,image/webp,image/gif,application/pdf,.pdf",onChange:onProofFile,className:"hidden"})]}),proofImg&&c.jsxs("div",{className:"flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-emerald-300",children:[proofMime==="application/pdf"?c.jsxs("span",{className:"text-xs font-black text-rose-700",children:["📄 ",proofName||"receipt.pdf"]}):c.jsx("img",{src:proofImg,alt:"bKash proof",className:"h-10 w-10 rounded-lg object-cover border border-amber-300"}),c.jsx("button",{type:"button",onClick:()=>openSabsProofPreview(proofImg,proofName,l),className:"px-2 py-1 rounded bg-sky-100 text-sky-900 text-[10px] font-bold cursor-pointer",children:l?"দেখুন":"View"}),c.jsx("button",{type:"button",onClick:()=>{setProofImg("");setProofName("");setProofMime("")},className:"px-2 py-1 rounded bg-rose-100 text-rose-700 text-[10px] font-bold cursor-pointer",children:"✕"})]})]}),c.jsx("p",{className:"text-[10px] text-amber-900 leading-snug font-semibold",children:l?"⚠️ ৫ সদস্যের বিশেষ পরিষদের যেকোনো একজন আপনার TxnID, তারিখ ও প্রমাণ ফাইল (ছবি/PDF) যাচাই করে গ্রহণ করলে আপনার আইডিতে নোটিফিকেশন ও অফিশিয়াল রসিদ/মেমো চলে আসবে।":"⚠️ Once any member of the 5-member Special Council verifies & approves your TxnID, date & proof, a notification and official receipt/memo will be sent to your account."})]}),c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{type:"button",onClick:()=>L(1),className:"flex-1 py-3.5 bg-slate-100 border border-slate-300 text-slate-800 rounded-xl text-xs font-bold hover:bg-slate-200 cursor-pointer",children:l?"পিছনে যান":"Go Back"}),c.jsx("button",{type:"submit",disabled:Q,className:"flex-2 bg-rose-600 hover:bg-rose-700 text-white py-3.5 rounded-xl text-xs font-bold cursor-pointer flex items-center justify-center gap-2",children:Q?c.jsx("div",{className:"h-4 w-4 border-2 border-white border-t-transparent animate-spin rounded-full"}):c.jsxs(c.Fragment,{children:[c.jsx(rx,{className:"h-4 w-4"}),c.jsx("span",{children:l?"পেমেন্ট ভেরিফাই করুন":"Confirm verification"})]})})]})]},"step2"),G===3&&c.jsxs(at.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},className:"text-center py-6 space-y-4",children:[c.jsx("div",{className:"h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto",children:c.jsx(ld,{className:"h-10 w-10 text-green-600"})}),c.jsxs("div",{className:"space-y-1",children:[c.jsx("span",{className:"inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[11px] font-black mb-1",children:l?"⏳ যাচাইয়ের অপেক্ষায় (Pending Approval)":"⏳ Pending Admin Verification"}),c.jsx("h4",{className:"text-lg font-black text-slate-800",children:l?"বিকাশ তথ্য যাচাইয়ের জন্য জমা হয়েছে!":"Payment Submitted for Verification!"}),c.jsx("p",{className:"text-xs text-slate-600 leading-normal max-w-sm mx-auto",children:l?"আপনার বিকাশ TxnID, তারিখ ও প্রমাণ (ছবি/PDF) পেন্ডিং তালিকায় জমা হয়েছে। ৫ সদস্যের বিশেষ পরিষদের কেউ যাচাই করে গ্রহণ করলেই আপনার আইডিতে নোটিফিকেশন ও সুন্দর রসিদ/মেমো চলে আসবে।":"Your TxnID, date & proof (image/PDF) are pending. Once verified by the 5-member Special Council, your notification and official receipt/memo will arrive."})]}),c.jsxs("div",{className:"border border-dashed border-slate-300 rounded-2xl p-4 max-w-xs mx-auto text-left space-y-1.5 text-xs text-slate-600 bg-amber-50/40",children:[c.jsxs("div",{className:"flex justify-between font-bold",children:[c.jsx("span",{children:"আইডি:"}),c.jsx("span",{className:"font-mono text-slate-900",children:a.id})]}),c.jsxs("div",{className:"flex justify-between font-bold",children:[c.jsx("span",{children:"টাকার পরিমাণ:"}),c.jsxs("span",{className:"font-mono text-slate-900",children:["৳",f==="voluntary"||f==="festival"?x:P()]})]}),c.jsxs("div",{className:"flex justify-between font-bold",children:[c.jsx("span",{children:"বিকাশ TxnID:"}),c.jsx("span",{className:"font-mono text-rose-600 uppercase font-black",children:T})]}),c.jsxs("div",{className:"flex justify-between font-bold",children:[c.jsx("span",{children:"অবস্থা:"}),c.jsx("span",{className:"text-amber-700 font-black",children:l?"⏳ যাচাইয়ের অপেক্ষায়":"⏳ Pending"})]})]}),c.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2.5",children:[onClose&&c.jsx("button",{type:"button",onClick:onClose,className:"inline-flex items-center gap-1.5 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer",children:l?"← মূল পাতায় ফিরুন":"← Back to Portal"}),c.jsxs("button",{type:"button",onClick:()=>{L(1),k(""),C(""),setProofImg(""),setProofName(""),setProofMime(""),setPayDate(new Date().toISOString().slice(0,10))},className:"inline-flex items-center gap-1.5 px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer",children:[c.jsx(M1,{className:"h-4 w-4"}),c.jsx("span",{children:l?"নতুন চাঁদা প্রদান করুন":"Record another donation"})]})]})]},"step3")]}),myPays.length>0&&c.jsxs("div",{className:"mt-6 pt-5 border-t border-rose-100 space-y-2.5",children:[c.jsx("h4",{className:"text-xs font-black text-slate-700 uppercase tracking-wider",children:l?"📋 আপনার সাম্প্রতিক পেমেন্ট ও যাচাইয়ের অবস্থা":"📋 Your Payment & Verification Status"}),c.jsx("div",{className:"space-y-2 max-h-60 overflow-y-auto",children:myPays.slice(0,8).map(mp=>c.jsxs("div",{className:"p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 text-xs",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"font-bold text-slate-800",children:[mp.month," ",mp.year," • ৳",mp.amount]}),c.jsxs("div",{className:"text-[10px] text-slate-500 font-mono",children:["TxnID: ",mp.receiptNo||"-",mp.paymentDate?` • তারিখ: ${mp.paymentDate}`:"",mp.senderPhone?` • ${mp.senderPhone}`:""]}),mp.memoNote&&c.jsxs("div",{className:"text-[10px] text-slate-600 mt-0.5",children:["নোট: ",mp.memoNote]}),mp.status==="rejected"&&mp.rejectedReason&&c.jsxs("div",{className:"text-[10px] text-rose-700 font-bold mt-0.5",children:["কারণ: ",mp.rejectedReason]})]}),c.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[mp.proofImage&&c.jsx("button",{type:"button",onClick:()=>openSabsProofPreview(mp.proofImage,mp.proofName,l),className:"px-2 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 border border-sky-300 text-[10px] font-bold cursor-pointer",children:mp.proofMime==="application/pdf"?"📄 PDF":"🖼️"}),mp.status!=="pending"&&mp.status!=="rejected"&&c.jsx("button",{type:"button",onClick:()=>openSabsPaymentReceipt(mp,a,l,{canEdit:sabsIsPaymentVerifier(a),onUpdated:()=>{loadMyPays();o&&o()}}),className:"px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-extrabold cursor-pointer shadow-xs",children:l?"🧾 রসিদ / মেমো":"🧾 Receipt"}),c.jsx("span",{className:`px-2.5 py-1 rounded-full text-[10px] font-black border ${mp.status==="pending"?"bg-amber-100 text-amber-800 border-amber-300":mp.status==="rejected"?"bg-rose-100 text-rose-800 border-rose-300":"bg-emerald-100 text-emerald-800 border-emerald-300"}`,children:mp.status==="pending"?(l?"⏳ অপেক্ষমাণ":"⏳ Pending"):mp.status==="rejected"?(l?"❌ বাতিল/ভুয়া":"❌ Rejected"):(l?"✅ গৃহীত":"✅ Approved")})]})]},mp.id))})]})]})}function $N({lang:a}){const i=a==="bn",[o,l]=M.useState(!1),d=[{id:"intro",title:i?"🔱 ভূমিকা ও মূল উদ্দেশ্য":"Bylaws Introduction & Main Objectives",icon:ox,content:i?"সনাতন ধর্মের ঐতিহ্য, সংস্কৃতি, ভ্রাতৃত্ব, ঐক্য ও সামাজিক সম্প্রীতি রক্ষার লক্ষ্যে “সাদীনগর অগ্নি বীর সংঘ” প্রতিষ্ঠিত হয়। কালী পূজা, সরস্বতী পূজা ও অন্যান্য ধর্মীয় অনুষ্ঠান সুন্দর ও শৃঙ্খলাপূর্ণভাবে পরিচালনার উদ্দেশ্যে এই “ধর্মসংহিতা” প্রণয়ন করা হলো।":"Sadinagar Agni Veer Sangha is established with the strict vows of preserving Sanatan Dharma traditions, unity, fraternity and social harmony. This divine code of conduct ensures absolute transparency for monthly Pujas.",bullets:i?["সনাতন ধর্মীয় অনুষ্ঠান সুষ্ঠুভাবে পরিচালনা করা।","গ্রামের সনাতনী সমাজের মধ্যে ঐক্য ও ভ্রাতৃত্ব বজায় রাখা।","ধর্মীয় ও সামাজিক সেবামূলক কাজ করা।","নতুন প্রজন্মকে ধর্মীয় ও নৈতিক শিক্ষায় উৎসাহিত করা।","সংঘের মর্যাদা, শৃঙ্খলা ও ঐতিহ্য রক্ষা করা।"]:["To elegantly administer Sanatan religious festivals.","Maintain harmonious unity & brotherly ties within the village society.","Undertake religious philanthropic services.","Nurture Vedic moral virtues in the youth generation.","Uphold structural discipline and pride of our Sangha."]},{id:"dues",title:i?"🔱 মাসিক চাঁদা ও আর্থিক বিধি":"Monthly Subscriptions & Financial Bylaws",icon:Jv,content:i?"সংঘের অর্থ সচ্ছ প্রক্রিয়ার সাথে শুধুমাত্র পূজার প্রতিমা তৈরি, প্রসাদ সামগ্রী বিতরণ, আলোকসজ্জা এবং জরুরি উন্নায়ন তহবিলে প্রয়োগ করা হবে।":"All accumulated subscriptions are strict holy funds utilized solely for making divine idols, distributing holy Prasad, and Emergency development funds.",bullets:i?["সাধারণ সদস্য মাসিক চাঁদা: ৫০ টাকা (BDT/INR)","ছাত্র সদস্য মাসিক চাঁদা: ২০ টাকা (BDT/INR)","বিশেষ পূজা বা উৎসবের অনুদান: সামর্থ্য অনুযায়ী ১০০ টাকা থেকে ৫০০ টাকা","অর্থ ব্যবহারের খাত: প্রতিমা ও সাজসজ্জা, প্রসাদ বিতরণ, মাইক ও লাইট, জরুরি সংঘ উন্নয়ন তহবিল।"]:["General Working Member subscription: 50 BDT / month.","Student Member subscription: 20 BDT / month.","Special Festive contribution: 100 to 500 BDT based on financial capacity.","Permitted Expense channels: Sanctum decoration, Puja Prasad, sounds, stage setup, emergency welfare."]},{id:"pillars",title:i?"🔱 নীতিনির্ধারণী পরিষদ (স্থায়ী)":"High Council / Golden Tier Assembly",icon:rd,content:i?"সংঘের সর্বোচ্চ সিদ্ধান্ত গ্রহণকারী পরিষদ (৫ জন বিশিষ্ট ব্যক্তি থাকবেন যার মধ্যে ২ জন সর্বময় কর্তা):":"The supreme core decision makers are 5 Permanent Guardians with absolute veto powers over rules:",bullets:i?["১। প্রধান নীতি নিয়ন্ত্রক","২। প্রধান সমন্বয়ক","৩। ধর্ম ও ঐতিহ্য রক্ষক","৪। মহা নীতিনির্ধারক","৫। প্রধান অভিভাবক","ক্ষমতা: সংঘের গঠনতন্ত্র সংরক্ষণ, নিয়ম পরিবর্তন, জরুরি সভা আহ্বান এবং নীতিনির্ধারণী বিষয়ে চূড়ান্ত সিদ্ধান্ত প্রদানের ক্ষমতা রয়েছে।"]:["1. Chief Policy Controller (প্রধান নীতি নিয়ন্ত্রক)","2. Chief Coordinator (প্রধান সমন্বয়ক)","3. Dharma & Heritage Protector (ধর্ম ও ঐতিহ্য রক্ষক)","4. Grand Decision Maker (মহা নীতিনির্ধারক)","5. Chief Guardian / Patron (প্রধান অভিভাবক)","Powers: Amend bylaws, call emergency boards, resolve disputes, direct general assembly."]},{id:"committee",title:i?"🔱 পরিচালনা কমিটি":"Working Committee (Silver Tier Council)",icon:Br,content:i?"সংঘের দৈনন্দিন কাজ, হিসাব রাখা ও উৎসব তদারকির জন্য পরিচালনা কমিটির দায়িত্বসমূহ:":"The administrative working body handling accounts, communications, and daily affairs:",bullets:i?["১। সভাপতি — সকল কার্যক্রম তদারকি ও সভার সভাপতিত্ব করবেন।","২। সহ-সভাপতি — সভাপতির অনুপস্থিতিতে দায়িত্ব পালন ও সহায়তা করবেন।","৩। সাধারণ সম্পাদক — সকল সভা, নথি ও দৈনন্দিন কার্যক্রম পরিচালনা করবেন।","৪। সহ-সাধারণ সম্পাদক — সাধারণ সম্পাদককে কার্যক্রমে সহায়তা করবেন।","৫। সাংগঠনিক সম্পাদক — সংঘের সাংগঠনিক বিস্তার ও সদস্য সমন্বয় করবেন।","৬। সহ-সাংগঠনিক সম্পাদক — সাংগঠনিক কার্যক্রমে সহায়তা করবেন।","৭। অর্থ সম্পাদক — সংঘের চাঁদা, অনুদান ও আয়-ব্যয়ের স্বচ্ছ হিসাব রাখবেন।","৮। সহ-অর্থ সম্পাদক — অর্থ সম্পাদককে হিসাব সংরক্ষণে সহায়তা করবেন।","৯। দপ্তর সম্পাদক — সদস্য তালিকা, কাগজপত্র ও দপ্তর সংরক্ষণ করবেন।","১০। প্রচার সম্পাদক — বিজ্ঞপ্তি, অনুষ্ঠান ও সামাজিক যোগাযোগ মাধ্যমে প্রচারণা চালাবেন।","১১। ধর্ম ও সাংস্কৃতিক সম্পাদক — পূজা, ধর্মীয় ও সাংস্কৃতিক অনুষ্ঠান পরিচালনা করবেন।","১২। সমাজকল্যাণ সম্পাদক — মানবিক সেবা ও সমাজকল্যাণমূলক কাজ তদারকি করবেন।","১৩। ক্রীড়া সম্পাদক — ক্রীড়া ও যুব উন্নয়নমূলক আয়োজন পরিচালনা করবেন।","১৪। তথ্য ও প্রযুক্তি সম্পাদক — ডিজিটাল পোর্টাল, আইডি কার্ড ও প্রযুক্তি সহায়তা প্রদান করবেন।","১৫। কার্যকরী সদস্য — সংঘের সকল কাজে সক্রিয় অংশগ্রহণ ও সহায়তা করবেন।"]:["1. President (সভাপতি)","2. Vice-President (সহ-সভাপতি)","3. General Secretary (সাধারণ সম্পাদক)","4. Joint General Secretary (সহ-সাধারণ সম্পাদক)","5. Organizing Secretary (সাংগঠনিক সম্পাদক)","6. Assistant Organizing Secretary (সহ-সাংগঠনিক সম্পাদক)","7. Finance Secretary (অর্থ সম্পাদক)","8. Assistant Finance Secretary (সহ-অর্থ সম্পাদক)","9. Office Secretary (দপ্তর সম্পাদক)","10. Publicity Secretary (প্রচার সম্পাদক)","11. Religious & Cultural Secretary (ধর্ম ও সাংস্কৃতিক সম্পাদক)","12. Social Welfare Secretary (সমাজকল্যাণ সম্পাদক)","13. Sports Secretary (ক্রীড়া সম্পাদক)","14. Information & Technology Secretary (তথ্য ও প্রযুক্তি সম্পাদক)","15. Executive Member (কার্যকরী সদস্য)"]},{id:"discipline",title:i?"🔱 শৃঙ্খলা ও কঠোর বিধান":"Discipline, Audits & Penal Code",icon:E1,content:i?"নিয়ম লঙ্ঘন করলে সংঘের শুচিতা রক্ষার্থে নিচে বর্ণিত শৃঙ্খলা প্রয়োগ করা হবে:":"To preserve sanctity, the council maintains a zero-tolerance policy for financial fraud or misconduct:",bullets:i?["মৌখিক ও লিখিত সতর্কতা: প্রথম ও দ্বিতীয় বার শৃঙ্খলার উপদেশ প্রদানের জন্য।","আর্থিক জরিমানা: ৫০ টাকা থেকে ২০০ টাকা পর্যন্ত জরিমানা করা হতে পারে।","গুরুতর নিষিদ্ধ কাজ: টাকা আত্মসাৎ, বিশৃঙ্খলা সৃষ্টি, ধর্মীয় অনুভূতিতে আঘাত, সদস্যদের পরনিন্দা বা অপমান।","শাস্তি: গুরুতর সীমালঙ্ঘনে সদস্যপদ সাময়িক বা চিরস্থায়ীভাবে বাতিল করা হবে।"]:["First/Second violation: Written & verbal counseling with warning.","Third violation: Monetary penalty from 50 to 200 BDT to be donated to Temple Fund.","Strictly Prohibited Acts: Embezzlement, mutual physical clashes, provoking religious hatred, insulting community members.","Severe Punishment: Definite permanent termination from Sadinagar Sangha."]}];return c.jsxs("div",{id:"constitution-view-stage",className:"bg-white rounded-3xl border border-orange-100 p-6 md:p-8 shadow-sm space-y-8",children:[c.jsxs("div",{className:"text-center space-y-3 max-w-2xl mx-auto pb-4 border-b border-orange-100 relative",children:[c.jsx("div",{className:"text-4xl",children:"🕉️"}),c.jsx("h2",{className:"text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-orange-600 via-amber-600 to-rose-700 bg-clip-text text-transparent drop-shadow-sm font-sans",children:i?"সাদীনগর অগ্নি বীর সংঘ ধর্মসংহিতা":"Sadinagar Agni Veer Sangha Dharma Samhita"}),c.jsx("p",{className:"inline-block px-4 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-xs sm:text-sm font-extrabold text-orange-800 tracking-wide shadow-xs",children:i?"(গঠনতন্ত্র, নীতিমালা ও শৃঙ্খলা বিধি - স্থাপিত ২০২২)":"(Constitution, Bylaws & Structural Ethics - ESTD 2022)"}),c.jsx("div",{className:"h-0.5 w-24 bg-gradient-to-r from-amber-500 to-rose-600 mx-auto mt-2"})]}),c.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:d.map((f,h)=>{const p=f.icon;return c.jsxs("div",{className:"bg-amber-50/20 hover:bg-amber-50/50 border border-orange-50 rounded-2xl p-5 sm:p-6 transition-colors shadow-xs flex flex-col justify-between",children:[c.jsxs("div",{className:"space-y-3",children:[c.jsxs("div",{className:"flex items-center gap-2.5",children:[c.jsx("div",{className:"h-9 w-9 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center",children:c.jsx(p,{className:"h-5 w-5"})}),c.jsx("h3",{className:"font-extrabold text-sm sm:text-base text-slate-800",children:f.title})]}),c.jsx("p",{className:"text-xs text-slate-600 leading-relaxed italic",children:f.content}),c.jsx("ul",{className:"space-y-2 pt-1",children:f.bullets.map((g,x)=>c.jsxs("li",{className:"flex gap-2 text-xs sm:text-sm text-slate-700 leading-normal",children:[c.jsx("span",{className:"text-orange-500 font-bold",children:"▪"}),c.jsx("span",{children:g})]},x))})]}),c.jsx("div",{className:"text-[10px] text-slate-400 font-serif mt-4 text-right",children:i?`অধ্যায় ০${h+1}`:`Chapter 0${h+1}`})]},f.id)})}),c.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-stone-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 text-center mt-6 relative overflow-hidden",children:[c.jsx("div",{className:"absolute top-0 right-0 -translate-y-6 translate-x-6 opacity-5",children:c.jsx(_r,{className:"h-48 w-48 text-white"})}),c.jsxs("div",{className:"max-w-xl mx-auto space-y-3",children:[c.jsxs("h4",{className:"text-sm font-black text-orange-400 uppercase tracking-widest flex items-center justify-center gap-1.5",children:["🔱 ",i?"সংঘের পবিত্র শপথ":"THE SACRED OATH OF AGNI VEERS"]}),c.jsx("p",{className:"font-serif italic text-xs sm:text-sm text-slate-300 leading-relaxed",children:i?"“আমরা সনাতন ধর্মের আদর্শ, ঐক্য, শৃঙ্খলা ও মানবসেবার পথ অনুসরণ করে সাদীনগর অগ্নি বীর সংঘের সম্মান ও মর্যাদা রক্ষায় সর্বদা ঐক্যবদ্ধ থাকবো এবং ধর্মসংহিতার নিয়মাবলী বিনম্রতায় মেনে চলবো।”":"“Following the glorious path of Vedic values, absolute unity, selfless service, and humble discipline, we swear to protect the honor of Sadinagar Agni Veer Sangha forever.”"}),c.jsx("div",{className:"h-0.5 w-16 bg-slate-800 mx-auto my-3"}),c.jsx("div",{className:"flex justify-center items-center",children:o?c.jsxs("div",{className:"inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 px-5 py-2.5 rounded-full text-xs font-black shadow-inner",children:[c.jsx(Rv,{className:"h-4 w-4 text-emerald-400"}),c.jsx("span",{children:i?"সদস্য হিসেবে শপথ সাক্ষরিত!":"Oath of Brotherhood Signed!"})]}):c.jsxs("button",{onClick:()=>l(!0),className:"bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all tracking-wider uppercase cursor-pointer shadow-md flex items-center gap-2",children:[c.jsx("span",{children:i?"আমি শপথ গ্রহণ করছি":"I take this solemn pledge"}),c.jsx("span",{children:"🤝"})]})})]})]})]})}
function sabsGetBengaliDate(dt, isBn) {
  const bnDigits = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  const toBnNum = n => String(n).replace(/\d/g, d => bnDigits[Number(d)]);
  const bnMonths = ["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"];
  const enMonths = ["Boishakh","Jyoishtho","Ashar","Srabon","Bhadro","Ashwin","Kartik","Agrahayan","Poush","Magh","Falgun","Chaitra"];
  const bnDays = ["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
  const enDays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const bnSeasons = ["গ্রীষ্মকাল","বর্ষাকাল","শরৎকাল","হেমন্তকাল","শীতকাল","বসন্তকাল"];
  const enSeasons = ["Grishmo (Summer)","Borsha (Monsoon)","Shorot (Autumn)","Hemonto (Late Autumn)","Sheet (Winter)","Boshonto (Spring)"];
  const gY = dt.getFullYear(), gM = dt.getMonth(), gD = dt.getDate();
  const startYear = (gM > 3 || (gM === 3 && gD >= 14)) ? gY : gY - 1;
  const bYear = startYear - 593;
  let diffDays = Math.round((Date.UTC(gY, gM, gD) - Date.UTC(startYear, 3, 14)) / 86400000);
  if (diffDays < 0) diffDays = 0;
  const leapY = startYear + 1;
  const isLeap = (leapY % 4 === 0 && leapY % 100 !== 0) || (leapY % 400 === 0);
  const mLens = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, isLeap ? 30 : 29, 30];
  let mIdx = 0;
  while (mIdx < 11 && diffDays >= mLens[mIdx]) {
    diffDays -= mLens[mIdx];
    mIdx++;
  }
  const bDay = diffDays + 1;
  const sIdx = Math.floor(mIdx / 2);
  const wIdx = dt.getDay();
  return {
    day: bDay,
    monthIndex: mIdx,
    year: bYear,
    dateText: isBn ? (toBnNum(bDay) + " " + bnMonths[mIdx] + " " + toBnNum(bYear) + " বঙ্গাব্দ") : (bDay + " " + enMonths[mIdx] + " " + bYear + " BS"),
    weekday: isBn ? bnDays[wIdx] : enDays[wIdx],
    season: isBn ? bnSeasons[sIdx] : enSeasons[sIdx]
  };
}
function WN({currentUser:a,lang:i,onUpdateUser:o,onOpenSettings}){const l=i==="bn",[d,f]=M.useState("overview"),navSub=ns=>{if(ns===d)return;try{window.history.pushState({sabsSub:ns,sabsTab:"home"},"")}catch{}f(ns)},[wnEditReg,setWnEditReg]=M.useState(!1),[wnEditMsg,setWnEditMsg]=M.useState(""),[wnNow,setWnNow]=M.useState(()=>new Date()),[wnMeetings,setWnMeetings]=M.useState([]),[wnContacts,setWnContacts]=M.useState([]),[h,p]=M.useState(""),[g,x]=M.useState(""),[b,v]=M.useState(""),[S,T]=M.useState(!1),[C,O]=M.useState(""),[B,U]=M.useState("");M.useEffect(()=>{const tm=setInterval(()=>setWnNow(new Date()),60000);fetch("/api/meetings").then(r=>r.json()).then(d=>{if(Array.isArray(d))setWnMeetings(d)}).catch(()=>{});fetch("/api/members").then(r=>r.json()).then(d=>{if(Array.isArray(d)){const admins=d.filter(m=>m.status==="active"&&(m.role==="super_admin"||m.role==="admin")).slice(0,4);setWnContacts(admins)}}).catch(()=>{});return()=>clearInterval(tm)},[a.role]);const bnCal=sabsGetBengaliDate(wnNow,l),gregStr=wnNow.toLocaleDateString(l?"bn-BD":"en-US",{day:"numeric",month:"long",year:"numeric"});M.useEffect(()=>{const onPop=e=>{const st=e.state;if(st&&st.sabsSub){f(st.sabsSub)}else if(d!=="overview"){f("overview")}};const onEsc=e=>{if(e.key==="Escape"&&d!=="overview"&&!document.querySelector(".fixed.inset-0.z-50"))f("overview")};window.addEventListener("popstate",onPop);window.addEventListener("keydown",onEsc);return()=>{window.removeEventListener("popstate",onPop);window.removeEventListener("keydown",onEsc)}},[d]);const X=[...wnMeetings.slice(0,3).map(m=>({name:m.title,date:m.date+(m.time?" ("+m.time+")":""),desc:m.description||(m.location||"")})),...(l?[{name:"বার্ষিক দুর্গাপূজা ২০২৬ প্রস্তুতি",date:"অক্টোবর ১১, ২০২৬",desc:"শারদীয় দুর্গোৎসবের শুভ পরিকল্পনা ও বাজেট প্রণয়ন সভা।"},{name:"মাসিক সাধারণ সভা",date:"প্রতি মাসের ১ম রবিবার",desc:"সদস্যগণের উপস্থিতিতে পূর্ববর্তী মাসের হিসাব ও কার্যক্রম পর্যালোচনা।"},{name:"মহালয়া ও বিশেষ আরতি",date:"অক্টোবর ৮, ২০২৬",desc:"ভোর ৫:৩০ টায় চণ্ডীপাঠ ও আরতি উৎসব।"}]:[{name:"Annual Durga Puja 2026",date:"Oct 11, 2026",desc:"Grand autumn celebration planning and budget discussion."},{name:"Monthly General Meeting",date:"1st Sunday of Month",desc:"Review of previous month's ledger, events, and future schedules."},{name:"Mahalaya Special Prayer",date:"Oct 8, 2026",desc:"Special morning prayers and hymns chanting at the Sangha Temple."}])].slice(0,3),G=(wnContacts.length>0?wnContacts.map((m,idx)=>({name:m.name,designation:m.customDesignation||m.committeePosition||(m.role==="super_admin"?(l?"সুপার অ্যাডমিন":"Super Admin"):(l?"পরিচালক (Admin)":"Admin")),phone:m.phone||"+8801616227973",icon:[rd,Av,ox,Br][idx%4]})):[{name:l?"সংঘ হেল্পলাইন (পরিচালনা পর্ষদ)":"Sangha Helpline Desk",designation:l?"প্রধান পরিচালক ও অর্থ সহায়তা":"Chief Organizer & Treasury",phone:"+8801616227973",icon:rd}]),L=l?["সাধারণ সদস্যদের প্রতি মাসের ১০ তারিখের মধ্যে সাধারণ চাঁদার ৫০৳ টাকা ডিজিটাল পোর্টালে অথবা কোষাধ্যক্ষের কাছে নগদ প্রদান করতে হবে। ছাত্র সদস্যদের জন্য চাঁদা ২০৳ টাকা।","বিকাশ পেমেন্ট করার জন্য সরাসরি '+৮৮০১৬১৬২২৭৯৭৩' নম্বরে সেন্ড মানি করে ট্রানজেকশন আইডি পোর্টালে ইনপুট করুন।","জরুরি প্রয়োজনে বা উৎসবের বিশেষ চাঁদা সাধারণ সভায় আলোচনার পর সবার সম্মতিক্রমে নির্ধারণ করা হবে।","সদস্যদের প্রোফাইল পিন কোড অত্যন্ত গোপনীয়, এটি কারও সাথে শেয়ার করবেন না।"]:["General members: 50 BDT/month contribution by 10th of every month. Student members: 20 BDT/month only.","For instant bKash payment: Send Money directly to '+8801616227973' and paste transaction verification key.","Special puja donations (100 to 500 BDT) are recorded on consensus with general advisor.","Your PIN is secret and private. Keep it safe to avoid payment record tampering."];return c.jsxs("div",{id:"home-view-stage",className:"space-y-6 pb-10 font-sans",children:[c.jsxs("div",{className:"relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 via-rose-600 to-amber-700 text-white p-6 sm:p-8 lg:p-10 shadow-lg shadow-orange-500/10",children:[c.jsx("div",{className:"absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-10 pointer-events-none",children:c.jsx(_r,{className:"h-64 w-64"})}),c.jsxs("div",{className:"relative z-10 max-w-3xl space-y-4",children:[c.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md",children:[c.jsx("span",{className:"h-2 w-2 rounded-full bg-amber-400 animate-ping"}),l?"সদস্য পোর্টালে স্বাগতম":"Welcome to the Ashram Portal"]}),c.jsx("h2",{className:"text-2xl sm:text-4xl font-extrabold tracking-tight",children:l?`নমস্কার, ${a.name}!`:`Namaste, ${a.name}!`}),a.username&&c.jsxs("div",{className:"inline-flex items-center gap-2 bg-white/15 border border-white/25 px-3 py-1 rounded-xl text-xs font-bold text-amber-100",children:[c.jsx("span",{className:"text-amber-300",children:l?"👤 আপনার লগইন ইউজারনেম:":"👤 Your Login Username:"}),c.jsx("span",{className:"font-mono font-black text-white select-all",children:a.username})]}),c.jsx("p",{className:"text-orange-50 text-sm sm:text-base leading-relaxed font-semibold",children:l?"সাদীনগর অগ্নি বীর সংঘের ডিজিটাল পোর্টালে আপনাকে আন্তরিক স্বাগতম। আপনার সততা ও চাঁদার পরম অবদান আমাদের বার্ষিক পূজা সুন্দর ও শৃঙ্খলাপূর্ণভাবে পরিচালনা করতে শক্তি যোগায়!":"Welcome to the Unified Portal of Sadinagar Agni Veer Sangha. Explore your digital membership card, record your monthly subscription via bKash, and keep track of accounts transparently."}),c.jsxs("div",{className:"pt-2 flex flex-wrap gap-4 text-xs font-bold",children:[c.jsxs("div",{className:"flex items-center gap-1.5 bg-black/15 px-3 py-2 rounded-xl",children:[c.jsx(b1,{className:"h-4 w-4 text-amber-300"}),c.jsx("span",{children:l?"সাদীনগর, শান্তিরহাট, ভূজপুর, ফটিকছড়ি, চট্টগ্রাম":"Sadinagar, Chattogram, BD"})]}),c.jsxs("div",{className:"flex items-center gap-1.5 bg-black/15 px-3 py-2 rounded-xl",children:[c.jsx(Cu,{className:"h-4 w-4 text-amber-300"}),c.jsx("span",{children:l?"প্রতিষ্ঠা: ২০২২ সাল":"ESTD: 2022"})]}),c.jsxs("div",{id:"wn-bengali-date-badge",className:"flex flex-wrap items-center gap-2 bg-amber-950/55 border border-amber-300/40 px-3.5 py-2 rounded-xl text-amber-100 shadow-xs",children:[c.jsx("span",{className:"text-amber-300 font-black",children:l?"🗓️ বাংলা তারিখ:":"🗓️ Bengali Date:"}),c.jsx("span",{className:"text-white font-black tracking-wide",children:bnCal.dateText}),c.jsx("span",{className:"text-amber-200/90",children:`· ${bnCal.weekday} · ${bnCal.season}`}),c.jsx("span",{className:"text-orange-200/80 text-[11px]",children:`(${gregStr})`})]})]})]})]}),c.jsxs("div",{className:"bg-orange-50/70 p-2.5 rounded-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 shadow-sm border border-orange-200/80",children:[c.jsxs("button",{onClick:()=>navSub("overview"),className:`text-xs font-black py-3.5 px-3 rounded-xl border-2 transition-all cursor-pointer shadow-sm ${d==="overview"?"bg-gradient-to-br from-orange-500 to-rose-600 text-white border-orange-600 shadow-md ring-2 ring-orange-300 font-extrabold":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700"}`,children:["🏠 ",l?"সংক্ষিপ্ত বিবরণ":"Overview"]}),c.jsxs("button",{onClick:()=>navSub("idcard"),className:`text-xs font-black py-3.5 px-3 rounded-xl border-2 transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5 ${d==="idcard"?"bg-gradient-to-br from-orange-500 to-rose-600 text-white border-orange-600 shadow-md ring-2 ring-orange-300 font-extrabold":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700"}`,children:["📇 ",l?"আমার আইডি কার্ড":"My ID Card",c.jsx("span",{className:"hidden sm:inline bg-orange-100 text-orange-800 text-[9px] px-1.5 rounded-full uppercase scale-90",children:a.cardType||"normal"})]}),c.jsxs("button",{onClick:()=>navSub("bkash"),className:`text-xs font-black py-3.5 px-3 rounded-xl border-2 transition-all cursor-pointer shadow-sm ${d==="bkash"?"bg-gradient-to-br from-orange-500 to-rose-600 text-white border-orange-600 shadow-md ring-2 ring-orange-300 font-extrabold":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700"}`,children:["📲 ",l?"বিকাশ চাঁদা জমা":"bKash Donation"]}),c.jsxs("button",{onClick:()=>navSub("constitution"),className:`text-xs font-black py-3.5 px-3 rounded-xl border-2 transition-all cursor-pointer shadow-sm ${d==="constitution"?"bg-gradient-to-br from-orange-500 to-rose-600 text-white border-orange-600 shadow-md ring-2 ring-orange-300 font-extrabold":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700"}`,children:["📜 ",l?"সংঘের ধর্মসংহিতা":"Constitution Book"]})]}),c.jsxs("div",{className:"transition-all duration-300 space-y-4",children:[d!=="overview"&&c.jsxs("div",{className:"flex items-center justify-between gap-3 bg-white border-2 border-orange-200 rounded-2xl px-4 py-2.5 shadow-sm",children:[c.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[c.jsx("button",{type:"button",onClick:()=>navSub("overview"),className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-300 text-xs font-extrabold cursor-pointer transition-all shrink-0",children:l?"← ফিরে যান":"← Back"}),c.jsx("span",{className:"text-xs sm:text-sm font-black text-slate-800 truncate",children:d==="idcard"?(l?"🪪 ডিজিটাল সদস্য আইডি কার্ড":"🪪 Digital Member ID Card"):d==="bkash"?(l?"📱 বিকাশ পেমেন্ট পোর্টাল":"📱 bKash Payment Portal"):d==="constitution"?(l?"📜 সংঘের গঠনতন্ত্র ও নিয়মাবলী":"📜 Sangha Constitution"):(l?"🔑 গোপন পিন পরিবর্তন":"🔑 Change Secret PIN")})]}),c.jsx("button",{type:"button",onClick:()=>navSub("overview"),title:l?"বন্ধ করে মূল পাতায় ফিরুন":"Close",className:"h-9 w-9 shrink-0 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 flex items-center justify-center font-black text-sm shadow-sm cursor-pointer transition-all",children:"✕"})]}),d==="overview"&&c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn",children:[c.jsxs("div",{className:"lg:col-span-2 space-y-6",children:[wnEditMsg&&c.jsxs("div",{className:"p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between",children:[c.jsx("span",{children:wnEditMsg}),c.jsx("button",{onClick:()=>setWnEditMsg(""),className:"font-black cursor-pointer",children:"✕"})]}),c.jsxs("div",{className:"bg-white rounded-2xl border border-orange-100 p-6 shadow-xs",children:[c.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[c.jsx("div",{className:"h-9 w-9 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600",children:c.jsx(id,{className:"h-5 w-5"})}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-extrabold text-sm sm:text-base text-slate-800",children:l?"চাঁদা পরিশোধ ও ব্যবহারের কিছু জরুরি নিয়ম":"Subscription Guidelines"}),c.jsx("p",{className:"text-[10px] sm:text-xs text-slate-500 font-medium",children:l?"উন্নয়ন ও সুশৃঙ্খলা বজায় রাখার স্বার্থে আবশ্যক নির্দেশনা":"Mandatory guides to read and follow"})]})]}),c.jsx("ul",{className:"space-y-3.5",children:L.map((Q,J)=>c.jsxs("li",{className:"flex gap-3 text-xs sm:text-sm text-slate-600 leading-normal",children:[c.jsx("div",{className:"mt-0.5 h-5.5 w-5.5 rounded-full bg-orange-50 flex items-center justify-center text-[10px] font-black text-rose-600 shrink-0",children:J+1}),c.jsx("span",{children:Q})]},J))})]}),c.jsxs("div",{className:"bg-white rounded-2xl border border-orange-100 p-6 shadow-xs",children:[c.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[c.jsx("div",{className:"h-9 w-9 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600",children:c.jsx(Vv,{className:"h-5 w-5"})}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-extrabold text-sm sm:text-base text-slate-800",children:l?"আসন্ন উৎসব ও সভার সময়সূচী":"Upcoming Festivals & Meeting Calendars"}),c.jsx("p",{className:"text-[10px] sm:text-xs text-slate-500 font-medium",children:l?"আমাদের শ্রী শিব ও মা দুর্গাপূজা পরিকল্পনা রূপরেখা":"Important community milestones to join"})]})]}),c.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:X.map((Q,J)=>c.jsxs("div",{className:"bg-amber-50/30 hover:bg-amber-50/60 border border-orange-100 rounded-xl p-4 transition-colors",children:[c.jsxs("div",{className:"text-[10px] font-black text-orange-600 uppercase tracking-wider flex items-center gap-1 mb-1.5 font-mono",children:[c.jsx(Cu,{className:"h-3.5 w-3.5"}),c.jsx("span",{children:Q.date})]}),c.jsx("h4",{className:"font-extrabold text-xs sm:text-sm text-slate-800 mb-1 leading-snug",children:Q.name}),c.jsx("p",{className:"text-[11px] text-slate-500 leading-relaxed",children:Q.desc})]},J))})]})]}),c.jsxs("div",{className:"space-y-6",children:[c.jsxs("div",{className:"bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden",children:[c.jsx("div",{className:"absolute bottom-0 right-0 translate-y-6 translate-x-6 opacity-10 text-white block",children:c.jsx(G0,{className:"h-32 w-32"})}),c.jsxs("h3",{className:"font-black text-xs sm:text-sm uppercase tracking-wider text-orange-400 mb-1",children:["📞 ",l?"জরুরি পরিচালক যোগাযোগ ডেস্ক":"Direct Helpline Desk"]}),c.jsx("p",{className:"text-[11px] text-slate-300 leading-normal mb-4",children:l?"চাঁদা দেওয়া বা রসিদ পেতে কোন ত্রুটি হলে সরাসরি কোষাধ্যক্ষ স্বপন চাঁদ শীল বা পরিচালক জয় শীলকে কল করুন।":"For offline queries or physical receipt log issues, feel free to connect to active directors."}),c.jsx("div",{className:"space-y-3 relative z-10",children:G.map((Q,J)=>{const Z=Q.icon;return c.jsxs("div",{className:"flex items-center justify-between gap-3 bg-white/5 hover:bg-white/10 p-2.5 rounded-xl transition-colors border border-white/5",children:[c.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[c.jsx("div",{className:"h-8 w-8 bg-orange-600 text-white rounded-lg flex items-center justify-center shrink-0",children:c.jsx(Z,{className:"h-4.5 w-4.5"})}),c.jsxs("div",{className:"min-w-0",children:[c.jsx("div",{className:"text-xs font-black text-slate-100 truncate",children:Q.name}),c.jsx("div",{className:"text-[9px] font-black text-slate-400 uppercase tracking-tight truncate",children:Q.designation})]})]}),Q.phone?c.jsx("a",{href:`tel:${String(Q.phone).replace(/[^0-9+]/g,"")}`,className:"h-8 w-8 bg-white/10 hover:bg-orange-600 rounded-full flex items-center justify-center text-white transition-all text-xs shrink-0 cursor-pointer",title:l?"কল করুন":"Phone Call",children:c.jsx(G0,{className:"h-3.5 w-3.5"})}):null]},J)})})]}),c.jsxs("div",{className:"bg-amber-50/50 border border-orange-100 rounded-2xl p-5 text-center space-y-2",children:[c.jsx("div",{className:"text-xl",children:"🕉️"}),c.jsx("p",{className:"font-serif italic text-xs leading-relaxed text-slate-700",children:l?'"ধর্মো রক্ষতি রক্ষিতঃ — অর্থাৎ যে ধর্মকে রক্ষা করে, ধর্মও পরম বিনম্রতায় তাহাকে সকল দুঃখ ও বিপদ হইতে রক্ষা করে।"':'"He who protects Dharma is protected by Dharma itself."'}),c.jsx("div",{className:"h-0.5 w-12 bg-orange-400/30 mx-auto my-1"}),c.jsx("p",{className:"text-[10px] font-black text-orange-600 uppercase tracking-widest leading-none",children:l?"- মহাভারত সিদ্ধান্ত":"- Sanatana Wisdom"})]})]})]}),d==="idcard"&&c.jsx("div",{className:"animate-fadeIn",children:c.jsx(W1,{member:a,lang:i,onUpdateUser:o,onOpenSettings})}),wnEditReg&&c.jsx(RegistrationEditModal,{member:a,currentUser:a,lang:i,onClose:()=>setWnEditReg(!1),onSaved:u=>{setWnEditReg(!1);setWnEditMsg(l?"✅ রেজিস্ট্রেশন ফরমের তথ্য সফলভাবে আপডেট হয়েছে!":"✅ Registration details updated successfully!");if(o)o(u);else{localStorage.setItem("sans_user",JSON.stringify(u));window.location.reload()}}}),d==="bkash"&&c.jsx("div",{className:"animate-fadeIn max-w-2xl mx-auto",children:c.jsx(FN,{currentUser:a,lang:i,onClose:()=>navSub("overview")})}),d==="constitution"&&c.jsx("div",{className:"animate-fadeIn",children:c.jsx($N,{lang:i})}),d==="changepin"&&c.jsxs("div",{className:"animate-fadeIn max-w-lg mx-auto bg-white rounded-3xl border border-orange-100 p-6 sm:p-8 shadow-xs",children:[c.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[c.jsx("div",{className:"h-9 w-9 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600",children:c.jsx(cx,{className:"h-5 w-5"})}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-extrabold text-sm sm:text-base text-slate-800",children:l?"আপনার গোপন পিন কোড পরিবর্তন করুন":"Change Your Secret Login PIN"}),c.jsx("p",{className:"text-[10px] sm:text-xs text-slate-500 font-medium",children:l?"প্রোফাইল সুরক্ষিত রাখতে পিন নম্বর নিয়মিত আপডেট করুন":"Regularly update security codes to guard profiles"})]})]}),B&&c.jsxs("div",{className:"p-3 bg-green-50 text-green-800 text-xs rounded-xl border border-green-100 mb-4 font-semibold",children:["✓ ",B]}),C&&c.jsxs("div",{className:"p-3 bg-rose-50 text-rose-800 text-xs rounded-xl border border-rose-100 mb-4 font-semibold",children:["⚠ ",C]}),c.jsxs("form",{onSubmit:async Q=>{if(Q.preventDefault(),!h||!g||!b){O(l?"সমস্ত ক্ষেত্র পূরণ করা আবশ্যক।":"All fields are required.");return}if(g.trim().length<4||g.trim().length>24||/\s/.test(g.trim())||!/[a-zA-Z]/.test(g)||!/\d/.test(g)){O(l?"নতুন পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে এবং ইংরেজি বর্ণ ও সংখ্যা থাকতে হবে (যেমন: Joy123)।":"New password must be 4-24 chars with letters & numbers (e.g. Joy123).");return}if(g!==b){O(l?"নতুন পাসওয়ার্ড এবং নিশ্চিতকরণ পাসওয়ার্ড মেলেনি!":"New password and confirmation do not match!");return}O(""),U(""),T(!0);try{const J=await fetch("/api/auth/change-pin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({memberId:a.id,currentPin:h,newPin:g.trim(),newPassword:g.trim()})}),Z=await J.json();if(!J.ok)throw new Error(Z.error||"Failed to update password");U(l?"অভিনন্দন! আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।":"Success! Your password has been changed."),p(""),x(""),v(""),Z.member&&o&&o(Z.member)}catch(J){O(J.message||(l?"পাসওয়ার্ড পরিবর্তন করতে ব্যর্থ হয়েছে।":"Failed to change password."))}finally{T(!1)}},className:"space-y-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:l?"বর্তমান পাসওয়ার্ড / পিন *":"Current Password / PIN *"}),c.jsx("input",{type:"password",required:!0,maxLength:24,value:h,onChange:Q=>p(Q.target.value),placeholder:"••••••••",className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono text-slate-800"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:l?"নতুন পাসওয়ার্ড (অক্ষর + সংখ্যা) *":"New Password (Letters + Numbers) *"}),c.jsx("input",{type:"password",required:!0,maxLength:24,value:g,onChange:Q=>x(Q.target.value),placeholder:l?"যেমন: Joy1234":"e.g. Joy1234",className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono text-slate-800"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1",children:l?"নতুন পাসওয়ার্ড নিশ্চিত করুন *":"Confirm New Password *"}),c.jsx("input",{type:"password",required:!0,maxLength:24,value:b,onChange:Q=>v(Q.target.value),placeholder:l?"যেমন: Joy1234":"e.g. Joy1234",className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono text-slate-800"})]}),c.jsx("button",{type:"submit",disabled:S,className:"w-full bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white font-black py-3 rounded-xl cursor-pointer text-xs uppercase tracking-widest transition-all",children:S?l?"পিন কোড আপডেট হচ্ছে...":"Updating...":l?"পিন পরিবর্তন নিশ্চিত করুন":"Confirm Pin Update"})]})]})]})]})}function HanumanGadaFireSvg({ className = "h-36 w-36" }) {
  const uid = M.useId().replace(/[^a-zA-Z0-9]/g, "");
  const gGold = "gadaGold_" + uid;
  const gGoldDark = "gadaDark_" + uid;
  const gShaft = "gadaShaft_" + uid;
  const gFlameOut = "flameOut_" + uid;
  const gFlameMid = "flameMid_" + uid;
  const gFlameCore = "flameCore_" + uid;
  const gGlow = "fireGlow_" + uid;
  return c.jsxs("svg", {
    viewBox: "0 0 160 180",
    className: className + " drop-shadow-[0_0_18px_rgba(249,115,22,0.55)] overflow-visible",
    "aria-hidden": "true",
    children: [
      c.jsxs("defs", {
        children: [
          c.jsxs("radialGradient", {
            id: gGlow, cx: "50%", cy: "52%", r: "50%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#fbbf24", stopOpacity: "0.75" }),
              c.jsx("stop", { offset: "48%", stopColor: "#ea580c", stopOpacity: "0.42" }),
              c.jsx("stop", { offset: "100%", stopColor: "#991b1b", stopOpacity: "0" })
            ]
          }),
          c.jsxs("linearGradient", {
            id: gFlameOut, x1: "0%", y1: "100%", x2: "0%", y2: "0%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#b91c1c" }),
              c.jsx("stop", { offset: "45%", stopColor: "#ea580c" }),
              c.jsx("stop", { offset: "100%", stopColor: "#f59e0b" })
            ]
          }),
          c.jsxs("linearGradient", {
            id: gFlameMid, x1: "0%", y1: "100%", x2: "0%", y2: "0%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#ea580c" }),
              c.jsx("stop", { offset: "55%", stopColor: "#f97316" }),
              c.jsx("stop", { offset: "100%", stopColor: "#fde047" })
            ]
          }),
          c.jsxs("linearGradient", {
            id: gFlameCore, x1: "0%", y1: "100%", x2: "0%", y2: "0%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#f59e0b" }),
              c.jsx("stop", { offset: "65%", stopColor: "#fef08a" }),
              c.jsx("stop", { offset: "100%", stopColor: "#ffffff" })
            ]
          }),
          c.jsxs("linearGradient", {
            id: gGold, x1: "15%", y1: "0%", x2: "85%", y2: "100%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#fef9c3" }),
              c.jsx("stop", { offset: "28%", stopColor: "#fbbf24" }),
              c.jsx("stop", { offset: "68%", stopColor: "#d97706" }),
              c.jsx("stop", { offset: "100%", stopColor: "#92400e" })
            ]
          }),
          c.jsxs("linearGradient", {
            id: gGoldDark, x1: "0%", y1: "0%", x2: "100%", y2: "0%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#78350f" }),
              c.jsx("stop", { offset: "50%", stopColor: "#f59e0b" }),
              c.jsx("stop", { offset: "100%", stopColor: "#78350f" })
            ]
          }),
          c.jsxs("linearGradient", {
            id: gShaft, x1: "0%", y1: "0%", x2: "100%", y2: "0%",
            children: [
              c.jsx("stop", { offset: "0%", stopColor: "#92400e" }),
              c.jsx("stop", { offset: "38%", stopColor: "#fde68a" }),
              c.jsx("stop", { offset: "70%", stopColor: "#d97706" }),
              c.jsx("stop", { offset: "100%", stopColor: "#78350f" })
            ]
          })
        ]
      }),
      // Fire radial aura
      c.jsx("circle", { cx: "80", cy: "92", r: "68", fill: "url(#" + gGlow + ")", className: "sabs-fire-halo" }),
      // Outer fire flames behind Gada
      c.jsxs("g", {
        className: "sabs-flame-outer",
        children: [
          c.jsx("path", { d: "M80,152 C42,150 24,122 30,90 C34,68 48,54 44,36 C56,48 60,64 64,52 C68,36 74,20 80,10 C88,22 92,38 96,52 C102,64 106,46 116,36 C112,56 126,70 130,92 C136,124 118,150 80,152 Z", fill: "url(#" + gFlameOut + ")" }),
          c.jsx("path", { d: "M48,136 C28,124 20,98 34,74 C36,88 44,96 52,92 Z", fill: "url(#" + gFlameOut + ")", opacity: "0.85" }),
          c.jsx("path", { d: "M112,136 C132,124 140,98 126,74 C124,88 116,96 108,92 Z", fill: "url(#" + gFlameOut + ")", opacity: "0.85" })
        ]
      }),
      // Middle bright orange-yellow flames
      c.jsxs("g", {
        className: "sabs-flame-mid",
        children: [
          c.jsx("path", { d: "M80,148 C52,146 38,122 44,96 C48,78 58,68 56,52 C66,62 70,74 74,60 C77,46 80,32 80,22 C84,34 86,48 90,62 C94,74 100,60 106,52 C104,68 114,80 116,98 C122,124 108,146 80,148 Z", fill: "url(#" + gFlameMid + ")" })
        ]
      }),
      // Hanuman Ji's Sacred Golden Gada
      c.jsxs("g", {
        className: "sabs-gada-float",
        children: [
          // Crown Spire / Kalash Finial at top
          c.jsx("path", { d: "M80,15 L85,26 L75,26 Z", fill: "url(#" + gGold + ")", stroke: "#fef08a", strokeWidth: "0.8" }),
          c.jsx("ellipse", { cx: "80", cy: "28", rx: "8", ry: "3.5", fill: "url(#" + gGoldDark + ")" }),
          c.jsx("circle", { cx: "80", cy: "14", r: "2.4", fill: "#fef9c3" }),
          // Heavy Golden Fluted Mace Head
          c.jsx("path", {
            d: "M80,30 C98,30 110,44 109,62 C108,79 97,91 80,91 C63,91 52,79 51,62 C50,44 62,30 80,30 Z",
            fill: "url(#" + gGold + ")",
            stroke: "#fef08a",
            strokeWidth: "1.4"
          }),
          // Carved Fluted Ribs on Mace Head
          c.jsx("path", { d: "M64,36 C58,48 58,74 65,86", fill: "none", stroke: "#92400e", strokeWidth: "1.6", opacity: "0.6" }),
          c.jsx("path", { d: "M72,32 C68,48 68,75 73,89", fill: "none", stroke: "#92400e", strokeWidth: "1.5", opacity: "0.55" }),
          c.jsx("path", { d: "M88,32 C92,48 92,75 87,89", fill: "none", stroke: "#92400e", strokeWidth: "1.5", opacity: "0.55" }),
          c.jsx("path", { d: "M96,36 C102,48 102,74 95,86", fill: "none", stroke: "#92400e", strokeWidth: "1.6", opacity: "0.6" }),
          // Decorative Jeweled Waist Belt on Mace Head
          c.jsx("rect", { x: "51", y: "58", width: "58", height: "6", rx: "3", fill: "url(#" + gGoldDark + ")", stroke: "#fef08a", strokeWidth: "0.8" }),
          // Sacred Crimson Sindoor Tilak Emblem in Center
          c.jsx("path", { d: "M80,45 C83,52 83,68 80,74 C77,68 77,52 80,45 Z", fill: "#dc2626", stroke: "#fef08a", strokeWidth: "0.9" }),
          c.jsx("circle", { cx: "80", cy: "61", r: "2.6", fill: "#fef08a" }),
          // Neck Collar Rings
          c.jsx("rect", { x: "68", y: "90", width: "24", height: "5", rx: "2.5", fill: "url(#" + gGoldDark + ")", stroke: "#fef08a", strokeWidth: "0.7" }),
          c.jsx("rect", { x: "71", y: "95", width: "18", height: "4", rx: "2", fill: "url(#" + gGold + ")" }),
          // Long Sacred Shaft / Handle
          c.jsx("rect", { x: "75.5", y: "99", width: "9", height: "46", rx: "2", fill: "url(#" + gShaft + ")", stroke: "#78350f", strokeWidth: "0.8" }),
          // Crimson & Gold Grip Wraps
          c.jsx("rect", { x: "74.5", y: "108", width: "11", height: "3.2", rx: "1.5", fill: "#b91c1c" }),
          c.jsx("rect", { x: "74.5", y: "116", width: "11", height: "3.2", rx: "1.5", fill: "#b91c1c" }),
          c.jsx("rect", { x: "74.5", y: "124", width: "11", height: "3.2", rx: "1.5", fill: "#b91c1c" }),
          c.jsx("rect", { x: "74.5", y: "132", width: "11", height: "3.2", rx: "1.5", fill: "#b91c1c" }),
          // Bottom Pommel Knob
          c.jsx("ellipse", { cx: "80", cy: "146", rx: "9", ry: "4", fill: "url(#" + gGoldDark + ")", stroke: "#fef08a", strokeWidth: "0.8" }),
          c.jsx("circle", { cx: "80", cy: "152", r: "6", fill: "url(#" + gGold + ")", stroke: "#fef08a", strokeWidth: "0.9" })
        ]
      }),
      // Inner Foreground Fire Tongues licking the base & sides of the Gada
      c.jsxs("g", {
        className: "sabs-flame-core",
        children: [
          c.jsx("path", { d: "M80,164 C62,162 52,148 58,132 C63,142 70,138 72,126 C76,136 80,118 82,110 C86,124 88,136 92,126 C95,138 100,140 104,130 C110,146 100,162 80,164 Z", fill: "url(#" + gFlameCore + ")", opacity: "0.9" }),
          c.jsx("path", { d: "M53,106 C42,96 40,80 48,68 C47,80 54,88 58,92 Z", fill: "url(#" + gFlameMid + ")", opacity: "0.85" }),
          c.jsx("path", { d: "M107,106 C118,96 120,80 112,68 C113,80 106,88 102,92 Z", fill: "url(#" + gFlameMid + ")", opacity: "0.85" })
        ]
      }),
      // Rising Fiery Embers / Sparks
      c.jsx("circle", { cx: "46", cy: "112", r: "2.4", fill: "#fde047", className: "sabs-ember-1" }),
      c.jsx("circle", { cx: "114", cy: "108", r: "2.2", fill: "#fb923c", className: "sabs-ember-2" }),
      c.jsx("circle", { cx: "60", cy: "96", r: "1.8", fill: "#fef08a", className: "sabs-ember-3" }),
      c.jsx("circle", { cx: "102", cy: "94", r: "2.0", fill: "#facc15", className: "sabs-ember-4" }),
      c.jsx("circle", { cx: "36", cy: "126", r: "2.0", fill: "#f97316", className: "sabs-ember-5" }),
      c.jsx("circle", { cx: "122", cy: "124", r: "2.1", fill: "#fde047", className: "sabs-ember-6" })
    ]
  });
}

function GadaFireLoader({ label = "লোড হচ্ছে...", compact = false }) {
  return c.jsxs("div", {
    className: "flex flex-col items-center justify-center text-center gap-2 " + (compact ? "py-4" : "py-8"),
    children: [
      c.jsxs("div", {
        className: "relative flex items-center justify-center",
        children: [
          c.jsx("div", { className: "absolute inset-0 rounded-full bg-orange-500/20 blur-xl animate-pulse pointer-events-none" }),
          c.jsx(HanumanGadaFireSvg, { className: compact ? "h-16 w-16" : "h-24 w-24" })
        ]
      }),
      c.jsxs("div", {
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[11px] font-black text-orange-800 shadow-xs",
        children: [
          c.jsx("span", { className: "h-2 w-2 rounded-full bg-orange-600 animate-ping" }),
          c.jsx("span", { children: "🚩 " + label })
        ]
      })
    ]
  });
}

function IN({message:a,onFinished:i,durationMs:o=1350}){
  const[l,d]=M.useState(0),f=[
    {shloka:"মনোজবং মারুততুল্যবেগং জিতেন্দ্রিয়ং বুদ্ধিমতাং বরিষ্ঠম্। বাতাত্মজং বানরযূথমুখ্যং শ্রীরামদূতং শরণং প্রপদ্যে॥",meaning:"যাঁহার বেগ মন ও বায়ুর ন্যায়, যিনি জিতেন্দ্রিয় ও বুদ্ধিমানদের মধ্যে শ্রেষ্ঠ, সেই শ্রীরামদূত পবননন্দন হনুমানজীর শরণাপন্ন হই।"},
    {shloka:"ওঁ সর্বমঙ্গলমঙ্গল্যে শিবে সর্বার্থসাধিকে। শরণ্যে ত্র্যম্বকে গৌরি নারায়ণি নমোঽস্তু তে॥",meaning:"যিনি সর্ব প্রকার মঙ্গলের মঙ্গলস্বরূপা, কল্যাণময়ী, সর্বকামনা পূরণকারিণী, আশ্রয়দাত্রী, তিন নয়ন বিশিষ্টা গৌরী নারায়ণী তোমাকে নমস্কার।"},
    {shloka:"যদা যদা হি ধর্মস্য গ্লানির্ভবতি ভারত। অভ্যুত্থানমধর্মস্য তদাত্মানং সৃজাম্যহম্॥",meaning:"হে ভারত! যখনই ধর্মের অবনতি হয় এবং অধর্মের উত্থান ঘটে, তখনই আমি নিজেকে প্রকাশ করি বা অবতীর্ণ হই।"},
    {shloka:"কর্মণ্যেবাধিকারস্তে মা ফলেষু কদাচন। মা কর্মফলহেতুর্ভুর্মা তে সঙ্গোঽস্ত্বকর্মণি॥",meaning:"কর্মে তোমার অধিকার আছে কিন্তু ফলের প্রত্যাশা করিও না। নিষ্কাম কর্মই ধর্মের সর্বোচ্চ আদর্শ।"}
  ];
  return M.useEffect(()=>{
    const h=setInterval(()=>{d(g=>(g+1)%f.length)},3500),p=setTimeout(()=>{i&&i()},o);
    return()=>{clearInterval(h),clearTimeout(p)}
  },[i,o,f.length]),
  c.jsxs(at.div,{
    initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.24,ease:"easeOut"},
    className:"fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 select-none overflow-hidden",
    children:[
      c.jsx("div",{style:{background:"radial-gradient(circle at center, rgba(234,88,12,0.24) 0%, rgba(127,29,29,0.14) 38%, rgba(12,10,9,0.95) 72%)"},className:"absolute inset-0 pointer-events-none"}),
      c.jsx("div",{className:"absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl animate-pulse pointer-events-none"}),
      c.jsx("div",{className:"absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-red-600/15 blur-3xl animate-pulse pointer-events-none"}),
      c.jsxs(at.div,{
        initial:{opacity:0,scale:.95,y:10},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.96,y:-8},transition:{duration:.26,ease:"easeOut"},
        className:"relative z-10 max-w-2xl space-y-6 px-4",
        children:[
          c.jsxs("div",{
            className:"relative flex justify-center items-center py-2",
            children:[
              c.jsx(at.div,{animate:{rotate:360},transition:{repeat:1/0,duration:14,ease:"linear"},className:"absolute h-44 w-44 sm:h-52 sm:w-52 border-2 border-dashed border-orange-500/30 rounded-full pointer-events-none"}),
              c.jsx(at.div,{animate:{rotate:-360},transition:{repeat:1/0,duration:22,ease:"linear"},className:"absolute h-36 w-36 sm:h-44 sm:w-44 border border-amber-400/40 rounded-full pointer-events-none"}),
              c.jsx("div",{className:"relative z-10 flex items-center justify-center",children:c.jsx(HanumanGadaFireSvg,{className:"h-36 w-36 sm:h-40 sm:w-40"})})
            ]
          }),
          c.jsxs("div",{
            className:"space-y-2.5",
            children:[
              c.jsxs("div",{
                className:"text-amber-300 font-black text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2",
                children:[
                  c.jsx("span",{className:"h-2 w-2 rounded-full bg-orange-500 animate-ping"}),
                  c.jsx("span",{children:"🚩 " + (a || "জয় শ্রী হনুমান • লোড হচ্ছে...")})
                ]
              }),
              c.jsx("div",{
                className:"h-2 w-56 bg-stone-800/90 mx-auto rounded-full overflow-hidden border border-orange-500/40 shadow-inner",
                children:c.jsx(at.div,{
                  initial:{scaleX:0},animate:{scaleX:1},transition:{duration:o/1e3,ease:"easeInOut"},
                  style:{transformOrigin:"left"},
                  className:"h-full w-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-300 rounded-full shadow-[0_0_12px_rgba(251,191,36,0.9)]"
                })
              })
            ]
          }),
          c.jsx(Hg,{
            mode:"wait",
            children:c.jsxs(at.div,{
              initial:{opacity:0,y:8},animate:{opacity:1,y:0},exit:{opacity:0,y:-8},transition:{duration:.28,ease:"easeOut"},
              className:"bg-stone-900/70 border border-orange-500/25 p-4 sm:p-5 rounded-2xl max-w-lg mx-auto space-y-2",
              children:[
                c.jsxs("div",{className:"text-amber-300 text-xs sm:text-sm font-serif font-black italic select-text leading-relaxed tracking-wide",children:['"',f[l].shloka,'"']}),
                c.jsx("p",{className:"text-[11px] sm:text-xs text-stone-300 leading-relaxed font-sans font-medium",children:f[l].meaning})
              ]
            },l)
          }),
          c.jsxs("div",{
            className:"text-stone-400 text-[10px] sm:text-xs space-y-1",
            children:[
              c.jsx("p",{className:"font-bold flex items-center justify-center gap-1.5 text-orange-400",children:"🔥 জয় বজরংবলী • সাদীনগর অগ্নি বীর সংঘ"}),
              c.jsx("p",{className:"opacity-75",children:"শ্রী হনুমানজীর গদা ও অগ্নিশক্তির আশীর্বাদে লোডিং সম্পন্ন হচ্ছে..."})
            ]
          })
        ]
      })
    ]
  })
}
const SABS_COUNTRY_CODES = [
  { c: "+880", n: "Bangladesh", f: "🇧🇩" },
  { c: "+966", n: "Saudi Arabia", f: "🇸🇦" },
  { c: "+971", n: "United Arab Emirates", f: "🇦🇪" },
  { c: "+974", n: "Qatar", f: "🇶🇦" },
  { c: "+965", n: "Kuwait", f: "🇰🇼" },
  { c: "+968", n: "Oman", f: "🇴🇲" },
  { c: "+973", n: "Bahrain", f: "🇧🇭" },
  { c: "+60", n: "Malaysia", f: "🇲🇾" },
  { c: "+65", n: "Singapore", f: "🇸🇬" },
  { c: "+91", n: "India", f: "🇮🇳" },
  { c: "+44", n: "United Kingdom", f: "🇬🇧" },
  { c: "+1", n: "United States / Canada", f: "🇺🇸" },
  { c: "+39", n: "Italy", f: "🇮🇹" },
  { c: "+351", n: "Portugal", f: "🇵🇹" },
  { c: "+34", n: "Spain", f: "🇪🇸" },
  { c: "+33", n: "France", f: "🇫🇷" },
  { c: "+49", n: "Germany", f: "🇩🇪" },
  { c: "+61", n: "Australia", f: "🇦🇺" },
  { c: "+81", n: "Japan", f: "🇯🇵" },
  { c: "+82", n: "South Korea", f: "🇰🇷" },
  { c: "+93", n: "Afghanistan", f: "🇦🇫" },
  { c: "+355", n: "Albania", f: "🇦🇱" },
  { c: "+213", n: "Algeria", f: "🇩🇿" },
  { c: "+1684", n: "American Samoa", f: "🇦🇸" },
  { c: "+376", n: "Andorra", f: "🇦🇩" },
  { c: "+244", n: "Angola", f: "🇦🇴" },
  { c: "+1264", n: "Anguilla", f: "🇦🇮" },
  { c: "+1268", n: "Antigua & Barbuda", f: "🇦🇬" },
  { c: "+54", n: "Argentina", f: "🇦🇷" },
  { c: "+374", n: "Armenia", f: "🇦🇲" },
  { c: "+297", n: "Aruba", f: "🇦🇼" },
  { c: "+43", n: "Austria", f: "🇦🇹" },
  { c: "+994", n: "Azerbaijan", f: "🇦🇿" },
  { c: "+1242", n: "Bahamas", f: "🇧🇸" },
  { c: "+1246", n: "Barbados", f: "🇧🇧" },
  { c: "+375", n: "Belarus", f: "🇧🇾" },
  { c: "+32", n: "Belgium", f: "🇧🇪" },
  { c: "+501", n: "Belize", f: "🇧🇿" },
  { c: "+229", n: "Benin", f: "🇧🇯" },
  { c: "+1441", n: "Bermuda", f: "🇧🇲" },
  { c: "+975", n: "Bhutan", f: "🇧🇹" },
  { c: "+591", n: "Bolivia", f: "🇧🇴" },
  { c: "+387", n: "Bosnia & Herzegovina", f: "🇧🇦" },
  { c: "+267", n: "Botswana", f: "🇧🇼" },
  { c: "+55", n: "Brazil", f: "🇧🇷" },
  { c: "+246", n: "British Indian Ocean Territory", f: "🇮🇴" },
  { c: "+1284", n: "British Virgin Islands", f: "🇻🇬" },
  { c: "+673", n: "Brunei", f: "🇧🇳" },
  { c: "+359", n: "Bulgaria", f: "🇧🇬" },
  { c: "+226", n: "Burkina Faso", f: "🇧🇫" },
  { c: "+257", n: "Burundi", f: "🇧🇮" },
  { c: "+855", n: "Cambodia", f: "🇰🇭" },
  { c: "+237", n: "Cameroon", f: "🇨🇲" },
  { c: "+238", n: "Cape Verde", f: "🇨🇻" },
  { c: "+1345", n: "Cayman Islands", f: "🇰🇾" },
  { c: "+236", n: "Central African Republic", f: "🇨🇫" },
  { c: "+235", n: "Chad", f: "🇹🇩" },
  { c: "+56", n: "Chile", f: "🇨🇱" },
  { c: "+86", n: "China", f: "🇨🇳" },
  { c: "+57", n: "Colombia", f: "🇨🇴" },
  { c: "+269", n: "Comoros", f: "🇰🇲" },
  { c: "+242", n: "Congo", f: "🇨🇬" },
  { c: "+243", n: "DR Congo", f: "🇨🇩" },
  { c: "+682", n: "Cook Islands", f: "🇨🇰" },
  { c: "+506", n: "Costa Rica", f: "🇨🇷" },
  { c: "+385", n: "Croatia", f: "🇭🇷" },
  { c: "+53", n: "Cuba", f: "🇨🇺" },
  { c: "+599", n: "Curacao", f: "🇨🇼" },
  { c: "+357", n: "Cyprus", f: "🇨🇾" },
  { c: "+420", n: "Czech Republic", f: "🇨🇿" },
  { c: "+45", n: "Denmark", f: "🇩🇰" },
  { c: "+253", n: "Djibouti", f: "🇩🇯" },
  { c: "+1767", n: "Dominica", f: "🇩🇲" },
  { c: "+593", n: "Ecuador", f: "🇪🇨" },
  { c: "+20", n: "Egypt", f: "🇪🇬" },
  { c: "+503", n: "El Salvador", f: "🇸🇻" },
  { c: "+240", n: "Equatorial Guinea", f: "🇬🇶" },
  { c: "+291", n: "Eritrea", f: "🇪🇷" },
  { c: "+372", n: "Estonia", f: "🇪🇪" },
  { c: "+268", n: "Eswatini", f: "🇸🇿" },
  { c: "+251", n: "Ethiopia", f: "🇪🇹" },
  { c: "+500", n: "Falkland Islands", f: "🇫🇰" },
  { c: "+298", n: "Faroe Islands", f: "🇫🇴" },
  { c: "+679", n: "Fiji", f: "🇫🇯" },
  { c: "+358", n: "Finland", f: "🇫🇮" },
  { c: "+594", n: "French Guiana", f: "🇬🇫" },
  { c: "+689", n: "French Polynesia", f: "🇵🇫" },
  { c: "+241", n: "Gabon", f: "🇬🇦" },
  { c: "+220", n: "Gambia", f: "🇬🇲" },
  { c: "+995", n: "Georgia", f: "🇬🇪" },
  { c: "+233", n: "Ghana", f: "🇬🇭" },
  { c: "+350", n: "Gibraltar", f: "🇬🇮" },
  { c: "+30", n: "Greece", f: "🇬🇷" },
  { c: "+299", n: "Greenland", f: "🇬🇱" },
  { c: "+1473", n: "Grenada", f: "🇬🇩" },
  { c: "+590", n: "Guadeloupe", f: "🇬🇵" },
  { c: "+1671", n: "Guam", f: "🇬🇺" },
  { c: "+502", n: "Guatemala", f: "🇬🇹" },
  { c: "+224", n: "Guinea", f: "🇬🇳" },
  { c: "+245", n: "Guinea-Bissau", f: "🇬🇼" },
  { c: "+592", n: "Guyana", f: "🇬🇾" },
  { c: "+509", n: "Haiti", f: "🇭🇹" },
  { c: "+504", n: "Honduras", f: "🇭🇳" },
  { c: "+852", n: "Hong Kong", f: "🇭🇰" },
  { c: "+36", n: "Hungary", f: "🇭🇺" },
  { c: "+354", n: "Iceland", f: "🇮🇸" },
  { c: "+62", n: "Indonesia", f: "🇮🇩" },
  { c: "+98", n: "Iran", f: "🇮🇷" },
  { c: "+964", n: "Iraq", f: "🇮🇶" },
  { c: "+353", n: "Ireland", f: "🇮🇪" },
  { c: "+972", n: "Israel", f: "🇮🇱" },
  { c: "+225", n: "Ivory Coast", f: "🇨🇮" },
  { c: "+1876", n: "Jamaica", f: "🇯🇲" },
  { c: "+962", n: "Jordan", f: "🇯🇴" },
  { c: "+7", n: "Kazakhstan / Russia", f: "🇷🇺" },
  { c: "+254", n: "Kenya", f: "🇰🇪" },
  { c: "+686", n: "Kiribati", f: "🇰🇮" },
  { c: "+383", n: "Kosovo", f: "🇽🇰" },
  { c: "+996", n: "Kyrgyzstan", f: "🇰🇬" },
  { c: "+856", n: "Laos", f: "🇱🇦" },
  { c: "+371", n: "Latvia", f: "🇱🇻" },
  { c: "+961", n: "Lebanon", f: "🇱🇧" },
  { c: "+266", n: "Lesotho", f: "🇱🇸" },
  { c: "+231", n: "Liberia", f: "🇱🇷" },
  { c: "+218", n: "Libya", f: "🇱🇾" },
  { c: "+423", n: "Liechtenstein", f: "🇱🇮" },
  { c: "+370", n: "Lithuania", f: "🇱🇹" },
  { c: "+352", n: "Luxembourg", f: "🇱🇺" },
  { c: "+853", n: "Macau", f: "🇲🇴" },
  { c: "+261", n: "Madagascar", f: "🇲🇬" },
  { c: "+265", n: "Malawi", f: "🇲🇼" },
  { c: "+960", n: "Maldives", f: "🇲🇻" },
  { c: "+223", n: "Mali", f: "🇲🇱" },
  { c: "+356", n: "Malta", f: "🇲🇹" },
  { c: "+692", n: "Marshall Islands", f: "🇲🇭" },
  { c: "+596", n: "Martinique", f: "🇲🇶" },
  { c: "+222", n: "Mauritania", f: "🇲🇷" },
  { c: "+230", n: "Mauritius", f: "🇲🇺" },
  { c: "+262", n: "Mayotte / Reunion", f: "🇷🇪" },
  { c: "+52", n: "Mexico", f: "🇲🇽" },
  { c: "+691", n: "Micronesia", f: "🇫🇲" },
  { c: "+373", n: "Moldova", f: "🇲🇩" },
  { c: "+377", n: "Monaco", f: "🇲🇨" },
  { c: "+976", n: "Mongolia", f: "🇲🇳" },
  { c: "+382", n: "Montenegro", f: "🇲🇪" },
  { c: "+1664", n: "Montserrat", f: "🇲🇸" },
  { c: "+212", n: "Morocco", f: "🇲🇦" },
  { c: "+258", n: "Mozambique", f: "🇲🇿" },
  { c: "+95", n: "Myanmar", f: "🇲🇲" },
  { c: "+264", n: "Namibia", f: "🇳🇦" },
  { c: "+674", n: "Nauru", f: "🇳🇷" },
  { c: "+977", n: "Nepal", f: "🇳🇵" },
  { c: "+31", n: "Netherlands", f: "🇳🇱" },
  { c: "+687", n: "New Caledonia", f: "🇳🇨" },
  { c: "+64", n: "New Zealand", f: "🇳🇿" },
  { c: "+505", n: "Nicaragua", f: "🇳🇮" },
  { c: "+227", n: "Niger", f: "🇳🇪" },
  { c: "+234", n: "Nigeria", f: "🇳🇬" },
  { c: "+683", n: "Niue", f: "🇳🇺" },
  { c: "+850", n: "North Korea", f: "🇰🇵" },
  { c: "+389", n: "North Macedonia", f: "🇲🇰" },
  { c: "+1670", n: "Northern Mariana Islands", f: "🇲🇵" },
  { c: "+47", n: "Norway", f: "🇳🇴" },
  { c: "+92", n: "Pakistan", f: "🇵🇰" },
  { c: "+680", n: "Palau", f: "🇵🇼" },
  { c: "+970", n: "Palestine", f: "🇵🇸" },
  { c: "+507", n: "Panama", f: "🇵🇦" },
  { c: "+675", n: "Papua New Guinea", f: "🇵🇬" },
  { c: "+595", n: "Paraguay", f: "🇵🇾" },
  { c: "+51", n: "Peru", f: "🇵🇪" },
  { c: "+63", n: "Philippines", f: "🇵🇭" },
  { c: "+48", n: "Poland", f: "🇵🇱" },
  { c: "+40", n: "Romania", f: "🇷🇴" },
  { c: "+250", n: "Rwanda", f: "🇷🇼" },
  { c: "+290", n: "Saint Helena", f: "🇸🇭" },
  { c: "+1869", n: "Saint Kitts & Nevis", f: "🇰🇳" },
  { c: "+1758", n: "Saint Lucia", f: "🇱🇨" },
  { c: "+508", n: "Saint Pierre & Miquelon", f: "🇵🇲" },
  { c: "+1784", n: "Saint Vincent", f: "🇻🇨" },
  { c: "+685", n: "Samoa", f: "🇼🇸" },
  { c: "+378", n: "San Marino", f: "🇸🇲" },
  { c: "+239", n: "Sao Tome & Principe", f: "🇸🇹" },
  { c: "+221", n: "Senegal", f: "🇸🇳" },
  { c: "+381", n: "Serbia", f: "🇷🇸" },
  { c: "+248", n: "Seychelles", f: "🇸🇨" },
  { c: "+232", n: "Sierra Leone", f: "🇸🇱" },
  { c: "+421", n: "Slovakia", f: "🇸🇰" },
  { c: "+386", n: "Slovenia", f: "🇸🇮" },
  { c: "+677", n: "Solomon Islands", f: "🇸🇧" },
  { c: "+252", n: "Somalia", f: "🇸🇴" },
  { c: "+27", n: "South Africa", f: "🇿🇦" },
  { c: "+211", n: "South Sudan", f: "🇸🇸" },
  { c: "+94", n: "Sri Lanka", f: "🇱🇰" },
  { c: "+249", n: "Sudan", f: "🇸🇩" },
  { c: "+597", n: "Suriname", f: "🇸🇷" },
  { c: "+46", n: "Sweden", f: "🇸🇪" },
  { c: "+41", n: "Switzerland", f: "🇨🇭" },
  { c: "+963", n: "Syria", f: "🇸🇾" },
  { c: "+886", n: "Taiwan", f: "🇹🇼" },
  { c: "+992", n: "Tajikistan", f: "🇹🇯" },
  { c: "+255", n: "Tanzania", f: "🇹🇿" },
  { c: "+66", n: "Thailand", f: "🇹🇭" },
  { c: "+670", n: "Timor-Leste", f: "🇹🇱" },
  { c: "+228", n: "Togo", f: "🇹🇬" },
  { c: "+690", n: "Tokelau", f: "🇹🇰" },
  { c: "+676", n: "Tonga", f: "🇹🇴" },
  { c: "+1868", n: "Trinidad & Tobago", f: "🇹🇹" },
  { c: "+216", n: "Tunisia", f: "🇹🇳" },
  { c: "+90", n: "Turkey", f: "🇹🇷" },
  { c: "+993", n: "Turkmenistan", f: "🇹🇲" },
  { c: "+1649", n: "Turks & Caicos", f: "🇹🇨" },
  { c: "+688", n: "Tuvalu", f: "🇹🇻" },
  { c: "+256", n: "Uganda", f: "🇺🇬" },
  { c: "+380", n: "Ukraine", f: "🇺🇦" },
  { c: "+598", n: "Uruguay", f: "🇺🇾" },
  { c: "+1340", n: "US Virgin Islands", f: "🇻🇮" },
  { c: "+998", n: "Uzbekistan", f: "🇺🇿" },
  { c: "+678", n: "Vanuatu", f: "🇻🇺" },
  { c: "+58", n: "Venezuela", f: "🇻🇪" },
  { c: "+84", n: "Vietnam", f: "🇻🇳" },
  { c: "+681", n: "Wallis & Futuna", f: "🇼🇫" },
  { c: "+967", n: "Yemen", f: "🇾🇪" },
  { c: "+260", n: "Zambia", f: "🇿🇲" },
  { c: "+263", n: "Zimbabwe", f: "🇿🇼" }
];
const SABS_SORTED_DIAL = [...SABS_COUNTRY_CODES].sort((a, b) => b.c.length - a.c.length);
function sabsSplitPhone(raw) {
  let s = String(raw || "").trim().replace(/[\s()-]/g, "");
  if (!s) return { code: "+880", num: "" };
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("+")) {
    const match = SABS_SORTED_DIAL.find(x => s.startsWith(x.c));
    if (match) return { code: match.c, num: s.slice(match.c.length).replace(/^0+/, "") };
  }
  if (/^880\d+/.test(s)) return { code: "+880", num: s.slice(3).replace(/^0+/, "") };
  if (/^01\d+/.test(s)) return { code: "+880", num: s.slice(1) };
  return { code: "+880", num: s.replace(/^0+/, "") };
}
function SabsPhoneField({ value, onChange, required, placeholder, compact, isBn }) {
  const parsed = sabsSplitPhone(value);
  const [dial, setDial] = M.useState(parsed.code || "+880");
  M.useEffect(() => {
    if (value) {
      const p = sabsSplitPhone(value);
      if (p.code !== dial) setDial(p.code);
    }
  }, [value]);
  const handleCode = (e) => {
    const nc = e.target.value;
    setDial(nc);
    const localDigits = String(parsed.num || "").replace(/\D/g, "").replace(/^0+/, "");
    onChange(localDigits ? nc + localDigits : "");
  };
  const handleNum = (e) => {
    const digits = e.target.value.replace(/[^0-9]/g, "").replace(/^0+/, "");
    onChange(digits ? dial + digits : "");
  };
  return c.jsxs("div", {
    className: "flex items-stretch gap-1.5",
    children: [
      c.jsx("select", {
        value: dial,
        onChange: handleCode,
        "aria-label": isBn ? "দেশের কোড" : "Country Code",
        className: (compact ? "px-2 py-2.5 text-xs" : "px-2.5 py-2.5 text-xs") + " rounded-xl border border-slate-200 bg-white font-bold text-slate-800 max-w-[130px] shrink-0 focus:outline-none focus:border-orange-500",
        children: SABS_COUNTRY_CODES.map((ct) =>
          c.jsx("option", { value: ct.c, children: ct.f + " " + ct.c + " " + ct.n }, ct.c + "_" + ct.n)
        )
      }),
      c.jsx("input", {
        type: "tel",
        required: !!required,
        value: parsed.num,
        onChange: handleNum,
        placeholder: placeholder || (dial === "+880" ? "17XXXXXXXX" : (isBn ? "মোবাইল নম্বর" : "Phone number")),
        className: "flex-1 min-w-0 " + (compact ? "px-3 py-2.5 text-xs sm:text-sm" : "px-3.5 py-2.5 text-sm") + " rounded-xl border border-slate-200 bg-white font-mono font-semibold text-slate-800 focus:outline-none focus:border-orange-500"
      })
    ]
  });
}

const SABS_BN_LATIN = {
  "অ": "a", "আ": "a", "ই": "i", "ঈ": "i", "উ": "u", "ঊ": "u", "ঋ": "ri",
  "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou",
  "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng",
  "চ": "c", "ছ": "ch", "জ": "j", "ঝ": "jh", "ঞ": "n",
  "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n",
  "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
  "প": "p", "ফ": "ph", "ব": "b", "ভ": "bh", "ম": "m",
  "য": "j", "র": "r", "ল": "l", "শ": "s", "ষ": "s", "স": "s", "হ": "h",
  "ড়": "r", "ঢ়": "r", "য়": "y", "ৎ": "t", "ং": "ng", "ঃ": "h", "ঁ": "",
  "া": "a", "ি": "i", "ী": "i", "ু": "u", "ূ": "u", "ৃ": "ri",
  "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou", "্": ""
};
function sabsPreviewUsername(name, phone) {
  const digits = sabsSplitPhone(phone).num.replace(/\D/g, "");
  if (digits.length < 4) return "";
  const trimmed = String(name || "").trim();
  let ascii = "";
  for (let k = 0; k < trimmed.length; k++) {
    const ch = trimmed[k];
    if (/[a-zA-Z]/.test(ch)) ascii += ch.toLowerCase();
    else if (ch in SABS_BN_LATIN) ascii += SABS_BN_LATIN[ch];
    else if (ch === " " && ascii.length >= 2) break;
  }
  const clean = ascii.replace(/[^a-z]/g, "");
  const prefix = clean.length >= 3 ? clean.slice(0, 3) : (clean.length >= 2 ? clean : "mbr");
  return (prefix + digits).toLowerCase();
}

function sabsApplyTheme(themeKey) {
  const allowed = ["saffron", "dark", "emerald", "royal", "gold"];
  const key = allowed.includes(themeKey) ? themeKey : "saffron";
  try {
    localStorage.setItem("sans_theme", key);
    document.documentElement.setAttribute("data-sabs-theme", key);
  } catch (_) {}
  return key;
}
function sabsApplyFontSize(sz) {
  const key = sz === "large" ? "large" : "normal";
  try {
    localStorage.setItem("sans_font_size", key);
    document.documentElement.setAttribute("data-sabs-font", key);
  } catch (_) {}
  return key;
}
try {
  sabsApplyTheme(localStorage.getItem("sans_theme") || "saffron");
  sabsApplyFontSize(localStorage.getItem("sans_font_size") || "normal");
} catch (_) {}
function SettingsPanel({ currentUser: a, lang: i, onUpdateUser: o, onAccountDeleted, onChangeLang, theme, onChangeTheme, fontSize, onChangeFontSize }) {
  const isBn = i === "bn";
  const [editRegOpen, setEditRegOpen] = M.useState(!1);
  const [editMsg, setEditMsg] = M.useState("");
  const [curPin, setCurPin] = M.useState("");
  const [newPass, setNewPass] = M.useState("");
  const [confPass, setConfPass] = M.useState("");
  const [showPass, setShowPass] = M.useState(!1);
  const [passErr, setPassErr] = M.useState("");
  const [passOk, setPassOk] = M.useState("");
  const [passBusy, setPassBusy] = M.useState(!1);

  const [delOpen, setDelOpen] = M.useState(!1);
  const [delPass, setDelPass] = M.useState("");
  const [delReason, setDelReason] = M.useState(isBn ? "পদ পরিবর্তন / পুনরায় রেজিস্ট্রেশন" : "Change designation / Re-register");
  const [delAgreed, setDelAgreed] = M.useState(!1);
  const [delErr, setDelErr] = M.useState("");
  const [delBusy, setDelBusy] = M.useState(!1);

  const themes = [
    { key: "saffron", nameBn: "গৈরিক ক্লাসিক", nameEn: "Saffron Classic", dot: "#ea580c", bg: "#faf7f2" },
    { key: "dark", nameBn: "ডার্ক মোড (রাত)", nameEn: "Dark Mode", dot: "#0f172a", bg: "#1e293b" },
    { key: "emerald", nameBn: "শান্তি সবুজ", nameEn: "Emerald Green", dot: "#059669", bg: "#ecfdf5" },
    { key: "royal", nameBn: "রাজকীয় নীল", nameEn: "Royal Indigo", dot: "#2563eb", bg: "#eff6ff" },
    { key: "gold", nameBn: "স্বর্ণালী ঐতিহ্য", nameEn: "Golden Heritage", dot: "#d97706", bg: "#fefce8" },
  ];

  const handlePassSubmit = async (e) => {
    e.preventDefault();
    setPassErr("");
    setPassOk("");
    if (!curPin || !newPass || !confPass) {
      setPassErr(isBn ? "সবগুলো ঘর পূরণ করা আবশ্যক।" : "All password fields are required.");
      return;
    }
    const clean = newPass.trim();
    if (clean.length < 4 || clean.length > 24 || /\s/.test(clean) || !/[a-zA-Z]/.test(clean) || !/\d/.test(clean)) {
      setPassErr(isBn ? "নতুন পাসওয়ার্ড ৪-২৪ অক্ষরের হতে হবে এবং ইংরেজি বর্ণ ও সংখ্যা থাকতে হবে (যেমন: Joy1234)।" : "New password must be 4-24 chars with letters & numbers.");
      return;
    }
    if (clean !== confPass.trim()) {
      setPassErr(isBn ? "নতুন পাসওয়ার্ড এবং নিশ্চিতকরণ পাসওয়ার্ড মেলেনি!" : "Passwords do not match!");
      return;
    }
    setPassBusy(!0);
    try {
      const r = await fetch("/api/auth/change-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId: a.id, currentPin: curPin, newPin: clean, newPassword: clean })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed");
      setPassOk(isBn ? "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!" : "Password updated successfully!");
      setCurPin(""); setNewPass(""); setConfPass("");
      if (j.member && o) o(j.member);
    } catch (err) {
      setPassErr(err.message || (isBn ? "পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।" : "Failed to update password."));
    } finally {
      setPassBusy(!1);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDelErr("");
    if (!delPass.trim()) {
      setDelErr(isBn ? "অ্যাকাউন্ট ডিলিট করতে বর্তমান পাসওয়ার্ড দিন।" : "Enter your current password to confirm.");
      return;
    }
    if (!delAgreed) {
      setDelErr(isBn ? "নিচের নিশ্চয়তা বক্সে টিক চিহ্ন দিন।" : "Please check the confirmation checkbox.");
      return;
    }
    setDelBusy(!0);
    try {
      const r = await fetch("/api/auth/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId: a.id, password: delPass.trim(), pin: delPass.trim(), reason: delReason })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Delete failed");
      if (onAccountDeleted) onAccountDeleted();
    } catch (err) {
      setDelErr(err.message || (isBn ? "অ্যাকাউন্ট ডিলিট করা যায়নি।" : "Could not delete account."));
    } finally {
      setDelBusy(!1);
    }
  };

  return c.jsxs("div", {
    className: "max-w-5xl mx-auto space-y-6 animate-fadeIn pb-8",
    children: [
      c.jsxs("div", {
        className: "rounded-3xl bg-gradient-to-r from-slate-900 via-orange-950 to-rose-950 text-white p-6 shadow-md border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        children: [
          c.jsxs("div", {
            children: [
              c.jsxs("div", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-[11px] font-black uppercase tracking-wider mb-2", children: ["⚙️ ", isBn ? "সদস্য সেটিংস কেন্দ্র" : "Member Settings Center"] }),
              c.jsx("h2", { className: "text-xl sm:text-2xl font-black tracking-tight", children: isBn ? "থিম, তথ্য সংশোধন, পাসওয়ার্ড ও অ্যাকাউন্ট সেটিংস" : "Theme, Profile Editing, Security & Account" }),
              c.jsx("p", { className: "text-xs sm:text-sm text-amber-100/85 mt-1", children: isBn ? "আপনার পোর্টালের সব ধরনের কাস্টমাইজেশন ও সংশোধনের কাজ এখান থেকে পরিচালনা করুন।" : "Manage all portal customization, profile fixes, password, and account controls here." })
            ]
          }),
          c.jsxs("div", {
            className: "bg-white/10 border border-white/20 rounded-2xl px-4 py-2.5 text-xs space-y-0.5 shrink-0",
            children: [
              c.jsx("div", { className: "font-black text-amber-300", children: a.name }),
              c.jsxs("div", { className: "font-mono text-white/90", children: ["@", a.username || a.id, " • ", a.id] })
            ]
          })
        ]
      }),

      editMsg && c.jsxs("div", {
        className: "p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between",
        children: [c.jsx("span", { children: editMsg }), c.jsx("button", { type: "button", onClick: () => setEditMsg(""), className: "font-black cursor-pointer", children: "✕" })]
      }),

      c.jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
        children: [
          c.jsxs("div", {
            className: "bg-white rounded-3xl border border-orange-100 p-6 shadow-xs space-y-5",
            children: [
              c.jsxs("div", {
                className: "flex items-center gap-2.5",
                children: [
                  c.jsx("div", { className: "h-10 w-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center text-lg", children: "🎨" }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("h3", { className: "font-black text-sm sm:text-base text-slate-800", children: isBn ? "থিম ও ডিসপ্লে পরিবর্তন" : "Theme & Display Settings" }),
                      c.jsx("p", { className: "text-xs text-slate-500", children: isBn ? "আপনার পছন্দমতো পোর্টালের রঙ, ভাষা ও লেখার সাইজ বেছে নিন" : "Choose your preferred color theme, language, and text size" })
                    ]
                  })
                ]
              }),
              c.jsxs("div", {
                className: "space-y-2",
                children: [
                  c.jsx("label", { className: "block text-xs font-bold text-slate-500 uppercase tracking-wider", children: isBn ? "পোর্টালের থিম নির্বাচন করুন" : "Select Portal Theme" }),
                  c.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
                    children: themes.map((t) => {
                      const active = theme === t.key;
                      return c.jsxs("button", {
                        type: "button",
                        onClick: () => onChangeTheme && onChangeTheme(t.key),
                        className: "flex items-center justify-between gap-2 p-3 rounded-2xl border-2 text-left transition-all cursor-pointer " + (active ? "border-orange-500 bg-orange-50/70 shadow-sm ring-2 ring-orange-300" : "border-slate-200 bg-white hover:border-orange-300"),
                        children: [
                          c.jsxs("div", {
                            className: "flex items-center gap-2.5 min-w-0",
                            children: [
                              c.jsx("span", { style: { backgroundColor: t.dot }, className: "h-6 w-6 rounded-full border-2 border-white shadow-sm shrink-0" }),
                              c.jsx("span", { className: "text-xs font-extrabold text-slate-800 truncate", children: isBn ? t.nameBn : t.nameEn })
                            ]
                          }),
                          active && c.jsx("span", { className: "text-xs font-black text-orange-600", children: "✓" })
                        ]
                      }, t.key);
                    })
                  })
                ]
              }),
              c.jsxs("div", {
                className: "grid grid-cols-2 gap-3 pt-2 border-t border-slate-100",
                children: [
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1.5", children: isBn ? "ভাষা (Language)" : "Language" }),
                      c.jsxs("div", {
                        className: "flex gap-1.5",
                        children: [
                          c.jsx("button", { type: "button", onClick: () => { if (i !== "bn" && onChangeLang) onChangeLang(); }, className: "flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer " + (i === "bn" ? "bg-orange-600 text-white border-orange-600" : "bg-slate-50 text-slate-700 border-slate-200"), children: "বাংলা" }),
                          c.jsx("button", { type: "button", onClick: () => { if (i !== "en" && onChangeLang) onChangeLang(); }, className: "flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer " + (i === "en" ? "bg-orange-600 text-white border-orange-600" : "bg-slate-50 text-slate-700 border-slate-200"), children: "English" })
                        ]
                      })
                    ]
                  }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1.5", children: isBn ? "লেখার সাইজ" : "Text Size" }),
                      c.jsxs("div", {
                        className: "flex gap-1.5",
                        children: [
                          c.jsx("button", { type: "button", onClick: () => onChangeFontSize && onChangeFontSize("normal"), className: "flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer " + (fontSize !== "large" ? "bg-slate-800 text-white border-slate-800" : "bg-slate-50 text-slate-700 border-slate-200"), children: isBn ? "স্বাভাবিক" : "Normal" }),
                          c.jsx("button", { type: "button", onClick: () => onChangeFontSize && onChangeFontSize("large"), className: "flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer " + (fontSize === "large" ? "bg-slate-800 text-white border-slate-800" : "bg-slate-50 text-slate-700 border-slate-200"), children: isBn ? "বড়" : "Large" })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          }),

          c.jsxs("div", {
            className: "bg-white rounded-3xl border border-orange-100 p-6 shadow-xs space-y-5",
            children: [
              c.jsxs("div", {
                className: "flex items-center gap-2.5",
                children: [
                  c.jsx("div", { className: "h-10 w-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-lg", children: "✏️" }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("h3", { className: "font-black text-sm sm:text-base text-slate-800", children: isBn ? "প্রোফাইল ও রেজিস্ট্রেশন তথ্য ঠিক করুন" : "Edit Profile & Registration Info" }),
                      c.jsx("p", { className: "text-xs text-slate-500", children: isBn ? "নাম, জন্ম তারিখ, রক্তের গ্রুপ, ঠিকানা, মোবাইল ও ছবি সংশোধন করুন" : "Fix your name, DOB, blood group, address, phone, or photo" })
                    ]
                  })
                ]
              }),
              c.jsxs("div", {
                className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5",
                children: [
                  c.jsxs("div", { className: "flex justify-between gap-2", children: [c.jsx("span", { className: "text-slate-500 font-semibold", children: isBn ? "পূর্ণ নাম:" : "Name:" }), c.jsx("span", { className: "font-bold text-slate-800", children: a.name })] }),
                  c.jsxs("div", { className: "flex justify-between gap-2", children: [c.jsx("span", { className: "text-slate-500 font-semibold", children: isBn ? "ইউজারনেম:" : "Username:" }), c.jsx("span", { className: "font-mono font-bold text-indigo-700 select-all", children: a.username || a.id })] }),
                  c.jsxs("div", { className: "flex justify-between gap-2", children: [c.jsx("span", { className: "text-slate-500 font-semibold", children: isBn ? "মোবাইল:" : "Mobile:" }), c.jsx("span", { className: "font-mono font-bold text-slate-800", children: a.phone })] }),
                  c.jsxs("div", { className: "flex justify-between gap-2", children: [c.jsx("span", { className: "text-slate-500 font-semibold", children: isBn ? "বর্তমান পদবি:" : "Designation:" }), c.jsx("span", { className: "font-bold text-orange-700", children: a.customDesignation || (isBn ? "সাধারণ সদস্য" : "General Member") })] }),
                  c.jsxs("div", { className: "flex justify-between gap-2", children: [c.jsx("span", { className: "text-slate-500 font-semibold", children: isBn ? "বর্তমান ঠিকানা:" : "Present Address:" }), c.jsx("span", { className: "font-semibold text-slate-700 text-right", children: a.district || (isBn ? "উল্লেখ নেই" : "Not set") })] })
                ]
              }),
              c.jsxs("div", {
                className: "flex flex-col sm:flex-row gap-2.5",
                children: [
                  c.jsx("button", {
                    type: "button",
                    onClick: () => { setEditMsg(""); setEditRegOpen(!0); },
                    className: "flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black shadow-sm cursor-pointer transition-all",
                    children: isBn ? "✏️ রেজিস্ট্রেশন ফরম ঠিক করুন" : "✏️ Edit Registration Form"
                  }),
                  c.jsx("button", {
                    type: "button",
                    onClick: () => openSabsRegistrationPdf(a, isBn),
                    className: "py-3 px-4 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-black shadow-sm cursor-pointer transition-all",
                    children: isBn ? "📄 PDF ডাউনলোড" : "📄 Download PDF"
                  })
                ]
              })
            ]
          })
        ]
      }),

      c.jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
        children: [
          c.jsxs("div", {
            className: "bg-white rounded-3xl border border-orange-100 p-6 shadow-xs space-y-4",
            children: [
              c.jsxs("div", {
                className: "flex items-center justify-between gap-2",
                children: [
                  c.jsxs("div", {
                    className: "flex items-center gap-2.5",
                    children: [
                      c.jsx("div", { className: "h-10 w-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-lg", children: "🔒" }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("h3", { className: "font-black text-sm sm:text-base text-slate-800", children: isBn ? "পাসওয়ার্ড পরিবর্তন করুন" : "Change Login Password" }),
                          c.jsx("p", { className: "text-xs text-slate-500", children: isBn ? "অক্ষর ও সংখ্যার সমন্বয়ে শক্তিশালী পাসওয়ার্ড সেট করুন" : "Use letters & numbers for better security" })
                        ]
                      })
                    ]
                  }),
                  c.jsx("button", {
                    type: "button",
                    onClick: () => setShowPass(v => !v),
                    className: "px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer",
                    children: showPass ? (isBn ? "🙈 লুকান" : "Hide") : (isBn ? "👁️ দেখুন" : "Show")
                  })
                ]
              }),
              passOk && c.jsxs("div", { className: "p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200 font-bold", children: ["✓ ", passOk] }),
              passErr && c.jsxs("div", { className: "p-3 bg-rose-50 text-rose-800 text-xs rounded-xl border border-rose-200 font-bold", children: ["⚠ ", passErr] }),
              c.jsxs("form", {
                onSubmit: handlePassSubmit,
                className: "space-y-3",
                children: [
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1", children: isBn ? "বর্তমান পাসওয়ার্ড / পিন *" : "Current Password / PIN *" }),
                      c.jsx("input", { type: showPass ? "text" : "password", required: !0, maxLength: 24, value: curPin, onChange: e => setCurPin(e.target.value), placeholder: "••••••••", className: "w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-800 focus:outline-none focus:border-orange-500" })
                    ]
                  }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1", children: isBn ? "নতুন পাসওয়ার্ড (অক্ষর + সংখ্যা) *" : "New Password (Letters + Numbers) *" }),
                      c.jsxs("div", {
                        className: "flex gap-2",
                        children: [
                          c.jsx("input", { type: showPass ? "text" : "password", required: !0, maxLength: 64, value: newPass, onChange: e => setNewPass(e.target.value), placeholder: (a && (a.role === "admin" || a.role === "super_admin")) ? (isBn ? "৮+ অক্ষর (বর্ণ + সংখ্যা)" : "8+ alphanumeric") : (isBn ? "৬+ অক্ষর (স্পেস ছাড়া)" : "6+ chars (no space)"), className: "flex-1 text-xs sm:text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-800 focus:outline-none focus:border-orange-500" }),
                          c.jsx("button", { type: "button", onClick: () => { const g = sabsGenerateStrongCode(10); setNewPass(g); setConfPass(g); setShowPass(!0); }, className: "px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-800 text-[11px] font-black cursor-pointer whitespace-nowrap", children: isBn ? "🎲 তৈরি" : "🎲 Gen" })
                        ]
                      }),
                      c.jsx(AgniStrengthMeter, { password: newPass, isAdmin: Boolean(a && (a.role === "admin" || a.role === "super_admin")), isBn })
                    ]
                  }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1", children: isBn ? "নতুন পাসওয়ার্ড নিশ্চিত করুন *" : "Confirm New Password *" }),
                      c.jsx("input", { type: showPass ? "text" : "password", required: !0, maxLength: 64, value: confPass, onChange: e => setConfPass(e.target.value), placeholder: isBn ? "আবার লিখুন" : "Re-enter password", className: "w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-800 focus:outline-none focus:border-orange-500" })
                    ]
                  }),
                  c.jsx("button", { type: "submit", disabled: passBusy, className: "w-full bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white font-black py-3 rounded-xl cursor-pointer text-xs uppercase tracking-wider transition-all", children: passBusy ? (isBn ? "আপডেট হচ্ছে..." : "Updating...") : (isBn ? "পাসওয়ার্ড আপডেট করুন" : "Update Password") })
                ]
              }),
              !sabsIsSpecialCouncil5(a) && c.jsx("div", {
                className: "pt-2 border-t border-slate-100 flex justify-end",
                children: c.jsx("button", {
                  type: "button",
                  onClick: async () => {
                    try { await fetch("/api/auth/logout-all", { method: "POST" }); } catch {}
                    if (window.__AGNI__) window.__AGNI__.clearTokens();
                    localStorage.removeItem("sans_user");
                    window.location.reload();
                  },
                  className: "px-4 py-2 rounded-xl bg-stone-800 hover:bg-black text-white text-xs font-bold cursor-pointer",
                  children: isBn ? "🚪 সব ডিভাইস থেকে লগআউট করুন" : "🚪 Sign out from all devices"
                })
              })
            ]
          }),

          c.jsxs("div", {
            className: "bg-white rounded-3xl border-2 border-rose-200 p-6 shadow-xs space-y-4",
            children: [
              c.jsxs("div", {
                className: "flex items-center gap-2.5",
                children: [
                  c.jsx("div", { className: "h-10 w-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center text-lg", children: "🗑️" }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("h3", { className: "font-black text-sm sm:text-base text-rose-800", children: isBn ? "পদ পরিবর্তন ও অ্যাকাউন্ট ডিলিট" : "Role Change Rule & Delete Account" }),
                      c.jsx("p", { className: "text-xs text-slate-500", children: isBn ? "নতুন পদে যেতে চাইলে অ্যাকাউন্ট ডিলিট করে পুনরায় রেজিস্ট্রেশন করুন" : "Delete your account and re-register to switch roles" })
                    ]
                  })
                ]
              }),
              c.jsx("div", {
                className: "p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 leading-relaxed font-semibold",
                children: isBn
                  ? "ℹ️ নিয়ম: সরাসরি পদ পরিবর্তন অপশন বন্ধ রাখা হয়েছে। আপনি যদি পদ বা কার্ডের ধরন পরিবর্তন করতে চান, তবে নিচ থেকে বর্তমান অ্যাকাউন্টটি সম্পূর্ণ ডিলিট করে বের হয়ে নতুন পদ নির্বাচন করে পুনরায় রেজিস্ট্রেশন করুন।"
                  : "ℹ️ Policy: Direct designation switching is disabled. To change your role or card tier, permanently delete your current account below and register again with the desired role."
              }),
              a.id === "SANS-001"
                ? c.jsx("div", { className: "p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900", children: isBn ? "🛡️ প্রধান প্রতিষ্ঠাতা সুপার অ্যাডমিন অ্যাকাউন্ট (SANS-001) নিরাপত্তার কারণে ডিলিট করা যাবে না।" : "🛡️ Root Super Admin account (SANS-001) cannot be deleted." })
                : !delOpen
                  ? c.jsx("button", {
                      type: "button",
                      onClick: () => { setDelErr(""); setDelOpen(!0); },
                      className: "w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-sm cursor-pointer transition-all",
                      children: isBn ? "🗑️ অ্যাকাউন্ট ডিলিট করে বের হয়ে যান" : "🗑️ Delete Account & Exit"
                    })
                  : c.jsxs("form", {
                      onSubmit: handleDeleteAccount,
                      className: "p-4 rounded-2xl bg-rose-50/70 border border-rose-300 space-y-3",
                      children: [
                        delErr && c.jsxs("div", { className: "p-2.5 rounded-xl bg-red-100 border border-red-300 text-red-800 text-xs font-bold", children: ["⚠ ", delErr] }),
                        c.jsxs("div", {
                          children: [
                            c.jsx("label", { className: "block text-[11px] font-bold text-rose-900 mb-1", children: isBn ? "আপনার বর্তমান পাসওয়ার্ড দিন *" : "Enter Your Current Password *" }),
                            c.jsx("input", { type: "password", required: !0, value: delPass, onChange: e => setDelPass(e.target.value), placeholder: "••••••••", className: "w-full text-xs border border-rose-300 rounded-xl px-3.5 py-2.5 bg-white font-mono focus:outline-none focus:border-rose-600" })
                          ]
                        }),
                        c.jsxs("div", {
                          children: [
                            c.jsx("label", { className: "block text-[11px] font-bold text-rose-900 mb-1", children: isBn ? "ডিলিট করার কারণ" : "Reason" }),
                            c.jsx("input", { type: "text", value: delReason, onChange: e => setDelReason(e.target.value), className: "w-full text-xs border border-rose-300 rounded-xl px-3.5 py-2 bg-white focus:outline-none focus:border-rose-600" })
                          ]
                        }),
                        c.jsxs("label", {
                          className: "flex items-start gap-2 text-xs text-rose-900 font-semibold cursor-pointer",
                          children: [
                            c.jsx("input", { type: "checkbox", checked: delAgreed, onChange: e => setDelAgreed(e.target.checked), className: "mt-0.5" }),
                            c.jsx("span", { children: isBn ? "আমি নিশ্চিত যে আমার অ্যাকাউন্টটি ডিলিট হয়ে যাবে এবং পরবর্তীতে নতুন করে রেজিস্ট্রেশন করে প্রবেশ করবো।" : "I understand my account will be deleted and I will re-register to enter again." })
                          ]
                        }),
                        c.jsxs("div", {
                          className: "flex gap-2",
                          children: [
                            c.jsx("button", { type: "submit", disabled: delBusy, className: "flex-1 py-2.5 px-3 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-black cursor-pointer disabled:opacity-50", children: delBusy ? (isBn ? "ডিলিট হচ্ছে..." : "Deleting...") : (isBn ? "⚠️ স্থায়ীভাবে ডিলিট ও বের হন" : "⚠️ Confirm Delete & Exit") }),
                            c.jsx("button", { type: "button", onClick: () => { setDelOpen(!1); setDelErr(""); }, className: "px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer", children: isBn ? "বাতিল" : "Cancel" })
                          ]
                        })
                      ]
                    })
            ]
          })
        ]
      }),

      sabsIsSpecialCouncil5(a) && c.jsxs("div", {
        className: "bg-white rounded-3xl border-2 border-orange-200 p-5 sm:p-6 shadow-sm space-y-3",
        children: [
          c.jsxs("div", {
            className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
            children: [
              c.jsxs("div", {
                className: "flex items-center gap-2.5",
                children: [
                  c.jsx("span", { className: "h-9 w-9 rounded-2xl bg-orange-600 text-white flex items-center justify-center text-base font-black shrink-0", children: "🔥" }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("h4", { className: "font-black text-sm text-slate-900", children: isBn ? "অগ্নি (AGNI) জিরো-ট্রাস্ট নিরাপত্তা" : "AGNI Zero-Trust Protection" }),
                      c.jsx("p", { className: "text-[11px] text-slate-500", children: isBn ? "আপনার অ্যাকাউন্ট ও সকল তথ্য সর্বোচ্চ এনক্রিপশনে সুরক্ষিত" : "Your account and data are secured with multi-layer encryption" })
                    ]
                  })
                ]
              }),
              c.jsx("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-black self-start", children: isBn ? "✅ সক্রিয় (AGNI-v2.0)" : "✅ Active (AGNI-v2.0)" })
            ]
          }),
          c.jsxs("div", {
            className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold text-slate-700",
            children: [
              c.jsx("div", { className: "p-2.5 rounded-xl bg-orange-50/70 border border-orange-100", children: isBn ? "🔐 scrypt পাসওয়ার্ড হ্যাশ" : "🔐 scrypt Password Hash" }),
              c.jsx("div", { className: "p-2.5 rounded-xl bg-orange-50/70 border border-orange-100", children: isBn ? "🛡️ CSRF ও সেশন ঢাল" : "🛡️ CSRF & Session Shield" }),
              c.jsx("div", { className: "p-2.5 rounded-xl bg-orange-50/70 border border-orange-100", children: isBn ? "🚫 ব্রুট-ফোর্স লকআউট" : "🚫 Brute-Force Lockout" }),
              c.jsx("div", { className: "p-2.5 rounded-xl bg-orange-50/70 border border-orange-100", children: isBn ? "⛓️ হ্যাশ-চেইন অডিট" : "⛓️ Hash-Chain Audit" })
            ]
          }),
          c.jsx("div", {
            className: "flex justify-end pt-1",
            children: c.jsx("button", {
              type: "button",
              onClick: async () => {
                try {
                  await fetch("/api/auth/logout-all", { method: "POST" });
                } catch {}
                if (window.__AGNI__) window.__AGNI__.clearTokens();
                localStorage.removeItem("sans_user");
                window.location.reload();
              },
              className: "px-4 py-2 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-bold cursor-pointer",
              children: isBn ? "🚪 সব ডিভাইস থেকে লগআউট করুন" : "🚪 Sign out from all devices"
            })
          })
        ]
      }),
      editRegOpen && c.jsx(RegistrationEditModal, {
        member: a,
        currentUser: a,
        lang: i,
        onClose: () => setEditRegOpen(!1),
        onSaved: (u) => {
          setEditRegOpen(!1);
          setEditMsg(isBn ? "✅ আপনার তথ্য সফলভাবে সংশোধন ও সংরক্ষণ করা হয়েছে!" : "✅ Profile details updated successfully!");
          if (o) o(u);
        }
      })
    ]
  });
}
function ew(){const[a,i]=M.useState(null),[o,l]=M.useState(0),[d,f]=M.useState("bn"),[h,p]=M.useState("home"),[sabsTheme,setSabsTheme]=M.useState(()=>localStorage.getItem("sans_theme")||"saffron"),[sabsFontSize,setSabsFontSize]=M.useState(()=>localStorage.getItem("sans_font_size")||"normal"),[g,x]=M.useState("login"),[b,v]=M.useState(""),[S,T]=M.useState(""),[showPin,setShowPin]=M.useState(!1),[C,O]=M.useState(""),[B,U]=M.useState(""),[X,G]=M.useState(""),[L,Q]=M.useState(""),[J,Z]=M.useState(""),[W,ne]=M.useState(""),[k,re]=M.useState(""),[P,Ne]=M.useState(""),[de,Me]=M.useState("normal"),[R,F]=M.useState(""),[I,oe]=M.useState("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60"),[K,j]=M.useState(!1),[_,$]=M.useState(""),te=[{url:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60",label:"পুরুষ ১"},{url:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",label:"নারী ১"},{url:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60",label:"পুরুষ ২"},{url:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=60",label:"নারী ২"}],fe=["সাধারণ সদস্য (General)","ছাত্র সদস্য (Student)","কার্যকরী সদস্য"],ge=["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"],we=["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"],[bootSplash,setBootSplash]=M.useState(!0),[st,Re]=M.useState(!1),[ua,On]=M.useState(""),[Qi,Yr]=M.useState(!1),[tn,Ke]=M.useState(""),[Ha,_t]=M.useState(""),[Zi,da]=M.useState(!1),[kn,qa]=M.useState(""),[Ls,Pi]=M.useState(""),[it,Ji]=M.useState(""),[fn,Us]=M.useState(""),[fa,Fi]=M.useState(""),[Hs,$i]=M.useState(!1),[reviewReg,setReviewReg]=M.useState(!1),[motherName,setMotherName]=M.useState(""),[dob,setDob]=M.useState(""),[bloodGroup,setBloodGroup]=M.useState(""),[gender,setGender]=M.useState("পুরুষ"),[education,setEducation]=M.useState(""),[regEmail,setRegEmail]=M.useState(""),[emergContact,setEmergContact]=M.useState(""),[permAddr,setPermAddr]=M.useState("গ্রাম: সাদীনগর, ডাকঘর: শান্তিরহাট, থানা: ভূজপুর, উপজেলা: ফটিকছড়ি, জেলা: চট্টগ্রাম।"),Le=Ua[d];const navTab=nt=>{if(nt===h)return;try{window.history.pushState({sabsTab:nt},"")}catch{}p(nt);window.scrollTo({top:0,behavior:"smooth"})};const goBackTab=()=>{if(h!=="home")navTab("home")};M.useEffect(()=>{try{window.history.replaceState({sabsTab:"home"},"")}catch{}const onPop=e=>{const st=e.state;if(st&&st.sabsTab){p(st.sabsTab)}else{p("home")}};const onEsc=e=>{if(e.key==="Escape"){if(Zi){da(!1);Ke("");_t("")}else if(g==="register"&&!a){x("login");Ke("");_t("")}else if(a&&h!=="home"&&!document.querySelector(".fixed.inset-0.z-50")){p("home")}}};window.addEventListener("popstate",onPop);window.addEventListener("keydown",onEsc);return()=>{window.removeEventListener("popstate",onPop);window.removeEventListener("keydown",onEsc)}},[Zi,g,a,h]);M.useEffect(()=>{const onExp=()=>{i(null),localStorage.removeItem("sans_user"),p("home"),Ke(d==="bn"?"অগ্নি সুরক্ষা: নিরাপত্তার কারণে সেশনের মেয়াদ শেষ হয়েছে। অনুগ্রহ করে আবার লগইন করুন।":"AGNI: Your session expired. Please log in again.")};window.addEventListener("agni:session-expired",onExp);const ee=localStorage.getItem("sans_user");if(ee){try{i(JSON.parse(ee))}catch{localStorage.removeItem("sans_user")}fetch("/api/auth/me").then(async r=>{if(r.ok){const j=await r.json();if(j&&j.member){i(j.member),localStorage.setItem("sans_user",JSON.stringify(j.member))}}else{i(null),localStorage.removeItem("sans_user");if(window.__AGNI__)window.__AGNI__.clearTokens()}}).catch(()=>{})}fetch("/api/public-stats").then(pe=>pe.json()).then(pe=>{pe&&typeof pe.activeMembersCount=="number"&&l(pe.activeMembersCount)}).catch(pe=>console.error("Error fetching stats on initialization",pe));return()=>window.removeEventListener("agni:session-expired",onExp)},[]);const ha=async ee=>{if(ee.preventDefault(),!b||!S){Ke(Le.errorGeneric);return}Ke(""),_t(""),On(d==="bn"?"সনাতন সদস্য ডাটাবেজ ভেরিফাই করা হচ্ছে...":"Verifying Sanatana Member Authentication..."),Re(!0),setTimeout(async()=>{try{const pe=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:b,phone:b,password:S,pin:S})}),xt=await pe.json();if(!pe.ok)throw new Error(xt.error||"Login validation failed");if(window.__AGNI__&&xt.sessionToken){window.__AGNI__.setTokens(xt.sessionToken,xt.csrfToken||"")}i(xt.member),localStorage.setItem("sans_user",JSON.stringify(xt.member)),_t(d==="bn"?"ভেরিফিকেশন সফল! প্রবেশদ্বার উন্মুক্ত...":"Verification successful! Entrance granted..."),v(""),T("")}catch(pe){Ke(pe.message||Le.invalidLogin),window.scrollTo({top:0,behavior:"smooth"})}finally{Re(!1)}},1350)},mt=ee=>{var xt;const pe=(xt=ee.target.files)==null?void 0:xt[0];if(pe){if(pe.size>5*1024*1024){Ke(d==="bn"?"ছবির সাইজ ৫ মেগাবাইটের কম হতে হবে!":"Image size must be less than 5MB!");return}const Mt=new FileReader;Mt.onloadend=()=>{if(typeof Mt.result=="string"){const ma=new Image;ma.src=Mt.result,ma.onload=()=>{const hn=document.createElement("canvas"),Xa=180,pa=Xa/ma.width;hn.width=Xa,hn.height=ma.height*pa;const Wi=hn.getContext("2d");if(Wi){Wi.drawImage(ma,0,0,hn.width,hn.height);const Ii=hn.toDataURL("image/jpeg",.75);oe(Ii)}else oe(Mt.result)}}},Mt.readAsDataURL(pe)}},nn=async ee=>{if(ee.preventDefault(),!C||!X||!J){Ke(Qr==="bn"?"অনুগ্রহ করে আপনার নাম, মোবাইল এবং পাসওয়ার্ড দিন।":"Please provide name, phone and password.");return}if(J.trim().length<6||J.trim().length>64||/\s/.test(J.trim())){Ke(Qr==="bn"?"পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে (স্পেস ছাড়া, যেমন: Joy12345)।":"Password must be 6-64 chars with no spaces (e.g. Joy12345).");window.scrollTo({top:0,behavior:"smooth"});return}if((W&&W.trim())&&(J.trim().length<8||!/[a-zA-Z]/.test(J)||!/\d/.test(J))){Ke(Qr==="bn"?"অ্যাডমিন রেজিস্ট্রেশনে পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের (ইংরেজি বর্ণ + সংখ্যা) হতে হবে।":"Admin registration password must be 8+ chars with letters & numbers.");window.scrollTo({top:0,behavior:"smooth"});return}if(!K){Ke(d==="bn"?"নিবন্ধন সম্পন্ন করতে সনাতন ধর্মীয় নাগরিক পত্রে এবং সংঘের নিয়মে সৎ সম্মতি ঘোষণা প্রদান আবশ্যক।":"Sanatana faith declaration consensus is required to enlist.");return}if((de==="gold"||de==="silver")&&!W){Ke(d==="bn"?"গোল্ডেন বা সিলভার কাউন্সিল কার্ড নিবন্ধনে সঠিক এডমিন সিক্রেট পাসকোড আবশ্যক।":"Admin secret key is required for Golden/Silver high council layers.");return}Ke(""),_t(""),On(d==="bn"?"মা দুর্গার আশীর্বাদে নতুন ভেরিফাইড অগ্নিবীর অ্যাকাউন্ট প্রস্তুত হচ্ছে...":"Registering new spiritual account. Sri Durga Sahay..."),Re(!0),setTimeout(async()=>{try{const pe=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:C,phone:X,pin:J.trim(),password:J.trim(),adminKey:W,fatherName:B,motherName,dateOfBirth:dob,bloodGroup,gender,education,email:regEmail,emergencyContact:emergContact,permanentAddress:permAddr,whatsapp:L||X,occupation:k||(_?"সারির কর্মজীবী":"ধর্মরক্ষী"),district:P.trim(),cardType:de,customDesignation:R||(de==="normal"?"অগ্নিবীর সাধারণ সদস্য":"পরিচালনা আধিকারিক"),avatarUrl:I,isHinduDeclarationChecked:K,nidBirthCert:_||"Pending"})}),xt=await pe.json();if(!pe.ok)throw new Error(xt.error||"Registration failed");if(window.__AGNI__&&xt.sessionToken){window.__AGNI__.setTokens(xt.sessionToken,xt.csrfToken||"")}const genUsr=(xt.member&&xt.member.username)||sabsPreviewUsername(C,X)||X;_t(d==="bn"?`নিবন্ধন সম্পন্ন! আপনার ইউজারনেম: ${genUsr} — এখন পাসওয়ার্ড দিয়ে লগইন করুন।`:`Registration successful! Your Username: ${genUsr} — Sign in now.`),x("login"),v(genUsr),window.scrollTo({top:0,behavior:"smooth"}),l(Mt=>Mt+1),O(""),U(""),G(""),Q(""),Z(""),ne(""),re(""),F(""),j(!1),$(""),setMotherName(""),setDob(""),setBloodGroup(""),setGender("পুরুষ"),setEducation(""),setRegEmail(""),setEmergContact(""),setReviewReg(!1)}catch(pe){Ke(pe.message||Le.errorGeneric),window.scrollTo({top:0,behavior:"smooth"})}finally{Re(!1)}},1350)},pt=async ee=>{if(ee.preventDefault(),!kn||!Ls||!it||!fn){Ke(d==="bn"?"ভেরিফিকেশনের জন্য সমস্ত ঘর পূরণ করা আবশ্যক।":"All fields are required for verification.");return}if(fn.trim().length<4||fn.trim().length>24||/\s/.test(fn.trim())||!/[a-zA-Z]/.test(fn)||!/\d/.test(fn)){Ke(d==="bn"?"নতুন পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে এবং ইংরেজি বর্ণ ও সংখ্যা থাকতে হবে (যেমন: Joy1234)।":"New password must be 4-24 chars with letters & numbers.");return}if(fn!==fa){Ke(d==="bn"?"নতুন পাসওয়ার্ড এবং নিশ্চিতকরণ পাসওয়ার্ড মেলেনি!":"Passwords do not match!");return}Ke(""),_t(""),$i(!0),On(d==="bn"?"আপনার প্রদত্ত তথ্য ভেরিফাই করা হচ্ছে...":"Verifying your security credentials..."),Re(!0);try{const pe=await fetch("/api/auth/reset-pin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:kn,phone:kn,fatherName:Ls,nidBirthCert:it,newPin:fn.trim(),newPassword:fn.trim()})}),xt=await pe.json();if(!pe.ok)throw new Error(xt.error||"Reset validation failed");_t(d==="bn"?"পাসওয়ার্ড সফলভাবে রিসেট হয়েছে! অনুগ্রহ করে নতুন পাসওয়ার্ড দিয়ে লগইন করুন।":"Password reset successful! Please sign in."),v(xt.username||kn),T(""),da(!1),qa(""),Pi(""),Ji(""),Us(""),Fi("")}catch(pe){Ke(pe.message||(d==="bn"?"পিন রিসেট ব্যর্থ হয়েছে!":"PIN Reset failed!"))}finally{$i(!1),Re(!1)}},Xr=()=>{fetch("/api/auth/logout",{method:"POST"}).catch(()=>{});if(window.__AGNI__)window.__AGNI__.clearTokens();i(null),localStorage.removeItem("sans_user"),p("home")},handleAccountDeleted=()=>{if(window.__AGNI__)window.__AGNI__.clearTokens();i(null),localStorage.removeItem("sans_user"),p("home"),x("register"),v(""),T(""),Ke(""),_t(d==="bn"?"অ্যাকাউন্ট ডিলিট সম্পন্ন হয়েছে! এখন আপনার নতুন পদ নির্বাচন করে পুনরায় রেজিস্ট্রেশন করুন।":"Account deleted! Please choose your new role and register again."),l(Mt=>Math.max(0,Mt-1))},handleThemeChange=k=>{setSabsTheme(sabsApplyTheme(k))},handleFontChange=k=>{setSabsFontSize(sabsApplyFontSize(k))},Kr=()=>{f(ee=>ee==="bn"?"en":"bn")},Qr=d,Ga=ee=>{i(ee),localStorage.setItem("sans_user",JSON.stringify(ee))},Ya=()=>{if(!a)return null;switch(h){case"home":return c.jsx(WN,{currentUser:a,lang:d,onUpdateUser:Ga,onOpenSettings:()=>navTab("settings")});case"notices":return c.jsx(P1,{currentUser:a,lang:d});case"ledger":return c.jsx(J1,{currentUser:a,lang:d});case"stats":return c.jsx(F1,{currentUser:a,lang:d});case"settings":return c.jsx(SettingsPanel,{currentUser:a,lang:d,onUpdateUser:Ga,onAccountDeleted:handleAccountDeleted,onChangeLang:Kr,theme:sabsTheme,onChangeTheme:handleThemeChange,fontSize:sabsFontSize,onChangeFontSize:handleFontChange});case"superadmin":return sabsIsSpecialCouncil5(a)?c.jsx(SuperAdminPanel,{currentUser:a,lang:d,onUpdateUser:Ga,onClose:()=>navTab("home")}):null;case"members":return(a.role==="admin"||a.role==="super_admin")?c.jsx($1,{currentUser:a,lang:d}):c.jsx("div",{className:"text-center py-8 text-slate-500",children:"Access Restricted."});default:return null}};return c.jsxs("div",{className:"min-h-screen bg-[#faf7f2] sabs-app-shell font-sans antialiased text-slate-800 flex flex-col selection:bg-orange-600 selection:text-white",children:[c.jsx(Hg,{children:(bootSplash||st)&&c.jsx(IN,{message:st?ua:(d==="bn"?"জয় শ্রী হনুমান • পোর্টাল লোড হচ্ছে...":"Jai Shri Hanuman • Loading Portal..."),durationMs:1350,onFinished:()=>{if(bootSplash)setBootSplash(!1)}})}),c.jsx("header",{className:"sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 py-3.5 px-4 sm:px-6 shadow-xs",children:c.jsxs("div",{className:"max-w-7xl mx-auto flex items-center justify-between gap-4",children:[c.jsxs("div",{className:"flex items-center gap-2.5",children:[c.jsx("div",{className:"h-10 w-10 sm:h-11 sm:w-11 bg-[#2c0b0e] border-2 border-amber-400/80 rounded-full flex items-center justify-center overflow-hidden shadow-sm shrink-0",children:c.jsx("img",{src:"/assets/aistudio/sabs-logo-transparent.png",alt:"Logo",className:"h-8 w-8 sm:h-9 sm:w-9 object-contain"})}),c.jsxs("div",{children:[c.jsx("h1",{className:"text-xs sm:text-sm md:text-base font-black text-slate-800 tracking-tight leading-tight",children:Le.appName}),c.jsx("p",{className:"text-[9px] sm:text-xs font-semibold text-orange-600 uppercase tracking-widest leading-none mt-0.5",children:Le.subTitle})]})]}),c.jsxs("div",{className:"flex items-center gap-2.5",children:[c.jsxs("button",{onClick:Kr,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold border-2 border-orange-300 rounded-xl bg-orange-50 text-orange-800 hover:bg-orange-100 transition-colors shadow-sm cursor-pointer",children:[c.jsx(s1,{className:"h-3.5 w-3.5 text-slate-400"}),c.jsx("span",{children:d==="bn"?"English":"বাংলা"})]}),a&&c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsxs("div",{className:"hidden md:block text-right",children:[c.jsxs("div",{className:"text-[11px] font-bold text-slate-700 flex items-center gap-1 justify-end",children:[c.jsx(Y1,{className:"h-3.5 w-3.5 text-orange-600"}),c.jsx("span",{children:a.name})]}),c.jsx("div",{className:"text-[8px] uppercase tracking-wider font-extrabold text-orange-600",children:a.role==="super_admin"?(d==="bn"?"সুপার অ্যাডমিন":"Super Admin"):a.role==="admin"?Le.roleAdmin:Le.roleMember})]}),c.jsx(SabsNotificationBell,{currentUser:a,lang:d,onOpenLedger:()=>navTab("ledger")}),c.jsx("button",{onClick:Xr,className:"p-2 border-2 border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl transition-all shadow-sm cursor-pointer",title:Le.logout,children:c.jsx(g1,{className:"h-4 w-4"})})]})]})]})}),c.jsx("main",{className:"flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8",children:a?c.jsxs("div",{className:"space-y-6",children:[c.jsxs("div",{className:`bg-gradient-to-r from-orange-50/80 via-amber-50/70 to-orange-50/80 rounded-2xl border-2 border-orange-200/90 p-2.5 shadow-sm grid grid-cols-2 sm:grid-cols-3 gap-2.5 ${(a.role==="admin"||a.role==="super_admin")?(sabsIsSpecialCouncil5(a)?"md:grid-cols-7":"md:grid-cols-6"):(sabsIsSpecialCouncil5(a)?"md:grid-cols-6":"md:grid-cols-5")}`,children:[c.jsxs("button",{onClick:()=>navTab("home"),className:`p-3.5 rounded-xl border-2 font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95 ${h==="home"?"bg-gradient-to-br from-orange-600 via-rose-600 to-amber-600 text-white border-orange-600 shadow-md ring-2 ring-orange-400/40":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:text-orange-700 hover:bg-orange-50"}`,children:[c.jsx("span",{className:"text-base",children:"🏛️"}),c.jsx("span",{className:"font-extrabold text-center",children:Le.tabHome})]}),c.jsxs("button",{onClick:()=>navTab("notices"),className:`p-3.5 rounded-xl border-2 font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95 ${h==="notices"?"bg-gradient-to-br from-orange-600 via-rose-600 to-amber-600 text-white border-orange-600 shadow-md ring-2 ring-orange-400/40":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:text-orange-700 hover:bg-orange-50"}`,children:[c.jsx("span",{className:"text-base",children:"📢"}),c.jsx("span",{className:"font-extrabold text-center",children:Le.tabNotices})]}),c.jsxs("button",{onClick:()=>navTab("ledger"),className:`p-3.5 rounded-xl border-2 font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95 ${h==="ledger"?"bg-gradient-to-br from-orange-600 via-rose-600 to-amber-600 text-white border-orange-600 shadow-md ring-2 ring-orange-400/40":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:text-orange-700 hover:bg-orange-50"}`,children:[c.jsx("span",{className:"text-base",children:"📖"}),c.jsx("span",{className:"font-extrabold text-center",children:Le.tabLedger})]}),c.jsxs("button",{onClick:()=>navTab("stats"),className:`p-3.5 rounded-xl border-2 font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95 ${h==="stats"?"bg-gradient-to-br from-orange-600 via-rose-600 to-amber-600 text-white border-orange-600 shadow-md ring-2 ring-orange-400/40":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:text-orange-700 hover:bg-orange-50"}`,children:[c.jsx("span",{className:"text-base",children:"📊"}),c.jsx("span",{className:"font-extrabold text-center",children:Le.tabStats})]}),(a.role==="admin"||a.role==="super_admin")&&c.jsxs("button",{onClick:()=>navTab("members"),className:`p-3.5 rounded-xl border-2 font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95 ${h==="members"?"bg-gradient-to-br from-orange-600 via-rose-600 to-amber-600 text-white border-orange-600 shadow-md ring-2 ring-orange-400/40":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:text-orange-700 hover:bg-orange-50"}`,children:[c.jsx("span",{className:"text-base",children:"👥"}),c.jsx("span",{className:"font-extrabold text-center",children:Le.tabMembers})]}),sabsIsSpecialCouncil5(a)&&c.jsxs("button",{onClick:()=>navTab("superadmin"),className:`p-3.5 rounded-xl border font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95 col-span-2 sm:col-span-1 ${h==="superadmin"?"bg-gradient-to-br from-purple-700 via-indigo-700 to-slate-900 text-white border-purple-600 shadow-lg ring-2 ring-purple-400":"bg-purple-50 text-purple-900 border-purple-300 hover:border-purple-500 hover:bg-purple-100"}`,children:[c.jsx("span",{className:"text-base",children:"👑"}),c.jsx("span",{className:"font-extrabold text-center",children:d==="bn"?"সুপার কন্ট্রোল (Super Admin)":"Super Control"})]}),c.jsxs("button",{onClick:()=>navTab("settings"),className:`p-3.5 rounded-xl border-2 font-bold text-xs sm:text-sm tracking-wide flex flex-col sm:flex-row items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95 ${h==="settings"?"bg-gradient-to-br from-orange-600 via-rose-600 to-amber-600 text-white border-orange-600 shadow-md ring-2 ring-orange-400/40":"bg-white text-slate-800 border-orange-200 hover:border-orange-500 hover:text-orange-700 hover:bg-orange-50"}`,children:[c.jsx("span",{className:"text-base",children:"⚙️"}),c.jsx("span",{className:"font-extrabold text-center",children:d==="bn"?"সেটিংস":"Settings"})]})]}),c.jsxs("div",{className:"bg-amber-50/20 rounded-3xl mt-4 space-y-4",children:[h!=="home"&&c.jsxs("div",{className:"flex items-center justify-between gap-3 bg-white border-2 border-orange-200 rounded-2xl px-4 py-2.5 shadow-sm animate-fadeIn",children:[c.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[c.jsx("button",{type:"button",onClick:goBackTab,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-300 text-xs font-extrabold cursor-pointer transition-all shrink-0",children:d==="bn"?"← ফিরে যান":"← Back"}),c.jsx("span",{className:"text-xs sm:text-sm font-black text-slate-800 truncate",children:h==="notices"?Le.tabNotices:h==="ledger"?Le.tabLedger:h==="stats"?Le.tabStats:h==="members"?Le.tabMembers:h==="settings"?(d==="bn"?"⚙️ সেটিংস ও কাস্টমাইজেশন":"⚙️ Settings & Account"):(d==="bn"?"👑 সুপার কন্ট্রোল":"👑 Super Control")})]}),c.jsx("button",{type:"button",onClick:()=>navTab("home"),title:d==="bn"?"বন্ধ করে মূল পাতায় ফিরুন":"Close Page",className:"h-9 w-9 shrink-0 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 flex items-center justify-center font-black text-sm shadow-sm cursor-pointer transition-all",children:"✕"})]}),c.jsx(Hg,{mode:"wait",children:c.jsx(at.div,{initial:{opacity:0,y:8},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.2,ease:"easeOut"},children:Ya()},h)})]})]}):c.jsxs("div",{className:"space-y-6 md:space-y-8 py-1 md:py-4",children:[c.jsxs(at.div,{initial:{opacity:0,y:-8},animate:{opacity:1,y:0},className:"relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2c0b0e] via-[#4a1216] to-[#2c0b0e] text-white px-5 py-4 sm:px-7 sm:py-5 shadow-md border border-amber-500/30",children:[c.jsx("div",{className:"absolute -top-10 -right-10 h-40 w-40 bg-amber-500/10 blur-3xl pointer-events-none rounded-full"}),c.jsxs("div",{className:"relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-2.5 text-center md:text-left",children:[c.jsxs("div",{className:"space-y-1",children:[c.jsxs("div",{className:"text-[11px] font-bold text-amber-300 uppercase tracking-widest",children:["🕉️ ",d==="bn"?"মঙ্গলা চরণ ও মা দুর্গার আশীর্বাদ":"Sacred Invocation & Protection"]}),c.jsx("h3",{className:"text-sm sm:text-base font-serif italic text-amber-100 font-bold leading-relaxed",children:'"ওঁ সর্বমঙ্গলমঙ্গল্যে শিবে সর্বার্থসাধিকে। শরণ্যে ত্র্যম্বকে গৌরি নারায়ণি নমোঽস্তু তে॥"'})]}),c.jsx("p",{className:"text-xs text-stone-300 font-medium md:max-w-xs leading-relaxed md:text-right",children:d==="bn"?"সাদীনগর অগ্নি বীর সংঘের প্রতিটি সেবামূলক কাজে মা সহায় হউন।":"May the Supreme Mother bless every noble initiative of our Sangha."})]})]}),c.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start",children:[c.jsxs("div",{className:"lg:col-span-7 order-2 lg:order-1 space-y-5",children:[c.jsxs(at.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.45},className:"bg-white/75 backdrop-blur-xs rounded-3xl border border-stone-200/80 p-5 sm:p-6 space-y-2.5",children:[c.jsx("div",{className:"text-xs font-extrabold text-orange-800 tracking-wide flex items-center gap-2",children:d==="bn"?"🔱 ধর্ম · ঐক্য · সেবা · শৃঙ্খলা":"🔱 Dharma · Unity · Service · Discipline"}),c.jsx("h2",{className:"text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight",children:d==="bn"?"ডিজিটাল চাঁদা খাতা ও সদস্য পোর্টাল":"Digital Subscription & Member Portal"}),c.jsx("p",{className:"text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl",children:d==="bn"?"পবিত্র সনাতন কৃষ্টির সম্মান রক্ষায় এবং প্রতি বছর সার্বজনীন ধর্মীয় পূজা উৎসব সুশৃঙ্খলভাবে পরিচালনার স্বার্থে প্রতিষ্ঠিত হয়েছে সাদীনগর অগ্নি বীর সংঘ। আমাদের স্বচ্ছ সদস্য তালিকা, ডিজিটাল আইডি কার্ড ও মাসিক চাঁদা ট্র্যাকিং এখন পুরোপুরি পেপারলেস।":"Sadinagar Agni Veer Sangha coordinates monthly donations, digital member IDs, financial audits, and notice announcements digitally for complete transparency."})]}),c.jsx(at.div,{initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{delay:.15,duration:.45},children:c.jsx(Z1,{lang:d})})]}),c.jsxs("div",{className:"lg:col-span-5 order-1 lg:order-2 space-y-4 w-full max-w-md mx-auto lg:max-w-none lg:sticky lg:top-24",children:[c.jsxs(at.div,{initial:{opacity:0,scale:.98},animate:{opacity:1,scale:1},className:"bg-white rounded-3xl border border-stone-200 shadow-xl shadow-stone-900/5 overflow-hidden",children:[c.jsx("div",{className:"h-1.5 bg-gradient-to-r from-[#7c1d18] via-orange-600 to-amber-500"}),c.jsxs("div",{className:"p-5 sm:p-7",children:[c.jsxs("div",{className:"flex items-center gap-3 mb-5",children:[c.jsx("div",{className:"h-11 w-11 rounded-2xl bg-[#2c0b0e] border border-amber-400/60 flex items-center justify-center shrink-0 shadow-sm overflow-hidden",children:c.jsx("img",{src:"/assets/aistudio/sabs-logo-transparent.png",alt:"SABS",className:"h-9 w-9 object-contain"})}),c.jsxs("div",{className:"min-w-0",children:[c.jsx("h2",{className:"text-base sm:text-lg font-black text-slate-900 leading-tight",children:Zi?(d==="bn"?"পাসওয়ার্ড পুনরুদ্ধার":"Reset Password"):g==="login"?(d==="bn"?"সদস্য পোর্টালে প্রবেশ করুন":"Member Portal Sign In"):(d==="bn"?"নতুন সদস্য নিবন্ধন":"New Member Registration")}),c.jsx("p",{className:"text-xs text-slate-500 mt-0.5 truncate",children:Zi?(d==="bn"?"যাচাইকৃত তথ্যের মাধ্যমে নতুন পাসওয়ার্ড সেট করুন":"Verify credentials to update your password"):g==="login"?(d==="bn"?"আপনার ইউজারনেম (অথবা মোবাইল নম্বর) ও পাসওয়ার্ড দিন":"Enter your username (or mobile) & password"):(d==="bn"?"সঠিক তথ্য দিয়ে আপনার ডিজিটাল সদস্যপদ খুলুন":"Complete the form below to join digitally")})]})]}),c.jsxs("div",{className:"bg-stone-100 p-1.5 rounded-2xl border border-stone-200/80 grid grid-cols-2 gap-1.5 mb-5",children:[c.jsxs("button",{type:"button",onClick:()=>{x("login"),da(!1),Ke(""),_t("")},className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${g==="login"&&!Zi?"bg-white text-orange-800 border border-orange-200/90 shadow-xs font-black":"text-slate-600 hover:text-slate-900 font-bold"}`,children:["🔐 ",Le.loginTab]}),c.jsxs("button",{type:"button",onClick:()=>{x("register"),da(!1),Ke(""),_t("")},className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5 ${g==="register"?"bg-white text-orange-800 border border-orange-200/90 shadow-xs font-black":"text-slate-600 hover:text-slate-900 font-bold"}`,children:["✍️ ",Le.registerTab]})]}),Ha&&c.jsxs("div",{className:"p-3.5 bg-emerald-50 text-emerald-900 text-xs rounded-xl border border-emerald-200 mb-4 flex items-center gap-2 font-semibold",children:[c.jsx(ld,{className:"h-5 w-5 text-emerald-600 shrink-0"}),c.jsx("span",{children:Ha})]}),tn&&c.jsxs("div",{className:"p-3.5 bg-rose-50 text-rose-800 text-xs rounded-xl border border-rose-200 mb-4 flex items-center gap-2 font-semibold",children:[c.jsx(d1,{className:"h-5 w-5 text-rose-600 shrink-0"}),c.jsx("span",{children:tn})]}),c.jsx(Hg,{mode:"wait",children:g==="login"?Zi?c.jsxs(at.form,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},exit:{opacity:0,x:10},transition:{duration:.2,ease:"easeOut"},onSubmit:pt,className:"space-y-4",children:[c.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2.5 border-b border-stone-100",children:[c.jsx("button",{type:"button",onClick:()=>{da(!1),Ke(""),_t("")},className:"inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 border border-stone-300 text-xs font-extrabold cursor-pointer transition-colors",children:d==="bn"?"← লগইন এ ফিরুন":"← Back to Login"}),c.jsx("button",{type:"button",onClick:()=>{da(!1),Ke(""),_t("")},title:d==="bn"?"বন্ধ করুন":"Close",className:"h-8 w-8 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 flex items-center justify-center font-black text-xs cursor-pointer transition-all",children:"✕"})]}),c.jsxs("div",{className:"p-3 bg-amber-50/70 rounded-xl border border-amber-200/80 text-xs text-slate-700 leading-relaxed flex gap-2",children:[c.jsx(Ru,{className:"h-5 w-5 text-orange-600 shrink-0 mt-0.5"}),c.jsx("span",{children:d==="bn"?"নিবন্ধিত মোবাইল নম্বর, পিতার নাম এবং জাতীয় পরিচয়পত্র/জন্ম নিবন্ধন নম্বর যাচাই করে পিন রিসেট করুন।":"Verify registered mobile, father's name, and NID/Birth registration to reset your PIN."})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-extrabold text-slate-700 mb-1.5",children:d==="bn"?"ইউজারনেম অথবা মোবাইল নম্বর *":"Username or Mobile Number *"}),c.jsx("input",{type:"text",required:!0,maxLength:40,placeholder:d==="bn"?"যেমন: joy1712345678 অথবা +88017...":"e.g. joy1712345678 or +88017...",value:kn,onChange:ee=>qa(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono font-bold text-slate-900 transition-colors"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-extrabold text-slate-700 mb-1.5",children:d==="bn"?"পিতার নাম *":"Father's Name *"}),c.jsxs("div",{className:"relative",children:[c.jsx(fx,{className:"absolute left-3.5 top-3.5 h-4 w-4 text-orange-600/80"}),c.jsx("input",{type:"text",required:!0,placeholder:d==="bn"?"যেমন: দেবব্রত শীল":"Father's Name",value:Ls,onChange:ee=>Pi(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-medium text-slate-900 transition-colors"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-extrabold text-slate-700 mb-1.5",children:d==="bn"?"জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন নং *":"NID / Birth Registration No *"}),c.jsxs("div",{className:"relative",children:[c.jsx(Iv,{className:"absolute left-3.5 top-3.5 h-4 w-4 text-orange-600/80"}),c.jsx("input",{type:"text",required:!0,placeholder:"যেমন: 876543210",value:it,onChange:ee=>Ji(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono text-slate-900 font-bold transition-colors"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3.5",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-extrabold text-slate-700 mb-1.5",children:d==="bn"?"নতুন পাসওয়ার্ড (অক্ষর + সংখ্যা) *":"New Password (Letters + Numbers) *"}),c.jsx("input",{type:"password",required:!0,maxLength:24,placeholder:d==="bn"?"যেমন: Joy1234":"e.g. Joy1234",value:fn,onChange:ee=>Us(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono font-bold text-slate-900 transition-colors"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-extrabold text-slate-700 mb-1.5",children:d==="bn"?"নতুন পাসওয়ার্ড নিশ্চিত করুন *":"Confirm New Password *"}),c.jsx("input",{type:"password",required:!0,maxLength:24,placeholder:d==="bn"?"যেমন: Joy1234":"e.g. Joy1234",value:fa,onChange:ee=>Fi(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono tracking-widest font-bold text-slate-900 transition-colors"})]})]}),c.jsxs("div",{className:"pt-2 flex flex-col sm:flex-row gap-3",children:[c.jsx("button",{type:"button",onClick:()=>{da(!1),Ke(""),_t("")},className:"flex-1 bg-stone-100 border border-stone-300 hover:bg-stone-200 text-slate-800 font-extrabold py-3 px-4 rounded-xl cursor-pointer text-xs text-center transition-colors",children:d==="bn"?"লগইন এ ফিরে যান":"Cancel"}),c.jsx("button",{type:"submit",disabled:Hs,className:"flex-1 bg-gradient-to-r from-[#7c1d18] via-rose-700 to-orange-600 hover:from-[#5e1410] hover:to-orange-700 text-white font-black py-3 px-4 rounded-xl shadow-md cursor-pointer text-xs text-center disabled:bg-slate-400 transition-all",children:Hs?d==="bn"?"প্রক্রিয়াধীন...":"Resetting...":d==="bn"?"পিন কোড আপডেট করুন":"Reset PIN"})]})]},"resetFlow"):c.jsxs(at.form,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},exit:{opacity:0,x:10},transition:{duration:.2,ease:"easeOut"},onSubmit:ha,className:"space-y-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-xs font-extrabold text-slate-700 mb-1.5",children:d==="bn"?"ইউজারনেম অথবা মোবাইল নম্বর":"Username or Mobile Number"}),c.jsxs("div",{className:"relative",children:[c.jsx(Y0,{className:"absolute left-3.5 top-4 h-4.5 w-4.5 text-orange-600/80"}),c.jsx("input",{type:"text",required:!0,maxLength:40,placeholder:d==="bn"?"যেমন: joy1712345678 অথবা +9665XXXXXXXX":"e.g. joy1712345678 or +9665XXXXXXXX",value:b,onChange:ee=>v(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono font-bold text-slate-900 transition-colors"})]})]}),c.jsxs("div",{children:[c.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[c.jsx("label",{className:"text-xs font-extrabold text-slate-700",children:Le.pinCodeIs}),c.jsxs("button",{type:"button",onClick:()=>{da(!0),Ke(""),_t("")},className:"text-xs font-bold text-orange-700 hover:text-rose-700 hover:underline cursor-pointer transition-colors",children:["🔑 ",d==="bn"?"পাসওয়ার্ড ভুলে গেছেন?":"Forgot Password?"]})]}),c.jsxs("div",{className:"relative",children:[c.jsx(p1,{className:"absolute left-3.5 top-4 h-4.5 w-4.5 text-orange-600/80"}),c.jsx("input",{type:showPin?"text":"password",required:!0,maxLength:24,placeholder:Le.enterPin,value:S,onChange:ee=>T(ee.target.value),className:"w-full text-sm bg-stone-50/70 focus:bg-white border-2 border-slate-200 rounded-xl pl-11 pr-12 py-3.5 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono tracking-widest font-bold text-slate-950 transition-colors"}),c.jsx("button",{type:"button",onClick:()=>setShowPin(v=>!v),title:showPin?(d==="bn"?"পিন লুকান":"Hide PIN"):(d==="bn"?"পিন দেখুন":"Show PIN"),className:"absolute right-2.5 top-2.5 h-8 w-8 rounded-lg text-slate-500 hover:text-orange-700 hover:bg-orange-50 flex items-center justify-center cursor-pointer transition-colors",children:showPin?c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"h-4 w-4",children:[c.jsx("path",{d:"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"}),c.jsx("path",{d:"M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"}),c.jsx("line",{x1:"1",y1:"1",x2:"23",y2:"23"})]}):c.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"h-4 w-4",children:[c.jsx("path",{d:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}),c.jsx("circle",{cx:"12",cy:"12",r:"3"})]})})]})]}),c.jsxs("button",{type:"submit",className:"w-full bg-gradient-to-r from-[#7c1d18] via-rose-700 to-orange-600 hover:from-[#5e1410] hover:via-rose-800 hover:to-orange-700 text-white font-black py-3.5 sm:py-4 rounded-xl shadow-lg shadow-rose-900/20 cursor-pointer flex items-center justify-center gap-2 transform active:scale-98 transition-all text-sm tracking-wide",children:[c.jsx("span",{children:Le.verifyAndLogin}),c.jsx("span",{className:"text-base leading-none",children:"➔"})]}),c.jsxs("div",{className:"pt-3 mt-1 border-t border-stone-100 text-center text-xs text-slate-600",children:[d==="bn"?"এখনও সদস্য পদ নেই? ":"Not a registered member yet? ",c.jsx("button",{type:"button",onClick:()=>{x("register"),da(!1),Ke(""),_t("")},className:"font-extrabold text-orange-700 hover:text-rose-700 hover:underline cursor-pointer",children:d==="bn"?"নতুন নিবন্ধন করুন →":"Register now →"})]})]},"loginFlow"):c.jsxs(at.form,{initial:{opacity:0,x:10},animate:{opacity:1,x:0},exit:{opacity:0,x:-10},transition:{duration:.2,ease:"easeOut"},onSubmit:nn,className:"space-y-4",children:[c.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 border-b border-orange-100",children:[c.jsx("button",{type:"button",onClick:()=>{x("login"),Ke(""),_t("")},className:"inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-extrabold cursor-pointer",children:d==="bn"?"← লগইনে ফিরুন":"← Back to Login"}),c.jsx("button",{type:"button",onClick:()=>{x("login"),Ke(""),_t("")},title:d==="bn"?"বন্ধ করুন":"Close",className:"h-8 w-8 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 flex items-center justify-center font-black text-xs cursor-pointer transition-all",children:"✕"})]}),c.jsxs("div",{className:"p-3 bg-amber-50/50 rounded-xl border border-orange-100 text-[11px] text-slate-600 leading-normal flex gap-2",children:[c.jsx(Ru,{className:"h-5 w-5 text-orange-600 shrink-0"}),c.jsx("span",{children:d==="bn"?"অগ্নি বীর পরিচয় প্রদান করুন। আপনার কার্ডের টায়ার (Golden/Silver/Normal) এবং বিবরণ আইডি কার্ড প্রিন্টিং ও চাঁদা খাতায় স্বয়ংক্রিয় নিযুক্ত হবে।":"Input verified elements. Your identity details generate printable ID card structures instantly."})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[c.jsxs("div",{children:[c.jsxs("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:[Le.name," *"]}),c.jsx("input",{type:"text",required:!0,placeholder:d==="bn"?"সম্পূর্ণ নাম (বাংলা/ইংরেজি)":"Full Name",value:C,onChange:ee=>O(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 font-medium"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"জন্ম তারিখ *":"Date of Birth *"}),c.jsx("input",{type:"date",required:!0,value:dob,onChange:ee=>setDob(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 font-mono text-slate-800"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"পিতার নাম *":"Father's Name *"}),c.jsx("input",{type:"text",required:!0,placeholder:d==="bn"?"পিতার/অভিভাবকের নাম":"Father's name",value:B,onChange:ee=>U(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 font-medium"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"মাতার নাম *":"Mother's Name *"}),c.jsx("input",{type:"text",required:!0,placeholder:d==="bn"?"মাতার নাম লিখুন":"Mother's name",value:motherName,onChange:ee=>setMotherName(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 font-medium"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 gap-3.5",children:[c.jsxs("div",{children:[c.jsxs("label",{className:"block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1.5",children:[Le.phoneNumber," *"]}),c.jsx(SabsPhoneField,{value:X,onChange:G,required:!0,compact:!0,isBn:d==="bn"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1.5",children:"WhatsApp *"}),c.jsx(SabsPhoneField,{value:L,onChange:Q,required:!0,compact:!0,isBn:d==="bn"})]}),sabsPreviewUsername(C,X)&&c.jsxs("div",{className:"bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2",children:[c.jsx("span",{className:"text-[11px] font-bold text-amber-900",children:d==="bn"?"👤 আপনার অটো-ইউজারনেম (লগইন আইডি):":"👤 Auto-Generated Username:"}),c.jsx("span",{className:"text-xs font-mono font-black text-rose-800 bg-white px-2.5 py-0.5 rounded-lg border border-amber-200 select-all",children:sabsPreviewUsername(C,X)})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1.5",children:d==="bn"?"পাসওয়ার্ড (ইংরেজি অক্ষর + সংখ্যা) *":"Password (Letters + Numbers) *"}),c.jsxs("div",{className:"relative",children:[c.jsx("input",{type:showPin?"text":"password",required:!0,maxLength:64,placeholder:d==="bn"?"কমপক্ষে ৬ অক্ষর (যেমন: Joy12345)":"Min 6 chars (e.g. Joy12345)",value:J,onChange:ee=>Z(ee.target.value),className:"w-full text-xs sm:text-sm border-2 border-slate-200 rounded-xl px-3 pr-10 py-2.5 focus:outline-none focus:border-orange-500 font-mono font-extrabold text-slate-900"}),c.jsx("button",{type:"button",onClick:()=>setShowPin(v=>!v),className:"absolute right-2 top-1.5 h-8 w-8 rounded-lg text-slate-500 hover:text-orange-700 flex items-center justify-center cursor-pointer text-xs",children:showPin?"🙈":"👁️"})]}),c.jsx("p",{className:"text-[10px] text-slate-500 mt-1",children:d==="bn"?"কমপক্ষে ৪ অক্ষর, ইংরেজি অক্ষর (A-Z / a-z) ও সংখ্যা (0-9) উভয়ই দিন।":"Min 4 chars, include both letters & numbers."})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"লিঙ্গ (Gender)":"Gender"}),c.jsxs("select",{value:gender,onChange:ee=>setGender(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3 py-3 bg-white focus:outline-none focus:border-orange-500 font-semibold",children:[c.jsx("option",{value:"পুরুষ",children:d==="bn"?"পুরুষ":"Male"}),c.jsx("option",{value:"মহিলা",children:d==="bn"?"মহিলা":"Female"}),c.jsx("option",{value:"অন্যান্য",children:d==="bn"?"অন্যান্য":"Other"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"রক্তের গ্রুপ (Blood)":"Blood Group"}),c.jsxs("select",{value:bloodGroup,onChange:ee=>setBloodGroup(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3 py-3 bg-white focus:outline-none focus:border-orange-500 font-bold text-rose-700",children:[c.jsx("option",{value:"",children:d==="bn"?"নির্বাচন করুন...":"Select..."}),["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(bg=>c.jsx("option",{value:bg,children:bg},bg)),c.jsx("option",{value:"অজানা",children:d==="bn"?"জানা নেই":"Unknown"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"পেশা / জীবিকা *":"Profession *"}),c.jsxs("select",{required:!0,value:k,onChange:ee=>re(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3 py-3 bg-white focus:outline-none focus:border-orange-500",children:[c.jsx("option",{value:"",children:d==="bn"?"পেশা নির্বাচন করুন...":"Select Profession..."}),c.jsx("option",{value:"ছাত্র",children:d==="bn"?"ছাত্র":"Student"}),c.jsx("option",{value:"চাকরিজীবি",children:d==="bn"?"চাকরিজীবি":"Employed"}),c.jsx("option",{value:"ব্যবসায়ী",children:d==="bn"?"ব্যবসায়ী":"Business"}),c.jsx("option",{value:"কৃষি / অন্যান্য",children:d==="bn"?"কৃষি / অন্যান্য":"Agriculture / Other"}),c.jsx("option",{value:"বেকার",children:d==="bn"?"বেকার":"Unemployed"})]})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"শিক্ষাগত যোগ্যতা / পড়াশোনা (ঐচ্ছিক)":"Education Level (Optional)"}),c.jsxs("select",{value:education,onChange:ee=>setEducation(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3 py-3 bg-white focus:outline-none focus:border-orange-500 font-semibold",children:[c.jsx("option",{value:"",children:d==="bn"?"নির্বাচন করুন (ঐচ্ছিক / না দিলেও চলবে)":"Select Education (Optional)..."}),["প্রাথমিক (৫ম শ্রেণি পর্যন্ত)","অষ্টম শ্রেণি (JSC)","এসএসসি / সমমান (SSC)","এইচএসসি / সমমান (HSC)","ডিগ্রি / স্নাতক (Graduate)","স্নাতকোত্তর (Masters)","কারিগরি / ডিপ্লোমা (Diploma)","ধর্মীয় / অন্যান্য শিক্ষা","প্রযোজ্য নয়"].map(ed=>c.jsx("option",{value:ed,children:ed},ed))]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"জরুরি যোগাযোগ নম্বর (ঐচ্ছিক)":"Emergency Contact (Optional)"}),c.jsx(SabsPhoneField,{value:emergContact,onChange:setEmergContact,required:!1,placeholder:d==="bn"?"অভিভাবকের মোবাইল নম্বর":"Guardian phone",compact:!0,isBn:d==="bn"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 gap-3.5",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1.5",children:d==="bn"?"বর্তমান ঠিকানা (দেশ, শহর ও এলাকা — ঐচ্ছিক)":"Present Address (City / Country)"}),c.jsx("input",{type:"text",placeholder:d==="bn"?"যেমন: রিয়াদ, সৌদি আরব / চট্টগ্রাম (খালিও রাখতে পারেন)":"e.g. Riyadh, Saudi Arabia / Chattogram",value:P,onChange:ee=>Ne(ee.target.value),className:"w-full text-xs sm:text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-orange-500"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"স্থায়ী ঠিকানা":"Permanent Address"}),c.jsx("input",{type:"text",value:permAddr,onChange:ee=>setPermAddr(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-3 py-3 focus:outline-none focus:border-orange-500"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"ইমেইল (ঐচ্ছিক)":"Email (Optional)"}),c.jsx("input",{type:"email",placeholder:"example@mail.com",value:regEmail,onChange:ee=>setRegEmail(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500"})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন নং *":"NID or Birth Certificate No *"}),c.jsx("input",{type:"text",required:!0,placeholder:"NID / Birth Cert",value:_,onChange:ee=>$(ee.target.value),className:"w-full text-xs sm:text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 font-mono"})]})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-1 gap-4",children:[c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1.5",children:d==="bn"?"আইডি কার্ডের বিভাগ নির্বাচন করুন *":"Card Level Selection *"}),c.jsxs("select",{value:de,onChange:ee=>{const pe=ee.target.value;Me(pe),F(pe==="normal"?"সাধারণ সদস্য (General)":pe==="silver"?"সভাপতি":"প্রধান নীতি নিয়ন্ত্রক")},className:"w-full bg-white border border-slate-200 rounded-xl px-3 py-3 focus:outline-none focus:border-orange-500 text-xs sm:text-sm font-bold text-slate-800",children:[c.jsx("option",{value:"normal",children:d==="bn"?"Normal Card (অগ্নিবীর সাধারণ/ছাত্র)":"Normal Standard Card"}),c.jsx("option",{value:"silver",children:d==="bn"?"Silver Card (পরিচালনা কমিটি - সভাপতি, কোষাধ্যক্ষ ইত্যাদি)":"Silver Committee Card"}),c.jsx("option",{value:"gold",children:d==="bn"?"Golden Card (৫ স্থপতি নীতিনির্ধারক পরিষদ)":"Golden Veto Pillar Card"})]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1",children:d==="bn"?"পদবী বা পদের নাম *":"Custom Designation Title *"}),c.jsxs("select",{value:R,onChange:ee=>F(ee.target.value),className:"w-full bg-white border border-slate-200 rounded-xl px-3 py-3 focus:outline-none focus:border-orange-500 text-xs sm:text-sm font-semibold",children:[de==="normal"&&fe.map(ee=>c.jsx("option",{value:ee,children:ee},ee)),de==="silver"&&ge.map(ee=>c.jsx("option",{value:ee,children:ee},ee)),de==="gold"&&we.map(ee=>c.jsx("option",{value:ee,children:ee},ee))]})]}),(de==="gold"||de==="silver")&&c.jsxs(at.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},className:"p-3 bg-rose-50 border border-orange-200 rounded-xl space-y-1.5",children:[c.jsxs("label",{className:"block text-[10px] font-black text-rose-800 uppercase tracking-widest",children:["🔑 ",d==="bn"?"এডমিন পাসকোড আবশ্যক *":"Counsel Master Key Required *"]}),c.jsx("input",{type:"password",required:!0,placeholder:d==="bn"?"গোপন অ্যাডমিন পাসকোড লিখুন":"Enter secret admin passcode",value:W,onChange:ee=>ne(ee.target.value),className:"w-full text-xs border border-orange-200 bg-white rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-orange-500 font-mono"}),c.jsxs("p",{className:"text-[9px] text-slate-500",children:["* ",d==="bn"?"সিলভার বা গোল্ডেন পদের মর্যাদা সুনিশ্চিত রাখতে পাসকোড আবশ্যক।":"Verify passcode from administrative diary to assert these Tier designations."]})]}),c.jsxs("div",{children:[c.jsxs("label",{className:"block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2",children:["👤 ",d==="bn"?"আপনার ছবি দিন বা প্রোফাইল ছবি নির্বাচন করুন":"Upload Photo or Choose Profil Avatar"]}),c.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[c.jsxs("label",{className:"relative rounded-full h-12 w-12 flex items-center justify-center border-2 border-dashed border-orange-400 hover:border-orange-600 bg-orange-50/50 cursor-pointer transition-all shrink-0 overflow-hidden text-orange-600 hover:text-orange-700",title:d==="bn"?"নিজের ছবি আপলোড করুন":"Upload your photo",children:[c.jsx("input",{type:"file",accept:"image/*",onChange:mt,className:"hidden"}),c.jsxs("div",{className:"flex flex-col items-center justify-center text-center",children:[c.jsx(Bv,{className:"h-4.5 w-4.5 mb-0.5 transition-transform duration-200"}),c.jsx("span",{className:"text-[7px] font-bold uppercase tracking-tighter leading-none",children:d==="bn"?"আপলোড":"Upload"})]})]}),te.map((ee,pe)=>c.jsxs("button",{type:"button",onClick:()=>oe(ee.url),className:`relative rounded-full h-12 w-12 overflow-hidden border-3 cursor-pointer transition-all shrink-0 ${I===ee.url?"border-orange-600 scale-110 shadow-md shadow-orange-500/20":"border-slate-100 opacity-60 hover:opacity-90"}`,children:[c.jsx("img",{src:ee.url,alt:ee.label,className:"h-full w-full object-cover",referrerPolicy:"no-referrer"}),I===ee.url&&c.jsx("span",{className:"absolute inset-0 bg-orange-600/20 flex items-center justify-center",children:c.jsx(Uv,{className:"h-4.5 w-4.5 text-white stroke-[4]"})})]},pe)),c.jsx("div",{className:"flex-1 min-w-[150px]",children:c.jsx("input",{type:"text",placeholder:d==="bn"?"অথবা ছবির লিঙ্ক দিন (ঐচ্ছিক)":"Or paste image URL link",value:I.startsWith("data:image/")?d==="bn"?"✓ ছবি সুনির্দিষ্টভাবে লোড হয়েছে":"✓ Photo loaded successfully":I,onChange:ee=>{ee.target.value.startsWith("✓")||oe(ee.target.value)},disabled:I.startsWith("data:image/"),className:"w-full border border-slate-100 text-[10px] rounded-lg px-2.5 py-1.5 focus:outline-none disabled:bg-green-50 disabled:text-green-850 font-bold"})})]})]}),c.jsxs("div",{className:"p-3 bg-stone-50 rounded-xl border border-slate-150 flex items-start gap-2.5 select-none hover:bg-stone-100/80 transition-colors",children:[c.jsx("input",{type:"checkbox",id:"hinduCheck",checked:K,onChange:ee=>j(ee.target.checked),className:"accent-orange-600 h-4.5 w-4.5 cursor-pointer mt-0.5"}),c.jsx("label",{htmlFor:"hinduCheck",className:"text-[11px] text-slate-700 leading-normal cursor-pointer font-semibold",children:d==="bn"?"আমি শপথ করছি যে, আমি বাংলাদেশী সনাতন ধর্মীয় নাগরিক হিসেবে সত্যতা ঘোষণা করছি এবং অগ্নি বীর সংঘের সমস্ত ধর্মীয় গঠনতন্ত্র ও শৃঙ্খলা মেনে চলবো।":"I solemnly affirm that I am a Sanatana Hindu citizen, pledging fully to stand by the welfare and regulatory bylaws of Sadinagar Agni Veer Sangha."})]}),reviewReg&&c.jsxs("div",{className:"p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-300 space-y-2 text-xs text-slate-800",children:[c.jsxs("div",{className:"flex items-center justify-between border-b border-amber-200 pb-2",children:[c.jsx("span",{className:"font-black text-amber-900",children:d==="bn"?"📋 সাবমিট করার আগে তথ্য যাচাই করুন":"📋 Review Details Before Submit"}),c.jsx("button",{type:"button",onClick:()=>setReviewReg(!1),title:d==="bn"?"বন্ধ করে ইডিট করুন":"Close",className:"h-7 w-7 rounded-full bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-300 flex items-center justify-center font-black text-xs cursor-pointer transition-all",children:"✕"})]}),c.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]",children:[c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"নাম: ":"Name: "}),C||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"জন্ম তারিখ: ":"DOB: "}),dob||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"পিতার নাম: ":"Father: "}),B||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"মাতার নাম: ":"Mother: "}),motherName||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"রক্তের গ্রুপ / লিঙ্গ: ":"Blood / Gender: "}),(bloodGroup||"—")+" • "+gender]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"মোবাইল: ":"Phone: "}),X||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:"WhatsApp: "}),L||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"পেশা / শিক্ষা: ":"Profession: "}),(k||"—")+(education?" ("+education+")":"")]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"বর্তমান ঠিকানা: ":"Address: "}),P||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"স্থায়ী ঠিকানা: ":"Permanent: "}),permAddr||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:"NID/Birth Cert: "}),_||"—"]}),c.jsxs("div",{children:[c.jsx("strong",{children:d==="bn"?"পদবী: ":"Role: "}),R||(de==="normal"?"সাধারণ সদস্য":de==="silver"?"কার্যকরী পরিষদ":"বিশেষ পরিষদ")]})]}),c.jsx("p",{className:"text-[10px] text-slate-600 pt-1",children:d==="bn"?"* কোনো তথ্য ভুল থাকলে উপরে গিয়ে সংশোধন করুন, অথবা নিবন্ধনের পর প্রোফাইল থেকেও যেকোনো সময় ইডিট করতে পারবেন।":"* Correct any field above before submitting, or edit anytime later from your profile."})]}),c.jsxs("div",{className:"flex flex-col sm:flex-row gap-2.5",children:[c.jsx("button",{type:"button",onClick:()=>setReviewReg(v=>!v),className:"sm:w-1/3 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-extrabold py-3.5 px-3 rounded-xl cursor-pointer text-xs transition-all",children:reviewReg?(d==="bn"?"✏️ ফরমে ফিরে যান":"✏️ Back to Edit"):(d==="bn"?"🔍 তথ্য যাচাই ও ইডিট":"🔍 Review & Edit")}),c.jsxs("button",{type:"submit",className:"sm:w-2/3 w-full bg-slate-800 hover:bg-slate-900 text-white font-extrabold py-4 rounded-xl cursor-pointer text-xs font-sans flex items-center justify-center gap-2 uppercase tracking-widest transform active:scale-98 transition-all",children:[c.jsx(zu,{className:"h-4.5 w-4.5"}),c.jsx("span",{children:Le.registerButton})]}),tn&&c.jsx("p",{className:"mt-2 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold text-center",children:tn})]})]},"registerFlow")})]})]}),c.jsxs("div",{className:"bg-white/90 border border-stone-200 p-4 rounded-2xl shadow-xs space-y-2 text-xs text-slate-600",children:[c.jsxs("div",{className:"font-extrabold text-slate-800 flex items-center gap-1.5",children:["🛡️ ",d==="bn"?"সদস্য সহায়তা ও নিরাপত্তা নির্দেশিকা":"Portal Guide & Security"]}),c.jsxs("ul",{className:"space-y-1.5 text-[11px] leading-relaxed",children:[c.jsxs("li",{className:"flex items-start gap-2",children:[c.jsx("span",{className:"text-orange-600 font-bold shrink-0",children:"•"}),c.jsx("span",{children:d==="bn"?"অটো-জেনারেটেড ইউজারনেম (যেমন: joy17...) বা মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করে ডিজিটাল আইডি কার্ড, বিকাশ চাঁদা জমা ও হিসাব দেখুন।":"Sign in with your auto-generated username (or mobile number) & password to view your ID card, submit bKash payments, and check ledgers."})]}),c.jsxs("li",{className:"flex items-start gap-2",children:[c.jsx("span",{className:"text-orange-600 font-bold shrink-0",children:"•"}),c.jsx("span",{children:d==="bn"?"গোল্ডেন ও সিলভার কাউন্সিল পদের নিবন্ধনের জন্য সংঘের গোপন অ্যাডমিন পাসকোড প্রয়োজন।":"Secret admin passcode is required for Golden & Silver leadership card registration."})]})]})]})]})]})]})}),c.jsx("footer",{className:"bg-white border-t border-slate-100 py-6 text-center text-xs mt-12",children:c.jsxs("div",{className:"max-w-7xl mx-auto px-4 text-slate-400 space-y-1 hover:text-slate-500 transition-colors",children:[c.jsx("p",{className:"font-semibold text-slate-500",children:d==="bn"?"সাদীনগর অগ্নী বীর সংঘ © ২০২৬":"Sadinagar Agni Veer Sangha © 2026"}),c.jsx("p",{className:"text-[10px] tracking-wider uppercase font-bold",children:d==="bn"?"সার্বজনীন পূজা এবং মাসিক চাঁদা আদায়ের ডিজিটাল রেকর্ড":"Digital Register for General Puja & Subscriptions Maintenance"}),c.jsx("p",{className:"mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[10px] font-black text-orange-800",children:d==="bn"?"🔥 অগ্নি (AGNI-v2.0) জিরো-ট্রাস্ট নিরাপত্তা ঢাল দ্বারা সুরক্ষিত":"🔥 Protected by AGNI-v2.0 Zero-Trust Security Shield"})]})})]})}bv.createRoot(document.getElementById("root")).render(c.jsx(M.StrictMode,{children:c.jsx(ew,{})}));

function RegEditBox({member:a,lang:l}){const[vacant,setVacant]=M.useState([]);const[sel,setSel]=M.useState("");const[cardCol,setCardCol]=M.useState("silver");const[busy,setBusy]=M.useState(!1);const[err,setErr]=M.useState("");const execRoles=["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"];const specRoles=["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"];const allRoles=[...execRoles,...specRoles];M.useEffect(()=>{fetch("/api/members").then(r=>r.json()).then(list=>{const taken=new Set((Array.isArray(list)?list:[]).filter(m=>m.id!==a.id&&m.customDesignation&&m.customDesignation!=="কার্যকরী সদস্য").map(m=>m.customDesignation));const free=allRoles.filter(p=>!taken.has(p));setVacant(free);if(free.length>0){setSel(free[0]);setCardCol(specRoles.includes(free[0])?"gold":"silver")}}).catch(()=>{setVacant(allRoles);setSel(allRoles[0])})},[a.id]);return c.jsxs("div",{className:"p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 shadow-xs space-y-3",children:[c.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[c.jsxs("div",{children:[c.jsx("h4",{className:"text-sm font-black text-slate-800",children:l?"✏️ রেজিষ্ট্রেশন ও পদ পরিবর্তন (কার্যকরী ও বিশেষ পরিষদের খালি পদ)":"✏️ Registration & Role Edit (Vacant Official Positions)"}),c.jsx("p",{className:"text-xs text-slate-600",children:l?"নিচের কার্যকরী ও বিশেষ পরিষদের খালি পদ থেকে যেকোনো একটি নির্বাচন করে পদ পরিবর্তন করুন।":"Switch to any vacant Executive or Special Council position below."})]}),c.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center gap-2",children:[c.jsx("select",{value:sel,onChange:e=>{const v=e.target.value;setSel(v);setCardCol(specRoles.includes(v)?"gold":"silver")},disabled:vacant.length===0||busy,className:"px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-orange-500",children:vacant.length===0?c.jsx("option",{value:"",children:l?"কোনো খালি পদ নেই":"No vacant positions"}):[c.jsx("optgroup",{label:l?"কার্যকরী পরিষদের পদ":"Executive Committee",children:vacant.filter(p=>execRoles.includes(p)).map(p=>c.jsx("option",{value:p,children:p},p))},"exec"),c.jsx("optgroup",{label:l?"বিশেষ পরিষদের পদ":"Special Council",children:vacant.filter(p=>specRoles.includes(p)).map(p=>c.jsx("option",{value:p,children:p},p))},"spec")]}),c.jsxs("select",{value:cardCol,onChange:e=>setCardCol(e.target.value),disabled:busy,className:"px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-orange-500",children:[c.jsx("option",{value:"silver",children:l?"সিলভার কার্ড (Silver)":"Silver Card"}),c.jsx("option",{value:"gold",children:l?"গোল্ডেন কার্ড (Gold)":"Gold Card"}),c.jsx("option",{value:"normal",children:l?"নীল কার্ড - সাধারণ সদস্য (Blue)":"Blue Card (General)"}),c.jsx("option",{value:"none",children:l?"সাধারণ সদস্য (কোনো কার্ড নেই)":"General Member (No Card)"})]}),c.jsx("button",{disabled:busy||!sel,onClick:async()=>{setBusy(!0);setErr("");try{const r=await fetch("/api/members/update",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetMemberId:a.id,customDesignation:sel,cardType:cardCol,requesterId:a.id,requesterName:a.name})}),j=await r.json();if(!r.ok){setErr(j.error||"Failed");return}if(j.member){localStorage.setItem("sans_user",JSON.stringify(j.member));window.location.reload()}}finally{setBusy(!1)}},className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap disabled:opacity-50",children:busy?(l?"আপডেট হচ্ছে...":"Updating..."):(l?"✨ পদ পরিবর্তন নিশ্চিত করুন":"✨ Confirm Role Change")})]})]}),err&&c.jsx("p",{className:"text-xs font-bold text-red-600",children:err})]})}function sabsGenerateStrongCode(len = 12) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const arr = new Uint32Array(len);
  (window.crypto || window.msCrypto).getRandomValues(arr);
  let out = "";
  for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
  if (!/[A-Z]/.test(out)) out = "A" + out.slice(1);
  if (!/[0-9]/.test(out)) out = out.slice(0, -1) + "7";
  return out;
}
function sabsCheckStrength(pw, isAdmin) {
  const v = String(pw || "");
  if (!v) return { score: 0, labelBn: "", labelEn: "", barClass: "bg-slate-200", textClass: "text-slate-500", valid: false };
  let score = 0;
  const hasLetter = /[A-Za-z]/.test(v);
  const hasDigit = /[0-9]/.test(v);
  const hasUpper = /[A-Z]/.test(v);
  const hasSym = /[^A-Za-z0-9]/.test(v);
  if (v.length >= 6) score++;
  if (v.length >= 8) score++;
  if (hasLetter && hasDigit) score++;
  if (hasUpper || hasSym || v.length >= 12) score++;
  const noSpace = !/\s/.test(v);
  const valid = isAdmin ? (noSpace && v.length >= 8 && hasLetter && hasDigit) : (noSpace && v.length >= 6);
  if (score <= 1) return { score: 1, labelBn: "দুর্বল", labelEn: "Weak", barClass: "bg-rose-500", textClass: "text-rose-700", valid };
  if (score === 2) return { score: 2, labelBn: "মাঝারি", labelEn: "Medium", barClass: "bg-amber-500", textClass: "text-amber-700", valid };
  if (score === 3) return { score: 3, labelBn: "শক্তিশালী", labelEn: "Strong", barClass: "bg-emerald-500", textClass: "text-emerald-700", valid };
  return { score: 4, labelBn: "অগ্নি-স্তর (সর্বোচ্চ)", labelEn: "AGNI-Grade", barClass: "bg-orange-600", textClass: "text-orange-700", valid };
}
function AgniStrengthMeter({ password, isAdmin, isBn }) {
  if (!password) return null;
  const st = sabsCheckStrength(password, isAdmin);
  return c.jsxs("div", {
    className: "mt-1.5 space-y-1",
    children: [
      c.jsx("div", {
        className: "grid grid-cols-4 gap-1",
        children: [1, 2, 3, 4].map(n => c.jsx("div", {
          className: "h-1.5 rounded-full transition-all " + (st.score >= n ? st.barClass : "bg-slate-200")
        }, n))
      }),
      c.jsxs("div", {
        className: "flex items-center justify-between text-[10px] font-bold",
        children: [
          c.jsx("span", { className: st.textClass, children: (isBn ? "শক্তি: " : "Strength: ") + (isBn ? st.labelBn : st.labelEn) }),
          c.jsx("span", { className: st.valid ? "text-emerald-700" : "text-rose-600", children: isAdmin ? (isBn ? "৮+ অক্ষর (বর্ণ + সংখ্যা)" : "8+ chars (A-Z + 0-9)") : (isBn ? "৬+ অক্ষর (স্পেস ছাড়া)" : "6+ chars (no space)") })
        ]
      })
    ]
  });
}
function AgniSecurityPanel({ currentUser: a, lang: i, onSessionRevoked }) {
  const isBn = i === "bn";
  const isSuper = a && a.role === "super_admin";
  const [status, setStatus] = M.useState(null);
  const [loading, setLoading] = M.useState(!0);
  const [busy, setBusy] = M.useState(!1);
  const [msg, setMsg] = M.useState("");
  const [err, setErr] = M.useState("");
  const [rotPasscode, setRotPasscode] = M.useState("");
  const [rotCurPw, setRotCurPw] = M.useState("");
  const [rotNewPw, setRotNewPw] = M.useState("");
  const [rotShow, setRotShow] = M.useState(!1);

  const loadStatus = async () => {
    setLoading(!0);
    setErr("");
    try {
      const r = await fetch("/api/agni/status");
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed to load AGNI status");
      setStatus(j);
    } catch (ex) {
      setErr(ex.message || "Error");
    } finally {
      setLoading(!1);
    }
  };

  M.useEffect(() => { loadStatus(); }, []);

  const handleVerify = async () => {
    setBusy(!0); setMsg(""); setErr("");
    try {
      const r = await fetch("/api/agni/verify-integrity", { method: "POST" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Verification failed");
      const ok = j.integritySeal && j.integritySeal.valid && j.auditChain && j.auditChain.valid;
      setMsg(ok
        ? (isBn ? "🔥 অগ্নি যাচাই সফল! ডাটাবেজ সিল ও হ্যাশ-চেইন অডিট লগ ১০০% অক্ষত রয়েছে।" : "🔥 AGNI Verified! Database seal and audit hash-chain are intact.")
        : (isBn ? "⚠️ সতর্কতা! ইন্টিগ্রিটি যাচাইয়ে অসামঞ্জস্য পাওয়া গেছে।" : "⚠️ Warning! Integrity mismatch detected.")
      );
      loadStatus();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(!1);
    }
  };

  const handleToggleLockdown = async () => {
    if (!status) return;
    setBusy(!0); setMsg(""); setErr("");
    try {
      const next = !status.lockdown;
      const r = await fetch("/api/agni/lockdown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: next })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed");
      setMsg(next
        ? (isBn ? "🔒 অগ্নি লকডাউন মোড চালু হয়েছে! নতুন রেজিস্ট্রেশন ও সাধারণ লগইন সাময়িকভাবে বন্ধ।" : "🔒 AGNI Lockdown enabled!")
        : (isBn ? "✅ অগ্নি লকডাউন মোড বন্ধ করা হয়েছে। পোর্টাল এখন স্বাভাবিক।" : "✅ AGNI Lockdown disabled.")
      );
      loadStatus();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(!1);
    }
  };

  const handleRevokeAll = async () => {
    setBusy(!0); setMsg(""); setErr("");
    try {
      const r = await fetch("/api/agni/revoke-sessions", { method: "POST" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed");
      setMsg(isBn
        ? ("🛡️ অন্য সকল ডিভাইসের " + (j.revokedCount || 0) + "টি সক্রিয় সেশন তাৎক্ষণিকভাবে বাতিল করা হয়েছে!")
        : ("🛡️ Revoked " + (j.revokedCount || 0) + " other active sessions!")
      );
      if (onSessionRevoked) onSessionRevoked();
      loadStatus();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(!1);
    }
  };
  const handleClearJails = async () => {
    setBusy(!0); setMsg(""); setErr("");
    try {
      const r = await fetch("/api/agni/clear-jails", { method: "POST" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed");
      setMsg(isBn
        ? ("🔓 অগ্নি-v2 IP জেল তালিকা পরিষ্কার করা হয়েছে (" + (j.clearedCount || 0) + "টি ব্লক মুক্ত)।")
        : ("🔓 Cleared " + (j.clearedCount || 0) + " jailed IP block(s)!")
      );
      loadStatus();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(!1);
    }
  };

  if (loading && !status) return c.jsx(GadaFireLoader, { compact: !0, label: isBn ? "অগ্নি সিকুরিটি অবস্থা যাচাই হচ্ছে..." : "Checking AGNI Security..." });

  const sealOk = Boolean(status && status.integritySeal && status.integritySeal.valid);
  const chainOk = Boolean(status && status.auditChain && status.auditChain.valid);
  const threats = (status && status.recentThreats) || [];

  return c.jsxs("div", {
    className: "space-y-4",
    children: [
      c.jsxs("div", {
        className: "rounded-3xl p-5 sm:p-6 text-white shadow-xl border border-orange-500/40 relative overflow-hidden",
        style: { background: "linear-gradient(135deg, #0c0a09 0%, #431407 52%, #7c2d12 100%)" },
        children: [
          c.jsxs("div", {
            className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
            children: [
              c.jsxs("div", {
                className: "space-y-1.5",
                children: [
                  c.jsxs("div", {
                    className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-black",
                    children: [
                      c.jsx("span", { className: "h-2 w-2 rounded-full bg-emerald-400 animate-ping" }),
                      c.jsx("span", { children: "🔥 AGNI-v2.0 • ZERO-TRUST ACTIVE" })
                    ]
                  }),
                  c.jsx("h4", {
                    className: "text-xl sm:text-2xl font-black tracking-tight",
                    children: isBn ? "অগ্নি (AGNI) জিরো-ট্রাস্ট নিরাপত্তা কেন্দ্র" : "AGNI Zero-Trust Security Shield"
                  }),
                  c.jsx("p", {
                    className: "text-xs text-orange-100/85 max-w-xl",
                    children: isBn
                      ? "scrypt হ্যাশিং, HMAC-SHA256 ডাটাবেজ সিল, হ্যাশ-চেইন অডিট লগ, CSRF + Cross-Origin ঢাল, ডিভাইস সেশন বাইন্ডিং, সক্রিয় WAF ফায়ারওয়াল, স্বয়ংক্রিয় IP জেল, AES-256-GCM এনক্রিপ্টেড ব্যাকআপ এবং ম্যাজিক-বাইট ফাইল যাচাই সক্রিয় রয়েছে।"
                      : "Protected by scrypt hashing, HMAC-SHA256 DB seal, hash-chained logs, CSRF + Cross-Origin guard, device session binding, active WAF firewall, auto IP jail, AES-256-GCM encrypted backups, and magic-byte upload shield."
                  })
                ]
              }),
              c.jsxs("div", {
                className: "flex flex-wrap gap-2 shrink-0",
                children: [
                  c.jsx("button", {
                    type: "button",
                    disabled: busy,
                    onClick: handleVerify,
                    className: "px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-black cursor-pointer disabled:opacity-50",
                    children: busy ? (isBn ? "যাচাই হচ্ছে..." : "Checking...") : (isBn ? "🔍 ইন্টিগ্রিটি যাচাই" : "🔍 Verify Integrity")
                  }),
                  c.jsx("button", {
                    type: "button",
                    onClick: loadStatus,
                    className: "px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer",
                    children: isBn ? "রিফ্রেশ" : "Refresh"
                  })
                ]
              })
            ]
          })
        ]
      }),

      msg && c.jsx("div", { className: "p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold", children: msg }),
      err && c.jsx("div", { className: "p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold", children: err }),
      status && (status.adminPasscodeIsDefault || status.founderPasswordIsDefault) && isSuper && c.jsxs("div", {
        className: "p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs font-bold space-y-1",
        children: [
          c.jsx("div", { children: isBn ? "⚠️ জরুরি নিরাপত্তা সতর্কতা: ডিফল্ট পাসওয়ার্ড এখনো সক্রিয়!" : "⚠️ Urgent Security Alert: Default credentials active!" }),
          c.jsxs("div", {
            className: "text-[11px] font-medium text-amber-900 space-y-0.5",
            children: [
              status.founderPasswordIsDefault && c.jsx("p", { children: isBn ? "• প্রধান সুপার অ্যাডমিন লগইন (SANS-001) এখনো ডিফল্ট পাসওয়ার্ডে আছে।" : "• Founder Super Admin login (SANS-001) still uses the default password." }),
              status.adminPasscodeIsDefault && c.jsx("p", { children: isBn ? "• নতুন অ্যাডমিন রেজিস্ট্রেশন পাসকোড এখনো ডিফল্ট মানে আছে।" : "• Admin registration passcode is still set to the default value." }),
              c.jsx("p", { children: isBn ? "নিচের রোটেশন ফর্ম থেকে এখনই শক্তিশালী পাসওয়ার্ড (৮+ অক্ষর: ইংরেজি বর্ণ + সংখ্যা) সেট করুন।" : "Rotate both below to strong 8+ character alphanumeric passwords now." })
            ]
          })
        ]
      }),

      c.jsxs("div", {
        className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
        children: [
          c.jsxs("div", { className: "bg-white rounded-2xl border p-4 shadow-xs " + (sealOk ? "border-emerald-200" : "border-rose-300"), children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "ডাটাবেজ সিল (HMAC)" : "Database Seal" }),
            c.jsx("p", { className: "text-base font-black mt-1 " + (sealOk ? "text-emerald-700" : "text-rose-700"), children: sealOk ? (isBn ? "✅ অক্ষত" : "✅ Intact") : (isBn ? "⚠️ সতর্কতা" : "⚠️ Alert") })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border p-4 shadow-xs " + (chainOk ? "border-emerald-200" : "border-rose-300"), children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "অডিট হ্যাশ-চেইন" : "Audit Hash-Chain" }),
            c.jsx("p", { className: "text-base font-black mt-1 " + (chainOk ? "text-emerald-700" : "text-rose-700"), children: chainOk ? (isBn ? "✅ যাচাইকৃত" : "✅ Verified") : (isBn ? "⚠️ ভাঙা" : "⚠️ Broken") })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-orange-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "পাসওয়ার্ড হ্যাশিং" : "Password Hashing" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-orange-700", children: status ? (status.passwordProtection.percent + "% (scrypt)") : "100%" })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-slate-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "সক্রিয় সেশন" : "Active Sessions" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-slate-800", children: status ? (status.sessions.totalActive + " (" + status.sessions.uniqueUsers + " " + (isBn ? "সদস্য" : "users") + ")") : "0" })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-slate-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "ব্লককৃত আক্রমণ" : "Blocked Threats" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-rose-700", children: status ? status.blockedCount : 0 })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-slate-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "লকড অ্যাকাউন্ট / এনক্রিপ্টেড স্ন্যাপশট" : "Locked / AES-256 Snapshots" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-slate-800", children: status ? (status.lockedAccountsCount + " / " + (status.encryptedSnapshotsCount ?? status.snapshotsCount) + " 🔐") : "0 / 0" })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-indigo-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "WAF ফায়ারওয়াল ব্লক (v2)" : "WAF Blocked (v2)" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-indigo-700", children: status ? (status.wafBlockedCount || 0) : 0 })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-amber-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "সক্রিয় IP জেল (v2)" : "Active IP Jails (v2)" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-amber-700", children: status ? (status.activeJailsCount || 0) : 0 })
          ] }),
          c.jsxs("div", { className: "bg-white rounded-2xl border border-emerald-200 p-4 shadow-xs", children: [
            c.jsx("p", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "ডিভাইস বাইন্ডিং (v2)" : "Device Binding (v2)" }),
            c.jsx("p", { className: "text-base font-black mt-1 text-emerald-700", children: isBn ? "✅ সক্রিয়" : "✅ Enforced" })
          ] })
        ]
      }),
      status && Array.isArray(status.layers) && c.jsxs("div", {
        className: "bg-white rounded-3xl border border-emerald-200 p-5 shadow-sm space-y-3",
        children: [
          c.jsx("h5", { className: "font-black text-sm text-slate-800", children: isBn ? "🛡️ সক্রিয় নিরাপত্তা লেয়ারসমূহ (AGNI-v2.0)" : "🛡️ Active Security Layers (AGNI-v2.0)" }),
          c.jsx("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2",
            children: status.layers.map(layer => c.jsxs("div", {
              className: "flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold " + (layer.active ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-rose-50 border-rose-200 text-rose-800"),
              children: [
                c.jsx("span", { children: layer.active ? "✅" : "⚠️" }),
                c.jsx("span", { children: isBn ? layer.labelBn : layer.labelEn })
              ]
            }, layer.id))
          })
        ]
      }),

      isSuper && c.jsxs("div", {
        className: "bg-white rounded-3xl border border-rose-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          c.jsxs("div", {
            children: [
              c.jsx("h5", { className: "font-black text-sm text-slate-800", children: isBn ? "জরুরি অগ্নি নিয়ন্ত্রণ (শুধুমাত্র সুপার অ্যাডমিন)" : "Emergency AGNI Controls (Super Admin)" }),
              c.jsx("p", { className: "text-xs text-slate-500 mt-0.5", children: isBn ? "সন্দেহজনক কিছু দেখলে তাৎক্ষণিকভাবে লকডাউন চালু করুন অথবা অন্য সকল সেশন বাতিল করুন।" : "Toggle lockdown or purge all other active sessions immediately." })
            ]
          }),
          c.jsxs("div", {
            className: "flex flex-wrap gap-2 shrink-0",
            children: [
              c.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: handleToggleLockdown,
                className: "px-4 py-2.5 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50 " + (status && status.lockdown ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-amber-600 hover:bg-amber-700 text-white"),
                children: status && status.lockdown ? (isBn ? "🔓 লকডাউন বন্ধ করুন" : "🔓 Disable Lockdown") : (isBn ? "🔒 অগ্নি লকডাউন চালু" : "🔒 Enable Lockdown")
              }),
              c.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: handleClearJails,
                className: "px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-black cursor-pointer disabled:opacity-50",
                children: isBn ? ("🔓 IP জেল মুক্ত (" + ((status && status.activeJailsCount) || 0) + ")") : ("🔓 Clear IP Jails (" + ((status && status.activeJailsCount) || 0) + ")")
              }),
              c.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: handleRevokeAll,
                className: "px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-black cursor-pointer disabled:opacity-50",
                children: isBn ? "⚡ অন্য সব সেশন বন্ধ" : "⚡ Purge Other Sessions"
              })
            ]
          })
        ]
      }),

      isSuper && c.jsxs("div", {
        className: "bg-white rounded-3xl border-2 border-orange-200 p-5 shadow-sm space-y-4",
        children: [
          c.jsxs("div", {
            className: "flex items-center justify-between border-b border-slate-100 pb-2",
            children: [
              c.jsxs("div", {
                children: [
                  c.jsx("h5", { className: "font-black text-sm text-slate-900", children: isBn ? "🔑 অ্যাডমিন পাসওয়ার্ড ও পাসকোড রোটেশন" : "🔑 Admin Credential Rotation" }),
                  c.jsx("p", { className: "text-[11px] text-slate-500", children: isBn ? "কমপক্ষে ৮ অক্ষর (ইংরেজি বর্ণ + সংখ্যা বাধ্যতামূলক)" : "Minimum 8 characters with letters and numbers required" })
                ]
              }),
              c.jsx("button", { type: "button", onClick: () => setRotShow(!rotShow), className: "px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer", children: rotShow ? (isBn ? "লুকান" : "Hide") : (isBn ? "দেখুন" : "Show") })
            ]
          }),
          c.jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
            children: [
              c.jsxs("form", {
                onSubmit: async (e) => {
                  e.preventDefault();
                  const st = sabsCheckStrength(rotPasscode.trim(), !0);
                  if (!st.valid) { setErr(isBn ? "অ্যাডমিন পাসকোডে কমপক্ষে ৮ অক্ষর (ইংরেজি বর্ণ + সংখ্যা) দিন।" : "Admin passcode needs 8+ alphanumeric chars."); return; }
                  setBusy(!0); setMsg(""); setErr("");
                  try {
                    const r = await fetch("/api/settings/admin-passcode", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ newPasscode: rotPasscode.trim() }) });
                    const j = await r.json();
                    if (!r.ok) throw new Error(j.error || "Failed");
                    setRotPasscode("");
                    setMsg(isBn ? "✅ নতুন অ্যাডমিন রেজিস্ট্রেশন পাসকোড সফলভাবে সেট ও scrypt হ্যাশে সংরক্ষিত হয়েছে!" : "✅ Admin registration passcode rotated and hashed!");
                    loadStatus();
                  } catch (ex) { setErr(ex.message); } finally { setBusy(!1); }
                },
                className: "p-4 rounded-2xl bg-orange-50/70 border border-orange-200 space-y-2.5",
                children: [
                  c.jsx("p", { className: "text-xs font-black text-orange-900", children: isBn ? "১. নতুন অ্যাডমিন পাসকোড (রেজিস্ট্রেশন)" : "1. Admin Registration Passcode" }),
                  c.jsxs("div", {
                    className: "flex gap-2",
                    children: [
                      c.jsx("input", { type: rotShow ? "text" : "password", maxLength: 64, value: rotPasscode, onChange: e => setRotPasscode(e.target.value), placeholder: isBn ? "নতুন পাসকোড (৮+ অক্ষর)" : "New passcode (8+ chars)", className: "flex-1 px-3 py-2 rounded-xl border border-orange-200 bg-white text-xs font-mono text-slate-800 focus:outline-none focus:border-orange-500" }),
                      c.jsx("button", { type: "button", onClick: () => { setRotPasscode(sabsGenerateStrongCode(10).toUpperCase()); setRotShow(!0); }, className: "px-3 py-2 rounded-xl bg-white border border-orange-300 text-orange-800 text-[11px] font-black cursor-pointer whitespace-nowrap", children: isBn ? "🎲 তৈরি" : "🎲 Gen" })
                    ]
                  }),
                  c.jsx(AgniStrengthMeter, { password: rotPasscode, isAdmin: !0, isBn }),
                  c.jsx("button", { type: "submit", disabled: busy || !rotPasscode, className: "w-full py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-black cursor-pointer disabled:opacity-50", children: isBn ? "পাসকোড সংরক্ষণ করুন" : "Save Passcode" })
                ]
              }),
              c.jsxs("form", {
                onSubmit: async (e) => {
                  e.preventDefault();
                  const st = sabsCheckStrength(rotNewPw.trim(), !0);
                  if (!st.valid) { setErr(isBn ? "নতুন অ্যাডমিন পাসওয়ার্ডে কমপক্ষে ৮ অক্ষর (ইংরেজি বর্ণ + সংখ্যা) দিন।" : "Admin password needs 8+ alphanumeric chars."); return; }
                  setBusy(!0); setMsg(""); setErr("");
                  try {
                    const r = await fetch("/api/auth/change-pin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentPin: rotCurPw.trim(), newPin: rotNewPw.trim(), newPassword: rotNewPw.trim() }) });
                    const j = await r.json();
                    if (!r.ok) throw new Error(j.error || "Failed");
                    setRotCurPw(""); setRotNewPw("");
                    setMsg(isBn ? "✅ সুপার অ্যাডমিন পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে এবং অন্য ডিভাইসের সেশন বাতিল করা হয়েছে!" : "✅ Super Admin password updated and other sessions revoked!");
                    loadStatus();
                  } catch (ex) { setErr(ex.message); } finally { setBusy(!1); }
                },
                className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5",
                children: [
                  c.jsx("p", { className: "text-xs font-black text-slate-900", children: isBn ? "২. সুপার অ্যাডমিন লগইন পাসওয়ার্ড" : "2. Super Admin Login Password" }),
                  c.jsx("input", { type: rotShow ? "text" : "password", maxLength: 64, value: rotCurPw, onChange: e => setRotCurPw(e.target.value), placeholder: isBn ? "বর্তমান পাসওয়ার্ড" : "Current password", className: "w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono text-slate-800 focus:outline-none focus:border-orange-500" }),
                  c.jsxs("div", {
                    className: "flex gap-2",
                    children: [
                      c.jsx("input", { type: rotShow ? "text" : "password", maxLength: 64, value: rotNewPw, onChange: e => setRotNewPw(e.target.value), placeholder: isBn ? "নতুন শক্তিশালী পাসওয়ার্ড" : "New strong password", className: "flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono text-slate-800 focus:outline-none focus:border-orange-500" }),
                      c.jsx("button", { type: "button", onClick: () => { setRotNewPw(sabsGenerateStrongCode(12)); setRotShow(!0); }, className: "px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-[11px] font-black cursor-pointer whitespace-nowrap", children: isBn ? "🎲 তৈরি" : "🎲 Gen" })
                    ]
                  }),
                  c.jsx(AgniStrengthMeter, { password: rotNewPw, isAdmin: !0, isBn }),
                  c.jsx("button", { type: "submit", disabled: busy || !rotCurPw || !rotNewPw, className: "w-full py-2 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-black cursor-pointer disabled:opacity-50", children: isBn ? "লগইন পাসওয়ার্ড পরিবর্তন করুন" : "Update Login Password" })
                ]
              })
            ]
          })
        ]
      }),

      c.jsxs("div", {
        className: "bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3",
        children: [
          c.jsxs("div", {
            className: "flex items-center justify-between border-b border-slate-100 pb-2",
            children: [
              c.jsx("h5", { className: "font-black text-sm text-slate-800", children: isBn ? "🛡️ সাম্প্রতিক নিরাপত্তা ঘটনা ও ব্লককৃত আক্রমণ" : "🛡️ Recent Security Events & Blocked Attacks" }),
              c.jsx("span", { className: "text-[11px] font-bold text-slate-500", children: threats.length + " " + (isBn ? "টি" : "events") })
            ]
          }),
          threats.length === 0
            ? c.jsx("p", { className: "text-xs text-emerald-700 font-bold py-4 text-center", children: isBn ? "✅ কোনো সন্দেহজনক আক্রমণ বা হুমকি সনাক্ত হয়নি। সিস্টেম সম্পূর্ণ নিরাপদ!" : "✅ No suspicious attacks detected. System is completely safe!" })
            : c.jsx("div", {
                className: "space-y-2 max-h-72 overflow-y-auto pr-1",
                children: threats.map((t) => c.jsxs("div", {
                  className: "p-3 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 " + (t.severity === "critical" ? "bg-rose-50 border-rose-200 text-rose-900" : "bg-amber-50 border-amber-200 text-amber-900"),
                  children: [
                    c.jsxs("div", {
                      className: "space-y-0.5",
                      children: [
                        c.jsxs("div", { className: "flex items-center gap-2 font-black", children: [c.jsx("span", { children: t.type }), c.jsx("span", { className: "text-[10px] font-mono opacity-75", children: t.ipMasked + " · " + t.path })] }),
                        c.jsx("p", { className: "opacity-90", children: t.detail })
                      ]
                    }),
                    c.jsx("span", { className: "text-[10px] font-mono opacity-70 shrink-0", children: new Date(t.timestamp).toLocaleString(isBn ? "bn-BD" : "en-US") })
                  ]
                }, t.id))
              })
        ]
      })
    ]
  });
}
function SuperAdminPanel({ currentUser: a, lang: i, onUpdateUser, onClose }) {
  const isBn = i === "bn";
  const [activeSubTab, setActiveSubTab] = M.useState("committee");
  const [members, setMembers] = M.useState([]);
  const [committees, setCommittees] = M.useState({ executive11: [], specialCouncil5: [], advisors: [] });
  const [financeReport, setFinanceReport] = M.useState(null);
  const [expenses, setExpenses] = M.useState([]);
  const [meetings, setMeetings] = M.useState([]);
  const [logs, setLogs] = M.useState([]);
  const [loading, setLoading] = M.useState(!0);
  const [msg, setMsg] = M.useState("");
  const [err, setErr] = M.useState("");
  const [confirmDelExp, setConfirmDelExp] = M.useState(null);
  const [pendingRestore, setPendingRestore] = M.useState(null);

  // Modals & form state
  const [newExpTitle, setNewExpTitle] = M.useState("");
  const [newExpCat, setNewExpCat] = M.useState("পূজা প্রস্তুতি");
  const [newExpAmount, setNewExpAmount] = M.useState("");
  const [newExpNote, setNewExpNote] = M.useState("");

  const [newMeetTitle, setNewMeetTitle] = M.useState("");
  const [newMeetDate, setNewMeetDate] = M.useState("");
  const [newMeetTime, setNewMeetTime] = M.useState("সন্ধ্যা ৭:০০");
  const [newMeetLoc, setNewMeetLoc] = M.useState("সংঘ কার্যালয়, শান্তিরহাট");
  const [newMeetDesc, setNewMeetDesc] = M.useState("");
  const [newMeetVoteTopic, setNewMeetVoteTopic] = M.useState("");
  const [confirmDelMeet, setConfirmDelMeet] = M.useState(null);

  const [selectedMemberForComm, setSelectedMemberForComm] = M.useState("");
  const [adminPasscode, setAdminPasscode] = M.useState("•••••••• (অগ্নি হ্যাশ সুরক্ষিত)");
  const [newPasscodeInput, setNewPasscodeInput] = M.useState("");
  const [showPasscodeVal, setShowPasscodeVal] = M.useState(!1);
  const [targetCommType, setTargetCommType] = M.useState("executive_11");
  const [targetCommPos, setTargetCommPos] = M.useState(""); const [editingMember, setEditingMember] = M.useState(null);

  const loadAll = async () => {
    setLoading(!0);
    try {
      const [mRes, cRes, fRes, eRes, mtRes, lRes] = await Promise.all([
        fetch(`/api/members?requesterId=${encodeURIComponent(a.id)}`),
        fetch("/api/committees"),
        fetch("/api/finance/report"),
        fetch("/api/expenses"),
        fetch("/api/meetings"),
        fetch("/api/audit-logs"),
      ]);
      const [m, c, f, e, mt, l] = await Promise.all([
        mRes.json(), cRes.json(), fRes.json(), eRes.json(), mtRes.json(), lRes.json()
      ]);
      setMembers(m || []);
      setCommittees(c || { executive11: [], specialCouncil5: [], advisors: [] });
      setFinanceReport(f || null);
      setExpenses(e || []);
      setMeetings(mt || []);
      setLogs(l || []);
      fetch("/api/settings/admin-passcode").then(r => r.ok ? r.json() : null).then(p => { if (p && p.masked) { setAdminPasscode(p.masked); } }).catch(() => {});
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(!1);
    }
  };

  M.useEffect(() => {
    loadAll();
  }, []);

  const handleAssignCommittee = async (e) => {
    e.preventDefault();
    if (!selectedMemberForComm) return;
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/committees/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberId: selectedMemberForComm,
          committeeType: targetCommType,
          committeePosition: targetCommPos,
          requesterId: a.id,
          requesterName: a.name,
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed to assign");
      setMsg(isBn ? "কমিটিতে পদায়ন সফল হয়েছে!" : "Assigned successfully!");
      setTargetCommPos("");
      loadAll();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!newExpTitle || !newExpAmount) return;
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/expenses/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newExpTitle,
          category: newExpCat,
          amount: Number(newExpAmount),
          note: newExpNote,
          requesterId: a.id,
          requesterName: a.name,
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed to add expense");
      setMsg(isBn ? "ব্যয় হিসাব সফলভাবে যোগ করা হয়েছে!" : "Expense recorded successfully!");
      setNewExpTitle(""); setNewExpAmount(""); setNewExpNote("");
      loadAll();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const handleDeleteExpense = async (id) => {
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/expenses/" + id + "?requesterId=" + a.id + "&requesterName=" + encodeURIComponent(a.name), {
        method: "DELETE"
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Failed to delete expense");
      setConfirmDelExp(null);
      setMsg(isBn ? "ব্যয় হিসাব মুছে ফেলা হয়েছে!" : "Expense deleted!");
      loadAll();
    } catch (e) {
      setErr(e.message || "Failed to delete expense");
    }
  };

  const handleRemoveFromCommittee = async (targetMemberId) => {
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/committees/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetMemberId, committeeType: "general", committeePosition: "", requesterId: a.id, requesterName: a.name }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed to remove from committee");
      setMsg(isBn ? "কমিটি পদ থেকে অব্যাহতি দেওয়া হয়েছে!" : "Removed from committee!");
      loadAll();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const handleAddMeeting = async (e) => {
    e.preventDefault();
    if (!newMeetTitle || !newMeetDate) return;
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/meetings/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newMeetTitle,
          date: newMeetDate,
          time: newMeetTime,
          location: newMeetLoc,
          description: newMeetDesc,
          voteTopic: newMeetVoteTopic.trim(),
          requesterId: a.id,
          requesterName: a.name,
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed to add meeting");
      setMsg(isBn ? "সভার নোটিশ সফলভাবে জারি করা হয়েছে!" : "Meeting notice created successfully!");
      setNewMeetTitle(""); setNewMeetDesc(""); setNewMeetVoteTopic("");
      loadAll();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const handleVoteMeeting = async (meetingId, voteIndex, choice) => {
    setErr("");
    try {
      const r = await fetch("/api/meetings/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingId, memberId: a.id, voteIndex, choice }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Failed to submit vote");
      loadAll();
    } catch (ex) {
      setErr(ex.message || "Failed to submit vote");
    }
  };

  const handleDeleteMeeting = async (meetingId) => {
    setErr(""); setMsg("");
    try {
      const r = await fetch(`/api/meetings/${encodeURIComponent(meetingId)}?requesterId=${encodeURIComponent(a.id)}&requesterName=${encodeURIComponent(a.name)}`, { method: "DELETE" });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Failed to delete meeting");
      setConfirmDelMeet(null);
      setMsg(isBn ? "সভাটি মুছে ফেলা হয়েছে।" : "Meeting deleted.");
      loadAll();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const handleToggleAttendance = async (meetingId, memberId, present) => {
    setErr("");
    try {
      const r = await fetch("/api/meetings/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingId, memberId, present }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Failed to update attendance");
      loadAll();
    } catch (e) {
      setErr(e.message || "Failed to update attendance");
    }
  };

  const handleApproveMember = async (targetMemberId, status) => {
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/members/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetMemberId, status, requesterId: a.id, requesterName: a.name }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Failed to approve member");
      setMsg(isBn ? "সদস্যের স্ট্যাটাস আপডেট করা হয়েছে!" : "Member status updated!");
      loadAll();
    } catch (e) {
      setErr(e.message || "Failed to approve member");
    }
  };

  const handleSetRole = async (targetMemberId, role) => {
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/members/set-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetMemberId, role, requesterId: a.id, requesterName: a.name }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Failed to update role");
      setMsg(isBn ? "সদস্যের রোল আপডেট করা হয়েছে!" : "Member role updated!");
      loadAll();
    } catch (e) {
      setErr(e.message || "Failed to update role");
    }
  };

  const handleUpdateAdminPasscode = async (e) => {
    e.preventDefault();
    const _pcCheck = sabsCheckStrength(newPasscodeInput.trim(), !0);
    if (!_pcCheck.valid) {
      setErr(isBn ? "অগ্নি সুরক্ষা: অ্যাডমিন পাসকোড কমপক্ষে ৮ অক্ষরের (ইংরেজি বর্ণ + সংখ্যা) হতে হবে।" : "AGNI: Admin passcode must be 8+ alphanumeric chars.");
      return;
    }
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/settings/admin-passcode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPasscode: newPasscodeInput.trim(), requesterId: a.id, requesterName: a.name }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Failed to update passcode");
      setAdminPasscode(j.masked || "•••••••• (অগ্নি হ্যাশ সুরক্ষিত)"); setNewPasscodeInput("");
      setMsg(isBn ? "অ্যাডমিন পাসকোড সফলভাবে আপডেট করা হয়েছে!" : "Admin passcode updated successfully!");
      loadAll();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const handleDownloadBackup = async () => {
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/backup/download");
      if (!r.ok) throw new Error("Backup download failed");
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `sadinagar-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setMsg(isBn ? "ডাটাবেজ ব্যাকআপ সফলভাবে ডাউনলোড হয়েছে!" : "Backup downloaded successfully!");
    } catch (ex) {
      setErr(ex.message || "Backup download failed");
    }
  };

  const handleRestoreFile = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setErr(""); setMsg("");
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        if (!parsed || !Array.isArray(parsed.members)) throw new Error("Invalid backup format");
        setPendingRestore({ fileName: file.name, data: parsed });
      } catch (ex) {
        setErr((isBn ? "JSON পড়তে সমস্যা হয়েছে: " : "Invalid JSON file: ") + ex.message);
      }
    };
    reader.readAsText(file);
  };

  const confirmRestoreBackup = async () => {
    if (!pendingRestore) return;
    setErr(""); setMsg("");
    try {
      const r = await fetch("/api/backup/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ backupData: pendingRestore.data, requesterId: a.id, requesterName: a.name }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Restore failed");
      setPendingRestore(null);
      setMsg(isBn ? "✅ ডাটাবেজ সফলভাবে রিস্টোর হয়েছে!" : "✅ Database restored successfully!");
      loadAll();
    } catch (ex) {
      setErr(ex.message || "Restore failed");
    }
  };

  return c.jsxs("div", {
    className: "space-y-6 animate-fadeIn",
    children: [
      // Top header banner
      c.jsxs("div", {
        className: "bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-900/40 relative overflow-hidden",
        children: [
          c.jsxs("div", {
            className: "flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10",
            children: [
              c.jsxs("div", {
                className: "space-y-1.5",
                children: [
                  c.jsxs("div", {
                    className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 text-xs font-black uppercase tracking-widest",
                    children: [c.jsx("span", { children: "👑" }), isBn ? "সুপার অ্যাডমিন ড্যাশবোর্ড" : "Super Admin Dashboard"]
                  }),
                  c.jsx("h2", {
                    className: "text-xl sm:text-2xl font-black tracking-tight",
                    children: isBn ? "সংঘের কেন্দ্রীয় পরিচালনা ও নিরাপত্তা কনসোল" : "Central Governance & Administrative Console"
                  }),
                  c.jsx("p", {
                    className: "text-xs sm:text-sm text-slate-300 max-w-xl",
                    children: isBn ? "১১ দলীয় কার্যকরী পরিষদ, ৫ সদস্যের বিশেষ পর্ষদ, পূর্ণাঙ্গ আয়-ব্যয় অডিট, মিটিং রেজুলেশন এবং ব্যাকআপ ব্যবস্থাপনা।" : "Complete executive council, 5-member special committee, income/expense ledger, and instant database backups."
                  })
                ]
              }),
              c.jsxs("div", {
                className: "flex flex-wrap items-center gap-2.5",
                children: [
                  c.jsxs("button", {
                    onClick: handleDownloadBackup,
                    className: "px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all cursor-pointer active:scale-95",
                    children: [c.jsx("span", { children: "💾" }), isBn ? "ডাটাবেজ ব্যাকআপ (JSON)" : "Download Backup"]
                  }),
                  c.jsxs("label", {
                    className: "px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 border border-amber-300 text-white text-xs font-extrabold shadow-md flex items-center gap-1.5 transition-all cursor-pointer active:scale-95",
                    children: [
                      c.jsx("span", { children: "🔄" }),
                      isBn ? "রিস্টোর করুন" : "Restore",
                      c.jsx("input", { type: "file", accept: ".json", onChange: handleRestoreFile, className: "hidden" })
                    ]
                  }),
                  onClose && c.jsx("button", { type: "button", onClick: onClose, title: isBn ? "সুপার কন্ট্রোল বন্ধ করুন" : "Close", className: "h-9 w-9 rounded-full bg-white/15 hover:bg-rose-600 border-2 border-white/40 text-white font-black text-sm flex items-center justify-center shadow-md cursor-pointer transition-all", children: "✕" })
                ]
              })
            ]
          })
        ]
      }),

      // Message alerts
      pendingRestore && c.jsxs("div", { className: "p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold flex flex-wrap items-center justify-between gap-3", children: [c.jsxs("span", { children: ["⚠️ ", isBn ? `সতর্কতা: "${pendingRestore.fileName}" থেকে ডাটাবেজ রিস্টোর করতে চান?` : `Restore database from "${pendingRestore.fileName}"?`] }), c.jsxs("div", { className: "flex items-center gap-2", children: [c.jsx("button", { type: "button", onClick: confirmRestoreBackup, className: "px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer", children: isBn ? "হ্যাঁ, রিস্টোর করুন" : "Confirm Restore" }), c.jsx("button", { type: "button", onClick: () => setPendingRestore(null), className: "px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold cursor-pointer", children: isBn ? "বাতিল" : "Cancel" }), c.jsx("button", { type: "button", onClick: () => setPendingRestore(null), title: isBn ? "বন্ধ করুন" : "Close", className: "h-7 w-7 rounded-full bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-300 font-black text-xs flex items-center justify-center cursor-pointer", children: "✕" })] })] }),
      msg && c.jsx("div", { className: "p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-2", children: msg }),
      err && c.jsx("div", { className: "p-4 rounded-2xl bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold flex items-center gap-2", children: err }),

      // Navigation Subtabs
      c.jsxs("div", {
        className: "bg-white rounded-2xl border border-slate-200 p-1.5 shadow-xs flex flex-wrap gap-1.5",
        children: [
          c.jsxs("button", {
            onClick: () => setActiveSubTab("committee"),
            className: "flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 " + (activeSubTab === "committee" ? "bg-orange-600 text-white shadow-xs font-black" : "bg-slate-100 text-slate-800 border border-slate-300 hover:bg-orange-50 hover:border-orange-400 hover:text-orange-700"),
            children: [c.jsx("span", { children: "🏛️" }), isBn ? "কমিটি ও পর্ষদ" : "Committees"]
          }),
          c.jsxs("button", {
            onClick: () => setActiveSubTab("finance"),
            className: "flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 " + (activeSubTab === "finance" ? "bg-orange-600 text-white shadow-xs font-black" : "bg-slate-100 text-slate-800 border border-slate-300 hover:bg-orange-50 hover:border-orange-400 hover:text-orange-700"),
            children: [c.jsx("span", { children: "💰" }), isBn ? "আয়-ব্যয় ও আর্থিক রিপোর্ট" : "Finance & Expenses"]
          }),
          c.jsxs("button", {
            onClick: () => setActiveSubTab("approvals"),
            className: "flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 " + (activeSubTab === "approvals" ? "bg-orange-600 text-white shadow-xs font-black" : "bg-slate-100 text-slate-800 border border-slate-300 hover:bg-orange-50 hover:border-orange-400 hover:text-orange-700"),
            children: [c.jsx("span", { children: "✅" }), isBn ? "সদস্য অনুমোদন ও রোল" : "Approvals & Roles"]
          }),
          c.jsxs("button", {
            onClick: () => setActiveSubTab("meetings"),
            className: "flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 " + (activeSubTab === "meetings" ? "bg-orange-600 text-white shadow-xs font-black" : "bg-slate-100 text-slate-800 border border-slate-300 hover:bg-orange-50 hover:border-orange-400 hover:text-orange-700"),
            children: [c.jsx("span", { children: "📅" }), isBn ? "সভা ও উপস্থিতি" : "Meetings & Voting"]
          }),
          c.jsxs("button", {
            onClick: () => setActiveSubTab("audit"),
            className: "flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 " + (activeSubTab === "audit" ? "bg-orange-600 text-white shadow-xs font-black" : "bg-slate-100 text-slate-800 border border-slate-300 hover:bg-orange-50 hover:border-orange-400 hover:text-orange-700"),
            children: [c.jsx("span", { children: "📋" }), isBn ? "কার্যক্রম অডিট লগ" : "Audit Logs"]
          }),
          c.jsxs("button", {
            onClick: () => setActiveSubTab("agni"),
            className: "flex-1 min-w-[130px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 " + (activeSubTab === "agni" ? "bg-red-700 text-white shadow-xs font-black" : "bg-orange-50 text-orange-900 border border-orange-300 hover:bg-orange-100"),
            children: [c.jsx("span", { children: "🔥" }), isBn ? "অগ্নি সিকুরিটি" : "AGNI Security"]
          })
        ]
      }),

      activeSubTab !== "committee" && c.jsxs("div", { className: "flex items-center justify-between gap-2 bg-white border-2 border-orange-200 rounded-2xl px-4 py-2 shadow-xs", children: [c.jsx("button", { type: "button", onClick: () => setActiveSubTab("committee"), className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-300 text-xs font-extrabold cursor-pointer", children: isBn ? "← কমিটি ও পর্ষদে ফিরুন" : "← Back to Committees" }), c.jsx("button", { type: "button", onClick: () => setActiveSubTab("committee"), title: isBn ? "বন্ধ করুন" : "Close", className: "h-8 w-8 rounded-full bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border-2 border-rose-300 font-black text-xs flex items-center justify-center cursor-pointer transition-all", children: "✕" })] }),
      // TAB 1: COMMITTEES (5 COUNCIL & 11 EXECUTIVE)
      activeSubTab === "committee" && c.jsxs("div", {
        className: "space-y-6",
        children: [
          // Assign Box
          c.jsxs("div", {
            className: "bg-white rounded-3xl border border-orange-100 p-6 shadow-sm",
            children: [
              c.jsx("h3", { className: "text-base font-black text-slate-800 mb-1", children: isBn ? "কমিটিতে সদস্য পদায়ন করুন" : "Assign Member to Committee" }),
              c.jsx("p", { className: "text-xs text-slate-500 mb-4", children: isBn ? "৫ সদস্যের বিশেষ পর্ষদ বা ১১ দলীয় কার্যকরী পরিষদে সদস্য ও পদবি যুক্ত করুন।" : "Assign verified members into 5-member special council or 11-member executive body." }),
              c.jsxs("form", {
                onSubmit: handleAssignCommittee,
                className: "grid grid-cols-1 sm:grid-cols-4 gap-3",
                children: [
                  c.jsxs("select", {
                    value: selectedMemberForComm,
                    onChange: (e) => setSelectedMemberForComm(e.target.value),
                    required: !0,
                    className: "px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-orange-500",
                    children: [
                      c.jsx("option", { value: "", children: isBn ? "সদস্য নির্বাচন করুন..." : "Select Member..." }),
                      members.map((m) => c.jsx("option", { value: m.id, children: m.name + " (" + m.id + ")" }, m.id))
                    ]
                  }),
                  c.jsxs("select", {
                    value: targetCommType,
                    onChange: (e) => { setTargetCommType(e.target.value); setTargetCommPos(""); },
                    className: "px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-orange-500",
                    children: [
                      c.jsx("option", { value: "special_council_5", children: isBn ? "৫ সদস্যের বিশেষ পর্ষদ (গোল্ডেন)" : "Special Council (5 Members - Gold)" }),
                      c.jsx("option", { value: "executive_11", children: isBn ? "১১ দলীয় কার্যকরী কমিটি (সিলভার)" : "Executive Committee (11 Members - Silver)" }),
                      c.jsx("option", { value: "advisor", children: isBn ? "উপদেষ্টা পরিষদ" : "Advisory Board" })
                    ]
                  }),
                  targetCommType === "advisor" ? c.jsx("input", {
                    type: "text",
                    value: targetCommPos,
                    onChange: (e) => setTargetCommPos(e.target.value),
                    placeholder: isBn ? "উপদেষ্টা পদবী লিখুন..." : "Advisor title...",
                    className: "px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-orange-500"
                  }) : c.jsxs("select", {
                    value: targetCommPos,
                    onChange: (e) => setTargetCommPos(e.target.value),
                    required: !0,
                    className: "px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold focus:border-orange-500",
                    children: [
                      c.jsx("option", { value: "", children: isBn ? "পদবী নির্বাচন করুন..." : "Select Position..." }),
                      (targetCommType === "special_council_5" ? ["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"] : ["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"]).map((pos) => c.jsx("option", { value: pos, children: pos }, pos))
                    ]
                  }),
                  c.jsx("button", {
                    type: "submit",
                    className: "px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-xs cursor-pointer active:scale-95 transition-all",
                    children: isBn ? "পদায়ন সম্পন্ন করুন" : "Assign to Committee"
                  })
                ]
              })
            ]
          }),

          // 2 Columns: 5 Special Council & 11 Executive
          c.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
            children: [
              // 5 Member Council
              c.jsxs("div", {
                className: "bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent rounded-3xl border-2 border-amber-300 p-6 shadow-sm space-y-4",
                children: [
                  c.jsxs("div", {
                    className: "flex items-center justify-between border-b border-amber-200 pb-3",
                    children: [
                      c.jsxs("div", {
                        children: [
                          c.jsx("h4", { className: "text-base font-black text-amber-950 flex items-center gap-2", children: [c.jsx("span", { children: "👑" }), isBn ? "বিশেষ পরিচালনা পর্ষদ (সর্বোচ্চ ৫ সদস্য)" : "Special Council (Max 5 Members)"] }),
                          c.jsx("p", { className: "text-xs text-amber-800 font-medium", children: isBn ? "গোল্ডেন কার্ডধারী নীতি-নির্ধারক পরিষদ" : "Golden Card Policy Body" })
                        ]
                      }),
                      c.jsxs("span", { className: "px-3 py-1 bg-amber-400 text-amber-950 font-black text-xs rounded-full shadow-xs", children: [committees.specialCouncil5.length, " / ৫"] })
                    ]
                  }),
                  committees.specialCouncil5.length === 0 ? c.jsx("p", { className: "text-xs text-slate-400 py-6 text-center", children: isBn ? "এখনও কোনো সদস্য পদায়ন করা হয়নি।" : "No members assigned yet." }) : c.jsx("div", {
                    className: "space-y-2.5",
                    children: committees.specialCouncil5.map((m) => c.jsxs("div", {
                      className: "flex items-center justify-between p-3 rounded-2xl bg-white border border-amber-200 shadow-xs",
                      children: [
                        c.jsxs("div", {
                          className: "flex items-center gap-3",
                          children: [
                            c.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center font-black text-amber-800 text-sm", children: m.name.charAt(0) }),
                            c.jsxs("div", {
                              children: [
                                c.jsx("div", { className: "font-black text-sm text-slate-800", children: m.name }),
                                c.jsx("div", { className: "text-[11px] font-bold text-amber-700", children: m.committeePosition || m.customDesignation || "বিশেষ পরিচালক" })
                              ]
                            })
                          ]
                        }),
                        c.jsxs("div", { className: "flex items-center gap-1.5", children: [c.jsx("span", { className: "px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-black uppercase font-mono", children: m.id }), c.jsx("button", { type: "button", onClick: () => handleRemoveFromCommittee(m.id), title: isBn ? "কমিটি থেকে সরান" : "Remove", className: "px-2 py-0.5 rounded-md bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-[10px] font-bold cursor-pointer transition-colors", children: isBn ? "✕ সরান" : "✕ Remove" })] })
                      ]
                    }, m.id))
                  })
                ]
              }),

              // 11 Executive Committee
              c.jsxs("div", {
                className: "bg-gradient-to-br from-slate-500/10 via-slate-500/5 to-transparent rounded-3xl border-2 border-slate-300 p-6 shadow-sm space-y-4",
                children: [
                  c.jsxs("div", {
                    className: "flex items-center justify-between border-b border-slate-200 pb-3",
                    children: [
                      c.jsxs("div", {
                        children: [
                          c.jsx("h4", { className: "text-base font-black text-slate-900 flex items-center gap-2", children: [c.jsx("span", { children: "🛡️" }), isBn ? "কার্যকরী পরিষদ (১৫টি অনুমোদিত পদ)" : "Executive Council (15 Official Roles)"] }),
                          c.jsx("p", { className: "text-xs text-slate-600 font-medium", children: isBn ? "সিলভার কার্ডধারী সাংগঠনিক টিম" : "Silver Card Operational Team" })
                        ]
                      }),
                      c.jsxs("span", { className: "px-3 py-1 bg-slate-700 text-white font-black text-xs rounded-full shadow-xs", children: [committees.executive11.length, isBn ? " জন" : " Members"] })
                    ]
                  }),
                  committees.executive11.length === 0 ? c.jsx("p", { className: "text-xs text-slate-400 py-6 text-center", children: isBn ? "এখনও কোনো সদস্য পদায়ন করা হয়নি।" : "No members assigned yet." }) : c.jsx("div", {
                    className: "space-y-2.5 max-h-[380px] overflow-y-auto pr-1",
                    children: committees.executive11.map((m) => c.jsxs("div", {
                      className: "flex items-center justify-between p-3 rounded-2xl bg-white border border-slate-200 shadow-xs",
                      children: [
                        c.jsxs("div", {
                          className: "flex items-center gap-3",
                          children: [
                            c.jsx("div", { className: "h-10 w-10 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center font-black text-slate-700 text-sm", children: m.name.charAt(0) }),
                            c.jsxs("div", {
                              children: [
                                c.jsx("div", { className: "font-black text-sm text-slate-800", children: m.name }),
                                c.jsx("div", { className: "text-[11px] font-bold text-slate-600", children: m.committeePosition || m.customDesignation || "১১ দলীয় সমন্বয়ক" })
                              ]
                            })
                          ]
                        }),
                        c.jsxs("div", { className: "flex items-center gap-1.5", children: [c.jsx("span", { className: "px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-black uppercase font-mono", children: m.id }), c.jsx("button", { type: "button", onClick: () => handleRemoveFromCommittee(m.id), title: isBn ? "কমিটি থেকে সরান" : "Remove", className: "px-2 py-0.5 rounded-md bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-[10px] font-bold cursor-pointer transition-colors", children: isBn ? "✕ সরান" : "✕ Remove" })] })
                      ]
                    }, m.id))
                  })
                ]
              })
            ]
          })
        ]
      }),

      // TAB 2: FINANCE & EXPENSES
      activeSubTab === "finance" && c.jsxs("div", {
        className: "space-y-6",
        children: [
          // 3 Metric Cards: Total Income, Total Expenses, Net Balance
          financeReport && c.jsxs("div", {
            className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
            children: [
              c.jsxs("div", {
                className: "p-5 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md space-y-1.5",
                children: [
                  c.jsx("span", { className: "text-[10px] font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full inline-block", children: isBn ? "মোট আয় / সংগৃহীত চাঁদা" : "Total Revenue" }),
                  c.jsxs("div", { className: "text-2xl sm:text-3xl font-black font-mono", children: ["৳", financeReport.totalIncome.toLocaleString()] }),
                  c.jsx("div", { className: "text-xs text-emerald-100", children: isBn ? "সকল চাঁদা ও বিশেষ অনুদান" : "All cleared subscriptions" })
                ]
              }),
              c.jsxs("div", {
                className: "p-5 rounded-3xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md space-y-1.5",
                children: [
                  c.jsx("span", { className: "text-[10px] font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full inline-block", children: isBn ? "মোট সাংগঠনিক ব্যয়" : "Total Expenses" }),
                  c.jsxs("div", { className: "text-2xl sm:text-3xl font-black font-mono", children: ["৳", financeReport.totalExpenses.toLocaleString()] }),
                  c.jsx("div", { className: "text-xs text-rose-100", children: isBn ? "পূজা ও সংঘ উন্নয়ন খাতে ব্যয়" : "Total accounted expenditures" })
                ]
              }),
              c.jsxs("div", {
                className: "p-5 rounded-3xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white shadow-md space-y-1.5",
                children: [
                  c.jsx("span", { className: "text-[10px] font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full inline-block", children: isBn ? "বর্তমান নিট উদ্বৃত্ত / স্থিতি" : "Net Fund Balance" }),
                  c.jsxs("div", { className: "text-2xl sm:text-3xl font-black font-mono", children: ["৳", financeReport.netBalance.toLocaleString()] }),
                  c.jsx("div", { className: "text-xs text-indigo-200", children: isBn ? "তহবিলে বর্তমানে বিদ্যমান অর্থ" : "Remaining bank & cash balance" })
                ]
              })
            ]
          }),

          // Add Expense Box & Expense List
          c.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
            children: [
              c.jsxs("div", {
                className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4 lg:col-span-1",
                children: [
                  c.jsx("h4", { className: "font-black text-base text-slate-800", children: isBn ? "নতুন ব্যয়ের হিসাব যুক্ত করুন" : "Record New Expenditure" }),
                  c.jsxs("form", {
                    onSubmit: handleAddExpense,
                    className: "space-y-3",
                    children: [
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "ব্যয়ের শিরোনাম:" : "Title / Purpose:" }),
                          c.jsx("input", {
                            type: "text",
                            value: newExpTitle,
                            onChange: (e) => setNewExpTitle(e.target.value),
                            placeholder: isBn ? "যেমন: প্রতিমা নির্মাণ, আলোকসজ্জা..." : "e.g. Sanctum lights, sound...",
                            required: !0,
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-rose-500"
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "ব্যয়ের খাত / ক্যাটাগরি:" : "Category:" }),
                          c.jsxs("select", {
                            value: newExpCat,
                            onChange: (e) => setNewExpCat(e.target.value),
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-rose-500",
                            children: [
                              c.jsx("option", { value: "পূজা প্রস্তুতি", children: isBn ? "পূজা প্রস্তুতি ও প্রতিমা" : "Puja & Idol" }),
                              c.jsx("option", { value: "আলোকসজ্জা ও মাইক", children: isBn ? "আলোকসজ্জা ও মাইক" : "Lights & Sound" }),
                              c.jsx("option", { value: "প্রসাদ ও সামগ্রী", children: isBn ? "প্রসাদ ও ভোগ সামগ্রী" : "Prasad & Holy Items" }),
                              c.jsx("option", { value: "সমাজসেবা ও ত্রাণ", children: isBn ? "সমাজসেবা ও ত্রাণ" : "Social Welfare" }),
                              c.jsx("option", { value: "দাপ্তরিক ও বিবিধ", children: isBn ? "দাপ্তরিক ও বিবিধ" : "Office & Misc" })
                            ]
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "টাকার পরিমাণ (টাকা):" : "Amount (BDT):" }),
                          c.jsx("input", {
                            type: "number",
                            value: newExpAmount,
                            onChange: (e) => setNewExpAmount(e.target.value),
                            placeholder: "500",
                            required: !0,
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold font-mono focus:border-rose-500"
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "নোট / ভাউচার বিবরণ:" : "Note / Voucher Ref:" }),
                          c.jsx("input", {
                            type: "text",
                            value: newExpNote,
                            onChange: (e) => setNewExpNote(e.target.value),
                            placeholder: isBn ? "ঐচ্ছিক বিবরণ..." : "Optional details...",
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-rose-500"
                          })
                        ]
                      }),
                      c.jsx("button", {
                        type: "submit",
                        className: "w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow-md cursor-pointer transition-all active:scale-95",
                        children: isBn ? "ব্যয় ভাউচার লিপিবদ্ধ করুন" : "Save Expense Voucher"
                      })
                    ]
                  })
                ]
              }),

              // Expense List
              c.jsxs("div", {
                className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm lg:col-span-2 space-y-4",
                children: [
                  c.jsx("h4", { className: "font-black text-base text-slate-800", children: isBn ? "সংস্থার সাম্প্রতিক খরচের খতিয়ান" : "Expenditure Audit Logs" }),
                  expenses.length === 0 ? c.jsx("p", { className: "text-xs text-slate-400 py-12 text-center", children: isBn ? "এখনও কোনো ব্যয়ের হিসাব যোগ করা হয়নি।" : "No expenditures logged yet." }) : c.jsx("div", {
                    className: "overflow-y-auto max-h-[460px] divide-y divide-slate-100 pr-1",
                    children: expenses.map((e) => c.jsxs("div", {
                      className: "py-3 flex items-center justify-between gap-3 text-xs",
                      children: [
                        c.jsxs("div", {
                          children: [
                            c.jsx("div", { className: "font-black text-slate-900 text-sm", children: e.title }),
                            c.jsxs("div", {
                              className: "text-[11px] text-slate-500 mt-0.5 flex flex-wrap gap-2 items-center",
                              children: [
                                c.jsx("span", { className: "px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold", children: e.category }),
                                c.jsx("span", { children: e.date }),
                                e.note && c.jsx("span", { className: "text-slate-400 italic", children: "• " + e.note })
                              ]
                            })
                          ]
                        }),
                        c.jsxs("div", {
                          className: "flex items-center gap-3",
                          children: [
                            c.jsxs("span", { className: "text-sm font-black font-mono text-rose-600", children: ["-৳", e.amount.toLocaleString()] }),
                            confirmDelExp === e.id ? c.jsxs("span", { className: "inline-flex items-center gap-1", children: [c.jsx("button", { type: "button", onClick: () => handleDeleteExpense(e.id), className: "px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer", children: isBn ? "মুছুন" : "Yes" }), c.jsx("button", { type: "button", onClick: () => setConfirmDelExp(null), className: "px-2 py-1 rounded bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer", children: isBn ? "না" : "No" })] }) : c.jsx("button", {
                              type: "button",
                              onClick: () => setConfirmDelExp(e.id),
                              className: "p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer",
                              title: "Delete",
                              children: "🗑️"
                            })
                          ]
                        })
                      ]
                    }, e.id))
                  })
                ]
              })
            ]
          })
        ]
      }),

      // TAB 3: MEMBER APPROVALS & ROLE MANAGEMENT
      activeSubTab === "approvals" && c.jsxs("div", {
        className: "space-y-6",
        children: [
          c.jsxs("div", {
            className: "bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl border border-orange-200 p-6 shadow-sm space-y-3",
            children: [
              c.jsxs("div", {
                className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
                children: [
                  c.jsxs("div", {
                    children: [
                      c.jsx("h4", { className: "font-black text-base text-orange-950 flex items-center gap-2", children: [c.jsx("span", { children: "🔑" }), isBn ? "অ্যাডমিন রেজিস্ট্রেশন পাসকোড সেটিংস" : "Admin Registration Passcode Settings"] }),
                      c.jsx("p", { className: "text-xs text-orange-800/80", children: isBn ? "গোল্ডেন/সিলভার কার্ড বা অ্যাডমিন নিবন্ধনের জন্য ব্যবহৃত গোপন পাসকোড এখান থেকে দেখুন ও পরিবর্তন করুন।" : "View and update the secret passcode required for Golden/Silver admin registration." })
                    ]
                  }),
                  c.jsxs("div", {
                    className: "inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-orange-200 shadow-xs",
                    children: [
                      c.jsx("span", { className: "text-[11px] font-bold text-slate-500", children: isBn ? "বর্তমান পাসকোড:" : "Current:" }),
                      c.jsx("code", { className: "font-mono font-black text-sm text-orange-700", children: "🔒 " + adminPasscode }),
                      c.jsx("button", {
                        type: "button",
                        onClick: () => setShowPasscodeVal(!showPasscodeVal),
                        className: "px-2.5 py-0.5 rounded-lg bg-orange-100 hover:bg-orange-200 border border-orange-300 text-[11px] font-extrabold text-orange-800 cursor-pointer ml-1",
                        children: showPasscodeVal ? (isBn ? "লুকান" : "Hide") : (isBn ? "দেখুন" : "Show")
                      })
                    ]
                  })
                ]
              }),
              c.jsxs("form", {
                onSubmit: handleUpdateAdminPasscode,
                className: "flex flex-col sm:flex-row gap-2.5 pt-1",
                children: [
                  c.jsx("input", {
                    type: "text",
                    value: newPasscodeInput,
                    onChange: (e) => setNewPasscodeInput(e.target.value),
                    placeholder: isBn ? "নতুন শক্তিশালী অ্যাডমিন পাসকোড (৮+ অক্ষর, বর্ণ + সংখ্যা)" : "New strong admin passcode (8+ alphanumeric)...",
                    className: "flex-1 px-4 py-2.5 rounded-xl border border-orange-200 bg-white text-xs sm:text-sm font-mono font-bold text-slate-800 focus:outline-none focus:border-orange-500"
                  }),
                  c.jsx("button", {
                    type: "button",
                    onClick: () => setNewPasscodeInput(sabsGenerateStrongCode(10).toUpperCase()),
                    className: "px-3.5 py-2.5 rounded-xl bg-white hover:bg-orange-50 border border-orange-300 text-orange-800 font-black text-xs cursor-pointer whitespace-nowrap",
                    children: isBn ? "🎲 তৈরি করুন" : "🎲 Generate"
                  }),
                  c.jsx("button", {
                    type: "submit",
                    className: "px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-xs cursor-pointer transition-all active:scale-95",
                    children: isBn ? "পাসকোড আপডেট করুন" : "Update Passcode"
                  })
                ]
              })
            ]
          }),
          c.jsxs("div", {
            className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4",
        children: [
          c.jsxs("div", {
            className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3",
            children: [
              c.jsxs("div", {
                children: [
                  c.jsx("h4", { className: "font-black text-base text-slate-800", children: isBn ? "সদস্য অনুমোদন ও ভূমিকা (Role) নিয়ন্ত্রণ" : "Member Approval & Role Controls" }),
                  c.jsx("p", { className: "text-xs text-slate-500", children: isBn ? "সুপার অ্যাডমিন এখান থেকে যেকোনো সদস্যের স্ট্যাটাস ও অ্যাডমিন রোল নির্ধারণ করতে পারেন।" : "Super admin can approve pending registrations or set super/regular admin privileges." })
                ]
              }),
              c.jsxs("span", { className: "text-xs font-black px-3 py-1 bg-slate-100 rounded-full", children: [isBn ? "মোট নিবন্ধিত: " : "Total Members: ", members.length] })
            ]
          }),
          c.jsx("div", {
            className: "overflow-x-auto",
            children: c.jsxs("table", {
              className: "w-full text-left text-xs",
              children: [
                c.jsx("thead", {
                  className: "bg-slate-50 text-slate-500 uppercase text-[10px] font-black border-b border-slate-200",
                  children: c.jsxs("tr", {
                    children: [
                      c.jsx("th", { className: "p-3", children: isBn ? "আইডি ও নাম" : "ID & Name" }),
                      c.jsx("th", { className: "p-3", children: isBn ? "মোবাইল" : "Phone" }),
                      c.jsx("th", { className: "p-3", children: isBn ? "বর্তমান রোল" : "Current Role" }),
                      c.jsx("th", { className: "p-3", children: isBn ? "কার্ড" : "Card" }),
                      c.jsx("th", { className: "p-3", children: isBn ? "স্ট্যাটাস" : "Status" }),
                      c.jsx("th", { className: "p-3 text-right", children: isBn ? "পদক্ষেপ" : "Actions" })
                    ]
                  })
                }),
                c.jsx("tbody", {
                  className: "divide-y divide-slate-100 font-medium text-slate-700",
                  children: members.map((m) => c.jsxs("tr", {
                    className: "hover:bg-slate-50/70 transition-colors",
                    children: [
                      c.jsxs("td", {
                        className: "p-3",
                        children: [
                          c.jsx("div", { className: "font-black text-slate-900 text-sm", children: m.name }),
                          c.jsxs("span", { className: "text-[10px] font-mono text-slate-400 font-bold", children: [m.id, m.username ? (" · @" + m.username) : "", " · 🔒 হ্যাশড"] })
                        ]
                      }),
                      c.jsx("td", { className: "p-3 font-mono text-xs", children: m.phone }),
                      c.jsx("td", {
                        className: "p-3",
                        children: c.jsx("span", {
                          className: "px-2 py-0.5 rounded-md text-[10px] font-black uppercase " + (m.role === "super_admin" ? "bg-purple-100 text-purple-800 border border-purple-200" : m.role === "admin" ? "bg-amber-100 text-amber-800 border border-amber-200" : "bg-slate-100 text-slate-700"),
                          children: m.role
                        })
                      }),
                      c.jsx("td", {
                        className: "p-3",
                        children: c.jsx("span", {
                          className: "px-2 py-0.5 rounded-md text-[10px] font-black uppercase " + (m.cardType === "gold" ? "bg-amber-100 text-amber-800" : m.cardType === "silver" ? "bg-slate-200 text-slate-800" : "bg-blue-100 text-blue-800"),
                          children: m.cardType || "normal"
                        })
                      }),
                      c.jsx("td", {
                        className: "p-3",
                        children: c.jsx("span", {
                          className: "px-2.5 py-1 rounded-full text-[10px] font-black uppercase " + (m.status === "active" ? "bg-emerald-100 text-emerald-800" : m.status === "pending" ? "bg-amber-100 text-amber-800 animate-pulse" : "bg-rose-100 text-rose-800"),
                          children: m.status
                        })
                      }),
                      c.jsxs("td", {
                        className: "p-3 text-right flex items-center justify-end gap-1.5 flex-wrap",
                        children: [
                          c.jsx("button", {
                            onClick: () => setEditingMember(m),
                            className: "px-2 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-800 text-[10px] font-bold shadow-xs cursor-pointer",
                            children: isBn ? "✏️ ফরম ইডিট" : "✏️ Edit"
                          }),
                          m.status !== "active" && c.jsx("button", {
                            onClick: () => handleApproveMember(m.id, "active"),
                            className: "px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold shadow-xs cursor-pointer",
                            children: isBn ? "অনুমোদন করুন" : "Approve"
                          }),
                          m.status === "active" && m.id !== a.id && m.id !== "SANS-001" && m.role !== "super_admin" && c.jsx("button", {
                            onClick: () => handleApproveMember(m.id, "inactive"),
                            className: "px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white text-[10px] font-bold cursor-pointer transition-colors",
                            children: isBn ? "নিষ্ক্রিয়" : "Deactivate"
                          }),
                          m.role !== "admin" && m.role !== "super_admin" && c.jsx("button", {
                            onClick: () => handleSetRole(m.id, "admin"),
                            className: "px-2 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold shadow-xs cursor-pointer",
                            children: isBn ? "অ্যাডমিন বানান" : "Make Admin"
                          }),
                          m.role === "admin" && c.jsx("button", {
                            onClick: () => handleSetRole(m.id, "member"),
                            className: "px-2 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[10px] font-bold cursor-pointer",
                            children: isBn ? "সাধারণ সদস্য" : "Demote"
                          })
                        ]
                      })
                    ]
                  }, m.id))
                })
              ]
            })
          })
        ]
          })
        ]
      }),

      // TAB 4: MEETINGS & VOTING
      activeSubTab === "meetings" && c.jsxs("div", {
        className: "space-y-6",
        children: [
          c.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
            children: [
              // Create meeting
              c.jsxs("div", {
                className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4 lg:col-span-1",
                children: [
                  c.jsx("h4", { className: "font-black text-base text-slate-800", children: isBn ? "নতুন সভার নোটিশ জারি করুন" : "Schedule New Meeting" }),
                  c.jsxs("form", {
                    onSubmit: handleAddMeeting,
                    className: "space-y-3",
                    children: [
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "সভার শিরোনাম:" : "Meeting Title:" }),
                          c.jsx("input", {
                            type: "text",
                            value: newMeetTitle,
                            onChange: (e) => setNewMeetTitle(e.target.value),
                            placeholder: isBn ? "যেমন: শারদীয় দুর্গোৎসব প্রস্তুতি সভা..." : "e.g. Annual Planning Meeting...",
                            required: !0,
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500"
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        className: "grid grid-cols-2 gap-2",
                        children: [
                          c.jsxs("div", {
                            children: [
                              c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "তারিখ:" : "Date:" }),
                              c.jsx("input", {
                                type: "date",
                                value: newMeetDate,
                                onChange: (e) => setNewMeetDate(e.target.value),
                                required: !0,
                                className: "w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500"
                              })
                            ]
                          }),
                          c.jsxs("div", {
                            children: [
                              c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "সময়:" : "Time:" }),
                              c.jsx("input", {
                                type: "text",
                                value: newMeetTime,
                                onChange: (e) => setNewMeetTime(e.target.value),
                                placeholder: "সন্ধ্যা ৭:০০",
                                className: "w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500"
                              })
                            ]
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "স্থান:" : "Location:" }),
                          c.jsx("input", {
                            type: "text",
                            value: newMeetLoc,
                            onChange: (e) => setNewMeetLoc(e.target.value),
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500"
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "এজেন্ডা ও বিবরণ:" : "Agenda & Notes:" }),
                          c.jsx("textarea", {
                            value: newMeetDesc,
                            onChange: (e) => setNewMeetDesc(e.target.value),
                            rows: 3,
                            placeholder: isBn ? "সভার মূল আলোচ্যসূচি..." : "Key topics to discuss...",
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500"
                          })
                        ]
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("label", { className: "block text-[11px] font-extrabold text-slate-600 mb-1", children: isBn ? "ভোটিং প্রস্তাব (ঐচ্ছিক):" : "Voting Proposal (Optional):" }),
                          c.jsx("input", {
                            type: "text",
                            value: newMeetVoteTopic,
                            onChange: (e) => setNewMeetVoteTopic(e.target.value),
                            placeholder: isBn ? "যেমন: পূজার বাজেট ৫০,০০০৳ অনুমোদন করা হোক" : "e.g. Approve annual puja budget",
                            className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:border-indigo-500"
                          })
                        ]
                      }),
                      c.jsx("button", {
                        type: "submit",
                        className: "w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md cursor-pointer transition-all active:scale-95",
                        children: isBn ? "সভার নোটিশ জারি করুন" : "Publish Meeting Notice"
                      })
                    ]
                  })
                ]
              }),

              // Meeting list & attendance
              c.jsxs("div", {
                className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm lg:col-span-2 space-y-4",
                children: [
                  c.jsx("h4", { className: "font-black text-base text-slate-800", children: isBn ? "নির্ধারিত সভাসমূহ ও উপস্থিতি ট্র্যাকার" : "Scheduled Meetings & Attendance" }),
                  meetings.length === 0 ? c.jsx("p", { className: "text-xs text-slate-400 py-12 text-center", children: isBn ? "বর্তমানে কোনো সভা নির্ধারিত নেই।" : "No upcoming meetings scheduled." }) : c.jsx("div", {
                    className: "space-y-4 max-h-[500px] overflow-y-auto pr-1",
                    children: meetings.map((m) => c.jsxs("div", {
                      className: "p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3",
                      children: [
                        c.jsxs("div", {
                          className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
                          children: [
                            c.jsxs("div", {
                              children: [
                                c.jsx("h5", { className: "font-black text-sm text-slate-900", children: m.title }),
                                c.jsxs("div", {
                                  className: "text-[11px] text-slate-500 mt-0.5 flex flex-wrap gap-2 items-center font-medium",
                                  children: [
                                    c.jsx("span", { children: "📅 " + m.date + " (" + m.time + ")" }),
                                    c.jsx("span", { children: "📍 " + m.location })
                                  ]
                                })
                              ]
                            }),
                            c.jsxs("span", { className: "px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-black self-start sm:self-center", children: [isBn ? "উপস্থিতি: " : "Attendees: ", (m.attendees || []).length, " জন"] })
                          ]
                        }),
                        m.description && c.jsx("p", { className: "text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-slate-100", children: m.description }),
                        Array.isArray(m.votes) && m.votes.length > 0 && c.jsx("div", {
                          className: "space-y-2 pt-1",
                          children: m.votes.map((vt, vIdx) => c.jsxs("div", {
                            className: "bg-white p-2.5 rounded-xl border border-indigo-100 space-y-2",
                            children: [
                              c.jsxs("div", { className: "text-[11px] font-black text-indigo-900", children: ["🗳️ ", vt.topic] }),
                              c.jsxs("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: [
                                  c.jsxs("button", { type: "button", onClick: () => handleVoteMeeting(m.id, vIdx, "yes"), className: "px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border " + ((vt.yes || []).includes(a.id) ? "bg-emerald-600 text-white border-emerald-700" : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"), children: ["👍 ", isBn ? "হ্যাঁ" : "Yes", " (", (vt.yes || []).length, ")"] }),
                                  c.jsxs("button", { type: "button", onClick: () => handleVoteMeeting(m.id, vIdx, "no"), className: "px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border " + ((vt.no || []).includes(a.id) ? "bg-rose-600 text-white border-rose-700" : "bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100"), children: ["👎 ", isBn ? "না" : "No", " (", (vt.no || []).length, ")"] }),
                                  c.jsxs("button", { type: "button", onClick: () => handleVoteMeeting(m.id, vIdx, "abstain"), className: "px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border " + ((vt.abstain || []).includes(a.id) ? "bg-amber-600 text-white border-amber-700" : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"), children: ["✋ ", isBn ? "বিরত" : "Abstain", " (", (vt.abstain || []).length, ")"] })
                                ]
                              })
                            ]
                          }, vIdx))
                        }),
                        c.jsxs("div", {
                          className: "flex flex-wrap items-center justify-between gap-2 pt-1",
                          children: [
                            c.jsx("button", {
                              onClick: () => handleToggleAttendance(m.id, a.id, !(m.attendees || []).includes(a.id)),
                              className: "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs " + ((m.attendees || []).includes(a.id) ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm" : "bg-indigo-50 border-2 border-indigo-300 text-indigo-800 hover:bg-indigo-100"),
                              children: (m.attendees || []).includes(a.id) ? (isBn ? "✓ আমি উপস্থিত" : "✓ Present") : (isBn ? "+ উপস্থিতি দিন" : "+ Mark My Attendance")
                            }),
                            confirmDelMeet === m.id ? c.jsxs("span", {
                              className: "inline-flex items-center gap-1",
                              children: [
                                c.jsx("button", { type: "button", onClick: () => handleDeleteMeeting(m.id), className: "px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold cursor-pointer", children: isBn ? "মুছে ফেলুন?" : "Confirm Delete" }),
                                c.jsx("button", { type: "button", onClick: () => setConfirmDelMeet(null), className: "px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer", children: isBn ? "না" : "Cancel" })
                              ]
                            }) : c.jsx("button", {
                              type: "button",
                              onClick: () => setConfirmDelMeet(m.id),
                              className: "px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 text-[10px] font-bold cursor-pointer transition-colors",
                              children: isBn ? "🗑️ সভা মুছুন" : "🗑️ Delete"
                            })
                          ]
                        })
                      ]
                    }, m.id))
                  })
                ]
              })
            ]
          })
        ]
      }),

      // TAB 5: AUDIT LOGS
      activeSubTab === "audit" && c.jsxs("div", {
        className: "bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4",
        children: [
          c.jsxs("div", {
            className: "flex items-center justify-between border-b border-slate-100 pb-3",
            children: [
              c.jsxs("div", {
                children: [
                  c.jsx("h4", { className: "font-black text-base text-slate-800", children: isBn ? "প্রশাসনিক কার্যক্রমের অডিট হিস্টোরি" : "Administrative Activity Audit Logs" }),
                  c.jsx("p", { className: "text-xs text-slate-500", children: isBn ? "কে কখন কোন পরিবর্তন করেছেন তার স্বয়ংক্রিয় ডিজিটাল রেকর্ড।" : "Real-time tamper-evident records of all administrative actions." })
                ]
              }),
              c.jsxs("span", { className: "text-xs font-mono font-black text-slate-600 px-3 py-1 bg-slate-100 rounded-full", children: [logs.length, " Logs"] })
            ]
          }),
          logs.length === 0 ? c.jsx("p", { className: "text-xs text-slate-400 py-12 text-center", children: isBn ? "কোনো প্রশাসনিক কার্যক্রম রেকর্ড পাওয়া যায়নি।" : "No activity logs available." }) : c.jsx("div", {
            className: "overflow-y-auto max-h-[500px] divide-y divide-slate-100 pr-1",
            children: logs.map((l) => c.jsxs("div", {
              className: "py-3 flex items-start justify-between gap-4 text-xs",
              children: [
                c.jsxs("div", {
                  className: "space-y-1",
                  children: [
                    c.jsxs("div", {
                      className: "flex items-center gap-2",
                      children: [
                        c.jsx("span", { className: "px-2 py-0.5 rounded bg-slate-800 text-white font-mono text-[10px] font-black", children: l.action }),
                        c.jsx("span", { className: "font-bold text-slate-800", children: l.performedByName || l.performedBy })
                      ]
                    }),
                    c.jsx("div", { className: "text-slate-600 text-[11px]", children: l.details || "Administrative modification" })
                  ]
                }),
                c.jsx("div", {
                  className: "text-[10px] font-mono text-slate-400 shrink-0",
                  children: new Date(l.timestamp).toLocaleString(isBn ? "bn-BD" : "en-US")
                })
              ]
            }, l.id))
          })
        ]
      }),
      activeSubTab === "agni" && c.jsx(AgniSecurityPanel, { currentUser: a, lang: i }),
      editingMember && c.jsx(RegistrationEditModal, { member: editingMember, currentUser: a, lang: i, onClose: () => setEditingMember(null), onSaved: (u) => { setEditingMember(null); if (u.id === a.id) { if (onUpdateUser) onUpdateUser(u); else localStorage.setItem("sans_user", JSON.stringify(u)); } loadAll(); } })
    ]
  });
}


function RegistrationEditModal({ member: m, currentUser: cu, lang: l, onClose, onSaved }) {
  const isBn = l === "bn";
  const isAdmin = cu && (cu.role === "admin" || cu.role === "super_admin");
  const defaultPerm = "গ্রাম: সাদীনগর, ডাকঘর: শান্তিরহাট, থানা: ভূজপুর, উপজেলা: ফটিকছড়ি, জেলা: চট্টগ্রাম।";
  const presets = [
    { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60", label: "পুরুষ ১" },
    { url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60", label: "নারী ১" },
    { url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60", label: "পুরুষ ২" },
    { url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=60", label: "নারী ২" }
  ];
  const [name, setName] = M.useState(m.name || "");
  const [fatherName, setFatherName] = M.useState(m.fatherName || "");
  const [motherName, setMotherName] = M.useState(m.motherName || "");
  const [dateOfBirth, setDateOfBirth] = M.useState(m.dateOfBirth || "");
  const [bloodGroup, setBloodGroup] = M.useState(m.bloodGroup || "");
  const [gender, setGender] = M.useState(m.gender || "পুরুষ");
  const [education, setEducation] = M.useState(m.education || "");
  const [email, setEmail] = M.useState(m.email || "");
  const [emergencyContact, setEmergencyContact] = M.useState(m.emergencyContact || "");
  const [phone, setPhone] = M.useState(m.phone || "");
  const [whatsapp, setWhatsapp] = M.useState(m.whatsapp || m.phone || "");
  const [occupation, setOccupation] = M.useState(m.occupation || "");
  const [nidBirthCert, setNidBirthCert] = M.useState(m.nidBirthCert || "");
  const [district, setDistrict] = M.useState((m.district && m.district !== "চট্টগ্রাম" && m.district !== "Chattogram") ? m.district : "");
  const [permanentAddress, setPermanentAddress] = M.useState(m.permanentAddress || defaultPerm);
  const [avatarUrl, setAvatarUrl] = M.useState(m.avatarUrl || presets[0].url);
  const [cardType, setCardType] = M.useState(m.cardType || "normal");
  const [customDesignation, setCustomDesignation] = M.useState(m.customDesignation || "");
  const [saving, setSaving] = M.useState(!1);
  const [err, setErr] = M.useState("");
  M.useEffect(() => { const onEsc = e => { if (e.key === "Escape" && onClose) onClose(); }; window.addEventListener("keydown", onEsc); return () => window.removeEventListener("keydown", onEsc); }, [onClose]);

  const handlePhotoUpload = (e) => {
    const fileObj = e.target.files && e.target.files[0];
    if (!fileObj) return;
    if (fileObj.size > 5 * 1024 * 1024) {
      setErr(isBn ? "ছবির সাইজ ৫ মেগাবাইটের কম হতে হবে!" : "Image must be under 5MB!");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        const img = new Image();
        img.src = reader.result;
        img.onload = () => {
          const cvs = document.createElement("canvas");
          const targetW = 180;
          const scale = targetW / img.width;
          cvs.width = targetW;
          cvs.height = img.height * scale;
          const ctx = cvs.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, cvs.width, cvs.height);
            setAvatarUrl(cvs.toDataURL("image/jpeg", 0.78));
          } else {
            setAvatarUrl(reader.result);
          }
        };
      }
    };
    reader.readAsDataURL(fileObj);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErr(isBn ? "সদস্যের নাম ও মোবাইল নম্বর অবশ্যই দিতে হবে।" : "Name and phone number are required.");
      return;
    }
    setSaving(!0);
    setErr("");
    try {
      const payload = {
        targetMemberId: m.id,
        name: name.trim(),
        fatherName: fatherName.trim(),
        motherName: motherName.trim(),
        dateOfBirth: dateOfBirth.trim(),
        bloodGroup: bloodGroup.trim(),
        gender: gender.trim(),
        education: education.trim(),
        email: email.trim(),
        emergencyContact: emergencyContact.trim(),
        phone: phone.trim(),
        whatsapp: whatsapp.trim() || phone.trim(),
        occupation: occupation.trim(),
        nidBirthCert: nidBirthCert.trim(),
        district: district.trim(),
        permanentAddress: permanentAddress.trim(),
        avatarUrl,
        requesterId: (cu && cu.id) || m.id,
        requesterName: (cu && cu.name) || m.name
      };
      if (isAdmin && cu && cu.id !== m.id && customDesignation.trim()) {
        payload.customDesignation = customDesignation.trim();
        payload.cardType = cardType;
      } else if (isAdmin && cu && cu.id !== m.id) {
        payload.cardType = cardType;
      }
      const r = await fetch("/api/members/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const j = await r.json();
      if (!r.ok) {
        setErr(j.error || (isBn ? "তথ্য সংরক্ষণ করা যায়নি।" : "Failed to save changes."));
        return;
      }
      if (j.member && onSaved) onSaved(j.member);
    } catch {
      setErr(isBn ? "নেটওয়ার্ক ত্রুটি! অনুগ্রহ করে আবার চেষ্টা করুন।" : "Network error. Please retry.");
    } finally {
      setSaving(!1);
    }
  };

  return c.jsx("div", {
    onClick: e => { if (e.target === e.currentTarget && onClose) onClose(); },
    className: "fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto",
    children: c.jsxs("div", {
      className: "bg-white rounded-3xl border border-orange-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto",
      children: [
        c.jsxs("div", {
          className: "sticky top-0 z-10 bg-gradient-to-r from-red-700 via-orange-600 to-amber-600 text-white px-5 py-4 flex items-center justify-between rounded-t-3xl",
          children: [
            c.jsxs("div", {
              children: [
                c.jsx("h3", { className: "font-black text-base sm:text-lg", children: isBn ? "✏️ রেজিস্ট্রেশন ফরম ইডিট / তথ্য সংশোধন" : "✏️ Edit Registration Form" }),
                c.jsxs("p", { className: "text-[11px] text-amber-100 font-semibold", children: [m.name, " • ID: ", m.id] })
              ]
            }),
            c.jsx("button", {
              type: "button",
              onClick: onClose,
              title: isBn ? "বন্ধ করে ফিরে যান" : "Close",
              className: "h-9 w-9 shrink-0 rounded-full bg-white/25 hover:bg-rose-600 border-2 border-white/60 text-white flex items-center justify-center font-black text-sm shadow-sm cursor-pointer transition-all",
              children: "✕"
            })
          ]
        }),
        c.jsxs("form", {
          onSubmit: handleSubmit,
          className: "p-5 sm:p-6 space-y-4 text-left",
          children: [
            err && c.jsx("div", { className: "p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold", children: err }),
            c.jsxs("div", {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
              children: [
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "সদস্যের পূর্ণ নাম *" : "Full Name *" }),
                    c.jsx("input", { type: "text", required: !0, value: name, onChange: e => setName(e.target.value), className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "জন্ম তারিখ" : "Date of Birth" }),
                    c.jsx("input", { type: "date", value: dateOfBirth, onChange: e => setDateOfBirth(e.target.value), className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "পিতার নাম" : "Father's Name" }),
                    c.jsx("input", { type: "text", value: fatherName, onChange: e => setFatherName(e.target.value), placeholder: isBn ? "পিতার নাম লিখুন" : "Father's Name", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "মাতার নাম" : "Mother's Name" }),
                    c.jsx("input", { type: "text", value: motherName, onChange: e => setMotherName(e.target.value), placeholder: isBn ? "মাতার নাম লিখুন" : "Mother's Name", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "রক্তের গ্রুপ" : "Blood Group" }),
                    c.jsxs("select", {
                      value: bloodGroup,
                      onChange: e => setBloodGroup(e.target.value),
                      className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-rose-700 focus:outline-none focus:border-orange-500",
                      children: [
                        c.jsx("option", { value: "", children: isBn ? "নির্বাচন করুন..." : "Select..." }),
                        ["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(bg => c.jsx("option", { value: bg, children: bg }, bg)),
                        c.jsx("option", { value: "অজানা", children: isBn ? "জানা নেই" : "Unknown" })
                      ]
                    })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "লিঙ্গ (Gender)" : "Gender" }),
                    c.jsxs("select", {
                      value: gender,
                      onChange: e => setGender(e.target.value),
                      className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-orange-500",
                      children: [
                        c.jsx("option", { value: "পুরুষ", children: isBn ? "পুরুষ" : "Male" }),
                        c.jsx("option", { value: "মহিলা", children: isBn ? "মহিলা" : "Female" }),
                        c.jsx("option", { value: "অন্যান্য", children: isBn ? "অন্যান্য" : "Other" })
                      ]
                    })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "শিক্ষাগত যোগ্যতা / পড়াশোনা (ঐচ্ছিক)" : "Education (Optional)" }),
                    c.jsxs("select", {
                      value: education,
                      onChange: e => setEducation(e.target.value),
                      className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-orange-500",
                      children: [
                        c.jsx("option", { value: "", children: isBn ? "নির্বাচন করুন (ঐচ্ছিক / না দিলেও চলবে)" : "Select Education (Optional)" }),
                        education && !["প্রাথমিক (৫ম শ্রেণি পর্যন্ত)","অষ্টম শ্রেণি (JSC)","এসএসসি / সমমান (SSC)","এইচএসসি / সমমান (HSC)","ডিগ্রি / স্নাতক (Graduate)","স্নাতকোত্তর (Masters)","কারিগরি / ডিপ্লোমা (Diploma)","ধর্মীয় / অন্যান্য শিক্ষা","প্রযোজ্য নয়"].includes(education) && c.jsx("option", { value: education, children: education }, "custom-edu"),
                        ["প্রাথমিক (৫ম শ্রেণি পর্যন্ত)","অষ্টম শ্রেণি (JSC)","এসএসসি / সমমান (SSC)","এইচএসসি / সমমান (HSC)","ডিগ্রি / স্নাতক (Graduate)","স্নাতকোত্তর (Masters)","কারিগরি / ডিপ্লোমা (Diploma)","ধর্মীয় / অন্যান্য শিক্ষা","প্রযোজ্য নয়"].map(ed => c.jsx("option", { value: ed, children: ed }, ed))
                      ]
                    })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "জরুরি যোগাযোগ নম্বর" : "Emergency Contact" }),
                    c.jsx(SabsPhoneField, { value: emergencyContact, onChange: setEmergencyContact, required: !1, placeholder: isBn ? "অভিভাবকের মোবাইল" : "Emergency phone", compact: !0, isBn })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "ইমেইল" : "Email" }),
                    c.jsx("input", { type: "email", value: email, onChange: e => setEmail(e.target.value), placeholder: "example@mail.com", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "মোবাইল নম্বর *" : "Phone Number *" }),
                    c.jsx(SabsPhoneField, { value: phone, onChange: setPhone, required: !0, compact: !0, isBn })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "হোয়াটসঅ্যাপ (WhatsApp)" : "WhatsApp Number" }),
                    c.jsx(SabsPhoneField, { value: whatsapp, onChange: setWhatsapp, required: !1, compact: !0, isBn })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "পেশা ও জীবিকা" : "Occupation" }),
                    c.jsx("input", { type: "text", list: "sabs-occ-list", value: occupation, onChange: e => setOccupation(e.target.value), placeholder: isBn ? "যেমন: ছাত্র, চাকরিজীবি, ব্যবসায়ী" : "Occupation", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" }),
                    c.jsxs("datalist", {
                      id: "sabs-occ-list",
                      children: [
                        c.jsx("option", { value: "ছাত্র" }),
                        c.jsx("option", { value: "চাকরিজীবি" }),
                        c.jsx("option", { value: "ব্যবসায়ী" }),
                        c.jsx("option", { value: "কৃষি / অন্যান্য" }),
                        c.jsx("option", { value: "বেকার" })
                      ]
                    })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন" : "NID / Birth Cert No" }),
                    c.jsx("input", { type: "text", value: nidBirthCert, onChange: e => setNidBirthCert(e.target.value), placeholder: isBn ? "NID / জন্ম নিবন্ধন নম্বর" : "NID / Birth Cert", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                })
              ]
            }),
            c.jsxs("div", {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
              children: [
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "বর্তমান ঠিকানা (দেশ ও শহর)" : "Present Address (City / Country)" }),
                    c.jsx("input", { type: "text", value: district, onChange: e => setDistrict(e.target.value), placeholder: isBn ? "যেমন: রিয়াদ, সৌদি আরব / চট্টগ্রাম" : "e.g. Riyadh, Saudi Arabia / Chattogram", className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase mb-1", children: isBn ? "স্থায়ী ঠিকানা" : "Permanent Address" }),
                    c.jsx("input", { type: "text", value: permanentAddress, onChange: e => setPermanentAddress(e.target.value), className: "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-orange-500" })
                  ]
                })
              ]
            }),
            (isAdmin && cu && cu.id !== m.id) && c.jsxs("div", {
              className: "p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-3",
              children: [
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-amber-900 uppercase mb-1", children: isBn ? "নিবন্ধিত পদবি (অ্যাডমিন সংশোধন)" : "Designation (Admin)" }),
                    c.jsxs("select", {
                      value: customDesignation,
                      onChange: e => {
                        const val = e.target.value;
                        setCustomDesignation(val);
                        const spec = ["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"];
                        const exec = ["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"];
                        if (spec.includes(val)) setCardType("gold");
                        else if (exec.includes(val)) setCardType("silver");
                        else if (val) setCardType("normal");
                      },
                      className: "w-full px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-orange-500",
                      children: [
                        c.jsx("option", { value: "", children: isBn ? "-- অপরিবর্তিত রাখুন --" : "-- Keep Current --" }),
                        c.jsx("optgroup", {
                          label: isBn ? "কার্যকরী পরিষদের পদ" : "Executive Committee",
                          children: ["সভাপতি","সহ-সভাপতি","সাধারণ সম্পাদক","সহ-সাধারণ সম্পাদক","সাংগঠনিক সম্পাদক","সহ-সাংগঠনিক সম্পাদক","অর্থ সম্পাদক","সহ-অর্থ সম্পাদক","দপ্তর সম্পাদক","প্রচার সম্পাদক","ধর্ম ও সাংস্কৃতিক সম্পাদক","সমাজকল্যাণ সম্পাদক","ক্রীড়া সম্পাদক","তথ্য ও প্রযুক্তি সম্পাদক","কার্যকরী সদস্য"].map(r => c.jsx("option", { value: r, children: r }, r))
                        }),
                        c.jsx("optgroup", {
                          label: isBn ? "বিশেষ পরিষদের পদ" : "Special Council",
                          children: ["প্রধান নীতি নিয়ন্ত্রক","প্রধান সমন্বয়ক","ধর্ম ও ঐতিহ্য রক্ষক","মহা নীতিনির্ধারক","প্রধান অভিভাবক"].map(r => c.jsx("option", { value: r, children: r }, r))
                        }),
                        c.jsx("optgroup", {
                          label: isBn ? "সাধারণ সদস্য" : "General",
                          children: ["সাধারণ সদস্য (General)","ছাত্র সদস্য (Student)"].map(r => c.jsx("option", { value: r, children: r }, r))
                        })
                      ]
                    })
                  ]
                }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", { className: "block text-[11px] font-black text-amber-900 uppercase mb-1", children: isBn ? "কার্ডের ধরন" : "Card Tier" }),
                    c.jsxs("select", {
                      value: cardType,
                      onChange: e => setCardType(e.target.value),
                      className: "w-full px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-orange-500",
                      children: [
                        c.jsx("option", { value: "normal", children: isBn ? "সাধারণ অগ্নিবীর কার্ড (Normal)" : "Normal Card" }),
                        c.jsx("option", { value: "silver", children: isBn ? "সিলভার কার্ড (কার্যকরী কমিটি)" : "Silver Card" }),
                        c.jsx("option", { value: "gold", children: isBn ? "গোল্ডেন কার্ড (বিশেষ পরিষদ)" : "Golden Card" }),
                        c.jsx("option", { value: "none", children: isBn ? "কোনো কার্ড নেই (None)" : "No Card" })
                      ]
                    })
                  ]
                })
              ]
            }),
            c.jsxs("div", {
              className: "p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5",
              children: [
                c.jsx("label", { className: "block text-[11px] font-black text-slate-500 uppercase", children: isBn ? "📷 সদস্যের ছবি পরিবর্তন (আইডি কার্ড ও রেজিস্ট্রেশন PDF-এর জন্য)" : "📷 Change Member Photo" }),
                c.jsxs("div", {
                  className: "flex flex-wrap items-center gap-3",
                  children: [
                    c.jsx("img", { src: avatarUrl, alt: name, className: "h-14 w-14 rounded-xl object-cover border-2 border-orange-500 shadow-xs shrink-0" }),
                    c.jsxs("label", {
                      className: "px-3.5 py-2 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-800 text-xs font-bold cursor-pointer transition-colors",
                      children: [
                        isBn ? "📁 গ্যালারি থেকে ছবি তুলুন / আপলোড করুন" : "📁 Upload New Photo",
                        c.jsx("input", { type: "file", accept: "image/*", onChange: handlePhotoUpload, className: "hidden" })
                      ]
                    }),
                    presets.map((pr, idx) => c.jsx("button", {
                      type: "button",
                      onClick: () => setAvatarUrl(pr.url),
                      className: "h-10 w-10 rounded-full overflow-hidden border-2 cursor-pointer " + (avatarUrl === pr.url ? "border-orange-600 ring-2 ring-orange-200" : "border-slate-200"),
                      children: c.jsx("img", { src: pr.url, alt: pr.label, className: "h-full w-full object-cover" })
                    }, idx))
                  ]
                })
              ]
            }),
            c.jsxs("div", {
              className: "flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-2 border-t border-slate-100",
              children: [
                c.jsx("button", {
                  type: "button",
                  onClick: onClose,
                  className: "w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 hover:bg-slate-200 font-bold text-xs cursor-pointer",
                  children: isBn ? "বাতিল করুন" : "Cancel"
                }),
                c.jsx("button", {
                  type: "submit",
                  disabled: saving,
                  className: "w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-black text-xs shadow-md cursor-pointer disabled:opacity-50",
                  children: saving ? (isBn ? "সংরক্ষণ হচ্ছে..." : "Saving...") : (isBn ? "✅ সংশোধিত তথ্য সংরক্ষণ করুন" : "✅ Save Corrected Details")
                })
              ]
            })
          ]
        })
      ]
    })
  });
}
function sabsEscapeHtml(val) {
  return String(val == null ? "" : val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function sabsSafeFilename(val) {
  const clean = String(val || "member").replace(/[^A-Za-z0-9_-]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "").slice(0, 40);
  return clean || "member";
}
function sabsSafeImgSrc(raw, fallback) {
  const fb = fallback || "";
  if (typeof raw !== "string") return fb;
  const s = raw.trim();
  if (!s) return fb;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
  if (/^\/assets\/[A-Za-z0-9/_.-]+$/.test(s) && s.indexOf("..") === -1) return s;
  try {
    const u = new URL(s);
    if (u.protocol === "https:") return u.href;
  } catch (_) {}
  return fb;
}
function sabsMakeFallbackAvatarDataUrl(label) {
  try {
    const cv = document.createElement("canvas");
    cv.width = 240;
    cv.height = 300;
    const ctx = cv.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 240, 300);
    grad.addColorStop(0, "#fef2f2");
    grad.addColorStop(1, "#fef3c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 240, 300);
    ctx.fillStyle = "#991b1b";
    ctx.beginPath();
    ctx.arc(120, 108, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(120, 232, 76, 62, 0, Math.PI, 0, false);
    ctx.fill();
    ctx.fillStyle = "#fef3c7";
    ctx.font = "700 28px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const ch = String(label || "S").trim().charAt(0).toUpperCase() || "S";
    ctx.fillText(ch, 120, 110);
    return cv.toDataURL("image/png");
  } catch (_) {
    return "";
  }
}
function sabsFormatSafeDate(raw, fallback) {
  if (!raw) return fallback;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return fallback;
  try { return d.toLocaleDateString("bn-BD"); } catch (_) { return fallback; }
}
function sabsBuildMultiPagePdfFromJpegs(items, landscape) {
  const pageW = landscape ? 841.89 : 595.28;
  const pageH = landscape ? 595.28 : 841.89;
  const enc = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const pushBytes = bytes => { chunks.push(bytes); offset += bytes.length; };
  const pushStr = str => pushBytes(enc.encode(str));
  pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const offsets = [0];
  const startObj = id => { offsets[id] = offset; pushStr(id + " 0 obj\n"); };
  const endObj = () => pushStr("\nendobj\n");
  const pageIds = [];
  let nextId = 3;
  const records = items.map(() => {
    const pageId = nextId++;
    const contentId = nextId++;
    const imgId = nextId++;
    pageIds.push(pageId);
    return { pageId, contentId, imgId };
  });
  startObj(1); pushStr("<< /Type /Catalog /Pages 2 0 R >>"); endObj();
  startObj(2); pushStr("<< /Type /Pages /Kids [" + pageIds.map(id => id + " 0 R").join(" ") + "] /Count " + pageIds.length + " >>"); endObj();
  items.forEach((item, idx) => {
    const rec = records[idx];
    const iw = Math.max(1, Number(item.width) || pageW);
    const ih = Math.max(1, Number(item.height) || pageH);
    const scale = Math.min(pageW / iw, pageH / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;
    const drawCmds = "1 1 1 rg 0 0 " + pageW.toFixed(2) + " " + pageH.toFixed(2) + " re f\nq " + drawW.toFixed(2) + " 0 0 " + drawH.toFixed(2) + " " + x.toFixed(2) + " " + y.toFixed(2) + " cm /Im0 Do Q\n";
    startObj(rec.pageId);
    pushStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pageW.toFixed(2) + " " + pageH.toFixed(2) + "] /Resources << /XObject << /Im0 " + rec.imgId + " 0 R >> >> /Contents " + rec.contentId + " 0 R >>");
    endObj();
    startObj(rec.contentId);
    pushStr("<< /Length " + drawCmds.length + " >>\nstream\n" + drawCmds + "endstream");
    endObj();
    const bin = atob(item.base64);
    const imgBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) imgBytes[i] = bin.charCodeAt(i);
    startObj(rec.imgId);
    pushStr("<< /Type /XObject /Subtype /Image /Width " + item.width + " /Height " + item.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + imgBytes.length + " >>\nstream\n");
    pushBytes(imgBytes);
    pushStr("\nendstream");
    endObj();
  });
  const xrefStart = offset;
  const totalObjs = nextId;
  pushStr("xref\n0 " + totalObjs + "\n");
  pushStr("0000000000 65535 f \n");
  for (let i = 1; i < totalObjs; i++) {
    pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
  }
  pushStr("trailer\n<< /Size " + totalObjs + " /Root 1 0 R >>\nstartxref\n" + xrefStart + "\n%%EOF");
  return new Blob(chunks, { type: "application/pdf" });
}
function sabsTriggerBlobDownload(blob, filename) {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 20000);
}
async function sabsLoadSafeImageDataUrl(rawUrl, fallbackUrl) {
  const safeUrl = sabsSafeImgSrc(rawUrl, "");
  if (safeUrl && safeUrl.startsWith("data:image/")) return safeUrl;
  const candidates = [];
  if (safeUrl) candidates.push(safeUrl);
  if (fallbackUrl && fallbackUrl !== safeUrl) candidates.push(fallbackUrl);
  for (const cand of candidates) {
    try {
      const target = cand.startsWith("http") && !cand.startsWith(window.location.origin)
        ? "/api/proxy-asset?url=" + encodeURIComponent(cand)
        : cand;
      const ctrl = new AbortController();
      const tm = setTimeout(() => ctrl.abort(), 5000);
      try {
        const res = await fetch(target, { signal: ctrl.signal });
        if (!res.ok) continue;
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (!/^image\/(png|jpeg|jpg|webp|gif)/.test(ct)) continue;
        const blob = await res.blob();
        if (blob.size > 4 * 1024 * 1024) continue;
        const dataUrl = await sabsBlobToDataUrl(blob);
        if (typeof dataUrl === "string" && /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(dataUrl)) {
          return dataUrl;
        }
      } finally {
        clearTimeout(tm);
      }
    } catch (_) {}
  }
  return "";
}
function sabsBuildRegistrationFormHtml(m, logoSrc, photoSrc, inlineOnly) {
  const e = sabsEscapeHtml;
  const orgNameBn = "সাদীনগর অগ্নি বীর সংঘ";
  const orgNameEn = "SADINAGAR AGNI BIR SANGHA";
  const orgAddress = "সাদীনগর, শান্তিরহাট, ভূজপুর, ফটিকছড়ি, চট্টগ্রাম, বাংলাদেশ। স্থাপিত: ২০২২";
  const motto = "“ধর্ম রক্ষা করো, ধর্ম তোমাকে রক্ষা করবে — অহিংসা, সেবা ও ভ্রাতৃত্বের জয় হোক”";
  const regDate = sabsFormatSafeDate(m.joinedAt || m.createdAt, "২০২৬");
  const printDate = sabsFormatSafeDate(new Date().toISOString(), "২০২৬");
  const safeId = e(m.id || "—");
  const safeName = e(m.name || "—");
  const safeFather = e(m.fatherName || "—");
  const safeMother = e(m.motherName || "—");
  const safeDob = e(m.dateOfBirth || "—");
  const safeGender = e(m.gender || "পুরুষ");
  const safeBlood = e(m.bloodGroup || "—");
  const safeOccupation = e(m.occupation || "ধর্মসেবক / কর্মী");
  const safeEdu = m.education ? " (" + e(m.education) + ")" : "";
  const safeNid = e(m.nidBirthCert || "সংরক্ষিত");
  const safePhone = e(m.phone || "—");
  const safeWhatsapp = e(m.whatsapp || m.phone || "—");
  const safeEmergency = e(m.emergencyContact || "—");
  const safeEmail = e(m.email || "—");
  const safeDistrict = e((m.district && m.district !== "চট্টগ্রাম" && m.district !== "Chattogram") ? m.district : "—");
  const safeAddress = e(m.permanentAddress || "গ্রাম: সাদীনগর, ডাকঘর: শান্তিরহাট, থানা: ভূজপুর, উপজেলা: ফটিকছড়ি, জেলা: চট্টগ্রাম।");
  const safeDesig = e(m.customDesignation || m.committeePosition || (m.role === "super_admin" ? "প্রধান পরিচালক (Super Admin)" : (m.role === "admin" ? "পরিচালক (Admin)" : "সাধারণ সদস্য")));
  const safeTier = m.cardType === "gold" ? "⚜️ গোল্ডেন কার্ড (স্বর্ণ পর্ষদ)" : (m.cardType === "silver" ? "🛡️ সিলভার কার্ড (কার্যকরী কমিটি)" : "⚔️ সাধারণ অগ্নিবীর কার্ড");
  const safeCommitteeFull = m.committeeType === "special_council_5" ? "৫ সদস্যের বিশেষ নীতি-নির্ধারণী পর্ষদ" : (m.committeeType === "executive_11" ? "১১ দলীয় কার্যকরী পরিষদ" : "সাধারণ সনাতনী কর্মী");
  const safeCommitteeShort = m.committeeType === "special_council_5" ? "বিশেষ পরিষদ (৫ সদস্য)" : (m.committeeType === "executive_11" ? "কার্যকরী কমিটি (১১ সদস্য)" : "সাধারণ কার্যপর্ষদ");
  const safeApprovedBy = e(m.approvedBy || "প্রধান পরিচালক (Super Admin)");
  const safeStatusText = m.status === "pending" ? "অনুমোদনের অপেক্ষায় (Pending)" : (m.status === "inactive" ? "নিষ্ক্রিয় (Inactive)" : "সক্রিয় ও অনুমোদিত (Active Verified)");
  const safeStatusColor = m.status === "pending" ? "#b45309" : (m.status === "inactive" ? "#dc2626" : "#15803d");
  const safeLogo = sabsSafeImgSrc(logoSrc, "/assets/aistudio/sabs-logo-transparent.png");
  const safePhoto = sabsSafeImgSrc(photoSrc, "");
  const photoHtml = safePhoto
    ? `<img src="${e(safePhoto)}" class="photo-box" alt="Member Photo">`
    : `<div class="photo-box" style="display:flex;align-items:center;justify-content:center;color:#991b1b;font-weight:800;font-size:12px;">সদস্য ছবি</div>`;
  const logoImgTag = (cls, alt) => safeLogo ? `<img src="${e(safeLogo)}" class="${cls}" alt="${alt}">` : "";
  const watermarkTag = safeLogo ? `<img src="${e(safeLogo)}" class="watermark-img" alt="">` : "";
  const fontLinks = inlineOnly ? "" : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet">`;
  const css = `
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; padding: 12px 0; background-color: #f1f5f9; font-family: 'Hind Siliguri', 'Noto Sans Bengali', 'SolaimanLipi', -apple-system, sans-serif; color: #0f172a; }
    .page-wrapper { width: 210mm; min-height: 297mm; max-height: 297mm; height: 297mm; margin: 14px auto; background: #ffffff; padding: 14mm 16mm; position: relative; box-shadow: 0 8px 24px rgba(0,0,0,0.1); page-break-after: always; page-break-inside: avoid; overflow: hidden; border: 1px solid #e2e8f0; }
    .page-wrapper:last-child { page-break-after: auto; }
    .border-frame { position: absolute; top: 7mm; left: 7mm; right: 7mm; bottom: 7mm; border: 2.5px solid #991b1b; pointer-events: none; z-index: 1; }
    .border-inner { position: absolute; top: 8.5mm; left: 8.5mm; right: 8.5mm; bottom: 8.5mm; border: 1px dashed #d97706; pointer-events: none; z-index: 1; }
    .corner { position: absolute; width: 14mm; height: 14mm; border-color: #d97706; border-style: solid; pointer-events: none; z-index: 2; }
    .corner-tl { top: 9mm; left: 9mm; border-width: 2.5px 0 0 2.5px; }
    .corner-tr { top: 9mm; right: 9mm; border-width: 2.5px 2.5px 0 0; }
    .corner-bl { bottom: 9mm; left: 9mm; border-width: 0 0 2.5px 2.5px; }
    .corner-br { bottom: 9mm; right: 9mm; border-width: 0 2.5px 2.5px 0; }
    .watermark-img { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 110mm; height: 110mm; object-fit: contain; opacity: 0.065; pointer-events: none; z-index: 0; }
    .content-area { position: relative; z-index: 3; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
    .doc-header { text-align: center; border-bottom: 2px solid #b91c1c; padding-bottom: 8px; margin-bottom: 10px; position: relative; }
    .logo-img-main { width: auto; height: 84px; max-width: 110px; object-fit: contain; margin: 0 auto 6px auto; display: block; background: transparent; }
    .org-title-bn { font-size: 24px; font-weight: 800; color: #881337; margin: 0; line-height: 1.25; }
    .org-title-en { font-family: 'Cinzel', serif; font-size: 13px; font-weight: 700; color: #9a3412; letter-spacing: 2px; margin: 2px 0 0 0; }
    .org-address { font-size: 11px; color: #475569; margin: 3px 0 0 0; font-weight: 500; }
    .org-motto { font-size: 10.5px; font-weight: 600; color: #b45309; background: #fef3c7; border: 1px solid #fde68a; display: inline-block; padding: 3px 14px; border-radius: 12px; margin-top: 5px; }
    .badge-bar { display: flex; justify-content: space-between; align-items: center; background: linear-gradient(90deg, #991b1b 0%, #b91c1c 50%, #991b1b 100%); color: #ffffff; padding: 6px 14px; border-radius: 6px; margin-bottom: 10px; gap: 8px; }
    .badge-bar .doc-title { font-size: 12.5px; font-weight: 800; }
    .badge-bar .doc-ref { font-size: 11px; font-family: monospace; font-weight: 700; color: #fef08a; white-space: nowrap; }
    .section-title { font-size: 11.5px; font-weight: 800; color: #881337; border-left: 4px solid #b91c1c; margin: 7px 0 5px 0; display: flex; justify-content: space-between; align-items: center; background: #fef2f2; padding: 4px 8px; border-radius: 0 6px 6px 0; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 10.5px; margin-bottom: 5px; }
    .data-table td { padding: 4px 7px; border: 1px solid #e2e8f0; vertical-align: middle; line-height: 1.4; }
    .data-table .label-cell { background-color: #f8fafc; font-weight: 700; color: #475569; width: 25%; }
    .data-table .val-cell { color: #0f172a; font-weight: 600; word-break: break-word; }
    .photo-box { width: 32mm; height: 40mm; border: 2px solid #b91c1c; border-radius: 6px; padding: 2px; background: #ffffff; object-fit: cover; display: block; }
    .p2-header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #b91c1c; padding-bottom: 6px; margin-bottom: 12px; gap: 10px; }
    .p2-header-left { display: flex; align-items: center; gap: 10px; }
    .p2-logo { width: auto; height: 50px; max-width: 64px; object-fit: contain; background: transparent; }
    .p2-header-title { font-size: 16px; font-weight: 800; color: #881337; margin: 0; }
    .p2-header-sub { font-size: 10px; color: #64748b; margin: 1px 0 0 0; }
    .pledge-list { list-style-type: none; padding: 0; margin: 0; font-size: 10.5px; line-height: 1.55; color: #334155; }
    .pledge-list li { margin-bottom: 6px; padding-left: 20px; position: relative; }
    .pledge-list li::before { content: '🔱'; position: absolute; left: 0; top: 0; font-size: 11px; }
    .declaration-box { background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 6px; padding: 10px 12px; font-size: 10.5px; line-height: 1.5; color: #92400e; margin: 6px 0; }
    .signature-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; text-align: center; margin-top: 12px; padding-top: 8px; }
    .sig-box { border-top: 1.5px dashed #94a3b8; padding-top: 6px; }
    .sig-img { height: 32px; display: flex; align-items: flex-end; justify-content: center; font-family: 'Cinzel', serif; font-style: italic; font-weight: 700; color: #1e3a8a; font-size: 14px; margin-bottom: 4px; }
    .sig-label { font-size: 10.5px; font-weight: 700; color: #334155; }
    .sig-sub { font-size: 9px; color: #64748b; }
    .seal-circle { width: 72px; height: 72px; border: 2px dashed #b91c1c; border-radius: 50%; margin: 0 auto 4px auto; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 8px; font-weight: 700; color: #b91c1c; text-transform: uppercase; opacity: 0.85; }
    .doc-footer { border-top: 1px solid #cbd5e1; padding-top: 6px; display: flex; justify-content: space-between; align-items: center; font-size: 9px; color: #64748b; gap: 8px; }
    .security-note { font-size: 8px; color: #991b1b; font-weight: 700; text-align: center; margin-top: 2px; }
    @media print {
      body { padding: 0 !important; background: #ffffff !important; }
      .page-wrapper { margin: 0 !important; box-shadow: none !important; border: none !important; width: 210mm !important; height: 297mm !important; min-height: 297mm !important; max-height: 297mm !important; }
    }
  `;
  return `<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: https:; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: https://fonts.gstatic.com; script-src 'none'; base-uri 'none'; form-action 'none';"><title>${e(orgNameEn)} - Membership Registration Form (${safeId})</title>${fontLinks}<style>${css}</style></head><body>
  <div class="page-wrapper" data-sabs-page="1">
    <div class="border-frame"></div>
    <div class="border-inner"></div>
    <div class="corner corner-tl"></div>
    <div class="corner corner-tr"></div>
    <div class="corner corner-bl"></div>
    <div class="corner corner-br"></div>
    ${watermarkTag}
    <div class="content-area">
      <div class="doc-header">
        ${logoImgTag("logo-img-main", "SABS Official Logo")}
        <h1 class="org-title-bn">${e(orgNameBn)}</h1>
        <div class="org-title-en">${e(orgNameEn)}</div>
        <p class="org-address">${e(orgAddress)}</p>
        <div class="org-motto">${e(motto)}</div>
      </div>
      <div class="badge-bar">
        <div class="doc-title">📋 সনাতনী সদস্যপদ নিবন্ধন আবেদন ও রেকর্ড ফরম</div>
        <div class="doc-ref">সদস্য আইডি: ${safeId}</div>
      </div>
      <div style="display:flex;gap:14px;align-items:flex-start;margin-bottom:6px;">
        <div style="flex:1;min-width:0;">
          <div class="section-title">
            <span>১. ব্যক্তিগত তথ্যাবলি (Personal Information)</span>
            <span style="font-size:10px;color:#991b1b;">নিবন্ধন: ${e(regDate)}</span>
          </div>
          <table class="data-table">
            <tr><td class="label-cell">সদস্যের পূর্ণ নাম:</td><td class="val-cell" style="font-size:12.5px;color:#881337;">${safeName}</td></tr>
            <tr><td class="label-cell">পিতা ও মাতার নাম:</td><td class="val-cell">পিতা: ${safeFather} &nbsp;|&nbsp; মাতা: ${safeMother}</td></tr>
            <tr><td class="label-cell">জন্ম তারিখ ও রক্তের গ্রুপ:</td><td class="val-cell">${safeDob} &nbsp;|&nbsp; লিঙ্গ: ${safeGender} &nbsp;|&nbsp; রক্ত: <strong style="color:#b91c1c;">${safeBlood}</strong></td></tr>
            <tr><td class="label-cell">পেশা ও শিক্ষাগত যোগ্যতা:</td><td class="val-cell">${safeOccupation}${safeEdu}</td></tr>
            <tr><td class="label-cell">জাতীয় পরিচয় / জন্ম নিবন্ধন:</td><td class="val-cell" style="font-family:monospace;">${safeNid}</td></tr>
          </table>
        </div>
        <div style="text-align:center;flex-shrink:0;">
          ${photoHtml}
          <div style="font-size:9px;color:#64748b;font-weight:700;margin-top:2px;">সত্যায়িত ছবি</div>
        </div>
      </div>
      <div>
        <div class="section-title">২. যোগাযোগ ও ডিজিটাল প্রোফাইল (Contact Details)</div>
        <table class="data-table">
          <tr>
            <td class="label-cell">মোবাইল নম্বর:</td><td class="val-cell" style="font-family:monospace;font-size:11px;">${safePhone}</td>
            <td class="label-cell">হোয়াটসঅ্যাপ:</td><td class="val-cell" style="font-family:monospace;font-size:11px;">${safeWhatsapp}</td>
          </tr>
          <tr>
            <td class="label-cell">জরুরি যোগাযোগ:</td><td class="val-cell" style="font-family:monospace;">${safeEmergency}</td>
            <td class="label-cell">ইমেইল (Email):</td><td class="val-cell">${safeEmail}</td>
          </tr>
          <tr><td class="label-cell">বর্তমান ঠিকানা:</td><td class="val-cell" colspan="3">${safeDistrict}</td></tr>
          <tr><td class="label-cell">স্থায়ী ঠিকানা:</td><td class="val-cell" colspan="3">${safeAddress}</td></tr>
        </table>
      </div>
      <div>
        <div class="section-title">৩. সাংগঠনিক অবস্থান ও কার্ড বিবরণ (Organizational Category)</div>
        <table class="data-table">
          <tr>
            <td class="label-cell">নিবন্ধিত পদবি:</td><td class="val-cell" style="color:#b45309;font-weight:800;">${safeDesig}</td>
            <td class="label-cell">কার্ড স্তর (Tier):</td><td class="val-cell" style="font-weight:800;">${safeTier}</td>
          </tr>
          <tr>
            <td class="label-cell">সদস্যপদের ধরন:</td><td class="val-cell">${safeCommitteeFull}</td>
            <td class="label-cell">অ্যাকাউন্ট স্ট্যাটাস:</td><td class="val-cell" style="color:${safeStatusColor};font-weight:800;">${safeStatusText}</td>
          </tr>
        </table>
      </div>
      <div>
        <div class="section-title">৪. মাসিক চাঁদা ও ধর্মীয় কল্যাণ অঙ্গীকার (Financial Commitment)</div>
        <div class="declaration-box">আমি অঙ্গীকার করিতেছি যে, সাদীনগর অগ্নি বীর সংঘের বার্ষিক শ্রী শ্রী শারদীয় দুর্গোৎসব, শ্রী শিব পূজা, কালী পূজা ও সমাজকল্যাণ তহবিল সুচারুরূপে পরিচালনার জন্য প্রতিমাসে নিয়মিত শ্রদ্ধার চাঁদা প্রদান করিব এবং সংঘের আর্থিক শৃঙ্খলা বজায় রাখিব।</div>
      </div>
      <div>
        <div class="doc-footer">
          <div>পৃষ্ঠা নং: ১ / ২ (নিবন্ধন ও জীবনবৃত্তান্ত)</div>
          <div>Sadinagar Agni Bir Sangha • Official Member Record</div>
          <div>যাচাই কোড: SABS-${safeId}-REG</div>
        </div>
        <div class="security-note">🔥 অগ্নি সিকুরিটি (AGNI) দ্বারা যাচাইকৃত ও সংরক্ষিত নথি</div>
      </div>
    </div>
  </div>
  <div class="page-wrapper" data-sabs-page="2">
    <div class="border-frame"></div>
    <div class="border-inner"></div>
    <div class="corner corner-tl"></div>
    <div class="corner corner-tr"></div>
    <div class="corner corner-bl"></div>
    <div class="corner corner-br"></div>
    ${watermarkTag}
    <div class="content-area">
      <div class="p2-header">
        <div class="p2-header-left">
          ${logoImgTag("p2-logo", "SABS Emblem")}
          <div>
            <h2 class="p2-header-title">${e(orgNameBn)}</h2>
            <div class="p2-header-sub">${e(orgNameEn)} • অফিশিয়াল প্রশাসন ও ভেরিফিকেশন নথি</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;font-weight:800;color:#991b1b;">নথি ক্রমিক: SABS/${safeId}/2026</div>
          <div style="font-size:9px;color:#64748b;">ফটিকছড়ি, চট্টগ্রাম</div>
        </div>
      </div>
      <div class="badge-bar" style="background:linear-gradient(90deg, #1e293b 0%, #334155 100%);">
        <div class="doc-title">📜 সদস্যপদ শপথনামা ও প্রশাসনিক স্বীকৃতি সনদ</div>
        <div class="doc-ref">সদস্য: ${safeName} (${safeId})</div>
      </div>
      <div>
        <div class="section-title">৫. সংঘের ধর্মসংহিতা ও নৈতিক শৃঙ্খলা বিধিমালা (Code of Ethics)</div>
        <ul class="pledge-list">
          <li><strong>সনাতন ঐতিহ্য রক্ষা:</strong> সনাতন বৈদিক সংস্কৃতির ঐতিহ্য, অহিংসা, দেবালয় পবিত্রতা ও নৈতিক মর্যাদা সর্বাবস্থায় সমুন্নত রাখিব।</li>
          <li><strong>নিঃস্বার্থ সেবা ও চাঁদা:</strong> সংঘের সকল সামাজিক সেবামূলক উদ্যোগে সশরীরে অংশ গ্রহণ করিব এবং কল্যাণ তহবিলে মাসিক নির্ধারিত চাঁদা নিয়মিত প্রদান করিব।</li>
          <li><strong>সততা ও পবিত্রতা:</strong> সকল অসৎ ও অনৈতিক কর্ম পরিহার করিব এবং বিপন্ন ও অসহায় মানব-প্রাণীদের সেবায় নিজেকে নিয়োজিত রাখিব।</li>
          <li><strong>শৃঙ্খলা ও ভ্রাতৃত্ববোধ:</strong> সংঘের পরিচালকমণ্ডলী ও জ্যেষ্ঠ সদস্যদের সিদ্ধান্তকে শ্রদ্ধা জানাইব এবং সাম্প্রদায়িক সম্প্রীতি অক্ষুণ্ন রাখিব।</li>
          <li><strong>গোপনীয়তা ও সম্মান:</strong> সংঘের অভ্যন্তরীণ সিদ্ধান্ত ও সম্মানের পরিপন্থী কোনো কর্মকাণ্ডে কখনোই লিপ্ত হইব না।</li>
        </ul>
      </div>
      <div>
        <div class="section-title">৬. সদস্যের চূড়ান্ত অঙ্গীকারনামা (Applicant's Undertaking)</div>
        <div class="declaration-box" style="background:#f8fafc;border-color:#cbd5e1;color:#334155;">আমি সজ্ঞানে ঘোষণা করিতেছি যে, এই আবেদনপত্রে প্রদত্ত সকল তথ্য সম্পূর্ণ সত্য ও সঠিক। আমি স্বেচ্ছায় সাদীনগর অগ্নি বীর সংঘের আজীবন অনুগত কর্মী হিসেবে সংঘের নীতি ও সিদ্ধান্ত অবনত মস্তকে মানিয়া চলিব। কোনো সময়ে সংঘের শৃঙ্খলা পরিপন্থী কাজ করিলে কর্তৃপক্ষ আমার সদস্যপদ ও কার্ড বাতিলের পূর্ণ ক্ষমতা সংরক্ষণ করিবে।</div>
      </div>
      <div>
        <div class="section-title">৭. কেন্দ্রীয় দাপ্তরিক যাচাইকরণ তথ্য (Administrative Verification)</div>
        <table class="data-table">
          <tr>
            <td class="label-cell">যাচাইকারী কর্মকর্তা:</td><td class="val-cell">${safeApprovedBy}</td>
            <td class="label-cell">যাচাইকরণের তারিখ:</td><td class="val-cell">${e(regDate)}</td>
          </tr>
          <tr>
            <td class="label-cell">কার্যকরী পরিষদ অন্তর্ভুক্তি:</td><td class="val-cell">${safeCommitteeShort}</td>
            <td class="label-cell">ডিজিটাল ভেরিফিকেশন:</td><td class="val-cell" style="color:#15803d;font-weight:800;">✓ শতভাগ ভেরিফাইড ডাটাবেজ রেকর্ড</td>
          </tr>
        </table>
      </div>
      <div style="margin-top:10px;">
        <div class="signature-grid">
          <div class="sig-box">
            <div class="sig-img" style="font-family:'Hind Siliguri',sans-serif;font-size:13px;color:#0f172a;">${safeName}</div>
            <div class="sig-label">সদস্য / আবেদনকারীর স্বাক্ষর</div>
            <div class="sig-sub">তারিখ: ${e(regDate)}</div>
          </div>
          <div style="text-align:center;">
            <div class="seal-circle">
              <span style="font-size:10px;">🕉️</span>
              <span>SABS SEAL</span>
              <span style="font-size:7px;">ESTD 2022</span>
            </div>
            <div class="sig-label" style="font-size:9.5px;color:#b91c1c;">অফিসিয়াল সিলমোহর</div>
          </div>
          <div class="sig-box">
            <div class="sig-img">Swapan S.</div>
            <div class="sig-label">সভাপতি / সাধারণ সম্পাদক</div>
            <div class="sig-sub">সাদীনগর অগ্নি বীর সংঘ</div>
          </div>
        </div>
      </div>
      <div>
        <div class="doc-footer">
          <div>পৃষ্ঠা নং: ২ / ২ (শপথনামা ও দাপ্তরিক প্রত্যয়ন)</div>
          <div>গণপ্রজাতন্ত্রী বাংলাদেশ • সনাতন ধর্মীয় ও সমাজকল্যাণমূলক সংস্থা</div>
          <div>মুদ্রণ সময়: ${e(printDate)}</div>
        </div>
        <div class="security-note">🔥 অগ্নি সিকুরিটি (AGNI) সুরক্ষিত — কোনো স্ক্রিপ্ট বা গোপন পাসওয়ার্ড সংযুক্ত নয়</div>
      </div>
    </div>
  </div>
</body></html>`;
}
function sabsIsDesktopLaptop() {
  try {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);
    const isIpadDesktop = typeof navigator !== "undefined" && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    const coarse = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    const anyFine = !!(window.matchMedia && window.matchMedia("(any-pointer: fine)").matches);
    if (isMobileUa || isIpadDesktop) return false;
    if (coarse && !anyFine) return false;
    return window.innerWidth >= 1024;
  } catch (_) {
    return false;
  }
}
function openSabsRegistrationPdf(m, isBn) {
  if (!m || typeof m !== "object") return;
  const safeFileId = sabsSafeFilename(m.id || "MEMBER");
  const defaultAvatar = sabsMakeFallbackAvatarDataUrl(m.name || m.id || "S");
  let cachedLogoDataUrl = "";
  let cachedPhotoDataUrl = defaultAvatar;
  let assetsPromise = null;

  const ensureAssets = () => {
    if (!assetsPromise) {
      assetsPromise = Promise.all([
        sabsLoadSafeImageDataUrl("/assets/aistudio/sabs-logo-transparent.png", ""),
        sabsLoadSafeImageDataUrl(m.avatarUrl || "", "")
      ]).then(([logoData, photoData]) => {
        if (logoData) cachedLogoDataUrl = logoData;
        if (photoData) cachedPhotoDataUrl = photoData;
      }).catch(() => {});
    }
    return assetsPromise;
  };

  const prev = document.getElementById("sabs-pdf-preview-modal");
  if (prev) prev.remove();

  const overlay = document.createElement("div");
  overlay.id = "sabs-pdf-preview-modal";
  overlay.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.88);display:flex;flex-direction:column;padding:10px;gap:0;";
  let syncRegPrintBtn = () => {};
  const closeOverlay = () => {
    document.removeEventListener("keydown", onEsc);
    window.removeEventListener("resize", syncRegPrintBtn);
    const oldStage = document.getElementById("sabs-reg-pdf-stage");
    if (oldStage) oldStage.remove();
    overlay.remove();
  };
  const onEsc = ev => { if (ev.key === "Escape") closeOverlay(); };
  document.addEventListener("keydown", onEsc);
  overlay.onclick = ev => { if (ev.target === overlay) closeOverlay(); };

  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:linear-gradient(135deg,#881337 0%,#991b1b 100%);color:#fff;padding:10px 14px;border-radius:12px 12px 0 0;font-weight:700;font-size:13px;";
  const title = document.createElement("span");
  title.style.cssText = "display:inline-flex;align-items:center;gap:6px;";
  title.textContent = isBn ? "📄 অফিশিয়াল ২-পৃষ্ঠা রেজিস্ট্রেশন ফরম" : "📄 Official 2-Page Registration Form";

  const btns = document.createElement("div");
  btns.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

  const mkBtn = (label, bg) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.style.cssText = "background:" + bg + ";color:#fff;border:1px solid rgba(255,255,255,0.22);padding:7px 12px;border-radius:8px;font-weight:700;cursor:pointer;font-size:12px;line-height:1.2;";
    return b;
  };

  const pdfBtn = mkBtn(isBn ? "📥 A4 PDF ডাউনলোড" : "📥 Download A4 PDF", "#059669");
  const htmlBtn = mkBtn(isBn ? "📄 অফলাইন ফরম (.html)" : "📄 Offline Form (.html)", "#d97706");
  const printBtn = mkBtn(isBn ? "🖨️ প্রিন্ট" : "🖨️ Print", "#334155");
  const closeBtn = mkBtn(isBn ? "✕ বন্ধ" : "✕ Close", "#475569");
  closeBtn.onclick = closeOverlay;

  const statusBar = document.createElement("div");
  statusBar.style.cssText = "display:none;padding:8px 14px;font-size:12px;font-weight:700;text-align:center;";
  const showStatus = (msg, kind) => {
    statusBar.style.display = "block";
    statusBar.textContent = msg;
    if (kind === "ok") {
      statusBar.style.background = "#ecfdf5";
      statusBar.style.color = "#065f46";
      statusBar.style.borderBottom = "1px solid #a7f3d0";
    } else if (kind === "err") {
      statusBar.style.background = "#fef2f2";
      statusBar.style.color = "#991b1b";
      statusBar.style.borderBottom = "1px solid #fecaca";
    } else {
      statusBar.style.background = "#fffbeb";
      statusBar.style.color = "#92400e";
      statusBar.style.borderBottom = "1px solid #fde68a";
    }
  };

  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-same-origin allow-modals");
  frame.style.cssText = "flex:1;width:100%;background:#f1f5f9;border:none;border-radius:0 0 12px 12px;min-height:0;";
  const initialHtml = sabsBuildRegistrationFormHtml(
    m,
    "/assets/aistudio/sabs-logo-transparent.png",
    sabsSafeImgSrc(m.avatarUrl || "", defaultAvatar),
    false
  );
  frame.srcdoc = initialHtml;

  ensureAssets().then(() => {
    if (!document.body.contains(overlay)) return;
    frame.srcdoc = sabsBuildRegistrationFormHtml(
      m,
      cachedLogoDataUrl || "/assets/aistudio/sabs-logo-transparent.png",
      cachedPhotoDataUrl || defaultAvatar,
      false
    );
  });

  const setBusy = busy => {
    pdfBtn.disabled = busy;
    htmlBtn.disabled = busy;
    pdfBtn.style.opacity = busy ? "0.65" : "1";
    htmlBtn.style.opacity = busy ? "0.65" : "1";
    pdfBtn.style.cursor = busy ? "wait" : "pointer";
    htmlBtn.style.cursor = busy ? "wait" : "pointer";
  };

  htmlBtn.onclick = async () => {
    setBusy(true);
    try {
      showStatus(isBn ? "⏳ নিরাপদ অফলাইন ফরম প্রস্তুত হচ্ছে..." : "⏳ Preparing secure offline form...", "info");
      await ensureAssets();
      const offlineHtml = sabsBuildRegistrationFormHtml(
        m,
        cachedLogoDataUrl || "/assets/aistudio/sabs-logo-transparent.png",
        cachedPhotoDataUrl || defaultAvatar,
        false
      );
      const blob = new Blob([offlineHtml], { type: "text/html;charset=utf-8" });
      sabsTriggerBlobDownload(blob, "SABS_Registration_Form_" + safeFileId + ".html");
      showStatus(isBn ? "✅ অফলাইন রেজিস্ট্রেশন ফরম (.html) সফলভাবে ডাউনলোড হয়েছে!" : "✅ Offline registration form (.html) downloaded!", "ok");
    } catch (_) {
      showStatus(isBn ? "❌ ফরম ডাউনলোডে সমস্যা হয়েছে। আবার চেষ্টা করুন।" : "❌ Failed to download form.", "err");
    } finally {
      setBusy(false);
    }
  };

  pdfBtn.onclick = async () => {
    setBusy(true);
    const oldStage = document.getElementById("sabs-reg-pdf-stage");
    if (oldStage) oldStage.remove();
    let stage = null;
    try {
      if (!window.htmlToImage || !window.htmlToImage.toCanvas) {
        throw new Error("htmlToImage unavailable");
      }
      showStatus(isBn ? "⏳ ছবি ও বাংলা ফন্ট প্রস্তুত হচ্ছে..." : "⏳ Loading images & fonts...", "info");
      await Promise.all([ensureAssets(), sabsWaitForFonts()]);
      let fontEmbedCSS = "";
      try {
        fontEmbedCSS = await Promise.race([
          sabsBuildFontEmbedCSS(),
          new Promise(r => setTimeout(() => r(""), 5000))
        ]);
      } catch (_) {}

      const cleanHtml = sabsBuildRegistrationFormHtml(
        m,
        cachedLogoDataUrl || "/assets/aistudio/sabs-logo-transparent.png",
        cachedPhotoDataUrl || defaultAvatar,
        true
      );
      const doc = new DOMParser().parseFromString(cleanHtml, "text/html");
      const rawCss = (doc.querySelector("style") && doc.querySelector("style").textContent) || "";
      const scopedCss = rawCss
        .replace(/\bbody\s*\{[^}]*\}/g, "")
        .replace(/\s\*\s*\{[^}]*\}/g, "")
        .replace(/@page\s*\{[^}]*\}/g, "")
        .replace(/@media\s+print\s*\{[\s\S]*\}\s*$/g, "");

      stage = document.createElement("div");
      stage.id = "sabs-reg-pdf-stage";
      stage.style.cssText = "position:fixed;left:-12000px;top:0;width:794px;background:#ffffff;z-index:-1;pointer-events:none;font-family:'Hind Siliguri','Noto Sans Bengali',sans-serif;";
      const st = document.createElement("style");
      st.textContent = "#sabs-reg-pdf-stage, #sabs-reg-pdf-stage * { box-sizing: border-box; font-family: 'Hind Siliguri','Noto Sans Bengali',sans-serif; } #sabs-reg-pdf-stage .org-title-en, #sabs-reg-pdf-stage .sig-img { font-family: 'Cinzel', serif !important; } " + scopedCss + " #sabs-reg-pdf-stage .page-wrapper { margin: 0 !important; box-shadow: none !important; border: none !important; width: 794px !important; height: 1123px !important; min-height: 1123px !important; max-height: 1123px !important; }";
      stage.appendChild(st);
      document.body.appendChild(stage);

      const pageNodes = Array.from(doc.querySelectorAll(".page-wrapper"));
      const jpegs = [];
      for (let i = 0; i < pageNodes.length; i++) {
        showStatus(
          isBn ? ("⏳ ২-পৃষ্ঠা PDF তৈরি হচ্ছে... (পৃষ্ঠা " + (i + 1) + "/" + pageNodes.length + ")") : ("⏳ Building PDF... (Page " + (i + 1) + "/" + pageNodes.length + ")"),
          "info"
        );
        const clone = document.importNode(pageNodes[i], true);
        stage.querySelectorAll(".page-wrapper").forEach(n => n.remove());
        stage.appendChild(clone);
        const imgs = Array.from(clone.querySelectorAll("img"));
        await Promise.all(imgs.map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const cv = await window.htmlToImage.toCanvas(clone, {
          pixelRatio: 2,
          width: 794,
          height: 1123,
          backgroundColor: "#ffffff",
          fontEmbedCSS: fontEmbedCSS || "",
          skipAutoScale: true,
          cacheBust: false
        });
        const flat = document.createElement("canvas");
        flat.width = cv.width;
        flat.height = cv.height;
        const ctx = flat.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, flat.width, flat.height);
        ctx.drawImage(cv, 0, 0);
        const jpgUrl = flat.toDataURL("image/jpeg", 0.92);
        jpegs.push({ base64: jpgUrl.split(",")[1], width: flat.width, height: flat.height });
      }
      if (!jpegs.length) throw new Error("No pages generated");
      const pdfBlob = sabsBuildMultiPagePdfFromJpegs(jpegs, false);
      sabsTriggerBlobDownload(pdfBlob, "SABS_Registration_Form_" + safeFileId + ".pdf");
      showStatus(isBn ? "✅ ২-পৃষ্ঠা রেজিস্ট্রেশন PDF সফলভাবে ডাউনলোড হয়েছে!" : "✅ 2-page registration PDF downloaded successfully!", "ok");
    } catch (err) {
      console.error("Registration PDF export error:", err);
      showStatus(
        isBn
          ? "⚠️ সরাসরি PDF তৈরি সম্ভব হয়নি — ডাউনলোডের জন্য «📄 অফলাইন ফরম (.html)» বাটনে ক্লিক করুন।"
          : "⚠️ Direct PDF export unavailable — please click «Offline Form (.html)» to download.",
        "err"
      );
    } finally {
      if (stage && stage.parentNode) stage.parentNode.removeChild(stage);
      setBusy(false);
    }
  };

  printBtn.onclick = () => {
    try {
      if (!frame.contentWindow) throw new Error("no frame window");
      frame.contentWindow.focus();
      frame.contentWindow.print();
      showStatus(isBn ? "ℹ️ প্রিন্ট ডায়ালগ খোলা হয়েছে। না খুললে «📥 PDF ডাউনলোড» বাটন ব্যবহার করুন।" : "ℹ️ Print dialog requested. If blocked, use Download PDF.", "info");
    } catch (_) {
      showStatus(isBn ? "⚠️ এই ব্রাউজারে প্রিন্ট ব্লক করা আছে — «📥 PDF ডাউনলোড» বাটনে ক্লিক করুন।" : "⚠️ Print blocked in this view — use Download PDF.", "err");
    }
  };

  syncRegPrintBtn = () => {
    printBtn.style.display = sabsIsDesktopLaptop() ? "inline-flex" : "none";
  };
  syncRegPrintBtn();
  window.addEventListener("resize", syncRegPrintBtn);
  if (!sabsIsDesktopLaptop()) {
    showStatus(
      isBn
        ? "📱 মোবাইলে সরাসরি প্রিন্ট বন্ধ রাখা হয়েছে — «📥 A4 PDF ডাউনলোড» বাটনে চাপ দিয়ে যেকোনো দোকানে A4 কাগজে প্রিন্ট করুন।"
        : "📱 Direct printing is laptop/desktop only — tap «📥 Download A4 PDF» to print on A4 at any shop.",
      "info"
    );
  }
  btns.appendChild(pdfBtn);
  btns.appendChild(htmlBtn);
  btns.appendChild(printBtn);
  btns.appendChild(closeBtn);
  bar.appendChild(title);
  bar.appendChild(btns);
  overlay.appendChild(bar);
  overlay.appendChild(statusBar);
  overlay.appendChild(frame);
  document.body.appendChild(overlay);
}
const SABS_SPECIAL_COUNCIL_ROLES = [
  "প্রধান নীতি নিয়ন্ত্রক",
  "প্রধান সমন্বয়ক",
  "ধর্ম ও ঐতিহ্য রক্ষক",
  "মহা নীতিনির্ধারক",
  "প্রধান অভিভাবক"
];
function sabsIsPaymentVerifier(u) {
  if (!u || u.status === "inactive") return false;
  if (u.role === "super_admin") return true;
  if (u.status !== "active") return false;
  if (u.committeeType === "special_council_5") return true;
  return SABS_SPECIAL_COUNCIL_ROLES.indexOf(String(u.committeePosition || "").trim()) !== -1;
}
function sabsIsSpecialCouncil5(u) {
  if (!u || u.status !== "active") return false;
  if (u.committeeType === "special_council_5") return true;
  if (u.committeeType === "executive_11" || u.committeeType === "general" || u.committeeType === "advisor") return false;
  const pos = String(u.committeePosition || u.customDesignation || "").trim();
  return SABS_SPECIAL_COUNCIL_ROLES.indexOf(pos) !== -1;
}
function sabsPaymentTypeLabel(t, isBn) {
  switch (String(t || "monthly_fee")) {
    case "festival_donation": return isBn ? "পূজা অনুদান" : "Festival Donation";
    case "voluntary": return isBn ? "স্বেচ্ছায় দান" : "Voluntary Donation";
    case "welfare": return isBn ? "সমাজকল্যাণ তহবিল" : "Welfare Fund";
    default: return isBn ? "মাসিক চাঁদা" : "Monthly Fee";
  }
}
function sabsAmountToBnWords(raw) {
  const n = Math.floor(Math.abs(Number(raw) || 0));
  if (n === 0) return "শূন্য টাকা মাত্র";
  const ones = ["","এক","দুই","তিন","চার","পাঁচ","ছয়","সাত","আট","নয়","দশ","এগারো","বারো","তেরো","চৌদ্দ","পনেরো","ষোলো","সতেরো","আঠারো","উনিশ","বিশ","একুশ","বাইশ","তেইশ","চব্বিশ","পঁচিশ","ছাব্বিশ","সাতাশ","আটাশ","উনত্রিশ","ত্রিশ","একত্রিশ","বত্রিশ","তেত্রিশ","চৌত্রিশ","পঁয়ত্রিশ","ছত্রিশ","সাঁইত্রিশ","আটত্রিশ","উনচল্লিশ","চল্লিশ","একচল্লিশ","বিয়াল্লিশ","তেতাল্লিশ","চুয়াল্লিশ","পঁয়তাল্লিশ","ছেচল্লিশ","সাতচল্লিশ","আটচল্লিশ","উনপঞ্চাশ","পঞ্চাশ","একান্ন","বায়ান্ন","তিপ্পান্ন","চুয়ান্ন","পঞ্চান্ন","ছাপ্পান্ন","সাতান্ন","আটান্ন","উনষাট","ষাট","একষট্টি","বাষট্টি","তেষট্টি","চৌষট্টি","পঁয়ষট্টি","ছেষট্টি","সাতষট্টি","আটষট্টি","উনসত্তর","সত্তর","একাত্তর","বাহাত্তর","তিয়াত্তর","চুয়াত্তর","পঁচাত্তর","ছিয়াত্তর","সাতাত্তর","আটাত্তর","উনআশি","আশি","একাশি","বিরাশি","তিরাশি","চুরাশি","পঁচাশি","ছিয়াশি","সাতাশি","আটাশি","উননব্বই","নব্বই","একানব্বই","বিরানব্বই","তিরানব্বই","চুরানব্বই","পঁচানব্বই","ছিয়ানব্বই","সাতানব্বই","আটানব্বই","নিরানব্বই"];
  const parts = [];
  let rem = n;
  const crore = Math.floor(rem / 10000000);
  if (crore > 0) { parts.push((crore < 100 ? ones[crore] : String(crore)) + " কোটি"); rem %= 10000000; }
  const lakh = Math.floor(rem / 100000);
  if (lakh > 0) { parts.push(ones[lakh] + " লক্ষ"); rem %= 100000; }
  const thousand = Math.floor(rem / 1000);
  if (thousand > 0) { parts.push(ones[thousand] + " হাজার"); rem %= 1000; }
  const hundred = Math.floor(rem / 100);
  if (hundred > 0) { parts.push(ones[hundred] + " শত"); rem %= 100; }
  if (rem > 0) parts.push(ones[rem]);
  return parts.join(" ") + " টাকা মাত্র";
}
function sabsSafeProofDataUrl(raw) {
  if (typeof raw !== "string") return null;
  const s = raw.trim();
  const im = /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,[A-Za-z0-9+/=]+$/i.exec(s);
  if (im) return { dataUrl: s, mime: im[1].toLowerCase() };
  if (/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/i.test(s)) return { dataUrl: s, mime: "application/pdf" };
  return null;
}
function sabsDataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(",");
  const mimeMatch = /^data:([^;]+);base64$/i.exec(parts[0] || "");
  const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
  const bin = atob(parts[1] || "");
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}
function openSabsProofPreview(rawProof, rawName, isBn) {
  const parsed = sabsSafeProofDataUrl(rawProof);
  if (!parsed) return;
  const prev = document.getElementById("sabs-proof-preview-modal");
  if (prev) prev.remove();
  const isPdf = parsed.mime === "application/pdf";
  const safeName = sabsSafeFilename((rawName || (isPdf ? "payment_proof.pdf" : "payment_proof.jpg")).replace(/\.(pdf|png|jpe?g|webp|gif)$/i, "")) + (isPdf ? ".pdf" : ".jpg");
  let pdfBlobUrl = "";

  const overlay = document.createElement("div");
  overlay.id = "sabs-proof-preview-modal";
  overlay.style.cssText = "position:fixed;inset:0;z-index:10020;background:rgba(15,23,42,0.88);display:flex;align-items:center;justify-content:center;padding:12px;";
  const close = () => {
    document.removeEventListener("keydown", onEsc);
    if (pdfBlobUrl) { try { URL.revokeObjectURL(pdfBlobUrl); } catch (_) {} }
    overlay.remove();
  };
  const onEsc = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onEsc);
  overlay.onclick = e => { if (e.target === overlay) close(); };

  const card = document.createElement("div");
  card.style.cssText = "background:#fff;border-radius:16px;width:100%;max-width:" + (isPdf ? "860px" : "560px") + ";max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.45);";

  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;background:linear-gradient(135deg,#881337,#991b1b);color:#fff;font-size:13px;font-weight:800;";
  const title = document.createElement("span");
  title.textContent = isPdf ? (isBn ? "📄 পেমেন্ট প্রমাণ (PDF ফাইল)" : "📄 Payment Proof (PDF)") : (isBn ? "🖼️ পেমেন্ট স্ক্রিনশট" : "🖼️ Payment Proof Image");
  const btns = document.createElement("div");
  btns.style.cssText = "display:flex;gap:6px;align-items:center;";
  const dlBtn = document.createElement("button");
  dlBtn.type = "button";
  dlBtn.textContent = isBn ? "📥 ডাউনলোড" : "📥 Download";
  dlBtn.style.cssText = "background:#059669;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;";
  dlBtn.onclick = () => {
    try { sabsTriggerBlobDownload(sabsDataUrlToBlob(parsed.dataUrl), safeName); } catch (_) {}
  };
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.textContent = "✕";
  closeBtn.style.cssText = "background:#475569;color:#fff;border:none;padding:6px 10px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;";
  closeBtn.onclick = close;
  btns.appendChild(dlBtn);
  btns.appendChild(closeBtn);
  bar.appendChild(title);
  bar.appendChild(btns);
  card.appendChild(bar);

  const body = document.createElement("div");
  body.style.cssText = "flex:1;padding:12px;background:#f8fafc;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:auto;min-height:240px;";
  if (isPdf) {
    try {
      const blob = sabsDataUrlToBlob(parsed.dataUrl);
      pdfBlobUrl = URL.createObjectURL(blob);
      const frame = document.createElement("iframe");
      frame.src = pdfBlobUrl;
      frame.style.cssText = "width:100%;height:70vh;border:1px solid #cbd5e1;border-radius:10px;background:#fff;";
      body.appendChild(frame);
      const note = document.createElement("p");
      note.textContent = isBn ? "মোবাইলে PDF না দেখা গেলে উপরের «📥 ডাউনলোড» বাটনে ক্লিক করে খুলে দেখুন।" : "If PDF preview is blank on mobile, click Download above.";
      note.style.cssText = "font-size:11px;color:#64748b;margin:8px 0 0 0;font-weight:600;text-align:center;";
      body.appendChild(note);
    } catch (_) {
      body.textContent = isBn ? "PDF লোড করা যায়নি — ডাউনলোড বাটন ব্যবহার করুন।" : "Use Download button to open PDF.";
    }
  } else {
    const img = document.createElement("img");
    img.src = parsed.dataUrl;
    img.alt = "Payment Proof";
    img.style.cssText = "max-width:100%;max-height:72vh;object-fit:contain;border-radius:10px;border:1px solid #e2e8f0;background:#fff;";
    body.appendChild(img);
  }
  card.appendChild(body);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
}

function sabsBuildPaymentReceiptHtml(payment, member, logoSrc, qrSrc, isBn, inlineOnly) {
  const e = sabsEscapeHtml;
  const orgNameBn = "সাদীনগর অগ্নি বীর সংঘ";
  const orgNameEn = "SADINAGAR AGNI BIR SANGHA";
  const orgAddress = "সাদীনগর, শান্তিরহাট, ভূজপুর, ফটিকছড়ি, চট্টগ্রাম, বাংলাদেশ • স্থাপিত: ২০২২";
  const memoNo = e(payment.receiptNo || payment.id || "MEMO");
  const payId = e(payment.id || "-");
  const memberName = e((member && member.name) || payment.memberName || "-");
  const memberId = e((member && member.id) || payment.memberId || "-");
  const memberPhone = e((member && member.phone) || payment.senderPhone || "-");
  const senderPhone = e(payment.senderPhone || "-");
  const method = e(payment.paymentMethod || "bKash");
  const category = e(sabsPaymentTypeLabel(payment.paymentType, true));
  const monthYear = e((payment.month || "") + " " + (payment.year || ""));
  const payDateStr = payment.paymentDate ? e(sabsFormatSafeDate(payment.paymentDate + "T12:00:00Z", payment.paymentDate)) : e(sabsFormatSafeDate(payment.paidAt || payment.createdAt, "-"));
  const verifiedStr = e(sabsFormatSafeDate(payment.verifiedAt || payment.createdAt, "-"));
  const amountNum = Number(payment.amount || 0);
  const amountFormatted = amountNum.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const amountWords = e(sabsAmountToBnWords(amountNum));
  const approverName = e(payment.approvedBy || "বিশেষ পরিষদ");
  const approverRole = e(payment.approvedByRole || "৫ সদস্যের বিশেষ পরিষদ");
  const rev = Number(payment.revision) || 1;
  const revBadge = rev > 1 ? `<span class="rev-badge">সংশোধিত সংস্করণ #${rev}</span>` : "";
  const updatedLine = rev > 1 && payment.updatedBy ? `<div style="font-size:9px;color:#92400e;margin-top:2px;">সর্বশেষ সংশোধন: ${e(payment.updatedBy)} (${e(sabsFormatSafeDate(payment.updatedAt, "-"))})</div>` : "";
  const memoNoteHtml = payment.memoNote ? `<div class="note-box"><strong>মন্তব্য / নোট:</strong> ${e(payment.memoNote)}</div>` : "";
  const safeLogo = sabsSafeImgSrc(logoSrc, "/assets/aistudio/sabs-logo-transparent.png");
  const safeQr = sabsSafeImgSrc(qrSrc, "");
  const logoTag = safeLogo ? `<img src="${e(safeLogo)}" class="logo-img" alt="Logo">` : "";
  const wmTag = safeLogo ? `<img src="${e(safeLogo)}" class="wm-img" alt="">` : "";
  const qrTag = safeQr ? `<img src="${e(safeQr)}" class="qr-img" alt="QR">` : "";
  const fontLinks = inlineOnly ? "" : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet">`;
  const css = `
    @page { size: A4 portrait; margin: 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; padding: 18px; background: #f1f5f9; font-family: 'Hind Siliguri', 'Noto Sans Bengali', sans-serif; color: #0f172a; display: flex; justify-content: center; }
    .receipt-card { width: 720px; max-width: 100%; background: #fffdf8; border: 3px solid #881337; border-radius: 14px; padding: 22px 26px; position: relative; overflow: hidden; box-shadow: 0 12px 32px rgba(15,23,42,0.14); }
    .inner-border { position: absolute; inset: 7px; border: 1.5px dashed #d97706; border-radius: 9px; pointer-events: none; z-index: 1; }
    .wm-img { position: absolute; top: 52%; left: 50%; transform: translate(-50%, -50%); width: 280px; height: 280px; object-fit: contain; opacity: 0.06; pointer-events: none; z-index: 0; }
    .rc-content { position: relative; z-index: 2; }
    .rc-header { display: flex; align-items: center; gap: 14px; border-bottom: 2.5px solid #991b1b; padding-bottom: 12px; margin-bottom: 12px; }
    .logo-img { width: 68px; height: 68px; object-fit: contain; flex-shrink: 0; }
    .hdr-text { flex: 1; text-align: center; }
    .org-bn { margin: 0; font-size: 23px; font-weight: 800; color: #881337; line-height: 1.2; }
    .org-en { font-family: 'Cinzel', serif; font-size: 11px; font-weight: 800; color: #b45309; letter-spacing: 1.8px; margin-top: 2px; }
    .org-addr { font-size: 10.5px; color: #475569; margin-top: 3px; font-weight: 500; }
    .memo-ribbon { display: flex; justify-content: space-between; align-items: center; background: linear-gradient(90deg,#881337 0%,#b91c1c 50%,#881337 100%); color: #fff; padding: 7px 14px; border-radius: 8px; margin-bottom: 12px; gap: 8px; flex-wrap: wrap; }
    .memo-title { font-size: 13.5px; font-weight: 800; }
    .memo-ref { font-family: monospace; font-size: 11.5px; font-weight: 800; color: #fef08a; }
    .rev-badge { display: inline-block; background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 99px; margin-left: 6px; }
    .rc-table { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 12px; background: rgba(255,255,255,0.88); }
    .rc-table td { border: 1px solid #e2e8f0; padding: 7px 10px; vertical-align: middle; }
    .rc-label { background: #fef2f2; color: #7f1d1d; font-weight: 700; width: 24%; }
    .rc-val { color: #0f172a; font-weight: 700; word-break: break-word; }
    .amount-banner { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: linear-gradient(135deg,#ecfdf5 0%,#fefce8 100%); border: 2px solid #059669; border-radius: 10px; padding: 12px 16px; margin-bottom: 12px; }
    .amt-words-lbl { font-size: 10px; color: #065f46; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; }
    .amt-words { font-size: 13.5px; color: #064e3b; font-weight: 800; margin-top: 2px; }
    .amt-box { background: #065f46; color: #fef08a; font-family: monospace; font-size: 22px; font-weight: 900; padding: 8px 18px; border-radius: 8px; white-space: nowrap; }
    .note-box { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 8px 12px; font-size: 11.5px; color: #92400e; margin-bottom: 12px; }
    .rc-bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; margin-top: 14px; padding-top: 12px; border-top: 1px dashed #cbd5e1; }
    .stamp { border: 2px solid #059669; color: #047857; background: rgba(236,253,245,0.8); padding: 8px 14px; border-radius: 10px; text-align: center; transform: rotate(-2deg); }
    .stamp-title { font-size: 12px; font-weight: 900; }
    .stamp-sub { font-size: 9px; font-weight: 700; margin-top: 1px; }
    .sig-col { text-align: center; min-width: 170px; }
    .sig-name { font-size: 13px; font-weight: 800; color: #881337; }
    .sig-line { border-top: 1.5px solid #64748b; margin-top: 4px; padding-top: 3px; font-size: 10px; font-weight: 700; color: #334155; }
    .qr-wrap { display: flex; align-items: center; gap: 8px; }
    .qr-img { width: 64px; height: 64px; border: 1px solid #cbd5e1; padding: 2px; border-radius: 6px; background: #fff; }
    .rc-footer { margin-top: 12px; border-top: 1px solid #e2e8f0; padding-top: 7px; display: flex; justify-content: space-between; font-size: 9.5px; color: #64748b; gap: 8px; flex-wrap: wrap; }
    .sec-tag { color: #991b1b; font-weight: 800; }
    .a4-sheet { width: 100%; max-width: 720px; margin: 0 auto; }
    .a4-cut-guide { margin-top: 14px; border-top: 1.5px dashed #94a3b8; padding-top: 6px; text-align: center; font-size: 9.5px; color: #64748b; font-weight: 600; letter-spacing: 0.4px; }
    @media print {
      html, body { background: #fff !important; padding: 0 !important; margin: 0 !important; display: block !important; width: 100% !important; }
      .a4-sheet { width: 100% !important; max-width: 186mm !important; margin: 0 auto !important; padding-top: 4mm !important; }
      .receipt-card { box-shadow: none !important; width: 100% !important; max-width: 100% !important; page-break-inside: avoid !important; break-inside: avoid !important; }
      .a4-cut-guide { display: block !important; }
    }
  `;
  return `<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: https:; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: https://fonts.gstatic.com; script-src 'none'; base-uri 'none'; form-action 'none';"><title>${e(orgNameBn)} - রসিদ / মেমো (${memoNo})</title>${fontLinks}<style>${css}</style></head><body>
  <div class="a4-sheet">
  <div class="receipt-card" id="sabs-receipt-root">
    <div class="inner-border"></div>
    ${wmTag}
    <div class="rc-content">
      <div class="rc-header">
        ${logoTag}
        <div class="hdr-text">
          <h1 class="org-bn">${e(orgNameBn)}</h1>
          <div class="org-en">${e(orgNameEn)}</div>
          <div class="org-addr">${e(orgAddress)}</div>
        </div>
        <div style="width:68px;text-align:right;font-size:28px;">🕉️</div>
      </div>
      <div class="memo-ribbon">
        <div class="memo-title">🧾 অফিসিয়াল চাঁদা গ্রহণ রসিদ / মেমো ${revBadge}</div>
        <div class="memo-ref">রসিদ/TxnID: ${memoNo}</div>
      </div>
      <table class="rc-table">
        <tr>
          <td class="rc-label">সদস্যের নাম:</td>
          <td class="rc-val" style="color:#881337;font-size:13px;">${memberName}</td>
          <td class="rc-label">সদস্য আইডি:</td>
          <td class="rc-val" style="font-family:monospace;">${memberId}</td>
        </tr>
        <tr>
          <td class="rc-label">চাঁদার বিবরণ:</td>
          <td class="rc-val">${category} (${monthYear})</td>
          <td class="rc-label">টাকা দেওয়ার তারিখ:</td>
          <td class="rc-val">${payDateStr}</td>
        </tr>
        <tr>
          <td class="rc-label">পেমেন্ট মাধ্যম:</td>
          <td class="rc-val">${method}</td>
          <td class="rc-label">প্রেরকের নম্বর:</td>
          <td class="rc-val" style="font-family:monospace;">${senderPhone !== "-" ? senderPhone : memberPhone}</td>
        </tr>
        <tr>
          <td class="rc-label">পেমেন্ট রেফারেন্স:</td>
          <td class="rc-val" style="font-family:monospace;">${payId}</td>
          <td class="rc-label">অনুমোদনের তারিখ:</td>
          <td class="rc-val">${verifiedStr}</td>
        </tr>
      </table>
      <div class="amount-banner">
        <div>
          <div class="amt-words-lbl">প্রাপ্ত টাকার পরিমাণ (কথায়)</div>
          <div class="amt-words">${amountWords}</div>
        </div>
        <div class="amt-box">৳ ${e(amountFormatted)}</div>
      </div>
      ${memoNoteHtml}
      <div class="rc-bottom">
        <div class="qr-wrap">
          ${qrTag}
          <div class="stamp">
            <div class="stamp-title">✓ গৃহীত ও ভেরিফাইড</div>
            <div class="stamp-sub">৫ সদস্যের বিশেষ পরিষদ / AGNI</div>
          </div>
        </div>
        <div class="sig-col">
          <div class="sig-name">${approverName}</div>
          <div class="sig-line">যাচাই ও গ্রহণকারী (${approverRole})</div>
          ${updatedLine}
        </div>
      </div>
      <div class="rc-footer">
        <span class="sec-tag">🔥 অগ্নি সিকুরিটি (AGNI) দ্বারা যাচাইকৃত ও সংরক্ষিত ডিজিটাল মেমো</span>
        <span>স্বয়ংক্রিয়ভাবে প্রস্তুত — কোনো স্ক্রিপ্ট বা গোপন তথ্য সংযুক্ত নয়</span>
      </div>
    </div>
  </div>
  <div class="a4-cut-guide">✂ &nbsp; Sadinagar Agni Bir Sangha — Official A4 Print Copy &nbsp; ✂</div>
  </div>
</body></html>`;
}

function openSabsPaymentReceipt(payment, member, isBn, opts) {
  if (!payment || payment.status === "pending" || payment.status === "rejected") return;
  const options = opts || {};
  const safeId = sabsSafeFilename(payment.receiptNo || payment.id || "MEMO");
  const qrRawUrl = "https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=" + encodeURIComponent("SABS-RECEIPT:" + (payment.id || "") + ":" + (payment.receiptNo || "") + ":BDT" + (payment.amount || 0));
  let cachedLogo = "";
  let cachedQr = "";
  let assetsPromise = null;
  const ensureAssets = () => {
    if (!assetsPromise) {
      assetsPromise = Promise.all([
        sabsLoadSafeImageDataUrl("/assets/aistudio/sabs-logo-transparent.png", ""),
        sabsLoadSafeImageDataUrl(qrRawUrl, "")
      ]).then(([l, q]) => { cachedLogo = l; cachedQr = q; }).catch(() => {});
    }
    return assetsPromise;
  };

  const prev = document.getElementById("sabs-receipt-modal");
  if (prev) prev.remove();
  const overlay = document.createElement("div");
  overlay.id = "sabs-receipt-modal";
  overlay.style.cssText = "position:fixed;inset:0;z-index:10010;background:rgba(15,23,42,0.88);display:flex;flex-direction:column;padding:10px;";
  let syncReceiptPrintBtn = () => {};
  const close = () => {
    document.removeEventListener("keydown", onEsc);
    window.removeEventListener("resize", syncReceiptPrintBtn);
    const oldStage = document.getElementById("sabs-receipt-pdf-stage");
    if (oldStage) oldStage.remove();
    overlay.remove();
  };
  const onEsc = ev => { if (ev.key === "Escape") close(); };
  document.addEventListener("keydown", onEsc);
  overlay.onclick = ev => { if (ev.target === overlay) close(); };

  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:linear-gradient(135deg,#065f46,#047857);color:#fff;padding:10px 14px;border-radius:12px 12px 0 0;font-weight:800;font-size:13px;";
  const title = document.createElement("span");
  title.textContent = isBn ? "🧾 অফিসিয়াল চাঁদা গ্রহণ রসিদ / মেমো" : "🧾 Official Payment Receipt / Memo";
  const btns = document.createElement("div");
  btns.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const mkBtn = (txt, bg) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = txt;
    b.style.cssText = "background:" + bg + ";color:#fff;border:1px solid rgba(255,255,255,0.22);padding:7px 12px;border-radius:8px;font-weight:700;cursor:pointer;font-size:12px;";
    return b;
  };
  const pdfBtn = mkBtn(isBn ? "📥 A4 PDF ডাউনলোড" : "📥 Download A4 PDF", "#0f766e");
  const htmlBtn = mkBtn(isBn ? "📄 অফলাইন মেমো (.html)" : "📄 Offline Memo (.html)", "#d97706");
  const printBtn = mkBtn(isBn ? "🖨️ প্রিন্ট" : "🖨️ Print", "#334155");
  const editBtn = options.canEdit ? mkBtn(isBn ? "✏️ রসিদ ইডিট" : "✏️ Edit Memo", "#7c2d12") : null;
  const closeBtn = mkBtn(isBn ? "✕ বন্ধ" : "✕ Close", "#475569");
  closeBtn.onclick = close;

  const statusBar = document.createElement("div");
  statusBar.style.cssText = "display:none;padding:8px 14px;font-size:12px;font-weight:700;text-align:center;";
  const showStatus = (msg, kind) => {
    statusBar.style.display = "block";
    statusBar.textContent = msg;
    statusBar.style.background = kind === "ok" ? "#ecfdf5" : kind === "err" ? "#fef2f2" : "#fffbeb";
    statusBar.style.color = kind === "ok" ? "#065f46" : kind === "err" ? "#991b1b" : "#92400e";
  };

  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-same-origin allow-modals");
  frame.style.cssText = "flex:1;width:100%;background:#f1f5f9;border:none;border-radius:0 0 12px 12px;min-height:0;";
  frame.srcdoc = sabsBuildPaymentReceiptHtml(payment, member, "/assets/aistudio/sabs-logo-transparent.png", qrRawUrl, isBn, false);
  ensureAssets().then(() => {
    if (!document.body.contains(overlay)) return;
    frame.srcdoc = sabsBuildPaymentReceiptHtml(payment, member, cachedLogo || "/assets/aistudio/sabs-logo-transparent.png", cachedQr || "", isBn, false);
  });

  if (editBtn) {
    editBtn.onclick = () => {
      openSabsReceiptEditModal(payment, isBn, updated => {
        if (options.onUpdated) options.onUpdated(updated);
        openSabsPaymentReceipt(updated, member, isBn, options);
      });
    };
  }

  htmlBtn.onclick = async () => {
    try {
      showStatus(isBn ? "⏳ নিরাপদ অফলাইন রসিদ তৈরি হচ্ছে..." : "⏳ Preparing offline receipt...", "info");
      await ensureAssets();
      const offline = sabsBuildPaymentReceiptHtml(payment, member, cachedLogo || "/assets/aistudio/sabs-logo-transparent.png", cachedQr || "", isBn, false);
      sabsTriggerBlobDownload(new Blob([offline], { type: "text/html;charset=utf-8" }), "SABS_Receipt_A4_" + safeId + ".html");
      showStatus(isBn ? "✅ রসিদ (.html) সফলভাবে ডাউনলোড হয়েছে!" : "✅ Receipt (.html) downloaded!", "ok");
    } catch (_) {
      showStatus(isBn ? "❌ রসিদ ডাউনলোডে সমস্যা হয়েছে।" : "❌ Download failed.", "err");
    }
  };

  pdfBtn.onclick = async () => {
    let stage = null;
    try {
      if (!window.htmlToImage || !window.htmlToImage.toCanvas) throw new Error("htmlToImage missing");
      pdfBtn.disabled = true;
      showStatus(isBn ? "⏳ সুন্দর রসিদ PDF তৈরি হচ্ছে..." : "⏳ Building receipt PDF...", "info");
      await Promise.all([ensureAssets(), sabsWaitForFonts()]);
      let fontEmbedCSS = "";
      try { fontEmbedCSS = await Promise.race([sabsBuildFontEmbedCSS(), new Promise(r => setTimeout(() => r(""), 4500))]); } catch (_) {}
      const cleanHtml = sabsBuildPaymentReceiptHtml(payment, member, cachedLogo || "/assets/aistudio/sabs-logo-transparent.png", cachedQr || "", isBn, true);
      const doc = new DOMParser().parseFromString(cleanHtml, "text/html");
      const rawCss = (doc.querySelector("style") && doc.querySelector("style").textContent) || "";
      const scopedCss = rawCss.replace(/\bbody\s*\{[^}]*\}/g, "").replace(/\s\*\s*\{[^}]*\}/g, "").replace(/@page\s*\{[^}]*\}/g, "").replace(/@media\s+print\s*\{[\s\S]*\}\s*$/g, "");
      stage = document.createElement("div");
      stage.id = "sabs-receipt-pdf-stage";
      stage.style.cssText = "position:fixed;left:-12000px;top:0;width:760px;padding:20px;background:#ffffff;z-index:-1;pointer-events:none;font-family:'Hind Siliguri','Noto Sans Bengali',sans-serif;";
      const st = document.createElement("style");
      st.textContent = "#sabs-receipt-pdf-stage, #sabs-receipt-pdf-stage * { box-sizing:border-box; font-family:'Hind Siliguri','Noto Sans Bengali',sans-serif; } #sabs-receipt-pdf-stage .org-en { font-family:'Cinzel',serif !important; } " + scopedCss;
      stage.appendChild(st);
      const clone = document.importNode(doc.querySelector("#sabs-receipt-root"), true);
      stage.appendChild(clone);
      document.body.appendChild(stage);
      const imgs = Array.from(clone.querySelectorAll("img"));
      await Promise.all(imgs.map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const rect = clone.getBoundingClientRect();
      const cv = await window.htmlToImage.toCanvas(clone, {
        pixelRatio: 2.5,
        width: Math.ceil(rect.width),
        height: Math.ceil(rect.height),
        backgroundColor: "#ffffff",
        fontEmbedCSS: fontEmbedCSS || "",
        skipAutoScale: true,
        cacheBust: false
      });
      const a4 = document.createElement("canvas");
      a4.width = 1654; a4.height = 2339;
      const ctx = a4.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, a4.width, a4.height);
      const marginX = 96;
      const marginTop = 110;
      const maxW = a4.width - marginX * 2;
      const maxH = a4.height - marginTop - 180;
      const scale = Math.min(maxW / Math.max(1, cv.width), maxH / Math.max(1, cv.height));
      const drawW = Math.round(cv.width * scale);
      const drawH = Math.round(cv.height * scale);
      const drawX = Math.round((a4.width - drawW) / 2);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(cv, drawX, marginTop, drawW, drawH);
      const cutY = Math.min(a4.height - 90, marginTop + drawH + 54);
      ctx.save();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(marginX, cutY);
      ctx.lineTo(a4.width - marginX, cutY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#64748b";
      ctx.font = "600 22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✂  Sadinagar Agni Bir Sangha — Official A4 Print Copy  ✂", a4.width / 2, cutY + 34);
      ctx.font = "500 18px sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("A4 Portrait (210 × 297 mm) • Ready for Print Shop / Home Printing", a4.width / 2, a4.height - 44);
      ctx.restore();
      const jpgUrl = a4.toDataURL("image/jpeg", 0.94);
      const pdfBlob = sabsBuildMultiPagePdfFromJpegs([{ base64: jpgUrl.split(",")[1], width: a4.width, height: a4.height }], false);
      sabsTriggerBlobDownload(pdfBlob, "SABS_Receipt_A4_" + safeId + ".pdf");
      showStatus(isBn ? "✅ A4 সাইজের রসিদ PDF ডাউনলোড হয়েছে! যেকোনো দোকানে A4 কাগজে প্রিন্ট করা যাবে।" : "✅ A4 receipt PDF downloaded! Ready to print on A4 paper.", "ok");
    } catch (_) {
      showStatus(isBn ? "⚠️ PDF তৈরি সম্ভব হয়নি — «📄 অফলাইন মেমো (.html)» বাটন ব্যবহার করুন।" : "⚠️ PDF failed — use Offline Memo (.html).", "err");
    } finally {
      pdfBtn.disabled = false;
      if (stage && stage.parentNode) stage.parentNode.removeChild(stage);
    }
  };

  printBtn.onclick = () => {
    try {
      if (!frame.contentWindow) throw new Error("no frame");
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } catch (_) {
      showStatus(isBn ? "⚠️ প্রিন্ট ব্লক করা আছে — «📥 রসিদ PDF ডাউনলোড» ব্যবহার করুন।" : "⚠️ Print blocked — use Download PDF.", "err");
    }
  };

  syncReceiptPrintBtn = () => {
    printBtn.style.display = sabsIsDesktopLaptop() ? "inline-flex" : "none";
  };
  syncReceiptPrintBtn();
  window.addEventListener("resize", syncReceiptPrintBtn);
  if (!sabsIsDesktopLaptop()) {
    showStatus(
      isBn
        ? "📱 মোবাইলে সরাসরি প্রিন্ট বন্ধ রাখা হয়েছে — «📥 A4 PDF ডাউনলোড» বাটনে চাপ দিয়ে যেকোনো দোকানে A4 কাগজে প্রিন্ট করুন।"
        : "📱 Direct printing is laptop/desktop only — tap «📥 Download A4 PDF» to print on A4 at any shop.",
      "info"
    );
  }
  btns.appendChild(pdfBtn);
  btns.appendChild(htmlBtn);
  btns.appendChild(printBtn);
  if (editBtn) btns.appendChild(editBtn);
  btns.appendChild(closeBtn);
  bar.appendChild(title);
  bar.appendChild(btns);
  overlay.appendChild(bar);
  overlay.appendChild(statusBar);
  overlay.appendChild(frame);
  document.body.appendChild(overlay);
}

function openSabsReceiptEditModal(payment, isBn, onSaved) {
  if (!payment || !payment.id) return;
  const prev = document.getElementById("sabs-receipt-edit-modal");
  if (prev) prev.remove();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  let newProofData = "";
  let newProofName = "";

  const overlay = document.createElement("div");
  overlay.id = "sabs-receipt-edit-modal";
  overlay.style.cssText = "position:fixed;inset:0;z-index:10030;background:rgba(15,23,42,0.85);display:flex;align-items:center;justify-content:center;padding:12px;overflow-y:auto;";
  const close = () => { document.removeEventListener("keydown", onEsc); overlay.remove(); };
  const onEsc = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onEsc);
  overlay.onclick = e => { if (e.target === overlay) close(); };

  const card = document.createElement("div");
  card.style.cssText = "background:#fff;border-radius:16px;width:100%;max-width:520px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.4);max-height:92vh;display:flex;flex-direction:column;";
  const hdr = document.createElement("div");
  hdr.style.cssText = "background:linear-gradient(135deg,#881337,#b45309);color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:14px;";
  const hTitle = document.createElement("span");
  hTitle.textContent = isBn ? "✏️ রসিদ / মেমো তথ্য ইডিট করুন" : "✏️ Edit Payment Receipt / Memo";
  const xBtn = document.createElement("button");
  xBtn.type = "button"; xBtn.textContent = "✕";
  xBtn.style.cssText = "background:rgba(255,255,255,0.2);color:#fff;border:none;width:28px;height:28px;border-radius:8px;cursor:pointer;font-weight:900;";
  xBtn.onclick = close;
  hdr.appendChild(hTitle); hdr.appendChild(xBtn);

  const form = document.createElement("form");
  form.style.cssText = "padding:16px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;font-size:12px;";
  const errBox = document.createElement("div");
  errBox.style.cssText = "display:none;background:#fef2f2;color:#991b1b;border:1px solid #fecaca;padding:8px 10px;border-radius:8px;font-weight:700;";

  const mkField = (lbl, el) => {
    const w = document.createElement("div");
    const l = document.createElement("label");
    l.textContent = lbl;
    l.style.cssText = "display:block;font-weight:800;color:#475569;margin-bottom:4px;font-size:11px;";
    el.style.cssText = "width:100%;border:1px solid #cbd5e1;border-radius:9px;padding:8px 10px;font-size:12px;font-weight:600;box-sizing:border-box;";
    w.appendChild(l); w.appendChild(el); return w;
  };
  const mkInput = (type, val) => { const inp = document.createElement("input"); inp.type = type; inp.value = val == null ? "" : String(val); return inp; };

  const row1 = document.createElement("div"); row1.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";
  const amtIn = mkInput("number", payment.amount); amtIn.min = "1"; amtIn.step = "0.01"; amtIn.required = true;
  const dateIn = mkInput("date", payment.paymentDate || (payment.paidAt || "").slice(0, 10));
  row1.appendChild(mkField(isBn ? "টাকার পরিমাণ (৳) *" : "Amount (৳) *", amtIn));
  row1.appendChild(mkField(isBn ? "টাকা দেওয়ার তারিখ" : "Payment Date", dateIn));

  const row2 = document.createElement("div"); row2.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";
  const monthSel = document.createElement("select");
  months.forEach(mm => { const op = document.createElement("option"); op.value = mm; op.textContent = mm; if (mm === payment.month) op.selected = true; monthSel.appendChild(op); });
  const yearIn = mkInput("number", payment.year || new Date().getFullYear());
  row2.appendChild(mkField(isBn ? "মাস" : "Month", monthSel));
  row2.appendChild(mkField(isBn ? "বছর" : "Year", yearIn));

  const row3 = document.createElement("div"); row3.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";
  const txnIn = mkInput("text", payment.receiptNo || "");
  const phoneIn = mkInput("tel", payment.senderPhone || "");
  row3.appendChild(mkField(isBn ? "রসিদ / বিকাশ TxnID" : "Receipt / TxnID", txnIn));
  row3.appendChild(mkField(isBn ? "প্রেরকের মোবাইল" : "Sender Phone", phoneIn));

  const row4 = document.createElement("div"); row4.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";
  const typeSel = document.createElement("select");
  [["monthly_fee", isBn ? "মাসিক চাঁদা" : "Monthly Fee"],["festival_donation", isBn ? "পূজা অনুদান" : "Festival Donation"],["voluntary", isBn ? "স্বেচ্ছায় দান" : "Voluntary"],["welfare", isBn ? "সমাজকল্যাণ তহবিল" : "Welfare"]].forEach(([v, t]) => {
    const op = document.createElement("option"); op.value = v; op.textContent = t; if (v === (payment.paymentType || "monthly_fee")) op.selected = true; typeSel.appendChild(op);
  });
  const methodIn = mkInput("text", payment.paymentMethod || "bKash");
  row4.appendChild(mkField(isBn ? "চাঁদার ধরন" : "Category", typeSel));
  row4.appendChild(mkField(isBn ? "পেমেন্ট মাধ্যম" : "Method", methodIn));

  const noteIn = document.createElement("textarea"); noteIn.rows = 2; noteIn.value = payment.memoNote || "";
  noteIn.placeholder = isBn ? "রসিদ / মেমো নোট (যেমন: অগ্রিম ২ মাসের চাঁদা সমন্বয়)" : "Optional memo note...";

  const proofIn = document.createElement("input"); proofIn.type = "file"; proofIn.accept = "image/png,image/jpeg,image/webp,image/gif,application/pdf,.pdf";
  proofIn.onchange = ev => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) { errBox.style.display = "block"; errBox.textContent = isBn ? "ফাইলের সাইজ ৪.৫MB এর কম হতে হবে।" : "File must be under 4.5MB."; ev.target.value = ""; return; }
    const rd = new FileReader();
    rd.onloadend = () => { if (typeof rd.result === "string") { newProofData = rd.result; newProofName = file.name || "proof"; } };
    rd.readAsDataURL(file);
  };

  const notifyWrap = document.createElement("label");
  notifyWrap.style.cssText = "display:flex;align-items:center;gap:6px;font-weight:700;color:#065f46;font-size:11.5px;cursor:pointer;";
  const notifyChk = document.createElement("input"); notifyChk.type = "checkbox"; notifyChk.checked = true;
  notifyWrap.appendChild(notifyChk);
  const ntSpan = document.createElement("span"); ntSpan.textContent = isBn ? "সদস্যকে রসিদ সংশোধনের নোটিফিকেশন পাঠান" : "Notify member about receipt update";
  notifyWrap.appendChild(ntSpan);

  const info = document.createElement("div");
  info.style.cssText = "background:#f8fafc;border:1px solid #e2e8f0;padding:8px 10px;border-radius:8px;font-size:11px;color:#334155;font-weight:700;";
  info.textContent = (isBn ? "সদস্য: " : "Member: ") + (payment.memberName || payment.memberId) + " (" + payment.memberId + ") • v" + (Number(payment.revision) || 1);

  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;gap:8px;margin-top:4px;";
  const cancelBtn = document.createElement("button"); cancelBtn.type = "button"; cancelBtn.textContent = isBn ? "বাতিল" : "Cancel";
  cancelBtn.style.cssText = "flex:1;padding:10px;border-radius:10px;border:1px solid #cbd5e1;background:#f1f5f9;color:#334155;font-weight:800;cursor:pointer;";
  cancelBtn.onclick = close;
  const saveBtn = document.createElement("button"); saveBtn.type = "submit"; saveBtn.textContent = isBn ? "✅ পরিবর্তন সংরক্ষণ করুন" : "✅ Save Changes";
  saveBtn.style.cssText = "flex:2;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#059669,#047857);color:#fff;font-weight:800;cursor:pointer;";
  actions.appendChild(cancelBtn); actions.appendChild(saveBtn);

  form.onsubmit = async ev => {
    ev.preventDefault();
    errBox.style.display = "none";
    saveBtn.disabled = true;
    saveBtn.textContent = isBn ? "সংরক্ষণ হচ্ছে..." : "Saving...";
    try {
      const payload = {
        paymentId: payment.id,
        amount: Number(amtIn.value),
        paymentDate: dateIn.value || undefined,
        month: monthSel.value,
        year: Number(yearIn.value),
        paymentType: typeSel.value,
        receiptNo: txnIn.value.trim().toUpperCase(),
        senderPhone: phoneIn.value.trim(),
        paymentMethod: methodIn.value.trim(),
        memoNote: noteIn.value.trim(),
        notifyMember: notifyChk.checked
      };
      if (newProofData) { payload.proofImage = newProofData; payload.proofName = newProofName; }
      const r = await fetch("/api/payments/update", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Update failed");
      window.dispatchEvent(new CustomEvent("sabs:refresh-notifications"));
      close();
      if (onSaved) onSaved(data.payment);
    } catch (e) {
      errBox.style.display = "block";
      errBox.textContent = e.message || (isBn ? "আপডেট ব্যর্থ হয়েছে।" : "Update failed.");
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = isBn ? "✅ পরিবর্তন সংরক্ষণ করুন" : "✅ Save Changes";
    }
  };

  form.appendChild(info);
  form.appendChild(errBox);
  form.appendChild(row1);
  form.appendChild(row2);
  form.appendChild(row3);
  form.appendChild(row4);
  form.appendChild(mkField(isBn ? "মেমো নোট / মন্তব্য" : "Memo Note", noteIn));
  form.appendChild(mkField(isBn ? "নতুন প্রমাণ ফাইল (ঐচ্ছিক — ছবি বা PDF)" : "Replace Proof (Optional — Image/PDF)", proofIn));
  form.appendChild(notifyWrap);
  form.appendChild(actions);

  card.appendChild(hdr);
  card.appendChild(form);
  overlay.appendChild(card);
  document.body.appendChild(overlay);
}

function sabsPlayNotifChime() {
  try {
    if (localStorage.getItem("sabs_notif_sound") === "off") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
    setTimeout(() => { try { ctx.close(); } catch (_) {} }, 500);
  } catch (_) {}
}
function sabsNotifIsEnabled() {
  try { return localStorage.getItem("sabs_notif_enabled") !== "off"; } catch (_) { return true; }
}
function sabsNotifSoundIsOn() {
  try { return localStorage.getItem("sabs_notif_sound") !== "off"; } catch (_) { return true; }
}
function sabsTryDeviceNotify(title, body) {
  try {
    if (!sabsNotifIsEnabled()) return false;
    if (typeof window === "undefined" || !("Notification" in window)) return false;
    if (window.Notification.permission !== "granted") return false;
    new window.Notification(String(title || "সাদীনগর অগ্নি বীর সংঘ"), {
      body: String(body || ""),
      icon: "/assets/aistudio/sabs-logo-transparent.png",
      tag: "sabs-notif"
    });
    return true;
  } catch (_) {
    return false;
  }
}
function sabsEmitToast(notif) {
  try {
    window.dispatchEvent(new CustomEvent("sabs:show-toast", { detail: notif }));
  } catch (_) {}
}

function SabsNotificationSettingsCard({ lang: l }) {
  const isBn = l === "bn";
  const [enabled, setEnabled] = M.useState(() => sabsNotifIsEnabled());
  const [soundOn, setSoundOn] = M.useState(() => sabsNotifSoundIsOn());
  const [perm, setPerm] = M.useState(() => {
    try { return typeof window !== "undefined" && "Notification" in window ? window.Notification.permission : "unsupported"; }
    catch (_) { return "unsupported"; }
  });
  const [msg, setMsg] = M.useState("");

  const toggleEnabled = async () => {
    setMsg("");
    if (enabled) {
      try { localStorage.setItem("sabs_notif_enabled", "off"); } catch (_) {}
      setEnabled(!1);
      setMsg(isBn ? "অ্যাপ নোটিফিকেশন সাময়িকভাবে বন্ধ করা হয়েছে।" : "Notifications paused.");
      return;
    }
    try { localStorage.setItem("sabs_notif_enabled", "on"); } catch (_) {}
    setEnabled(!0);
    if (typeof window !== "undefined" && "Notification" in window && window.Notification.permission === "default") {
      try {
        const res = await window.Notification.requestPermission();
        setPerm(res);
        setMsg(res === "granted"
          ? (isBn ? "✅ অ্যাপ ও ডিভাইস নোটিফিকেশন দুটোই চালু হয়েছে!" : "✅ App & device notifications enabled!")
          : (isBn ? "ℹ️ ইন-অ্যাপ নোটিফিকেশন (🔔 ও পপআপ) চালু আছে; ব্রাউজার পপআপ অনুমতি দেওয়া হয়নি।" : "ℹ️ In-app notifications active."));
        return;
      } catch (_) {}
    }
    setMsg(isBn ? "✅ অ্যাপ নোটিফিকেশন চালু করা হয়েছে!" : "✅ App notifications enabled!");
  };

  const inFrame = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();
  const requestDevicePerm = async () => {
    setMsg("");
    try { localStorage.setItem("sabs_notif_enabled", "on"); } catch (_) {}
    setEnabled(!0);
    sabsPlayNotifChime();
    if (inFrame) {
      const m = isBn
        ? "ℹ️ ইন-অ্যাপ নোটিফিকেশন (🔔 বেল, টোস্ট ও সাউন্ড) চালু আছে! প্রিভিউ ফ্রেমে ব্রাউজার বাইরের ডিভাইস পপআপ ব্লক করে রাখে—ফোনের উপরের বারের পপআপ পেতে অ্যাপটি পাবলিক করে সরাসরি আলাদা ব্রাউজার ট্যাবে খুলুন।"
        : "ℹ️ In-app notifications (bell, toast & sound) are ON! Preview iframes block OS popups—open the published app in a standalone browser tab to enable device popups.";
      setMsg(m);
      sabsEmitToast({ id: "FRAME-" + Date.now(), type: "info", title: isBn ? "🔔 ইন-অ্যাপ নোটিফিকেশন চালু আছে" : "🔔 In-App Notifications ON", message: m, createdAt: new Date().toISOString() });
      return;
    }
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPerm("unsupported");
      setMsg(isBn ? "ℹ️ এই ব্রাউজারে ডিভাইস পপআপ সমর্থিত নয়, তবে ইন-অ্যাপ 🔔 ও টোস্ট নোটিফিকেশন চালু থাকবে।" : "ℹ️ Device popup unsupported; in-app notifications stay active.");
      return;
    }
    try {
      const res = await window.Notification.requestPermission();
      setPerm(res);
      if (res === "granted") {
        sabsTryDeviceNotify(isBn ? "সাদীনগর অগ্নি বীর সংঘ" : "SABS Portal", isBn ? "ডিভাইস নোটিফিকেশন সফলভাবে চালু হয়েছে!" : "Device notifications are active!");
        setMsg(isBn ? "✅ অ্যাপ ও ডিভাইস নোটিফিকেশন সফলভাবে চালু হয়েছে!" : "✅ Device notifications enabled!");
      } else {
        setMsg(isBn ? "⚠️ ব্রাউজার সেটিংসে নোটিফিকেশন ব্লক করা আছে (তালা/সেটিংস আইকন থেকে Allow করুন)। তবে অ্যাপের ভেতরের 🔔 নোটিফিকেশন ও টোস্ট এখনই চালু আছে!" : "⚠️ Browser permission blocked (allow from browser site settings). In-app alerts remain active!");
      }
    } catch (_) {
      setMsg(isBn ? "⚠️ এই ভিউতে ব্রাউজার পপআপ ব্লক — ইন-অ্যাপ 🔔 নোটিফিকেশন কাজ করবে।" : "⚠️ Browser popup blocked here; in-app alerts remain active.");
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    try { localStorage.setItem("sabs_notif_sound", next ? "on" : "off"); } catch (_) {}
    if (next) sabsPlayNotifChime();
  };

  const sendTest = () => {
    const sample = {
      id: "TEST-" + Date.now(),
      type: "info",
      title: isBn ? "🔔 টেস্ট অ্যাপ নোটিফিকেশন" : "🔔 Test App Notification",
      message: isBn ? "আপনার নোটিফিকেশন সিস্টেম সঠিকভাবে কাজ করছে! পেমেন্ট অনুমোদন, রসিদ ও নতুন নোটিশ এখানে পাবেন।" : "Your notification system is working smoothly!",
      createdAt: new Date().toISOString()
    };
    sabsEmitToast(sample);
    sabsPlayNotifChime();
    sabsTryDeviceNotify(sample.title, sample.message);
    setMsg(isBn ? "✅ টেস্ট নোটিফিকেশন পাঠানো হয়েছে — স্ক্রিনে দেখুন!" : "✅ Test notification sent!");
  };

  return c.jsxs("div", {
    className: "bg-white rounded-3xl border border-amber-200 p-5 shadow-xs space-y-4",
    children: [
      c.jsxs("div", {
        className: "flex flex-wrap items-center justify-between gap-2",
        children: [
          c.jsxs("div", {
            className: "flex items-center gap-2.5",
            children: [
              c.jsx("span", { style: { fontSize: "22px" }, children: "🔔" }),
              c.jsxs("div", {
                children: [
                  c.jsx("h3", { className: "font-black text-sm text-slate-900", children: isBn ? "অ্যাপ নোটিফিকেশন সেটিংস" : "App Notification Settings" }),
                  c.jsx("p", { className: "text-[11px] text-slate-600 font-semibold", children: isBn ? "পেমেন্ট গ্রহণ, রসিদ/মেমো, নতুন নোটিশ ও সভার খবর সাথে সাথে পান।" : "Get instant alerts for approved payments, receipts, notices & meetings." })
                ]
              })
            ]
          }),
          c.jsx("span", {
            style: { fontSize: "10.5px", fontWeight: 800, padding: "4px 10px", borderRadius: "99px", background: enabled ? "#ecfdf5" : "#fef2f2", color: enabled ? "#065f46" : "#991b1b", border: enabled ? "1px solid #a7f3d0" : "1px solid #fecaca" },
            children: enabled ? (isBn ? "● চালু আছে" : "● Active") : (isBn ? "● বন্ধ আছে" : "● Off")
          })
        ]
      }),
      c.jsxs("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "8px" },
        children: [
          c.jsx("button", {
            type: "button",
            onClick: toggleEnabled,
            className: "px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all shadow-xs " + (enabled ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300" : "bg-emerald-600 hover:bg-emerald-700 text-white"),
            children: enabled ? (isBn ? "🔕 নোটিফিকেশন বন্ধ করুন" : "🔕 Turn Off") : (isBn ? "🔔 নোটিফিকেশন চালু করুন" : "🔔 Turn On")
          }),
          perm !== "granted" && c.jsx("button", {
            type: "button",
            onClick: requestDevicePerm,
            className: "px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold cursor-pointer transition-all shadow-xs",
            children: isBn ? "📲 ডিভাইস পপআপ অনুমতি দিন" : "📲 Allow Device Popups"
          }),
          c.jsx("button", {
            type: "button",
            onClick: toggleSound,
            className: "px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer",
            children: soundOn ? (isBn ? "🔊 সাউন্ড: চালু" : "🔊 Sound: On") : (isBn ? "🔇 সাউন্ড: বন্ধ" : "🔇 Sound: Off")
          }),
          c.jsx("button", {
            type: "button",
            onClick: sendTest,
            className: "px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer shadow-xs",
            children: isBn ? "✨ টেস্ট নোটিফিকেশন" : "✨ Test Alert"
          })
        ]
      }),
      msg && c.jsx("div", {
        style: { padding: "8px 12px", borderRadius: "10px", background: "#fffbeb", border: "1px solid #fde68a", color: "#92400e", fontSize: "11.5px", fontWeight: 700 },
        children: msg
      })
    ]
  });
}

function SabsNotificationBell({ currentUser: cu, lang: l, onOpenLedger }) {
  const isBn = l === "bn";
  const [open, setOpen] = M.useState(!1);
  const [items, setItems] = M.useState([]);
  const [unread, setUnread] = M.useState(0);
  const [busyId, setBusyId] = M.useState("");
  const [toast, setToast] = M.useState(null);
  const [perm, setPerm] = M.useState(() => {
    try { return typeof window !== "undefined" && "Notification" in window ? window.Notification.permission : "unsupported"; }
    catch (_) { return "unsupported"; }
  });
  const seenKey = cu && cu.id ? "sabs_seen_notif_" + cu.id : "";
  const initializedRef = M.useRef(!1);
  const toastTimerRef = M.useRef(null);

  const displayToast = M.useCallback(n => {
    if (!n) return;
    setToast(n);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 7000);
  }, []);

  const load = M.useCallback(() => {
    if (!cu || !cu.id) return;
    fetch("/api/notifications").then(r => r.ok ? r.json() : null).then(d => {
      if (d && Array.isArray(d.notifications)) {
        setItems(d.notifications);
        setUnread(Number(d.unreadCount) || 0);
        // Show live floating toast + device notification for brand-new unread items
        const prevSeenRaw = seenKey ? (localStorage.getItem(seenKey) || "") : "";
        const prevSeen = new Set(prevSeenRaw ? prevSeenRaw.split(",") : []);
        const currentUnread = d.notifications.filter(it => !it.read);
        if (initializedRef.current && sabsNotifIsEnabled()) {
          const fresh = currentUnread.filter(it => !prevSeen.has(it.id));
          if (fresh.length > 0) {
            displayToast(fresh[0]);
            sabsPlayNotifChime();
            sabsTryDeviceNotify(fresh[0].title, fresh[0].message);
          }
        }
        initializedRef.current = !0;
        if (seenKey) {
          try {
            const ids = d.notifications.slice(0, 60).map(it => it.id).join(",");
            localStorage.setItem(seenKey, ids);
          } catch (_) {}
        }
      }
    }).catch(() => {});
  }, [cu && cu.id, seenKey, displayToast]);

  M.useEffect(() => {
    initializedRef.current = !1;
    load();
    const timer = setInterval(load, 20000);
    const handler = () => load();
    const toastHandler = ev => { if (ev && ev.detail) displayToast(ev.detail); };
    window.addEventListener("sabs:refresh-notifications", handler);
    window.addEventListener("sabs:show-toast", toastHandler);
    window.addEventListener("focus", handler);
    return () => {
      clearInterval(timer);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      window.removeEventListener("sabs:refresh-notifications", handler);
      window.removeEventListener("sabs:show-toast", toastHandler);
      window.removeEventListener("focus", handler);
    };
  }, [load, displayToast]);

  const markAllRead = () => {
    fetch("/api/notifications/read", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ all: true }) })
      .then(() => { setUnread(0); setItems(prev => prev.map(it => ({ ...it, read: true }))); })
      .catch(() => {});
  };

  const inFrameBell = (() => { try { return window.self !== window.top; } catch (_) { return true; } })();
  const [bellNotice, setBellNotice] = M.useState("");
  const [confirmClear, setConfirmClear] = M.useState(!1);
  const [clearing, setClearing] = M.useState(!1);
  const clearAllNotifications = async () => {
    setClearing(!0);
    try {
      const r = await fetch("/api/notifications/clear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ all: true })
      });
      if (r.ok) {
        setItems([]);
        setUnread(0);
        setToast(null);
        setConfirmClear(!1);
        if (seenKey) { try { localStorage.removeItem(seenKey); } catch (_) {} }
        setBellNotice(isBn ? "✅ সব নোটিফিকেশন ক্লিয়ার করা হয়েছে।" : "✅ All notifications cleared.");
      }
    } catch (_) {} finally {
      setClearing(!1);
    }
  };
  const deleteOneNotification = async (notifId) => {
    if (!notifId) return;
    setBusyId(notifId);
    try {
      const r = await fetch("/api/notifications/clear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: notifId })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        setItems(prev => prev.filter(it => it.id !== notifId));
        if (typeof j.unreadCount === "number") setUnread(j.unreadCount);
      }
    } catch (_) {} finally {
      setBusyId("");
    }
  };
  const enablePopupFromBell = async () => {
    setBellNotice("");
    try { localStorage.setItem("sabs_notif_enabled", "on"); } catch (_) {}
    sabsPlayNotifChime();
    if (inFrameBell) {
      const msg = isBn
        ? "ℹ️ ইন-অ্যাপ নোটিফিকেশন (🔔 ও টোস্ট পপআপ) এখনই চালু আছে! প্রিভিউ ফ্রেমে ব্রাউজার বাইরের ডিভাইস পপআপ ব্লক রাখে—পাবলিক করে সরাসরি ব্রাউজার ট্যাবে খুললে বাইরের পপআপও চালু হবে।"
        : "ℹ️ In-app alerts are ON! Preview iframes block OS popups—open in a standalone tab after publishing for device popups.";
      setBellNotice(msg);
      displayToast({ id: "INAPP-" + Date.now(), type: "info", title: isBn ? "🔔 ইন-অ্যাপ নোটিফিকেশন চালু আছে" : "🔔 In-App Alerts Active", message: msg });
      return;
    }
    if (typeof window === "undefined" || !("Notification" in window)) {
      const msg = isBn ? "ℹ️ এই ব্রাউজারে ডিভাইস পপআপ সমর্থিত নয়, তবে অ্যাপের ভেতরেই 🔔 ও পপআপ বার্তা পাবেন।" : "ℹ️ Device popup unavailable; in-app alerts are active.";
      setBellNotice(msg);
      displayToast({ id: "UNSUP", type: "info", title: isBn ? "🔔 ইন-অ্যাপ নোটিফিকেশন চালু আছে" : "🔔 In-App Active", message: msg });
      return;
    }
    try {
      const res = await window.Notification.requestPermission();
      setPerm(res);
      if (res === "granted") {
        sabsTryDeviceNotify(isBn ? "সাদীনগর অগ্নি বীর সংঘ" : "SABS Portal", isBn ? "অ্যাপ নোটিফিকেশন চালু হয়েছে!" : "Notifications enabled!");
        setBellNotice(isBn ? "✅ অ্যাপ ও ডিভাইস নোটিফিকেশন সফলভাবে চালু হয়েছে!" : "✅ Notifications enabled!");
        displayToast({ id: "EN", type: "info", title: isBn ? "✅ নোটিফিকেশন চালু হয়েছে!" : "✅ Notifications enabled!", message: isBn ? "এখন থেকে পেমেন্ট, রসিদ ও নোটিশের আপডেট সাথে সাথে পাবেন।" : "You will receive instant alerts." });
      } else {
        const msg = isBn ? "⚠️ ব্রাউজার সেটিংস থেকে নোটিফিকেশন Allow করতে হবে। আপাতত অ্যাপের ভেতরের 🔔 ও টোস্ট নোটিফিকেশন চালু আছে!" : "⚠️ Please Allow notifications in browser settings. In-app alerts remain active!";
        setBellNotice(msg);
        displayToast({ id: "DENY", type: "info", title: isBn ? "🔔 ইন-অ্যাপ নোটিফিকেশন চালু আছে" : "🔔 In-App Active", message: msg });
      }
    } catch (_) {
      const msg = isBn ? "⚠️ ব্রাউজার পপআপ ব্লক করেছে, তবে অ্যাপের ভেতরের 🔔 ও টোস্ট নোটিফিকেশন চালু আছে!" : "⚠️ Browser blocked popup; in-app alerts are active!";
      setBellNotice(msg);
      displayToast({ id: "ERR", type: "info", title: isBn ? "🔔 ইন-অ্যাপ নোটিফিকেশন চালু আছে" : "🔔 In-App Active", message: msg });
    }
  };

  const openReceiptFromNotif = async (notif) => {
    if (!notif.paymentId) return;
    setBusyId(notif.id);
    try {
      const r = await fetch("/api/payments/" + encodeURIComponent(notif.paymentId) + "/receipt");
      const d = await r.json();
      if (!r.ok) return;
      if (!notif.read) {
        fetch("/api/notifications/read", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: notif.id }) }).catch(() => {});
        setItems(prev => prev.map(it => it.id === notif.id ? { ...it, read: true } : it));
        setUnread(u => Math.max(0, u - 1));
      }
      setOpen(!1);
      setToast(null);
      openSabsPaymentReceipt(d.payment, d.member, isBn, {
        canEdit: sabsIsPaymentVerifier(cu),
        onUpdated: () => load()
      });
    } catch (_) {} finally {
      setBusyId("");
    }
  };

  return c.jsxs("div", {
    className: "relative",
    children: [
      c.jsxs("button", {
        type: "button",
        onClick: () => { setOpen(o => !o); load(); },
        className: "relative inline-flex items-center gap-1 px-2.5 py-2 border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl transition-all shadow-sm cursor-pointer text-xs font-black",
        title: isBn ? "অ্যাপ নোটিফিকেশন ও রসিদ" : "App Notifications & Receipts",
        children: [
          c.jsx("span", { children: "🔔" }),
          unread > 0 && c.jsx("span", {
            style: { position: "absolute", top: "-6px", right: "-6px", minWidth: "18px", height: "18px", padding: "0 4px", borderRadius: "99px", background: "#dc2626", color: "#fff", fontSize: "10px", fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #fff" },
            children: unread > 9 ? "9+" : unread
          })
        ]
      }),
      toast && c.jsxs("div", {
        style: { position: "fixed", bottom: "18px", right: "16px", left: "16px", maxWidth: "360px", marginLeft: "auto", zIndex: 10040, background: "linear-gradient(135deg,#0f172a,#1e293b)", color: "#fff", borderRadius: "14px", padding: "12px 14px", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", border: "2px solid #f59e0b", display: "flex", flexDirection: "column", gap: "6px" },
        children: [
          c.jsxs("div", {
            style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" },
            children: [
              c.jsx("div", { style: { fontWeight: 800, fontSize: "12.5px", color: "#fde68a" }, children: toast.title }),
              c.jsx("button", { type: "button", onClick: () => setToast(null), style: { background: "rgba(255,255,255,0.16)", color: "#fff", border: "none", borderRadius: "6px", width: "22px", height: "22px", fontSize: "11px", fontWeight: 900, cursor: "pointer", flexShrink: 0 }, children: "✕" })
            ]
          }),
          c.jsx("div", { style: { fontSize: "11.5px", color: "#e2e8f0", lineHeight: 1.4 }, children: toast.message }),
          (toast.type === "payment_approved" || toast.type === "payment_updated") && toast.paymentId && c.jsx("button", {
            type: "button",
            onClick: () => openReceiptFromNotif(toast),
            style: { alignSelf: "flex-start", background: "#059669", color: "#fff", border: "none", padding: "5px 12px", borderRadius: "8px", fontSize: "11px", fontWeight: 800, cursor: "pointer", marginTop: "2px" },
            children: isBn ? "🧾 রসিদ / মেমো দেখুন" : "🧾 View Receipt"
          }),
          toast.type === "payment_pending" && onOpenLedger && c.jsx("button", {
            type: "button",
            onClick: () => { setToast(null); onOpenLedger(); },
            style: { alignSelf: "flex-start", background: "#d97706", color: "#fff", border: "none", padding: "5px 12px", borderRadius: "8px", fontSize: "11px", fontWeight: 800, cursor: "pointer", marginTop: "2px" },
            children: isBn ? "চাঁদা খাতায় যাচাই করুন →" : "Verify in Ledger →"
          })
        ]
      }),
      open && c.jsx("div", {
        onClick: e => { if (e.target === e.currentTarget) setOpen(!1); },
        style: { position: "fixed", inset: 0, zIndex: 9990, background: "rgba(15,23,42,0.5)", display: "flex", alignItems: "flex-start", justifyContent: "flex-end", padding: "64px 12px 12px" },
        children: c.jsxs("div", {
          style: { width: "100%", maxWidth: "390px", maxHeight: "78vh", background: "#fff", borderRadius: "16px", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", border: "2px solid #fde68a" },
          children: [
            c.jsxs("div", {
              style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "linear-gradient(135deg,#881337,#991b1b)", color: "#fff", gap: "6px" },
              children: [
                c.jsxs("span", { style: { fontWeight: 800, fontSize: "13px" }, children: ["🔔 ", isBn ? "অ্যাপ নোটিফিকেশন" : "App Notifications", unread > 0 ? " (" + unread + ")" : ""] }),
                c.jsxs("div", {
                  style: { display: "flex", gap: "6px", alignItems: "center" },
                  children: [
                    unread > 0 && c.jsx("button", { type: "button", onClick: markAllRead, style: { background: "rgba(255,255,255,0.2)", color: "#fff", border: "none", padding: "4px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }, children: isBn ? "সব পড়া হয়েছে" : "Mark read" }),
                    items.length > 0 && c.jsx("button", { type: "button", onClick: () => setConfirmClear(v => !v), disabled: clearing, style: { background: "rgba(254,202,202,0.25)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "4px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }, children: isBn ? "🧹 ক্লিয়ার" : "🧹 Clear" }),
                    c.jsx("button", { type: "button", onClick: () => { setOpen(!1); setConfirmClear(!1); }, style: { background: "rgba(255,255,255,0.2)", color: "#fff", border: "none", padding: "4px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: 900, cursor: "pointer" }, children: "✕" })
                  ]
                })
              ]
            }),
            perm !== "granted" && c.jsxs("div", {
              style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", padding: "8px 12px", background: "#fffbeb", borderBottom: "1px solid #fde68a", fontSize: "11px", flexWrap: "wrap" },
              children: [
                c.jsx("span", { style: { color: "#92400e", fontWeight: 700 }, children: inFrameBell ? (isBn ? "● ইন-অ্যাপ নোটিফিকেশন চালু আছে" : "● In-app alerts active") : (isBn ? "তাৎক্ষণিক পপআপ নোটিফিকেশন চালু করুন:" : "Enable instant popups:") }),
                c.jsxs("div", {
                  style: { display: "flex", gap: "5px" },
                  children: [
                    c.jsx("button", { type: "button", onClick: enablePopupFromBell, style: { background: "#d97706", color: "#fff", border: "none", padding: "4px 9px", borderRadius: "7px", fontSize: "10.5px", fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }, children: inFrameBell ? (isBn ? "বিস্তারিত" : "Info") : (isBn ? "চালু করুন" : "Enable") }),
                    c.jsx("button", { type: "button", onClick: () => { sabsPlayNotifChime(); displayToast({ id: "TST-" + Date.now(), type: "info", title: isBn ? "🔔 টেস্ট নোটিফিকেশন" : "🔔 Test Alert", message: isBn ? "অ্যাপ নোটিফিকেশন সঠিকভাবে কাজ করছে!" : "In-app alerts are working!" }); }, style: { background: "#059669", color: "#fff", border: "none", padding: "4px 9px", borderRadius: "7px", fontSize: "10.5px", fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }, children: isBn ? "টেস্ট" : "Test" })
                  ]
                })
              ]
            }),
            confirmClear && items.length > 0 && c.jsxs("div", {
              style: { padding: "9px 12px", background: "#fef2f2", borderBottom: "1px solid #fecaca", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" },
              children: [
                c.jsx("span", { style: { fontSize: "11px", fontWeight: 800, color: "#991b1b" }, children: isBn ? "সব নোটিফিকেশন মুছে ফেলবেন?" : "Clear all notifications?" }),
                c.jsxs("div", {
                  style: { display: "flex", gap: "6px" },
                  children: [
                    c.jsx("button", { type: "button", disabled: clearing, onClick: clearAllNotifications, style: { background: "#dc2626", color: "#fff", border: "none", padding: "4px 10px", borderRadius: "6px", fontSize: "10.5px", fontWeight: 800, cursor: "pointer", opacity: clearing ? 0.6 : 1 }, children: clearing ? (isBn ? "মুছছে..." : "Clearing...") : (isBn ? "হ্যাঁ, মুছুন" : "Yes, clear") }),
                    c.jsx("button", { type: "button", onClick: () => setConfirmClear(!1), style: { background: "#fff", color: "#334155", border: "1px solid #cbd5e1", padding: "4px 9px", borderRadius: "6px", fontSize: "10.5px", fontWeight: 700, cursor: "pointer" }, children: isBn ? "বাতিল" : "Cancel" })
                  ]
                })
              ]
            }),
            bellNotice && c.jsx("div", {
              style: { padding: "8px 12px", background: "#eff6ff", color: "#1e3a8a", borderBottom: "1px solid #bfdbfe", fontSize: "11px", fontWeight: 700, lineHeight: 1.4 },
              children: bellNotice
            }),
            c.jsx("div", {
              style: { overflowY: "auto", padding: "10px", display: "flex", flexDirection: "column", gap: "8px", flex: 1 },
              children: items.length === 0
                ? c.jsx("div", { style: { textAlign: "center", padding: "28px 12px", color: "#64748b", fontSize: "12px", fontWeight: 700 }, children: isBn ? "এখনো কোনো নোটিফিকেশন আসেনি। পেমেন্ট গ্রহণ, রসিদ ও নতুন নোটিশ এখানে সাথে সাথে দেখা যাবে।" : "No notifications yet." })
                : items.map(n => c.jsxs("div", {
                    style: { padding: "10px 12px", borderRadius: "12px", border: n.read ? "1px solid #e2e8f0" : "2px solid #f59e0b", background: n.read ? "#f8fafc" : "#fffbeb", fontSize: "11.5px" },
                    children: [
                      c.jsxs("div", {
                        style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "6px" },
                        children: [
                          c.jsx("div", { style: { fontWeight: 800, color: n.type === "payment_approved" ? "#065f46" : n.type === "payment_rejected" ? "#991b1b" : "#0f172a", flex: 1 }, children: n.title }),
                          c.jsx("button", {
                            type: "button",
                            disabled: busyId === n.id,
                            onClick: () => deleteOneNotification(n.id),
                            title: isBn ? "এই নোটিফিকেশনটি মুছুন" : "Remove notification",
                            style: { background: "transparent", color: "#94a3b8", border: "none", padding: "0 4px", fontSize: "12px", fontWeight: 900, cursor: "pointer", lineHeight: 1, flexShrink: 0 },
                            children: "✕"
                          })
                        ]
                      }),
                      c.jsx("div", { style: { color: "#334155", marginTop: "3px", lineHeight: 1.45 }, children: n.message }),
                      c.jsxs("div", {
                        style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "7px", gap: "6px", flexWrap: "wrap" },
                        children: [
                          c.jsx("span", { style: { fontSize: "10px", color: "#64748b" }, children: sabsFormatSafeDate(n.createdAt, "") }),
                          (n.type === "payment_approved" || n.type === "payment_updated") && n.paymentId && c.jsx("button", {
                            type: "button",
                            disabled: busyId === n.id,
                            onClick: () => openReceiptFromNotif(n),
                            style: { background: "#047857", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "8px", fontSize: "10.5px", fontWeight: 800, cursor: "pointer" },
                            children: busyId === n.id ? "..." : (isBn ? "🧾 রসিদ / মেমো দেখুন" : "🧾 View Receipt")
                          }),
                          n.type === "payment_pending" && onOpenLedger && c.jsx("button", {
                            type: "button",
                            onClick: () => { setOpen(!1); onOpenLedger(); },
                            style: { background: "#b45309", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "8px", fontSize: "10.5px", fontWeight: 800, cursor: "pointer" },
                            children: isBn ? "চাঁদা খাতায় যাচাই করুন →" : "Verify in Ledger →"
                          })
                        ]
                      })
                    ]
                  }, n.id))
            })
          ]
        })
      })
    ]
  });
}
