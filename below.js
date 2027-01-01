// The ground beneath the Root: ash and black water, the dying foot of the great tree, and the thing that has grown there.
// The opening scene plays here. So does the end of the queen.
import * as T from 'three';
import {U,M,Geo,setZone,again} from './gfx.js?v=8';
import {sc,sn,layer,shape,scanMat} from './scan.js?v=8';
import {loadPerson,footShade} from './folk.js?v=8';
import {SAY,NAMES} from './lines.js?v=8';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export const AT=V(-222,-330,-20),TUMOR=V(0,7.2,-17);
let s0=77;const rn=()=>(s0=s0*16807%2147483647)/2147483647,R=(a,b)=>a+(b-a)*rn();
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},nz=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return(hs(i,j)*(1-a)+hs(i+1,j)*a)*(1-b)+(hs(i,j+1)*(1-a)+hs(i+1,j+1)*a)*b},fb=(x,y)=>nz(x,y)*.5+nz(x*2.1+5,y*2.1)*.25+nz(x*4.3,y*4.3+9)*.125+nz(x*8.7,y*8.7)*.06;
// how high the dead ground lies
export const ground=(x,z)=>{const r=Math.hypot(x,z),f=ss(5,26,r);return(fb(x*.05+3,z*.05)-.47)*7*f+(fb(x*.3,z*.3)-.47)*.55+ss(62,100,r)*(14+26*fb(x*.045+9,z*.045))-.10};
// a picture wrapped on a plain mesh: one file of corners, three pictures
export async function prop(n,dir='below/'){const[b,c,nn,k]=await Promise.all([fetch(dir+n+'.bin?v=1').then(r=>{if(!r.ok)throw new Error('missing '+n);return r.arrayBuffer()}),...['c','n','k'].map(k=>again(()=>new Promise((ok,no)=>new T.TextureLoader().load(dir+n+'_'+k+'.webp?v=1',t=>{t.flipY=false;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;ok(t)},undefined,()=>no(new Error('missing '+n+k))))))]);
 const[v,f]=new Uint32Array(b,0,2),g=new T.BufferGeometry();let o=8;g.setAttribute('position',new T.BufferAttribute(new Float32Array(b,o,v*3),3));o+=v*12;g.setAttribute('uv',new T.BufferAttribute(new Float32Array(b,o,v*2),2));o+=v*12;g.setIndex(new T.BufferAttribute(new Uint32Array(b,o,f*3),1));return{g,c,n:nn,k}}
export const propMat=(p,o={})=>new M(`varying vec2 k;varying vec3 w,a0,a1,a2;void main(){k=uv;
#ifdef USE_INSTANCING
 mat4 mm=modelMatrix*instanceMatrix;
#else
 mat4 mm=modelMatrix;
#endif
 vec4 e=mm*vec4(position,1.);w=e.xyz;a0=normalize(mm[0].xyz);a1=normalize(mm[1].xyz);a2=normalize(mm[2].xyz);gl_Position=projectionMatrix*viewMatrix*e;}`,`uniform sampler2D c0,n0,k0;uniform vec3 tint;varying vec2 k;varying vec3 w,a0,a1,a2;
float ggx(vec3 N,vec3 v,vec3 l,float r){vec3 h=normalize(v+l);float a=r*r,nh=max(dot(N,h),0.),d=nh*nh*(a*a-1.)+1.;float vh=max(dot(v,h),0.);return a*a/(3.14159*d*d+1e-5)*.25/max(.1,vh*vh*(r+.5)*(r+.5))*max(dot(N,l),0.);}
void main(){vec3 al=pow(texture2D(c0,k).rgb,vec3(2.2))*tint,t_=texture2D(n0,k).rgb*2.-1.,kk=texture2D(k0,k).rgb;vec3 N=normalize(a0*t_.x+a1*t_.y+a2*t_.z),v=normalize(cameraPosition-w);if(dot(N,v)<-.2)N=-N;float d=distance(w,cameraPosition);
 if(d<9.){float g=texture(pack,vec3((abs(N.y)>.6?w.xz:w.xy+w.zy)*1.3,0.)).r;al*=mix(1.,.55+1.15*g,smoothstep(9.,3.,d)*.6);}
 ${o.frag||''} float ro=clamp(kk.r,.3,1.),nl=max(dot(N,sunD),0.),sh=shd(w+N*.05);vec3 r=al*(cSun*nl*sh+amb(N)*1.25+mt(w,N));r+=mix(vec3(.04),al,kk.g)*(cSun*sh*ggx(N,v,sunD,ro)+gleam(w,N,v,ro)+air(reflect(-v,N))*(.25+.6*kk.g));
 gl_FragColor=vec4(fin(haze(r,w)),1.);}`,{u:{c0:{value:p.c},n0:{value:p.n},k0:{value:p.k},tint:{value:o.tint||V(1,1,1)}},side:T.DoubleSide});
