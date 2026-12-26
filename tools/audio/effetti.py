"""Effetti, ambienti e squilli: tutto costruito qui, strato per strato, partendo da come nasce davvero ogni suono.
Uno sparo = schiocco dell'onda d'urto + vampa + corpo + eco all'aperto. Un treno = scappamenti + bielle + giunti + fischio.
Uso: npm run suoni [cartella per i WAV]"""
import sys,json,os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from scipy.signal import lfilter
from scipy.ndimage import uniform_filter1d
from base import *
R=np.random.default_rng(1)
n_=lambda s:int(round(s*SR))
T=lambda s:np.arange(n_(s))/SR
def rum(s):return R.standard_normal(n_(s))
def rosa(s):
    x=lfilter([.049922035,-.095993537,.050612699,-.004408786],[1,-2.494956002,2.017265875,-.522189400],rum(s+.2))[-n_(s):];return x/x.std()
def bruno(s):
    x=hp(lfilter([1],[1,-.998],rum(s+.5)),18)[-n_(s):];return x/x.std()
def giu(s,d,a=.0008):
    t=T(s);return np.exp(-t/d)*np.minimum(1,t/a)
def mix(s,*L):
    """L: (istante, segnale[, volume])"""
    o=np.zeros(n_(s))
    for q in L:
        a=n_(q[0]);x=q[1]*(q[2] if len(q)>2 else 1);k=min(len(x),len(o)-a)
        if k>0:o[a:a+k]+=x[:k]
    return o
def osc(f,s,forma='sin',fase=0):
    f=np.broadcast_to(f,(n_(s),)) if np.ndim(f)==0 else f;p=np.cumsum(f)/SR+fase
    return np.sin(2*np.pi*p) if forma=='sin' else 2*(p%1)-1 if forma=='saw' else np.where(p%1<.5,1.,-1.)
def norm(x,pk=.9):return x/(np.abs(x).max()+1e-9)*pk
def caldo(x,g=2):return np.tanh(x*g)/np.tanh(g)
def lento(s,f,a=0,b=1):
    """curva casuale morbida tra a e b, f volte al secondo"""
    k=max(4,int(s*f)+4);y=R.random(k);return a+(b-a)*np.interp(T(s)*f,np.arange(k),y)
def modi(s,L,colpo=1):
    """corpo che risuona: L = [(frequenza, ampiezza, durata)]"""
    t=T(s);return sum(a*np.sin(2*np.pi*f*t+R.random()*6)*np.exp(-t/d) for f,a,d in L)*np.minimum(1,t/.0006)
# l'aperto: poche riflessioni lontane, poi una coda che perde gli acuti
def aperto(sec=1.6,seme=5,echi=6,scuro=1500):
    r=np.random.default_rng(seme);n=n_(sec);t=np.arange(n)/SR;c=r.standard_normal(n)
    o=lp(c,scuro)*np.exp(-t/(sec*.2))*.5+lp(c,scuro*.35)*np.exp(-t/(sec*.34))*.9
    for k in range(echi):
        j=n_(.05+.5*sec*r.random()**1.4);m=min(n-j,n_(.05));o[j:j+m]+=lp(r.standard_normal(m+1),scuro)[:m]*np.exp(-np.arange(m)/SR/.012)*6*.75**k
    return o/np.sqrt((o**2).sum())
IR={k:aperto(*v) for k,v in dict(campo=(1.5,5,5,1800),valle=(2.8,6,9,1200),mare=(2.4,7,2,900),bosco=(1.,8,7,2400),stanza=(.35,9,4,5000)).items()}
def eco(x,k='campo',v=.35,coda=None):
    s=len(IR[k]) if coda is None else n_(coda);y=fftconvolve(x,IR[k][:s]);o=y*v*3;o[:len(x)]+=x;return o
def fine(x,s=None,a=.03):
    if s:x=x[:n_(s)]
    k=min(len(x),n_(a if s is None else max(a,.12*s)));x=x.copy();x[-k:]*=np.linspace(1,0,k)**1.5;return x
# ---------- armi ----------
def fucile(v):
    s=.35;sc=hp(rum(s),1800)*giu(s,.0022,.00005)*1.5;b=bp(rum(s),250,2600+v*300)*giu(s,.028+.004*v,.0004)*1.6;c=lp(rum(s),260)*giu(s,.05)*3+osc(150*np.exp(-T(s)*9)+55,s)*giu(s,.035)*.8
    return fine(eco(caldo(sc+b+c,1.8),['campo','valle','bosco'][v%3],.42),1.25)
def raffica(cad,n,v,moderna=0):
    c=[];d=.14
    for k in range(n):
        x=hp(rum(d),2200)*giu(d,.0018,.00005)*1.1+bp(rum(d),500 if moderna else 300,3200 if moderna else 2200)*giu(d,.014 if moderna else .02,.0003)*1.7+osc(120*np.exp(-T(d)*14)+60,d)*giu(d,.02)*.9+modi(d,[(2900+R.random()*300,.05,.01)]);c.append((k/cad+R.normal(0,.003)+.004,x,.85+.3*R.random()))
    return fine(eco(caldo(mix(n/cad+.2,*c),1.5),'campo',.3),n/cad+.75)
def cannone(v,peso=1.):
    s=1.4;t=T(s);sc=hp(rum(s),900)*giu(s,.005,.00005)*1.4;b=lp(rum(s),1100/peso)*giu(s,.085*peso,.0006)*3.2;c=osc(95/peso*np.exp(-t*7)+30/peso**.4,s)*giu(s,.22*peso,.002)*2;m=modi(s,[(410+v*30,.16,.12),(730+v*40,.08,.08)])
    return fine(eco(caldo(sc+b+c+m,1.5),'valle',.34),2.1+.5*(peso>1.3))
