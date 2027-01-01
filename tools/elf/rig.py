"""Gives a slimmed figure bones, skin weights, shade and a face that can talk.  python rig.py <in folder> <out folder> [name...]"""
import sys,json,os,numpy as np
IN,OUT=sys.argv[1:3];ONLY=sys.argv[3:]
# joints were read off measuring sheets; 'at' is what the straightening step took away
W=dict(
dawn=dict(at=(0,.25),hip=[-.08,1.0,.25],sp1=[-.09,1.1,.25],sp2=[-.09,1.2,.25],chest=[-.08,1.33,.25],neck=[-.055,1.485,.24],head=[-.05,1.56,.25],shoL=[.14,1.40,.32],elbL=[.21,1.18,.32],wriL=[.25,.96,.39],endL=[.24,.82,.40],shoR=[-.26,1.40,.17],elbR=[-.23,1.19,.08],wriR=[-.33,.97,.09],endR=[-.344,.83,.10],eyes=[[-.074,1.634],[-.018,1.634]],lid=.0062,mouth=[-.047,1.580,.0165],abs=1,fill=1),
priest=dict(at=(0,.03),hip=[0,1.02,.03],sp1=[0,1.14,.04],sp2=[0,1.26,.04],chest=[0,1.42,.02],neck=[0,1.59,.02],head=[0,1.68,.05],shoL=[.22,1.47,.0],elbL=[.27,1.20,.0],wriL=[.325,.96,.06],endL=[.30,.80,.08],shoR=[-.22,1.47,.0],elbR=[-.27,1.20,.0],wriR=[-.325,.96,.06],endR=[-.30,.80,.08],
 thiL=[.10,.93,.02],kneL=[.19,.48,.02],ankL=[.20,.10,.0],toeL=[.24,.03,.17],thiR=[-.10,.93,.02],kneR=[-.18,.48,.02],ankR=[-.20,.10,.0],toeR=[-.23,.03,.17],eyes=[[-.033,1.79],[.033,1.79]],lid=.006,mouth=[0,1.70,.02]),
villager=dict(at=(.03,-.03),hip=[.03,.90,-.04],sp1=[.04,1.0,-.04],sp2=[.05,1.1,-.05],chest=[.05,1.24,-.06],neck=[.03,1.42,-.03],head=[.02,1.49,.0],shoL=[.23,1.30,-.06],elbL=[.28,1.01,.07],wriL=[.19,.82,.22],endL=[.17,.73,.23],shoR=[-.13,1.33,-.07],elbR=[-.22,1.04,-.07],wriR=[-.28,1.12,-.02],endR=[-.34,1.12,.0],
 thiL=[.12,.82,-.03],kneL=[.17,.42,.05],ankL=[.18,.11,.03],toeL=[.18,.03,.2],thiR=[-.07,.82,-.05],kneR=[-.12,.42,-.11],ankR=[-.05,.11,-.15],toeR=[-.2,.03,-.05],eyes=[[-.054,1.579],[.012,1.579]],lid=.0062,mouth=[-.014,1.504,.028],abs=1,propR=[[-.33,1.44,0],[-.31,.02,0]]),
queen=dict(at=(0,.08),hip=[0,1.137,.105],sp1=[0,1.232,.11],sp2=[0,1.327,.115],chest=[0,1.44,.12],neck=[0,1.611,.10],head=[0,1.682,.105],shoL=[0.17, 1.573, 0.085],shoR=[-0.17, 1.573, 0.085],elbL=[0.237, 1.327, 0.095],elbR=[-0.237, 1.327, 0.095],wriL=[0.327, 1.08, 0.145],wriR=[-0.327, 1.08, 0.145],endL=[0.345, 0.93, 0.16],endR=[-0.345, 0.93, 0.16],thiL=[0.104, 1.07, 0.08],thiR=[-0.104, 1.07, 0.08],kneL=[0.123, 0.645, 0.065],kneR=[-0.123, 0.645, 0.065],ankL=[0.128, 0.235, 0.055],ankR=[-0.128, 0.235, 0.055],toeL=[0.128, 0.035, 0.155],toeR=[-0.128, 0.035, 0.155],eyes=[[-.0315,1.7705],[.0315,1.7705]],lid=.006,mouth=[0,1.7135,.020],
 wing=[[.10,1.545,-.03],[.31,1.535,-.06],[.34,1.87,.04],[.70,1.47,-.12],[.72,1.14,-.13],[.55,.55,-.09]]),
sorrel=dict(at=(0,.02),hip=[0,1.0,.04],sp1=[0,1.1,.05],sp2=[0,1.2,.06],chest=[0,1.33,.05],neck=[0,1.46,.01],head=[0,1.53,.04],shoL=[.15,1.4,-.02],elbL=[.235,1.12,-.02],wriL=[.325,.88,.02],endL=[.32,.75,.05],shoR=[-.155,1.4,-.02],elbR=[-.235,1.12,-.02],wriR=[-.325,.88,.02],endR=[-.31,.75,.05],
 thiL=[.1,.93,.04],kneL=[.15,.5,.03],ankL=[.2,.1,-.01],toeL=[.21,.03,.14],thiR=[-.1,.93,.04],kneR=[-.16,.5,.03],ankR=[-.21,.1,-.01],toeR=[-.23,.03,.14],eyes=[[-.036,1.601],[.037,1.601]],lid=.008,mouth=[0,1.5315,.027]),
isaure=dict(at=(.17,.19),hip=[.18,1.0,.2],sp1=[.175,1.1,.2],sp2=[.175,1.2,.2],chest=[.18,1.33,.19],neck=[.16,1.48,.17],head=[.145,1.56,.17],shoR=[0,1.4,.15],elbR=[-.02,1.12,.2],wriR=[.03,.92,.38],endR=[.07,.8,.4],shoL=[.33,1.4,.12],elbL=[.40,1.12,.1],wriL=[.385,.92,.2],endL=[.38,.78,.22],eyes=[[-.061,1.656],[.009,1.656]],lid=.0075,mouth=[-.0245,1.588,.026],abs=1,fill=1),
mirel=dict(at=(.06,-.14),hip=[.05,1.0,-.13],sp1=[.055,1.1,-.1],sp2=[.06,1.2,-.1],chest=[.065,1.33,-.11],neck=[.075,1.49,-.14],head=[.09,1.555,-.13],shoL=[.215,1.42,-.15],elbL=[.345,1.17,-.16],wriL=[.45,.94,-.14],endL=[.52,.76,-.12],shoR=[-.1,1.42,-.15],elbR=[-.21,1.17,-.16],wriR=[-.29,.93,-.17],endR=[-.28,.84,-.2],
 thiL=[.13,.95,-.13],kneL=[.25,.5,-.17],ankL=[.32,.13,-.2],toeL=[.37,.03,-.1],thiR=[-.02,.95,-.13],kneR=[-.11,.5,-.1],ankR=[-.17,.13,-.15],toeR=[-.23,.03,-.03],eyes=[[-.0145,1.621],[.053,1.621]],lid=.0065,mouth=[.018,1.558,.018],abs=1,propR=[[-.24,1.03,-.3],[-.53,.09,.37]]),
bryn=dict(at=(0,-.04),hip=[0,.97,-.04],sp1=[-.005,1.08,-.02],sp2=[-.005,1.2,-.02],chest=[-.005,1.32,-.03],neck=[-.01,1.45,-.05],head=[-.01,1.535,-.03],shoL=[.165,1.385,-.06],elbL=[.225,1.12,-.06],wriL=[.255,.90,.02],endL=[.25,.78,.05],shoR=[-.175,1.385,-.06],elbR=[-.235,1.12,-.06],wriR=[-.265,.90,.02],endR=[-.235,.76,-.05],
 thiL=[.095,.92,-.05],kneL=[.115,.54,-.05],ankL=[.15,.11,-.1],toeL=[.17,.02,.02],thiR=[-.085,.92,-.03],kneR=[-.06,.54,.1],ankR=[-.04,.11,.05],toeR=[-.08,.02,.18],eyes=[[-.0435,1.6065],[.019,1.607]],lid=.0065,mouth=[-.0145,1.541,.024],abs=1),
oswin=dict(at=(-.09,.14),hip=[-.1,1.02,.15],sp1=[-.1,1.1,.15],sp2=[-.1,1.2,.15],chest=[-.1,1.33,.14],neck=[-.08,1.47,.14],head=[-.06,1.55,.17],shoL=[.13,1.38,.12],elbL=[.23,1.2,.25],wriL=[.31,1.22,.47],endL=[.39,1.27,.53],shoR=[-.3,1.36,.12],elbR=[-.40,1.19,.2],wriR=[-.51,1.2,.23],endR=[-.57,1.21,.25],eyes=[[-.004,1.628],[.0645,1.628]],lid=.007,mouth=[.036,1.561,.021],abs=1,fill=1,propR=[[-.585,1.8,.24],[-.44,.05,.3]],propL=[[.28,1.33,.5],[.52,1.42,.6]]))
CHAIN=[('base',None),('hip','base'),('sp1','hip'),('sp2','sp1'),('chest','sp2'),('neck','chest'),('head','neck')]+[q for s in'LR' for q in[('cla'+s,'chest'),('sho'+s,'cla'+s),('elb'+s,'sho'+s),('wri'+s,'elb'+s)]]+[q for s in'LR' for q in[('thi'+s,'hip'),('kne'+s,'thi'+s),('ank'+s,'kne'+s)]]+[('winL','chest'),('winR','chest')]
C=.014
def cells(P,lo,n):return np.ravel_multi_index(np.clip(((P-lo)/C).astype(int),0,np.array(n)-1).T,n)
def line(a,b,w=0):
    a=np.array(a,float);b=np.array(b,float);t=np.linspace(0,1,max(2,int(np.linalg.norm(b-a)/C*2)))[:,None];L=a+(b-a)*t
    if w:L=np.vstack([L+[x,0,z] for x in np.linspace(-w,w,9) for z in np.linspace(-w*.45,w*.45,5)])
    return L
