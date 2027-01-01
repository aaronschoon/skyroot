// What is underfoot: a carpet of fine grass, clover, fern and wild flowers that follows you about, so the ground is alive wherever you look.
// Every tuft is one card carrying a photograph of real plants (taken by tools/scan/bake.js). Flowers gather in drifts of a colour.
import * as T from 'three';
import {U,M} from './gfx.js?v=6';
import {spr,CELL} from './scan.js?v=6';
let s0=9091;const rn=()=>(s0=s0*16807%2147483647)/2147483647,R=(a,b)=>a+(b-a)*rn();
export function buildTurf({scene,world}){const F={},cells=new Map(),C=5,MAX=26000,FAR=44;
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1,1,2).translate(0,.5,0);g.index=q.index;g.setAttribute('position',q.attributes.position);const A=new Float32Array(MAX*4),B=new Float32Array(MAX*4),aa=new T.InstancedBufferAttribute(A,4),bb=new T.InstancedBufferAttribute(B,4);aa.setUsage(T.DynamicDrawUsage);bb.setUsage(T.DynamicDrawUsage);g.setAttribute('a',aa);g.setAttribute('b',bb);g.instanceCount=0;
 // the lighting is worked out at the corners, so that the many layers of grass cost little to fill
 const mat=big=>new M(CELL+`attribute vec4 a,b;uniform float nb;varying vec2 k;varying vec3 lt,tr,gw,fo;varying vec4 pc;varying float ff,gy;
const float SZ[32]=float[32](.92,.88,.78,1.,.62,.50,1.02,.90,.72,.86,.78,.60,.58,.92,1.02,.95,.86,1.05,1.2,.72,.95,1.42,.70,.60,1.,1.,1.,1.,1.,1.,1.,1.);
void main(){vec3 o=a.xyz;float id=b.x,rk=b.y,sc=a.w,yaw=id*43.7;vec2 D=o.xz-cameraPosition.xz;float d=length(vec3(D,o.y-cameraPosition.y));
  float dk=clamp((d-6.)/28.,0.,1.);
#ifdef BIG
float keep=2.,vis=smoothstep(nb,nb*1.5,d)*smoothstep(420.,330.,d);
#else
float keep=mix(1.,.13,sqrt(dk)*(2.-sqrt(dk))*.55+.45*dk),vis=smoothstep(keep+.06,keep-.06,rk)*smoothstep(${FAR}.,${FAR-9}.,d);
#endif
vec4 dr=drf(o.xz);float h=fract(id*91.7),h2_=fract(id*57.31),zn=vn(o.xz*.062+3.),fl=step(h,dr.w*.80+.05),tm=.12,ty;
  if(fl>.5){ty=zn<.32?(h2_<.3?11.:h2_<.55?12.:h2_<.8?23.:10.):zn<.45?(h2_<.45?8.:h2_<.8?9.:13.):zn<.59?(h2_<.3?6.:h2_<.65?7.:h2_<.85?5.:13.):zn<.73?(h2_<.5?7.:h2_<.8?6.:5.):(h2_<.4?10.:h2_<.8?7.:6.);tm=zn<.45?.10:zn<.59?.45:.92;}
  else ty=h2_<.24?0.:h2_<.46?1.:h2_<.58?4.:h2_<.66?3.:h2_<.71?2.:h2_<.77?21.:h2_<.83?14.:h2_<.88?15.:h2_<.91?5.:h2_<.94?19.:h2_<.96?20.:h2_<.98?17.:16.;
#ifdef BIG
if(fl<.5)ty=h2_<.35?14.:h2_<.6?15.:h2_<.75?17.:h2_<.87?19.:16.;
float S=sc
#else
float S=sc*(1.+.026*d)
#endif
*SZ[int(ty)]*vis*1.18;vec2 c=vec2(cos(yaw),sin(yaw));{vec2 pw=normalize(vec2(-D.y,D.x)+1e-4);c=normalize(mix(c,pw*(dot(pw,c)<0.?-1.:1.),.55));}vec3 N0=normalize(vec3(b.z,1.,b.w)),x=vec3(c.x,0.,c.y),f=vec3(-c.y,0.,c.x);float y=position.y,ln=.10+.5*fract(id*7.3);
  vec3 p=o+(x*position.x*1.25+f*(y*y*ln)+N0*y*(1.-.12*y*y*ln))*S;{float st=clamp((cameraPosition.y-o.y)/(d+.01),0.,1.);vec2 aw=D/(length(D)+.01);
#ifdef BIG
st*=.35;
#endif
p.xz+=aw*y*S*st*.85;p.y-=y*S*st*st*.26;}
  // wind: a shiver always, and fronts of gust that lay it over and show its pale side
  vec2 g=gust(o.xz);float gwl=length(g);p.xz+=(g*.62+vec2(sin(t*2.3+o.x*.9+id*6.),cos(t*1.9+o.z*.8+id*9.))*(.03+.10*gwl))*y*y*S;p.y-=min(1.2,gwl*gwl)*.16*y*S;
#ifndef BIG
  {vec2 fb=fld(o.xz).xy;p.xz+=fb*y*S*1.05;p.y-=dot(fb,fb)*.55*y*S;}
#endif
  for(int i=0;i<2;i++){vec3 e=p-hp[i];float l=length(e)+.001;p+=e/l*exp(-l*l*6.)*.25*y;}{vec2 e=p.xz-cameraPosition.xz;float l=length(e)+.001;p.xz+=e/l*smoothstep(.45,.1,l)*.15*y;}
  k=cell(ty,vec2(position.x+.5,y*.99));gy=y;
  vec3 v=normalize(p-cameraPosition);float sh=shd1(o+N0*.35),nl=max(dot(N0,sunD),0.)*.8+.2,th=pow(max(dot(v,sunD),0.),3.);float va=vn(o.xz*.33),vb=vn(o.xz*.09+40.);
  vec3 tn=mix(vec3(.62,1.12,.46),vec3(.46,1.05,.80),smoothstep(.40,.75,vb));tn=mix(tn,vec3(1.20,1.12,.42),smoothstep(.66,.95,va)*.5);
  vec3 mm=mt(o,N0),am=amb(N0);float ex=dot(cSun,vec3(.3,.6,.1))*nl;lt=(cSun*nl*sh*(.62+.40*gwl)/(1.+ex*.16)+am*1.25+mm+night*vec3(.20,.42,.62)*.75)*tn*2.5;tr=cSun*th*(.3+.7*sh)*vec3(.95,1.35,.35)*1.25;
  vec3 T3=dr.rgb;if(fract(id*29.)<.16&&tm>.5)T3=vec3(.74,.68,.70);pc=vec4(T3,tm);
  float gg=.05+1.25*max(night,wake(o)),pu=.72+.28*sin(t*1.3+o.x*.5+o.z*.7+id*5.);float to=d<12.?touched(p):0.;gw=mix(T3,dr.rgb,.5)*gg*pu+to*mix(vec3(.10,1.,.8),T3,.5)*1.4;
  vec3 W=p-cameraPosition;float l=length(W),lw=exp(-max(0.,p.y+120.)*.020);ff=clamp(1.-exp(-l*den*(.00085+.0048*lw)),0.,.95);fo=air(normalize(W*vec3(1.,.75,1.)));gl_Position=vis<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,
  `uniform sampler2D sp;varying vec2 k;varying vec3 lt,tr,gw,fo;varying vec4 pc;varying float ff,gy;void main(){vec4 s=texture2D(sp,k);vec2 q=fwidth(k)*vec2(4096.,2048.);float a=s.a*(1.+.26*max(0.,log2(max(max(q.x,q.y),1.))));if(a<.36)discard;vec3 al=s.rgb*s.rgb;float pm=smoothstep(.02,.14,max(s.r-s.g*1.06,s.b-s.g)),lu=dot(s.rgb,vec3(.38,.28,.34));vec3 pt=pc.rgb*(lu*lu*2.7+.04)+vec3(.25)*smoothstep(.72,1.,lu);al=mix(al,mix(al*2.4,pt,pc.a),pm);
   float oc=mix(.30,1.,smoothstep(0.,.55,gy));vec3 r=al*(lt*oc+tr*mix(1.,.45,pm)*gy);r+=gw*pm*(.25+lu*1.1)*.55+gw*s.g*s.g*(1.-pm)*.30*gy*gy;gl_FragColor=vec4(fin(mix(r,fo,ff)),clamp((a-.36)/max(fwidth(a),.08)+.5,0.,1.));}`,{side:T.DoubleSide,alphaToCoverage:true,u:{sp:spr,nb:{value:big}},...(big?{defines:{BIG:1}}:{})}),m=new T.Mesh(g,mat(0)),bm=mat(25),gm=mat(7);m.frustumCulled=false;scene.add(m);F.mesh=m;
 // scatter over the tops of a rock, evenly by area
 F.sow=(n,den,ok,size=.62,up=2)=>{const{G,h}=world.geos[n],z=h.size,o=h.lo,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),e=new T.Vector3(),f=new T.Vector3();let k=0;for(const g of G[0]){const P=g.attributes.position,N=g.attributes.normal,I=g.index.array;for(let i=0;i<I.length;i+=3){const i0=I[i],i1=I[i+1],i2=I[i+2];if(N.getY(i0)+N.getY(i1)+N.getY(i2)<up)continue;a.fromBufferAttribute(P,i0);b.fromBufferAttribute(P,i1).sub(a);c.fromBufferAttribute(P,i2).sub(a);const w=e.crossVectors(b,c).length()*.5*z*z*den;let cnt=Math.floor(w+rn());while(cnt-->0){let u=rn(),v=rn();if(u+v>1){u=1-u;v=1-v}f.copy(a).addScaledVector(b,u).addScaledVector(c,v).multiplyScalar(z);f.x+=o[0];f.y+=o[1];f.z+=o[2];const s=ok?ok(f):1;if(!s||rn()>s)continue;const nx=N.getX(i0),ny=Math.max(.3,N.getY(i0),Math.hypot(nx,N.getZ(i0))*1.35),nz=N.getZ(i0),K=Math.floor(f.x/C)+'|'+Math.floor(f.z/C)+'|'+Math.floor(f.y/12);let q=cells.get(K);if(!q)cells.set(K,q={d:[],x:(Math.floor(f.x/C)+.5)*C,y:f.y,z:(Math.floor(f.z/C)+.5)*C});q.d.push(f.x,f.y-.02,f.z,size*R(.65,1.35),rn(),0,nx/ny,nz/ny);k++}}}return k};
 // and by hand: [x,y,z, size, lean x, lean z]
 F.place=L=>{for(const p of L){const K=Math.floor(p[0]/C)+'|'+Math.floor(p[2]/C)+'|'+Math.floor(p[1]/12);let q=cells.get(K);if(!q)cells.set(K,q={d:[],x:(Math.floor(p[0]/C)+.5)*C,y:p[1],z:(Math.floor(p[2]/C)+.5)*C});q.d.push(p[0],p[1],p[2],p[3],rn(),0,p[4],p[5])}};
 // the same plants grown large and sparse, for hills too far off to carpet
 F.far=(n,den,ok,size,close,up)=>{const keep=new Map(cells);cells.clear();F.sow(n,den,ok,size,up);const D=[...cells.values()].flatMap(q=>q.d);cells.clear();for(const[k,v]of keep)cells.set(k,v);const N=D.length/8,a=new Float32Array(N*4),b=new Float32Array(N*4);for(let i=0;i<N;i++)for(let j=0;j<4;j++){a[i*4+j]=D[i*8+j];b[i*4+j]=D[i*8+4+j]}const G2=new T.InstancedBufferGeometry();G2.index=q.index;G2.setAttribute('position',q.attributes.position);G2.setAttribute('a',new T.InstancedBufferAttribute(a,4));G2.setAttribute('b',new T.InstancedBufferAttribute(b,4));G2.instanceCount=N;const bx=world.isl[n].box;G2.boundingSphere=bx.getBoundingSphere(new T.Sphere());const o=new T.Mesh(G2,close?gm:bm);scene.add(o);(F.fars??=[]).push([o,bx]);return N};
 F.pick=n=>{const C_=[...cells.values()],o=[];for(let i=0;i<n*6&&o.length<n&&C_.length;i++){const q=C_[rn()*C_.length|0],j=(rn()*q.d.length/8|0)*8;if(j<q.d.length)o.push([q.d[j],q.d[j+1],q.d[j+2]])}return o};
 F.done=()=>{for(const q of cells.values()){const n=q.d.length/8;for(let i=0;i<n;i++)q.d[i*8+5]=(i+.5)/n}F.last=null};
 // gather what is near; further off, fewer and larger
 F.k=1;F.update=head=>{const MX=MAX*F.k|0;for(const[o,b]of F.fars||[])o.visible=b.distanceToPoint(head)<330;if(F.last&&F.last.distanceToSquared(head)<4&&F.lk===F.k)return;F.lk=F.k;F.last=(F.last||new T.Vector3()).copy(head);const L=[];for(const q of cells.values()){const d=Math.hypot(q.x-head.x,q.y-head.y,q.z-head.z);if(d<FAR+4)L.push([d,q])}L.sort((a,b)=>a[0]-b[0]);let n=0;for(const[d,q]of L){let x=Math.min(1,Math.max(0,(d-6-4)/26));const sq=Math.sqrt(x),keep=1-.87*(sq*(2-sq)*.55+.45*x)+.07,c=Math.min(q.d.length/8,Math.ceil(q.d.length/8*keep));for(let i=0;i<c&&n<MX;i++,n++){const j=i*8,D=q.d;A[n*4]=D[j];A[n*4+1]=D[j+1];A[n*4+2]=D[j+2];A[n*4+3]=D[j+3];B[n*4]=D[j+4];B[n*4+1]=D[j+5];B[n*4+2]=D[j+6];B[n*4+3]=D[j+7]}if(n>=MX)break}g.instanceCount=n;aa.clearUpdateRanges();bb.clearUpdateRanges();aa.addUpdateRange(0,n*4);bb.addUpdateRange(0,n*4);aa.needsUpdate=bb.needsUpdate=true;m.visible=n>0;F.n=n};
 return F}
