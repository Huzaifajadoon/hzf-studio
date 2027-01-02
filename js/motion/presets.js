(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.HZFMotionPresets=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const presets={
cinema_rise:{label:"Cinema Rise",duration:4,easing:"easeOutCubic",text:"rise_fade",data:"grow_count",photo:"locked"},
data_reveal:{label:"Data Reveal",duration:3.6,easing:"easeOutQuart",text:"fade_up",data:"bar_grow",photo:"locked"},
editorial_wipe:{label:"Editorial Wipe",duration:3.2,easing:"easeInOutCubic",text:"wipe_reveal",data:"stagger_fade",photo:"locked"},
ken_burns_calm:{label:"Ken Burns Calm",duration:5,easing:"linear",text:"soft_fade",data:"soft_reveal",photo:"locked"},
score_pop:{label:"Score Pop",duration:2.8,easing:"easeOutBack",text:"pop_fade",data:"count_pop",photo:"locked"},
static_still:{label:"Static Still",duration:0,easing:"linear",text:"none",data:"none",photo:"locked"}
};
return Object.freeze(Object.fromEntries(Object.entries(presets).map(([k,v])=>[k,Object.freeze(v)])));
});
