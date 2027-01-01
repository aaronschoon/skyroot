// What is far away is drawn with fewer triangles, and what is too small or behind you is not drawn at all
import * as T from 'three';
const ball=m=>{const c=m.count,was=m.boundingSphere;m.count=m.instanceMatrix.count;m.boundingSphere=null;m.computeBoundingSphere();m.count=c;const s=m.boundingSphere;m.boundingSphere=was;return s};
const S=new T.Sphere(),_s=new T.Vector3(),_p=new T.Vector3(),_q=new T.Quaternion(),_m=new T.Matrix4();
// the same points, fewer faces: every point in a cell becomes the one nearest its middle
function thin(g,c){const P=g.attributes.position,n=P.count,I=g.index?g.index.array:Uint32Array.from({length:n},(_,i)=>i),H=new Map(),id=new Uint32Array(n),sx=[],sy=[],sz=[],k=[];
 for(let i=0;i<n;i++){const x=Math.floor(P.getX(i)/c)+2048,y=Math.floor(P.getY(i)/c)+2048,z=Math.floor(P.getZ(i)/c)+2048,h=x+4096*(y+4096*z);let j=H.get(h);if(j===undefined){H.set(h,j=k.length);sx.push(0);sy.push(0);sz.push(0);k.push(0)}id[i]=j;sx[j]+=P.getX(i);sy[j]+=P.getY(i);sz[j]+=P.getZ(i);k[j]++}
 const best=new Float32Array(k.length).fill(1e9),rep=new Uint32Array(k.length);for(let i=0;i<n;i++){const j=id[i],d=(P.getX(i)-sx[j]/k[j])**2+(P.getY(i)-sy[j]/k[j])**2+(P.getZ(i)-sz[j]/k[j])**2;if(d<best[j]){best[j]=d;rep[j]=i}}
 const o=[];for(let i=0;i<I.length;i+=3){const a=id[I[i]],b=id[I[i+1]],d=id[I[i+2]];if(a!==b&&b!==d&&a!==d)o.push(rep[a],rep[b],rep[d])}
 const q=new T.BufferGeometry();for(const a in g.attributes)q.setAttribute(a,g.attributes[a]);q.setIndex(n>65535?new T.Uint32BufferAttribute(o,1):new T.Uint16BufferAttribute(o,1));q.boundingSphere=g.boundingSphere;q.boundingBox=g.boundingBox;return q}
export function buildLod(scene,skip=[]){const L=[],N=[],no=new Set(skip),seen=new Map();scene.updateMatrixWorld(true);
 scene.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||no.has(m))return;for(let p=m;p;p=p.parent)if(no.has(p))return;const g=m.geometry,P=g.attributes.position;if(!P)return;
  if(m.isInstancedMesh){const A=m.instanceMatrix,a=A.array;if(m.instanceMatrix.usage!==T.StaticDrawUsage||A.count<2)return;let same=true;for(let i=16;i<a.length&&same;i+=16)for(const j of[12,13,14])if(Math.abs(a[i+j]-a[j])>.01)same=false;if(same)return;
   const s=ball(m),was=m.boundingSphere;if(!isFinite(s.radius)||s.radius<=0)return;g.boundingSphere||g.computeBoundingSphere();let big=0;for(let i=0;i<A.count;i++){_m.fromArray(a,i*16);_m.decompose(_p,_q,_s);big=Math.max(big,_s.x,_s.y,_s.z)}
   // small things, many of them, such as the holds on a wall: a plainer shape from a few strides off
   let g2=null;if(g.index&&g.index.count>=1200&&g.boundingSphere.radius*big<.7){g2=seen.get(g);if(g2===undefined){g2=thin(g,g.boundingSphere.radius*.30);if(g2.index.count>g.index.count*.6)g2=null;seen.set(g,g2)}}
   N.push({m,s,size:g.boundingSphere.radius*big,v:A.version,cull:m.frustumCulled,was,mask:m.layers.mask,g,g2});return}
  const size=g=>g.index?g.index.count:g.attributes.position.count;if(size(g)<6000||(P.usage??P.data?.usage)!==T.StaticDrawUsage||m.material.transparent||g.drawRange.count!==Infinity||g.groups.length||g.isInstancedBufferGeometry)return;g.boundingSphere||g.computeBoundingSphere();if(g.boundingSphere.radius>1500)return;
  const e=m.matrixWorld.getMaxScaleOnAxis();let l=seen.get(g);if(!l){const r=g.boundingSphere.radius*e;if(r<1.2)l=null;else{const W=r<4?[.13,.30,.7]:[.56,1.0,2.2];l=[g];for(const c of W){const q=thin(g,c/e),p=l.at(-1);l.push(size(q)<size(p)*.8?q:p)}l.r=r}seen.set(g,l)}if(l)L.push({m,l,k:0})});
 for(const o of N){const c=o.s.clone();c.radius+=2.5;o.m.boundingSphere=c;o.m.frustumCulled=true}
 const Q={L,N,on:true};
 Q.z=1;Q.update=h=>{for(const o of L){const{m,l}=o;S.copy(l[0].boundingSphere).applyMatrix4(m.matrixWorld);const d=S.center.distanceTo(h)-S.radius*.8,u=(l.r<4?.45:1)*Q.z,D=z=>d>(o.k>=z?[0,27,62,150][z]:[0,31,70,165][z])*u,k=!Q.on?0:D(3)?3:D(2)?2:D(1)?1:0;if(k!==o.k&&(m.geometry===l[o.k])){o.k=k;m.geometry=l[k]}}
  for(const o of N){const{m}=o;if(o.v!==m.instanceMatrix.version&&!o.off){if(m.instanceMatrix.count<=128&&(o.ch=(o.ch||0)+1)<4000){o.v=m.instanceMatrix.version;o.s=ball(m);m.boundingSphere=o.s.clone();m.boundingSphere.radius+=2.5}else{o.off=true;if(o.g2&&m.geometry===o.g2)m.geometry=o.g;m.frustumCulled=o.cull;m.boundingSphere=o.was;m.layers.mask=o.mask;continue}}if(o.off)continue;S.copy(o.s).applyMatrix4(m.matrixWorld);const d=Math.max(1,S.center.distanceTo(h)-S.radius),far=Q.on&&o.size/d<(o.hid?.0034:.0030);if(o.g2){const k=Q.on&&o.size/d<.030?o.g2:o.g;if(m.geometry!==k&&(m.geometry===o.g||m.geometry===o.g2))m.geometry=k}if(far!==!!o.hid){o.hid=far;m.layers.mask=far?0:o.mask}}};
 return Q}
