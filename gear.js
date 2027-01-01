// What the climber owns: swords, shields, enchantments, coin. Kept between visits.
import * as T from 'three';
import {U,M,Geo} from './gfx.js?v=9';
export const SWORDS={
 oath:{n:"Warden's Oath",price:0,dmg:12,len:.72,w:.033,t:'Plain, honest and sharp. Seren carried it first.',c:[.56,.58,.62,.96],h:[.50,.36,.18,.92],g:[.20,.12,.07,0]},
 thorn:{n:'Thornbite',price:60,dmg:17,len:.78,w:.030,curve:.10,t:'A curved edge, quick in the hand.',c:[.52,.60,.52,.96],h:[.24,.34,.22,.8],g:[.10,.14,.08,0]},
 moon:{n:'Moonsilver',price:160,dmg:23,len:.86,w:.035,t:'Forged cold, by night. It hums.',c:[.74,.80,.92,.98],h:[.70,.74,.84,.95],g:[.10,.12,.22,0]},
 dawn:{n:'Dawnbreaker',price:380,dmg:32,len:.94,w:.045,t:'The last blade of the old guard.',c:[.92,.80,.55,.98],h:[.95,.70,.28,.96],g:[.26,.07,.06,0]}};
export const SHIELDS={
 oak:{n:'Oakheart',price:0,cut:.75,r:.27,t:'Turns most of a blow.',c:[.30,.19,.10,2],m:[.46,.40,.34,.9]},
 tide:{n:'Tidewall',price:60,cut:.95,r:.31,t:'Broad as a door. Foes stagger longer.',stun:1.6,c:[.08,.22,.28,.35],m:[.56,.62,.66,.95]},
 sun:{n:'Sunward',price:220,cut:1,r:.33,back:14,t:'Blows come back as burning light.',stun:1.6,c:[.40,.10,.07,.3],m:[.95,.72,.30,.96]}};
export const ENCH={
 ember:{n:'Ember',price:70,t:'Foes go on burning.',c:[2.6,.75,.16]},frost:{n:'Frost',price:70,t:'Foes move as if through snow.',c:[.45,1.35,2.5]},
 storm:{n:'Storm',price:120,t:'Lightning leaps to the next one.',c:[1.25,.85,2.8]},mercy:{n:'Mercy',price:120,t:'Every blow gives you back some breath.',c:[.45,2.2,.85]}};
