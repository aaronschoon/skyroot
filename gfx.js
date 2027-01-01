// Light, air and colour for the whole world: one palette that runs from day to glowing night, shared by every material.
import * as T from 'three';
const v=(x,y,z)=>new T.Vector3(x,y,z);
export const SUN=v(-.62,.52,.58).normalize();
export const U={t:{value:0},night:{value:0},px:{value:900},sunD:{value:SUN},cSun:{value:v()},cSky:{value:v()},cGnd:{value:v()},cFog:{value:v()},cZen:{value:v()},cHalo:{value:v()},cDeep:{value:v()},
 rip:{value:[0,1,2,3].map(()=>new T.Vector4(0,-999,0,-99))},wk:{value:new T.Vector4(0,0,0,0)},hp:{value:[v(0,-999,0),v(0,-999,0)]},den:{value:1},pack:{value:null},cl:{value:null}};
// day, dusk, night
const PAL={cSun:[[4.6,3.5,2.2],[5.2,1.75,.62],[.22,.40,.80]],cSky:[[.34,.62,.86],[.40,.30,.66],[.045,.10,.26]],cGnd:[[.13,.27,.30],[.26,.12,.24],[.03,.14,.19]],cFog:[[.36,.68,.78],[.82,.36,.36],[.022,.075,.17]],cZen:[[.035,.20,.48],[.07,.07,.30],[.003,.008,.040]],cHalo:[[1.1,.85,.5],[1.9,.72,.25],[.05,.12,.22]],cDeep:[[.10,.34,.46],[.24,.09,.24],[.006,.04,.09]]};
export function setTime(k){U.night.value=Math.max(0,Math.min(1,(k-.55)/.4));const a=Math.min(1,k*2),b=Math.max(0,k*2-1);for(const n in PAL){const[p,q,r]=PAL[n];U[n].value.set(...[0,1,2].map(i=>k<.5?p[i]+(q[i]-p[i])*a:q[i]+(r[i]-q[i])*b))}}
export const GL=`
uniform float t,night,den;uniform vec3 sunD,cSun,cSky,cGnd,cFog,cZen,cHalo,cDeep,hp[2];uniform vec4 rip[4],wk;uniform mediump sampler2DArray pack;uniform sampler2D cl;
float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 air(vec3 d){float s=max(dot(d,sunD),0.);vec3 c=mix(cFog,cZen,pow(clamp(d.y,0.,1.),.6));c=mix(c,cDeep,smoothstep(0.,-.55,d.y));return c+cHalo*(pow(s,5.)*.35+pow(s,40.)*.5);}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);d/=l;float lo=exp(-max(0.,w.y+70.)*.022);float f=1.-exp(-l*den*(.0016+.0055*lo));d.y*=.6;return mix(c,air(normalize(d)),clamp(f,0.,.985));}
vec3 fin(vec3 c){c=max(c,0.)*.58;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
float wake(vec3 w){if(wk.w<=0.)return 0.;float d=wk.w-distance(w,wk.xyz);return smoothstep(0.,30.,d)*.8+smoothstep(0.,6.,d)*smoothstep(40.,8.,d)*2.2;}
// light that runs out from wherever you touch or land, and a glow that wakes near your hands
float touched(vec3 w){float s=0.;for(int i=0;i<4;i++){float a=t-rip[i].w;if(a<3.){float d=distance(w,rip[i].xyz),r=a*2.6;s+=smoothstep(.55,.0,abs(d-r))*exp(-a*1.3)*1.6+exp(-d*2.2-a*1.6);}}return s+(exp(-distance(w,hp[0])*4.5)+exp(-distance(w,hp[1])*4.5))*.5;}
vec3 amb(vec3 n){return mix(cGnd,cSky,n.y*.5+.5);}
`;
export class M extends T.ShaderMaterial{constructor(vs,fs,o={}){const{u,...r}=o;super({uniforms:{...U,...u},vertexShader:GL+vs,fragmentShader:GL+fs,...r})}}
const img=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('could not load '+u));i.src=u});
// each layer: brightness detail, and the two slopes of its bumps
export async function loadPack(){const L=[['rock_c.jpg','rock_n.jpg'],['moss_c.webp','moss_n.jpg'],['bark_c.webp','bark_n.jpg']],S=1024,D=new Uint8Array(S*S*4*3),c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});
 const I=await Promise.all(L.flat().map(f=>img('tex/'+f)));for(let k=0;k<3;k++){g.drawImage(I[k*2],0,0,S,S);const a=g.getImageData(0,0,S,S).data;g.drawImage(I[k*2+1],0,0,S,S);const b=g.getImageData(0,0,S,S).data;let m=0;for(let i=0;i<a.length;i+=4)m+=a[i]+a[i+1]+a[i+2];m/=a.length/4;const o=k*S*S*4;for(let i=0;i<a.length;i+=4){D[o+i]=Math.min(255,(a[i]+a[i+1]+a[i+2])/m*100);D[o+i+1]=b[i];D[o+i+2]=b[i+1];D[o+i+3]=255}}
 const t=new T.DataArrayTexture(D,S,S,3);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;U.pack.value=t;
 const q=new T.Texture(await img('tex/cloud.png'));q.wrapS=q.wrapT=T.RepeatWrapping;q.minFilter=T.LinearMipmapLinearFilter;q.generateMipmaps=true;q.needsUpdate=true;U.cl.value=q}
