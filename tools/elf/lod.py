"""Adds two lighter triangle lists (for people further off) to each figure, and half-size relief pictures for the headset.  python lod.py <in folder> <folk folder> [name...]"""
import sys,json,numpy as np
from PIL import Image
IN,OUT=sys.argv[1:3]
def raw(f):
    b=open(f,'rb').read();v,n=np.frombuffer(b,'<u4',2);o=8;P=np.frombuffer(b,'<f4',v*3,o).reshape(-1,3);o+=v*12;U=np.frombuffer(b,'<f4',v*2,o).reshape(-1,2);o+=v*12;return P,U,np.frombuffer(b,'<u4',n*3,o)
for n in sys.argv[3:] or ['sorrel','isaure','mirel','bryn','oswin']:
    b=open(f'{OUT}/{n}.bin','rb').read();h=int.from_bytes(b[:4],'little');H=json.loads(b[4:4+h]);d=bytearray(b[4+h:]);P,U,F=raw(f'{IN}/{n}-raw.webp');assert len(P)==H['n'],n
    if 'lod' in H:d=d[:H['lod'][0][0]]
    K={r.tobytes():i for i,r in enumerate(np.hstack([P,U]).astype('<f4'))};H['lod']=[]
    for k in(1,2):
        p,u,f=raw(f'{IN}/{n}l{k}-raw.webp');m=np.array([K[r.tobytes()] for r in np.hstack([p,u]).astype('<f4')]);f=m[f].astype('<u2' if H['n']<=65535 else '<u4')
        while len(d)%4:d.append(0)
        H['lod'].append([len(d),str(f.dtype),len(f)]);d.extend(f.tobytes())
    s=json.dumps(H,separators=(',',':')).encode();s+=b' '*((4-len(s)%4)%4);open(f'{OUT}/{n}.bin','wb').write(np.uint32([len(s)]).tobytes()+s+d)
    a=np.asarray(Image.open(f'{OUT}/{n}_n.webp').convert('RGB')).astype(float)/127.5-1;a=(a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2]);a/=np.maximum(np.linalg.norm(a,axis=2,keepdims=True),1e-6);Image.fromarray(np.clip(a*127.5+127.5,0,255).round().astype('u1')).save(f'{OUT}/{n}_m.webp',quality=92,method=4);print(n,H['lod'])
