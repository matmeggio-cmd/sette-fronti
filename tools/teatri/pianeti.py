#!/usr/bin/env python3
"""I mondi del Faro: nove mondi attorno a una stella morta. Uso: python3 tools/teatri/pianeti.py [solo-colori]
1. scrive pianeti-terreno.json: ogni mondo e' un disco (la stazione un anello), con le sue regioni attorno ai centri dati qui sotto;
2. chiama terreno.py, che ne ricava i confini (pianeti-zone.json) e pianeti-terra.js;
3. dipinge www/img-pianeti.webp a colori: polvere di stelle e superfici dei mondi, illuminate dal Faro.
Tutto nasce dai semi: stesso file, stessa mappa. Poi: V=1 node tools/mappe.mjs pianeti; node tools/rails.mjs pianeti; npm run -s sw."""
import json,math,os,subprocess,sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
QUI=os.path.dirname(os.path.abspath(__file__));W,H=2200,1360;FARO=(1100,690)
# nome: centro, raggio, aspetto, seme, alone, regioni {sigla: (angolo in gradi, distanza dal centro in raggi)}
MONDI={
 'smeralda':dict(c=(352,372),r=238,t='selva',s=3,a='#7fe0b0',z={'sol':(0,.04),'arv':(-152,.66),'ser':(-84,.68),'mus':(-20,.69),'rad':(42,.69),'lin':(118,.67)}),
 'perla':dict(c=(700,142),r=98,t='luna',s=11,a='#dfe6ee',z={'cup':(200,.46),'mut':(20,.48)}),
 'cobalto':dict(c=(1046,238),r=172,t='oceano',s=21,a='#6fc4ff',z={'mar':(165,.56),'ato':(78,.6),'bar':(-100,.58),'fos':(-8,.6)}),
 'brina':dict(c=(1836,350),r=236,t='ghiaccio',s=31,a='#a9d8ff',z={'cor':(0,.04),'arb':(-30,.67),'aco':(-108,.68),'las':(176,.67),'eco':(104,.67),'cav':(38,.69)}),
 'faro':dict(c=FARO,r=176,buco=74,t='stazione',s=41,a='#ffe2a0',z={'lan':(-90,.71),'alb':(150,.71),'omb':(30,.71)}),
 'corolla':dict(c=(410,1000),r=214,t='nubi',s=51,a='#ffc9a6',z={'car':(-8,.05),'nub':(-112,.66),'arn':(172,.66),'mer':(78,.66),'vel':(-28,.68)}),
 'fornace':dict(c=(1150,1136),r=172,t='lava',s=61,a='#ff8a4a',z={'fon':(-12,.56),'fuo':(-100,.6),'boc':(80,.58),'bas':(172,.6)}),
 'scoria':dict(c=(1516,1222),r=98,t='rottami',s=71,a='#d8b48c',z={'gen':(20,.46),'dis':(200,.48)}),
 'ocra':dict(c=(1862,1004),r=238,t='deserto',s=83,a='#ffcf8a',z={'cas':(0,.04),'arr':(18,.67),'dun':(-62,.68),'vet':(-142,.67),'cav2':(142,.68),'ven':(82,.68)})}
