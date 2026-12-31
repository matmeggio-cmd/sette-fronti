"""Strumenti elettronici nostri per il futuro e per la città assediata: onde a tavola, filtri che si muovono, battiti.
Ogni voce riceve [(istante, durata, nota, forza 0..1)] in secondi e restituisce stereo."""
import numpy as np
from base import *
R=np.random.default_rng(77);N_=4096;FASE=np.arange(N_)/N_
def tavola(f,taglio,pend=1.,dispari=0):
    """un giro d'onda con le sole armoniche che servono: niente fischi di troppo"""
    H=max(1,min(200,int(13000/f)));h=np.arange(1,H+1);a=h**-pend/np.sqrt(1+(h*f/taglio)**6)
    if dispari:a=a*(h%2)
    return (a[:,None]*np.sin(2*np.pi*np.outer(h,FASE))).sum(0)
def leggi(t,f,n,fase=0.):
    p=(fase+(np.cumsum(np.broadcast_to(f,(n,)))/SR))%1*N_;i=p.astype(int);q=p-i;return t[i%N_]*(1-q)+t[(i+1)%N_]*q
def inv(n,a,r,su=1.):
    """attacco e rilascio morbidi"""
    e=np.ones(n);k=min(n,int(a*SR));e[:k]=np.linspace(0,1,k)**su;k=min(n,int(r*SR));e[-k:]*=np.linspace(1,0,k)**1.6;return e
def voce(fn,coda):
    def f(note,sec):
        global R;R=np.random.default_rng(77+len(note));o=np.zeros((2,int(sec*SR)));memo={}
        for t,d,m,v in note:
            k=(m,round(d,3),round(v,2));x=memo.get(k)
            if x is None:x=memo[k]=fn(440*2**((m-69)/12),int((d+coda)*SR),v,d)
            a=int(t*SR);n=min(x.shape[1],o.shape[1]-a)
            if n>0:o[:,a:a+n]+=x[:,:n]*v
        return o
    return f
def _tappeto(f,n,v,d):
    """dodici onde appena scordate, larghe, con un filtro che respira"""
    A,Z=tavola(f,650),tavola(f,2600);t=np.arange(n)/SR;w=.5+.5*np.sin(2*np.pi*.11*t+R.random()*6);o=np.zeros((2,n))
    for c in(0,1):
        for k in range(6):q=f*2**(R.normal(0,7)/1200);p=R.random();o[c]+=leggi(A,q,n,p)*(1-w*.55)+leggi(Z,q,n,p)*w*.55
    return o*inv(n,.55,1.1)*.05
def _goccia(f,n,v,d):
    """nota pizzicata: brillante all'inizio, scura mentre si spegne"""
    t=np.arange(n)/SR;A,Z=tavola(f,900),tavola(f,5200);b=np.exp(-t/.07);p=R.random();q=f*1.004;x=np.stack([leggi(Z,f,n,p)*b+leggi(A,f,n,p)*(1-b),leggi(Z,q,n,p)*b+leggi(A,q,n,p)*(1-b)]);return x*np.exp(-t/.24)*inv(n,.002,.05)*.22
def _vetro(f,n,v,d):
    """voce che canta: quasi pura, con un tremolio che arriva tardi"""
    t=np.arange(n)/SR;q=f*(1+.0045*np.minimum(1,t/.8)*np.sin(2*np.pi*5.1*t));x=leggi(tavola(f,1500,1.7),q,n)+.35*leggi(tavola(f,2600,1.2,1),q*1.0025,n);y=np.stack([x,np.roll(x,int(.011*SR))]);return y*inv(n,.05,.5)*.24
def _basso(f,n,v,d):
    t=np.arange(n)/SR;A,Z=tavola(f,260),tavola(f,1300);b=np.exp(-t/.11);x=sum(leggi(Z,f*q,n,p)*b+leggi(A,f*q,n,p)*(1-b*.5) for q,p in((1,.0),(1.006,.3)));x=np.tanh(x*.9)*.42+.32*np.sin(2*np.pi*f*t);x*=inv(n,.004,.05);return np.stack([x,x])
def _morso(f,n,v,d):
    """basso storto e sporco: due seghe che battono, dentro una saturazione"""
    t=np.arange(n)/SR;Z=tavola(f,1900);x=leggi(Z,f,n)+leggi(Z,f*1.013,n,.2)+.6*leggi(Z,f*.5,n);x=np.tanh(x*1.7);x=lp(x,1500)*.34*inv(n,.005,.06);return np.stack([x,np.roll(x,90)])
def _ottone(f,n,v,d):
    """ottone elettronico: il filtro si apre e si richiude"""
    t=np.arange(n)/SR;A,Z=tavola(f,500),tavola(f,3600);w=np.interp(t,[0,.09,.3,max(.31,d)],[0,1,.62,.3]);o=np.zeros((2,n))
    for c in(0,1):
        for k in range(3):q=f*2**(R.normal(0,6)/1200);p=R.random();o[c]+=leggi(A,q,n,p)*(1-w)+leggi(Z,q,n,p)*w
    return o*inv(n,.03,.12)*.1
