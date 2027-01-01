"""Reads a downloaded figure (glTF or GLB), welds it, stands it on the floor facing +z at a given height.
python -I take.py <scene.gltf|.glb> <out.raw> <height>"""
import sys,json,os,numpy as np
p,out,H=sys.argv[1],sys.argv[2],float(sys.argv[3])
if p.endswith('.glb'):
    b=open(p,'rb').read();n=int.from_bytes(b[12:16],'little');g=json.loads(b[20:20+n]);B=[b[20+n+8:]]
    for i,m in enumerate(g.get('images',[])):
        v=g['bufferViews'][m['bufferView']];open(out.replace('.raw',f'_img{i}.'+m['mimeType'][6:]),'wb').write(B[0][v.get('byteOffset',0):][:v['byteLength']])
else:
    g=json.load(open(p));B=[open(os.path.join(os.path.dirname(p),os.path.basename(x['uri'])),'rb').read() for x in g['buffers']]
CT={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];c=NC[a['type']];t=np.dtype(CT[a['componentType']]);o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride',0) or c*t.itemsize
    r=np.frombuffer(B[v['buffer']],np.uint8,offset=o,count=s*(a['count']-1)+c*t.itemsize)
    return np.lib.stride_tricks.as_strided(r,(a['count'],c*t.itemsize),(s,1)).copy().view(t).reshape(-1,c)
P=[];U=[];F=[];o=0
def walk(i,M):
    global o
    n=g['nodes'][i]
    if 'matrix' in n:M=M@np.array(n['matrix']).reshape(4,4).T
    else:
        L=np.eye(4)
        if 'rotation' in n:
            x,y,z,w=n['rotation'];L[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
        L[:3,:3]*=np.array(n.get('scale',[1,1,1]));L[:3,3]=n.get('translation',[0,0,0]);M=M@L
    if 'mesh' in n:
        for q in g['meshes'][n['mesh']]['primitives']:
            a=q['attributes'];v=acc(a['POSITION']).astype('f8');P.append(v@M[:3,:3].T+M[:3,3]);U.append(acc(a['TEXCOORD_0']).astype('f4'));F.append(acc(q['indices']).reshape(-1,3).astype('i8')+o);o+=len(v)
            if 'TEXCOORD_1' in a:
                u=acc(a['TEXCOORD_1']);print('uv1-uv0',float(np.abs(u-U[-1]).max()),end=' ')
    for c in n.get('children',[]):walk(c,M)
for r in g['scenes'][g.get('scene',0)]['nodes']:walk(r,np.eye(4))
P=np.vstack(P);U=np.vstack(U);F=np.vstack(F);lo,hi=P.min(0),P.max(0);print('\nsize',hi-lo,'verts',len(P),'tris',len(F))
s=H/(hi[1]-lo[1]);P=(P-[(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2])*s
# position ids: points in the same place are one point, however the picture is cut
k=np.round(P/1e-5).astype('i8');key=(k[:,0]+400000)*(1<<42)+(k[:,1]+400000)*(1<<21)+(k[:,2]+400000);uq,pi=np.unique(key,return_inverse=True)
ku=np.round(U*65536).astype('i8');w=pi.astype('i8')*(1<<36)+ku[:,0].clip(0,1<<17)*(1<<18)+ku[:,1].clip(0,1<<17);_,a,b=np.unique(w,return_index=True,return_inverse=True)
F=b[F];q=pi[a][F];ok=(q[:,0]!=q[:,1])&(q[:,1]!=q[:,2])&(q[:,0]!=q[:,2]);F=F[ok];print('points',len(uq),'corners',len(a),'seam share',1-len(uq)/len(a),'tris',len(F))
n=len(a);open(out,'wb').write(np.uint32([n,len(F)]).tobytes()+P[a].astype('<f4').tobytes()+U[a].astype('<f4').tobytes()+pi[a].astype('<u4').tobytes()+F.astype('<u4').tobytes())