SIGLA={'cav2':'cvi'}
def json_terreno():
    cerchio=lambda c,r,n=120:[[round(c[0]+r*math.cos(k*2*math.pi/n),1),round(c[1]+r*math.sin(k*2*math.pi/n),1)] for k in range(n)]
    zone={};q=lambda k:'pi'+SIGLA.get(k,k)
    for m in MONDI.values():
        for k,(a,d) in m['z'].items():zone[q(k)]=[[round(m['c'][0]+math.cos(math.radians(a))*d*m['r']),round(m['c'][1]+math.sin(math.radians(a))*d*m['r'])]]
    Z=lambda k:zone['pi'+k][0]
    dis={'boschi':[],'linee':[],'alto':9999,'simboli':[],
     # lo spazio (js/spazio.js): mondi [x, y, raggio, buco, alone], nomi [testo, x, y, raggio, 1 se sta sotto], anelli [x, y, raggio, da, a, schiacciamento, giro], stella e lune in orbita
     'cielo':{'faro':list(FARO),'seme':7,'mondi':[[*m['c'],m['r'],m.get('buco',0),m['a']] for m in MONDI.values()],'anelli':[[410,1000,214,1.22,1.86,.27,-.3]],
      'nomi':[['Smeralda',352,372,276,1],['Perla',700,142,124,1],['Cobalto',1046,238,200,1],['Brina',1836,350,266,1],['Corolla',410,1000,240,0],['Fornace',1150,1136,196,0],['Scoria',1516,1222,122,0],['Ocra',1862,1004,276,0]],
      'orbite':[['smeralda',0],['cobalto',0],['brina',0],['corolla',0],['fornace',0],['ocra',0],['perla','smeralda'],['scoria','ocra']]}}
    dis['cielo']['orbite']=[[*MONDI[a]['c'],*(MONDI[b]['c'] if b else FARO)] for a,b in dis['cielo']['orbite']]
    t={'nome':'I mondi del Faro','w':W,'h':H,'seme':19,'mosso':1.5,'onda':5,'pendio':0,'finta':{'seme':5,'frastaglio':0,'cime':9999,'terre':[cerchio(m['c'],m['r']) for m in MONDI.values()],'acque':[cerchio(m['c'],m['buco']) for m in MONDI.values() if m.get('buco')]},'fiumi':[],'disegno':dis,'zone':zone}
    json.dump(t,open(f'{QUI}/pianeti-terreno.json','w'),ensure_ascii=False,separators=(',',':'))
# ---------- colori ----------
def mix(a,b,t):return a+(b-a)*t[...,None]
hx=lambda s:np.array([int(s[k:k+2],16) for k in(1,3,5)],np.float32)
def rampa(v,L):
    """v tra 0 e 1, L = [[punto, colore], ...]"""
    o=np.zeros(v.shape+(3,),np.float32);P=[p for p,_ in L];C=np.array([hx(c) for _,c in L])
    for k in range(3):o[...,k]=np.interp(v,P,C[:,k])
    return o
class Rumore:
    """Rumore a valori in tre dimensioni: sulla sfera non ci sono ne' giunture ne' poli."""
    def __init__(s,seme):s.g=np.random.default_rng(seme).random((32,32,32)).astype(np.float32)
    def __call__(s,p,f):
        q=[(a*f+17.3)%32 for a in p];return nd.map_coordinates(s.g,q,order=1 if f>9 else 3,mode='grid-wrap')
    def fbm(s,p,f,n=5,cresta=False):
        o=0;a=1;t=0
        for _ in range(n):
            v=s(p,f);o=o+a*((1-np.abs(v*2-1))**2 if cresta else v);t+=a;a*=.52;f*=2.03
        return o/t
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def crateri(p,rn,n,rmax):
    """altezza e ombra di n crateri sparsi sulla sfera"""
    h=np.zeros(p[0].shape,np.float32)
    for _ in range(n):
        v=rn.normal(size=3);v/=np.linalg.norm(v);v[2]=abs(v[2]);r=rmax*(.18+.82*rn.random()**2.6);d=np.sqrt(sum((a-b)**2 for a,b in zip(p,v)))/r
        h+=np.where(d<1,(d**2-1)*.9,0)*r*5+np.exp(-((d-1)/.16)**2)*r*3.2
    return h
