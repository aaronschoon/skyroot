// The people of the Skyroot. Figures by UFRE Studio, Pigcraft and Atahan3D (CC BY 4.0) and noobozkurt (CC0), slimmed, jointed and given faces by tools/elf.
// They breathe, shift their weight, look at you, talk with their hands, and their lips follow their voice.
import * as T from 'three';
import {U,M} from './gfx.js?v=7';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp,wrap=a=>a-Math.round(a/6.2831853)*6.2831853;
const small=/Quest|Oculus|Android/.test(navigator.userAgent);const files=new Map(),once=(k,f)=>{if(!files.has(k))files.set(k,f());return files.get(k)};
const tex=n=>once(n,()=>new Promise((ok,no)=>new T.TextureLoader().load('folk/'+n+'.webp?v=1',t=>{t.flipY=false;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;ok(t)},undefined,()=>no(new Error('could not load '+n)))));
const VS=`#include <skinning_pars_vertex>
attribute vec2 uv;uniform vec4 mo,eA,eB;uniform vec3 f3;uniform vec4 shape;varying vec3 q0,w,m0,m1,m2,n0;varying vec2 k;varying float ao_;
void main(){k=uv;n0=normal;ao_=abs(normal_ao);vec3 p=position*2.;q0=p;
 // the face: jaw, corners of the mouth, brows
 vec3 d=p-mo.xyz;float fr=smoothstep(-.075,-.045,d.z);float lat=exp(-d.x*d.x/(mo.w*mo.w*2.9));
 p.y-=f3.x*.0125*lat*fr*clamp((.0016-d.y)/.0062,0.,1.)*smoothstep(-.075,-.040,d.y);p.z-=f3.x*.004*lat*fr*smoothstep(.0,-.02,d.y)*smoothstep(-.075,-.040,d.y);p.y+=f3.x*.0016*lat*fr*smoothstep(-.0012,.0012,d.y)*smoothstep(.016,.006,d.y);
 vec2 c=vec2(abs(d.x)-mo.w*.95,d.y);float cn=exp(-dot(c,c)/1.5e-4)*fr;p.y+=f3.y*.0040*cn;p.x+=sign(d.x)*f3.y*.0022*cn;p.z-=f3.y*.0016*cn;
 vec2 ck=vec2(abs(d.x)-mo.w*1.35,d.y-.030);float ch=exp(-dot(ck,ck)/2.4e-4)*fr;p.y+=f3.y*.0016*ch;p.z+=f3.y*.0012*ch;
 for(int i=0;i<2;i++){vec4 e=i==0?eA:eB;vec2 b=p.xy-e.xy-vec2(0.,.019);float g=exp(-b.x*b.x/4.2e-4-b.y*b.y/1.1e-4)*step(e.z-.05,p.z);p.y+=f3.z*.0032*g;}
 // build: narrower or broader, fuller or finer in the face
 p.xz*=mix(vec2(1.),vec2(shape.x),smoothstep(1.52,1.30,p.y));{float hd=smoothstep(mo.y-.06,mo.y,p.y)*fr;p.x=mix(p.x,mo.x+(p.x-mo.x)*shape.y,hd*smoothstep(mo.y+.05,mo.y-.02,p.y));p.y+=shape.z*.01*hd*smoothstep(.03,-.05,d.y)*-1.;}
 mat4 sk=skinWeight.x*getBoneMatrix(skinIndex.x)+skinWeight.y*getBoneMatrix(skinIndex.y)+skinWeight.z*getBoneMatrix(skinIndex.z)+skinWeight.w*getBoneMatrix(skinIndex.w);
 HOOK
 vec4 e=sk*vec4(p,1.);m0=sk[0].xyz;m1=sk[1].xyz;m2=sk[2].xyz;w=e.xyz;gl_Position=projectionMatrix*viewMatrix*e;}`.replace('attribute vec2 uv;','attribute float normal_ao;');
