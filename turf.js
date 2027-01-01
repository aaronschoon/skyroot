// What is underfoot: a carpet of fine grass, clover, fern and wild flowers that follows you about, so the ground is alive wherever you look.
// Every tuft is one painted card. Shade is in red, petal in green, glow in blue; colour comes from where it stands, so flowers gather in drifts.
import * as T from 'three';
import {U,M} from './gfx.js?v=4';
let s0=9091;const rn=()=>(s0=s0*16807%2147483647)/2147483647,R=(a,b)=>a+(b-a)*rn();
const CELL=512;
function paint(){const W=CELL*4,H=CELL*2,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d',{willReadFrequently:true})};const C=mk(),A=mk();C.fillStyle='rgb(120,0,0)';C.fillRect(0,0,W,H);A.fillStyle='#000';A.fillRect(0,0,W,H);
 let ox=0,oy=0;const both=(f,st)=>{for(const g of[C,A]){g.save();g.beginPath();g.rect(ox+5,oy+5,CELL-10,CELL-5);g.clip();g.translate(ox+CELL/2,oy+CELL);g.fillStyle=g.strokeStyle=g===A?'#fff':typeof st==='function'?st(g):st;f(g);g.restore()}};
 const col=(r,g=0,b=0)=>`rgb(${r|0},${g|0},${b|0})`;
 const blade=(x,h,l,w,a=45,b=250,gl=0)=>{const x1=x+l*.35,y1=-h*.6,x2=x+l,y2=-h;both(g=>{g.beginPath();g.moveTo(x-w,4);g.quadraticCurveTo(x1-w*.8,y1,x2,y2);g.quadraticCurveTo(x1+w*.8,y1,x+w,4);g.fill()},g=>{const q=g.createLinearGradient(0,0,0,-h);q.addColorStop(0,col(a*.5));q.addColorStop(.45,col(a+(b-a)*.45));q.addColorStop(1,col(b,0,gl));return q});
  if(w>3.4)both(g=>{if(g!==C)return;g.lineWidth=1.2;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x1,y1,x2,y2);g.stroke()},col(b*.9+20))};
 const grass=(n,h0,h1,sp,w=4.2)=>{for(let i=0;i<n;i++){const q=i/n,x=R(-1,1)*CELL*.30,h=R(h0,h1)*(1-.35*Math.abs(x)/150);blade(x,h,x*.55+R(-sp,sp),R(.55,1)*w,30+70*q,120+135*q,rn()<.3?90:0)}};
 const petal=(x,y,r,a,sh,gl,ln=1,wd=.34)=>both(g=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.3*ln,-r*wd*1.5,r*ln,-r*wd*1.1,r*ln,0);g.bezierCurveTo(r*ln,r*wd*1.1,r*.3*ln,r*wd*1.5,0,0);g.fill();g.restore()},g=>{const q=g.createRadialGradient(x,y,r*.1,x,y,r*ln);q.addColorStop(0,col(sh*.5,235,gl*.5));q.addColorStop(.6,col(sh*.9,255,gl*.6));q.addColorStop(1,col(sh,255,gl));return q});
 const eye=(x,y,r)=>both(g=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},col(255,128,255));
 const stem=(x,y,w=2.4)=>{const x0=x*.45;both(g=>{g.lineWidth=w;g.beginPath();g.moveTo(x0,2);g.quadraticCurveTo(x0+(x-x0)*.2,y*.6,x,y);g.stroke()},col(130))};
 const flower=(x,y,r,n,sh=230,sq=1)=>{const a=R(0,6);for(let i=0;i<n;i++)petal(x,y,r*R(.9,1.08),a+i/n*6.283,sh*R(.8,1),150,1,n>7?.17:.34);eye(x,y,r*.20)};
 const cell=(i,f)=>{ox=(i%4)*CELL;oy=(i>>2)*CELL;f()};
 cell(0,()=>grass(74,210,470,60));cell(1,()=>{grass(60,130,360,110,4.6)});
 // clover and small stars
 cell(2,()=>{grass(34,80,230,60,3.4);for(let i=0;i<46;i++){const x=R(-190,190),y=-R(25,170)*(1-Math.abs(x)/300),r=R(13,25),a=R(0,6);stem(x,y,1.6);for(let k=0;k<3;k++)both(g=>{g.beginPath();g.ellipse(x+Math.cos(a+k*2.09)*r*.62,y+Math.sin(a+k*2.09)*r*.5,r*.62,r*.48,a+k*2.09,0,7);g.fill()},col(90+140*i/46));if(i%3===0)flower(x+R(-20,20),y-R(10,50),R(9,14),5)}});
 // open flowers on thin stems
 cell(3,()=>{grass(46,110,300,70,3.6);for(let i=0;i<11;i++){const x=R(-185,185),y=-R(190,455)*(1-Math.abs(x)/520);stem(x,y);flower(x,y,R(24,42),i%2?5:6,R(190,255))}});
 cell(4,()=>{grass(40,100,280,70,3.4);for(let i=0;i<17;i++){const x=R(-200,200),y=-R(130,420)*(1-Math.abs(x)/560);stem(x,y,2);flower(x,y,R(18,30),11,R(200,255))}});
 // spikes of bells
 cell(5,()=>{grass(40,110,300,70,3.6);for(let i=0;i<7;i++){const x=R(-165,165),h=R(300,475)*(1-Math.abs(x)/600);stem(x,-h,3);for(let k=0;k<17;k++){const q=k/17,y=-h*(.42+.58*q),x1=x*.45+(x-x*.45)*Math.pow(.42+.58*q,2),r=19*(1-.72*q),s=k%2?1:-1;petal(x1+s*3,y,r,s>0?.7:2.44,R(170,255),110+140*q,1.15,.42);if(k%3===0)petal(x1,y,r*.8,1.57,255,150,1,.5)}}});
 // fern
 cell(6,()=>{for(let f=0;f<9;f++){const a=(f-4)*.27+R(-.08,.08),L=R(330,460);let x=0,y=0,an=-1.5708+a*.55;for(let i=0;i<44;i++){const q=i/44;an+=a*.021;x+=Math.cos(an)*L/44;y+=Math.sin(an)*L/44;const l=70*Math.pow(Math.sin(Math.min(1,q*1.02+.06)*3.1),.8);for(const s of[-1,1]){const b=an+s*1.12;both(g=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(b-.25*s)*l*.6,y+Math.sin(b-.25*s)*l*.6,x+Math.cos(b)*l,y+Math.sin(b)*l);g.quadraticCurveTo(x+Math.cos(b+.2*s)*l*.5,y+Math.sin(b+.2*s)*l*.5,x,y);g.fill()},col(70+110*q+R(0,60)+f*4,0,q>.8?120:0))}}}});
 // tall seed heads strung with lights
 cell(7,()=>{grass(44,120,330,80,3.2);for(let i=0;i<12;i++){const x=R(-190,190),h=R(300,480)*(1-Math.abs(x)/700);stem(x,-h,2);for(let k=0;k<9;k++){const q=k/9,y=-h*(.55+.45*q),x1=x*.45+(x-x*.45)*Math.pow(.55+.45*q,2),s=k%2?1:-1,l=R(8,20)*(1.1-q*.6);both(g=>{g.lineWidth=1.3;g.beginPath();g.moveTo(x1,y);g.lineTo(x1+s*l,y-l*.7);g.stroke()},col(170));both(g=>{g.beginPath();g.arc(x1+s*l,y-l*.7,4.6-q*1.6,0,7);g.fill()},col(255,200,255))}}});
 const a=C.getImageData(0,0,W,H),b=A.getImageData(0,0,W,H).data,d=new Uint8Array(a.data.buffer);for(let i=0;i<d.length;i+=4)d[i+3]=b[i];
 const t=new T.DataTexture(d,W,H);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