def scoppio(v,g=1.):
    """esplosione: colpo, palla di fuoco che ribolle, detriti che ricadono"""
    s=1.2+1.4*g;t=T(s);sc=rum(s)*giu(s,.006,.00005)*1.5;b=lp(rum(s),900)*giu(s,.12*g,.001)*3.6;r=bruno(s)*giu(s,.38*g,.012)*(.6+.4*lento(s,14))*.95;c=osc(72*np.exp(-t*5)+26,s)*giu(s,.3*g,.002)*2.2;x=sc+b+r+c
    de=np.zeros(n_(s))
    for _ in range(int(26*g)):
        a=.22+R.gamma(2,.2)*g;j=n_(a);k=n_(.03+.03*R.random())
        if j+k<len(de):de[j:j+k]+=bp(rum(.07),700,5200)[:k]*np.exp(-np.arange(k)/SR/.008)*R.random()*.3
    return fine(eco(caldo(x+de,1.6),'valle',.26),s+.5)
def acqua(v):
    s=1.9;t=T(s);c=osc(80*np.exp(-t*6)+34,s)*giu(s,.16,.002)*1.8;b=lp(rum(s),700)*giu(s,.1,.002)*2;col=bp(rum(s),500,5200)*np.interp(t,[0,.12,.5,1.9],[0,.55,.85,0])**1.3*(.6+.4*lento(s,18))*.75;goc=sum((np.roll(modi(s,[(700+900*R.random(),.1*R.random(),.012)]),n_(.4+1.2*R.random())) for _ in range(24)),0)
    return fine(eco(caldo(c+b+col+goc,1.3),'mare',.2),2.2)
def fischio(v):
    """proiettile in arrivo: la nota scende e si allarga"""
    s=.62;t=T(s);f=1500*np.exp(-t*1.9)+300;e=np.interp(t,[0,.5,s],[.05,1,0]);return (osc(f,s)*.35+bp(rum(s),500,2600)*.3)*e**1.4
def rimbalzo(v):
    s=.7;t=T(s);f=(2600+500*v)*np.exp(-t*2.1)*(1+.03*np.sin(2*np.pi*31*t));return fine(eco((osc(f,s)*.5+osc(f*1.52,s)*.16)*giu(s,.17,.002)+hp(rum(s),3000)*giu(s,.004)*1.1,'campo',.2),.95)
def metallo(v):
    s=1.;return fine(eco(modi(s,[(f*(1+.06*v),a,d) for f,a,d in[(310,.7,.18),(742,.8,.2),(1330,.6,.14),(2210,.5,.1),(3340,.3,.06)]])+hp(rum(s),1500)*giu(s,.006)*1.4+osc(110,s)*giu(s,.05),'campo',.16),1.1)
def siluro():
    s=1.7;t=T(s);x=lp(rum(s),900)*giu(s,.07,.004)*2.4+bp(rum(s),300,1700)*np.interp(t,[0,.1,.9,s],[0,.9,.45,0])*(.75+.25*np.sin(2*np.pi*27*t));return fine(x,1.7)
def razzo():
    s=1.9;t=T(s);x=bp(rum(s),250,4200)*np.interp(t,[0,.05,.5,s],[0,1,.6,0])**1.2*1.3+bruno(s)*np.interp(t,[0,.06,.6,s],[0,.7,.4,0])+osc(420*np.exp(-t*.9)+120,s,'saw')*np.interp(t,[0,.05,s],[0,.1,0]);return fine(eco(caldo(x,1.4),'valle',.25),2.4)
def atomica():
    s=9.;t=T(s);l=hp(rum(s),2500)*np.interp(t,[0,.004,.07,s],[0,1,0,0])*.7;a=np.maximum(0,t-.9);arr=(t>.9);c=osc(46*np.exp(-a*.6)+19,s)*np.exp(-a/2.2)*arr*2;b=bruno(s)*np.interp(a,[0,.03,1.6,4,8.1],[0,1,.75,.35,0])*arr*(.7+.3*lento(s,7))*1.35;f=lp(rum(s),1700)*np.exp(-a/.45)*arr*2.6;v=bp(rum(s),200,900)*np.interp(t,[0,1.2,3,6,9],[0,0,.55,.3,0])
    return fine(caldo(l+c+b+f+v,1.25),9)
def orecchie():
    s=5.;t=T(s);return (osc(3900,s)*.5+osc(4180,s)*.2)*np.interp(t,[0,.05,1.5,5],[0,1,.6,0])**2*.5
# ---------- movimenti ----------
def passo(s=.16,duro=1):
    return bp(rum(s),160,900)*giu(s,.022,.002)*1.5+bp(rum(s),1800,6500)*giu(s,.03,.006)*.34*duro+osc(75,s)*giu(s,.02)*.6
def marcia():
    L=[]
    for k in range(6):
        for _ in range(7):L.append((.05+k*.46+abs(R.normal(0,.016)),passo(),(.35+.4*R.random())))
        if k%2:L.append((.05+k*.46+.2,modi(.1,[(2600+R.random()*900,.08,.02),(4100,.05,.015)])))
    return fine(eco(caldo(mix(2.9,*L),.9),'campo',.12),3.)
def cavalli():
    L=[]
    for h in range(3):
        o=.05+h*.07;P=.44+.012*h
        for k in range(6):
            for z,v in((0,1),(.11,.8),(.19,.9)):
                d=.13;L.append((o+k*P+z,osc(190*np.exp(-T(d)*25)+80,d)*giu(d,.022)*1.3+bp(rum(d),300,2300)*giu(d,.014)*.8,v*(.8+.3*R.random())))
    return fine(eco(caldo(mix(3.,*L),1.),'campo',.14),3.1)