// ---------- rock: bare cliff, moss wherever something could settle, and veins that light up after dark
export const rockMat=(far=false)=>new M(`attribute float aL,aO;varying vec3 w,q,n,m;varying vec2 s;void main(){float k=length(modelMatrix[0].xyz);q=position*k;n=normal;vec4 e=modelMatrix*vec4(position,1.);
#ifdef USE_INSTANCING
 k=length((modelMatrix*instanceMatrix)[0].xyz);q=position*k;e=modelMatrix*instanceMatrix*vec4(position,1.);m=normalize(mat3(instanceMatrix)*normal);
#else
 m=normalize(mat3(modelMatrix)*normal);
#endif
 w=e.xyz;s=vec2(aL,aO);gl_Position=projectionMatrix*viewMatrix*e;}`,`uniform float warm;varying vec3 w,q,n,m;varying vec2 s;
void main(){vec3 N=normalize(n),b=pow(abs(N),vec3(5.));b/=b.x+b.y+b.z;vec3 G=normalize(m);float d=distance(w,cameraPosition);
 ${far?`float l=texture(pack,vec3(vec2(q.x+q.z,q.y)*.055,0.)).r*2.5,ma=l,ml=1.;vec3 bn=vec3(0.);`:`vec3 a=texture(pack,vec3(q.zy*.36,0.)).rgb,c=texture(pack,vec3(q.xy*.36+.37,0.)).rgb,e=texture(pack,vec3(q.xz*.36,0.)).rgb;float ma=texture(pack,vec3((b.x>b.z?q.zy:q.xy)*.071+.2,0.)).r*2.3;
 float l=dot(b,vec3(a.r,e.r,c.r))*2.5;vec2 A=a.gb*2.-1.,C=c.gb*2.-1.,E=e.gb*2.-1.;vec3 bn=vec3(0.,A.y,A.x)*b.x+vec3(C.x,C.y,0.)*b.z+vec3(E.x,0.,E.y)*b.y;`}
 float big=vn(q.xz*.11+q.y*.05)*.6+vn(q.xy*.23+3.)*.4,st=vn(vec2(q.y*.55+big*3.,big*2.));
 float mo=smoothstep(.34,.72,G.y+(big-.5)*.9+(l-1.)*.12)+smoothstep(.56,.80,big)*.55*smoothstep(-.35,.3,G.y);mo=clamp(mo,0.,1.);
 vec3 rk=mix(vec3(.085,.115,.155),vec3(.27,.19,.14),smoothstep(.25,.8,st*.7+warm*.4));rk=mix(rk,vec3(.045,.10,.12),smoothstep(.55,.2,big)*.6)*(.42+.58*l)*(.55+.45*ma);
 vec3 gr=mix(vec3(.006,.085,.075),vec3(.075,.20,.030),vn(q.xz*.7)*.6+vn(q.xz*.13)*.5);
 ${far?'':'if(mo>.02){vec3 g=texture(pack,vec3((b.y>.4?q.xz:q.zy+q.xy)*.55,1.)).rgb;gr*=.35+.75*g.r*2.5;bn=mix(bn,vec3(g.g*2.-1.,0.,g.b*2.-1.)*.9,mo);}'}
 vec3 al=mix(rk,gr,mo);vec3 H=normalize(G+bn*${far?'0.':'mix(1.0,.35,smoothstep(8.,50.,d))'});
 float nl=max(dot(H,sunD),0.),sh=s.x*mix(1.,.75,night),ao=s.y*s.y*.75+s.y*.25;vec3 v=normalize(cameraPosition-w);
 vec3 c1=al*(cSun*nl*sh+amb(H)*ao*1.05);float rim=pow(1.-max(dot(v,H),0.),4.);c1+=air(reflect(-v,H))*rim*.22*ao;
 c1+=al*cSun*mo*.22*pow(max(dot(-v,sunD),0.),3.)*sh;
 // living light
 float cr=smoothstep(.62,.35,${far?'ma*.8':'l*.62+ma*.25'})*smoothstep(.42,.66,vn(q.xy*.31+q.z*.27+1.7)),pu=.65+.35*sin(t*.9+w.y*.16+big*9.);float wa=wake(w),gl=max(night*.85,wa)*pu;
 vec3 hue=mix(vec3(.05,.95,1.),vec3(.45,.25,1.),smoothstep(.35,.65,vn(q.xz*.07+w.y*.03)));
 c1+=hue*cr*gl*3.4+mix(vec3(.01,.75,.50),hue,.45)*mo*gl*(.16+2.4*pow(vn(q.xz*5.+q.y*5.),5.)+.22*smoothstep(.5,.8,vn(q.xz*.6)));
 ${far?'':'float to=d<14.?touched(w):0.;c1+=mix(vec3(.15,.95,.85),hue,.4)*to*(.18+.8*mo+1.2*cr)*(.35+.65*max(night,.35))*(.5+.5*l);'}
 gl_FragColor=vec4(fin(haze(c1,w)),1.);}`,{u:{warm:{value:.5}}});