def _colpi(f,n,v,d):
    """batteria elettronica: 36 cassa, 38 rullante, 42 e 46 piatti, 60 ticchettio, 50 tonfo, 72 metallo"""
    m=int(round(69+12*np.log2(f/440)));n=int({36:.4,38:.34,42:.09,46:.3,60:.06,50:.7,72:1.6}[m]*SR);t=np.arange(n)/SR;r=R.standard_normal(n);r2=R.standard_normal(n)
    if m==36:x=np.sin(2*np.pi*np.cumsum(46+150*np.exp(-t/.022))/SR)*np.exp(-t/.13)*1.15+hp(r,2500)*np.exp(-t/.003)*.25;x=np.tanh(x*1.5)*.8;y=x
    elif m==38:x=bp(r,900,7000)*np.exp(-t/.075)*.55+np.sin(2*np.pi*np.cumsum(180+90*np.exp(-t/.02))/SR)*np.exp(-t/.06)*.6;y=.8*x+.2*bp(r2,900,7000)*np.exp(-t/.09)
    elif m in(42,46):k=.018 if m==42 else .085;x=hp(r,7000)*np.exp(-t/k)*.3;y=hp(r2,7000)*np.exp(-t/k)*.3
    elif m==60:x=np.sin(2*np.pi*2300*t)*np.exp(-t/.006)*.35+hp(r,4000)*np.exp(-t/.003)*.2;y=x*.6
    elif m==50:x=np.sin(2*np.pi*np.cumsum(62+70*np.exp(-t/.05))/SR)*np.exp(-t/.24)+lp(r,420)*np.exp(-t/.08)*.7;y=x
    else:
        x=sum(np.sin(2*np.pi*q*t+R.random()*6)*np.exp(-t/z)*a for q,z,a in((431,.5,.3),(977,.4,.25),(1463,.3,.2),(2371,.22,.16),(3307,.15,.1)))*np.minimum(1,t/.004);y=np.roll(x,140)*.9
    return np.stack([x,y])*inv(n,.0004,.02)
def _cuore(f,n,v,d):
    """due colpi sordi; il secondo più breve. Un poco di medi, o dal telefono non si sente"""
    n=int(.9*SR);t=np.arange(n)/SR;o=np.zeros(n)
    for a,g,q in((0,1,52),(.23,.72,60)):
        u=np.maximum(0,t-a);on=t>=a;o+=on*g*(np.sin(2*np.pi*np.cumsum(q+48*np.exp(-u/.03))/SR)*np.exp(-u/.085)*np.minimum(1,u/.004)+lp(R.standard_normal(n),330)*np.exp(-u/.03)*1.1)
    return np.stack([o,o])*.8
def _fiato(f,n,v,d):
    """vento dentro un corridoio, intonato appena"""
    t=np.arange(n)/SR;o=[]
    for c in(0,1):r=R.standard_normal(n);o.append(bp(r,f*.94,f*1.06,2)*3.+bp(r,f*1.96,f*2.05,2)*1.4+lp(r,240)*.16)
    return np.stack(o)*np.sin(np.pi*np.arange(n)/n)**1.3*.5
def _raschio(f,n,v,d):
    """lamiera trascinata: cigolio che scivola di un tono"""
    t=np.arange(n)/SR;q=f*(1+.09*np.sin(2*np.pi*.37*t)+.012*np.interp(t*23,np.arange(int(t[-1]*23)+3),R.standard_normal(int(t[-1]*23)+3)));g=np.interp(t*11,np.arange(int(t[-1]*11)+3),R.random(int(t[-1]*11)+3))**2
    x=(np.tanh(np.sin(2*np.pi*np.cumsum(q)/SR)*2.2)*.5+np.sin(2*np.pi*np.cumsum(q*2.76)/SR)*.4)*g+bp(R.standard_normal(n),f*2,f*5)*g*.25;x=bp(x,350,3800)*np.sin(np.pi*np.arange(n)/n);return np.stack([x,np.roll(x,int(.017*SR))])*.3
V=dict(tappeto=voce(_tappeto,1.1),goccia=voce(_goccia,.7),vetro=voce(_vetro,.5),basso=voce(_basso,.05),morso=voce(_morso,.06),ottone=voce(_ottone,.12),colpi=voce(_colpi,.1),cuore=voce(_cuore,.1),fiato=voce(_fiato,.3),raschio=voce(_raschio,.2))
# effetti sul suono intero
def eco(sec,q=.42,n=5,scuro=2600):
    """ripetizioni che rimbalzano da un orecchio all'altro e si scuriscono"""
    def f(x):
        o=x.copy();y=x
        for k in range(n):
            y=lp(y[::-1],scuro)*q;a=int(sec*(k+1)*SR)
            if a<x.shape[1]:o[:,a:]+=y[:,:x.shape[1]-a]
        return o
    return f
def con(v,*F):
    def g(note,sec):
        x=v(note,sec)
        for q in F:x=q(x)
        return x
    return g
def nastro(cent=16,hz=.55):
    """nastro vecchio: l'altezza ondeggia"""
    def f(x):
        n=x.shape[1];t=np.arange(n)/SR;p=np.arange(n)+cent/1200*np.log(2)*SR/(2*np.pi*hz)*(np.sin(2*np.pi*hz*t)+.35*np.sin(2*np.pi*hz*3.7*t));return hp(lp(np.stack([np.interp(p,np.arange(n),c) for c in x]),4200),160)
    return f
def scuro(f):return lambda x:lp(x,f)