def motore(s,giri,cil,rug=.5,su=0):
    """scoppi di un motore: impulsi alla cadenza dei cilindri, con irregolarità, dentro uno scarico che risuona"""
    f=giri/60*cil/2*(1+su*T(s)/s)*(1+.015*np.interp(T(s)*9,np.arange(int(s*9)+2),R.standard_normal(int(s*9)+2)));p=np.cumsum(f)/SR;i=np.flatnonzero(np.diff(np.floor(p))>0);x=np.zeros(n_(s));x[i]=1+.35*R.standard_normal(len(i))
    k=n_(.05);h=rum(.05)*np.exp(-np.arange(k)/SR/.006)*rug+np.sin(2*np.pi*88*np.arange(k)/SR)*np.exp(-np.arange(k)/SR/.014)*1.4;y=fftconvolve(x,h)[:n_(s)];return y/y.std()*.3
def cingoli(s,v=17):
    L=[(k/v+R.normal(0,.003)+.01,modi(.09,[(900+R.random()*500,.3,.012),(2300+R.random()*800,.2,.009),(3700,.08,.006)])+bp(rum(.09),600,3500)*giu(.09,.01)*.35,.5+.5*R.random()) for k in range(int(s*v))];return mix(s,*L)
def carri():
    s=3.;e=np.interp(T(s),[0,.5,2,3],[0,1,.9,0]);return fine(caldo((motore(s,1500,12,.6,.25)*1.4+cingoli(s)*.6+bruno(s)*.16)*e,1.4),3)
def camion():
    s=2.8;e=np.interp(T(s),[0,.4,1.8,2.8],[0,1,.85,0]);return fine(lp((motore(s,1900,6,.35,.35)*1.5+bp(rosa(s),200,1500)*.12)*e,3800),2.8)
def doppler(s,x,verso=1):return x
def aereo(giri,pale,s=3.2,cil=12):
    """passaggio: nota che cala mentre l'aereo si allontana, volume e acuti che seguono la distanza"""
    t=T(s);u=(t-s*.45)*1.9;d=np.sqrt(1+u*u);f=(giri/60*pale)*(1-.09*u/d);x=osc(f,s,'saw')*.4+osc(f*.5,s,'saw')*.45+osc(f*2.01,s,'saw')*.16+osc(f*1.007,s,'saw')*.3;x=x*(1+.3*osc(f*.25,s))+bp(rum(s),300,2600)*.2
    y=lp(x,900)*.9+lp(x,3400)*(1/d)**1.6;return fine(norm(y*(1/d)**1.3*np.minimum(1,t/.25)),s)
def reattore(s=3.4):
    t=T(s);u=(t-s*.42)*2.6;d=np.sqrt(1+u*u);x=bp(rum(s),90,900)*1.2+bruno(s)*.5;a=bp(rum(s),1200,7000)*(1/d)**2.6*(u<.4)*.9+osc(2700*(1-.12*u/d),s)*.07*(1/d)**2;e=np.where(u<0,(1/d)**2.1,(1/d)**.95);y=(x*(.6+.4*lento(s,22))+a)*e;return fine(caldo(norm(y)*1.2,1.3)*np.minimum(1,t/.3),s)
def elicottero(s=3.6,vicino=1):
    """pale larghe: ogni pala dà uno schiaffo d'aria"""
    c=10.6;t=T(s);L=[(k/c+.01,lp(rum(.09),700)*giu(.09,.018,.004)*2.2+osc(62,.09)*giu(.09,.03,.004)*1.5+hp(rum(.09),1800)*giu(.09,.006)*.35*vicino,.85+.15*(k%2)) for k in range(int(s*c))];x=mix(s,*L)+osc(1750,s)*.02*vicino+bp(rosa(s),400,2500)*.07;e=np.interp(t,[0,s*.45,s],[.15,1,0]);return fine(caldo(lp(x,5000 if vicino else 700)*e,1.2),s)
def nave():
    s=3.4;t=T(s);e=np.interp(t,[0,.12,1.7,2.1,s],[0,1,1,.0,0]);h=sum(osc(f*(1+.002*np.sin(2*np.pi*4*t)),s,'saw')*a for f,a in((87,.5),(131,.36),(174.5,.2)));h=lp(h,900)*e+lp(rum(s),2500)*e*.05;sc=bp(rosa(s),200,2600)*np.interp(t,[0,.8,2,s],[0,.25,.4,0])*(.6+.4*lento(s,3));return fine(eco(caldo(h,1.3),'mare',.5)[:n_(s)]*.8+sc*.9,s)
def sonar():
    s=3.;t=T(s);p=osc(1080,s)*np.interp(t,[0,.01,.12,s],[0,1,.5,0])*np.exp(-t/.35);x=np.zeros(n_(s))
    for d,g in((0,1),(.55,.32),(1.1,.13),(1.65,.06)):x[n_(d):]+=lp(p,3000-1200*d)[:len(x)-n_(d)]*g
    b=lp(bruno(s),220)*.12*np.interp(t,[0,.3,2,s],[0,1,1,0]);return fine(x*.8+b,s)
def treno():
    s=4.;t=T(s);L=[];x=.3;p=.36
    for k in range(12):
        d=min(.3,p);L.append((x,(bp(rum(d),180,1900)*1.5+lp(rum(d),300)*1.3)*np.interp(T(d),[0,.02,.09,d],[0,1,.45,0])**1.2,1. if k%4==0 else .72));L.append((x+p*.5,modi(.12,[(520,.2,.02),(1300,.13,.015)])));x+=p;p=max(.2,p*.92)
    e=np.interp(t,[0,.04,.5,.62,s],[0,1,1,0,0])+.75*np.interp(t,[.75,.8,1.6,1.8,s],[0,1,1,0,0]);f=1+.012*np.sin(2*np.pi*5.5*t)+.03*np.interp(t,[0,.12,s],[-1,0,0]);w=sum(osc(q*f,s)*a for q,a in((523,.4),(659,.34),(784,.3),(1046,.08)))*e*.42+bp(rum(s),1500,6000)*e*.12
    return fine(eco(caldo(mix(s,*L)*np.interp(t,[0,3,s],[1,.9,0]),1.2)*.9+w*.7,'valle',.22)[:n_(s)],s)
