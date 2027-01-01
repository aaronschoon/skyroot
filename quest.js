// What there is to do once you can climb: a satchel, a list of tasks across the lands, and the way down to the ground beneath the Root.
import * as T from 'three';
import {U} from './gfx.js?v=9';
import {SAY,NAMES} from './lines.js?v=9';
import {CP} from './story.js?v=9';
import {QSAY,QNAMES,ITEMS,TASKS} from './quest/lines.js?v=1';
import {V,clamp,ss,thing,satchel,portraits,board} from './quest/kit.js?v=1';
import {buildBook} from './quest/book.js?v=1';
import {buildSites} from './quest/sites.js?v=1';
import {buildDeep} from './quest/deep.js?v=1';
// ---------- what is remembered. Anything missing or broken in an old save becomes a fresh start for that part only
export const KEY='skyQuest',VER=1,NEED=['lamp','silk','glass','knife','seal','ribbon'],HEARD=['seren','tam','elowen','rhosyn','bram'],LANDS=['frost','jungle','desert','blight'];
export const fresh=()=>({v:VER,got:{},n:{f:0,j:0,d:0,b:0},heard:{},been:{},track:null,opened:false,woke:false,done:false,told:false});
export const mend=o=>{const s=fresh();if(!o||typeof o!=='object'||Array.isArray(o))return s;const ob=x=>x&&typeof x==='object'?x:{};
 for(const k of NEED)if(ob(o.got)[k])s.got[k]=1;for(const k of HEARD)if(ob(o.heard)[k])s.heard[k]=1;for(const k of[...LANDS,'gate'])if(ob(o.been)[k])s.been[k]=1;
 for(const k of['f','j','d','b']){const x=+ob(o.n)[k];s.n[k]=Number.isFinite(x)?clamp(Math.floor(x),0,3):0}
 if(TASKS.some(t=>t.id===o.track))s.track=o.track;for(const k of['opened','woke','done','told'])s[k]=o[k]===true;
 // what follows from what, so that no half-written save can leave you with nothing to do
 if(s.done){for(const k of NEED)s.got[k]=1;s.opened=true}if(NEED.some(k=>s.got[k]))s.heard.seren=1;if(s.opened)s.been.gate=1;
 for(const[k,i]of[['f','lamp'],['j','silk'],['d','glass']])if(!s.got[i])s.n[k]=Math.min(2,s.n[k]);return s};