def superficie(t,p,x,y,seme):
    """colore naturale e quota (per le ombre) di un mondo"""
    R=Rumore(seme);rn=np.random.default_rng(seme);w=[a+.32*(R.fbm(p,2.1+k*.13,3)-.5) for k,a in enumerate(p)];n=lambda *a,**k:R.fbm(p,*a,**k);b=lambda *a,**k:R.fbm(w,*a,**k)
    if t=='selva':
        h=b(2.2,6);c=rampa(h,[[.3,'#1d6f86'],[.40,'#2f93a0'],[.425,'#d8d29a'],[.45,'#6fae5a'],[.55,'#3f8a48'],[.66,'#2c6b3c'],[.78,'#7c8a5c'],[.9,'#d9dccb']]);q=np.maximum(h,.42)*3+n(14,3)*.22
        nu=ss(.56,.74,R.fbm([a*1.0+.5*b(3,2) for a in p],3.1,5));return mix(c,hx('#f4faf6'),nu*.5),q
    if t=='oceano':
        h=b(2.7,6);i=ss(.585,.60,h);f=ss(.47,.6,h);c=rampa(h,[[.25,'#0c2f63'],[.45,'#15528f'],[.54,'#1f7fb8'],[.59,'#5cc9cf'],[.605,'#efe3b0'],[.63,'#79b85e'],[.8,'#3d7f46']])
        s=n(11,3,cresta=True);c=mix(c,hx('#d9f4ff'),(1-i)*s*.16);nu=ss(.58,.76,R.fbm([a+.6*b(2.4,2) for a in p],2.7,5));return mix(c,hx('#ffffff'),nu*.5),i*2*(h-.55)*6+n(18,2)*.1+f*.2
    if t=='deserto':
        h=b(1.9,5);d=np.sin((p[1]*26+p[0]*7+h*22))*.5+.5;cr=crateri(p,rn,16,.2);can=b(2.4,4,cresta=True);k=ss(.72,.86,can);c=rampa(h*.72+d*.10+n(9,3)*.16,[[.25,'#7c3f22'],[.42,'#b8662f'],[.55,'#d99448'],[.68,'#efc077'],[.85,'#f8e2ae']])
        return mix(c,hx('#5c2a1a'),k*.62),h*2+d*.13+cr*.9-k*.7+n(15,3)*.2
    if t=='lava':
        h=b(2.3,6);cr=b(2.6,4,cresta=True);l=ss(.70,.84,cr);l2=ss(.80,.93,cr);c=rampa(h,[[.25,'#181318'],[.5,'#33272a'],[.65,'#554043'],[.85,'#8a6a62']]);c=mix(c,hx('#ff5a1c'),l);c=mix(c,hx('#ffd05a'),l2);return c,h*4+n(16,3)*.5-l*1.1
    if t=='ghiaccio':
        h=b(1.8,5);c1=R.fbm(w,3.0,3,True);c2=n(6.4,3,True);k=ss(.80,.93,c1);k2=ss(.83,.95,c2);c=rampa(h*.8+n(8,3)*.2,[[.3,'#6fb0d8'],[.45,'#a9d5ea'],[.58,'#dff1f8'],[.75,'#ffffff']]);c=mix(c,hx('#2f6fae'),k*.75);c=mix(c,hx('#4f93c6'),k2*.45);return c,h*2.2-k*.9-k2*.35+n(17,3)*.22
    if t=='nubi':
        u=p[1]*.95+p[0]*.22;v=u*7+1.5*(b(2.3,5)-.5)*2+.5*(n(8,3)-.5);h=(np.sin(v*1.9)*.5+.5)*.55+(np.sin(v*4.3+1)*.5+.5)*.25+b(3,5)*.2;c=rampa(h,[[.1,'#a85f62'],[.3,'#d58f74'],[.48,'#f0c39a'],[.62,'#fbe6c8'],[.78,'#eab7a6'],[.95,'#c48aa0']])
        d=np.sqrt(((p[0]+.42)/.24)**2+((p[1]-.42)/.13)**2);c=mix(c,hx('#b3524e'),np.exp(-d**2)*.8);return mix(c,hx('#fff4e2'),np.exp(-((d-1.15)/.25)**2)*.5),h*.5+b(6,4)*.7
    if t in('luna','rottami'):
        h=b(2.1,5);cr=crateri(p,rn,46,.36);c=rampa(h*.7+n(9,3)*.3,[[.25,'#737a86'],[.5,'#a9aeb6'],[.62,'#c9ccd0'],[.8,'#eceae4']] if t=='luna' else [[.25,'#54433a'],[.5,'#8a705c'],[.65,'#ab9076'],[.8,'#d0b694']])
        if t=='rottami':
            g=n(20,2);c=mix(c,hx('#5f7f86'),ss(.62,.7,g)*.7);c=mix(c,hx('#d8743a'),ss(.72,.78,n(23,1))*.8)
        return c,h*1.4+cr*1.5+n(16,3)*.3
    # stazione: piastre concentriche, raggi, finestre accese
    r=np.hypot(x,y);a=np.arctan2(y,x);c=np.zeros(x.shape+(3,),np.float32)+hx('#8b949c');A=np.floor(a/(2*np.pi)*48);B=np.floor((r-.42)/.145);g=np.random.default_rng(9).random((60,12))[A.astype(int)%60,B.astype(int)%12]
    c*=(.80+.36*g)[...,None];gi=np.minimum(np.abs((a/(2*np.pi)*48)%1-.5),1);gr=np.abs(((r-.42)/.145)%1-.5);j=np.maximum(ss(.45,.49,gi),ss(.455,.49,gr));c=mix(c,hx('#2c353d'),j*.8)
    fi=((a/(2*np.pi)*288)%1>.35)&((((r-.42)/.0483)%1)>.5)&(np.random.default_rng(4).random((300,40))[np.floor(a/(2*np.pi)*288).astype(int)%300,np.floor((r-.42)/.0483).astype(int)%40]>.72);c=np.where(fi[...,None]&(j<.1)[...,None],hx('#ffe39a'),c);return c,g*.5-j*.8