# ---------- tavolo e interfaccia ----------
def tocco(v):s=.07;return modi(s,[(620+90*v,.6,.009),(1480,.25,.005),(240,.5,.012)])+hp(rum(s),2500)*giu(s,.0016)*.35
def timbro():
    s=.36;return fine(eco(mix(s,(0,lp(rum(.12),1200)*giu(.12,.012)*2.2+osc(120*np.exp(-T(.12)*16)+55,.12)*giu(.12,.03)*1.8),(.085,modi(.1,[(1900,.12,.01),(900,.2,.012)])),(.004,bp(rum(.1),1500,6000)*giu(.1,.01)*.4)),'stanza',.25),.42)
def carta_(v,s=.34):
    """foglio che scorre: tanti piccoli scricchiolii, non un soffio"""
    x=bp(rum(s),1400,9000)*np.interp(T(s),[0,s*.3,s*.7,s],[0,1,.6,0])*(lento(s,60)**2.2)*1.3
    for _ in range(18):x=x+np.roll(hp(rum(s),2500)*giu(s,.0015),n_(R.random()*s*.8))*R.random()*.5
    return fine(x+bp(rum(s),250,900)*np.interp(T(s),[0,s*.4,s],[0,.25,0]),s)
def strappo():
    s=.5;return fine(bp(rum(s),900,8000)*np.interp(T(s),[0,.03,.4,.5],[0,1,.7,0])*(np.abs(lento(s,140))**1.6)*1.5+carta_(0,s)*.4,s)
def carta_gira():return fine(mix(.5,(0,carta_(1,.2),.9),(.17,modi(.1,[(330,.6,.014),(820,.4,.009)])+hp(rum(.1),1500)*giu(.1,.004)*.8,1.1)),.4)
def macchina():
    L=[];t=0
    for k in range(9):
        L.append((t,modi(.09,[(1700+R.random()*500,.35,.012),(3300,.25,.007),(520,.4,.015)])+hp(rum(.09),2000)*giu(.09,.002)*.9+lp(rum(.09),500)*giu(.09,.01)*.8,.7+.4*R.random()));t+=.075+.05*R.random()
    L.append((t+.08,modi(1.1,[(2093,.34,.5),(4190,.16,.3),(6270,.07,.16)])));L.append((t+.32,bp(rum(.4),900,5000)*np.interp(T(.4),[0,.05,.32,.4],[0,.35,.5,0])*(np.sign(np.sin(2*np.pi*42*T(.4)))*.4+.6)));L.append((t+.72,lp(rum(.1),900)*giu(.1,.015)*1.4));return fine(eco(mix(t+1.4,*L),'stanza',.22),t+1.3)
def telescrivente():
    L=[(k*.066+R.normal(0,.002)+.01,modi(.05,[(1250,.4,.007),(2700,.3,.005),(420,.4,.01)])+hp(rum(.05),1800)*giu(.05,.002)*.7,.6+.5*R.random()) for k in range(20) if k%7!=6];x=mix(1.6,*L)+osc(120,1.6,'sq')*.012;return fine(eco(x+0*T(1.6),'stanza',.2),1.6)
def telegrafo():
    L=[];t=.02
    for d in(1,1,3,1):
        s=.055*d+.03;e=np.interp(T(s),[0,.004,s-.012,s],[0,1,1,0]);L.append((t,osc(690,s)*e*.5+modi(s,[(1900,.3,.004)])));t+=.055*(d+1)
    return fine(eco(bp(mix(t+.15,*L),350,2800),'stanza',.2),t+.15)
def telefono():
    s=1.5;t=T(s);c=(np.sin(2*np.pi*22*t)>0)*np.interp(t,[0,.01,1.05,1.1,s],[0,1,1,0,0]);i=np.flatnonzero(np.diff(c)>.4);x=np.zeros(n_(s))
    for k,j in enumerate(i):
        y=modi(.5,[(1420 if k%2 else 1690,.4,.16),(3480 if k%2 else 4010,.22,.09),(5900,.08,.04)]);m=min(len(y),len(x)-j);x[j:j+m]+=y[:m]
    return fine(eco(x*.5,'stanza',.2),s)
def dado(v):
    """dado di bachelite sul legno del vassoio foderato"""
    s=.11;return modi(s,[(1150+170*v,.6,.0075),(2480+260*v,.45,.005),(4300+300*v,.2,.003),(290,.5,.012)])+hp(rum(s),2200)*giu(s,.0014)*.55+lp(rum(s),420)*giu(s,.012)*.7
def lancio():
    L=[(.02+k*.05+R.random()*.03,dado(R.integers(5)),.25+.35*R.random()) for k in range(6)]+[(0,bp(rum(.32),500,2600)*np.interp(T(.32),[0,.16,.32],[0,.4,0]))];return fine(mix(.6,*L),.5)
def scuoti():return fine(mix(.32,*[(.01+R.random()*.24,dado(R.integers(5)),.4+.5*R.random()) for _ in range(9)]),.3)
def fabbrica():
    L=[]
    for t,v in((0,1),(.42,.85)):L.append((t,modi(1.1,[(1180,.3,.34),(1893,.34,.3),(2710,.25,.22),(4080,.15,.13),(5650,.08,.08)])+osc(170,1.1)*giu(1.1,.03)+hp(rum(1.1),2500)*giu(1.1,.003),v))
    L.append((.62,bp(rum(.7),900,7000)*np.interp(T(.7),[0,.05,.3,.7],[0,.32,.22,0])));return fine(eco(mix(1.7,*L),'stanza',.35),1.6)