export const read=()=>{let raw=null;try{raw=localStorage[KEY]}catch{}if(raw==null)return fresh();let o=null;try{o=JSON.parse(raw)}catch{}if(!o||+o.v>VER)try{localStorage[KEY+'Old']=raw}catch{}return mend(o)};
// the order to send somebody in: everyone in the meadow first, then the lands as they lie
const ORDER=[['warden',0],['frost',0],['frost',1],['truth',0],['truth',1],['jungle',0],['desert',0],['blight',0],['jungle',1],['desert',1],['blight',1],['below',0],['below',1],['below',2]],BY=Object.fromEntries(TASKS.map(t=>[t.id,t]));
const LN={frost:'The Frost',jungle:'The Jungle',desert:'The Desert',blight:'The Blight'};
export function buildQuest({scene,cam,rig,ren,body,world,snd,pulse,story,tale,flight,land,shade,open,sky,toast,veil,xr,hd,wg}){
 let S=read();const Q={get S(){return S},down:false,going:false,busy:false,sub:'',scene:null},_a=V(),_b=V(),_c=V(),d=V();
 Q.eye=()=>body.head;const save=()=>{try{localStorage[KEY]=JSON.stringify(S)}catch{}};Q.save=save;
 // ---------- voices: these lines live in their own folder, and hearing one is how things are given
 Object.assign(SAY,QSAY);Object.assign(NAMES,QNAMES);SAY.xz1={...SAY.ze1,w:'oswin_'};const talk=snd.talk;
 snd.talk=(id,at)=>{heard(id);return talk(QSAY[id]?'../quest/voice/'+id:id==='xz1'?'ze1':id,at)};
 const note=(a,b='',s=6)=>{toast(a,b,s);Q.noteAt=U.t.value+s+.5};Q.note=note;
 const gain=(n,at)=>{if(S.got[n])return;S.got[n]=1;save();pulse('left',.5,120);pulse('right',.5,120);snd.bloom?.();note(ITEMS[n].n,'In your satchel',5);if(at)flyIn(n,at);book.dirty()};Q.gain=gain;
 const gives={xa3:()=>{if(S.heard.seren)return;S.heard.seren=1;note('The satchel is yours',xr()?'It hangs at your hip. Reach down and squeeze':'Press I to open it',7)},xb2:()=>S.heard.tam=1,xc2:()=>S.heard.elowen=1,xd4:()=>S.heard.rhosyn=1,xe2:()=>S.heard.bram=1,xf5:()=>gain('seal'),xf6:()=>gain('seal'),xg1:()=>gain('ribbon'),xt1:()=>{S.told=true}};
 const heard=id=>{if(gives[id]){gives[id]();save()}};
 // ---------- where things stand
 Q.isOpen=t=>t.id==='warden'||!!S.heard.seren&&(t.id!=='below'||NEED.every(k=>S.got[k]));
 Q.stepDone=(t,i)=>!!({warden:[S.heard.seren],frost:[S.heard.tam||S.got.lamp,S.got.lamp],truth:[S.got.seal,S.got.ribbon],jungle:[S.heard.elowen||S.got.silk,S.got.silk],desert:[S.heard.rhosyn||S.got.glass,S.got.glass],blight:[S.heard.bram||S.got.knife,S.got.knife],below:[S.opened,S.done,S.told]})[t.id][i];
 const stepDone=Q.stepDone,isOpen=Q.isOpen,allDone=Q.allDone=t=>t.s.every((_,i)=>stepDone(t,i));
 // the next thing to do: in the task you picked, or else in the order that saves your legs
 Q.next=()=>{const tr=S.track&&BY[S.track];if(tr&&isOpen(tr)&&!allDone(tr)){const i=tr.s.findIndex((_,i)=>!stepDone(tr,i));return{t:tr,i,w:tr.s[i][0],say:tr.s[i][1]}}for(const[id,i]of ORDER){const t=BY[id];if(isOpen(t)&&!stepDone(t,i))return{t,i,w:t.s[i][0],say:t.s[i][1]}}return null};
 Q.line=()=>{const n=Q.next();return n?n.say:'The light is back. Walk, swim, swing and look around.'};
 // for others: a line about arms in the satchel, and word of every step and task as it is finished, once each
 Q.gearLine=()=>'';const cbs=[];Q.onStep=f=>{cbs.push(f);return()=>cbs.splice(cbs.indexOf(f),1)};let was=null;const steps=()=>{const now=TASKS.map(t=>t.s.map((_,i)=>stepDone(t,i)));if(was)TASKS.forEach((t,a)=>{const end=now[a].every(Boolean),old=was[a].every(Boolean);const fresh_=t.s.map((_,i)=>i).filter(i=>now[a][i]&&!was[a][i]);for(const i of fresh_)for(const f of cbs)try{f({task:t.id,name:t.n,step:i,finished:end&&!old&&i===fresh_.at(-1)})}catch(e){console.error(e)}});was=now};
 // ---------- a strange low bell, for stones that sing
 const tone=Q.tone=(f,l,v)=>{const ac=snd.ac;if(!ac)return;const t=ac.currentTime;for(const[m,a]of[[1,1],[2.003,.35],[2.97,.16],[.5,.4]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*a,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+l/(.6+m*.4));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l+.1)}};
 // she speaks from just behind your shoulder
 let wEnd=0;const whisper=Q.whisper=(id,wait=2.6)=>{Q.wq=[id,U.t.value+wait]};const sayIt=id=>{const n=SAY[id];wEnd=U.t.value+1.6+n.t.length*.07;Q.sub=NAMES.queen+': '+n.t;snd.talk(id,()=>{const y=body.yaw();return _c.set(body.head.x+Math.sin(y)*.9+Math.cos(y)*.5,body.head.y+.1,body.head.z+Math.cos(y)*.9-Math.sin(y)*.5)}).then(v=>{if(v)wEnd=U.t.value+v.d+.3})};
 // ---------- something goes into the satchel
 const fl=[];const flyIn=(n,at)=>{const m=thing(n);m.position.copy(at);m.scale.setScalar(.01);(Q.down?Q.scene:scene).add(m);fl.push({m,t:0,at:at.clone()})};
 // ---------- the satchel and its book
 const bag=satchel();bag.visible=false;rig.add(bag);let by=0,bagHot=0;const book=board({w:.66,h:.47,body,cam,xr,pulse,snd});scene.add(book.m);Q.book=book;const B_=buildBook({Q,book,NEED,LANDS,LN});
 Q.show=(on,t)=>{if(t){B_.tab(t);book.dirty()}if(on===book.on)return;if(on){const y=body.yaw();body.refresh();_a.set(body.head.x-Math.sin(y)*.66,body.head.y-.13,body.head.z-Math.cos(y)*.66);const s=Q.down?Q.scene:scene;if(book.m.parent!==s)s.add(book.m);book.place(_a,body.head);toast('','',0)}book.show(on);snd.card?.(on?0:1)};
 Q.press=h=>{if(h.shut)Q.show(false);else if(h.tab)B_.tab(h.tab);else if(h.item)B_.pick(h.item);else if(h.task){S.track=S.track===h.task?null:h.task;save();Q.nk=null}else if(h.go)Q.travel(h.go)};
 // ---------- the places, and what waits there
 const X_=buildSites({Q,scene,land,world,shade,snd,xr,NEED,note,save,gain,whisper,tone,pulse}),sites=Q.sites=X_.sites;
 // ---------- waking beside another blossom
 let tv=0,to=null;Q.travel=n=>{if(tv||Q.down||Q.going)return;let p,y=0;if(n==='meadow'){p=CP[2].v;y=CP[2].yaw}else if(n==='gate'){p=Q.gate.at;y=Q.gate.yaw}else{const c=X_.near(n,n==='frost'?.93:.04),s=n==='frost'?-1:1;p=c.p;y=Math.atan2(-c.dx*s,-c.dz*s)}to={p:p.clone().add(V(0,.1,0)),y};tv=.01;Q.show(false)};
 const travel=dt=>{if(!tv)return;const a=tv;tv+=dt;veil(clamp(tv<.8?tv/.6:1-(tv-1)/.9,0,1));if(a<.8&&tv>=.8){body.place(to.p,to.y);if(!xr())story.pcYaw=to.y;story.safe=to.p.clone();snd.bloom?.()}if(tv>2){tv=0;veil(0)}};
 // ---------- who has something to say
 const AFTER={tam:'xt2',oswin_:'xt3',elowen:'xt4',bram:'xt5',rhosyn:'xt6'},said={};
 const line=Q.want=w=>{const h=S.heard,g=S.got;if(w==='seren')return!h.seren?'xa1':g.seal&&!g.ribbon?'xg1':S.done&&!S.told?'xt1':null;if(S.done)return AFTER[w]&&!said[w]?AFTER[w]:null;if(!h.seren)return null;return({tam:!h.tam&&!g.lamp&&'xb1',elowen:!h.elowen&&!g.silk&&'xc1',rhosyn:!h.rhosyn&&!g.glass&&'xd1',bram:!h.bram&&!g.knife&&'xe1',oswin_:!g.seal&&'xf1'})[w]||null};
 tale.vil.push({w:'oswin_',first:'xz1',v:{n:'oswin_',first:'xz1',at:[-.95,8],pose:'back',look:{base:'oswin'}},done:true,p:null,at:null,t:0,mine:true});for(let i=tale.S.length-1;i>=0;i--)if(tale.S[i].cp===10&&tale.S[i].w==='oswin')tale.S.splice(i,1);
 for(const s of tale.vil)s.first0=s.first;let st=0;
 const hear=()=>{for(const s of tale.vil){const w=line(s.w);if(w){if(s.first!==w){s.first=w;s.done=false;s.again=0}else if(s.done){if(AFTER[s.w]===w)said[s.w]=1;s.done=false;s.again=U.t.value+5}}else if(s.first!==s.first0){s.first=s.first0;s.done=!!s.mine&&!tale.met();s.again=U.t.value+25}else if(s.mine&&!tale.met())s.done=true}};
 // ---------- the guide: a small light that goes ahead of you, along the way that can be walked
 const W_=land.walk.map(p=>V(...p)),idx=p=>{let b=0,q=1e18;for(let i=0;i<W_.length;i++){const e=(W_[i].x-p.x)**2+(W_[i].z-p.z)**2;if(e<q){q=e;b=i}}return[b,Math.sqrt(q)]};
 Q.target=()=>{const n=Q.next();if(!n)return null;const w=n.w;if(w.length>1){const s=tale.vil.find(s=>s.w===w);return(s?.p?.g.visible?s.p.g.position:s?.at||CP[2].v).clone().add(V(0,2.0,0))}if(w==='g'||w==='u')return Q.gate.p.clone();const c=sites.filter(s=>s.id[0]===w&&s.on());if(!c.length)return null;if(w==='d')return(c.find(s=>s.id==='d'+S.n.d)||c[0]).p.clone().add(V(0,.3,0));let b=null,q=1e18;for(const s of c){const e=s.p.distanceToSquared(body.head);if(e<q){q=e;b=s}}return b.p.clone().add(V(0,.35,0))};
 Q.goal=()=>{if(Q.down||!story.wander||body.seat||body.mode==='wing'||tale.picking)return null;const g=Q.tg;if(!g)return null;const h=body.head;if(Math.hypot(g.x-h.x,g.z-h.z)<22)return g;const[a,da]=idx(h),[b]=idx(g);if(da>26)return W_[a].clone().add(V(0,1.7,0));if(a===b)return g;const s=Math.sign(b-a);let i=a;while(i!==b&&W_[i].distanceTo(W_[a])<7.5)i+=s;return W_[i].clone().add(V(0,1.55,0))};
 // ---------- hands on things
 let P=null,fireWas=false,hintT=0;
 const handle=(dt,inp,clicked)=>{const h=body.head,X=xr();let hot=null,side=null,bd=9;for(const s of sites){const q=s.p.distanceTo(h);s.near=q<60;if(!s.near||!S.heard.seren||!s.on()||book.on||tale.picking||body.mode!=='walk')continue;if(X){if(q<1.7)Q.busy=true;for(const k of['left','right']){const H=inp.hands[k];if(!H)continue;const e=H.pos.distanceTo(s.p);if(e<(P&&P.s===s&&P.side===k?1.1:s.r||.30)&&e<bd){bd=e;hot=s;side=k}}}else if(q<2.35){const a=d.subVectors(s.p,h).normalize().angleTo(cam.getWorldDirection(_a));if(a<.36&&a<bd){bd=a;hot=s}}}
  const H=side&&inp.hands[side],g=X?!!H?.grip:!!inp.fire,now=U.t.value;if(hot&&!X)Q.busy=true;
  if(hot&&now>hintT&&!(Q.noteAt>now)){toast('',hot.hint(),1.2);hintT=now+.8}
  if(!hot)P=null;else if(P?.s!==hot)P={s:hot,side,k:0,n:0,st:null};
  if(P){const s=P.s;if(now<(s.cool||0)){}
   else if(s.kind==='touch'){const hit=X?bd<(s.r||.3)*.8:clicked||g&&!fireWas;if(hit&&!P.hit){P.hit=true;s.cool=now+1;if(X)pulse(side,.6,80);s.done()}else if(!hit)P.hit=false}
   else if(s.kind==='warm'){if(g||X&&s.land==='frost'){P.k+=dt/s.need;if(X)pulse(side,.1+.35*P.k,18);if(P.k>=1){P=null;s.cool=now+1.5;s.done()}}else P.k=Math.max(0,P.k-dt)}
   else if(s.kind==='draw'){if(!g){P.k=Math.max(0,P.k-dt*2);P.st=P.to=null}else{if(X){if(!P.st){P.st=H.pos.clone();P.last=H.pos.clone();P.v=0}P.v+=(H.pos.distanceTo(P.last)/Math.max(dt,.004)-P.v)*Math.min(1,dt*8);P.last.copy(H.pos);P.k=clamp(H.pos.distanceTo(P.st)/.34,0,1);P.to=H.pos.clone()}else{P.k+=dt/2.6;P.to=hd.right.position.clone()}
     if(X&&P.v>1.3){pulse(side,1,90);snd.crack?.(s.p,.4);note('It snapped','Slowly. Ask it nicely',3);s.cool=now+.8;P=null}else{if(X)pulse(side,.06+.15*P.k,14);if(P.k>=1){P=null;s.done()}}}}
   else if(s.kind==='pull'){if(!g){P.st=null;P.took=false;P.k=Math.max(0,P.k-dt*4)}else{if(X){if(!P.st)P.st=H.pos.clone();P.k=clamp((H.pos.y-P.st.y)/.20,0,1);pulse(side,.15+.5*P.k,20)}else P.k+=dt/.75;if(P.k>=1&&!P.took){P.took=true;P.n++;snd.creak?.(s.p,.9);snd.beat?.(.6);pulse(side||'right',1,120);if(P.n>=s.need){P=null;s.done()}else note(P.n===1?'It shifts':'Again','',1.4)}}}}
  for(const s of sites)if(s.near)s.show(P?.s===s?(s.kind==='pull'?P.n+(P.took?0:Math.min(1,P.k)):P.k):0,P?.s===s?P.to:null);fireWas=g};
 Q.wants=()=>book.on||!!Q.deep?.picking||!!P;
 // ---------- the bag at the hip: squeeze it to open. On a desk, the I key
 let keyI=false,bagWas={};
 const hip=Q.hip=(dt,inp,keys)=>{const X=xr(),y=body.yaw()-rig.rotation.y;let q=y-by;q-=Math.round(q/6.28319)*6.28319;if(Math.abs(q)>.5)by+=(q-Math.sign(q)*.5)*Math.min(1,dt*5);rig.worldToLocal(_a.copy(body.head));bag.visible=!!S.heard.seren&&!body.seat;const hh=Math.max(.5,_a.y*.56);bag.position.set(_a.x+Math.cos(by)*.25,hh,_a.z-Math.sin(by)*.25);bag.rotation.set(0,by+Math.PI/2,0);bagHot=0;
  if(X&&S.heard.seren){bag.getWorldPosition(_b);for(const k of['left','right']){const H=inp.hands[k],n=!!H&&H.pos.distanceTo(_b)<.20,g=!!H?.grip;if(n&&!bagWas['n'+k])pulse(k,.25,25);bagWas['n'+k]=n;if(n)bagHot=1;if(n&&g&&!bagWas[k]&&!body.hands[k].hold){pulse(k,.6,60);Q.show(!book.on)}bagWas[k]=g}if(bagHot)Q.busy=true}
  bag.material.uniforms.k.value=bagHot?2.2:1;if(keys?.KeyI){if(!keyI){keyI=true;Q.show(!book.on)}}else keyI=false;if(book.on&&book.m.position.distanceTo(body.head)>1.7)Q.show(false);
  for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.t+=dt;const e=ss(1.7,2.5,f.t);bag.getWorldPosition(_b);f.m.position.copy(f.at);f.m.position.y+=.25*ss(0,1,f.t);f.m.position.lerp(_b,e);f.m.rotation.y+=dt*1.4;f.m.scale.setScalar(Math.max(.01,1.5*ss(0,.4,f.t)*(1-.85*e)));if(f.t>2.6){f.m.removeFromParent();fl.splice(i,1)}}};
 // ---------- every frame, above
 Q.update=(dt,inp,clicked,keys)=>{const now=U.t.value;Q.busy=false;travel(dt);if(!(story.wander&&story.on)){if(book.on)Q.show(false);book.update(dt,inp);bag.visible=false;return}
  if((st-=dt)<0){st=.4;hear();Q.tg=Q.target();const z=land.zone;if(z&&land.k>.5&&!S.been[z]&&S.heard.seren){S.been[z]=1;save();note(LN[z],'You can come back here from your satchel',5)}if(z==='blight'&&land.k>.5&&NEED.every(k=>S.got[k]))open.load?.()}
  // say what is next, whenever it changes and nobody is talking
  steps();const n=Q.next(),k=n?n.t.id+n.i:'-';if(k!==Q.nk&&!story.talking&&now>(Q.noteAt||0)&&now>wEnd&&!Q.wq&&!Q.going){if(n)note(n.t.n,n.say,7);Q.nk=k}
  draw_(dt);handle(dt,inp,clicked);hip(dt,inp,keys);if(book.on)Q.busy=true;const h=book.update(dt,inp,clicked,keys);if(h)Q.press(h);
  if(Q.wq&&now>Q.wq[1]&&!story.talking){sayIt(Q.wq[0]);Q.wq=null}if(Q.sub&&now>wEnd)Q.sub='';if(Q.sub&&!story.tsub)story.tsub=Q.sub;
  X_.update(dt);Q.deep?.above(dt)};
 // ---------- the way down, and back
 Q.descend=wait=>{if(Q.going||Q.down)return;Q.going=true;Q.deep.enter(wait)};
 Q.deep=buildDeep({Q,scene,cam,rig,ren,body,world,snd,pulse,story,open,sky,toast,note,veil,xr,hd,wg,save,book,CP});
 Q.under=(dt,inp,clicked,keys)=>Q.deep.update(dt,inp,clicked,keys);Q.leave=()=>{if(Q.down)Q.deep.leave()};
 // play() calls this: whatever was going on below is over
 Q.reset=()=>{Q.leave();Q.deep.stop();Q.going=false;tv=0;P=null;Q.wq=null;Q.sub='';Q.nk=null;Q.noteAt=U.t.value+(S.heard.seren?5:8);if(book.on)Q.show(false)};
 // the dragon does not come underground
 const fc=flight.call;flight.call=(...a)=>Q.down||Q.going?null:fc(...a);
 Q.bookOn=()=>book.on;
 // stopped half way down: the way back is the gate
 {const l=Q.line;Q.line=()=>S.opened&&!S.done&&!Q.down?'The gate is open. Go back down when you are ready.':l()}
 // a save put back by hand, for the tests
 Q.reload=()=>{S=read();was=null;for(const k in said)delete said[k];Q.nk=null;X_.dress();book.dirty()};
 // the pictures in the satchel. Not before play begins: until the first shadow is drawn the chip refuses anything that looks for one
 let pt=0;const draw_=dt=>{if(pt<1.5&&(pt+=dt)>=1.5)portraits(ren,Object.keys(ITEMS)).then(p=>{Object.assign(B_.pics,p);book.dirty()}).catch(e=>console.warn(e))};
 return Q}