// ---------- plants, creatures and made things: colour and glow are painted on the points; lean bends them in the wind
export const lifeMat=(o={})=>new M(`attribute vec4 col;attribute float lean;varying vec4 c;varying vec3 w,n;varying float il;${o.vd||''}void main(){vec3 p=position,nn=normal;c=col;il=1.;${o.pre||''}
#ifdef USE_INSTANCING
 mat4 mm=modelMatrix*instanceMatrix;
 #ifdef USE_INSTANCING_COLOR
 c.rgb*=instanceColor;
 #endif
#else
 mat4 mm=modelMatrix;
#endif
 vec4 e=mm*vec4(p,1.);n=normalize(mat3(mm)*nn);vec3 o=mm[3].xyz;float sw=t*1.3+o.x*.35+o.z*.27;e.xyz+=lean*vec3(sin(sw)+.4*sin(sw*2.7+e.y),0.,cos(sw*.83)+.3*sin(sw*3.1))*.5;${o.post||''}
 w=e.xyz;gl_Position=projectionMatrix*viewMatrix*e;}`,`uniform float glow;varying vec4 c;varying vec3 w,n;varying float il;${o.fd||''}void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);if(dot(N,v)<0.)N=-N;vec3 al=c.rgb;float em=c.a;${o.frag||''}${o.tree?`float bk=step(al.g,al.r*1.25);if(bk>.5){vec3 bb=abs(N);vec2 tu=vec2((bb.x>bb.z?w.z:w.x)*.55,w.y*.28);vec3 x=texture(pack,vec3(tu,2.)).rgb;float mo=smoothstep(.45,.8,vn(w.xy*.9+w.z)+N.y*.35);al=mix(vec3(.17,.115,.085)*x.r*x.r*5.5,vec3(.03,.14,.05)*x.r*2.4,mo*.75);N=normalize(N+(bb.x>bb.z?vec3(0.,x.b*2.-1.,x.g*2.-1.):vec3(x.g*2.-1.,x.b*2.-1.,0.))*.9);em=em*.5+.9*smoothstep(.30,.12,x.r)*.35;}else{float q1=texture(pack,vec3(w.xz*.42,1.)).r*2.4,q2=texture(pack,vec3(w.xz*.11+.3,1.)).r*2.2;al*=.35+.75*q1*q2;em*=.7+.4*q1;N=normalize(N+vec3(q1-1.,0.,q2-1.)*.5);}`:''}
 float nl=dot(N,sunD),th=pow(max(dot(-v,sunD),0.),2.);float sp=pow(max(dot(N,normalize(v+sunD)),0.),40.);vec3 r=al*(cSun*(max(nl,0.)*.7+max(nl*.5+.5,0.)*.3*${o.thin??1}.+th*.35*${o.thin??1}.)+amb(N)*.95)+cSun*sp*${o.gloss??.06};r+=air(reflect(-v,N))*pow(1.-max(dot(N,v),0.),4.)*(.18+${(o.gloss??.06).toFixed(2)}*.6);
 float near=distance(w,cameraPosition);float gl=em*(.22+2.3*max(night,wake(w)))*glow*(.75+.25*sin(t*1.7+w.x+w.z))+em*(near<14.?touched(w)*1.1:0.);r+=normalize(al+.02)*gl*1.35+vec3(gl*gl*.05);
 gl_FragColor=vec4(fin(haze(r,w)),${o.alpha||'1.'});}`,{side:T.DoubleSide,u:{glow:{value:o.glow??1},...o.u},...(o.alpha?{transparent:true,depthWrite:false}:{})});