const FS=`uniform sampler2D map,nmap,kmap;uniform vec4 mo,eA,eB,jA,jB;uniform vec3 f3,lidc,hairT,skinT,clothT,mark,lk;uniform vec3 vary;uniform float cool;varying vec3 q0,w,m0,m1,m2,n0;varying vec2 k;varying float ao_;
float line2(float x,float r){return exp(-x*x/(r*r));}
float ggx(vec3 N,vec3 v,vec3 l,float r){vec3 h=normalize(v+l);float a=r*r,nh=max(dot(N,h),0.),d=nh*nh*(a*a-1.)+1.;float vh=max(dot(v,h),0.);return a*a/(3.14159*d*d+1e-5)*.25/max(.1,vh*vh*(r+.5)*(r+.5))*max(dot(N,l),0.);}
void main(){vec2 uv=k;float d=distance(w,cameraPosition),near=smoothstep(5.,1.,d);
 // eyes: the iris slides toward what it is looking at, and lids come down over it
 float lid=0.,lash=0.,wet=0.;for(int i=0;i<EYES_;i++){vec4 e=i==0?eA:eB,j=i==0?jA:jB;vec2 p=q0.xy-e.xy;if(q0.z<e.z-.03||abs(p.x)>.03||abs(p.y)>.02)continue;float L=.0178,x=p.x/L,a=max(0.,1.-x*x),hi=e.w*a+.0008,lo=-e.w*.85*a-.0008,in_=step(abs(x),1.)*step(p.y,hi)*step(lo,p.y);wet=max(wet,in_*smoothstep(1.,.8,abs(x)));float ms=smoothstep(1.,.45,length(vec2(x,p.y/(e.w*1.15))));uv-=(j.xy*lk.x+j.zw*lk.y)*ms;float y=mix(hi+.0012,lo,lk.z);lid=max(lid,in_*smoothstep(y-.0004,y+.0004,p.y));lash=max(lash,step(abs(x),1.02)*smoothstep(.0013,.0002,abs(p.y-y))*step(.06,lk.z));}
 vec3 raw=texture2D(map,uv).rgb,kk=texture2D(kmap,k).rgb;vec3 nt=texture2D(nmap,k).rgb*2.-1.;
 raw=mix(raw,lidc*(.72+.10*ao_),lid);raw=mix(raw,vec3(.05,.035,.04),lash*.8);
 float id=kk.b;
 // the middle of a face is skin whatever its paint says, and bare heads are hair down to the jaw
 {vec2 e=(q0.xy-mo.xy-vec2(0.,.040))*vec2(1.18,.80);float r=length(e),fz=smoothstep(mo.z-.075,mo.z-.06,q0.z);if(vary.z>.5){float hd=smoothstep(mo.y-.03,mo.y+.01,q0.y)*step(id,.3);id=mix(id,.4,hd);}id=mix(id,.8,fz*max(smoothstep(.050,.044,r),smoothstep(.062,.056,r)*step(id,.3)));if(vary.y>.5)id=mix(id,.8,fz*smoothstep(.086,.078,length((q0.xy-mo.xy-vec2(0.,.058))*vec2(1.2,.95)))*smoothstep(.66,.56,dot(raw,vec3(.3,.6,.1))));}ELDER_ float skin=smoothstep(.55,.72,id)*smoothstep(.95,.86,id),hair=smoothstep(.2,.34,id)*smoothstep(.6,.5,id),glow=smoothstep(.88,.97,id),cloth=1.-max(max(skin,hair),glow);
 float face=step(length(q0.xy-mo.xy-vec2(0.,.04)),.085)*step(mo.z-.08,q0.z);
 float ao_m=1.;vec3 al=pow(raw,vec3(2.2));if(vary.x>0.){float l=dot(al,vec3(.3,.59,.11));al=mix(al,l*clothT*2.4,cloth*vary.x);}{float l=dot(al,vec3(.3,.59,.11));al=mix(al,l*hairT*2.2,hair*step(.001,hairT.r)*.9);}al*=mix(vec3(1.),skinT,skin);al*=mix(vec3(1.),clothT,cloth*(1.-vary.x));al=max(mix(vec3(dot(al,vec3(.3,.59,.11))),al,1.14),0.);
 // an open mouth is dark, with a glint of teeth along the top
 {vec2 m=q0.xy-mo.xy;float x=m.x/(mo.w*.80),hr=max(0.,1.-x*x);float y=(m.y+.0012)/(.0026*hr+1e-5),op=smoothstep(.03,.16,f3.x),g=op*smoothstep(1.,.72,abs(y))*step(abs(x),1.)*face;float te=smoothstep(.10,.45,y)*smoothstep(.72,.55,abs(x));al=mix(al,mix(vec3(.040,.010,.012),vec3(.40,.35,.32),te*.75),g);kk.r=mix(kk.r,.45,g);ao_m=1.-.35*g;}
 vec3 N=normalize(m0*nt.x+m1*nt.y+m2*nt.z),v=normalize(cameraPosition-w);{float b=dot(N,v);if(b<0.)N=normalize(N-v*b*1.02);}
 float por=(vn(q0.xy*1500.+q0.z*900.)-.5)*near;if(skin>.3){N=normalize(N+vec3(por,vn(q0.yz*1500.)-.5,0.)*.07*near*skin);al*=1.+por*.14;
  // freckles over the nose and cheeks
  }
 float ao=smoothstep(.0,.92,ao_),sh=shd(w+N*.04)*(.3+.7*ao),nl=dot(N,sunD),nv=max(dot(N,v),0.);
 // skin: light bleeds red round the edge of the shadow
 vec3 w3=vec3(smoothstep(-.42,1.,nl),smoothstep(-.18,1.,nl),smoothstep(-.10,1.,nl));vec3 ds=mix(vec3(max(nl*.9+.1,0.)),mix(w3,w3.yyy*vec3(.95,1.,1.1),cool),skin)*mix(.72,.80,skin);
 vec3 aoc=pow(vec3(ao),mix(vec3(1.),vec3(.8,1.15,1.25),skin));
 vec3 dif=al*(cSun*sh*ds*mix(1.,.70,skin)+amb(N)*mix(1.12,1.36,skin)*aoc+mt(w,N)*.65*aoc+(cSun*.045+cSky*.19)*nv*aoc);
 float ro=clamp(kk.r,.25,1.),me=kk.g*cloth*(1.-.75*vary.x);vec3 R=reflect(-v,N);float fr=pow(1.-nv,4.);vec3 env=air(R)*(R.y>0.?1.:.55)+cGnd*.15;
 vec3 f0=mix(vec3(.04),al,me);vec3 c=dif*(1.-me*.85)+f0*(env*mix(.35,1.35,me)*ao*(1.-ro*.55)+cSun*sh*ggx(N,v,sunD,ro)*.95)+env*fr*.07*ao*(1.-skin*.5);
 // hair: two bands of light along the strands, a glow through the edge
 if(hair>.05){vec3 T_=normalize(cross(N,normalize(cross(vec3(0.,1.,.05),N)+1e-4)));vec3 H=normalize(v+sunD);float s=dot(T_,H),q=pow(max(1.-s*s,0.),60.);float bk=pow(max(dot(-v,sunD),0.),4.);c+=hair*(al*.55*q*cSun*sh*smoothstep(-.3,.5,nl)+sqrt(al)*al*cSun*sh*bk*.45*fr+al*(cSky+cFog*.3)*.18*pow(max(dot(N,normalize(v+vec3(0.,1.1,0.))),0.),22.)*ao);}
 // skin: oil, and a warm edge against the sun
 if(skin>.05){float lip=smoothstep(1.,.6,length((q0.xy-mo.xy)/vec2(mo.w,.0085)))*face;c+=skin*((cSun*sh*(ggx(N,v,sunD,.42)*.014+ggx(N,v,sunD,.26)*.006)+(cSky+cFog*.25)*ggx(N,v,normalize(v+vec3(0.,.7,0.)),.38)*.016)*(1.+1.3*lip)*ao+al*cSun*pow(max(dot(-v,sunD),0.),3.)*fr*.45*vec3(1.2,.5,.35));}
 // the wet of an eye
 if(wet>0.){vec3 E=normalize(m2+.0);float o=wet*(1.-lid);c+=o*al*(cSky*.3+cSun*.08+night*.25);vec3 RE=reflect(-v,normalize(N+m2*.5));c+=o*(cSun*.22+.30)*smoothstep(.958,.985,dot(RE,normalize(v+m1*.55+m0*.22)))*.75;}
 c+=glow*mark*(.35+1.3*max(night,wake(w)))*(.8+.2*sin(t*2.+q0.y*30.))*(.4+dot(raw,vec3(.5)));
 gl_FragColor=vec4(fin(haze(c,w)),1.);}`;
