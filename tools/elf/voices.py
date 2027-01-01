"""Records everyone in lines.js. Run from the project folder: python climb/tools/elf/voices.py part parts"""
import re,sys,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
L=re.findall(r'(\w\w\d):\{w:\'(\w+)\',t:"([^"]+)"',open('climb/lines.js',encoding='utf8').read());p,k=map(int,sys.argv[1:3]);K=Kokoro('voice/dl/kokoro.onnx','voice/dl/voices.bin');g=K.get_voice_style
C={'sorrel':(g('bf_emma')*.65+g('af_bella')*.35,1.02),'isaure':(g('bf_isabella')*.45+g('bf_lily')*.55,.88),'mirel':(g('bf_alice')*.6+g('af_nicole')*.25+g('bf_lily')*.15,.90),'bryn':(g('bf_emma')*.55+g('af_kore')*.45,.94),'tansy':(g('bf_lily')*.5+g('af_heart')*.5,1.04),'rhosyn':(g('bf_isabella')*.7+g('af_nicole')*.3,.90),'elowen':(g('bf_isabella')*.5+g('af_sarah')*.5,.93),'corra':(g('bf_alice')*.5+g('af_nova')*.5,1.0),'tam':(g('bm_lewis')*.5+g('bm_daniel')*.5,.84),'ysra':(g('bf_alice')*.55+g('af_aoede')*.45,.92),'nerys':(g('bf_emma')*.45+g('af_jessica')*.55,1.10),'vess':(g('bf_lily')*.6+g('af_sky')*.4,.93),'kaith':(g('bf_isabella')*.4+g('af_alloy')*.6,.95),'ulla':(g('bf_lily')*.4+g('af_bella')*.6,.88),'oswin':(g('bm_daniel')*.4+g('bm_fable')*.6,.86)}
for i,(n,w,t) in enumerate(L):
    f=f'climb/voice/{n}.mp3'
    if i%k!=p or os.path.exists(f):continue
    v,s=C[w];t=t.replace('Skyroot','Sky root').replace('Umbrel','Umbrell').replace('Isaure','Ee-zor').replace('Sorrel','Sorrell').replace('Tansy','Tanzy');a,sr=K.create(t,voice=v,speed=s,lang='en-gb');a=np.asarray(a,float);sf.write(f,a/np.abs(a).max()*.85,sr,format='MP3',compression_level=.55);print(n,round(len(a)/sr,1),flush=True)