def monete():
    L=[(.03+k*.06+R.random()*.03,modi(.3,[(2900+R.random()*900,.3,.06),(5100+R.random()*900,.22,.04),(7600,.1,.02)])+hp(rum(.3),4000)*giu(.3,.001)*.3,.5+.4*R.random()) for k in range(5)];return fine(mix(.7,*L),.6)
def orologio(v):s=.06;return modi(s,[(2300-500*v,.5,.004),(1250-250*v,.5,.007),(4600,.2,.002)])
def sirena():
    s=7.;t=T(s);f=np.interp(t,[0,2.4,4,7],[180,560,560,230]);x=osc(f,s,'saw')*.4+osc(f*1.19,s,'saw')*.32;return fine(eco(lp(x,1500)*np.interp(t,[0,1.2,4.6,7],[0,1,.9,0]),'valle',.8),7.4)*.8
# ---------- lontano ----------
def tuono(v):
    s=5.;t=T(s);x=bruno(s)*np.interp(t,[0,.05,.8,s],[0,1,.6,0])**1.4*(.25+.75*lento(s,5+2*v)**1.5)
    if v:x=x+lp(rum(s),2400)*giu(s,.09,.004)*1.4
    return fine(eco(lp(x,900 if v else 420),'valle',.5),5.4)
def lontano(v):
    """cannoni oltre l'orizzonte: solo i bassi arrivano, e più colpi si sovrappongono"""
    L=[(.05+R.random()*(1.1 if v else .1),lp(rum(1.6),190+60*R.random())*giu(1.6,.2,.02)*2.4+osc(50+R.random()*18,1.6)*giu(1.6,.2,.02),.5+.6*R.random()) for _ in range(1+2*v)];return fine(eco(mix(2.9,*L),'valle',.9),3.6)
def raf_lont(v):return fine(lp(eco(raffica(9.5-v,7+3*v,v),'valle',.7),1100),2.2)
def aereo_lont():return lp(aereo(2100,3,4.2),420)
def gabbiano(v):
    L=[]
    for k in range(3+v):
        s=.24+.1*R.random();t=T(s);f=(1050+120*v)*(1+.55*np.sin(np.pi*np.minimum(1,t/s*1.15))**.8)-120*t/s;x=(osc(f,s,'saw')*.4+osc(f*2,s)*.3)*np.sin(np.pi*t/s)**.7;L.append((.03+k*(.33-.02*k),bp(x,900,5000),1-.16*k))
    return fine(eco(mix(1.9,*L),'mare',.35),2.1)
def uccello(v):
    s=1.5;L=[]
    for k in range([5,9,3,2][v]):
        if v==0:d=.09;f=np.linspace(3900,2900,n_(d))+500*np.sin(np.linspace(0,9,n_(d)));p=.17
        elif v==1:d=.045;f=np.linspace(5200,4300,n_(d));p=.085
        elif v==2:d=.24;f=2350+260*np.sin(np.linspace(0,np.pi,n_(d)));p=.34
        else:d=.42;f=np.concatenate([np.full(n_(.21),640.),np.full(n_(d)-n_(.21),520.)]);p=.62
        x=osc(f,d)*np.sin(np.pi*np.arange(len(f))/len(f))**.8;L.append((.02+k*p,x,.8+.2*R.random()))
    return fine(eco(mix(s,*L),'bosco',.55),2.)
def esotico(v):
    if v==0:
        L=[(.05+k*.19,osc(np.linspace(900+130*k,1500+170*k,n_(.15)),.15)*np.sin(np.pi*np.arange(n_(.15))/n_(.15)),.5+.08*k) for k in range(6)]
    elif v==1:L=[(.05+k*.12,bp(osc(310+R.random()*30,.1,'saw'),500,2100)*np.sin(np.pi*np.arange(n_(.1))/n_(.1)),.9) for k in range(7)]
    else:L=[(.05+k*.42,osc(np.interp(T(.36),[0,.18,.36],[1900,2700,1700]),.36)*np.sin(np.pi*T(.36)/.36),.8) for k in range(3)]
    return fine(eco(mix(1.6,*L),'bosco',.8),2.3)
def lupo():
    s=3.2;t=T(s);f=np.interp(t,[0,.5,1.8,2.6,s],[330,560,590,540,400])*(1+.008*np.sin(2*np.pi*5*t));x=(osc(f,s)*.7+osc(f*2,s)*.22+osc(f*3,s)*.08)*np.interp(t,[0,.4,2.2,s],[0,1,.8,0]);return fine(lp(eco(x,'valle',1.6),1500),4.2)
# ---------- ambienti: stereo, 24 secondi che si chiudono in cerchio ----------
def anello(f,s=24.,x=2.):
    y=hp(f(s+x),35);k=n_(x);e=np.linspace(0,1,k);o=y[:,:n_(s)].copy();o[:,:k]=o[:,:k]*np.sqrt(e)+y[:,n_(s):n_(s)+k]*np.sqrt(1-e);return o
def due(f):return np.stack([f(),f()])
def sparsi(s,fn,quanti,vol,pan=.8):
    o=np.zeros((2,n_(s)))
    for _ in range(quanti):
        x=fn();a=n_(R.random()*(s-len(x)/SR-.1));p=R.uniform(-pan,pan);g=vol*(.35+.65*R.random()**1.5);o[0,a:a+len(x)]+=x*g*np.sqrt((1-p)/2);o[1,a:a+len(x)]+=x*g*np.sqrt((1+p)/2)
    return o
