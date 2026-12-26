// Browser-independent tracking primitives. Coordinates are processed-frame pixels.
export function patchAt(frame,x,y,r){
 const {data,width,height}=frame, out=[];
 if(x-r<0||y-r<0||x+r>=width||y+r>=height)return null;
 for(let dy=-r;dy<=r;dy+=2)for(let dx=-r;dx<=r;dx+=2){
  const i=((y+dy)*width+x+dx)*4;out.push(data[i],data[i+1],data[i+2]);
 }return out;
}
export function difference(a,b){if(!a||!b||a.length!==b.length)return Infinity;let s=0;for(let i=0;i<a.length;i++)s+=Math.abs(a[i]-b[i]);return s/a.length;}
export function match(frame,template,previous,prediction,r,range=40){
 const {width,height}=frame;let best={x:previous.x,y:previous.y,error:Infinity};
 const cx=Math.round(prediction.x),cy=Math.round(prediction.y);
 function probe(x,y){if(x-r<0||y-r<0||x+r>=width||y+r>=height)return;
  const v=difference(template,patchAt(frame,x,y,r))+0.012*Math.hypot(x-cx,y-cy);
  if(v<best.error)best={x,y,error:v};}
 const minX=Math.max(r,cx-range),maxX=Math.min(width-r-1,cx+range),minY=Math.max(r,cy-range),maxY=Math.min(height-r-1,cy+range);
 for(let y=minY;y<=maxY;y+=3)for(let x=minX;x<=maxX;x+=3)probe(x,y);
 const bx=best.x,by=best.y;for(let y=by-3;y<=by+3;y++)for(let x=bx-3;x<=bx+3;x++)probe(x,y);
 return best;
}
export function metrics(samples,scale=1){
 if(samples.length===0)return {distance:0,peak:0,quality:0,series:[]};
 let distance=0,peak=0,sum=0;const first=samples[0];
 const series=samples.map((p,i)=>{const q=samples[Math.max(0,i-1)],dt=p.t-q.t,d=Math.hypot(p.x-q.x,p.y-q.y)*scale;
  distance+=d;const v=dt>0?d/dt:0;peak=Math.max(peak,v);sum+=(p.confidence??1);
  return {...p,dx:(p.x-first.x)*scale,dy:(first.y-p.y)*scale,v};
 });
 return{distance,peak,quality:sum/samples.length,series};
}