// ---------- the place
export async function buildBelow(){const g=new T.Group(),Q={g,ready:false,pulse:{value:0},hurt:{value:0}};g.position.copy(AT);g.updateMatrixWorld(true);
 const SCN='uniform mediump sampler2DArray sc,sn;',LB=layer('jbark').toFixed(1),LR=layer('root').toFixed(1),LC=layer('cliff2').toFixed(1),u={sc,sn,pu:Q.pulse,hurt:Q.hurt};
 // ash, cracked where it has dried, and black water in the hollows
 {const n=220,P=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const a=(i/n-.5)*2,b=(j/n-.5)*2,x=Math.sign(a)*Math.pow(Math.abs(a),1.9)*118,z=Math.sign(b)*Math.pow(Math.abs(b),1.9)*118;P.push(x,ground(x,z),z)}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();
  const m=new T.Mesh(q,new M('varying vec3 w,n,p0;void main(){p0=position;vec4 e=modelMatrix*vec4(position,1.);w=e.xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*e;}',SCN+`uniform float pu;varying vec3 w,n,p0;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);float d=distance(w,cameraPosition);vec2 q=w.xz;
   float big=fbm(q*.07),m2=fbm(q*.45+7.);vec3 a=texture(pack,vec3(q*.30,0.)).rgb,b=texture(pack,vec3(q*1.25+.4,0.)).rgb,e=texture(sc,vec3(q*.17,${LC})).rgb;float h=a.r*.55+b.r*.45;
   // the cracks: cells of dried mud, two sizes
   vec2 g1=q*.55+vec2(m2,big)*.8,ip=floor(g1),f=fract(g1);float d1=9.,d2=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),c=o+vec2(h2(ip+o),h2(ip+o+31.))-f;float l=dot(c,c);if(l<d1){d2=d1;d1=l;}else if(l<d2)d2=l;}float ck=sqrt(d2)-sqrt(d1);ck+=(h-.45)*.16;
   float crack=smoothstep(.085,.0,ck),lip=smoothstep(.22,.06,ck);
   vec3 al=mix(vec3(.052,.046,.046),vec3(.135,.118,.110),smoothstep(.25,.7,h+m2*.35-.15))*(.45+.9*e.g);al*=mix(1.,.35,crack);al=mix(al,al*vec3(1.25,.86,.74),smoothstep(.5,.75,big));
   vec2 bm=(a.gb*2.-1.)*.9+(b.gb*2.-1.)*.7*smoothstep(14.,3.,d);N=normalize(N+vec3(bm.x,0.,bm.y)*.85+vec3(dFdx(ck),0.,dFdy(ck))*0.);
   float wet=smoothstep(.40,.34,p0.y+.45+(h-.5)*.10+(big-.5)*.5);float ro=mix(.85,.45,lip);
   float rp=texture2D(cl,q*.11+t*.006).r-.5;N=normalize(mix(N,vec3(rp*.05,1.,rp*.05),wet));al=mix(al,vec3(.006,.005,.007),wet);
   vec3 r=al*(cSun*max(dot(N,sunD),0.)+amb(N)*1.3+mt(w,N));vec3 rf=reflect(-v,N);float fr=.03+.97*pow(1.-max(dot(N,v),0.),5.);r+=air(rf)*fr*mix(.10,1.,wet)+gleam(w,N,v,mix(ro,.16,wet))*mix(.05,.9,wet);
   float beat=.55+.45*pu,run=pow(.5+.5*sin(length(p0.xz-vec2(0.,-17.))*.55-t*1.7),4.),nr=smoothstep(58.,8.,length(p0.xz-vec2(0.,-17.)));float em=crack*(1.-wet)*nr*smoothstep(.42,.62,fbm(q*.12+2.));r+=vec3(1.5,.16,.05)*em*em*(.25+1.5*run*beat);
   gl_FragColor=vec4(fin(haze(r,w)),1.);}`,{u}));m.frustumCulled=false;g.add(m);Q.land=m}
 // ---------- the foot of the tree: a column of strands coming down out of the dark, and the roots it throws out
 const wood=new Geo(),B=(k,L)=>(a,b)=>[a*L,b,k,1],core=V(0,0,-25);
 for(let k=0;k<11;k++){const a0=k*.5712+.2,P=[],n=70;for(let i=0;i<=n;i++){const q=i/n,y=78*(1-q),r=5.2+1.2*Math.sin(k*2.1)+7.5*Math.pow(q,5)+.6*Math.sin(q*9+k),a=a0+q*1.9;P.push([core.x+Math.cos(a)*r,y-1.2,core.z+Math.sin(a)*r,1.75+.35*Math.sin(k*3.1)+.25*Math.sin(q*14+k*2)])}wood.tube(P,16,B(k,78))}
 const big=[];for(let k=0;k<15;k++){const a=k*.4189+R(-.12,.12),L=R(26,62);if(Math.cos(a-Math.PI/2)>.72&&k!==99){/* leave her court open */if(Math.abs(Math.cos(a))<.45)continue}const P=[],n=54,cv=R(-.9,.9),r0=R(1.1,2.3);for(let i=0;i<=n;i++){const q=i/n,d=8+L*q,b=a+cv*q*q+.10*Math.sin(q*11+k),x=core.x+Math.cos(b)*d,z=core.z+Math.sin(b)*d,r=r0*(1-q*.86)+.05,arch=Math.max(0,Math.sin(q*9+k*1.3))*3.4*(1-q)*(k%3?.35:1.2);P.push([x,ground(x,z)+r*.25+7.5*Math.pow(1-q,5)+arch-q*q*.6,z,r])}wood.tube(P,13,B(k+20,L));big.push(P);
  for(let j=0;j<4;j++){const p=P[10+j*10],b=a+(j%2?1:-1)*R(.5,1.2),l=R(4,12),S=[];for(let i=0;i<=16;i++){const q=i/16,x=p[0]+Math.cos(b+q*.8)*l*q,z=p[2]+Math.sin(b+q*.8)*l*q;S.push([x,Math.max(ground(x,z)-.1,p[1]+(ground(x,z)-p[1])*ss(0,.5,q))+.12*Math.sin(q*12),z,p[3]*.5*(1-q*.92)+.02])}wood.tube(S,8,B(k+40+j,l))}}
 // hanging rootlets
 for(let k=0;k<46;k++){const a=R(0,6.28),d=R(6,46),x=core.x+Math.cos(a)*d,z=core.z+Math.sin(a)*d,y0=R(26,48),l=R(8,24),P=[];if(Math.hypot(x,z)<7)continue;for(let i=0;i<=14;i++){const q=i/14;P.push([x+Math.sin(q*5+k)*.7*q,y0-l*q,z+Math.cos(q*4+k)*.7*q,(.28+.1*Math.sin(k))*(1-q*.9)+.012])}wood.tube(P,6,B(k+70,l))}
 const wm=new M('attribute vec4 col;varying vec4 c;varying vec3 w,n;void main(){c=col;vec4 e=modelMatrix*vec4(position,1.);w=e.xyz;n=normal;gl_Position=projectionMatrix*viewMatrix*e;}',SCN+`uniform float pu;varying vec4 c;varying vec3 w,n;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);float d=distance(w,cameraPosition);vec2 k=vec2(c.y*6.,c.x*.5);vec3 a=texture(sc,vec3(k.x*.34,k.y*.42,${LB})).rgb,b=texture(sc,vec3(k.x*1.1+.3,k.y*1.3,${LB})).rgb;vec2 x1=texture(sn,vec3(k.x*.34,k.y*.42,${LB})).rg*2.-1.,x2=texture(sn,vec3(k.x*1.1+.3,k.y*1.3,${LB})).rg*2.-1.;float h=a.g*.6+b.g*.4;vec3 B=normalize(cross(N,vec3(.02,1.,.01))),G=N;N=normalize(N+B*(x1.x*1.3+x2.x*.9)+cross(B,N)*(x1.y*1.3+x2.y*.9));
   vec3 al=mix(vec3(.020,.017,.019),vec3(.155,.125,.115),smoothstep(.12,.6,h))*(.6+.6*a);float ash=smoothstep(.35,.9,G.y+(vn(w.xz*1.3)-.5)*.6);al=mix(al,vec3(.13,.12,.12)*(.5+h),ash*.7);
   vec3 r=al*(cSun*max(dot(N,sunD),0.)+amb(N)*1.2+mt(w,N)*1.1)+gleam(w,N,v,.42)*.16*smoothstep(.1,.5,h)+air(reflect(-v,N))*pow(1.-max(dot(N,v),0.),4.)*.3;
   // the sickness in the grain, drawn inward to the thing that drinks it
   float td=distance(w,gp),ve=smoothstep(.27,.10,h)*smoothstep(.38,.66,vn(vec2(c.y*7.,c.x*.16)+c.z));float run=pow(.5+.5*sin(td*.42+t*2.2+c.z),5.);r+=vec3(1.55,.15,.06)*ve*smoothstep(46.,4.,td)*(.18+1.4*run*(.5+.5*pu));
   gl_FragColor=vec4(fin(haze(r,w)),1.);}`,{u});const wd=new T.Mesh(wood.geo(),wm);wd.frustumCulled=false;g.add(wd);Q.wood=wd;
 // ---------- the tumor: knots of black growth pressed together, something burning between them
 {const q=new T.IcosahedronGeometry(1,48),P=q.attributes.position,S=[];for(let i=0;i<54;i++){const y=1-2*(i+.5)/54,r=Math.sqrt(1-y*y),a=i*2.39996+R(-.3,.3);S.push([V(Math.cos(a)*r,y+R(-.08,.08),Math.sin(a)*r).normalize(),R(.22,.46),R(.10,.42)])}const cr=new Float32Array(P.count),v=V();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).normalize();let a=0,b=0,hh=0;for(const[c,r,h]of S){const d=v.distanceTo(c)/r,f=Math.sqrt(Math.max(0,1-d*d))*h;if(f>a){b=a;a=f}else if(f>b)b=f;hh+=f*.16}const gap=Math.min(1,(a-b)/.10);cr[i]=1-gap;const r=.80+a*.85+hh*.5-(1-gap)*.035+.012*Math.sin(v.x*31+v.y*23)*Math.sin(v.z*29);v.multiplyScalar(r);v.y*=1.22;v.y-=Math.max(0,-v.y-.6)*.35;P.setXYZ(i,v.x,v.y,v.z)}q.setAttribute('cr',new T.BufferAttribute(cr,1));
  // one skin: corners in the same place share a normal
  const key=new Map(),idx=[];for(let i=0;i<P.count;i++){const k=(P.getX(i)*2e3|0)+','+(P.getY(i)*2e3|0)+','+(P.getZ(i)*2e3|0);let j=key.get(k);if(j==null)key.set(k,j=i);idx.push(j)}q.setIndex(idx);q.deleteAttribute('normal');q.computeVertexNormals();
  const m=new T.Mesh(q,new M('attribute float cr;uniform float pu;varying float c;varying vec3 w,n,p0;void main(){c=cr;p0=position;vec3 p=position*(1.+.028*pu*(1.-cr*.6)+.012*sin(t*2.1+position.y*4.));vec4 e=modelMatrix*vec4(p,1.);w=e.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*e;}',SCN+`uniform float pu,hurt;varying float c;varying vec3 w,n,p0;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w),b=pow(abs(N),vec3(4.));b/=b.x+b.y+b.z;vec2 uv=b.x>b.z?p0.zy:p0.xy;vec3 a=texture(pack,vec3(uv*.9,2.)).rgb,e=texture(pack,vec3(uv*3.1+.3,0.)).rgb;vec2 m=(a.gb*2.-1.)*.8+(e.gb*2.-1.)*.45;N=normalize(N+(b.x>b.z?vec3(0.,m.y,m.x):vec3(m.x,m.y,0.))*.75);float h=a.r*.6+e.r*.4;
   vec3 al=mix(vec3(.030,.012,.022),vec3(.115,.040,.060),smoothstep(.2,.65,h));al=mix(al,vec3(.014,.008,.012),smoothstep(.35,.95,c));float nv=max(dot(N,v),0.);vec3 r=al*(cSun*max(dot(N,sunD),0.)+amb(N)*1.5);vec3 R_=reflect(-v,N);r+=air(R_)*(.05+.95*pow(1.-nv,5.))*1.3+cSun*pow(max(dot(N,normalize(v+sunD)),0.),60.)*.55;
   // light from inside: bright in the seams, a dull glow through the thin skin
   float be=.35+.65*pu,ho=smoothstep(.55,1.,c+(.5-h)*.35);r+=mix(vec3(1.9,.18,.04),vec3(3.6,1.3,.35),ho*ho*be)*pow(ho,2.2)*be*2.6;r+=vec3(.42,.030,.035)*smoothstep(.55,.15,h)*(.10+.5*be)*(.35+.65*vn(p0.xy*3.+p0.z*2.+t*.15));r=mix(r,vec3(5.,3.6,2.2),hurt*(.25+.75*ho));
   gl_FragColor=vec4(fin(haze(r,w)),1.);}`,{u}));m.position.copy(TUMOR);m.scale.set(5.2,5.0,4.6);m.rotation.y=.6;g.add(m);Q.tumor=m;
  // thorns, and the arms it holds on with
  const th=new Geo();for(let i=0;i<70;i++){const[d]=S[i%54],a=d.clone().add(V(R(-.35,.35),R(-.35,.35),R(-.35,.35))).normalize(),l=R(.35,1.3)*(i%5?1:2.1),o=a.clone().multiplyScalar(5.1),b=V(R(-.5,.5),R(-.2,.7),R(-.5,.5)),P=[];for(let k=0;k<=7;k++){const q=k/7;P.push([TUMOR.x+o.x+a.x*l*q+b.x*q*q*l*.5,TUMOR.y+o.y*1.1+a.y*l*q+b.y*q*q*l*.5,TUMOR.z+o.z*.9+a.z*l*q+b.z*q*q*l*.5,.17*(1-q)*(.6+l*.35)+.004])}th.tube(P,7,B(i,l))}
  for(let i=0;i<13;i++){const a=i*.483+.3,P=[];for(let k=0;k<=30;k++){const q=k/30,d=3.2+R(0,.1)+7.5*q,an=a+.5*Math.sin(q*3+i),y=TUMOR.y-1+Math.sin(an)*d*(.8+.5*q)*.9;P.push([Math.cos(an)*d*.95,Math.max(y,.1+ground(Math.cos(an)*d,-19)),TUMOR.z-1.2-1.6*q+.5*Math.sin(q*8+i),.62*(1-q*.9)+.05])}th.tube(P,9,B(i+9,9))}
  const tm=new T.Mesh(th.geo(),wm);tm.frustumCulled=false;g.add(tm)}
 // broken stone
 {const _m=new T.Matrix4(),_q=new T.Quaternion(),mat=scanMat('rock',{grade:'al=mix(vec3(dot(al,vec3(.33))),al,.25)*.42;mo=0.;'});for(const[n,c,r0,r1,a,b]of[['cliff1',5,40,62,1.3,2.4],['mount',5,46,66,1.6,3],['bould',16,9,44,.5,1.6]]){let q;try{q=shape([[n]])}catch{continue}const im=new T.InstancedMesh(q,mat,c);for(let i=0;i<c;i++){const an=R(0,6.28),d=R(r0,r1),x=Math.cos(an)*d,z=Math.sin(an)*d-4;_q.setFromEuler(new T.Euler(R(-.2,.2),R(0,6.28),R(-.2,.2)));im.setMatrixAt(i,_m.compose(V(x,ground(x,z)-.3,z),_q,V(1,1,1).multiplyScalar(R(a,b))))}im.frustumCulled=false;g.add(im)}}
 // embers going up, ash coming down
 {const n=900,P=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=rn();const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(P,3));const m=new T.Points(q,new M('uniform float px,pu;varying vec4 c;void main(){float e=step(.55,position.x*7.-floor(position.x*7.));vec3 b=vec3(46.,20.,46.),p=position*b;float s=.4+position.y;p.y+=e>.5?t*(.7+s*1.1):-t*(.22+s*.25);p.x+=sin(t*.5+position.z*40.)*.8;p.z+=cos(t*.43+position.x*40.)*.8;vec3 o=cameraPosition-b*.5;p=mod(p-o,b)+o;float gy=-330.;vec4 v=viewMatrix*vec4(p,1.);float f=smoothstep(23.,14.,length(p-cameraPosition))*smoothstep(.3,1.2,-v.z)*smoothstep(gy-.2,gy+.5,p.y);c=e>.5?vec4(2.2,.5,.10,f*(.55+.45*sin(t*9.+position.z*60.))):vec4(.20,.17,.18,f*.7);gl_Position=projectionMatrix*v;gl_PointSize=clamp(px*(e>.5?.013:.020)*s/-v.z,1.2,14.);}','varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(pow(min(c.rgb,1.),vec3(.4545)),c.a*smoothstep(1.,.2,r));}',{u,transparent:true,depthWrite:false}));m.frustumCulled=false;m.renderOrder=6;g.add(m)}
 // mist that lies along the ground
 {const n=34,o=new T.InstancedBufferGeometry(),p=new T.PlaneGeometry(1,1);o.index=p.index;o.attributes.position=p.attributes.position;const A=new Float32Array(n*4);for(let i=0;i<n;i++){const a=i*2.4,d=9+i*1.45;A.set([Math.cos(a)*d,.8+rn()*1.6,Math.sin(a)*d-6,9+rn()*12],i*4)}o.setAttribute('a',new T.InstancedBufferAttribute(A,4));o.instanceCount=n;const m=new T.Mesh(o,new M('attribute vec4 a;varying vec2 k;varying vec3 w;varying float id;void main(){k=position.xy;id=fract(a.x*3.1);vec4 c=modelMatrix*vec4(a.x+sin(t*.05+id*9.)*3.,a.y+(a.w*.10),a.z,1.);vec3 f=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z)),r=vec3(f.z,0.,-f.x);vec3 p=c.xyz+r*position.x*a.w+vec3(0.,1.,0.)*position.y*a.w*.34;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}','varying vec2 k;varying vec3 w;varying float id;void main(){float n=texture2D(cl,k*vec2(.35,.16)+id*7.+t*.004).r*.6+texture2D(cl,k*vec2(.8,.4)+id*3.-t*.006).g*.5;float e=smoothstep(.5,.1,length(k*vec2(1.,1.25)));float d=distance(w,cameraPosition);float a=smoothstep(.30,.85,n)*e*.36*smoothstep(2.,7.,d);vec3 c=cFog*.55+cSky*.35+mt(w,vec3(0.,0.,0.)+normalize(gp-w))*.16;gl_FragColor=vec4(fin(haze(c,w)),a);}',{u,transparent:true,depthWrite:false}));m.frustumCulled=false;m.renderOrder=5;g.add(m)}
 // her court
 await prop('ruin').then(p=>{const m=new T.Mesh(p.g,propMat(p,{tint:V(.50,.47,.50)}));m.position.set(-13.5,ground(-13.5,-13)-.35,-13);m.rotation.y=.95;m.scale.setScalar(1.25);m.frustumCulled=false;g.add(m);Q.ruin=m}).catch(e=>console.warn(e));
 // ---------- who lives here
 const P=Q.people={};P.queen=await loadPerson('queen');const G0=await loadPerson('priest');const L=[G0];for(let i=1;i<4;i++)L.push(await loadPerson('priest',{tall:[1,1.03,.98,1.05][i]}));Q.guards=L;
 const coal=new T.PlaneGeometry(.055,.03),cm=new M('varying vec2 k;void main(){k=position.xy/vec2(.0275,.015);vec4 e=modelViewMatrix*vec4(0.,0.,0.,1.);e.xy+=position.xy*1.5;e.z+=.02;gl_Position=projectionMatrix*e;}','varying vec2 k;uniform float pu;void main(){float a=exp(-dot(k,k)*3.5);gl_FragColor=vec4(mix(vec3(1.,.20,.05),vec3(1.,.8,.5),a*a),a*(.65+.35*pu));}',{u,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 L.forEach((p,i)=>{const[x,z,a]=[[-3.4,-6.2,.5],[3.6,-6.0,-.5],[-5.6,-1.6,.95],[5.4,-1.0,-.95]][i];p.place(V(AT.x+x,AT.y+ground(x,z),AT.z+z),a);p.free=false;g.parent;for(const s of[-1,1]){const c=new T.Mesh(coal,cm);c.position.set(s*.030,.108,.045);p.B.head.add(c);c.renderOrder=3}});
 Q.all=[P.queen,...L];P.queen.key.set(2.5,2.3,2.5);for(const p of L)p.key.set(.5,.5,.72);for(const p of Q.all)p.gcol.set(.05,.012,.008);P.queen.gcol.set(.16,.06,.06);P.queen.stance=1;P.queen.pose='hip';
 // she beats like a heart, slowly
 let bt=0;Q.beat=null;Q.update=dt=>{const k=U.t.value*.62%1,b=Math.exp(-k*9)+.7*Math.exp(-Math.pow((k-.20)*16,2));Q.pulse.value=b;if(k<bt)Q.beat?.();bt=k;for(const p of Q.all)if(p.g.visible)p.update(dt)};
 Q.show=(on,scene)=>{U.gp.value.copy(on?V().addVectors(AT,TUMOR).add(V(0,.5,3.2)):V(-222,42,-20));U.gc.value.set(...(on?[2.6,.42,.16]:[1.5,.42,.80]));setZone(on?'blight':null,on?1:0);U.den.value=on?2.1:1;U.wy.value=-999};Q.ready=true;return Q}
// ---------- the opening: she tells the dark what she means to do. cb.end when it is over
export function buildOpening({ren,cam,rig,snd,veil,xr,body,sky}){const scene=new T.Scene(),O={on:false,scene};let Q=null,loading=null,i=0,left=0,voice=null,tl=0,shot=-1,shT=0,done=null,fade=1,leaving=0,line='';
 O.load=()=>loading??=buildBelow().then(q=>{Q=O.Q=q;scene.add(q.g);for(const p of q.all)scene.add(p.g);ren.compile(scene,cam);return q}).catch(e=>{console.warn(e);loading=null;return null});
 // where you stand, what you face, how long the lens is on a flat screen: [x,y,z],[look x,y,z],fov, drift
 const SHOT=[{p:[5.6,0,8.2],l:[-.6,4.2,-10],f:52,d:[-.9,0,-.9]},{p:[2.3,-.45,.0],l:[-.10,1.10,-3.5],f:32,d:[-.3,.05,-.15]},{p:[-1.05,-1.1,.35],l:[.05,1.12,-3.7],f:33,d:[.2,0,-.2]},{p:[.42,.10,-1.75],l:[0,1.66,-3.5],f:24,d:[-.14,0,-.16]}];
 const PLAY=[['qz1',0],['qz2',0],['qz3',1],['qz4',2],['qz5',2],['qz6',3],['qz7',3]];
 const S=V(0,0,-3.5),_a=V(),_b=V();let wing=0,wantW=0,armT=0;
 const cut=k=>{shot=k;shT=0;fade=1;const s=SHOT[k],y=ground(S.x,S.z);O.y=y;_a.set(s.p[0],0,s.p[2]);_b.set(s.l[0],0,s.l[2]).sub(_a);const yaw=Math.atan2(-_b.x,-_b.z);if(xr()){rig.rotation.y+=yaw-body.yaw();rig.updateMatrixWorld(true);body.refresh();const near=k?.62:.8;rig.position.x+=AT.x+S.x+(s.p[0]-S.x)*near-body.head.x;rig.position.z+=AT.z+S.z+(s.p[2]-S.z)*near-body.head.z;rig.position.y=AT.y+y+.02}const q=Q.people.queen;q.look=null;q.free=false;if(k===0){q.place(V(AT.x+S.x,AT.y+ground(S.x,S.z),AT.z+S.z),2.9);wantW=0;q.act=null}if(k===1){q.place(q.g.position.clone(),1.9);q.home=.75}if(k===2){q.place(q.g.position.clone(),-.35);q.home=-.35;wantW=.5}if(k===3){q.place(q.g.position.clone(),.28);q.home=.28;wantW=.55}};
 O.cutTo=cut;
 O.start=async cb=>{done=cb;const q=Q||await O.load();if(!q){cb();return}O.on=true;i=-1;left=2.2;shot=-1;leaving=0;tl=0;wing=0;q.show(true);sky.all();q.beat=()=>snd.beat?.(.8);snd.mood=2;snd.dark?.(true);cut(0)};
 const finish=()=>{O.on=false;voice?.stop?.();voice=null;O.line='';Q.show(false);sky.all();cam.position.set(0,0,0);snd.mood=0;snd.dark?.(false);cam.fov=cam.aspect<.8?88:74;cam.updateProjectionMatrix();rig.rotation.set(0,0,0);done?.()};
 O.skip=()=>{if(O.on&&!leaving&&tl>1)leaving=.01};
 O.update=dt=>{const q=Q,Z=q.people.queen;tl+=dt;shT+=dt;const s=SHOT[shot];
  if(!leaving&&!O.hold&&(left-=dt)<=0){i++;if(i>=PLAY.length)leaving=.01;else{const[id,k]=PLAY[i];if(k!==shot)cut(k);const n=SAY[id];O.line=NAMES.queen+': '+n.t;left=1.6+n.t.length*.072;Z.act=n.act||null;Z.mood=n.m??.2;Z.brow=n.b||0;if(n.w_!=null)wantW=n.w_;const me=id;voice=null;snd.talk?.(id,()=>Z.head(_a)).then(v=>{if(!v)return;if(!O.on||PLAY[i]?.[0]!==me){v.stop();return}voice=v;left=v.d+(n.gap??.7);Z.say=()=>v.level()});Z.say=()=>.1+.1*Math.sin(U.t.value*15)*Math.sin(U.t.value*6)}}
  if(voice&&left<.5)Z.say=null;Z.look=shot===3||shot===2&&i>=4?body.head:null;if(Z.look)Z.free=false;
  // wings
  wing+=(wantW-wing)*Math.min(1,dt*(wantW>wing?1.5:.8));const br=.03*Math.sin(U.t.value*1.1);
  q.update(dt);for(const[n,k]of[['winL',1],['winR',-1]]){const b=Z.B[n];if(b)b.rotation.set(-.10*wing,-k*(.55*wing+br),k*(.42*wing+br*.6),'YXZ')}
  if(!xr()){const e=shT/14,f=s.f*(cam.aspect<1?1.5:1);cam.position.set(0,0,0);cam.rotation.set(0,0,0);rig.position.set(AT.x+s.p[0]+s.d[0]*e,AT.y+O.y+1.62+s.p[1]+s.d[1]*e,AT.z+s.p[2]+s.d[2]*e);_a.set(AT.x+s.l[0],AT.y+O.y+s.l[1],AT.z+s.l[2]);const m=new T.Matrix4().lookAt(rig.position,_a,V(0,1,0));rig.quaternion.setFromRotationMatrix(m);O.fov=f;if(Math.abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix()}rig.updateMatrixWorld(true)}
  if(leaving){leaving+=dt;q.hurt.value=0;fade=ss(0,.9,leaving);if(leaving>1.0){finish();return}}else fade=Math.max(0,1-shT/.9)*(shT<9?1:0);O.fade=fade};
 return O}