// forged steel, planks and leather. col.a: how much of a metal; 2 and over, boards with the grain running up
const gear=()=>new M('attribute vec4 col;varying vec4 c;varying vec3 w,n,q,ax,ay;void main(){c=col;q=position;vec4 e=modelMatrix*vec4(position,1.);w=e.xyz;n=normalize(mat3(modelMatrix)*normal);ax=normalize(modelMatrix[0].xyz);ay=normalize(modelMatrix[1].xyz);gl_Position=projectionMatrix*viewMatrix*e;}',`varying vec4 c;varying vec3 w,n,q,ax,ay;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);if(dot(N,v)<0.)N=-N;float wd=step(1.5,c.a),me=clamp(c.a,0.,1.)*(1.-wd);vec3 al=mix(c.rgb*c.rgb*1.35+c.rgb*.10,c.rgb,me);float ro,d=distance(w,cameraPosition),nr=smoothstep(3.,.6,d);
 if(wd>.5){float b=floor((q.x+5.03)/.062),f=(q.x+5.03)/.062-b,g=vn(vec2(q.x*210.+b*9.,q.y*9.+b*5.)),g2=vn(vec2(q.x*620.,q.y*26.)),kn=vn(vec2(q.x*17.+b*3.,q.y*7.+b*11.));float gap=smoothstep(.0,.07,f)*smoothstep(1.,.93,f);al*=(.55+.35*h2(vec2(b,3.))+.55*(g-.4)+.30*(g2-.5))*mix(1.,.55,smoothstep(.72,.9,kn))*mix(.18,1.,gap);N=normalize(N+ax*((f<.5?-1.:1.)*(1.-gap)*.9+(g-.5)*.35*nr));ro=.62;}
 else if(me>.5){float br=vn(vec2(q.x*900.,q.y*13.))-.5,b2=vn(q.xy*61.+q.z*40.),sc=smoothstep(.78,.86,vn(vec2(q.x*55.+q.y*29.,q.y*71.-q.x*23.)));N=normalize(N+ax*br*.14*nr+(ay*(b2-.5)+ax*(vn(q.yx*47.)-.5))*.016);al*=.93+.10*b2;al=mix(al,al*.6,sc*.10);ro=.25+.05*b2+.05*sc;}
 else{float g=vn(q.xy*340.+q.z*190.),g2=vn(q.xy*60.);al*=.6+.45*g+.4*g2;N=normalize(N+vec3(g-.5,vn(q.yz*340.)-.5,g2-.5)*.4*nr);ro=.55;}
 float nl=max(dot(N,sunD),0.),sh=shd(w+N*.02),nv=max(dot(N,v),0.);vec3 h=normalize(v+sunD),R=reflect(-v,N);float a_=ro*ro,nh=max(dot(N,h),0.),q_=nh*nh*(a_*a_-1.)+1.,sp=a_*a_/(3.14*q_*q_+1e-5)*.25;
 // what polished steel sees is mostly grey: bright sky, dark ground, a hard line between
 vec3 en=air(R);en=mix(vec3(dot(en,vec3(.3,.55,.15))),en,.30);en=mix(en*.16+cGnd*.10,en*1.05,smoothstep(-.18,.22,R.y+.02*(vn(q.xy*19.)-.5)));
 vec3 f0=mix(vec3(.045),al,me),r=al*(1.-me)*(cSun*nl*sh+amb(N)*1.1+mt(w,N))+f0*(cSun*sh*min(sp,7.)*nl+en*mix(.5,1.15,me)+amb(N)*.18*me)+gleam(w,N,v,max(ro,.2))*mix(.15,.9,me)*al+en*pow(1.-nv,5.)*.3;gl_FragColor=vec4(fin(haze(r,w)),1.);}`,{side:T.DoubleSide});
export const metal=gear;
export function buildGear(){const d={coins:0,sword:'oath',shield:'oak',own:['oath','oak'],en:{},bread:2,seen:{}};let S={...d};try{S={...d,...JSON.parse(localStorage.skyGear||'{}')}}catch{}
 const Q={S,on:[]};Q.save=()=>{try{localStorage.skyGear=JSON.stringify(S)}catch{}for(const f of Q.on)f()};
 Q.sword=()=>SWORDS[S.sword]||SWORDS.oath;Q.shield=()=>SHIELDS[S.shield]||SHIELDS.oak;Q.ench=(id=S.sword)=>S.en[id]||null;
 Q.earn=n=>{S.coins+=n;Q.save()};
 Q.line=()=>{const e=Q.ench();return`${Q.sword().n}${e?' ('+ENCH[e[0]].n+' '+'I'.repeat(e[1])+')':''}, ${Q.shield().n}, ${S.coins} coins`};
 Q.price=(k,id)=>{if(k==='bread')return 12;if(k==='ench'){const e=Q.ench();return ENCH[id].price*(e&&e[0]===id?e[1]+1:1)}return(k==='sword'?SWORDS:SHIELDS)[id].price};
 // what stands in the way of buying, or nothing
 Q.why=(k,id)=>{if(k==='ench'){const e=Q.ench();if(e&&e[0]===id&&e[1]>=3)return'As strong as it can be'}else if(k==='bread'){if(S.bread>=5)return'Your pockets are full'}else if(S.own.includes(id))return S[k]===id?'In your hand':'';return S.coins<Q.price(k,id)?'Not enough coins':''};
 Q.buy=(k,id)=>{if(k!=='bread'&&k!=='ench'&&S.own.includes(id)){S[k]=id;Q.save();return true}if(Q.why(k,id))return false;S.coins-=Q.price(k,id);if(k==='bread')S.bread++;else if(k==='ench'){const e=Q.ench();S.en[S.sword]=[id,e&&e[0]===id?e[1]+1:1]}else{S.own.push(id);S[k]=id}Q.save();return true};
 return Q}
