"""Suoni costruiti da registrazioni libere (CC0, vedi campioni/LICENZE.txt), scelti all'ascolto al posto di quelli sintetizzati:
fucile, mitragliatrice, cannone, esplosione e pioggia. Un generatore di numeri a parte lascia identici tutti gli altri suoni."""
import subprocess
import numpy as np
from base import *
CART=QUI+'/campioni/'
def leggi(f,canali=1):
    b=subprocess.run(['ffmpeg','-v','error','-i',CART+f+'.ogg','-ac',str(canali),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,canali).T.astype(float)
def filtra(x,basso=0,alto=0):
    n=x.shape[-1];f=np.fft.rfftfreq(n,1/SR)+1e-9;g=np.ones_like(f)
    if basso:g/=np.sqrt(1+(basso/f)**4)
    if alto:g/=np.sqrt(1+(f/alto)**4)
    return np.fft.irfft(np.fft.rfft(x)*g,n)
def colpo(f,v=1.):
    """una registrazione tagliata all'attacco, a volume pieno; v cambia altezza e durata insieme"""
    x=leggi(f)[0];a=np.abs(x);i=max(0,np.flatnonzero(a>a.max()*.03)[0]-int(.004*SR));x=x[i:].copy();n=min(len(x),200);x[:n]*=np.linspace(0,1,n);x/=np.abs(x).max();return np.interp(np.arange(int(len(x)/v))*v,np.arange(len(x)),x)
def stanza(x,sec,scuro,q,r,pre=.02):
    n=int(sec*SR);h=filtra(r.standard_normal(n)*np.exp(-np.arange(n)/SR/(sec/5)),120,scuro);h/=np.sqrt((h**2).sum());w=fftconvolve(x,h);p=int(pre*SR);o=np.zeros(len(w)+p);o[:len(x)]=x;o[p:]+=w*q;return o
def somma(d,*P):
    o=np.zeros(int(d*SR))
    for x,t,g in P:i=int(t*SR);x=x[:len(o)-i];o[i:i+len(x)]+=x*g
    return o
def forza(x):
    e=filtra(x,90,9000)**2;w=int(.3*SR);c=np.cumsum(np.r_[0,e]);return np.sqrt(((c[w:]-c[:-w])/w).max())
def fucile(v,o,r):return stanza(somma(1.25,(colpo(['shot_01','shot_03','shot_02','shot_01'][v],[1,.94,.97,.9][v]),0,1),(colpo(['bang_02','bang_07','bang_02','bang_04'][v],[1.25,1.2,1.12,1.3][v]),0,.55)),1.,3800,.35,r),.25
def raffica(v,o,r,cad=9.3,n=(7,5,8),acuto=1.):
    P=[]
    for j in range(n[v]):t=.004+j/cad+r.random()*.006;P+=[(colpo(f'shot_0{1+(j+v)%3}',acuto*(.92+.05*r.random())),t,.9+.1*r.random()),(colpo('bang_05',1.4*acuto),t,.35)]
    return stanza(somma(n[v]/cad+.75,*P),.8,3200,.3,r),.25
def cannone(v,o,r):a,b,p,q=[('cannon_01','cannon_02',.8,.75),('cannon_04','cannon_02',.78,.8),('cannon_01','cannon_03',.72,.7)][v];return stanza(somma(2.1,(colpo(a,p),0,1),(colpo(b,q),0,.7),(filtra(colpo(a,p*.55),0,260),0,.9)),1.8,2200,.4,r),.5
def scoppio(v,o,r):
    a,b,p=[('bang_06','explosionCrunch_002',1),('bang_04','explosionCrunch_001',.95),('bang_07','explosionCrunch_002',.86),('bang_06','explosionCrunch_001',.8)][v]
    return stanza(somma(2.75,(colpo(a,p),0,.7),(colpo(b,p),0,.8),(colpo('scoppio_basso',p),0,.6),(filtra(colpo(b,p*.6),0,240),0,.7),(colpo('splash_12',.6*p),.25,.07)),2.2,2400,.4,r),.6
REG=dict(fucile=fucile,mitra=raffica,mitra_m=lambda v,o,r:raffica(v,o,r,12.5,(4,6,8),1.12),cannone=cannone,scoppio=scoppio)
def al_posto(k,v,o):
    """versione registrata del suono k: sostituisce del tutto quella sintetizzata o, da cui prende solo durata e forza"""
    x,f=REG[k](v,o,np.random.default_rng([7,sorted(REG).index(k),v]));x=filtra(x,28);x=x[:len(o)] if len(x)>=len(o) else np.pad(x,(0,len(o)-len(x)));n=int(f*SR);x[-n:]*=np.linspace(1,0,n)**1.5;x*=forza(o)/forza(x);return np.tanh(x/.93)*.93
def pioggia(s):
    """due piogge registrate in cerchio, più una copia rallentata: il giro non si riconosce"""
    def giro(x,f,da=0):
        F=int(f*SR);o=x.copy();a=np.linspace(0,1,F);N=int((s+da)*SR)
        while o.shape[1]<N:o=np.concatenate([o[:,:-F],o[:,-F:]*np.sqrt(1-a)+x[:,:F]*np.sqrt(a),x[:,F:]],1)
        return o[:,int(da*SR):N]
    p,q=leggi('loop_rain')[0],leggi('rain')[0];p,q=[filtra(z/z.std(),70)[None] for z in(p,q)];n=int(p.shape[1]/.91);l=np.interp(np.arange(n)*.91,np.arange(p.shape[1]),p[0])[None]
    # la registrazione è mono: ogni orecchio parte da un punto diverso e la pioggia torna larga
    return np.concatenate([giro(p,1.,a)+.7*giro(l,1.2,b)+.35*filtra(giro(q,.8,c),400,7000) for a,b,c in((0,3.1,0),(2.7,5.3,1.9))])*.05
