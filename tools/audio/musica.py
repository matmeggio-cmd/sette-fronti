"""Colonna sonora originale, scritta qui nota per nota. Un tema in re minore torna in tutte le guerre, vestito con gli strumenti di ognuna.
Uso: npm run music [brano ...]   (servono fluidsynth, musescore-general-soundfont, ffmpeg, numpy, scipy)"""
import sys,re,json,os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from base import *
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def mid(s):
    m=re.match(r'^([A-G])([#b]?)(-?\d)$',s);return NN[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def mel(s):
    o=[]
    for q in re.split(r'[\s|]+',s.strip()):
        n,d=q.split(':');o.append((None if n=='-' else [mid(x) for x in n.split('+')],float(d)))
    return o
# accordi: basso, poi tre voci condotte per gradi vicini
CH={'Dm':'D2 A3 D4 F4','Bb':'Bb1 Bb3 D4 F4','F':'F2 A3 C4 F4','C':'C2 G3 C4 E4','Gm':'G2 Bb3 D4 G4','A':'A1 A3 C#4 E4','D':'D2 A3 D4 F#4','G':'G2 B3 D4 G4','Bm':'B1 B3 D4 F#4','Am':'A1 A3 C4 E4','Dm9':'D2 A3 E4 F4','Bbm7':'Bb1 A3 D4 F4','Em7b5':'E2 G3 Bb3 D4','A7':'A1 G3 C#4 E4','Dsus':'D2 A3 D4 G4','Gm6':'G2 Bb3 D4 E4','Ebm':'Eb2 G3 Bb3 Eb4'}
# strumenti: programma, settore (posizione nella sala), volume dB
I={'vln':(48,'archi',0),'vla':(48,'archi',-2),'arco':(49,'archi',0),'trem':(44,'archi',0),'pizz':(45,'archi',2),'cello':(42,'solo',0),'violino':(40,'solo',0),'cb':(43,'bassi',0),'arpa':(46,'arpa',2),'corno':(60,'ottoni',0),'tromba':(56,'ottoni',-3),'sord':(59,'solo',-1),'tbn':(57,'ottoni',-1),'tuba':(58,'bassi',0),'coro':(52,'coro',-1),'timp':(47,'timp',3),'camp':(14,'arpa',-2),'fisa':(21,'solo',-5),'piano':(0,'arpa',0),'flauto':(73,'solo',0),'bambu':(77,'solo',-4),'zither':(107,'arpa',0),'dulc':(15,'arpa',-1),'chit':(27,'chit',0),'mute':(28,'chit',0),'over':(29,'chit',-1),'basso':(33,'bassi',-3),'organo':(16,'chit',-7),'vibra':(11,'arpa',1),'clar':(71,'solo',-1),'synb':(38,'bassi',-3),'seq':(80,'chit',-12),'pad':(89,'coro',-4),'celesta':(8,'arpa',0),'armon':(22,'solo',-6),'taiko':(116,'timp',2),'tom':(117,'perc',0),'legno':(115,'perc',-3),'drum':(-48,'perc',0),'kit':(-0,'kit',-1)}
# settore: quanta sala, quanto secco, bilanciamento
ST={'archi':(.55,.8,0),'solo':(.42,.9,.08),'bassi':(.22,.95,.05),'arpa':(.5,.8,-.18),'ottoni':(.6,.7,.12),'coro':(.7,.55,0),'timp':(.5,.75,.05),'perc':(.4,.8,-.06),'chit':(.28,.9,-.1),'kit':(.18,.95,0)}
class O:
    """orchestra: raccoglie le note di un brano"""
    def __init__(s,ch,per=4,seme=1):s.ch=ch;s.per=per;s.n={};s.r=np.random.default_rng(seme);s.L=len(ch)*per;s.exp={}
    def ac(s,b):return [mid(x) for x in CH[s.ch[int(b//s.per)%len(s.ch)]].split()]
    def nota(s,i,b,d,m,v,uman=.012):
        t=b+s.r.normal(0,uman)*(b>0.01);s.n.setdefault(i,[]).append((max(0,t),d,int(m),int(np.clip(v*127*(1+s.r.normal(0,.05)),6,127))))
    def linea(s,i,t,b,v,tr=0,leg=1.03):
        q=mel(t);T=sum(d for _,d in q);x=0
        for ms,d in q:
            if ms:
                for m in ms:s.nota(i,b+x,d*leg,m+tr,v*(.9+.18*np.sin(np.pi*min(1,(x+d/2)/T)))*(1.04 if x%s.per==0 else 1),.008)
            x+=d
        s.fraseg(i,b,T)
    def fraseg(s,i,b,T):
        for k in range(0,int(T),8):s.exp.setdefault(i,[]).append((b+k,min(8,T-k)))
    def tappeto(s,v,a=0,z=None,alti='vln',bassi='cb',ott=0,mezzo=True):
        for j in range(int(a//s.per),int((z or s.L)//s.per)):
            b=j*s.per;c=s.ac(b);d=s.per*1.02
            if bassi:s.nota(bassi,b,d,c[0]+12*(c[0]<28)*0+(12 if bassi=='cb' and c[0]<28 else 0),v*.95);s.nota('vla' if mezzo else bassi,b,d,c[0]+12,v*.7)
            for m in c[1:]:s.nota(alti,b,d,m+ott,v*.82)
        s.fraseg(alti,a,(z or s.L)-a)
    def arpeggio(s,i,a,z,v,passo=.5,sch=(0,2,1,3,2,1,3,2),ott=0):
        k=0;b=a
        while b<z-1e-6:
            c=s.ac(b);j=sch[k%len(sch)]
            if j is not None:s.nota(i,b,passo*2.2,c[j]+(12 if j else 24)+ott,v*(1 if k%len(sch)==0 else .76))
            k+=1;b+=passo
    def ost(s,i,sch,passo,v,a=0,z=None,ott=0,corto=.7,acc=4):
        """disegno ostinato: gradi in semitoni sopra il basso; '3' = terza dell'accordo"""
        k=0;b=a
        while b<(z or s.L)-1e-6:
            c=s.ac(b);q=sch[k%len(sch)]
            if q is not None:
                if q=='3':q=next((x for x in((m-c[0])%12 for m in c[1:]) if x in(3,4)),3)
                s.nota(i,b,passo*corto,c[0]+12+ott+q,v*(1 if k%acc==0 else .74),.006)
            k+=1;b+=passo
    def colpi(s,i,m,L,v,a=0,z=None,ogni=None,d=1.):
        """percussioni: L = [(battito, forza)] ripetuto ogni 'ogni' battiti"""
        o=ogni or s.per;b=a
        while b<(z or s.L)-1e-6:
            for t,f in L:
                if b+t<(z or s.L):s.nota(i,b+t,d,s.ac(b+t)[0]+(12 if s.ac(b+t)[0]<33 else 0) if m=='r' else m,v*f,.005)
            b+=o
    def rullo(s,i,m,b,d,v0,v1,passo=.125):
        for k in range(int(d/passo)):s.nota(i,b+k*passo,passo*1.5,m,v0+(v1-v0)*k*passo/d,.004)
    def stab(s,L,v,i='tbn',d=.45,ott=0):
        for b in L:
            c=s.ac(b);
            for m in(c[0]+12,c[0]+19,c[1]+ott,c[2]+ott):s.nota(i,b,d,m,v,.004)
    def rendi(s,bpm,giro,coda=5.,sala_=None,lung=None):
        """un settore alla volta; nei cicli si suona due volte e si tiene la seconda, con le code della prima"""
        B=60/bpm;L=(lung or s.L);S=2 if giro else 1;sec=L*B*S+coda;bus={}
        for i,N in s.n.items():
            pg,st,g,*fx=I[i]
            if callable(pg): # voce costruita da noi (voci.py): riceve le note in secondi
                bus[st]=bus.get(st,0)+pg([((h*L+t)*B,d*B,m,v/127) for h in range(S) for t,d,m,v in N],sec)*db(g);continue
            ev=[];ch=9 if pg<=0 else 0
            ev.append((0,bytes([0xC0|ch,abs(pg)])));ev.append((0,bytes([0xB0|ch,7,110])))
            if st in('archi','solo','ottoni','coro'):ev.append((0,bytes([0xB0|ch,11,100])))
            for h in range(S):
                for b,d in s.exp.get(i,[]):
                    for k in range(9):ev.append((h*L+b+d*k/9,bytes([0xB0|ch,11,int(84+36*np.sin(np.pi*k/8.5))])))
                for t,d,m,v in N:ev.append((h*L+t,bytes([0x90|ch,m,v])));ev.append((h*L+max(t+.05,t+d),bytes([0x80|ch,m,0])))
            x=synth(ev,bpm,sec)*db(g)
            for q in fx:x=q(x)
            bus[st]=bus.get(st,0)+x
        out=0;ir=sala(**(sala_ or{}))
        for st,x in bus.items():
            w,dr,p=ST[st]
            if st=='bassi':x=hp(x,38)
            elif st in('archi','solo','coro'):x=hp(x,90)
            elif st in('timp',):x=hp(x,40)
            x=x*np.array([[1-max(0,p)],[1+min(0,p)]]);y=conv(x,ir)[:,:x.shape[1]];out=out+x*dr+hp(y,140)*w*.9
        out=out+.45*hp(out,2300,1)-.22*lp(out,130,1)
        n=int(round(L*B*SR))
        if not giro:return out
        x=out[:,n:2*n].copy();w=int(.03*SR);f=np.linspace(0,1,w);x[:,-w:]=x[:,-w:]*(1-f)+out[:,n-w:n]*f;return x # la fine sfuma in ciò che precede l'inizio: il ciclo non scatta
TEMA='D4:1.5 E4:.5 F4:2 | A4:3 G4:1 | F4:1.5 E4:.5 D4:2 | E4:4 | D4:1.5 F4:.5 A4:2 | C5:2 Bb4:1 A4:1 | G4:1.5 F4:.5 E4:1 C#4:1 | D4:4'
RISP='A4:2 C5:2 | Bb4:1.5 A4:.5 G4:2 | A4:1.5 G4:.5 F4:1 E4:1 | F4:2 G4:2 | A4:2 D5:2 | C5:1.5 Bb4:.5 A4:2 | G4:1.5 F4:.5 E4:1 C#4:1 | D4:4'
A8=['Dm','F','Bb','A','Dm','F','Gm','Dm'];B8=['F','Gm','Dm','C','Dm','F','Gm','Dm'];P8=['Dm','Bb','F','C','Gm','Dm','Bb','A']
TAT=[(0,1),(.75,.45),(1,.8),(1.5,.4),(1.75,.5),(2,.9),(2.75,.4),(3,.8),(3.25,.45),(3.5,.55),(3.75,.6)]
C={}
def brano(nome,bpm,ch,per=4,giro=1,seme=1,lufs=-19,sala=None,curva=None,dura=0):
    def f(fn):C[nome]=dict(bpm=bpm,ch=ch,per=per,giro=giro,fn=fn,seme=seme,lufs=lufs,sala=sala,curva=curva,dura=dura);return fn
    return f
# ---------- temi comuni e Seconda guerra mondiale ----------
@brano('menu',66,A8+B8+A8,seme=2)
def _(o):
    o.tappeto(.42,0,32);o.linea('corno',TEMA,0,.62);o.arpeggio('arpa',0,32,.4)
    o.tappeto(.55,32,64);o.linea('vln',RISP,32,.74,12);o.linea('cello',RISP,32,.5);o.linea('corno','F3:4 | G3:4 | F3:4 | D3:2 E3:2 | F3:4 | A3:4 | G3:2 A3:2 | A3:4',32,.5)
    o.colpi('drum',38,TAT,.2,32,64);o.colpi('timp','r',[(0,.6),(2.5,.3)],.75,32,64)
    o.tappeto(.66,64,96);o.linea('tromba',TEMA,64,.66,12);o.linea('corno',TEMA,64,.74);o.linea('vln',RISP,64,.62,12);o.tappeto(.36,64,88,'coro',None,0)
    o.colpi('drum',38,TAT,.36,64,92);o.colpi('timp','r',[(0,.9),(1.5,.4),(2,.6),(3.5,.4)],.8,64,92)
    for b in(30,62):o.rullo('timp',45,b,2,.2,.6);o.rullo('drum',38,b,2,.1,.42)
    o.nota('kit',32,4,49,.42);o.nota('kit',64,4,49,.6)
# il film d'apertura (intro.js): un battito dura 0,7 s. Seconda battuta: sette note, una per capitale. Terza, a 5,6 s: il colpo di cannone e il tema a piena orchestra
@brano('apertura',60/.7,['Dm','A7','Dm','F','Gm','Dm'],giro=0,seme=9,lufs=-15.5,dura=18.6,curva=[(0,-1),(2.8,-3),(5.2,-1.5),(5.36,-9),(5.585,-9),(5.6,3),(7,1.5),(9,0)])
def _(o):
    # attesa: pedale di re, archi che tremano, un cuore che batte, il tema appena accennato nel grave
    o.nota('cb',0,8,38,.72);o.nota('tuba',0,4,38,.4);o.nota('camp',0,4,38,.5);o.nota('timp',0,2,38,.7)
    for m in(50,57):o.nota('trem',0,4.1,m,.5)
    for m in(50,56,57,64):o.nota('trem',4,3.5,m,.72)
    for m in(50,57):o.nota('coro',0,4,m,.42)
    o.linea('cello','D3:1.5 E3:.5 F3:2',0,.8);o.linea('corno','-:2 D3:1.5 E3:.5',0,.6)
    for k in range(30):o.nota('arco',k*.25,.17,38 if k%4 else 50,.34+.017*k,.004)
    for k in range(30):o.nota('vla',k*.25,.17,50+(0,0,7,0,8,0,7,0)[k%8],.2+.016*k,.004)
    for b,v in((1,.45),(1.5,.6),(2,.5),(3,.55),(3.5,.75)):o.nota('timp',b,1,38,v,.004);o.nota('taiko',b,1,38,v*.9,.004)
    # sette colpi che salgono, l'ultimo resta sospeso
    for k,(m,b) in enumerate(zip((62,64,65,68,69,70,73),(50,49,50,53,45,46,45))):
        t=4+k*.5;v=.66+.05*k
        for i,q in(('corno',m),('tbn',m-12),('tromba',m),('arco',m+12),('cello',b)):o.nota(i,t,.62 if k<6 else 1,q,v*(.8 if i=='tromba' else 1),.003)
        o.nota('timp',t,.8,b if b>40 else b+12,.62+.05*k,.003);o.nota('taiko',t,1,38,.6+.06*k,.003)
    o.rullo('drum',38,5.5,2.35,.08,.72);o.rullo('timp',45,6.5,1.35,.25,.85);o.rullo('kit',59,7,.9,.1,.5)
    # l'alba: colpo di tutta l'orchestra, poi il tema del menu, largo e con passo di marcia
    o.nota('kit',8,6,49,.95);o.nota('kit',8,6,57,.8);o.nota('camp',8,5,50,.8)
    for t,v in((0,1),(.08,.8)):o.nota('timp',8+t,3,38,v,.002);o.nota('taiko',8+t,3,36,v,.002)
    T='D4:1.5 E4:.5 F4:2 | A4:3 G4:1 | G4:1.5 F4:.5 E4:1 C#4:1 | D4:5'
    o.linea('corno',T,8,.95);o.linea('tromba',T,8,.86,12);o.linea('tbn',T,8,.9,-12);o.linea('vln',T,8,.86,24);o.linea('arco',T,8,.8,12)
    o.linea('tuba','D2:4 | F2:4 | G2:2 A2:2 | D2:5',8,.9);o.linea('cb','D2:4 | F2:4 | G2:2 A2:2 | D2:5',8,.95)
    for b,L in((8,(50,57,62,65)),(12,(53,57,60,65)),(16,(50,55,58,62)),(18,(49,52,57,64)),(20,(50,57,62,69))):
        for m in L:o.nota('coro',b,4 if b not in(16,18) else 2,m+12,.72);o.nota('tbn',b,(4 if b not in(16,18) else 2)*.96,m,.7)
    for k in range(48):
        c=o.ac(8+k*.25);o.nota('arco',8+k*.25,.17,c[0]+(24 if c[0]<34 else 12)+(0,0,7,0,12,0,7,0)[k%8],.78 if k%4==0 else .58,.004)
    o.colpi('drum',38,TAT,.62,8,20);o.colpi('timp','r',[(0,1),(1.5,.6),(2,.75),(3,.6),(3.5,.7)],.9,8,20);o.colpi('taiko',38,[(0,1),(1.5,.6),(2,.85),(3.5,.7)],.9,8,20)
    o.nota('kit',12,4,49,.6);o.nota('kit',16,4,49,.6);o.rullo('drum',38,18,2,.2,.75);o.rullo('timp',45,18,2,.3,.9)
    o.nota('kit',20,5,49,.95);o.nota('timp',20,3,38,1);o.nota('taiko',20,3,36,1);o.nota('camp',20,4,50,.7);o.arpeggio('arpa',20,24,.4)
@brano('calma',72,P8+A8,seme=3,lufs=-21)
def _(o):
    o.tappeto(.4);o.arpeggio('arpa',0,64,.36);o.linea('vln','A4:4 | F4:2 G4:2 | A4:4 | G4:4 | Bb4:2 A4:2 | F4:4 | D4:2 F4:2 | E4:4',0,.4,12);o.linea('corno',TEMA,32,.46);o.linea('clar','- :4'.replace(' ','')+' | D5:1 C5:1 Bb4:2 | -:4 | E4:1 G4:1 C5:2 | -:4 | F4:1 A4:1 D5:2 | -:4 | C#5:4',0,.4)
@brano('tensione',72,P8+A8,seme=4)
def _(o):
    o.ost('arco',[0,0,7,0,0,7,0,12],.5,.62,ott=0);o.ost('cb',[0,None,None,0,None,None,0,None],.5,.7,ott=0);o.tappeto(.3,0,64,'trem',None)
    o.colpi('timp','r',[(0,.8),(2.5,.45)],.75);o.colpi('drum',38,TAT,.34,4,64,8);o.colpi('taiko',45,[(0,.5),(1.5,.3)],.6,32,64)
    for b in(14,30,46,62):o.rullo('drum',38,b,2,.08,.4)
    o.linea('corno','-:16 | D3:4 | A3:4 | Bb3:4 | A3:4 | -:32',0,.5)
G16=['Dm','Dm','Bb','C','Dm','Dm','Gm','A','F','C','Gm','Dm','Bb','Gm','A','A']
CONTRO='D4:3 F4:1 | A4:4 | Bb4:2 G4:2 | A4:2 E4:2 | A4:3 C5:1 | G4:4 | Bb4:2 A4:1 G4:1 | F4:2 D4:2 | F4:2 D5:2 | Bb4:2 G4:2 | E4:3 G4:1 | A4:4'
@brano('battaglia',116,G16,seme=5,lufs=-17)
def _(o):
    o.ost('arco',[0,0,'3',0,7,0,'3',2],.5,.8,ott=12);o.ost('cb',[0,0],1,.8);o.ost('arco',[0,0],1,.62,ott=0)
    o.stab([b+t for b in range(0,64,4) for t in(0,2.5)],.66);o.colpi('tuba','r',[(0,.8),(2.5,.6)],.8,d=.5)
    o.colpi('taiko',38,[(0,1),(.75,.5),(1.5,.6),(2.5,.85),(3,.5),(3.5,.5)],.85);o.colpi('drum',38,[(1,.8),(3,.9),(3.5,.4),(3.75,.5)],.6)
    for b in(14,30,46,62):o.rullo('drum',38,b,2,.12,.6);o.rullo('timp',45,b,2,.2,.7)
    o.linea('corno',CONTRO,16,.86);o.linea('tromba',CONTRO.split(' | ',4)[4],32,.66,12);o.tappeto(.5,16,64,'vln',None,12)
    for b in(0,16,32,48):o.nota('kit',b,4,49,.6)
@brano('vittoria',96,['D','G','D','A','Bm','G','A','D'],giro=0,seme=6,lufs=-17)
def _(o):
    m='D4:1 D4:.5 D4:.5 F#4:2 | G4:1.5 A4:.5 B4:2 | A4:3 F#4:1 | E4:4 | F#4:1 F#4:.5 G4:.5 B4:2 | B4:2 G4:2 | A4:2 C#5:2 | D5:4'
    o.tappeto(.62);o.linea('corno',m,0,.85);o.linea('tromba',m,0,.8,12);o.linea('tbn',m,0,.66,-12);o.linea('vln','A4:4 | B4:4 | A4:4 | C#5:4 | F#4:1 F#4:.5 G4:.5 B4:2 | B4:2 G4:2 | A4:2 C#5:2 | D5:4',0,.7,12)
    o.colpi('timp','r',[(0,.9),(2,.5),(3.5,.4)],.85,0,24);o.colpi('drum',38,TAT,.42,0,24);o.rullo('timp',45,24,4,.25,.8);o.rullo('drum',38,24,4,.15,.6);o.nota('timp',28,3,38,.95);o.tappeto(.5,16,32,'coro',None);o.arpeggio('camp',0,28,.4,2,(3,2))
    for b in(0,16,28):o.nota('kit',b,4,49,.7)
@brano('sconfitta',54,A8,giro=0,seme=7,lufs=-20)
def _(o):
    o.tappeto(.4);o.linea('cello',TEMA,0,.66,-12);o.linea('violino','-:16 | A4:4 | F4:4 | D4:4 | D4:4',0,.4);o.colpi('timp',38,[(0,.5)],.7,0,32,16);o.colpi('camp',62,[(0,.5)],.5,0,32,16);o.nota('timp',28,3,38,.4)
# ---------- Grande Guerra: valzer lento e malato, fisarmonica, violoncello, campane ----------
VALZ='A4:2 F4:1 | E4:2 D4:1 | F4:3 | D4:3 | G4:2 F4:1 | E4:2 C#4:1 | D4:3 | D4:3 | A4:2 D5:1 | C5:2 A4:1 | Bb4:3 | G4:3 | F4:2 G4:1 | E4:2 C#4:1 | D4:3 | D4:3'
V32=['Dm','Dm','F','Bb','Gm','A','Dm','Dm','Dm','F','Bb','Gm','Dm','A','Dm','Dm']
@brano('calma_gg',92,V32+V32,3,seme=11,lufs=-21)
def _(o):
    for j in range(32):
        c=o.ac(j*3);o.nota('cb',j*3,2.6,c[0]+(12 if c[0]<28 else 0),.5)
        for t in(1,2):
            for m in c[1:]:o.nota('piano',j*3+t,.8,m,.24+.05*(t==1))
    o.linea('fisa',VALZ,0,.52);o.linea('cello',VALZ,48,.66,-12);o.linea('violino','F4:3 | G4:3 | A4:3 | F4:3 | Bb4:3 | G4:3 | F4:3 | F4:3 | F4:3 | A4:3 | D5:3 | Bb4:3 | A4:3 | G4:3 | F4:3 | D4:3',48,.42,12);o.tappeto(.26,48,96)
    for b in(0,24,48,72):o.nota('camp',b,3,50+12,.3)
@brano('tensione_gg',92,V32+V32,3,seme=12)
def _(o):
    o.ost('arco',[0,0,7,0,'3',0],.5,.6,acc=6);o.ost('cb',[0,None,None],1,.75);o.tappeto(.32,0,96,'trem',None);o.colpi('timp','r',[(0,.8),(2,.35),(2.5,.45)],.72)
    o.colpi('drum',38,[(0,.7),(.5,.35),(.75,.4),(1,.7),(2,.6),(2.5,.4)],.36,12,96)
    for b in(21,45,69,93):o.rullo('drum',38,b,3,.06,.4)
    o.linea('tbn','-:24 | D3:3 | F3:3 | E3:3 | D3:3 | -:12 | -:24 | D3:3 | C3:3 | Bb2:3 | A2:3 | -:12',0,.52)
@brano('battaglia_gg',104,G16,seme=13,lufs=-17)
def _(o):
    o.ost('cb',[0,0,0,0],.5,.82);o.ost('arco',[0,None,0,0,'3',None,0,0],.25*2,.72,ott=12);o.stab([b+t for b in range(0,64,4) for t in(0,1,2.75)],.7);o.colpi('tuba','r',[(0,.9),(1,.7),(2.75,.7)],.85,d=.6)
    o.colpi('drum',38,[(0,.9),(.25,.35),(.5,.5),(1,.9),(1.5,.45),(1.75,.5),(2,.9),(2.5,.5),(3,.9),(3.25,.4),(3.5,.55),(3.75,.6)],.55);o.colpi('timp','r',[(0,1),(1,.6),(2.75,.7)],.85);o.colpi('taiko',38,[(0,1),(2,.7)],.9);o.colpi('legno',52,[(1,.5),(3,.6)],.5)
    o.linea('tbn',CONTRO,16,.8,-12);o.linea('corno',CONTRO,16,.8);o.linea('tromba',TEMA,32,.62,12);o.tappeto(.48,0,64,'trem',None,12)
    for b in(0,16,32,48):o.nota('kit',b,4,49,.6);o.nota('camp',b,4,50,.5)
# ---------- Vietnam: flauto di bambu, cetra, chitarra elettrica con tremolo; poi rock ----------
VN16=['Dm','Dm','C','Dm','F','C','G','Dm','Dm','Am','C','Dm','F','G','Am','Dm']
FL='-:2 A4:1 C5:1 | D5:3 C5:1 | A4:1.5 G4:.5 E4:2 | D4:4 | -:1 F4:1 G4:1 A4:1 | C5:2 G4:2 | A4:1 G4:1 E4:1 G4:1 | D4:4'
@brano('calma_vn',78,VN16,seme=21,lufs=-21,sala=dict(sec=3.4,scuro=1.2,primi=0))
def _(o):
    for j in range(16):
        b=j*4;c=o.ac(b);o.nota('basso',b,2.4,c[0]+(12 if c[0]<30 else 0),.55);o.nota('basso',b+2.5,1.3,c[0]+7+(12 if c[0]<30 else 0),.4)
        for k,m in enumerate(c[1:]):o.nota('chit',b+k*.045,3.6,m-(12 if j%2 else 0),.36);o.nota('chit',b+2.5+k*.03,1.4,m,.24)
    o.linea('bambu',FL,0,.6);o.linea('bambu',FL.replace('D4:4','A4:4',1),32,.6);
    for b in range(0,64,8):
        for k,n in enumerate(['D4','F4','G4','A4','C5','D5']):o.nota('zither',b+4+k*.25,2,mid(n)+(0 if b%16 else 12),.42-.03*k)
    o.tappeto(.22,0,64,'pad',None);o.colpi('tom',45,[(0,.4),(1.5,.25),(3,.2)],.36,16,64)
@brano('tensione_vn',78,VN16,seme=22,sala=dict(sec=2.,scuro=1.3,primi=0))
def _(o):
    o.ost('mute',[0,0,3,0,5,0,3,-2],.5,.66,ott=12);o.ost('basso',[0,None,None,0,None,0,None,None],.5,.72);o.colpi('kit',70,[(k*.25,1 if k%4==0 else .5) for k in range(16)],.34);o.colpi('taiko',38,[(k*.25,.9 if k%4==0 else .42) for k in range(16)],.34)
    o.colpi('tom',48,[(0,.8),(.75,.5),(1.5,.6),(2.5,.7),(3.25,.4)],.5);o.colpi('kit',36,[(0,1),(2.5,.7)],.6);o.tappeto(.34,0,64,'trem',None);o.tappeto(.2,32,64,'organo',None)
    for b in(15,31,47,63):o.rullo('tom',45,b,1,.3,.6,.25)
@brano('battaglia_vn',124,['Dm','Dm','G','Dm','Dm','C','G','Dm']*2,seme=23,lufs=-17,sala=dict(sec=1.3,scuro=1.,primi=1))
def _(o):
    R='D3:.75 D3:.25 F3:.5 G3:.5 D3:.5 C3:.5 A2:.5 C3:.5';Q='D3+A3:.75 D3+A3:.25 F3+C4:.5 G3+D4:.5 D3+A3:.5 C3+G3:.5 A2+E3:.5 C3+G3:.5'
    S={'Dm':0,'G':5,'C':-2,'F':3,'Am':-5}
    for j in range(16):o.linea('over',Q,j*4,.82,S[o.ch[j]],.9);o.linea('basso',R,j*4,.88,S[o.ch[j]]-12+(12 if S[o.ch[j]]<-3 else 0),.92)
    o.colpi('kit',36,[(0,1),(.75,.7),(2,.6),(2.5,1)],.9);o.colpi('kit',38,[(1,1),(3,1),(3.75,.35)],.82);o.colpi('kit',42,[(k*.5,1 if k%2==0 else .6) for k in range(8)],.5);o.tappeto(.44,0,64,'organo',None);o.colpi('taiko',38,[(0,1),(2.5,.8)],.7)
    o.linea('chit','A4:1.5 C5:.5 D5:2 | C5:1 A4:1 G4:2 | B4:2 D5:2 | A4:4 | D5:1.5 F5:.5 D5:2 | E5:2 C5:2 | D5:2 B4:2 | D5:4',32,.72)
    for b in(0,16,32,48):o.nota('kit',b,4,49,.8)
    for b in(15,31,47,63):
        for k,m in enumerate((48,48,45,43)):o.nota('kit',b+k*.25,.3,m,.8)
# ---------- Corea: dodici ottavi, tamburo a clessidra, flauto e corde pizzicate, archi gelidi ----------
KR16=['Dm','Dm','Gm','Dm','C','Dm','Am','Dm','Dm','F','Gm','Dm','C','Am','Dm','Dm']
KF='D5:2 C5:1 A4:3 | G4:1 A4:1 C5:1 A4:3 | G4:2 F4:1 D4:3 | F4:1 G4:1 A4:4 | C5:3 A4:1 G4:2 | F4:2 G4:1 A4:3 | G4:1 F4:1 D4:1 C4:3 | D4:6'
@brano('calma_kr',138,KR16,6,seme=31,lufs=-21,sala=dict(sec=3.6,scuro=.8,primi=0))
def _(o):
    o.tappeto(.3,0,96,'vln','cb',12);o.linea('flauto',KF,0,.56);o.linea('bambu',KF,48,.5)
    for j in range(16):
        c=o.ac(j*6)
        for t,k in((0,0),(2,2),(3,1),(5,3)):o.nota('zither' if j%2 else 'dulc',j*6+t,3,c[k]+(24 if k==0 else 12),.42 if t in(0,3) else .3)
    o.colpi('piano',86,[(0,.5)],.3,0,96,12,5);o.colpi('tom',41,[(0,.5),(3,.2),(4,.26)],.4,24,96);o.colpi('kit',52,[(0,.3)],.3,0,96,48,6)
@brano('tensione_kr',138,KR16,6,seme=32)
def _(o):
    J=[(0,1),(2,.45),(3,.7),(4,.55),(5,.5)];o.colpi('taiko',38,J,.7);o.colpi('tom',50,[(1,.4),(2,.7),(4,.5),(5,.8)],.5);o.colpi('legno',62,[(2,.5),(5,.6)],.34);o.ost('arco',[0,0,7,0,0,5],1,.62,acc=3);o.ost('cb',[0,None,None,0,None,None],1,.72);o.tappeto(.36,0,96,'trem',None,12)
    for b in(42,90):o.rullo('taiko',45,b,6,.15,.6,.5)
    o.linea('corno','-:48 | D3:6 | F3:6 | G3:6 | A3:6 | -:24',0,.5)
@brano('battaglia_kr',186,KR16,6,seme=33,lufs=-17)
def _(o):
    o.colpi('taiko',38,[(0,1),(2,.5),(3,.85),(4,.5),(5,.6)],.92);o.colpi('tom',50,[(0,.7),(1,.5),(2,.9),(3,.5),(4,.7),(5,.9)],.66);o.colpi('kit',52,[(0,.8)],.55,0,96,24,6);o.colpi('legno',60,[(2,.7),(5,.8)],.5)
    o.ost('arco',[0,0,'3',0,7,5],1,.8,ott=12,acc=3);o.ost('cb',[0,None,0,0,None,None],1,.85);o.stab([b+t for b in range(0,96,6) for t in(0,3)],.62,d=.8);o.colpi('timp','r',[(0,1),(3,.6)],.85)
    K='D4:3 F4:3 | G4:4 A4:2 | C5:3 A4:3 | A4:6 | G4:3 F4:3 | E4:4 C4:2 | D4:3 F4:3 | D4:6';o.linea('corno',K,24,.85);o.linea('tromba',K.replace('D4:6','D5:6'),48,.62,12);o.linea('corno',K,48,.8);o.tappeto(.46,0,96,'vln',None,12)
    for b in(0,24,48,72):o.nota('kit',b,4,49,.6)
# ---------- Guerra fredda: spie, orologi, sintetizzatori, tromba in sordina ----------
GF16=['Dm9','Dm9','Bbm7','A7','Dm9','Gm6','Em7b5','A7','Dm9','Bbm7','Gm6','Dm9','Bbm7','Em7b5','A7','Dm9']
SP='-:1 A4:.5 D5:.5 C#5:2 | A4:4 | -:1 F4:.5 A4:.5 D5:2 | C#5:4 | -:1 A4:.5 D5:.5 F5:2 | E5:3 D5:1 | Bb4:2 G4:2 | A4:4'
@brano('calma_gf',88,GF16,seme=41,lufs=-21,sala=dict(sec=2.8,scuro=1.3,primi=0))
def _(o):
    o.ost('basso',[0,None,None,7,None,None,0,1],.5,.5);o.arpeggio('vibra',0,64,.4,1,(1,3,2,3));o.linea('sord',SP,0,.54);o.linea('clar',SP,32,.52,-12);o.tappeto(.24,0,64,'vln',None);o.tappeto(.24,32,64,'trem',None,12)
    o.colpi('legno',76-12,[(0,.5),(1,.3),(2,.42),(3,.3)],.26);o.colpi('kit',42,[(1,.5),(2.66,.25),(3,.5)],.24);o.colpi('celesta',86,[(3.5,.5)],.3,0,64,8)
@brano('tensione_gf',88,GF16,seme=42)
def _(o):
    o.ost('synb',[0,0,12,0,0,10,0,12],.25*2,.74);o.ost('seq',[0,7,12,'3',7,12,'3',7],.25,.6,ott=24);o.ost('pizz',[0,None,7,None,'3',None,12,None],.5,.62,ott=12);o.colpi('timp','r',[(0,.8),(1.5,.4)],.7);o.colpi('legno',67,[(k*.5,.9 if k%2==0 else .45) for k in range(8)],.34);o.tappeto(.34,0,64,'trem',None)
    o.colpi('kit',36,[(0,.9),(2,.7)],.5);o.linea('corno','-:16 | A3:4 | Bb3:4 | Bb3:4 | C#4:4 | -:16 | D4:4 | C#4:4 | A3:4 | A3:4',0,.46)
@brano('battaglia_gf',132,['Dm','Dm','Bb','A','Dm','Dm','Gm','A']*2,seme=43,lufs=-17,sala=dict(sec=1.6,scuro=1.,primi=1))
def _(o):
    o.ost('synb',[0,0,0,12,0,0,10,12],.5,.86);o.ost('arco',[0,0,'3',0,7,0,8,7],.5,.76,ott=12);o.ost('seq',[0,7,12,7],.25,.6,ott=24);o.stab([b+t for b in range(0,64,8) for t in(0,1.5,3,6.5)],.76,'tromba',.4);o.stab([b+t for b in range(0,64,8) for t in(0,1.5,3,6.5)],.7)
    o.colpi('kit',36,[(0,1),(1.5,.7),(2,.8),(3.5,.6)],.85);o.colpi('kit',38,[(1,.9),(3,1)],.72);o.colpi('kit',60,[(k*.5,.9 if k%3==0 else .5) for k in range(8)],.5);o.colpi('kit',42,[(k*.5,.6) for k in range(8)],.4);o.colpi('timp','r',[(0,.9)],.8)
    o.linea('corno','D4:3 C#4:1 | D4:4 | F4:3 E4:1 | C#4:4 | D4:3 F4:1 | A4:4 | Bb4:2 G4:2 | A4:4',16,.84);o.linea('tromba',TEMA,32,.62,12);o.linea('corno',TEMA,32,.8);o.tappeto(.44,16,64,'vln',None,12)
    for b in(0,16,32,48):o.nota('kit',b,4,49,.66)
from musica_ere import componi;componi(brano,I,CH) # antica, medio, giappone, imperi, fantasy, futuro, zombi
def fai(k):
    q=C[k];o=O(q['ch'],q['per'],q['seme']);q['fn'](o);x=o.rendi(q['bpm'],q['giro'],sala_=q['sala']);
    if not q['giro']:n=x.shape[1];x=x*np.minimum(1,(n-np.arange(n))/(2.5*SR))
    if q['dura']:x=x[:,:int(q['dura']*SR)];z=int(1.5*SR);x[:,-z:]*=np.linspace(1,0,z);x=x+.8*lp(x,120,1)
    # i crescendo che le sole note non bastano a dare: (secondo, dB)
    if q['curva']:x=x*db(np.interp(np.arange(x.shape[1])/SR,*zip(*q['curva'])))
    x=x*db(q['lufs']-livello(x));pk0=np.abs(x).max();x=limita(x);sec=len(o.ch)*o.per*60/q['bpm']
    # il giro si salva con un pezzetto in piu ai due lati: cosi il ritardo dell'mp3 non fa scattare la chiusura
    w=int(.4*SR);y=np.concatenate([x[:,-w:],x,x[:,:w]],1) if q['giro'] else x
    salva(y,WWW+f'audio/{k}.mp3',96 if q['giro']==0 or k=='menu' else 88)
    # controlli: accordi riconoscibili, chiusura del ciclo, equilibrio tra canali e tra frequenze
    B=60/q['bpm']*o.per;ok=0;m=x.mean(0)
    for j,c in enumerate(o.ch):
        s=m[int((j*B+.1)*SR):int(((j+1)*B-.05)*SR)];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),2**18))**2;f=np.fft.rfftfreq(2**18,1/SR);v=(f>70)&(f<1200);p=np.round(69+12*np.log2(f[v]/440)).astype(int)%12;h=np.bincount(p,F[v],12);ok+=len(set(np.argsort(h)[-3:])&{mid(n)%12 for n in CH[c].split()})>1 or mid(CH[c].split()[0])%12 in np.argsort(h)[-2:]
    jump=np.abs(x[:,0]-x[:,-1]).max()/(np.abs(np.diff(x,axis=1)).max()+1e-9);F=np.abs(np.fft.rfft(m))**2;f=np.fft.rfftfreq(len(m),1/SR);T=F.sum();b=[F[(f>=a)&(f<z)].sum()/T*100 for a,z in((0,80),(80,300),(300,1500),(1500,6000),(6000,20000))]
    r=dict(k=k,sec=round(sec,2),lufs=round(livello(x),1),picco=round(pk0,2),accordi=round(ok/len(o.ch),2),scatto=round(float(jump),2),bande=[int(z) for z in b],lr=round(float(10*np.log10((x[0]**2).mean()/(x[1]**2).mean())),1))
    return k,(round(sec,6) if q['giro'] else 0),r
if __name__=='__main__':
    K=sys.argv[1:] or list(C);err=[]
    with ProcessPoolExecutor(4) as e:R=list(e.map(fai,K))
    p=QUI+'/durate.json';D=json.load(open(p)) if os.path.exists(p) else {}
    for k,s,r in R:
        D[k]=s;print(' '.join(f'{a}={b}' for a,b in r.items()))
        if r['accordi']<.8:err.append(k+': accordi')
        if s and r['scatto']>1.2:err.append(k+': scatto')
        if abs(r['lr'])>2:err.append(k+': sbilanciato')
    json.dump({k:D[k] for k in C if k in D},open(p,'w'));print('ERRORI: '+', '.join(err) if err else 'OK');sys.exit(bool(err))