// collects painted triangles
export class Geo{constructor(){this.p=[];this.n=[];this.c=[];this.l=[];this.i=[]}
 v(p,n,c,l=0){this.p.push(p[0],p[1],p[2]);this.n.push(n[0],n[1],n[2]);this.c.push(c[0],c[1],c[2],c[3]||0);this.l.push(l);return this.p.length/3-1}
 quad(a,b,c,d){this.i.push(a,b,c,a,c,d)}
 // a tube through points [x,y,z,r]; paint(u along, v round) gives [r,g,b,glow]
 tube(P,N,paint,lean=()=>0){let up=v(0,0,1);const b0=this.p.length/3,m=P.length;for(let j=0;j<m;j++){const a=P[Math.max(0,j-1)],b=P[Math.min(m-1,j+1)],d=v(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();const s=v().crossVectors(d,up);if(s.lengthSq()<1e-4)s.crossVectors(d,v(1,0,.1));s.normalize();up=v().crossVectors(s,d);for(let k=0;k<=N;k++){const q=k/N*6.28319,x=Math.cos(q),y=Math.sin(q),n=[s.x*x+up.x*y,s.y*x+up.y*y,s.z*x+up.z*y],r=P[j][3];this.v([P[j][0]+n[0]*r,P[j][1]+n[1]*r,P[j][2]+n[2]*r],n,paint(j/(m-1),k/N),lean(j/(m-1)))}}
  for(let j=0;j<m-1;j++)for(let k=0;k<N;k++){const a=b0+j*(N+1)+k;this.quad(a,a+1,a+N+2,a+N+1)}return this}
 // a surface from f(u,v)->[x,y,z], normals worked out afterwards
 sheet(f,A,B,paint,lean=()=>0){const b0=this.p.length/3,e=.004;for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const a=i/A,b=j/B,p=f(a,b),q=f(Math.min(1,a+e),b),q2=f(Math.max(0,a-e),b),r=f(a,Math.min(1,b+e)),r2=f(a,Math.max(0,b-e)),n=v(q[0]-q2[0],q[1]-q2[1],q[2]-q2[2]).cross(v(r[0]-r2[0],r[1]-r2[1],r[2]-r2[2])).normalize();this.v(p,[n.x||0,n.y||(n.x||n.z?0:1),n.z||0],paint(a,b),lean(a,b))}
  for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=b0+j*(A+1)+i;this.quad(a,a+1,a+A+2,a+A+1)}return this}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('col',new T.Float32BufferAttribute(this.c,4));g.setAttribute('lean',new T.Float32BufferAttribute(this.l,1));g.setIndex(this.i);return g}}
