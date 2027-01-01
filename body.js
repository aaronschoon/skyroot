// The climber: two hands that take hold of things, a body that hangs from them, and gravity.
import * as T from 'three';
import {U} from './gfx.js?v=1';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp;
export function buildBody({rig,cam,world,snd,pulse,xr}){
 const head=V(),vel=V(),hands={left:{pos:V(),q:new T.Quaternion(),grip:false,was:false,hold:null,off:V(),near:null},right:{pos:V(),q:new T.Quaternion(),grip:false,was:false,hold:null,off:V(),near:null}};
 const B={head,vel,hands,mode:'walk',air:0,wings:false,seat:null,mantle:null,locked:true,eye:1.6,onGround:true,fallFrom:0,turned:0,over:null,falls:0,pulls:0};
 const _a=V(),_b=V(),_c=V(),_d=V(),UP=V(0,1,0),_q=new T.Quaternion();let ripI=0,last=null,stepD=0;
 const touch=(p)=>{U.rip.value[ripI++%4].set(p.x,p.y,p.z,U.t.value)};B.touch=touch;
 B.refresh=()=>{rig.updateMatrixWorld(true);if(xr())cam.getWorldPosition(head);else cam.getWorldPosition(head);B.eye=head.y-rig.position.y};
 B.yaw=()=>{cam.getWorldDirection(_a);return Math.atan2(-_a.x,-_a.z)};
 B.place=(p,yaw)=>{B.release();B.refresh();if(yaw!=null&&xr()){rig.rotation.y+=yaw-B.yaw();B.refresh()}rig.position.x+=p.x-head.x;rig.position.z+=p.z-head.z;rig.position.y=p.y;vel.set(0,0,0);B.air=0;B.mode='walk';B.seat=B.mantle=null;B.onGround=true;B.refresh()};
 B.turn=a=>{rig.position.sub(head).applyAxisAngle(UP,a).add(head);rig.rotation.y+=a;B.refresh()};
 B.attach=(side,h)=>{const H=hands[side];if(H.hold)H.hold.held=Math.max(0,(H.hold.held||1)-1);H.hold=h;h.held=(h.held||0)+1;H.off.copy(H.pos).sub(h.p);if(H.off.length()>.25&&xr())H.off.setLength(.15);last=side;B.lastHold=h;B.mode='climb';B.mantle=null;B.air=0;B.pulls++;H.at=U.t.value;touch(h.p);snd.grab(h.p,h.amber);pulse(side,h.amber?.9:.6,45);h.on?.(side)};
 B.drop=(side,quiet)=>{const H=hands[side],h=H.hold;if(!h)return;h.held=Math.max(0,h.held-1);H.hold=null;if(!h.held&&!h.gone)world.drawHold(h,0);if(!quiet)snd.letgo(H.pos);const o=hands[side==='left'?'right':'left'];if(!o.hold){B.fallFrom=head.y;
   // over the lip: if what you were holding lies flat, this is the last pull, so finish it for you
   const at=h.to||h.p,f=h.top||h.to?world.floor(at.x,at.y+1.2,at.z,2.4):null;if(f!=null&&(h.to||head.y>h.p.y-.35))B.mantle={p:at.clone().setY(f),t:0,from:rig.position.clone()}
   else{const s=vel.length();if(s>6)vel.multiplyScalar(6/s);vel.y=Math.min(vel.y*1.1,5)}B.mode='fall'}};
 B.release=()=>{for(const s in hands)if(hands[s].hold)B.drop(s,true);B.mantle=null};
 B.reach=(p,r,skip)=>{let b=null,d=r;for(const h of world.holds){if(h.gone>0||h.off||h===skip)continue;const l=h.p.distanceTo(p)-(h.big||0);if(l<d){d=l;b=h}}return b};
 // on a flat screen the eyes choose: the hold nearest the middle of the view that an arm could get to
 B.aim=()=>{cam.getWorldDirection(_b);let best=null,bs=.42;const held=[hands.left.hold,hands.right.hold],any=held[0]||held[1],c=any?_c.copy(held[0]&&held[1]?hands[last].hold.p:any.p):head;for(const h of world.holds){if(h.gone>0||h.off||held.includes(h))continue;const l=any?Math.min(h.p.distanceTo(c)-.15,h.p.distanceTo(head)-.5):h.p.distanceTo(head)-.35;if(l>1.45+(h.big||0))continue;_a.subVectors(h.p,head);const q=_a.length(),an=_a.angleTo(_b)+q*.03;if(an<bs){bs=an;best=h}}return best};
 B.click=h=>{h=h||B.aim();if(!h){snd.miss();return false}const s=!hands.left.hold?'left':!hands.right.hold?'right':last==='left'?'right':'left';const o=hands[s];if(o.hold)B.drop(s,true);o.pos.copy(h.p);B.attach(s,h);B.mode='climb';const k=s==='left'?'right':'left';if(hands[k].hold&&hands[k].hold.p.distanceTo(h.p)>1.9)B.drop(k,true);return true};
 const push=(r,y)=>{_d.set(head.x,head.y+y,head.z);const d=world.sdf(_d);if(d<r){world.grad(_d,_c);_c.y=0;if(_c.lengthSq()>.05){_c.normalize();rig.position.addScaledVector(_c,Math.min(r-d,.12));return true}}return false};
 B.update=(dt,inp)=>{B.refresh();const X=xr();
  // hands
  for(const s in hands){const H=hands[s];if(X&&inp.hands[s]){H.pos.copy(inp.hands[s].pos);H.q.copy(inp.hands[s].q);H.grip=inp.hands[s].grip;const n=H.hold?null:B.reach(H.pos,.21);if(n!==H.near){if(H.near&&!H.near.held&&!H.near.gone)world.drawHold(H.near,0);if(n){world.drawHold(n,1);pulse(s,.15,14)}H.near=n}
    if(!B.locked){if(H.grip&&!H.hold&&n&&(!H.was||U.t.value-H.press<.35)){B.attach(s,n)}else if(H.grip&&!H.was)snd.miss();if(!H.grip&&H.hold)B.drop(s)}if(H.grip&&!H.was)H.press=U.t.value;H.was=H.grip}
   if(H.hold){const h=H.hold;if(h.amber){h.t+=dt;const w=h.t>.9;if(w){world.drawHold(h,.5+.5*Math.sin(h.t*40),Math.min(3,(h.t-.9)*2.4));if(Math.random()<dt*9){snd.crack(h.p,.5);pulse(s,.5,30)}}if(h.t>2.5){h.gone=.001;snd.snap(h.p);pulse(s,1,160);B.drop(s,true);H.was=true}}}}
  if(!X){const n=B.locked||B.seat||B.mode==='wing'?null:B.aim();if(n!==B.over){if(B.over&&!B.over.gone)world.drawHold(B.over,0);if(n)world.drawHold(n,1);B.over=n}}
  const held=['left','right'].filter(s=>hands[s].hold);
  if(B.locked&&!B.seat){vel.set(0,0,0);return}
  if(B.seat){B.mode='ride';return}
  if(held.length){B.mode='climb';B.air=0;_a.set(0,0,0);if(X){for(const s of held)_a.add(_b.copy(hands[s].hold.p).add(hands[s].off).sub(hands[s].pos));_a.divideScalar(held.length);rig.position.add(_a)}
   else{_c.set(0,0,0);_b.set(0,0,0);for(const s of held){_c.add(hands[s].hold.p);_b.add(hands[s].hold.n)}_c.divideScalar(held.length);_b.normalize();const top=hands[last].hold?.top;if(top){_c.copy(hands[last].hold.p);_a.copy(_c).y+=.75}else{_a.copy(_c).addScaledVector(_b,.62);_a.y-=.04}for(let i=0;i<4;i++){const d=world.sdf(_a);if(d<.34){world.grad(_a,_d);_a.addScaledVector(_d,.34-d)}}_a.sub(head).multiplyScalar(1-Math.exp(-dt*(hands[last].hold?.ride?14:6.5)));rig.position.add(_a);
    if(hands[last].hold?.to&&U.t.value-hands[last].at>.45){for(const s of held)B.drop(s,true)}else if(top&&_b.copy(hands[last].hold.p).sub(head).length()<1.0&&head.y>hands[last].hold.p.y+.3){for(const s of held)B.drop(s,true)}}
   vel.lerp(_b.copy(_a).divideScalar(Math.max(dt,.004)),.3);B.refresh();return}
  if(B.mantle){const m=B.mantle;m.t+=dt/.5;const k=Math.min(1,m.t),e=k*k*(3-2*k);_a.set(m.p.x-(head.x-rig.position.x),m.p.y,m.p.z-(head.z-rig.position.z));rig.position.x=m.from.x+(_a.x-m.from.x)*e;rig.position.z=m.from.z+(_a.z-m.from.z)*e;rig.position.y=m.from.y+(_a.y-m.from.y)*Math.min(1,e*1.25);vel.set(0,0,0);B.refresh();if(k>=1){B.mantle=null;B.mode='walk';B.onGround=true;B.air=0;snd.land(1);touch(m.p);B.topped=true}return}
  // standing, walking, falling
  const gy=world.floor(head.x,head.y-.15,head.z,B.eye+1.2),feet=rig.position.y;
  const wish=_c.set(inp.mx,0,inp.mz);if(wish.lengthSq()>1)wish.normalize();cam.getWorldDirection(_b);_b.y=0;_b.normalize();const wx=-_b.z*wish.x-_b.x*wish.z,wz=_b.x*wish.x-_b.z*wish.z;
  if(gy!=null&&feet<=gy+.07&&vel.y<=.5){const hit=-vel.y,drop=B.fallFrom-head.y;if(!B.onGround){B.onGround=true;snd.land(Math.max(0,hit));pulse('left',Math.min(1,hit/8),60);pulse('right',Math.min(1,hit/8),60);touch(_a.set(head.x,gy,head.z));if(hit>15&&B.mode!=='wing')B.hard=true;B.landed=true}B.mode='walk';B.air=0;vel.y=0;rig.position.y+=Math.min(gy-feet,dt*4.2);const sp=inp.run?3.4:2.0;vel.x+=(wx*sp-vel.x)*Math.min(1,dt*10);vel.z+=(wz*sp-vel.z)*Math.min(1,dt*10);if(inp.jump){vel.y=4.3;B.onGround=false;B.fallFrom=head.y;rig.position.y+=.09;snd.step()}
   stepD+=Math.hypot(vel.x,vel.z)*dt;if(stepD>.85){stepD=0;snd.step();touch(_a.set(head.x,gy,head.z))}}
  else{if(B.onGround){B.onGround=false;B.fallFrom=head.y}B.air+=dt;
   if(B.wings&&(B.mode==='wing'||vel.y<-4||inp.jump&&B.air>.12)){if(B.mode!=='wing'){B.mode='wing';snd.wings()}cam.getWorldDirection(_b);const dive=clamp(-_b.y*1.1,-.25,1);if(X){const r=clamp((hands.left.pos.y-hands.right.pos.y)*2.2,-1,1);if(Math.abs(r)>.12)B.turn(-(r-Math.sign(r)*.12)*dt*.85)}const sp=12+12*Math.max(0,dive);_b.y=0;_b.normalize();_a.set(_b.x*sp,-2.9-13*Math.max(0,dive)+1.6*Math.max(0,-dive),_b.z*sp);if(B.settle){_a.x*=.35;_a.z*=.35;_a.y=-5.5;vel.x*=1-dt*1.5;vel.z*=1-dt*1.5}{const ox=head.x-35,oz=head.z+60,od=Math.hypot(ox,oz);if(od>260){const k=Math.min(1.25,(od-260)/110)*sp;_a.x-=ox/od*k;_a.z-=oz/od*k}}if(B.lift)_a.y=Math.max(_a.y,0)+6;if(inp.jump)B.flap=1;if(B.flap>0){B.flap-=dt*1.1;_a.y=Math.max(_a.y,-2)+15*B.flap}if(B.boost>0){B.boost-=dt*.7;_a.x*=1+.5*B.boost;_a.z*=1+.5*B.boost;_a.y+=4*B.boost}vel.lerp(_a,1-Math.exp(-dt*1.5))}
   else{B.mode='fall';vel.y-=9.8*.92*dt;vel.y=Math.max(vel.y,-42);vel.x+=(wx*2.2-vel.x)*dt*.6;vel.z+=(wz*2.2-vel.z)*dt*.6}}
  const n=Math.max(1,Math.ceil(vel.length()*dt/.2));for(let i=0;i<n;i++){rig.position.addScaledVector(vel,dt/n);B.refresh();if(B.mode!=='walk'){const g=world.floor(head.x,head.y-.15,head.z,B.eye+.2);if(g!=null&&rig.position.y<g&&vel.y<0){rig.position.y=Math.max(rig.position.y,g-.35);B.refresh();break}}}
  let hit=push(.24,0);hit=push(.24,-.55)||hit;if(B.eye>1.2)hit=push(.2,-.95)||hit;if(hit){const s=world.grad(head,_c);const k=vel.dot(s);if(k<0)vel.addScaledVector(s,-k*.8)}B.refresh()};
 return B}