export function buildTurf({scene,world}){const F={},cells=new Map(),C=5,tex=paint(),MAX=13000,FAR=40;F.tex=tex;
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(1,1,1,2).translate(0,.5,0);g.index=q.index;g.setAttribute('position',q.attributes.position);const A=new Float32Array(MAX*4),B=new Float32Array(MAX*4),aa=new T.InstancedBufferAttribute(A,4),bb=new T.InstancedBufferAttribute(B,4);aa.setUsage(T.DynamicDrawUsage);bb.setUsage(T.DynamicDrawUsage);g.setAttribute('a',aa);g.setAttribute('b',bb);g.instanceCount=0;
 // all the lighting is worked out at the corners, so that the many layers of grass cost little to fill
 const mat=big=>new M(`attribute vec4 a,b;uniform float nb;varying vec2 k;varying vec3 lo,hi,pe,ge,fo;varying float ff;void main(){vec3 o=a.xyz;float id=b.x,rk=b.y,sc=a.w,yaw=id*43.7;vec2 D=o.xz-cameraPosition.xz;float d=length(vec3(D,o.y-cameraPosition.y));
  float dk=clamp((d-5.)/24.,0.,1.);
#ifdef BIG
float keep=2.,vis=smoothstep(nb,nb*1.5,d)*smoothstep(420.,330.,d);
#else
float keep=mix(1.,.13,sqrt(dk)*(2.-sqrt(dk))*.55+.45*dk),vis=smoothstep(keep+.06,keep-.06,rk)*smoothstep(${FAR}.,${FAR-9}.,d);
#endif
vec4 dr=drf(o.xz);float h=fract(id*91.7),fl=step(h,dr.w*.62);
  float ty=fl>.5&&fract(id*57.)<.72?(h*1.6<dr.w*.22?5.:fract(id*17.)<.5?3.:4.):h>.95?6.:h>.87?7.:h>.56?2.:h>.28?1.:0.;if(fl>.5&&ty<3.)ty=fract(id*13.)<.5?2.:1.;if(ty==7.&&dr.w<.15)ty=0.;
  
#ifdef BIG
if(ty<3.)ty=fract(id*23.)<.6?6.:2.;
float S=sc
#else
float S=sc*(1.+.030*d)
#endif
*(ty==2.?.72:ty==6.?1.12:ty<2.?.95:1.06)*vis;vec2 c=vec2(cos(yaw),sin(yaw));{vec2 pw=normalize(vec2(-D.y,D.x)+1e-4);c=normalize(mix(c,pw*(dot(pw,c)<0.?-1.:1.),.55));}vec3 N0=normalize(vec3(b.z,1.,b.w)),x=vec3(c.x,0.,c.y),f=vec3(-c.y,0.,c.x);float y=position.y,ln=.15+.75*fract(id*7.3);
  vec3 p=o+(x*position.x*1.25+f*(y*y*ln)+N0*y*(1.-.12*y*y*ln))*S;{float st=clamp((cameraPosition.y-o.y)/(d+.01),0.,1.);vec2 aw=D/(length(D)+.01);
#ifdef BIG
st*=.35;
#endif
p.xz+=aw*y*S*st*.95;p.y-=y*S*st*st*.30;}float w1=sin(t*1.25+o.x*.33+o.z*.21)+.5*sin(t*2.9+o.x*.9+id*6.),gs=texture2D(cl,o.xz*.012+t*.022).g-.5;p.xz+=vec2(.8,.35)*(w1*.045+gs*.55)*y*y*S;
  for(int i=0;i<2;i++){vec3 e=p-hp[i];float l=length(e)+.001;p+=e/l*exp(-l*l*6.)*.25*y;}{vec2 e=p.xz-cameraPosition.xz;float l=length(e)+.001;p.xz+=e/l*smoothstep(.55,.1,l)*.3*y;p.y-=smoothstep(.55,.1,l)*.22*y*S;}
  k=vec2((mod(ty,4.)+clamp(position.x+.5,.012,.988))*.25,(floor(ty/4.)+1.-y*.985-.004)*.5);
  vec3 v=normalize(p-cameraPosition),N=normalize(N0+f*.35*(dot(f,v)>0.?-1.:1.));float nl=max(dot(N0,sunD),0.)*.75+.25*max(dot(N,sunD),0.),th=pow(max(dot(v,sunD),0.),3.);float va=vn(o.xz*.33),vb=vn(o.xz*.09+40.);
  vec3 g0=mix(vec3(.010,.085,.030),vec3(.006,.065,.060),vb),g1=mix(vec3(.19,.54,.055),vec3(.03,.42,.26),smoothstep(.35,.7,vb));g1=mix(g1,vec3(.52,.52,.07),smoothstep(.60,.95,va)*.6);g1=mix(g1,vec3(.10,.30,.40),smoothstep(.72,.92,vn(o.xz*.14+90.))*.5);
  vec3 L=cSun*nl*.62+amb(N0)*.95,T_=cSun*th*(.9*vec3(1.1,1.15,.55));vec3 mm=mt(o,N0);lo=g0*(L*.7+mm);hi=g1*(L+T_+mm)+cSky*.02;
  vec3 pc=dr.rgb;if(fract(id*29.)<.16)pc=vec3(1.,.93,.88);if(ty==7.)pc=mix(vec3(1.,.75,.25),vec3(.2,1.,.85),step(.5,vb));pe=pc*(L*.9+T_*.5+mm*.8+.05);
  float gg=.10+1.5*max(night,wake(o)),pu=.72+.28*sin(t*1.3+o.x*.5+o.z*.7+id*5.);float to=d<12.?touched(p):0.;ge=pc*gg*pu*(fl>.5||ty==7.?1.1:.0)+to*mix(vec3(.10,1.,.8),pc,.5)*1.4;hi+=mix(vec3(.0,.42,.34),vec3(.16,.14,.52),vb)*night*.32+to*vec3(.05,.5,.4);
  
#ifdef BIG
ge*=1.5;hi+=night*mix(vec3(.02,.20,.16),vec3(.05,.10,.26),vb);
#endif
vec3 W=p-cameraPosition;float l=length(W),lw=exp(-max(0.,p.y+120.)*.020);ff=clamp(1.-exp(-l*den*(.00085+.0048*lw)),0.,.95);fo=air(normalize(W*vec3(1.,.75,1.)));gl_Position=vis<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,
  `uniform sampler2D tx;varying vec2 k;varying vec3 lo,hi,pe,ge,fo;varying float ff;void main(){vec4 s=texture2D(tx,k);vec2 q=fwidth(k)*vec2(2048.,1024.);float a=s.a*(1.+.22*max(0.,log2(max(max(q.x,q.y),1.))));if(a<.34)discard;vec3 c=mix(lo,hi,s.r*s.r)*(.30+1.0*s.r);c=mix(c,pe*(.18+.95*s.r*s.r),s.g);if(s.b>s.g)c=mix(c,vec3(1.,.78,.25)*(hi+.25),smoothstep(.0,.4,s.b-s.g)*step(.3,s.g));c+=ge*(s.g*(.35+.5*s.b)+.6*s.b*s.b);gl_FragColor=vec4(fin(mix(c,fo,ff)),clamp((a-.34)/max(fwidth(a),.08)+.5,0.,1.));}`,{side:T.DoubleSide,alphaToCoverage:true,u:{tx:{value:tex},nb:{value:big}},...(big?{defines:{BIG:1}}:{})}),m=new T.Mesh(g,mat(0)),bm=mat(25),gm=mat(7);m.frustumCulled=false;scene.add(m);F.mesh=m;
 // scatter over the tops of a rock, evenly by area
 F.sow=(n,den,ok,size=.62,up=2)=>{const{G,h}=world.geos[n],z=h.size,o=h.lo,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),e=new T.Vector3(),f=new T.Vector3();let k=0;for(const g of G[0]){const P=g.attributes.position,N=g.attributes.normal,I=g.index.array;for(let i=0;i<I.length;i+=3){const i0=I[i],i1=I[i+1],i2=I[i+2];if(N.getY(i0)+N.getY(i1)+N.getY(i2)<up)continue;a.fromBufferAttribute(P,i0);b.fromBufferAttribute(P,i1).sub(a);c.fromBufferAttribute(P,i2).sub(a);const w=e.crossVectors(b,c).length()*.5*z*z*den;let cnt=Math.floor(w+rn());while(cnt-->0){let u=rn(),v=rn();if(u+v>1){u=1-u;v=1-v}f.copy(a).addScaledVector(b,u).addScaledVector(c,v).multiplyScalar(z);f.x+=o[0];f.y+=o[1];f.z+=o[2];const s=ok?ok(f):1;if(!s||rn()>s)continue;const nx=N.getX(i0),ny=Math.max(.3,N.getY(i0),Math.hypot(nx,N.getZ(i0))*1.35),nz=N.getZ(i0),K=Math.floor(f.x/C)+'|'+Math.floor(f.z/C)+'|'+Math.floor(f.y/12);let q=cells.get(K);if(!q)cells.set(K,q={d:[],x:(Math.floor(f.x/C)+.5)*C,y:f.y,z:(Math.floor(f.z/C)+.5)*C});q.d.push(f.x,f.y-.02,f.z,size*R(.65,1.35),rn(),0,nx/ny,nz/ny);k++}}}return k};
 // and by hand: [x,y,z, size, lean x, lean z]
 F.place=L=>{for(const p of L){const K=Math.floor(p[0]/C)+'|'+Math.floor(p[2]/C)+'|'+Math.floor(p[1]/12);let q=cells.get(K);if(!q)cells.set(K,q={d:[],x:(Math.floor(p[0]/C)+.5)*C,y:p[1],z:(Math.floor(p[2]/C)+.5)*C});q.d.push(p[0],p[1],p[2],p[3],rn(),0,p[4],p[5])}};
 // the same plants grown large and sparse, for hills too far off to carpet
 F.far=(n,den,ok,size,close,up)=>{const keep=new Map(cells);cells.clear();F.sow(n,den,ok,size,up);const D=[...cells.values()].flatMap(q=>q.d);cells.clear();for(const[k,v]of keep)cells.set(k,v);const N=D.length/8,a=new Float32Array(N*4),b=new Float32Array(N*4);for(let i=0;i<N;i++)for(let j=0;j<4;j++){a[i*4+j]=D[i*8+j];b[i*4+j]=D[i*8+4+j]}const G2=new T.InstancedBufferGeometry();G2.index=q.index;G2.setAttribute('position',q.attributes.position);G2.setAttribute('a',new T.InstancedBufferAttribute(a,4));G2.setAttribute('b',new T.InstancedBufferAttribute(b,4));G2.instanceCount=N;const bx=world.isl[n].box;G2.boundingSphere=bx.getBoundingSphere(new T.Sphere());const o=new T.Mesh(G2,close?gm:bm);scene.add(o);(F.fars??=[]).push([o,bx]);return N};
 F.done=()=>{for(const q of cells.values()){const n=q.d.length/8;for(let i=0;i<n;i++)q.d[i*8+5]=(i+.5)/n}F.last=null};
 // gather what is near; further off, fewer and larger
 F.k=1;F.update=head=>{const MX=MAX*F.k|0;for(const[o,b]of F.fars||[])o.visible=b.distanceToPoint(head)<330;if(F.last&&F.last.distanceToSquared(head)<4&&F.lk===F.k)return;F.lk=F.k;F.last=(F.last||new T.Vector3()).copy(head);const L=[];for(const q of cells.values()){const d=Math.hypot(q.x-head.x,q.y-head.y,q.z-head.z);if(d<FAR+4)L.push([d,q])}L.sort((a,b)=>a[0]-b[0]);let n=0;for(const[d,q]of L){let x=Math.min(1,Math.max(0,(d-5-4)/22));const sq=Math.sqrt(x),keep=1-.87*(sq*(2-sq)*.55+.45*x)+.07,c=Math.min(q.d.length/8,Math.ceil(q.d.length/8*keep));for(let i=0;i<c&&n<MX;i++,n++){const j=i*8,D=q.d;A[n*4]=D[j];A[n*4+1]=D[j+1];A[n*4+2]=D[j+2];A[n*4+3]=D[j+3];B[n*4]=D[j+4];B[n*4+1]=D[j+5];B[n*4+2]=D[j+6];B[n*4+3]=D[j+7]}if(n>=MX)break}g.instanceCount=n;aa.clearUpdateRanges();bb.clearUpdateRanges();aa.addUpdateRange(0,n*4);bb.addUpdateRange(0,n*4);aa.needsUpdate=bb.needsUpdate=true;m.visible=n>0;F.n=n};
 return F}