const glowM=c=>new M('varying vec3 q,n,w;void main(){q=position;vec4 e=modelMatrix*vec4(position,1.);w=e.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*e;}','uniform vec3 gcl;uniform float k;varying vec3 q,n,w;void main(){vec3 v=normalize(cameraPosition-w);float f=1.-abs(dot(normalize(n),v)),a=vn(vec2(q.y*26.-t*2.6,q.x*60.+t*.7)),b=vn(vec2(q.y*60.-t*5.,q.z*80.+q.x*30.));float e=(pow(f,1.6)*.60+.07)*(.35+1.9*a*b)*k;gl_FragColor=vec4(gcl*e,1.);}',{u:{gcl:{value:new T.Vector3(...c)},k:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
// blade up +y from the fist, flat face to +z
export function makeSword(id,en){const s=SWORDS[id],g=new Geo(),L=s.len,cv=s.curve||0,B0=.085;
 const W=v=>s.w*(id==='thorn'?.86+.30*Math.sin(v*2.6):.80+.28*Math.pow(Math.sin(Math.min(1,v*1.15)*3.0),2)*.8)*(v<.80?1:Math.pow(Math.max(0,1-(v-.80)/.20),.62))*(v<.03?.8+6*v:1),X=v=>cv*v*v*L;
 const blade=(k,o)=>{for(const f of[-1,1])k.sheet((u,v)=>{const a=u*2-1,w=W(v)+o,e=1-Math.abs(a),ful=v<.62?.36*Math.exp(-Math.pow(a/.22,2))*Math.min(1,(.62-v)*9):0;return[X(v)+a*w*f,B0+v*(L+o),f*(.0062*(1-.55*v)*Math.min(1,e*2.3)*(1-ful)+.0003+o*.4)]},18,44,(u,v)=>{const a=Math.abs(u*2-1);return a>.80?[Math.min(1,s.c[0]*1.35),Math.min(1,s.c[1]*1.35),Math.min(1,s.c[2]*1.3),1]:a<.16&&v<.60?[s.c[0]*.45,s.c[1]*.45,s.c[2]*.5,.9]:s.c})};blade(g,0);
 const H=()=>s.h;// guard: two leaves that curl toward the blade
 for(const d of[-1,1]){const P=[];for(let i=0;i<=18;i++){const q=i/18;P.push([d*(.008+.100*q),.078+(id==='oath'?.010:.045)*q*q*(id==='dawn'?1.5:1)-.010*Math.sin(q*3.1),0,.0115*(1-.55*q)+(q>.9?.004*Math.sin((q-.9)*31):0)])}g.tube(P,10,H);if(id!=='oath'){const P2=[];for(let i=0;i<=12;i++){const q=i/12;P2.push([d*(.02+.060*q),.070-.030*q*q-.004*Math.sin(q*5),0,.007*(1-q)+.001])}g.tube(P2,8,H)}}
 g.tube([[0,.060,0,.001],[0,.062,0,.017],[0,.078,0,.019],[0,.094,0,.015],[0,.100,0,.001]],14,H);
 const P=[];for(let i=0;i<=60;i++){const q=i/60;P.push([0,-.085+.147*q,0,.0135+.0012*Math.abs(Math.sin(q*40))+.0016*Math.sin(q*3.1)])}g.tube(P,14,(u,v)=>{const k=.75+.35*Math.sin(u*80+v*6.28);return[s.g[0]*k,s.g[1]*k,s.g[2]*k,.02]});
 g.tube([[0,-.122,0,.001],[0,-.120,0,.010],[0,-.108,0,.019],[0,-.096,0,.017],[0,-.086,0,.012]],14,H);
 const o=new T.Group(),m=new T.Mesh(g.geo(),gear());o.add(m);o.len=L+B0;o.w=s.w;o.kid=id;
 if(en){const k=new Geo();blade(k,.007);const a=new T.Mesh(k.geo(),glowM(ENCH[en[0]].c));a.material.uniforms.k.value=.55+.35*en[1];a.renderOrder=4;o.add(a);o.aura=a}o.traverse(m=>m.frustumCulled=false);return o}
// face to -z, held at the boss
export function makeShield(id){const s=SHIELDS[id],g=new Geo(),R=s.r,tall=id==='oak'?1:1.22,sh=(a)=>id==='oak'?1:1-.16*Math.pow(Math.max(0,-Math.sin(a)),3)+.02*Math.cos(a*4),pt=(u,v,z)=>{const a=u*6.28319,r=v*R*sh(a),y=Math.sin(a)*r*tall*(id!=='oak'&&Math.sin(a)<0?1.12:1);return[Math.cos(a)*r,y,z-.085*(1-v*v)]};
 for(const k of[0,1])g.sheet((u,v)=>pt(k?u:-(u-(id==='tide'?v*9/18.85:0)),v,k?.006:-.006),k?64:192,k?16:30,(u,v)=>{const p=pt(u,v,0);if(id==='oak'||k){const b=Math.floor((p[0]+9)/.064),f=(p[0]+9)/.064-b,e=f<.05||f>.95?.3:1,n=.75+.25*Math.sin(b*7.3)+.10*Math.sin(p[1]*90+b*3);const c=k?[.24,.16,.09]:s.c;return[c[0]*1.5,c[1]*1.5,c[2]*1.5,2]}const st=Math.abs(Math.sin(u*6.28319*(id==='sun'?8:3)));const q=st>.82&&v>.28&&v<.9;return q?s.m:s.c});
 const rim=(v,r,z=0)=>{const P=[];for(let i=0;i<=72;i++){const p=pt(i/72,v,z);P.push([...p,r])}g.tube(P,9,()=>s.m)};rim(1,.0115);if(id!=='oak')rim(.27,.006,-.008);
 for(let i=0;i<12;i++){const p=pt(i/12,.955,-.010);g.tube([[p[0],p[1],p[2]+.006,.0085],[p[0],p[1],p[2]-.004,.0075],[p[0],p[1],p[2]-.008,.001]],8,()=>s.m)}
 g.tube([[0,0,-.085,.070],[0,0,-.100,.064],[0,0,-.122,.045],[0,0,-.134,.022],[0,0,-.138,.001]],22,()=>s.m);
 // the tree that holds the world up, in raised metal
 const br=(P,r)=>{for(const d of[-1,1])g.tube(P.map(([x,y],i)=>{const v=Math.min(.95,Math.hypot(x,y/tall)/R);return[d*x,y,-.085*(1-v*v)-.008,r*(1-.6*i/(P.length-1))]}),7,()=>s.m)};br([[.004,-.20],[.006,-.12],[.01,-.06]],.008);br([[.01,-.16],[.05,-.19],[.10,-.20]],.006);br([[.02,.06],[.05,.12],[.11,.16],[.16,.14]],.007);br([[.01,.07],[.02,.14],[.05,.20]],.006);br([[.05,.04],[.12,.07],[.18,.04]],.006);
 const H=[];for(let i=0;i<=12;i++){const q=i/12-.5;H.push([q*.15,0,.030-.10*q*q*1.6+.0,.011])}g.tube(H,10,()=>[.20,.12,.07,.02]);
 const o=new T.Group(),m=new T.Mesh(g.geo(),gear());o.add(m);o.kid=id;o.traverse(m=>m.frustumCulled=false);return o}
