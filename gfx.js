// Light, air and colour for the whole world: one palette that runs from day to glowing night, shared by every material.
import * as T from 'three';
const v=(x,y,z)=>new T.Vector3(x,y,z);
export const SUN=v(-.62,.52,.58).normalize();
export const U={t:{value:0},night:{value:0},px:{value:900},sunD:{value:SUN},cSun:{value:v()},cSky:{value:v()},cGnd:{value:v()},cFog:{value:v()},cZen:{value:v()},cHalo:{value:v()},cDeep:{value:v()},
 rip:{value:[0,1,2,3].map(()=>new T.Vector4(0,-999,0,-99))},wk:{value:new T.Vector4(0,0,0,0)},hp:{value:[v(0,-999,0),v(0,-999,0)]},den:{value:1},pack:{value:null},cl:{value:null},ca:{value:null},cb:{value:null},sea:{value:null},cFar:{value:v()},sm:{value:null},smM:{value:new T.Matrix4().makeScale(0,0,0).setPosition(9,9,9)},lq:{value:0},gu:{value:new T.Vector4(.8,.45,.3,0)},tf:{value:null},dw:{value:new T.Vector4(0,0,1,0)},wy:{value:-999},gp:{value:v(-222,42,-20)},gc:{value:v(1.5,.42,.80)}};
