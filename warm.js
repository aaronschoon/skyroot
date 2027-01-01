// Everything is shown to the graphics chip once, off stage and a little at a time, so that nothing stalls the first time you look at it.
import * as T from 'three';
export function buildWarm(ren,cam){const seen=new WeakSet(),q=[],sc=new T.Scene(),rt=new T.WebGLRenderTarget(4,4,{samples:0});sc.matrixWorldAutoUpdate=false;
 // the chip keeps a separate program for each kind of target, so this one must pass for the headset's own
 rt.isXRRenderTarget=true;rt.texture.colorSpace=ren.outputColorSpace;
 const W={q,add(root){root.traverse(m=>{if((m.isMesh||m.isPoints||m.isLine)&&!seen.has(m)&&m.material){seen.add(m);q.push(m)}});return q.length},
  step(n=6){if(!q.length)return 0;sc.children.length=0;for(const m of q.splice(0,n)){const p=Object.create(m);p.visible=true;p.frustumCulled=false;p.children=[];p.layers=new T.Layers();p.parent=null;sc.children.push(p)}const o=ren.getRenderTarget(),x=ren.xr.enabled;ren.xr.enabled=false;try{ren.setRenderTarget(rt);ren.render(sc,cam)}catch(e){console.warn(e)}ren.setRenderTarget(o);ren.xr.enabled=x;sc.children.length=0;return q.length},
  async all(say){const n=q.length;while(W.step(14)){say?.(1-q.length/n);await 0;if(performance.now()-(W.t||0)>60){W.t=performance.now();await new Promise(r=>setTimeout(r,0))}}}};return W}