// ---------- the sky, painted once in a while on to a box round the world so it costs nothing to look at
export function buildSky(ren,scene){const S=1024,rt=new T.WebGLCubeRenderTarget(S,{generateMipmaps:false});const q=new T.Mesh(new T.PlaneGeometry(2,2),new M('varying vec2 k;void main(){k=position.xy;gl_Position=vec4(position.xy,0.,1.);}',`uniform int face;varying vec2 k;
float ball(vec3 d,vec3 c,float r,out vec3 n){float b=dot(d,c),h=b*b-dot(c,c)+r*r;n=vec3(0.);if(h<0.||b<0.)return 0.;n=(d*(b-sqrt(h))-c)/r;return smoothstep(0.,.004,h);}
void main(){vec2 p=k;vec3 d=face==0?vec3(1.,-p.y,-p.x):face==1?vec3(-1.,-p.y,p.x):face==2?vec3(p.x,1.,p.y):face==3?vec3(p.x,-1.,-p.y):face==4?vec3(p.x,-p.y,1.):vec3(-p.x,-p.y,-1.);d=normalize(d);
 vec3 c=air(d);float s=max(dot(d,sunD),0.);c+=cSun*(smoothstep(.99935,.9996,s)*6.+pow(s,900.)*1.4)*(1.-night);
 // stars and a river of them
 vec3 a=abs(d);float st=0.;for(int i=0;i<2;i++){float R=i==0?110.:210.;vec3 g=floor(d*R),f=fract(d*R)-.5;float h=h2(g.xy+g.z*17.3);if(h>.955)st+=smoothstep(.30,.0,length(f))*pow(h2(g.yz+4.),4.)*2.4;}
 float riv=exp(-pow(dot(d,normalize(vec3(.5,.3,-.75)))*3.2,2.));float dust=fbm(d.xy*6.+d.z*5.);c+=night*smoothstep(-.02,.2,d.y)*(st*vec3(.85,.95,1.15)+riv*vec3(.10,.16,.30)*(dust*1.5)+riv*vec3(.22,.08,.28)*pow(dust,3.)*2.);
 // the giant planet and its rings
 vec3 pc=normalize(vec3(.52,.50,-.72)),n;float R=.30,m=ball(d,pc,R,n);vec3 ax=normalize(vec3(.32,.90,.22)),ld=normalize(vec3(-.75,.45,.35));float lit=clamp(dot(n,ld)*1.25+.12,0.,1.),la=dot(n,ax);float bd=fbm(vec2(la*9.+fbm(n.xz*4.+2.)*.8,la*3.)),b2=fbm(vec2(la*26.,1.3)+n.xy*.8);
 vec3 pl=mix(mix(vec3(.30,.52,.66),vec3(.92,.70,.52),bd),vec3(.62,.30,.40),smoothstep(.45,.75,b2)*.6)*lit;float fr=pow(1.-max(dot(n,-d),0.),3.);pl+=vec3(.25,.6,.9)*fr*lit;
 float den0=dot(d,ax),tr=dot(pc,ax)/den0;vec3 rp=d*tr-pc;float rr=length(rp)/R,ring=tr>0.?smoothstep(1.38,1.42,rr)*smoothstep(2.35,2.25,rr)*(.35+.65*vn(vec2(rr*26.,1.)))*(1.-smoothstep(.0,.02,abs(rr-1.9)-.0)*0.)*(1.-.8*smoothstep(.03,.0,abs(rr-1.92))):0.;
 float veil=mix(.62,1.,night);c=mix(c,c*.25+pl*mix(1.,.95,night)+air(d)*.35*(1.-night),m*veil);float front=tr<dot(d,pc)?1.:1.-m;float shd=1.-.85*smoothstep(1.,.9,length(rp-ld*dot(rp,ld))/R)*step(dot(rp,ld),0.);c=mix(c,vec3(.95,.82,.70)*mix(1.,.8,night)*shd+c*.2,ring*front*.62*veil);
 vec3 m1=normalize(vec3(-.55,.34,-.62));m=ball(d,m1,.045,n);c=mix(c,vec3(.95,.90,.85)*clamp(dot(n,ld)+.06,0.,1.)*(.7+.3*vn(n.xy*9.))+c*.5,m*.9);m1=normalize(vec3(.05,.62,-.72));m=ball(d,m1,.022,n);c=mix(c,vec3(.55,.85,.95)*clamp(dot(n,ld)+.1,0.,1.)+c*.5,m*.9);
 // high thin cloud, then curtains of light at night
 if(d.y>.02){vec2 u=d.xz/(d.y+.12);float f=fbm(u*1.1+fbm(u*2.3)*.9),e=smoothstep(.48,.85,f)*smoothstep(.02,.25,d.y)*.75;float ed=fbm(u*1.1+sunD.xz*.16+fbm(u*2.3)*.9);vec3 cc=mix(cFog*1.05,cSun*.34+cFog*.5,clamp((f-ed)*3.+.45,0.,1.));c=mix(c,cc,e*mix(.8,.35,night));
  float y=d.y;vec2 aw=normalize(d.xz);float cu=vn(aw*3.+vn(aw*6.+4.)*1.2+9.),ra=vn(aw*40.+60.)*.6+.4;float band=smoothstep(.12+.22*cu,.22+.22*cu,y)*exp(-(y-.12-.22*cu)*5.);c+=night*band*ra*smoothstep(.3,.75,vn(aw*1.7+31.))*mix(vec3(.05,.85,.55),vec3(.45,.15,.85),smoothstep(.2,.6,y))*.75;}
 gl_FragColor=vec4(fin(c),1.);}`,{u:{face:{value:0}},depthTest:false,depthWrite:false}));q.frustumCulled=false;const cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const dome=new T.Mesh(new T.SphereGeometry(1,24,16),new T.ShaderMaterial({uniforms:{c:{value:rt.texture}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*10.,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99999;}',fragmentShader:'uniform samplerCube c;varying vec3 d;void main(){gl_FragColor=textureCube(c,vec3(d.x,d.y,d.z));}',side:T.DoubleSide,depthWrite:false}));dome.frustumCulled=false;dome.renderOrder=-10;scene.add(dome);
 const face=f=>{q.material.uniforms.face.value=f;const o=ren.getRenderTarget(),x=ren.xr.enabled;ren.xr.enabled=false;ren.setRenderTarget(rt,f);ren.render(q,cam);ren.setRenderTarget(o);ren.xr.enabled=x};
 let n=0,last=-1;return{all(){for(let f=0;f<6;f++)face(f)},tick(k){if(Math.abs(k-last)>.05){last=k;n=0;for(let f=0;f<6;f++)face(f);return}if(n>0){face(6-n);n--}else if(Math.abs(k-last)>.012){last=k;n=6}},dome}}