// day, dusk, night
const PAL={cSun:[[5.2,4.05,2.75],[5.6,2.5,1.1],[.36,.52,.92]],cSky:[[.185,.255,.345],[.23,.235,.35],[.070,.125,.30]],cGnd:[[.085,.090,.078],[.17,.105,.105],[.035,.090,.12]],cFog:[[.43,.465,.475],[.80,.43,.28],[.035,.095,.18]],cFar:[[.20,.265,.33],[.30,.215,.27],[.028,.055,.13]],cZen:[[.040,.080,.145],[.045,.075,.155],[.004,.011,.042]],cHalo:[[.85,.66,.42],[1.5,.66,.30],[.06,.12,.20]],cDeep:[[.085,.135,.175],[.125,.095,.13],[.010,.040,.085]]};
// the air of each land, as it is at noon; blight has no noon
const LAND={desert:{cSun:[6.3,4.9,3.2],cSky:[.42,.52,.68],cGnd:[.44,.29,.17],cFog:[.96,.77,.56],cFar:[.60,.50,.44],cZen:[.06,.16,.34],cHalo:[1.5,1.05,.6],cDeep:[.44,.34,.27]},frost:{cSun:[4.5,4.4,4.3],cSky:[.42,.57,.80],cGnd:[.34,.41,.50],cFog:[.74,.83,.92],cFar:[.46,.59,.76],cZen:[.05,.15,.35],cHalo:[.9,.9,.9],cDeep:[.36,.48,.61]},jungle:{cSun:[3.9,3.7,2.5],cSky:[.25,.40,.39],cGnd:[.10,.17,.08],cFog:[.44,.58,.50],cFar:[.23,.38,.36],cZen:[.05,.15,.21],cHalo:[.9,.8,.5],cDeep:[.13,.26,.23]},blight:{fix:1,cSun:[.34,.46,.80],cSky:[.060,.066,.115],cGnd:[.085,.030,.024],cFog:[.120,.045,.050],cFar:[.045,.026,.044],cZen:[.010,.008,.018],cHalo:[.10,.03,.02],cDeep:[.030,.012,.016]}};
let LN=null,LW=0;export const setZone=(n,w=1)=>{LN=n?LAND[n]:null;LW=LN?w:0};
export function setTime(k){U.night.value=Math.max(0,Math.min(1,(k-.55)/.4));const a=Math.min(1,k*2),b=Math.max(0,k*2-1);for(const n in PAL){const[p,q,r]=PAL[n];U[n].value.set(...[0,1,2].map(i=>{const c=k<.5?p[i]+(q[i]-p[i])*a:q[i]+(r[i]-q[i])*b;return LN?LN.fix?c+(LN[n][i]-c)*LW:c*(1+(LN[n][i]/p[i]-1)*LW):c}))}if(LN?.fix)U.night.value*=1-LW}
export const GL=`
uniform float t,night,den;uniform vec3 sunD,cSun,cSky,cGnd,cFog,cFar,cZen,cHalo,cDeep,hp[2];uniform vec4 rip[4],wk;uniform mediump sampler2DArray pack;uniform sampler2D cl,ca,cb;uniform highp sampler2DShadow sm;uniform mat4 smM;uniform vec4 gu,dw;uniform highp sampler2D tf;uniform float wy;uniform float lq;uniform vec3 gp,gc;
float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 air(vec3 d){float s=max(dot(d,sunD),0.);float q=dot(d.xz,normalize(sunD.xz))*.5+.5;vec3 c=mix(mix(cFar,cFog,q*q*(3.-2.*q)),cZen,1.-exp(-max(d.y,0.)*3.6));c=mix(c,cDeep,smoothstep(0.,-.50,d.y));return c+cHalo*(pow(s,4.)*.22+pow(s,26.)*.40);}
// a heaped cloud from the atlas: id 0-7, place k in 0..1, sun in the card's own axes (right, up, towards you)
vec4 heap(float id,vec2 k,vec3 s,vec2 dx,vec2 dy){vec2 o=vec2(mod(id,4.),1.-floor(id/4.)),u=(o+clamp(k,.004,.996))*vec2(.25,.5);vec3 a=textureGrad(ca,u,dx*vec2(.25,.5),dy*vec2(.25,.5)).rgb,b=textureGrad(cb,u,dx*vec2(.25,.5),dy*vec2(.25,.5)).rgb;a*=a;vec2 f=b.rg*b.rg;vec3 w=s*s;
 float l=w.x*(s.x<0.?a.r:a.g)+w.y*a.b+w.z*(s.z>0.?f.y:f.x*1.5);vec3 c=cSun*l*.44+mix(cGnd*.55+cFar*.20,cSky*.80+cFog*.22,a.b)*(.55+.6*f.y);c+=night*vec3(.03,.16,.30)*(a.b*.5+.1)+cHalo*.10*l;return vec4(c,b.b);}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);d/=l;float lo=exp(-max(0.,w.y+120.)*.020);float f=1.-exp(-l*den*(.00085+.0048*lo));d.y*=.75;return mix(c,air(normalize(d)),clamp(f,0.,.95));}
vec3 fin(vec3 c){c=max(c,0.)*.58;{float gx=max(0.,c.g-max(c.r,c.b));c+=gx*vec3(.20,-.30,.02);float l=dot(c,vec3(.27,.62,.11)),mx=max(c.r,max(c.g,c.b)),sa=(mx-min(c.r,min(c.g,c.b)))/(mx+.001);c=mix(vec3(l),c,1.-.34*smoothstep(.35,.95,sa)*smoothstep(.015,.12,l));}c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);float y=dot(c,vec3(.25,.65,.10));c=max(mix(vec3(y),c,.94-.22*smoothstep(.45,1.,y)),0.);c*=mix(vec3(.94,.99,1.07),vec3(1.03,1.,.96),smoothstep(.02,.5,y));c=pow(min(c,1.),vec3(.4545));return mix(c,c*c*(3.-2.*c),.30);}
float wake(vec3 w){if(wk.w<=0.)return 0.;float d=wk.w-distance(w,wk.xyz);return smoothstep(0.,30.,d)*.8+smoothstep(0.,6.,d)*smoothstep(40.,8.,d)*2.2;}
// sun shadow: soft (four looks) for what is drawn pixel by pixel, single for what is lit at its corners
float shd1(vec3 w){vec3 q=(smM*vec4(w,1.)).xyz;vec2 e=abs(q.xy-.5);if(max(e.x,e.y)>.495||q.z>1.)return 1.;return mix(texture(sm,vec3(q.xy,q.z-.0009)),1.,smoothstep(.40,.49,max(e.x,e.y)));}
float shd(vec3 w){if(lq>.5)return shd1(w);vec3 q=(smM*vec4(w,1.)).xyz;vec2 e=abs(q.xy-.5);if(max(e.x,e.y)>.495||q.z>1.)return 1.;q.z-=.0007;float a=fract(52.98*fract(dot(gl_FC,vec2(.0671,.00584))))*6.283,c=cos(a)*.0009,s=sin(a)*.0009;float r=texture(sm,q)+texture(sm,q+vec3(c,s,0.))+texture(sm,q+vec3(-s,c,0.))+texture(sm,q+vec3(-c,-s,0.))+texture(sm,q+vec3(s,-c,0.));return mix(r*.2,1.,smoothstep(.40,.49,max(e.x,e.y)));}
// what you have touched lately: xy is how far the grass is pushed over there, zw how the water slopes
vec4 fld(vec2 p){vec2 d=abs(p-cameraPosition.xz);float k=1.-smoothstep(6.,7.4,max(d.x,d.y));return k<=0.?vec4(0.):texture2D(tf,p/16.)*k;}
// wind: gu is its direction, how hard it blows now, and how far it has travelled. Gusts cross the land as fronts you can watch coming
vec2 gust(vec2 p){vec2 q=p*.011-gu.xy*gu.w*.011;float a=texture2D(cl,q).g,b=texture2D(cl,q*3.1+.3).r;vec2 o=p-dw.xy;float d=length(o)+.05,e=d/dw.z;return gu.xy*(.10+gu.z*(smoothstep(.35,.75,a)*1.5+(b-.4)*.5))+o/d*(dw.w*exp(-e*e)*smoothstep(0.,.8,d)*(.7+.6*b));}
// light that runs out from wherever you touch or land, and a glow that wakes near your hands
float touched(vec3 w){float s=0.;for(int i=0;i<4;i++){float a=t-rip[i].w;if(a<3.){float d=distance(w,rip[i].xyz),r=a*2.6;s+=smoothstep(.55,.0,abs(d-r))*exp(-a*1.3)*1.6+exp(-d*2.2-a*1.6);}}return s+(exp(-distance(w,hp[0])*4.5)+exp(-distance(w,hp[1])*4.5))*.5;}
// drifts of wild flowers: what colour grows here, and how thickly. Shared by the ground and by what stands on it
vec4 drf(vec2 p){float a=vn(p*.062+3.),b=vn(p*.16+11.)*.65+vn(p*.5+5.)*.35;vec3 c=mix(vec3(.70,.56,.28),vec3(.58,.32,.24),smoothstep(.28,.36,a));c=mix(c,vec3(.56,.34,.38),smoothstep(.42,.48,a));c=mix(c,vec3(.40,.34,.52),smoothstep(.56,.62,a));c=mix(c,vec3(.28,.33,.50),smoothstep(.70,.76,a));return vec4(c,smoothstep(.62,.90,b)*.55);}
// light that falls from the great tree
vec3 mt(vec3 w,vec3 n){vec3 o=gp-w;float d=dot(o,o);return d>40000.?vec3(0.):gc*(.35+1.9*night)*(max(dot(n,o)/sqrt(d),0.)*.75+.25)/(1.+d/1100.);}
vec3 gleam(vec3 w,vec3 N,vec3 v,float ro){vec3 l=gp-w;float d=dot(l,l);if(d>6000.)return vec3(0.);l/=sqrt(d);vec3 h=normalize(v+l);float a=ro*ro,nh=max(dot(N,h),0.),q=nh*nh*(a*a-1.)+1.;return gc*(.35+1.9*night)*min(a*a/(q*q+1e-4),40.)*max(dot(N,l),0.)*.9/(1.+d/300.);}
vec3 amb(vec3 n){return mix(cGnd,cSky,n.y*.5+.5);}
`;
export class M extends T.ShaderMaterial{constructor(vs,fs,o={}){const{u,...r}=o;super({uniforms:{...U,...u},vertexShader:'#define gl_FC vec2(0.)\n'+GL+vs,fragmentShader:'#define gl_FC gl_FragCoord.xy\n'+GL+fs,...r})}}
// how much of what was sown is kept. Open ground reads better, and the headset stays smooth
export const thin=(L,k)=>{let s=.5;return L.filter(()=>(s+=k)>=1?(s-=1,true):false)};
export const again=(f,n=3)=>f().catch(e=>n?new Promise(r=>setTimeout(r,500*(4-n))).then(()=>again(f,n-1)):Promise.reject(e));
const img=u=>again(()=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('could not load '+u));i.src=u}));
{const f0=window.fetch.bind(window);window.fetch=(u,o)=>o?f0(u,o):again(()=>f0(u))}
// each layer: brightness detail, and the two slopes of its bumps
export async function loadPack(){const L=[['rock_c.jpg','rock_n.jpg'],['moss_c.webp','moss_n.jpg'],['bark_c.webp','bark_n.jpg']],S=1024,D=new Uint8Array(S*S*4*3),c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d',{willReadFrequently:true});
 const I=await Promise.all(L.flat().map(f=>img('tex/'+f)));for(let k=0;k<3;k++){g.drawImage(I[k*2],0,0,S,S);const a=g.getImageData(0,0,S,S).data;g.drawImage(I[k*2+1],0,0,S,S);const b=g.getImageData(0,0,S,S).data;let m=0;for(let i=0;i<a.length;i+=4)m+=a[i]+a[i+1]+a[i+2];m/=a.length/4;const o=k*S*S*4;for(let i=0;i<a.length;i+=4){D[o+i]=Math.min(255,(a[i]+a[i+1]+a[i+2])/m*100);D[o+i+1]=b[i];D[o+i+2]=b[i+1];D[o+i+3]=255}}
 const t=new T.DataArrayTexture(D,S,S,3);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;U.pack.value=t;
 const q=new T.Texture(await img('tex/cloud.png'));q.wrapS=q.wrapT=T.RepeatWrapping;q.minFilter=T.LinearMipmapLinearFilter;q.generateMipmaps=true;q.needsUpdate=true;U.cl.value=q;for(const[n,f]of[['ca','cloud_a'],['cb','cloud_b']]){const e=new T.Texture(await img('tex/'+f+'.webp'));e.minFilter=T.LinearMipmapLinearFilter;e.generateMipmaps=true;e.anisotropy=4;e.needsUpdate=true;U[n].value=e}{const e=new T.Texture(await img('tex/sea.jpg'));e.wrapS=e.wrapT=T.RepeatWrapping;e.minFilter=T.LinearMipmapLinearFilter;e.generateMipmaps=true;e.anisotropy=4;e.needsUpdate=true;U.sea.value=e}}
