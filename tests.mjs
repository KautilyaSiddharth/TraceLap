import assert from 'node:assert/strict';
import {patchAt,match,metrics} from './dist/tracker.js';
function make(x,y){const width=96,height=72,data=new Uint8ClampedArray(width*height*4);for(let i=0;i<data.length;i+=4){data[i]=15;data[i+1]=26;data[i+2]=31;data[i+3]=255;}for(let dy=-7;dy<=7;dy++)for(let dx=-7;dx<=7;dx++){const i=((y+dy)*width+x+dx)*4;data[i]=100+dx*5;data[i+1]=140+dy*6;data[i+2]=210;}return{width,height,data};}
const old=make(31,30),newF=make(37,34),template=patchAt(old,31,30,9);
const p=match(newF,template,{x:31,y:30},{x:35,y:33},9,20);
assert.equal(p.x,37);assert.equal(p.y,34);assert.equal(patchAt(old,2,2,9),null);
const m=metrics([{t:0,x:0,y:0},{t:1,x:3,y:4},{t:2,x:6,y:8}],.1);assert.equal(m.distance,1);assert.equal(m.peak,.5);assert.equal(m.series[2].dy,-.8);console.log('All tracker and metric tests passed.');
