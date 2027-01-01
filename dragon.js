// Veyra, the sky dragon: antlered, moss-dark and copper, with light running under her skin. Nose at -z, about sixteen metres from tip to tip.
import * as T from 'three';
import {U,M,Geo} from './gfx.js?v=7';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const KEY=[[-4.95,.62,.27,.27],[-4.2,.60,.30,.31],[-3.3,.50,.36,.38],[-2.4,.34,.50,.52],[-1.4,.14,.78,.80],[-.2,0,1.0,1.02],[1.0,0,.92,.96],[2.2,.06,.66,.70],[3.4,.12,.42,.44],[5.2,.12,.28,.29],[7.6,.05,.17,.17],[10.2,0,.07,.07],[11.4,0,.02,.02]];
export const spine=z=>{let i=0;while(i<KEY.length-2&&z>KEY[i+1][0])i++;const a=KEY[i],b=KEY[i+1],t=Math.min(1,Math.max(0,(z-a[0])/(b[0]-a[0]))),p=KEY[Math.max(0,i-1)],q=KEY[Math.min(KEY.length-1,i+2)],h=k=>{const m=(b[k]-p[k])*.5,n=(q[k]-a[k])*.5;return(2*t**3-3*t*t+1)*a[k]+(t**3-2*t*t+t)*m+(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*n};return[h(1),Math.max(.015,h(2)),Math.max(.015,h(3))]};
export const SEAT=V(0,1.98,-1.30),BROW=V(0,1.16,-5.55);
export function buildDragon(scene){
 const g=new Geo(),pu=[];
 // every point also carries where it sits on its own surface, what it is made of, and how it moves (lean: 0 body, 1 wing, 2 jaw)
 const add=(type,f,A,B,paint,move=0)=>{const n0=g.p.length/3;g.sheet(f,A,B,paint,()=>move);const n=g.p.length/3-n0;for(let i=0;i<n;i++){const u=i%(A+1)/A,v=(i/(A+1)|0)/B;pu.push(u,v,type)}};
 const tube=(type,P,N,paint,move=0)=>{const n0=g.p.length/3;g.tube(P,N,paint,()=>move);const n=g.p.length/3-n0;for(let i=0;i<n;i++)pu.push(i%(N+1)/N,(i/(N+1)|0)/(P.length-1),type)};
 const bone=u=>[.34-.16*u,.27-.12*u,.20-.08*u,.02];
 // ---------- body, neck and tail in one skin; type 0 = scales
 const z0=-4.95,z1=11.4;
 add(0,(u,v)=>{const z=mix(z0,z1,Math.pow(v,1.15)),a=u*6.28319,[y,rx,ry]=spine(z),c=Math.cos(a),s=Math.sin(a),ridge=1+.13*Math.pow(Math.max(0,s),9),keel=1+.10*Math.pow(Math.max(0,-s),4)*sm(-2.6,-1,z)*sm(2,.5,z);return[c*rx,y+s*ry*ridge*keel,z]},36,150,(u,v)=>{const s=Math.sin(u*6.28319);return s<-.45?[.42,.20,.085,.16]:[.045,.085,.075,.0]});
 // plates down the back
 for(let k=0;k<46;k++){const z=-4.55+k*.335+(k>8&&k<14?0:0);if(z>-2.35&&z<-.35)continue;const[y,,ry]=spine(z),h=(.16+.34*Math.exp(-Math.pow((z-.9)/2.6,2))+.16*sm(4,9,z))*(k%2?1:.72);
  for(const s of[-1,1])add(2,(u,v)=>[s*(.02+.05*Math.sin(v*3.14)*(1-u))+s*.03,y+ry*.96+h*v*(1-.25*u),z+(u-.42)*.34*(1-v*.85)+v*v*h*.55],3,5,(u,v)=>[.05+.16*v,.11+.10*v,.085+.05*v,v>.72?.55:.03])}
 // ---------- legs, tucked: thigh, shin, and a hand of claws
 for(const s of[-1,1])for(const[z,k]of[[-.95,.82],[1.55,1]]){const[y,rx]=spine(z);const hip=[s*rx*.72,y-.30,z],kn=[s*(rx*.95+.10),y-.95*k,z-.34*k],an=[s*(rx*.80+.05),y-1.12*k,z+.55*k],ft=[s*(rx*.78),y-1.22*k,z+.95*k];
  tube(5,[[...hip,.10],[s*rx*.9,y-.5*k,z-.10,.33*k],[...kn,.19*k],[mix(kn[0],an[0],.5),mix(kn[1],an[1],.5)-.02,mix(kn[2],an[2],.5),.14*k],[...an,.10*k],[...ft,.09*k]],12,()=>[.065,.11,.09,0]);
  for(let c=0;c<4;c++){const o=(c-1.5)*.085*k;tube(2,[[ft[0]+o,ft[1],ft[2],.05*k],[ft[0]+o*1.9,ft[1]-.05,ft[2]+.20*k,.042*k],[ft[0]+o*2.2,ft[1]-.16*k,ft[2]+.36*k,.028*k],[ft[0]+o*2.2,ft[1]-.28*k,ft[2]+.38*k,.004]],6,u=>u<.4?[.05,.08,.07,0]:[.50*(1.1-u*.7),.42*(1.1-u*.7),.32*(1.1-u*.7),.03])}}
 // ---------- wings: an arm, a wrist, four long fingers, and skin between; type 1 = membrane
 for(const s of[-1,1]){const S=[s*.72,.42,-.75],E=[s*2.15,.86,.10],W=[s*3.55,1.02,-1.55],F=[[8.35,.58,1.15],[7.15,.34,2.85],[5.35,.22,3.75],[3.25,.18,3.75]].map(([x,y,z])=>[s*x,y,z]),R=[s*.62,.10,2.35];
  tube(5,[[s*.35,.20,-.55,.30],[...S,.34],[mix(S[0],E[0],.5),.70,-.30,.27],[...E,.17],[mix(E[0],W[0],.5),.99,-.72,.155],[...W,.115]],12,()=>[.07,.12,.095,.0],1);
  tube(2,[[...W,.06],[W[0]+s*.05,W[1]+.14,W[2]-.22,.05],[W[0]+s*.12,W[1]+.12,W[2]-.46,.032],[W[0]+s*.15,W[1]-.02,W[2]-.62,.004]],7,u=>[.55-.2*u,.46-.2*u,.34-.16*u,.05],1);
  const fin=(k,t)=>{const f=F[k],b=Math.sin(t*3.14)*(.34-.05*k);return[mix(W[0],f[0],t)+s*b*.5*(k<2?1:.5),mix(W[1],f[1],t)+.16*Math.sin(t*3.14),mix(W[2],f[2],t)-b*(k<2?1:.25)]};
  F.forEach((f,k)=>{const P=[];for(let i=0;i<=12;i++){const t=i/12;P.push([...fin(k,t),.075*(1-t)+.010+.022*Math.exp(-Math.pow((t-.42)/.05,2))])}tube(2,P,7,u=>[.16+.14*u,.115+.09*u,.085+.05*u,.03],1);tube(2,[[...f,.014],[f[0]+s*.10,f[1]-.02,f[2]+.14,.010],[f[0]+s*.14,f[1]-.05,f[2]+.27,.001]],5,()=>[.6,.5,.38,.1],1)});
  for(let k=0;k<3;k++)add(1,(u,v)=>{const e=v*(1-.19*Math.sin(u*3.14159)*v*v),a=fin(k,e),b=fin(k+1,e);return[mix(a[0],b[0],u),mix(a[1],b[1],u)-.05-.20*Math.sin(u*3.14159)*Math.sqrt(v),mix(a[2],b[2],u)]},12,18,(u,v)=>[.30,.085,.030,.10+.9*sm(.93,1,v)],1);
  add(1,(u,v)=>{const t=u*2,a=t<1?[mix(W[0],E[0],t),mix(W[1],E[1],t),mix(W[2],E[2],t)]:[mix(E[0],S[0],t-1),mix(E[1],S[1],t-1)-.1*(t-1),mix(E[2],S[2],t-1)+.25*(t-1)],f=fin(3,1),b=[mix(f[0],R[0],u),mix(f[1],R[1],u),mix(f[2],R[2],u)-.62*Math.sin(u*3.14159)];const w0=fin(3,v);const k=Math.pow(1-u,7);return[0,1,2].map(i=>mix(mix(a[i],b[i],v),w0[i],k)-(i===1?.05+.26*Math.sin(u*3.14159)*Math.sin(v*2.4):0))},16,18,(u,v)=>[.30,.085,.030,.10+.9*sm(.94,1,v)],1)}
 // ---------- tail fan
 for(let k=0;k<7;k++){const a=(k-3)*.36,l=1.5-.09*Math.abs(k-3)**1.5;add(1,(u,v)=>{const w=(u-.5)*.46*Math.sin(Math.pow(v,.75)*3.0);return[Math.sin(a)*v*l+Math.cos(a)*w,-.02+.10*Math.sin(v*2.5)-.05*Math.abs(k-3)*v,10.6+Math.cos(a)*v*l-Math.sin(a)*w]},4,10,(u,v)=>[.26,.10,.035,.15+1.1*sm(.78,1,v)])}
 // ---------- head: wedge skull, hooked beak, jaw that opens; s runs from neck (0) to nose (1)
 {const hz=s=>-4.62-1.22*s,hy=.70,tip=s=>Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(s-.84)/.16),2.6))),wd=s=>(.25+.17*sm(0,.30,s)-.215*sm(.34,.80,s)+.03*Math.exp(-Math.pow((s-.88)/.07,2)))*tip(s)+.004,up=s=>(.25+.18*sm(0,.30,s)-.21*sm(.38,.72,s)+.05*Math.exp(-Math.pow((s-.90)/.05,2)))*tip(s)+.004,dn=s=>(.25-.02*sm(.1,.4,s)-.105*sm(.35,.85,s))*tip(s)+.004,hook=s=>-.25*sm(.28,1.02,s);
  const top=(s,a)=>[Math.cos(a)*wd(s)*(1+.10*Math.sin(a*6)*sm(.1,.3,s)),hy+hook(s)+Math.pow(Math.sin(a),.72)*up(s)*(1+.20*Math.exp(-Math.pow((a-.80)/.20,2))*sm(.12,.30,s)*sm(.62,.42,s)+.20*Math.exp(-Math.pow((2.34-a)/.20,2))*sm(.12,.30,s)*sm(.62,.42,s)),hz(s)];
  const bot=(s,a)=>{const q=s*.955;return[Math.cos(a)*wd(q)*.90,hy-.012+hook(q)-Math.sin(a)*dn(s),hz(q)]};
  add(0,(u,v)=>top(v,.0001+u*3.1414),34,44,(u,v)=>[.05,.095,.08,0]);add(3,(u,v)=>{const p=top(v,.0001+u*3.1414);return[p[0]*.95,hy+hook(v)+(p[1]-hy-hook(v))*.30*sm(.1,.4,v),p[2]]},10,20,()=>[.22,.045,.06,.25]);
  add(0,(u,v)=>bot(v,.0001+u*3.1414),22,34,(u,v)=>[.30,.16,.075,.05],2);add(3,(u,v)=>{const p=bot(v,.0001+u*3.1414);return[p[0]*.94,hy-.012+hook(v*.955)+(p[1]-hy+.012-hook(v*.955))*.35,p[2]]},10,20,()=>[.22,.045,.06,.35],2);
  add(3,(u,v)=>{const q=.12+v*.66;return[(u-.5)*.17*(1-v*.55),hy-.03+hook(q)+.035*Math.sin(u*3.14)-.02*v,hz(q)]},4,10,()=>[.34,.06,.09,.5],2);
  const fang=(x,y,z,l,r,d,mv)=>add(2,(u,v)=>{const A=u*6.283,Q=r*(1-v)*(1-.2*v);return[x+Math.cos(A)*Q-Math.sign(x)*v*v*l*.15,y+d*v*l,z+Math.sin(A)*Q+v*v*l*.35]},6,4,(u,v)=>[.72*(.6+.4*v),.68*(.6+.4*v),.55*(.6+.4*v),.03],mv);
  for(const x of[-1,1])for(let k=0;k<11;k++){const s=.46+k*.046,j=(k*37%11)/11,l=(.055+.05*j)*(k===7||k===9?1.9:1);fang(x*wd(s)*.93,hy+hook(s)+.01,hz(s),l,.017+.05*l,-1,0);if(k<10)fang(x*wd(s)*.82,hy-.02+hook(s*.955),hz(s*.955)+.02,l*.8,.014+.05*l,1,2)}
  for(const x of[-1,1]){
   // eye: amber, slit, under a heavy brow; type 4
   const p=top(.40,.62),e=.085;add(4,(u,v)=>{const A=u*6.283,B=v*1.57;return[x*(p[0]-e*.25+Math.cos(B)*e*.75),p[1]-e*.15+Math.sin(B)*Math.cos(A)*e,p[2]+Math.sin(B)*Math.sin(A)*e*1.15]},24,12,()=>[1,.55,.10,1.2]);
   add(0,(u,v)=>{const A=-1.45+u*2.9,Q=e*(1.06+.5*v);return[x*(p[0]-e*.25+e*(.90-.85*v)),p[1]-e*.15+Math.cos(A)*Q+.02,p[2]+Math.sin(A)*Q*1.3]},12,4,()=>[.045,.08,.07,0]);
   // nostril
   const q=top(.90,.85);add(3,(u,v)=>{const A=u*6.283*x;return[x*(q[0]*1.0+.004+.030*Math.sin(A)*-v),q[1]+.012+Math.sin(A)*.030*v,q[2]+Math.cos(A)*.050*v]},10,2,()=>[.02,.02,.02,0]);
   // antlers: two long branching beams that sweep back, tips alight
   const beam=(s,a,l,r,o,lift,br)=>{const b=top(s,a),P=[];for(let i=0;i<=12;i++){const t=i/12;P.push([x*(b[0]*.85+l*(o*t-.10*t*t)),b[1]-.04+l*(lift*t-.18*t*t*t),b[2]+l*(.95*t-.15*t*t),r*(1-t*.9)+.006])}tube(2,P,9,u=>[.20+.28*u,.155+.24*u,.11+.17*u,sm(.70,1,u)*1.3]);for(const[t,d,m]of br){const c=P[Math.round(t*12)],Q=[];for(let i=0;i<=5;i++){const w=i/5;Q.push([c[0]+x*d[0]*w*m,c[1]+d[1]*w*m+.08*w*w*m,c[2]+d[2]*w*m,c[3]*.72*(1-w*.9)+.004])}tube(2,Q,6,u=>[.24+.26*u,.19+.22*u,.13+.16*u,sm(.6,1,u)*1.4])}};
   beam(.17,1.02,1.45,.068,.30,.34,[[.35,[.55,.75,-.1],.32],[.58,[.35,.85,.25],.34],[.80,[.45,.5,.3],.24]]);beam(.10,.55,.85,.048,.42,.10,[[.5,[.7,.2,.1],.20]]);beam(.24,.16,.50,.034,.45,-.12,[]);
   // cheek frill
   add(1,(u,v)=>{const A=-.95+u*1.75,b=top(.10,.25),l=.55*(1-.25*Math.abs(Math.sin(u*9.42)));return[x*(b[0]*.9+v*l*.55*Math.cos(A*.5)),b[1]-.06+Math.sin(A)*l*v,b[2]+.05+v*l*.72]},18,6,(u,v)=>[.32,.10,.035,.1+.9*sm(.85,1,v)]);
   // long whiskers
   const w=top(.86,.12),P=[];for(let i=0;i<=16;i++){const t=i/16;P.push([w[0]*x+x*(.55*Math.sin(t*1.5)),w[1]-.03-.25*t+.18*t*t,w[2]-.10*Math.sin(t*3)+1.5*t*t,.014*(1-t)+.003])}tube(2,P,5,u=>[.30,.16,.06,sm(.8,1,u)*1.5+.05])}}
 const geo=g.geo();geo.setAttribute('pu',new T.Float32BufferAttribute(pu,3));
 const u={fa:{value:.4},fp:{value:0},tn:{value:0},cl2:{value:0},nk:{value:0},jw:{value:0},gl:{value:.3},hd:{value:new T.Vector2()}};
 const m=new T.Mesh(geo,new M(`attribute vec4 col;attribute float lean;attribute vec3 pu;uniform float fa,fp,tn,cl2,nk,jw;uniform vec2 hd;varying vec4 c;varying vec3 w,n,lp,k;
 vec2 ro(vec2 a,float b){float s=sin(b),q=cos(b);return vec2(a.x*q-a.y*s,a.x*s+a.y*q);}
 void main(){vec3 p=position,q=normal;c=col;k=pu;lp=p;float b=sin(t*1.5);
  // jaw turns about its hinge
  if(lean>1.5){vec2 h=vec2(p.z+4.95,p.y-.72);h=ro(h,jw*.62);p.z=h.x-4.95;p.y=h.y+.72;q.zy=ro(q.zy,jw*.62);}
  // wings: the beat runs out along the span, and the tips trail
  float ax=abs(p.x);if(lean>.5&&lean<1.5){float s=max(0.,ax-.55)/7.8,ph=fp-s*1.25;float an=(sin(ph)*.52+.10)*fa+.10*(1.-fa)+.05*(1.-fa)*sin(t*.9);float d=max(0.,ax-.55);float cu=an*(1.+.35*s*cos(ph)*fa);p.y+=sin(cu)*d+.35*s*s*(1.-fa);p.x-=sign(p.x)*(1.-cos(cu))*d;p.z+=fa*cos(ph)*s*s*.9;p.y+=tn*sign(p.x)*-.25*s*d*.25;q.xy=ro(q.xy,sign(p.x)*cu);
   float fl=step(.5,pu.z)*step(pu.z,1.5)*pu.y;p.y+=sin(t*9.+p.z*3.+p.x*2.)*.018*fl*(1.+fa);}
  else{p.x*=1.+.012*b*smoothstep(-2.,0.,p.z)*smoothstep(2.5,0.,p.z);}
  // neck bends into the turn and lifts to look; the tail follows late
  float f=max(0.,-p.z-1.5);float f2=f*f/(f+.9);p.x-=(tn*.20+hd.x*.30)*f2;p.y+=(nk*.42-cl2*.06+hd.y*.30)*f2+sin(t*1.1)*.02*f2;p.y-=nk*.55*max(0.,f-2.6);
  float r=max(0.,p.z-2.);p.x-=tn*.030*r*r+sin(t*1.3-r*.45)*r*.050;p.y+=cl2*-.028*r*r+sin(t*1.05-r*.4)*r*.045-nk*.05*r*r+fa*-cos(fp-r*.25)*r*.03;
  p.y-=fa*cos(fp)*.16;
  vec4 e=modelMatrix*vec4(p,1.);w=e.xyz;n=normalize(mat3(modelMatrix)*q);gl_Position=projectionMatrix*viewMatrix*e;}`,
 `uniform float gl,jw;varying vec4 c;varying vec3 w,n,lp,k;
 void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);float bf=1.;if(dot(N,v)<0.){N=-N;bf=-1.;}vec3 al=c.rgb;float em=c.a,ty=floor(k.z+.5),li=step(4.5,ty),sp=.25,gp=40.,thin=0.;float dist=distance(w,cameraPosition),near=smoothstep(26.,6.,dist);vec3 hot=vec3(1.,.50,.12);
  vec3 tx=texture(pack,vec3(lp.xz*.7+lp.y*.4,1.)).rgb;
  if(li>.5)ty=0.;if(ty<.5){ // overlapping scales, each with a lit edge and a dark root
   float body=step(1.2,abs(lp.z+3.)+0.)*1.;vec2 s=vec2(k.x*(k.y>.0?30.:30.),lp.z*(7.5));if(abs(lp.z+5.6)<1.05)s=vec2(k.x*22.,lp.z*13.);if(li<.5&&lp.z<-5.71)s=vec2(lp.x*24.,-lp.y*20.);if(li>.5)s=vec2(k.x*13.,-k.y*24.);float belly=step(.25,al.r);
   if(belly>.5)s=vec2(.5,lp.z*5.);float row=floor(s.y);s.x+=.5*mod(row,2.);vec2 a=fract(s)-.5,id=vec2(floor(s.x),row);float h=h2(id);float ed=belly>.5?a.y:a.y+a.x*a.x*1.6;float lift=smoothstep(-.5,.42,ed),root=smoothstep(.50,.30,ed)*smoothstep(-.52,-.30,ed);
   float dt=mix(.62,mix(.28,1.15,lift*root),near);al*=dt*(.65+.7*h)*(.55+.45*tx.r*2.4);al=mix(al,vec3(.03,.13,.07)*tx.r*2.4,smoothstep(.52,.78,vn(lp.xz*1.7+lp.y))*.55*(1.-belly)*max(0.,n.y*.5+.5));
   N=normalize(N+(1.-(1.-li)*smoothstep(-5.35,-5.62,lp.z)*.85)*(vec3(a.x*.9,0.,(ed-.1)*-1.1)*(1.-belly*.6)+(tx.gbr*2.-1.)*vec3(.3,.3,0.))*near*.75);sp=.55;gp=26.;
   // light under the skin: rivers of it that run from heart to tail
   float bk2=(1.-li)*smoothstep(-5.35,-5.62,lp.z);al=mix(al,vec3(.040,.070,.058)*(.5+1.2*tx.r)*(.7+.3*smoothstep(-.3,.5,sin(lp.z*46.)*sin(lp.x*46.+step(0.,sin(lp.z*23.))*3.14))),bk2);float ri=abs(vn(vec2(lp.z*.8-t*.15,k.x*9.+lp.z*.3))-.5);float vein=smoothstep(.055,.0,ri)*smoothstep(.45,.15,abs(abs(k.x-.5)-.18));float pulse=.45+.55*pow(.5+.5*sin(t*1.7-lp.z*.9),3.);em=em*.4+vein*pulse*(1.-root*.5)*(1.-belly)*(1.-li)*(1.-bk2)*1.3+(1.-root)*near*.10*pulse*(1.-belly);hot=mix(vec3(.10,.95,.75),vec3(1.,.55,.14),smoothstep(-1.,-4.5,lp.z)*.8+belly);
  }else if(ty<1.5){ // wing skin: thin, veined, lit from behind
   thin=1.;vec2 q=lp.xz;float a=vn(q*vec2(1.6,2.1)),b=abs(vn(q*3.1+a*2.)-.5),c2=abs(vn(q*8.3+a*3.)-.5);float ve=smoothstep(.07,.0,b)+.55*smoothstep(.07,.0,c2)*near;al*=(.30+.60*a+.35*tx.r)*mix(.55,1.1,smoothstep(.0,.9,k.y));al=mix(al,al*vec3(.30,.20,.28),clamp(ve,0.,1.)*.85);al=mix(al,vec3(.05,.10,.075),smoothstep(.35,.0,k.y)*.7);em=em*.8+smoothstep(.06,.0,b)*(.12+.35*pow(.5+.5*sin(t*1.7-length(lp.xz)*.8),4.));N=normalize(N+vec3(a-.5,0.,vn(q*5.)-.5)*.5);sp=.10;
  }else if(ty<2.5){al*=.55+.55*tx.r*2.2;al*=.75+.25*sin(k.y*70.+tx.r*6.);sp=.30;gp=34.;}
  else if(ty<3.5){sp=.9;gp=60.;al*=.6+.5*tx.r;em*=.25+jw*1.6;}
  else{float B=k.y*1.5708,zz=abs(sin(B)*sin(k.x*6.2832)),yy=abs(sin(B)*cos(k.x*6.2832));float sl=step(zz,.13*(1.-yy*.9))*step(yy,.80);float ir=.55+.45*vn(vec2(k.x*40.,k.y*3.));al=sl>.5?vec3(.004):mix(vec3(1.,.62,.10),vec3(.30,.75,.20),smoothstep(.25,.75,k.y))*ir*.7;em=sl>.5?0.:(.9*ir*smoothstep(.95,.6,k.y));if(k.y>.86){al=vec3(.01);em=0.;}sp=2.2;gp=220.;}
  float nl=dot(N,sunD),bk=pow(max(dot(-v,sunD),0.),2.);vec3 r=al*(cSun*(max(nl,0.)*(1.-.35*thin)+thin*(max(-nl,0.)*.75+bk*.5))+amb(N)*1.0);vec3 H=normalize(v+sunD);r+=cSun*pow(max(dot(N,H),0.),gp)*sp*.5;float fr=pow(1.-max(dot(N,v),0.),4.);r+=air(reflect(-v,N))*fr*(.35+.35*sp)*.8;r+=cSky*pow(max(dot(N,normalize(v+vec3(0.,1.,0.))),0.),gp*.5)*sp*.35;
  float g2=em*(.30+1.5*max(night,wake(w)*.6)+gl)*(.8+.2*sin(t*2.1+lp.z))+em*touched(w)*.7;r+=hot*g2*1.25;
  if(ty<.5)r+=hot*touched(w)*(.12+.5*al.g);
  gl_FragColor=vec4(fin(haze(r,w)),1.);}`,{u,side:T.DoubleSide}));
 m.frustumCulled=false;const D=new T.Group();D.add(m);D.visible=false;scene.add(D);D.u=u;D.mesh=m;
 // ---------- reins of light, from her jaw to your two hands
 const rg=new T.BufferGeometry(),RN=26,rp=new Float32Array(RN*2*2*3*2);{const I=[],A=[];for(let s=0;s<2;s++)for(let c=0;c<2;c++){const b=A.length/3;for(let i=0;i<=RN;i++)for(const e of[-1,1])A.push(i/RN,e,s+c*2);for(let i=0;i<RN;i++){const a=b+i*2;I.push(a,a+1,a+3,a,a+3,a+2)}}rg.setAttribute('position',new T.Float32BufferAttribute(A,3));rg.setIndex(I)}
 const ru={ha:{value:[V(),V()]},ja:{value:[V(),V()]},on:{value:0}};const rein=new T.Mesh(rg,new M('uniform vec3 ha[2],ja[2];varying float a,e;varying vec3 w;void main(){float s=mod(position.z,2.);int i=int(s+.5);vec3 A=ja[i],B=ha[i];a=position.x;e=position.y;vec3 p=mix(A,B,a);float l=distance(A,B);p.y-=sin(a*3.1416)*l*.06;p+=vec3(sin(a*9.-t*3.),cos(a*7.-t*2.3),0.)*.012*sin(a*3.1416);vec3 d=normalize(B-A),o=normalize(cross(d,cameraPosition-p));if(position.z>1.5)o=normalize(cross(d,o));p+=o*e*(.012+.004*sin(a*60.-t*8.));w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}','uniform float on;varying float a,e;varying vec3 w;void main(){float k=pow(1.-abs(e),.8);vec3 c=mix(vec3(1.,.62,.22),vec3(1.,.92,.7),k)*(.7+.5*pow(.5+.5*sin(a*40.-t*9.),3.));gl_FragColor=vec4(c,k*on*.9);}',{u:ru,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));rein.frustumCulled=false;rein.visible=false;rein.renderOrder=8;scene.add(rein);D.rein=rein;D.ru=ru;
 // ---------- her fire
 const N=150,fg=new T.InstancedBufferGeometry();fg.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));fg.setIndex([0,1,2,0,2,3]);const fa=new T.InstancedBufferAttribute(new Float32Array(N*4).fill(-99),4),fv=new T.InstancedBufferAttribute(new Float32Array(N*4),4);fg.setAttribute('a',fa);fg.setAttribute('b',fv);fg.instanceCount=N;
 const fire=new T.Mesh(fg,new M('attribute vec4 a,b;varying vec2 k;varying float g,s;void main(){float d=t-a.w,l=.95+.3*b.w;g=d/l;k=position.xy;s=b.w;if(d<0.||g>1.){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=a.xyz+b.xyz*(1.-exp(-d*1.5))/1.5+vec3(0.,d*d*1.6,0.);float z=mix(.16,3.1,pow(g,.62));vec4 e=viewMatrix*vec4(p,1.);float q=s*6.28+d*2.*(s-.5);e.xy+=mat2(cos(q),-sin(q),sin(q),cos(q))*position.xy*z;gl_Position=projectionMatrix*e;}','varying vec2 k;varying float g,s;void main(){float r=length(k);if(r>1.)discard;float n=texture2D(cl,k*.22+s*3.+t*.10).g*.65+texture2D(cl,k*.6+s*7.-t*.2).b*.5;float d=smoothstep(.30+.35*g,.85,n+.65*(1.-r)-.1)*smoothstep(1.,.55,r);vec3 c=mix(mix(vec3(1.3,1.15,.85),vec3(1.25,.52,.10),smoothstep(.0,.30,g+r*.25)),vec3(.55,.05,.16),smoothstep(.35,.95,g));gl_FragColor=vec4(c*d*smoothstep(1.,.5,g)*.75,1.);}',{transparent:true,depthWrite:false,blending:T.AdditiveBlending}));fire.frustumCulled=false;fire.renderOrder=9;fire.visible=false;scene.add(fire);let fi=0,fo=0;const _o=V(),_d=V(),_q=new T.Quaternion();
 D.mouth=(o=_o)=>{const x=-0.-(u.tn.value*.20+u.hd.value.x*.30)*3.4,y=(u.nk.value*.42-u.cl2.value*.06+u.hd.value.y*.30)*3.4-u.nk.value*.7;return o.set(x*1.25,.46+y*1.15,-5.85).applyMatrix4(D.matrixWorld)};
 D.fwd=(o=_d)=>o.set(-(u.tn.value*.20+u.hd.value.x*.30),(u.hd.value.y*.30)-.10,-1).normalize().applyQuaternion(D.getWorldQuaternion(_q));
 D.breathe=(dt,vel)=>{fo+=dt*85;D.mouth(_o);D.fwd(_d);let n=0;while(fo>1){fo--;const i=fi++%N,j=()=>Math.random()-.5,sp=40+Math.random()*12;fa.setXYZW(i,_o.x+j()*.1,_o.y+j()*.1,_o.z+j()*.1,U.t.value-Math.random()*.015);fv.setXYZW(i,_d.x*sp+vel.x+j()*7,_d.y*sp+vel.y+j()*7,_d.z*sp+vel.z+j()*7,Math.random());n++}if(n){fa.needsUpdate=fv.needsUpdate=true}D.lit=U.t.value};D.fireTick=()=>{fire.visible=U.t.value-(D.lit??-9)<1.6};
 return D}