// ---------- rock: bare cliff, moss wherever something could settle, and veins that light up after dark
export const rockMat=(far=false)=>new M(`attribute float aL,aO;varying vec3 w,q,n,m;varying vec2 s;void main(){float k=length(modelMatrix[0].xyz);q=position*k;n=normal;vec4 e=modelMatrix*vec4(position,1.);
#ifdef USE_INSTANCING
 k=length((modelMatrix*instanceMatrix)[0].xyz);q=position*k;e=modelMatrix*instanceMatrix*vec4(position,1.);m=normalize(mat3(instanceMatrix)*normal);
#else
 m=normalize(mat3(modelMatrix)*normal);
#endif
 w=e.xyz;s=vec2(aL,aO);gl_Position=projectionMatrix*viewMatrix*e;}`,`uniform float warm;varying vec3 w,q,n,m;varying vec2 s;
void main(){vec3 N=normalize(n),b=pow(abs(N),vec3(5.));b/=b.x+b.y+b.z;vec3 G=normalize(m);float d=distance(w,cameraPosition);
 ${far?`float l=texture(pack,vec3(vec2(q.x+q.z,q.y)*.055,0.)).r*2.5,ma=l,ml=1.;vec3 bn=vec3(0.);`:`vec3 a=texture(pack,vec3(q.zy*.36,0.)).rgb,c=texture(pack,vec3(q.xy*.36+.37,0.)).rgb,e=texture(pack,vec3(q.xz*.36,0.)).rgb;vec3 mb=texture(pack,vec3((b.x>b.z?q.zy:q.xy)*.071+.2,0.)).rgb;float ma=mb.r*2.3;
 float l=dot(b,vec3(a.r,e.r,c.r))*2.5;vec2 A=a.gb*2.-1.,C=c.gb*2.-1.,E=e.gb*2.-1.;vec3 bn=vec3(0.,A.y,A.x)*b.x+vec3(C.x,C.y,0.)*b.z+vec3(E.x,0.,E.y)*b.y;{vec2 m2=(mb.gb*2.-1.)*1.5*(1.-b.y);bn+=b.x>b.z?vec3(0.,m2.y,m2.x):vec3(m2.x,m2.y,0.);}if(d<11.-7.*lq){float fk=smoothstep(11.,3.,d);vec2 fq=b.y>.55?q.xz:b.x>b.z?q.zy:q.xy;vec3 f1=texture(pack,vec3(fq*1.55+.11,0.)).rgb,f3=texture(pack,vec3(fq*5.3+.47,0.)).rgb;l*=mix(1.,(.35+1.55*f1.r)*(.55+1.05*f3.r),fk);vec2 m3=((f1.gb*2.-1.)*.9+(f3.gb*2.-1.)*.6)*fk;bn+=b.y>.55?vec3(m3.x,0.,m3.y):b.x>b.z?vec3(0.,m3.y,m3.x):vec3(m3.x,m3.y,0.);}`}
 float big=vn(q.xz*.11+q.y*.05)*.6+vn(q.xy*.23+3.)*.4,st=vn(vec2(q.y*.55+big*3.,big*2.));
 vec2 tq=b.y>.5?q.xz:vec2(b.x>b.z?q.z:q.x,q.y);float gp=texture2D(cl,tq*.050+.1).g,fp=texture2D(cl,tq*.34+.3).b;float mo=smoothstep(.34,.72,G.y+(big-.5)*.9+(l-1.)*.12)+smoothstep(.56,.80,big)*.55*smoothstep(-.35,.3,G.y)+.60*smoothstep(.56,.80,vn(vec2(tq.x*.42,tq.y*.055)+big))*smoothstep(-.45,.1,G.y);mo=clamp(mo,0.,1.);
 vec3 fl=vec3(0.);vec3 rk=mix(vec3(.135,.125,.135),vec3(.34,.205,.125),smoothstep(.25,.8,st*.7+warm*.4));rk=mix(rk,vec3(.085,.105,.115),smoothstep(.55,.2,big)*.6);rk=mix(rk,vec3(.40,.31,.22),smoothstep(.62,.72,vn(vec2(q.y*.21+big*2.,4.)))*.5);rk*=1.5;rk=rk*(.42+.58*l)*(.55+.45*ma);
 vec3 gr=mix(vec3(.010,.050,.016),vec3(.045,.105,.018),vn(q.xz*.7)*.6+vn(q.xz*.13)*.5);if(mo>.1){vec4 dr=drf(w.xz);vec2 p=w.xz*3.1,i=floor(p),z=fract(p)-.5;float r=h2(i),nr=smoothstep(5.,16.,d);z+=(vec2(h2(i+3.),h2(i+7.))-.5)*.5;float fa=smoothstep(60.,14.,d),sp=mix(.30,smoothstep(.26,.16,length(z))*step(r,.75),fa);fl=dr.rgb*dr.w*sp*nr*smoothstep(.55,.85,G.y)*mo;gr*=mix(.55,1.,nr);gr=mix(gr,dr.rgb*.60,dr.w*sp*nr*.80*smoothstep(.55,.85,G.y));}
 ${far?'':'if(mo>.02){vec3 g=texture(pack,vec3((b.y>.4?q.xz:q.zy+q.xy)*.55,1.)).rgb;gr*=.35+.75*g.r*2.5;bn=mix(bn,vec3(g.g*2.-1.,0.,g.b*2.-1.)*.9,mo);}'}
 vec3 al=mix(rk,gr,mo);vec3 H=normalize(G+bn*${far?'0.':'mix(1.0,.35,smoothstep(8.,50.,d))'});
 float nl=max(dot(H,sunD),0.),sh=s.x*mix(1.,.75,night)*${far?'1.':'shd(w+G*.05)'},ao=s.y*s.y*.75+s.y*.25;vec3 v=normalize(cameraPosition-w);
 vec3 c1=al*(cSun*nl*sh+amb(H)*ao*1.75+(cSun*.10+cSky*.35)*(.55+.45*dot(H,normalize(vec3(-sunD.x,.35,-sunD.z))))*ao*(1.-night)+mt(w,H)*ao);c1+=fl*night*.55;float rim=pow(1.-max(dot(v,H),0.),4.);c1+=air(reflect(-v,H))*rim*.22*ao;
 c1+=al*night*(.24+.76*ao*ao)*(vec3(.40,.66,1.10)*(.07+1.45*max(dot(H,vec3(.510,.490,-.706)),0.))+vec3(.04,.62,.66)*(.55-.45*H.y));
 c1+=al*cSun*mo*.22*pow(max(dot(-v,sunD),0.),3.)*sh;
 // living light
 float cr=smoothstep(.62,.35,${far?'ma*.8':'l*.62+ma*.25'})*smoothstep(.42,.66,vn(tq*.31+1.7)),pu=.65+.35*sin(t*.9+w.y*.16+big*9.);float wa=wake(w),gl=max(night*.85,wa)*pu;
 vec3 hue=mix(vec3(.05,.95,1.),vec3(.45,.25,1.),smoothstep(.35,.65,vn(q.xz*.07+w.y*.03)));
 c1+=hue*cr*gl*3.0*(.12+.88*smoothstep(60.,14.,d))+mix(vec3(.01,.75,.50),hue,.45)*mo*gl*(.13+.80*smoothstep(.45,.80,gp)*smoothstep(.45,.9,fp)+.08*fp);
 ${far?'':'float to=d<14.?touched(w):0.;c1+=mix(vec3(.15,.95,.85),hue,.4)*to*(.022+.16*mo+.9*cr+.5*smoothstep(.62,.30,l))*(.35+.65*max(night,.35));'}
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
 vec4 e=mm*vec4(p,1.);n=normalize(mat3(mm)*nn);vec3 o=mm[3].xyz;float sw=t*.55+o.x*.35+o.z*.27;e.xyz+=lean*vec3(sin(sw)+.4*sin(sw*2.7+e.y),0.,cos(sw*.83)+.3*sin(sw*3.1))*.28;if(lean>0.){vec2 fb=fld(e.xz).xy,gs=gust(o.xz);e.xz+=(fb*3.2+gs*.5)*lean;e.y-=dot(fb,fb)*lean;for(int i=0;i<2;i++){vec3 q=e.xyz-hp[i];float l=length(q)+.001;e.xyz+=q/l*exp(-l*l*16.)*.13;}}${o.post||''}
 w=e.xyz;gl_Position=projectionMatrix*viewMatrix*e;}`,`uniform float glow;varying vec4 c;varying vec3 w,n;varying float il;${o.fd||''}void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);if(dot(N,v)<0.)N=-N;vec3 al=c.rgb;float em=c.a;${o.frag||''}{float l_=dot(al,vec3(.3,.5,.2)),s_=max(al.r,max(al.g,al.b))-min(al.r,min(al.g,al.b));al=mix(al,vec3(l_)*vec3(1.04,1.,.94),.18+.30*smoothstep(.25,.75,s_))*(1.-.22*smoothstep(.4,.9,s_));em*=.75;}${o.tree?`float bk=step(al.g,al.r*1.25);if(bk>.5){vec3 bb=abs(N);vec2 tu=vec2((bb.x>bb.z?w.z:w.x)*.55,w.y*.28);vec3 x=texture(pack,vec3(tu,2.)).rgb;float mo=smoothstep(.45,.8,vn(w.xy*.9+w.z)+N.y*.35);al=mix(vec3(.17,.115,.085)*x.r*x.r*5.5,vec3(.03,.14,.05)*x.r*2.4,mo*.75);N=normalize(N+(bb.x>bb.z?vec3(0.,x.b*2.-1.,x.g*2.-1.):vec3(x.g*2.-1.,x.b*2.-1.,0.))*.9);em=em*.5+.9*smoothstep(.30,.12,x.r)*.35;}else{float q1=texture(pack,vec3(w.xz*.42,1.)).r*2.4,q2=texture(pack,vec3(w.xz*.11+.3,1.)).r*2.2;float sq=vn(w.xz*2.1),s2=vn(w.xz*.45+20.);al=mix(al*vec3(.7,2.1,1.9),vec3(.42,.06,.34)*(.25+al.g*3.4),smoothstep(.25,.95,s2)*.55)*(.20+.95*q1*q2);float dt=smoothstep(.80,.95,vn(w.xz*7.))*smoothstep(.45,.7,sq)*smoothstep(40.,12.,distance(w,cameraPosition));al+=vec3(.20,.10,.16)*dt;em=em*(.7+.4*q1)+dt*.25;N=normalize(N+vec3(q1-1.,0.,q2-1.)*.5);}`:''}
 float nl=dot(N,sunD),th=pow(max(dot(-v,sunD),0.),2.);float sp=pow(max(dot(N,normalize(v+sunD)),0.),40.);float sd=shd(w+N*.05);vec3 r=al*(cSun*sd*(max(nl,0.)*.7+max(nl*.5+.5,0.)*.3*${o.thin??1}.+th*.35*${o.thin??1}.)+amb(N)*.95+mt(w,N)*.8)+cSun*sd*sp*${o.gloss??.06};r+=air(reflect(-v,N))*pow(1.-max(dot(N,v),0.),4.)*(.18+${(o.gloss??.06).toFixed(2)}*.6);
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
 float riv=exp(-pow(dot(d,normalize(vec3(.5,.3,-.75)))*3.2,2.));float dust=fbm(d.xy*6.+d.z*5.);c+=night*smoothstep(-.02,.2,d.y)*(st*vec3(.85,.95,1.15)+riv*vec3(.12,.22,.46)*(dust*1.9)+riv*vec3(.45,.20,.50)*pow(dust,3.)*2.6);{float nb=fbm(d.yz*3.1+d.x*2.+fbm(d.xy*4.)*1.5),n2=fbm(d.xz*2.3+nb*1.8+5.);c+=night*smoothstep(-.05,.35,d.y)*(vec3(.02,.20,.28)*pow(nb,2.5)*1.5+vec3(.22,.06,.26)*pow(n2,4.)*1.8);}
 // the giant planet and its rings
 vec3 pc=normalize(vec3(.52,.50,-.72)),n;float R=.30,m=ball(d,pc,R,n);vec3 ax=normalize(vec3(.32,.90,.22)),ld=normalize(vec3(-.75,.45,.35));float lit=clamp(dot(n,ld)*1.25+.12,0.,1.),la=dot(n,ax);float bd=fbm(vec2(la*9.+fbm(n.xz*4.+2.)*.8,la*3.)),b2=fbm(vec2(la*26.,1.3)+n.xy*.8);
 vec3 pl=mix(mix(vec3(.30,.52,.66),vec3(.92,.70,.52),bd),vec3(.62,.30,.40),smoothstep(.45,.75,b2)*.6)*lit;float fr=pow(1.-max(dot(n,-d),0.),3.);pl+=vec3(.25,.6,.9)*fr*lit;
 float den0=dot(d,ax),tr=dot(pc,ax)/den0;vec3 rp=d*tr-pc;float rr=length(rp)/R,ring=tr>0.?smoothstep(1.38,1.42,rr)*smoothstep(2.35,2.25,rr)*(.35+.65*vn(vec2(rr*26.,1.)))*(1.-smoothstep(.0,.02,abs(rr-1.9)-.0)*0.)*(1.-.8*smoothstep(.03,.0,abs(rr-1.92))):0.;
 float veil=mix(.62,1.,night);c=mix(c,c*.25+pl*mix(1.,.95,night)+air(d)*.35*(1.-night),m*veil);float front=tr<dot(d,pc)?1.:1.-m;float shd=1.-.85*smoothstep(1.,.9,length(rp-ld*dot(rp,ld))/R)*step(dot(rp,ld),0.);c=mix(c,vec3(.95,.82,.70)*mix(1.,.8,night)*shd+c*.2,ring*front*.62*veil);
 vec3 m1=normalize(vec3(-.55,.34,-.62));m=ball(d,m1,.045,n);c=mix(c,vec3(.95,.90,.85)*clamp(dot(n,ld)+.06,0.,1.)*(.7+.3*vn(n.xy*9.))+c*.5,m*.9);m1=normalize(vec3(.05,.62,-.72));m=ball(d,m1,.022,n);c=mix(c,vec3(.55,.85,.95)*clamp(dot(n,ld)+.1,0.,1.)+c*.5,m*.9);
 // high thin cloud, then curtains of light at night
 if(d.y>.02){vec2 u=d.xz/(d.y+.12);float f=fbm(u*1.1+fbm(u*2.3)*.9),e=smoothstep(.48,.85,f)*smoothstep(.02,.25,d.y)*.75;float ed=fbm(u*1.1+sunD.xz*.16+fbm(u*2.3)*.9);vec3 cc=mix(cFog*1.05,cSun*.34+cFog*.5,clamp((f-ed)*3.+.45,0.,1.));c=mix(c,cc,e*mix(.8,.35,night));
  float y=d.y;vec2 aw=normalize(d.xz);float cu=vn(aw*3.+vn(aw*6.+4.)*1.2+9.),ra=vn(aw*40.+60.)*.6+.4;float band=smoothstep(.12+.22*cu,.22+.22*cu,y)*exp(-(y-.12-.22*cu)*5.);c+=night*band*ra*smoothstep(.3,.75,vn(aw*1.7+31.))*mix(vec3(.05,.85,.55),vec3(.45,.15,.85),smoothstep(.2,.6,y))*.75;}
 // heaped cloud standing all round the edge of the world, far ones first
 {float az=atan(d.x,-d.z),el=d.y/length(d.xz);for(int r=0;r<3;r++){float R=float(r),n=r==0?17.:r==1?11.:7.,g=(az/6.28319+.5)*n+R*.37;for(int j=-1;j<=1;j++){float i=floor(g)+float(j),h=h1(mod(i,n)+R*31.+2.);float a0=i+.5+(h-.5)*.7,sz=(r==0?.20:r==1?.34:.44)*(.65+.8*h1(mod(i,n)+R*17.+9.));vec2 k=vec2((g-a0)/n*6.28319/sz+.5,(el+.075+.02*R)/sz+.14);if(k.x<0.||k.x>1.||k.y<0.||k.y>1.)continue;if(h1(mod(i,n)*3.+R)<(r==2?.45:.12))continue;
   float a1=(a0-R*.37)/n*6.28319-3.14159;vec3 fw=vec3(sin(a1),0.,-cos(a1)),rt=vec3(cos(a1),0.,sin(a1));float id=floor(h*7.99);vec2 px=vec2(1.5/1024./sz);bool fl=h1(h*91.)>.5;if(fl)k.x=1.-k.x;vec4 q=heap(id,k,vec3(dot(sunD,rt)*(fl?-1.:1.),sunD.y,-dot(sunD,fw)),vec2(px.x,0.),vec2(0.,px.x));
   vec3 ho=air(normalize(vec3(d.x,max(d.y,0.)*.4,d.z)));float fz=(r==0?.62:r==1?.44:.28)+.30*smoothstep(.10,-.06,el);c=mix(c,mix(q.rgb,ho,clamp(fz,0.,.95)),q.a*smoothstep(-.10,.015,el));}}}
 gl_FragColor=vec4(fin(c),1.);}`,{u:{face:{value:0}},depthTest:false,depthWrite:false}));q.frustumCulled=false;const cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const dome=new T.Mesh(new T.SphereGeometry(1,24,16),new T.ShaderMaterial({uniforms:{c:{value:rt.texture}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*10.,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99999;}',fragmentShader:'uniform samplerCube c;varying vec3 d;void main(){gl_FragColor=textureCube(c,vec3(d.x,d.y,d.z));}',side:T.DoubleSide,depthWrite:false}));dome.frustumCulled=false;dome.renderOrder=-10;scene.add(dome);
 const face=f=>{q.material.uniforms.face.value=f;const o=ren.getRenderTarget(),x=ren.xr.enabled;ren.xr.enabled=false;ren.setRenderTarget(rt,f);ren.render(q,cam);ren.setRenderTarget(o);ren.xr.enabled=x};
 let n=0,last=-1;return{all(){for(let f=0;f<6;f++)face(f)},tick(k){if(Math.abs(k-last)>.05){last=k;n=0;for(let f=0;f<6;f++)face(f);return}if(n>0){face(6-n);n--}else if(Math.abs(k-last)>.012){last=k;n=6}},dome}}
