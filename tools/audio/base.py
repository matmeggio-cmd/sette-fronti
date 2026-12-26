"""Attrezzi comuni: MIDI -> strumenti campionati (fluidsynth, banco MuseScore General, licenza MIT), sala, volume, salvataggio."""
import os,struct,subprocess,tempfile,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=44100;SF=os.environ.get('SF','/usr/share/sounds/sf3/MuseScore_General_Full.sf3')
QUI=os.path.dirname(os.path.abspath(__file__));WWW=os.path.join(QUI,'../../www/')
def filt(x,ty,f,o=2):
    f=np.atleast_1d(np.array(f,float));f=np.clip(f,10,SR*.49);s=butter(o,f if len(f)>1 else f[0],ty,fs=SR,output='sos');return sosfilt(s,x,axis=-1)
lp=lambda x,f,o=2:filt(x,'low',f,o)
hp=lambda x,f,o=2:filt(x,'high',f,o)
bp=lambda x,a,b,o=2:filt(x,'band',[a,b],o)
def db(x):return 10**(x/20)
def vlq(n):
    o=[n&127];n>>=7
    while n:o.append(n&127|128);n>>=7
    return bytes(o[::-1])
def midi(ev,bpm):
    """ev: [(battito, bytes)]"""
    T=960;b=b'\0\xff\x51\x03'+struct.pack('>I',int(6e7/bpm))[1:];last=0
    for t,m in sorted(ev,key=lambda e:(e[0],e[1][0]&0xf0==0x90)):
        k=max(0,round(t*T));b+=vlq(k-last)+m;last=k
    b+=vlq(T*8)+b'\xff\x2f\0';return b'MThd'+struct.pack('>IHHH',6,0,1,T)+b'MTrk'+struct.pack('>I',len(b))+b
def synth(ev,bpm,sec):
    """suona gli eventi e restituisce stereo float di sec secondi, senza riverbero"""
    with tempfile.TemporaryDirectory() as d:
        open(d+'/a.mid','wb').write(midi(ev,bpm))
        subprocess.run(['fluidsynth','-niq','-r',str(SR),'-g','.5','-R','0','-C','0','-o','synth.polyphony=512','-O','float','-T','raw','-F',d+'/a.raw',SF,d+'/a.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        x=np.fromfile(d+'/a.raw','<f4').reshape(-1,2).T.astype(float)
    n=int(sec*SR);return x[:,:n] if x.shape[1]>=n else np.pad(x,((0,0),(0,n-x.shape[1])))
def sala(sec=2.6,pre=.018,scuro=1.,seme=3,primi=1):
    """risposta di una sala: primi echi, poi coda diffusa che si scurisce"""
    r=np.random.default_rng(seme);n=int((sec*1.25+pre)*SR);t=np.arange(n)/SR;o=np.zeros((2,n))
    for a,b,k in[(60,300,1.05),(300,1000,1.),(1000,3000,.72/scuro),(3000,7500,.42/scuro),(7500,14000,.24/scuro)]:
        w=np.stack([bp(r.standard_normal(n),a,b) for _ in'12']);w/=np.sqrt((w**2).mean())+1e-9;o+=w*np.exp(-6.9*t/(sec*k))*{60:.55,300:.8,1000:.7,3000:.45,7500:.2}[a]
    p=int(pre*SR);o[:,p:]=o[:,:-p].copy();o[:,:p]=0;o*=np.minimum(1,np.maximum(0,t-pre)/.02)
    if primi:
        for k in range(9):
            j=int((pre*.6+.008+.065*r.random())*SR);o[r.integers(2),j]+=r.choice([-1,1])*18*.8**k
    return o/np.sqrt((o**2).sum(1).mean())
def conv(x,ir):return np.stack([fftconvolve(x[c],ir[c]) for c in(0,1)])
def livello(x):
    """volume percepito, circa LUFS"""
    y=hp(lp(x,16000),60);y=y+.6*hp(y,1500);b=int(.4*SR);m=(y**2).sum(0);k=len(m)//b
    if not k:return 10*np.log10(m.mean()+1e-12)-.7
    q=m[:k*b].reshape(k,b).mean(1);L=10*np.log10(q+1e-12);g=q[L>L.max()-22];return 10*np.log10(g.mean())-.7
def limita(x,tetto=.89):
    """limitatore con anticipo: nessun picco oltre il tetto, senza graffi"""
    from scipy.ndimage import minimum_filter1d,uniform_filter1d
    pk=np.abs(x).max(0) if x.ndim>1 else np.abs(x);w=int(.006*SR)|1;g=np.minimum(1,tetto/np.maximum(pk,1e-9));g=minimum_filter1d(g,w*2+1,mode='wrap');g=uniform_filter1d(g,w*2+1,mode='wrap');return x*g
def salva(x,f,kbps,sr=32000):
    x=np.atleast_2d(x);import math;g=math.gcd(sr,SR);y=np.clip(resample_poly(x,sr//g,SR//g,axis=1),-.999,.999);pcm=(y.T*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(sr),'-ac',str(len(x)),'-i','-','-codec:a','libmp3lame','-b:a',f'{kbps}k','-map_metadata','-1',f],input=pcm,check=True)
