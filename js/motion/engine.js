(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.HZFMotionEngine=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,Number(n)||0));
const easing={
linear:p=>p,
easeOutCubic:p=>1-Math.pow(1-p,3),
easeInOutCubic:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
easeOutQuart:p=>1-Math.pow(1-p,4),
easeOutBack:p=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2);}
};
function progressAt(time,delay,duration,name="easeOutCubic"){
const d=Math.max(.001,Number(duration)||.001),raw=clamp((Number(time)-Math.max(0,Number(delay)||0))/d),fn=easing[name]||easing.easeOutCubic;
return {raw,eased:Math.max(-.25,Math.min(1.25,fn(raw))),complete:raw>=1};
}
const interpolate=(from,to,p)=>Number(from)+(Number(to)-Number(from))*Number(p);
function evaluateTrack(track,time){const p=progressAt(time,track.delay,track.duration,track.easing);return {value:interpolate(track.from,track.to,p.eased),...p};}
const frameTime=(frame,fps)=>Math.max(0,Number(frame)||0)/Math.max(1,Number(fps)||30);
return Object.freeze({clamp,easing:Object.freeze(easing),progressAt,interpolate,evaluateTrack,frameTime});
});