def build(n):
    d=dict(W[n]);b=open(f'{IN}/{n}-raw.webp','rb').read();v,f=np.frombuffer(b,'<u4',2);o=8
    P=np.frombuffer(b,'<f4',v*3,o).reshape(-1,3).astype(float);o+=v*12;U=np.frombuffer(b,'<f4',v*2,o).reshape(-1,2);o+=v*8;I=np.frombuffer(b,'<u4',v,o).astype(int);o+=v*4;F=np.frombuffer(b,'<u4',f*3,o).reshape(-1,3).astype(int)
    at=np.array([d['at'][0],0,d['at'][1]]);legs='thiL' in d
    for k,x in d.items():
        if k[:3] in('hip','sp1','sp2','che','nec','hea','sho','elb','wri','end','thi','kne','ank','toe'):d[k]=np.array(x)-at
        if k[:4]=='prop':d[k]=np.array(x)-at
    np_=I.max()+1;X=np.zeros((np_,3));X[I]=P;FI=I[F]
    # points all over the surface
    S=[X];T=X[FI]
    e=np.maximum.reduce([np.linalg.norm(T[:,i]-T[:,(i+1)%3],axis=1) for i in range(3)])
    for k in range(1,9):
        q=T[e>C*.9*k];m=k+1
        for i in range(m+1):
            for j in range(m+1-i):S.append((q[:,0]*i+q[:,1]*j+q[:,2]*(m-i-j))/m)
    S=np.vstack(S);lo=X.min(0)-C*3;g=tuple(np.ceil((X.max(0)+C*3-lo)/C).astype(int));occ=np.zeros(g,bool);occ.flat[cells(S,lo,g)]=True
    out=np.zeros(g,bool);out[0]=out[-1]=out[:,0]=out[:,-1]=out[:,:,0]=out[:,:,-1]=True;out&=~occ;k=0
    while 1:
        a=out.copy();a[1:]|=out[:-1];a[:-1]|=out[1:];a[:,1:]|=out[:,:-1];a[:,:-1]|=out[:,1:];a[:,:,1:]|=out[:,:,:-1];a[:,:,:-1]|=out[:,:,1:];a&=~occ
        if (a==out).all():break
        out=a
    full=~out
    if d.get('fill'):
        # a hollow shell: count as inside whatever has cloth in front, behind and to both sides
        c=lambda a,x:np.maximum.accumulate(a,x);q=c(occ,0)&c(occ[::-1],0)[::-1]&c(occ,2)&c(occ[:,:,::-1],2)[:,:,::-1];full|=q
    ix=-np.ones(g,int);cc=np.argwhere(full);ix[tuple(cc.T)]=np.arange(len(cc))
    # joints slide to the middle of the limb, front to back
    for s in'LR':
        for k in('elb','wri','kne','ank'):
            if k+s in d:
                q=d[k+s];c=((q-lo)/C).astype(int);r=[]
                for dx in(-1,0,1):
                    z=np.where(full[c[0]+dx,c[1]])[0];z=z[abs(z-c[2])*C<.085];r+=list(z)
                if r and n not in('isaure','dawn','villager'):d[k+s]=np.array([q[0],q[1],lo[2]+(np.mean(r)+.5)*C])
        d['cla'+s]=d['chest']*.55+d['sho'+s]*.45+[0,.05,0]
    if 'wing' in d:
        for s,k in(('L',1),('R',-1)):d['path'+s]=[np.array(q)*[k,1,1]-at for q in d['wing']];d['win'+s]=d['path'+s][0]
    d['base']=np.array([0,0,0.]);B=[b for b,_ in CHAIN if b in d or b=='base'];par={b:p for b,p in CHAIN}
    src={'hip':line(d['hip']-[0,.05 if legs else .12,0],d['sp1'],.085),'sp1':line(d['sp1'],d['sp2'],.07),'sp2':line(d['sp2'],d['chest'],.07),'chest':line(d['chest'],d['neck']-[0,.05,0],.075),'neck':line(d['neck'],d['head'],.02),'head':line(d['head']+[0,.02,0],d['head']+[0,.16,0],.05)}
    for s in'LR':
        src['cla'+s]=line(d['cla'+s],d['sho'+s]);src['sho'+s]=line(d['sho'+s],d['elb'+s]);src['elb'+s]=line(d['elb'+s],d['wri'+s]);src['wri'+s]=line(d['wri'+s]*.8+d['end'+s]*.2,d['end'+s])
        if 'prop'+s in d:src['wri'+s]=np.vstack([src['wri'+s],line(*d['prop'+s])])
        if legs:src['thi'+s]=line(d['thi'+s]*.85+d['kne'+s]*.15,d['kne'+s]);src['kne'+s]=line(d['kne'+s],d['ank'+s]);src['ank'+s]=line(d['ank'+s],d['toe'+s])
    if 'wing' in d:
        for s in'LR':src['win'+s]=np.vstack([line(a,b_,.03) for a,b_ in zip(d['path'+s][1:-1],d['path'+s][2:])]+[line(d['path'+s][0]*.5+d['path'+s][1]*.5,d['path'+s][1])])
    if legs:src['base']=np.array([[0,-9,0.]])
    else:
        a=np.linspace(0,6.28,60);src['base']=np.vstack([np.stack([r*np.cos(a),a*0+y,r*np.sin(a)],1) for r in np.arange(.02,.62,.02) for y in(.02,.10,.20)])
    N=len(cc);D=np.full((N,len(B)),99.,'f4')
    for j,b_ in enumerate(B):
        q=((src[b_]-lo)/C).astype(int);k=((q>=0)&(q<np.array(g))).all(1);q=ix[tuple(q[k].T)];D[q[q>=0],j]=0
    nb=[(x,y,z) for x in(-1,0,1) for y in(-1,0,1) for z in(-1,0,1) if (x,y,z)!=(0,0,0)];NB=[]
    for o_ in nb:
        q=ix[tuple((cc+o_).T)];k=q>=0;NB.append((np.where(k)[0],q[k],np.linalg.norm(o_)*C))
    for it in range(260):
        D0=D.copy()
        for i,j,l in NB:
            r=D[j]+l;D[i]=np.minimum(D[i],r)
        if np.abs(D-D0).max()<1e-5:break
    pw=ix.flat[cells(X,lo,g)];pw=np.where(pw<0,0,pw);DX=D[pw];m=DX.min(1,keepdims=True);w=((m+.02)/(DX+.02))**4.;w[DX>90]=0;w/=w.sum(1,keepdims=True)
    # whatever hangs at the hips belongs to the hips, however close a hand comes to it
    body_=np.zeros(np_,bool);AB=[j for j,q in enumerate(B) if q[:3] in('sho','elb','wri')]
    if legs:
        # measured: how far out the gap between hip and arm lies at each height
        GY=[.70,.82,.88,.94,1.0,1.06,1.10,1.14];GX=dict(sorrel=([.25,.245,.238,.226,.205,.188,.166,.14],[.255,.252,.25,.238,.214,.190,.166,.14]),mirel=([.35,.32,.31,.30,.275,.24,.215,.18],[.28,.265,.26,.25,.233,.21,.19,.16]),bryn=([.19,.205,.208,.208,.196,.176,.156,.13],[.19,.206,.208,.206,.192,.174,.154,.13]),priest=([.25,.27,.27,.27,.265,.25,.235,.215],)*2,queen=([.24]*8,)*2,villager=([.08]*8,[.19,.2,.2,.19,.17,.16,.15,.14]))[n]
        x=X[:,0]-d['hip'][0];body_=(X[:,1]<1.14)&np.where(x>0,x<np.interp(X[:,1],GY,GX[0]),-x<np.interp(X[:,1],GY,GX[1]))
    def off(w):
        w=w.copy();q=w[body_];q[:,AB]=0;k=q.sum(1)<1e-6;q[k,B.index('hip')]=1;w[body_]=q/q.sum(1,keepdims=True);return w
    w=off(w)
    # let it flow along the surface
    E=np.vstack([FI[:,[0,1]],FI[:,[1,2]],FI[:,[2,0]]]);E=np.vstack([E,E[:,::-1]]);cnt=np.bincount(E[:,0],minlength=np_)[:,None]
    hard=np.zeros(np_)
    for s in'LR':
        if 'prop'+s in d:
            a,b2=d['prop'+s];t=np.clip(((X-a)@(b2-a))/((b2-a)@(b2-a)),0,1);r=np.linalg.norm(X-(a+(b2-a)*t[:,None]),axis=1);j=B.index('wri'+s);hard[(w[:,j]>.6)]=1
    for _ in range(5):
        a=np.stack([np.bincount(E[:,0],w[E[:,1],j],np_) for j in range(len(B))],1)/np.maximum(cnt,1);w=np.where(hard[:,None]>0,w,w*.4+a*.6)
    w=off(w)
    for s in'LR':
        if 'prop'+s in d:j=B.index('wri'+s);k=w[:,j]>.75;w[k]=0;w[k,j]=1
    # a talking head must not drag: everything in the face belongs to the head alone
    fe=np.mean(d['eyes'],0);k=(np.hypot(X[:,0]-fe[0],X[:,1]-fe[1]+.03)<.075)&(X[:,2]>d['head'][2]);j=B.index('head');w[k]=0;w[k,j]=1
    i4=np.argsort(-w,1)[:,:4];w4=np.take_along_axis(w,i4,1);w4/=w4.sum(1,keepdims=True);q=np.floor(w4*255).astype(int);q[:,0]+=255-q.sum(1)
    # normals, and how much sky each point sees
    a=np.cross(X[FI[:,1]]-X[FI[:,0]],X[FI[:,2]]-X[FI[:,0]]);NX=np.zeros_like(X)
    for k in range(3):np.add.at(NX,FI[:,k],a)
    NX/=np.maximum(np.linalg.norm(NX,axis=1,keepdims=True),1e-12);acc=np.zeros(np_);tot=np.zeros(np_);G=(1+5**.5)/2;c=.006;cy=np.vstack([S,X])
    for i in range(140):
        y=1-2*(i+.5)/140;r=(1-y*y)**.5;t=6.28318*i/G;dr=np.array([r*np.cos(t),y,r*np.sin(t)]);u=np.cross(dr,[.13,.97,.21]);u/=np.linalg.norm(u);vv=np.cross(dr,u)
        cell=lambda P:np.clip((np.floor((P@u+1.6)/c).astype(int)*800+np.floor((P@vv+2.3)/c).astype(int)),0,800*800-1)
        z=np.full(800*800,-9.);np.maximum.at(z,cell(cy),cy@dr);co=np.maximum(NX@dr,0)*(1 if y>-.2 else .45);Q=X+NX*.006;acc+=co*(Q@dr>z[cell(Q)]-.012);tot+=co
    ao=acc/np.maximum(tot,1e-6)
    for _ in range(2):ao=ao*.5+.5*np.bincount(E[:,0],ao[E[:,1]],np_)/np.maximum(cnt[:,0],1)
    # which way the picture runs across each eye, so the iris can slide
    eyes=[]
    for ex,ey in d['eyes']:
        ce=X[FI].mean(1);k=(np.hypot(ce[:,0]-ex,ce[:,1]-ey)<(.022 if n=='oswin' else .010))&(NX[FI].mean(1)[:,2]>.2)&(ce[:,2]>d['head'][2]);z=ce[k,2];k2=np.where(k)[0][z>z.max()-.02];A=[];R=[]
        for t in k2:
            p=P[F[t]];uv=U[F[t]];M=np.stack([p[1,:2]-p[0,:2],p[2,:2]-p[0,:2]]);ar=abs(np.linalg.det(M))
            if ar<1e-10:continue
            A.append(np.linalg.solve(M,np.stack([uv[1]-uv[0],uv[2]-uv[0]])).ravel());R.append(ar)
        A=np.array(A);R=np.array(R);J=np.median(A,0);sp=np.median(np.abs(A-J),0);eyes.append([ex,ey,float(z.max()),*map(float,J)]);print(n,'eye',len(k2),J.round(2),'spread',sp.round(2))
    mx,my,mw=d['mouth'];k=(np.hypot(X[:,0]-mx,X[:,1]-my)<(.02 if n=='oswin' else .008));mz=float(X[k,2].max())
    lidc=[.5,.4,.35]
    if os.path.exists(f'{IN}/{n}_c.webp'):
        from PIL import Image
        im=np.asarray(Image.open(f'{IN}/{n}_c.webp').convert('RGB'))/255.;S_=im.shape[0];r=[]
        for e in eyes:
            k=(np.hypot(P[:,0]-e[0],P[:,1]-e[1]+.0135)<.005)&(P[:,2]>e[2]-.02)
            for u in U[k]:r.append(im[int(min(u[1],.999)*S_),int(min(u[0],.999)*S_)])
        if r:lidc=[float(x) for x in np.median(r,0)]
        print(n,'lid colour',np.round(lidc,2),len(r))
    b=bytearray();H={'name':n,'bones':[[q,B.index(par[q]) if par[q] in B else -1,*[round(float(x),4) for x in d[q]]] for q in B],'eyes':eyes,'lid':d['lid'],'lidc':lidc,'mouth':[mx,my,mz,mw],'end':{s:[float(x) for x in d['end'+s]] for s in'LR'},'legs':legs,'h':float(X[:,1].max()),'n':int(v),'ni':int(f*3),'at':{}}
    def add(k,a):
        while len(b)%4:b.append(0)
        H['at'][k]=[len(b),str(a.dtype),a.shape[1]];b.extend(a.tobytes())
    four=lambda a:np.concatenate([a,np.zeros((len(a),1),a.dtype)],1)
    nq=four(np.round(NX[I]*127).astype('i1'));nq[:,3]=np.round(np.clip(ao[I],0,1)*127).astype('i1')
    add('pos',four(np.round(np.where((P>1.93)&(P.max()>1.99),1.93+(P-1.93)*.55,P)/2*32767).astype('<i2')));add('nrm',nq);add('ski',i4[I].astype('u1'));add('skw',q[I].astype('u1'));add('uv',np.round(np.clip(U,0,1)*65535).astype('<u2'));add('idx',F.astype('<u4' if v>65535 else '<u2').reshape(-1,1))
    h=json.dumps(H,separators=(',',':')).encode();h+=b' '*((4-len(h)%4)%4);open(f'{OUT}/{n}.bin','wb').write(np.uint32([len(h)]).tobytes()+h+b);print(n,'cells',N,'steps',it,'kB',(len(b)+len(h))//1000,'uv',U.min(),U.max(),{k:[round(float(x),2) for x in d[k]] for k in('elbL','wriL','elbR','wriR')})
    # weight picture check: share of each bone
    print('   ',{q:round(float(w[:,j].mean()),3) for j,q in enumerate(B)})
for n in W:
    if not ONLY or n in ONLY:build(n)