const ELDER=` // the elder: eyes, white brows, a close white beard and the lines of his age, drawn from where each dot sits on his head
 float beard=0.,fz=0.;{vec3 q=q0;vec2 f=vec2(q.x-.030,q.y);float af=abs(f.x);float cr=1.648+.55*abs(q.x-.026)+.012*sin(q.x*90.);fz=smoothstep(.045,.07,q.z)*step(length(vec2(f.x,(q.y-1.60)*.72)),.066)*smoothstep(cr,cr-.002,q.y)*smoothstep(1.505,1.512,q.y);
  vec3 c=vec3(.73,.53,.44)*(.93+.14*vn(q.xy*55.));c=mix(c,vec3(.74,.44,.37),.30*exp(-pow(length(vec2(af-.040,q.y-1.592))/.017,2.))+.35*exp(-pow(length(vec2(f.x,q.y-1.592))/.010,2.)));
  float st=vn(vec2(q.x*2300.+40.*vn(q.xy*90.),q.y*260.));float jaw=smoothstep(.004,-.006,q.y-1.5535-.006*smoothstep(.022,.016,af)*0.-.95*max(0.,af-.026));float mu=smoothstep(.027,.020,af)*smoothstep(1.5635,1.5665,q.y+.10*af)*smoothstep(1.580,1.573,q.y+.16*af);float lz=1.-smoothstep(.70,1.,length(vec2(f.x/.019,(q.y-1.5600)/.0048)));beard=max(jaw,mu)*(1.-lz);beard=smoothstep(.25,.75,beard+.35*(st-.5));
  c=mix(c,vec3(.60,.34,.30),lz*.75);c*=1.-.55*smoothstep(.0009,.0002,abs(q.y-1.5605))*step(af,.020);
  float w0=0.;w0+=line2(q.y-1.6125-.22*abs(af-.034),.0011)*smoothstep(.016,.010,abs(af-.034));w0+=line2(af-.019-(1.594-q.y)*.5,.0014)*smoothstep(1.566,1.572,q.y)*smoothstep(1.597,1.590,q.y);for(int i=0;i<3;i++)w0+=line2(q.y-1.628-float(i-1)*(.0035+.30*(af-.053)),.0008)*smoothstep(.052,.055,af)*smoothstep(.066,.060,af)*.8;w0+=line2(af-.0045-.1*(q.y-1.64),.0009)*step(1.634,q.y)*.8;c*=1.-.34*min(w0,1.);
  c=mix(c,vec3(.80,.79,.77)*(.55+.55*st),beard*.93);
  float by=1.6415+.12*(af-.030)*step(af,.040)-.35*max(0.,af-.040);float br=smoothstep(.0048,.0026,abs(q.y-by)+.0016*(vn(vec2(q.x*1500.+q.y*700.,q.y*300.))-.5))*smoothstep(.011,.015,af)*smoothstep(.054,.047,af);c=mix(c,vec3(.80,.79,.78)*(.55+.55*vn(vec2(q.x*1600.+q.y*900.,q.y*200.))),br);
  for(int i=0;i<2;i++){vec2 e=q.xy-vec2(.030+(i==0?-.0325:.0325),1.6275);float L=.0150,u=e.x/L,hi=.0060*(1.-u*u),lo=-.0044*(1.-u*u);hi=mix(hi,lo,lk.z);float in_=smoothstep(.0005,-.0005,max(e.y-hi,lo-e.y))*step(abs(u),1.);vec2 g=e-vec2(lk.x,lk.y);float r=length(g);vec3 ec=mix(vec3(.80,.77,.75),mix(vec3(.16,.34,.52),vec3(.40,.62,.74),smoothstep(.002,.0048,r))*(.8+.4*vn(vec2(atan(g.y,g.x)*7.,r*300.))),smoothstep(.0058,.0052,r));ec*=1.-.75*smoothstep(.0046,.0056,r)*smoothstep(.0062,.0056,r);ec=mix(ec,vec3(.012),smoothstep(.0025,.0020,r));ec*=1.-.55*smoothstep(-.0035,.0,e.y-hi);ec+=.9*smoothstep(.0011,.0006,length(g-vec2(.0016,.0018)));c*=1.-.35*smoothstep(.0075,.002,abs(e.y-.0015))*smoothstep(1.35,.8,abs(u));c=mix(c,ec,in_);c=mix(c,vec3(.10,.065,.055),line2(e.y-hi,.0009)*step(abs(u),1.03)*.9);c*=1.-.3*line2(e.y-lo,.0006)*step(abs(u),1.);c*=1.-.35*line2(e.y-.0085*(1.-u*u*.8),.0008)*step(abs(u),1.);}
  raw=mix(raw,c,fz);nt=normalize(mix(nt,n0,fz*.97));id=mix(id,.8,fz);}
`;
const TY={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};
// how freely each arm may move (a sword hand stays low, a cloak stays closed), and how each one wears light
const WAY={sorrel:{l:1,r:1,cool:0,mark:[1.,.62,.18]},isaure:{l:.22,r:.22,cool:0,mark:[.55,.7,1.]},mirel:{l:1,r:.10,cool:1,cloth:[2.3,2.2,2.7],mark:[.55,.35,1.]},bryn:{l:1,r:1,cool:0,mark:[.4,1.,.6]},oswin:{l:.16,r:.05,cool:0,mark:[.25,.75,1.]}};
// name: who to draw. o: {base: whose figure to wear, hair, skin, cloth: colours, dye: how far the cloth takes its new colour, wide, face, tall} turns one figure into somebody else
export async function loadPerson(name,o={}){const base=o.base||name,[b,map,nmap,kmap]=await Promise.all([once(base+'.bin',()=>fetch('folk/'+base+'.bin?v=1').then(r=>{if(!r.ok)throw new Error('could not load '+base);return r.arrayBuffer()})),tex(base+'_c'),tex(base+(small?'_m':'_n')),tex(base+'_k')]);const hl=new Uint32Array(b,0,1)[0],H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl))),o0=4+hl,W=WAY[base];
 const g=new T.Group(),bones=H.bones.map(([n,p,x,y,z])=>{const q=new T.Bone();q.name=n;q.rest=V(x,y,z);return q});H.bones.forEach(([,p],i)=>{const q=bones[i];if(p<0){q.position.copy(q.rest);g.add(q)}else{bones[p].add(q);q.position.subVectors(q.rest,bones[p].rest)}});g.updateMatrixWorld(true);const sk=new T.Skeleton(bones),B=Object.fromEntries(bones.map(q=>[q.name,q])),P={name,base,tall:o.tall||1,g,B,H,W,f:{value:V()},lk:{value:V()},parts:{}};
 const G=once(base+'.geo',()=>{const G=new T.BufferGeometry(),at=(k,norm)=>{const[o,ty,n]=H.at[k];return new T.BufferAttribute(new TY[ty](b,o0+o,H.n*n),n,norm)};G.setAttribute('position',at('pos',true));const nq=H.at.nrm,ia=new T.InterleavedBuffer(new Int8Array(b,o0+nq[0],H.n*4),4);G.setAttribute('normal',new T.InterleavedBufferAttribute(ia,3,0,true));G.setAttribute('normal_ao',new T.InterleavedBufferAttribute(ia,1,3,true));G.setAttribute('skinIndex',at('ski',false));G.setAttribute('skinWeight',at('skw',true));G.setAttribute('uv',at('uv',true));const[oi,ti]=H.at.idx;G.setIndex(new T.BufferAttribute(new TY[ti](b,o0+oi,H.ni),1));G.boundingSphere=new T.Sphere(V(0,.9,0),1.3);const L=[G];for(const[o,t,n]of H.lod||[]){const q=new T.BufferGeometry();for(const k in G.attributes)q.setAttribute(k,G.attributes[k]);q.setIndex(new T.BufferAttribute(new TY[t](b,o0+o,n),1));q.boundingSphere=G.boundingSphere;L.push(q)}return L});
 const E=H.eyes,v4=(...a)=>({value:new T.Vector4(...a)}),c3=(a,d)=>({value:V(...(a||d))}),J=e=>v4(...e.slice(3,7));
 const m=new M(VS.replace('HOOK',''),FS.replace('ELDER_',base==='oswin'?'\n'+ELDER:'').replace('EYES_',base==='oswin'?'0':'2'),{u:{map:{value:map},nmap:{value:nmap},kmap:{value:kmap},mo:v4(...H.mouth),eA:v4(...E[0].slice(0,3),H.lid),eB:v4(...E[1].slice(0,3),H.lid),jA:J(E[0]),jB:J(E[1]),f3:P.f,lk:P.lk,lidc:c3(H.lidc),hairT:c3(o.hair,[0,0,0]),skinT:c3(o.skin,[1,1,1]),clothT:c3(o.cloth,W.cloth||[1,1,1]),vary:{value:V(o.dye||0,base==='mirel'?1:0,['sorrel','mirel','bryn'].includes(base)?1:0)},shape:v4(o.wide||1,o.face||1,o.chin||0,0),mark:c3(o.mark||W.mark),cool:{value:o.cool??W.cool}},side:T.DoubleSide});
 const me=new T.SkinnedMesh(G[0],m);me.boundingSphere=new T.Sphere(V(0,.95,0),1.6);P.far=i=>{const q=G[Math.min(i,G.length-1)];if(me.geometry!==q)me.geometry=q};me.bind(sk,new T.Matrix4());g.add(me);P.mesh=me;P.parts.body=me;if(o.tall)g.scale.setScalar(o.tall);return rig(P)}
