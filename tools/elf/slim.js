// Thins a figure to a given number of triangles by folding edges away, cheapest first, without tearing its picture.
// m: {v,f,P,U,I,F} (I = which place each corner sits at). keep(x,y,z) says how precious a place is.
export async function slim(m,target,keep=()=>1,say=()=>{}){
 let F=m.F.slice(),nf=F.length/3;const P=m.P,I=m.I,nv=m.v;let np=0;for(let i=0;i<nv;i++)if(I[i]>=np)np=I[i]+1;const rep=new Int32Array(np).fill(-1);for(let i=0;i<nv;i++)if(rep[I[i]]<0)rep[I[i]]=i;
 const X=new Float64Array(np*3);for(let i=0;i<np;i++){const r=rep[i]*3;X[i*3]=P[r];X[i*3+1]=P[r+1];X[i*3+2]=P[r+2]}
 const Q=new Float64Array(np*10),K=new Float32Array(np);for(let i=0;i<np;i++)K[i]=keep(X[i*3],X[i*3+1],X[i*3+2]);
 const plane=(i,a,b,c,d,w)=>{const k=i*10;Q[k]+=w*a*a;Q[k+1]+=w*a*b;Q[k+2]+=w*a*c;Q[k+3]+=w*a*d;Q[k+4]+=w*b*b;Q[k+5]+=w*b*c;Q[k+6]+=w*b*d;Q[k+7]+=w*c*c;Q[k+8]+=w*c*d;Q[k+9]+=w*d*d};
 const err=(u,v)=>{const k=u*10,x=X[v*3],y=X[v*3+1],z=X[v*3+2];return Math.max(0,Q[k]*x*x+2*Q[k+1]*x*y+2*Q[k+2]*x*z+2*Q[k+3]*x+Q[k+4]*y*y+2*Q[k+5]*y*z+2*Q[k+6]*y+Q[k+7]*z*z+2*Q[k+8]*z+Q[k+9])};
 const nr=(a,b,c,o)=>{const ux=X[b*3]-X[a*3],uy=X[b*3+1]-X[a*3+1],uz=X[b*3+2]-X[a*3+2],vx=X[c*3]-X[a*3],vy=X[c*3+1]-X[a*3+1],vz=X[c*3+2]-X[a*3+2];o[0]=uy*vz-uz*vy;o[1]=uz*vx-ux*vz;o[2]=ux*vy-uy*vx},n=[0,0,0],n2=[0,0,0];
 for(let i=0;i<nf;i++){const a=I[F[i*3]],b=I[F[i*3+1]],c=I[F[i*3+2]];nr(a,b,c,n);const l=Math.hypot(...n);if(l<1e-14)continue;const x=n[0]/l,y=n[1]/l,z=n[2]/l,d=-(x*X[a*3]+y*X[a*3+1]+z*X[a*3+2]);for(const q of[a,b,c])plane(q,x,y,z,d,l*.5*K[q])}
 let pass=0;const st=new Int32Array(np+1),touched=new Uint8Array(np),seam=new Uint8Array(np);
 while(nf>target&&pass<80){pass++;
  st.fill(0);for(let i=0;i<nf*3;i++)st[I[F[i]]+1]++;for(let i=0;i<np;i++)st[i+1]+=st[i];const at=st.slice(0,np),T=new Int32Array(nf*3);for(let i=0;i<nf*3;i++)T[at[I[F[i]]]++]=i;
  // open edges and picture seams hold their line
  const mk=(a,b)=>a<b?a*np+b:b*np+a;
  const edgeTris=(u,v,o)=>{let c=0;for(let k=st[u];k<st[u+1];k++){const e=T[k],t=(e/3|0)*3;for(let j=0;j<3;j++)if(I[F[t+j]]===v){if(c<2)o[c]=[F[e],F[t+j],t];c++;break}}return c};
  const wed=u=>{let a=-1,b=-1,more=0;for(let k=st[u];k<st[u+1];k++){const w=F[T[k]];if(a<0||a===w)a=w;else if(b<0||b===w)b=w;else more=1}return more?3:b>=0?2:1};
  if(pass===1)for(let i=0;i<nf*3;i++){const t=(i/3|0)*3,a=F[i],b=F[t+(i-t+1)%3],u=I[a],v=I[b],o=[];const c=edgeTris(u,v,o);if(c===1||(c===2&&(o[0][0]!==o[1][0]||o[0][1]!==o[1][1]))){nr(I[F[t]],I[F[t+1]],I[F[t+2]],n);const ex=X[v*3]-X[u*3],ey=X[v*3+1]-X[u*3+1],ez=X[v*3+2]-X[u*3+2],L=Math.hypot(ex,ey,ez)||1e-9;let x=ey*n[2]-ez*n[1],y=ez*n[0]-ex*n[2],z=ex*n[1]-ey*n[0];const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;const d=-(x*X[u*3]+y*X[u*3+1]+z*X[u*3+2]),w=L*L*(c===1?10:1);plane(u,x,y,z,d,w*K[u]);plane(v,x,y,z,d,w*K[v])}}
  const W=new Uint8Array(np);for(let i=0;i<np;i++)if(st[i+1]>st[i])W[i]=wed(i);
  // one best fold per place
  const to=new Int32Array(np).fill(-1),co=new Float32Array(np).fill(1e9);let nc=0;const o=[];
  const bd=new Uint8Array(np);for(let i=0;i<nf*3;i++){const t=(i/3|0)*3,u=I[F[i]],v=I[F[t+(i-t+1)%3]];if(u>v||1){const c=edgeTris(u,v,o);if(c===1){bd[u]=bd[u]|1;bd[v]|=1}else if(c>2){bd[u]=4;bd[v]=4}}}
  for(let u=0;u<np;u++){if(!W[u]||W[u]>2||bd[u]>=4)continue;for(let k=st[u];k<st[u+1];k++){const e=T[k],t=(e/3|0)*3;for(let j=0;j<3;j++){const v=I[F[t+j]];if(v===u)continue;const er=err(u,v);if(er>=co[u])continue;const c=edgeTris(u,v,o);if(bd[u]&&c!==1)continue;if(!bd[u]&&c!==2)continue;if(W[u]===2&&!(c===2&&o[0][0]!==o[1][0])&&!(c===1&&0))continue;co[u]=er;to[u]=v}}if(to[u]>=0)nc++}
  const L=new Uint32Array(nc);{let k=0;for(let u=0;u<np;u++)if(to[u]>=0)L[k++]=u}L.sort((a,b)=>co[a]-co[b]);
  touched.fill(0);const map=new Int32Array(nv).fill(-1);let gone=0,want=nf-target,done=0,lim=co[L[Math.min(nc-1,Math.floor(nc*.55))]];
  for(let q=0;q<nc&&gone<want;q++){const u=L[q],v=to[u];if(co[u]>lim)break;if(touched[u]||touched[v])continue;
   // no face may flip or go needle thin
   let bad=0;const nu=new Set();for(let k=st[u];k<st[u+1]&&!bad;k++){const t=(T[k]/3|0)*3,a=I[F[t]],b=I[F[t+1]],c=I[F[t+2]];for(const z of[a,b,c])if(z!==u)nu.add(z);if(a===v||b===v||c===v)continue;nr(a,b,c,n);nr(a===u?v:a,b===u?v:b,c===u?v:c,n2);const l=Math.hypot(...n)*Math.hypot(...n2);if(n[0]*n2[0]+n[1]*n2[1]+n[2]*n2[2]<.25*l||Math.hypot(...n2)<1e-12)bad=1}if(bad)continue;
   const c=edgeTris(u,v,o);let sh=0;{const s=new Set();for(let k=st[v];k<st[v+1];k++){const t=(T[k]/3|0)*3;for(let j=0;j<3;j++){const z=I[F[t+j]];if(z!==v&&z!==u)s.add(z)}}for(const z of s)if(nu.has(z))sh++}if(sh>c)continue;
   for(let j=0;j<c;j++)map[o[j][0]]=o[j][1];for(let k=st[u];k<st[u+1];k++)if(map[F[T[k]]]<0){bad=1}if(bad){for(let j=0;j<c;j++)map[o[j][0]]=-1;continue}
   for(const z of nu)touched[z]=1;touched[u]=touched[v]=1;for(let k=0;k<10;k++)Q[v*10+k]+=Q[u*10+k];K[v]=Math.max(K[v],K[u]);gone+=c;done++}
  if(!done)break;let k=0;for(let i=0;i<nf;i++){let a=F[i*3],b=F[i*3+1],c=F[i*3+2];if(map[a]>=0)a=map[a];if(map[b]>=0)b=map[b];if(map[c]>=0)c=map[c];if(I[a]===I[b]||I[b]===I[c]||I[a]===I[c])continue;F[k*3]=a;F[k*3+1]=b;F[k*3+2]=c;k++}nf=k;say(pass,nf);await new Promise(r=>setTimeout(r,0))}
 // pack what is left
 const id=new Int32Array(nv).fill(-1),pid=new Int32Array(np).fill(-1);let c=0,pc=0;const G=new Uint32Array(nf*3),V=[];for(let i=0;i<nf*3;i++){const a=F[i];if(id[a]<0){id[a]=c++;V.push(a);if(pid[I[a]]<0)pid[I[a]]=pc++}G[i]=id[a]}
 return{v:c,f:nf,P:Float32Array.from(V.flatMap(a=>[P[a*3],P[a*3+1],P[a*3+2]])),U:Float32Array.from(V.flatMap(a=>[m.U[a*2],m.U[a*2+1]])),I:Uint32Array.from(V,a=>pid[I[a]]),F:G,from:Uint32Array.from(V)}}
export const write=m=>new Blob([new Uint32Array([m.v,m.f]),m.P,m.U,m.I,m.F]);