def onde(s):
    """una dietro l'altra: la cresta cresce, si rompe, la schiuma si ritira"""
    o=due(lambda:lp(bruno(s),260)*.16);t=0
    while t<s-1:
        d=5+3*R.random();x=np.zeros(n_(min(d,s-t)));u=np.arange(len(x))/SR/d;e=np.interp(u,[0,.34,.42,1],[0,.55,1,0])**1.7;w=np.random.default_rng(int(t*99)).standard_normal((2,len(x)));p=R.uniform(-.5,.5)
        for c in(0,1):
            y=lp(w[c],600)*.9+bp(w[c],700,3000)*np.interp(u,[0,.36,.46,1],[0,.1,.6,.05])*1.3+hp(w[c],3500)*np.interp(u,[0,.42,.6,1],[0,.05,.32,0]);o[c,n_(t):n_(t)+len(x)]+=y[:o.shape[1]-n_(t)]*e[:o.shape[1]-n_(t)]*(1+(1 if c else -1)*p)*.55
        t+=d*.52
    return o
def vento(s,basso=180,alto=900,raf=.25,ulula=0):
    o=[]
    for c in(0,1):
        g=uniform_filter1d(lento(s,raf),n_(.6));w=rosa(s);a=lp(w,basso)*.6;b=bp(w,basso,alto);h=bp(w,alto,alto*3);x=a*(.5+.5*g)+b*g**1.4*1.1+h*g**3*.5
        if ulula:
            f=uniform_filter1d(lento(s,.3,420,760),n_(.5));z=0
            for q in(1,1.5):
                m=lp(rum(s),9)*12;z=z+osc(f*q,s)*m
            x=x+z*g**2*.12*ulula
        o.append(x)
    return np.stack(o)
def pioggia(s):
    o=due(lambda:hp(rum(s),1800)*.10*(.8+.4*lento(s,.4))+bp(rum(s),300,1500)*.09);g=lambda:modi(.03,[(1300+R.random()*3800,.5,.003)])+hp(rum(.03),3000)*giu(.03,.0009)*.6;return o+sparsi(s,g,int(s*150),.42,1)
def insetti(s,f,cad,v):
    t=T(s);x=osc(f*(1+.004*lento(s,3,-1,1)),s)*(np.maximum(0,np.sin(2*np.pi*cad*t))**3)*(.5+.5*(lento(s,.35)>.4));return lp(x,9000)*v
def bosco(s):return vento(s,220,1400,.3)*.16+sparsi(s,lambda:uccello(R.integers(4)),9,.15,.9)
def giungla(s):return np.stack([insetti(s,4300,31,.05)+insetti(s,5600,17,.035),insetti(s,4650,28,.05)+insetti(s,6200,21,.03)])+vento(s,250,1500,.3)*.09+sparsi(s,lambda:esotico(R.integers(3)),6,.16)+sparsi(s,lambda:uccello(1),5,.07)
def deserto(s):return vento(s,140,650,.22)*.3+np.stack([hp(rum(s),4200)*lento(s,.5)**3*.035 for _ in'12'])
def gelo(s):return vento(s,200,1100,.35,1.)*.42
def quota(s):return vento(s,160,520,.18)*.26
def citta(s):
    """retrovia: brusio, passi, campane e motori lontani"""
    o=due(lambda:bp(rosa(s),120,700)*.05*(.7+.3*lento(s,.5)));o+=sparsi(s,lambda:lp(fine(camion(),2.6),700),3,.16);o+=sparsi(s,lambda:lp(eco(modi(3.4,[(261,.5,1.3),(523,.3,.9),(622,.25,.7),(784,.2,.5)]),'valle',.5),1600)[:n_(4)],2,.12);return o+sparsi(s,lambda:lp(marcia(),900),2,.10)
def comando(s):
    """sala operativa: radio, telegrafo, macchina da scrivere nella stanza accanto"""
    o=due(lambda:lp(rosa(s),240)*.03)+osc(50,s)*.004;rad=lambda:bp(rum(2.2),900,2400)*lento(2.2,9)**2*np.interp(T(2.2),[0,.1,2,2.2],[0,.12,.12,0])
    def morse():
        L=[];t=0
        for _ in range(12):
            d=.06*R.choice([1,3]);L.append((t,osc(760,d)*np.interp(T(d),[0,.005,d-.005,d],[0,1,1,0])));t+=d+.06*R.choice([1,1,3])
        return bp(mix(t+.1,*L),500,1600)
    return o+sparsi(s,morse,4,.05)+sparsi(s,rad,5,.4)+sparsi(s,lambda:lp(macchina(),1300),4,.12)