// ---------- moving
const POSES={// where the hands go, from between the shoulders, in metres: [side out, up, forward]; tl/tr turn the forearm over
 ease:{},hip:{l:[.20,-.36,.05],le:[1,-.1,-.6],tl:.3},both:{l:[.20,-.36,.05],r:[.20,-.36,.05],le:[1,-.1,-.6],re:[1,-.1,-.6],tl:.3,tr:.3},open:{r:[.29,-.26,.30],tr:-1.3},offer:{r:[.15,-.16,.45],tr:-1.4},heart:{r:[.02,-.10,.19],tr:.5},wave:{r:[.27,.15,.24],tr:1.6},chin:{l:[.0,-.24,.20],r:[.07,.04,.20],tr:.3},point:{l:[.20,-.36,.05],le:[1,-.1,-.6],r:[.34,.06,.38],tr:.2},palms:{l:[.27,-.20,.30],r:[.27,-.20,.30],tl:-1.3,tr:-1.3},back:{l:[.14,-.42,-.14],r:[.14,-.42,-.14],le:[1,-.1,-.3],re:[1,-.1,-.3]}};
function rig(P){const{g,B,H,W}=P,_a=V(),_b=V(),_c=V(),_d=V(),_q=new T.Quaternion(),_r=new T.Quaternion(),E=new T.Euler();let blink=2,bt=-1,lookY=0,lookX=0,ex=0,ey=0,yaw=0,talk=0,shift=0,st=Math.random()*9,gest=0,gk='ease',sac=0,sx=0,sy=0,mouth=0,smile=.1,up=0;
 const R=n=>B[n].rest,ch=V().addVectors(R('shoL'),R('shoR')).multiplyScalar(.5),arm={},leg={};
 for(const s of['L','R']){const k=s==='L'?1:-1,A=R('sho'+s),e=R('elb'+s),w=R('wri'+s);arm[s]={k,A,u:e.clone().sub(A),v:w.clone().sub(e),rest:w.clone().sub(ch),pole:e.clone().sub(A.clone().lerp(w,.5)).add(V(k*.02,-.01,-.03)),t:w.clone().sub(ch),e:V(),tw:0,ax:w.clone().sub(e).normalize(),f:s==='L'?W.l:W.r};arm[s].e.copy(arm[s].pole);
  if(H.legs){const a=R('thi'+s),b=R('kne'+s),c=R('ank'+s);leg[s]={k,H:a,u:b.clone().sub(a),v:c.clone().sub(b),F:c,p:c.clone(),pole:b.clone().sub(a.clone().lerp(c,.5)).add(V(0,0,.06))}}}
 const two=(A,u,v,T_,pole,b1,b2,base)=>{const l1=u.length(),l2=v.length();_a.subVectors(T_,A);let d=clamp(_a.length(),.05,(l1+l2)*.999);_a.normalize();_b.copy(pole).addScaledVector(_a,-pole.dot(_a)).normalize();const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),s=Math.sqrt(1-c*c);_c.copy(_a).multiplyScalar(c*l1).addScaledVector(_b,s*l1);_d.copy(_a).multiplyScalar(d).sub(_c);b1.quaternion.setFromUnitVectors(u.clone().normalize(),_c.normalize());if(base)b1.quaternion.premultiply(base);_d.normalize();_q.copy(b1.quaternion);if(base)_q.premultiply(base.clone().invert());_d.applyQuaternion(_q.invert());b2.quaternion.setFromUnitVectors(v.clone().normalize(),_d)};
 P.pose='ease';P.mood=0;P.look=null;P.brow=0;P.say=null;P.at=V();
 P.place=(p,y)=>{g.position.copy(p);yaw=y;g.rotation.y=y;P.at.copy(p);P.home=y};
 P.head=(o=V())=>{B.head.getWorldPosition(o);o.y+=.07;return o};P.hand=(s,o=V())=>B['wri'+s].getWorldPosition(o);
 P.update=dt=>{const t=U.t.value+st*7;const lv=P.say?P.say():0;talk+=((P.say?1:0)-talk)*Math.min(1,dt*4);
  const eye=P.look;let ty=0,tp=0;if(eye){P.head(_a);_b.subVectors(eye,_a);const d=Math.hypot(_b.x,_b.z);const a=Math.atan2(_b.x,_b.z);if(P.free!==false){const off=wrap(a-yaw);if(Math.abs(off)>.75)P.turn=1;if(Math.abs(off)<.12)P.turn=0;if(P.turn)yaw+=clamp(off,-dt*1.7,dt*1.7)}ty=clamp(wrap(a-yaw),-1.0,1.0);tp=clamp(Math.atan2(_b.y,d),-.55,.55)}else if(P.home!=null){yaw+=clamp(wrap(P.home-yaw),-dt*1.2,dt*1.2)}g.rotation.y=yaw;
  const e=1-Math.exp(-dt*3.6);lookY+=(ty-lookY)*e;lookX+=(tp-lookX)*e;
  const br=Math.sin(t*1.35),hips=Math.sin(t*.21)+.35*Math.sin(t*.47),am=H.legs?.016:.007;shift+=((hips>0?1:-1)*am-shift)*Math.min(1,dt*1.0);const hip=B.hip;hip.position.copy(hip.rest).add(_a.set(shift+.003*Math.sin(t*.8),-.003-Math.abs(shift)*.2,0));hip.rotation.set(0,.03*Math.sin(t*.17),shift*1.3);const sp=(n,x,y,z)=>B[n].rotation.set(x,y,z);
  sp('sp1',0,lookY*.03,-shift*1.2);sp('sp2',-.008+br*.006,lookY*.05,-shift*.8);sp('chest',-br*.008-.02*P.mood+.02*talk*Math.sin(t*1.1),lookY*.06,shift*.3);
  const nod=talk*(.045*Math.sin(t*3.1)+.03*Math.sin(t*5.3))-.02*mouth,til=.045*Math.sin(t*.37)+talk*.045*Math.sin(t*1.9)+P.mood*.05*Math.sin(t*.6);sp('neck',-lookX*.35+nod*.4,lookY*.34,til*.45);E.set(-lookX*.5+nod,lookY*.46,til*.7,'YXZ');B.head.quaternion.setFromEuler(E);
  if(talk>.5){if((gest-=dt)<0){gest=1.2+Math.random()*1.8;gk=Math.random()<.45?P.pose:['open','palms','heart','open','chin'][Math.random()*5|0]}}else gk=P.pose;const K=POSES[P.act||gk]||POSES.ease;
  for(const s of['L','R']){const A=arm[s],l=s==='L'?'l':'r',k=A.k,p=K[l],q=K[l+'e'],r=1-Math.exp(-dt*(P.act?4.5:3.2)),a2=(talk*.012+.003)*(.3+.7*A.f);_a.copy(A.rest);if(p)_a.lerp(_b.set(k*p[0],p[1],p[2]),A.f);_a.x+=k*a2*Math.sin(t*2.3+k);_a.y+=a2*1.4*Math.sin(t*1.9+k*2)+br*.002;_a.z+=a2*Math.sin(t*1.6);if(P.act==='wave'&&s==='R')_a.x+=.07*A.f*Math.sin(t*9);A.t.lerp(_a,r);_b.copy(A.pole).normalize();if(q)_b.lerp(_c.set(k*q[0],q[1],q[2]),A.f);else if(p)_b.lerp(_c.set(k*.55,-.75,-.5),A.f*.8);A.e.lerp(_b,r);A.tw+=((p?K['t'+l]||0:0)*k*A.f-A.tw)*r;
   B['cla'+s].rotation.set(0,0,k*(br*.008+clamp(A.t.y+.12,0,.5)*.55));const T_=A.t.clone().add(ch);two(A.A,A.u,A.v,T_,A.e,B['sho'+s],B['elb'+s]);_q.setFromAxisAngle(A.ax,A.tw*.5);B['elb'+s].quaternion.multiply(_q);B['wri'+s].quaternion.copy(_q)}
  if(H.legs){_r.copy(hip.quaternion).invert();for(const s of['L','R']){const L=leg[s];L.p.copy(L.F);if(P.turn)L.p.y+=.03*Math.max(0,Math.sin(t*7+(s==='L'?0:3.14)));_d.copy(L.p).sub(hip.position).applyQuaternion(_r).add(hip.rest);const T_=_d.clone();two(L.H,L.u,L.v,T_,L.pole,B['thi'+s],B['kne'+s]);B['ank'+s].quaternion.copy(hip.quaternion).multiply(B['thi'+s].quaternion).multiply(B['kne'+s].quaternion).invert()}}
  if((sac-=dt)<0){sac=.5+Math.random()*2;sx=(Math.random()-.5)*.14;sy=(Math.random()-.5)*.06}ex+=(clamp(ty-lookY,-.5,.5)+sx-ex)*Math.min(1,dt*22);ey+=(clamp(tp-lookX,-.3,.3)+sy-ey)*Math.min(1,dt*22);
  if((blink-=dt)<0){blink=1.8+Math.random()*4;bt=0}let bl=0;if(bt>=0){bt+=dt;bl=bt<.07?bt/.07:Math.max(0,1-(bt-.07)/.12);if(bt>.2)bt=-1}P.lk.value.set(clamp(ex*.010,-.0035,.0035),clamp(ey*.008,-.0018,.0018),Math.max(bl,.05*P.mood));
  mouth+=(Math.min(1,lv*3.2)*.62-mouth)*Math.min(1,dt*18);smile+=((.10+.65*P.mood)*(1-mouth*.4)-smile)*Math.min(1,dt*3);up+=((P.brow||0)+talk*.3*Math.max(0,Math.sin(t*1.7))-up)*Math.min(1,dt*4);P.f.value.set(mouth,smile,up)};
 return P}
// a soft dark patch to stand on
export function footShade(scene){const m=new T.Mesh(new T.PlaneGeometry(1.5,1.5).rotateX(-Math.PI/2),new M('varying vec2 k;void main(){k=position.xz/.75;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}','varying vec2 k;void main(){float a=smoothstep(1.,.05,length(k));gl_FragColor=vec4(0.,.01,.02,a*a*.55);}',{transparent:true,depthWrite:false}));m.renderOrder=1;scene.add(m);return m}