def dipingi():
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);R=Rumore(97);z=np.zeros_like(xx)+.37;P=[xx/W*3.2,yy/W*3.2,z];w=[a+.55*(R.fbm(P,1.7+k*.2,4)-.5) for k,a in enumerate(P)]
    # spazio: quasi nero, polvere azzurra e viola piu' fitta lungo una fascia obliqua
    n=R.fbm(w,1.5,6);m=R.fbm([w[0]+4,w[1]+2,w[2]+1],1.2,5);f=np.exp(-(((yy-H*.5)+(xx-W*.5)*.36)/430)**2);I=np.zeros((H,W,3),np.float32)+hx('#060a18')
    I+=(ss(.44,.80,n)*(.35+.65*f))[...,None]*hx('#274a86')*.80+(ss(.48,.82,m)*(.25+.75*f))[...,None]*hx('#5b2f78')*.42+(ss(.60,.84,n*.5+m*.5)*f)[...,None]*hx('#b0587a')*.30
    sc=ss(.52,.72,R.fbm([w[0]+9,w[1]+7,w[2]],2.6,5));I*=(1-.5*sc)[...,None]
    d=np.hypot(xx-FARO[0],yy-FARO[1]);I+=(np.exp(-d/210)*.55)[...,None]*hx('#ffcf86')*.55+(np.exp(-d/620)*.3)[...,None]*hx('#4a6fb0')*.4
    for nome,m in MONDI.items():
        cx,cy=m['c'];r=m['r'];x,y=(xx-cx)/r,(yy-cy)/r;q=np.hypot(x,y);L=np.array([FARO[0]-cx,FARO[1]-cy],np.float32);D=float(np.hypot(*L)) or 1;L=L/D
        lato=np.clip((x*L[0]+y*L[1])/np.maximum(q,1e-3)*.5+.5,0,1) if D>1 else np.ones_like(x);v=np.exp(-np.maximum(q-1,0)*r/20)*(q>=.985);v2=np.exp(-np.maximum(q-1,0)*r/64)
        if nome!='faro':I+=((v*.75+v2*.20)*(.22+.78*lato))[...,None]*hx(m['a'])*.8
        s=q<1+.6/r
        if m.get('buco'):s&=q>(m['buco']-.6)/r
        X,Y=x[s],y[s];Q=np.minimum(q[s],.998);k=Q/np.maximum(q[s],1e-6);X,Y=X*k,Y*k;Z=np.sqrt(1-Q**2)
        c,h=superficie(m['t'],[X,Y,Z],X,Y,m['s']);E=np.zeros((H,W),np.float32);E[s]=h;gy,gx=np.gradient(nd.gaussian_filter(E,.8));li=(L if D>1 else np.array([-.6,-.8]));o=np.tanh(-(gx*li[0]+gy*li[1])[s]*2.6)
        # niente rilievo finto dove il disco finisce
        o*=ss(1.0,.95,q[s]);luce=(X*L[0]+Y*L[1])*.62+Z*.78 if nome!='faro' else np.ones_like(X);luce=np.clip(.30+.86*luce,.2,1.2);c=c*(1+o*.42)[...,None]*luce[...,None]
        if nome!='faro':c+=((1-Z)**2.4*(.2+.8*lato[s]))[...,None]*hx(m['a'])*.5
        I[s]=c
    I+=np.random.default_rng(1).normal(0,1.1,(H,W,1));Image.fromarray(np.clip(I,0,255).astype(np.uint8)).save(f'{QUI}/../../www/img-pianeti.webp',quality=84,method=6)
json_terreno()
if 'solo-colori' not in sys.argv:subprocess.run([sys.executable,f'{QUI}/terreno.py','pianeti'],check=True)
dipingi();print('img-pianeti.webp',os.path.getsize(f'{QUI}/../../www/img-pianeti.webp')//1000,'kB')