def trincea(s):return vento(s,150,600,.2)*.2+sparsi(s,lambda:lontano(R.integers(2)),6,.34)+sparsi(s,lambda:raf_lont(R.integers(2)),2,.10)
AMB=dict(mare=onde,vento=quota,pioggia=pioggia,bosco=bosco,giungla=giungla,deserto=deserto,gelo=gelo,citta=citta,comando=comando)
AMB_L=dict(mare=-27,vento=-32,pioggia=-27,bosco=-33,giungla=-30,deserto=-31,gelo=-28,citta=-32,comando=-35)
# ---------- squilli d'orchestra ----------
def squilli(solo=None):
    import musica as M
    def suona(bpm,ch,fn,sec,s=0):
        o=M.O(ch,4,50+s);fn(o);x=o.rendi(bpm,0,coda=3);x=x[:,:n_(sec)];k=n_(sec*.35);x[:,-k:]*=np.linspace(1,0,k)**1.3;return x
    def conquista(o):
        o.linea('corno','D4:.5 D4:.5 A4:1 | D5:4',0,.86);o.linea('tromba','D4:.5 D4:.5 A4:1 | D5:4',0,.7);o.linea('tbn','D3:1 A3:1 | D4:4',0,.66);o.nota('timp',2,2,38,.9);o.nota('kit',2,3,49,.5);o.rullo('drum',38,.9,1.1,.2,.6);o.nota('vln',2,3,74,.6);o.nota('vln',2,3,78,.55)
    def perduta(o):
        o.linea('tbn','D4:.5 C4:.5 Bb3:1 | A3:3',0,.7);o.linea('arco','F4:1 D4:1 | C#4:3',0,.66);o.nota('timp',2,2,33+12,.8);o.nota('cb',2,3,33,.8)
    def capitale(o):
        for b,c in((0,'Dm'),(2,'Bb'),(4,'D')):
            for m in[mid_ for mid_ in map(M.mid,M.CH[c].split())]:
                d=2 if b<4 else 4;o.nota('tbn',b,d,m if m>38 else m+12,.8);o.nota('corno',b,d,m+12 if m<50 else m,.8);o.nota('vln',b,d,m+12,.7);o.nota('coro',b,d,m+12 if m<50 else m,.7)
            o.nota('timp',b,2,38 if c!='Bb' else 46,.95);o.nota('kit',b,4,49,.7)
        o.linea('tromba','D5:1.5 E5:.5 | F5:1 D5:1 | F#5:4',0,.8);o.rullo('drum',38,3,1,.2,.7)
    def tradim(o):
        for m in(38,44,50,56,59,62):o.nota('tbn',0,1.6,m,.95);o.nota('trem',0,4,m+12,.8)
        o.nota('timp',0,2,38,1);o.nota('kit',0,3,49,.6);o.nota('camp',.05,4,50,.7);o.linea('cello','-:1.5 G#3:1 G3:2',0,.6)
    def nuovo(o):
        o.nota('timp',0,1.5,38,.7);o.nota('timp',1,2,45,.6);o.linea('corno','D3:1 A3:3',0,.6);o.nota('cb',0,3,38,.6);o.nota('kit',1,3,51,.3)
    def allarme(o):
        for k in range(3):o.stab([k*.5],.75,'tromba',.3);o.stab([k*.5],.8)
        o.rullo('timp',38,1.5,2,.4,.9);o.nota('trem',1.5,3,62,.7);o.nota('trem',1.5,3,63,.6)
    def trofeo(o):
        o.linea('tromba','D5:.33 D5:.33 D5:.34 F#5:1 A5:2',0,.8);o.linea('corno','A4:1 D5:1 F#5:2',0,.75);o.arpeggio('camp',0,2,.6,.25,(1,2,3,2));o.rullo('drum',38,0,1,.2,.6);o.nota('kit',2,3,49,.6);o.nota('timp',2,2,38,.8)
    def svela(o):
        for k,n in enumerate('D4 F4 A4 D5 F5 A5 D6'.split()):o.nota('arpa',k*.09,2,M.mid(n),.45+.05*k)
        o.nota('celesta',.65,2,86,.4);o.nota('timp',.65,1.5,38,.4);o.nota('trem',0,1.2,62,.3)
    D={'conquista':(112,['Dm','D'],conquista,3.4),'perduta':(84,['Dm','A'],perduta,3.4),'capitale':(92,['Dm','D'],capitale,5.4),'tradimento':(76,['Dm','Dm'],tradim,4.4),'round':(84,['Dm','Dm'],nuovo,3.),'allarme':(112,['Dm','Dm'],allarme,3.2),'trofeo':(104,['D','D'],trofeo,3.4),'svela':(90,['Dm','Dm'],svela,2.4)}
    if solo is None:return list(D)
    return solo,(lambda x:x/np.abs(x).max()*.8)(suona(*D[solo],list(D).index(solo)))
# ---------- telefoni ----------
def piccolo(x,scarto):
    """gli altoparlanti di un telefono tagliano sotto i 400 Hz: un cannone fatto solo di bassi sparirebbe.
    Si rinforzano i medi e si aggiungono le armoniche del corpo, che fanno immaginare all'orecchio il basso che manca"""
    w=n_(.05);m=lambda z:10*np.log10(max((z[i:i+w]**2).mean() for i in range(0,max(1,len(z)-w),w//2))+1e-12);x=x/np.abs(x).max();alto=hp(hp(x,420),420);c=lp(x,320);e=np.sqrt(np.maximum(lp(c**2,30),1e-9));ar=bp(np.tanh(c/(e+.02)*1.6)*e,420,2600);ar=ar/(np.abs(ar).max()+1e-9)*.5;x=x-.35*lp(x,140);g=0
    if m(alto)<m(x)-scarto:
        for g in np.arange(0,8,.2):
            y=x+g*alto+min(1,g*.35)*ar
            if m(hp(hp(y,420),420))>=m(y)-scarto:break
        x=caldo(norm(y,1),1.6)
    return x
SCURI=dict(tuono=15,lontano=14,raf_lont=13,aereo_lont=14,eli_lont=14)
# ---------- banchi ----------
# nome: [varianti], volume dB. 'base' serve subito, 'guerra' si carica dopo
BASE=dict(tap=([lambda v=v:tocco(v) for v in range(3)],-17),order=([timbro],-9),foglio=([lambda v=v:carta_(v) for v in range(3)],-15),strappo=([strappo],-13),card=([carta_gira],-9),news=([macchina],-12),telex=([telescrivente],-14),msg=([telegrafo],-16),telefono=([telefono],-15),knock=([lambda v=v:dado(v) for v in range(6)],-9),dice=([lancio,lancio],-8),scuoti=([scuoti,scuoti],-13),build=([fabbrica],-14),monete=([monete],-15),tic=([lambda v=v:orologio(v) for v in(0,1)],-13))
GUERRA=dict(fucile=([lambda v=v:fucile(v) for v in range(4)],-10),mitra=([lambda v=v:raffica(9,[5,7,6][v],v) for v in range(3)],-10),mitra_m=([lambda v=v:raffica(12.5,[4,6,8][v],v,1) for v in range(3)],-10),cannone=([lambda v=v:cannone(v) for v in range(3)],-6),obice=([lambda v=v:cannone(v,1.45) for v in range(3)],-5),navale=([lambda v=v:cannone(v,1.9) for v in range(2)],-4),siluro=([siluro],-11),razzo=([razzo],-8),fischio=([lambda:fine(fischio(0))],-16),
 scoppio=([lambda v=v:scoppio(v,.75) for v in range(4)],-6),boom=([lambda v=v:scoppio(v,1.35) for v in range(2)],-3),acqua=([lambda v=v:acqua(v) for v in range(3)],-8),rimbalzo=([lambda v=v:rimbalzo(v) for v in range(3)],-17),metallo=([lambda v=v:metallo(v) for v in range(2)],-13),nuke=([atomica],-1),orecchie=([orecchie],-22),
 marcia=([marcia],-12),cavalli=([cavalli],-10),carri=([carri],-9),camion=([camion],-12),aereo=([lambda:aereo(2400,3)],-11),biplano=([lambda:aereo(1300,2,3.4)],-12),reattore=([reattore],-9),elicottero=([elicottero],-10),nave=([nave],-10),sonar=([sonar],-13),treno=([treno],-9),sirena=([sirena],-15),
 tuono=([lambda v=v:tuono(v) for v in range(2)],-8),lontano=([lambda v=v:lontano(v) for v in range(3)],-9),raf_lont=([lambda v=v:raf_lont(v) for v in range(2)],-16),aereo_lont=([aereo_lont],-17),eli_lont=([lambda:elicottero(4.5,0)],-16),gabbiano=([lambda v=v:gabbiano(v) for v in range(2)],-20),lupo=([lupo],-22))
def banco(q):
    nome,D,seme,*SQ=q;global R;R=np.random.default_rng(seme);o=[];pos=.12;I={};dopo=.1
    if D=='squilli':L=[(k,[x],-5) for k,x in SQ[0]]
    else:L=[(k,[np.atleast_2d(f()) for f in fs],v) for k,(fs,v) in (BASE if D=='base' else GUERRA).items()]
    ca=2 if D=='squilli' else 1;t0=np.zeros((ca,n_(pos)));t0[:,n_(.01):n_(.0115)]=.7;tot=[t0] # impulso d'inizio: il gioco lo cerca per sapere il ritardo del decodificatore
    for k,V,v in L:
        I[k]=[]
        for x in V:
            x=hp(x,28);x=piccolo(x[0],SCURI.get(k,8))[None] if ca==1 else x;x=x/np.abs(x).max()*db(v);b=n_(.003);x[:,-b:]*=np.linspace(1,0,b);I[k].append([round(pos,4),round(x.shape[1]/SR,4)]);tot.append(x);tot.append(np.zeros((ca,n_(dopo))));pos+=x.shape[1]/SR+n_(dopo)/SR
    y=np.concatenate(tot,1);salva(y,WWW+f'audio/{nome}.mp3',{'base':80,'guerra':80,'squilli':96}[D],32000 if D!='squilli' else 32000);return nome,I,y
def ambiente(q):
    k,seme=q;global R;R=np.random.default_rng(seme);x=anello(AMB[k]);x=limita(x*db(AMB_L[k]+9-livello(x)),.8);w=n_(.4);salva(np.concatenate([x[:,-w:],x,x[:,:w]],1),WWW+f'audio/amb_{k}.mp3',56);return k,x
if __name__=='__main__':
    solo=sys.argv[1] if len(sys.argv)>1 else None;out=solo
    with ProcessPoolExecutor(4) as e:
        Q=e.map(squilli,squilli());B=e.map(banco,[('fx','base',11),('guerra','guerra',12)]);A=e.map(ambiente,[(k,70+j) for j,k in enumerate(AMB)]);B=list(B)+[banco(('squilli','squilli',13,list(Q)))];A=list(A)
    err=[]
    for nome,I,y in B:
        for k,V in I.items():
            for a,d in V:
                s=y[:,n_(a):n_(a+d)];print(f"{nome:8}{k:12}{d:5.2f}s picco {20*np.log10(np.abs(s).max()):6.1f}  rms {10*np.log10((s**2).mean()):6.1f}")
                if not np.isfinite(s).all():err.append(k)
    for k,x in A:print(f"amb {k:9} lufs {livello(x):.1f} picco {np.abs(x).max():.2f} chiusura {np.abs(x[:,0]-x[:,-1]).max()/np.abs(np.diff(x)).max():.2f} larghezza {1-np.corrcoef(x)[0,1]:.2f}")
    D=json.load(open(QUI+'/durate.json')) if os.path.exists(QUI+'/durate.json') else {}
    open(WWW+'js/cues.js','w').write("// Generato da tools/audio: durata esatta dei cicli (0: si suona una volta) e posizione di ogni suono nei banchi [inizio, durata]\nexport const LEN="+json.dumps(D,separators=(',',':'))+";\nexport const FX="+json.dumps({n:I for n,I,_ in B},separators=(',',':'))+";\nexport const AMB=24;\n")
    if out:
        os.makedirs(out,exist_ok=True)
        for nome,I,y in B:np.save(f'{out}/{nome}.npy',y);json.dump(I,open(f'{out}/{nome}.json','w'))
        for k,x in A:np.save(f'{out}/amb_{k}.npy',x)
    print('ERRORI '+str(err) if err else 'OK');sys.exit(bool(err))
