#!/usr/bin/env python3
"""Terreno e zone delle battaglie singole. Uso: python3 tools/teatri/terreno.py st CARTELLA_QUOTE CARTELLA_NATURAL_EARTH
Per i mondi inventati basta l'ID (chiave "finta" nel json, vedi libera.py): le coordinate sono i punti della mappa e le quote nascono dal seme.
Da quote (Terrain Tiles, Mapzen) e fiumi (Natural Earth 10m) ricava: zone (tools/teatri/ID-zone.json), fiumi (www/js/mappe/ID-terra.js) e ombre (www/img-ID.webp).
Le zone crescono dai centri: fiumi e burroni costano, quindi i confini li seguono. Il disegno puo' ingrandire una parte della mappa."""
import sys,json,math,heapq,os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
QUI=os.path.dirname(os.path.abspath(__file__));ID,DEM,GEO=(sys.argv[1:]+['',''])[:3];C=json.load(open(f'{QUI}/{ID}-terreno.json'));FINTA='finta' in C
if FINTA:C={'zoom':0,'lon':0,'lat':0,'kx':1,'ky':-1,**C}
W,H,Z=C['w'],C['h'],C['zoom'];LO,LA,KX,KY=C['lon'],C['lat'],C['kx'],C['ky'];LENTI=[(*[(o-LO)*KX,(LA-l)*KY],r,m) for o,l,r,m in C.get('lenti',[])]
g=lambda t,m:t*(1+(m-1)*(1-t)**2)
def P(o,l):
    x,y=(o-LO)*KX,(LA-l)*KY
    for a,b,r,m in LENTI:
        d=math.hypot(x-a,y-b)
        if 0<d<r:k=r*g(d/r,m)/d;x,y=a+(x-a)*k,b+(y-b)*k
    return x,y
def inv(x,y):
    for a,b,r,m in LENTI[::-1]:
        t=np.linspace(0,1,2001);d=np.hypot(x-a,y-b);n=np.where(d<r,np.interp(np.minimum(d/r,1),g(t,m),t)*r,d);k=np.where(d>1e-6,n/np.maximum(d,1e-6),1/m);x,y=a+(x-a)*k,b+(y-b)*k
    return x/KX+LO,LA-y/KY
def dens(l,st):
    o=[l[0]]
    for a,b in zip(l,l[1:]):
        k=max(1,int(math.hypot(b[0]-a[0],b[1]-a[1])/st));o+=[(a[0]+(b[0]-a[0])*q/k,a[1]+(b[1]-a[1])*q/k) for q in range(1,k+1)]
    return o
# quote
yy,xx=np.mgrid[0:H,0:W].astype(np.float64)
if FINTA:
    sys.path.insert(0,QUI);from libera import quote;E=quote(C)
else:
    n=2**Z;lon,lat=inv(xx,yy);px=(lon+180)/360*n;py=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n
    X0,X1,Y0,Y1=int(px.min()),int(px.max()),int(py.min()),int(py.max());M=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256),np.float32)
    for i in range(X0,X1+1):
        for j in range(Y0,Y1+1):
            a=np.asarray(Image.open(f'{DEM}/{i}_{j}.png').convert('RGB')).astype(np.float32);M[(j-Y0)*256:(j-Y0+1)*256,(i-X0)*256:(i-X0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    E=nd.map_coordinates(M,[(py-Y0)*256,(px-X0)*256],order=1,mode='nearest')
print('quota',np.percentile(E,[0,5,50,95,100]).round())
# mare: tutto cio' che sta dentro il contorno dato; li' le zone di terra non arrivano
def dentroPoli(L):
    from PIL import ImageDraw
    m=Image.new('1',(W,H));ImageDraw.Draw(m).polygon([P(*p) for p in L],fill=1);return np.asarray(m)
MARE=dentroPoli(C['mare']) if 'mare' in C else E<=0 if FINTA else np.zeros((H,W),bool)
# isole: la costa viene dalle quote; "terre" aggiunge coste disegnate a mano, in punti della mappa, per le basi lontane fuori scala
if C.get('costa'):
    MARE=nd.gaussian_filter((E>.5).astype(np.float32),C['costa'])<.46
    # riquadri: terre lontane in un'altra scala (basi di partenza), con coste e quote vere
    from PIL import ImageDraw
    GT=json.load(open(f'{GEO}/ne_10m_land.json'))['features'] if C.get('riquadri') else []
    for q in C.get('riquadri',[]):
        x0,y0,x1,y1=q['box'];m=Image.new('1',(W,H));d=ImageDraw.Draw(m)
        for ft in GT:
            G=ft['geometry']
            for p in([G['coordinates']] if G['type']=='Polygon' else G['coordinates']):
                a=np.array([c[:2] for c in p[0]]);a=np.c_[(a[:,0]-q['lon'])*q['kx']+x0,(q['lat']-a[:,1])*q['ky']+y0]
                if a[:,0].max()<x0 or a[:,0].min()>x1 or a[:,1].max()<y0 or a[:,1].min()>y1:continue
                d.polygon([tuple(c) for c in a],fill=1)
        m=np.array(m);t=np.zeros((H,W),bool);t[max(0,y0):y1,max(0,x0):x1]=1;m&=t
        if q.get('liscia'):m=nd.gaussian_filter(m.astype(np.float32),q['liscia'],mode='nearest')>.5
        k=2**q['zoom'];lo=(xx-x0)/q['kx']+q['lon'];la=q['lat']-(yy-y0)/q['ky'];u=(lo[m]+180)/360*k;v=(1-np.arcsinh(np.tan(np.radians(la[m])))/math.pi)/2*k
        o=np.zeros(u.shape,np.float32)
        for a in range(int(u.min()),int(u.max())+1):
            for b in range(int(v.min()),int(v.max())+1):
                e=np.asarray(Image.open(f"{DEM}/{q['zoom']}-{a}_{b}.png").convert('RGB')).astype(np.float32);e=e[...,0]*256+e[...,1]+e[...,2]/256-32768;w=(u.astype(int)==a)&(v.astype(int)==b);o[w]=nd.map_coordinates(e,[(v[w]-b)*256,(u[w]-a)*256],order=1,mode='nearest')
        MARE&=~m;E[m]=np.maximum(o,1)*q.get('alt',1)
# costa lunga e senza isole: la terraferma di Natural Earth (dove le quote scendono sotto il mare anche nell'interno)
if C.get('costa_ne'):
    from PIL import ImageDraw
    m=Image.new('1',(W,H));d=ImageDraw.Draw(m)
    for ft in json.load(open(f'{GEO}/ne_10m_land.json'))['features']:
        G=ft['geometry']
        for p in([G['coordinates']] if G['type']=='Polygon' else G['coordinates']):
            q=[tuple(c[:2]) for c in p[0]]
            if min(o for o,_ in q)<LO+W/KX and max(o for o,_ in q)>LO and min(l for _,l in q)<LA and max(l for _,l in q)>LA-H/KY:d.polygon([P(*c) for c in dens(q,.01)],fill=1)
    MARE=nd.gaussian_filter((~np.array(m)).astype(np.float32),C['costa_ne'])>.5
E[MARE]=0
# fiumi: da Natural Earth per nome, oppure a mano e portati sul fondovalle
NE={}
for f in(() if FINTA else('ne_10m_rivers_lake_centerlines','ne_10m_rivers_europe')):
    for q in json.load(open(f'{GEO}/{f}.json'))['features']:
        G=q['geometry']
        if G:NE.setdefault(q['properties'].get('name') or '?',[]).extend([G['coordinates']] if G['type']=='LineString' else G['coordinates'])
s=3;ZZ=nd.minimum_filter(E,3)[::s,::s];h3,w3=ZZ.shape;fondo=nd.minimum_filter(ZZ,13)
def valle(a,b):
    a,b=[(min(w3-1,max(0,int(p[0]/s))),min(h3-1,max(0,int(p[1]/s)))) for p in(a,b)];D={a:0};pr={};Q=[(0,a)]
    while Q:
        d,p=heapq.heappop(Q)
        if p==b:break
        if d>D[p]:continue
        for u,v in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            x,y=p[0]+u,p[1]+v
            if 0<=x<w3 and 0<=y<h3:
                k=d+math.hypot(u,v)*(1+.55*min(40,ZZ[y,x]-fondo[y,x]))
                if k<D.get((x,y),1e18):D[(x,y)]=k;pr[(x,y)]=p;heapq.heappush(Q,(k,(x,y)))
    o=[b]
    while o[-1]!=a:o.append(pr[o[-1]])
    return [(x*s+1,y*s+1) for x,y in o[::-1]]
def liscio(l,k=2):
    for _ in range(k):l=[l[0]]+[q for a,b in zip(l,l[1:]) for q in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]+[l[-1]]
    return l
dentro=lambda p:-60<p[0]<W+60 and -60<p[1]<H+60
FI=[];costo=np.ones((H,W),np.float32)
for f in C['fiumi']:
    L=[]
    if 'ne' in f:
        for l in NE[f['ne']]:
            if 'tocca' in f and not any(abs(p[0]-f['tocca'][0])<.35 and abs(p[1]-f['tocca'][1])<.35 for p in l):continue
            q=[P(p[0],p[1]) for p in l];run=[]
            for p in q+[(1e9,1e9)]:
                if dentro(p):run.append(p)
                else:
                    if len(run)>1:L.append(liscio(run))
                    run=[]
    else:
        q=[P(*p) for p in f['p']];l=[]
        for a,b in zip(q,q[1:]):l+=valle(a,b)[0 if not l else 1:]
        l=[tuple(np.mean(l[max(0,k-2):k+3],axis=0)) for k in range(0,len(l),2)]+[l[-1]];L=[liscio(l,1)]
    for l in L:
        FI.append([f['n'],f['w'],l])
        r=max(1,int(f['w']/2))
        for x,y in dens(l,.7):
            x,y=int(x),int(y)
            if 0<=x<W and 0<=y<H:costo[max(0,y-r):y+r+1,max(0,x-r):x+r+1]=np.maximum(costo[max(0,y-r):y+r+1,max(0,x-r):x+r+1],f.get('c',12))
# zone
rn=np.random.default_rng(C.get('seme',7));nz=sum(nd.zoom(rn.random((H//k+3,W//k+3)),k,order=1)[:H,:W]*a for k,a in((90,1.1),(34,.9),(12,.7)))
Es=nd.gaussian_filter(E,2);gy,gx=np.gradient(Es);cost=costo+nz*C.get('mosso',1)*(costo<2)+np.minimum(2.2,np.hypot(gx,gy)*C.get('pendio',.9))
nomi=list(C['zone']);lab=np.full((H,W),-1,np.int16);dist=np.full((H,W),1e18);Q=[]
for i,k in enumerate(nomi):
    for q in C['zone'][k]:
        x,y=P(*q[:2]);x,y=int(x),int(y);x=min(W-1,max(0,x));y=min(H-1,max(0,y));d=-(q[2] if len(q)>2 else 0)
        dist[y,x]=d;lab[y,x]=i;Q.append((d,y,x,i))
def poligono(l):
    from PIL import ImageDraw
    m=Image.new('1',(W,H));ImageDraw.Draw(m).polygon([tuple(p) for p in l],fill=1);return np.asarray(m)
# depressione: tutto il fondo sotto una certa quota, piu' cio' che sta oltre, in un contorno dato, e' di una zona sola
CHIUSO=MARE;DEP=None
if 'depressione' in C:
    q=C['depressione'];DEP=nomi.index(q['zona']);m=(nd.gaussian_filter(E,3)<q['quota'])&~MARE&(yy>q['da']);L,k=nd.label(m);m=L==1+int(np.argmax(nd.sum(m,L,range(1,k+1))));m=nd.binary_closing(m,iterations=6)|poligono(q['oltre'])
    dist[m]=1e18;lab[m]=-1;Q=[v for v in Q if v[3]!=DEP];CHIUSO=MARE|m
heapq.heapify(Q);cost[MARE]=1e9;cl=cost.tolist()
while Q:
    d,y,x,i=heapq.heappop(Q)
    if d>dist[y,x]:continue
    for a,b,k in((1,0,1),(-1,0,1),(0,1,1),(0,-1,1),(1,1,1.414),(1,-1,1.414),(-1,1,1.414),(-1,-1,1.414)):
        v,u=y+a,x+b
        if 0<=v<H and 0<=u<W and not CHIUSO[v,u]:
            e=d+k*cl[v][u]
            if e<dist[v,u]-1e-9:dist[v,u]=e;lab[v,u]=i;heapq.heappush(Q,(e,v,u,i))
lab[lab<0]=-1
# mondi inventati: confini mossi, tranne dove seguono un fiume
if C.get('onda'):
    o=[nd.gaussian_filter(rn.standard_normal((H,W)),11) for _ in(0,1)]+[nd.gaussian_filter(rn.standard_normal((H,W)),4) for _ in(0,1)];o=[a/a.std() for a in o];k=C['onda']*np.clip(nd.distance_transform_edt(costo<2)/22,0,1)
    v=lab[np.clip(yy+(o[0]+o[2]*.35)*k,0,H-1).astype(int),np.clip(xx+(o[1]+o[3]*.35)*k,0,W-1).astype(int)];lab=np.where((lab>=0)&(v>=0),v,lab)
if DEP is not None:lab[(lab<0)&~MARE]=DEP
# niente isolotti: ogni zona e' il suo pezzo piu' grande, il resto va ai vicini
for _ in range(2):
    buchi=np.zeros((H,W),bool)
    for i in range(len(nomi)):
        L,m=nd.label(lab==i)
        if m>1:
            z=nd.sum(np.ones_like(L),L,range(1,m+1));buchi|=(lab==i)&(L!=1+int(np.argmax(z)))
    if buchi.any():
        ix=nd.distance_transform_edt(buchi,return_distances=False,return_indices=True);lab=lab[ix[0],ix[1]]
# contorni con lati in comune: si seguono i bordi tra i pixel, si semplifica ogni tratto una volta sola
pad=np.full((H+2,W+2),-1,np.int32);pad[1:-1,1:-1]=lab;seg={}
def lega(a,b):seg.setdefault(a,[]).append(b);seg.setdefault(b,[]).append(a)
for y,x in np.argwhere(pad[:,1:]!=pad[:,:-1]):lega((x,y-1),(x,y))
for y,x in np.argwhere(pad[1:,:]!=pad[:-1,:]):lega((x-1,y),(x,y))
nodi={p for p,v in seg.items() if len(v)!=2};nodi|={(0,0),(W,0),(0,H),(W,H)}
def rdp(l,e):
    if len(l)<3:return l
    a,b=np.array(l[0]),np.array(l[-1]);q=np.array(l[1:-1]);t=b-a;L=math.hypot(*t);d=np.abs(t[0]*(a[1]-q[:,1])-(a[0]-q[:,0])*t[1])/L if L else np.hypot(*(q-a).T);k=int(d.argmax())
    return rdp(l[:k+2],e)[:-1]+rdp(l[k+1:],e) if d[k]>e else [l[0],l[-1]]
fatti=set();arc=[]
def segui(p,q):
    l=[p,q];fatti.add((p,q));fatti.add((q,p))
    while l[-1] not in nodi:
        o=[k for k in seg[l[-1]] if k!=l[-2]][0];fatti.add((l[-1],o));fatti.add((o,l[-1]));l.append(o)
        if o==l[0]:break
    return l
for p in list(nodi):
    for q in seg.get(p,[]):
        if (p,q) not in fatti:arc.append(segui(p,q))
for p in seg:
    for q in seg[p]:
        if (p,q) not in fatti:arc.append(segui(p,q))
sys.setrecursionlimit(9000);el=[[] for _ in nomi]
for l in arc:
    (x0,y0),(x1,y1)=l[0],l[1]
    if x0==x1:A=pad[min(y0,y1)+1,x0+1];B=pad[min(y0,y1)+1,x0]
    else:A=pad[y0+1,min(x0,x1)+1];B=pad[y0,min(x0,x1)+1]
    if l[0]==l[-1]:m=len(l)//2;r=rdp(l[:m+1],1.6)[:-1]+rdp(l[m:],1.6)
    else:r=rdp(l,1.6)
    for k in(A,B):
        if k>=0:el[k].append(r)
def anelli(L):
    L=[list(l) for l in L];o=[]
    while L:
        a=L.pop()
        while a[0]!=a[-1]:
            for k,b in enumerate(L):
                if b[0]==a[-1]:a+=b[1:];L.pop(k);break
                if b[-1]==a[-1]:a+=b[::-1][1:];L.pop(k);break
            else:raise SystemExit('anello aperto')
        o.append(a[:-1])
    return sorted(o,key=lambda r:-abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))))
PV=[[k,[[[int(v) for p in r for v in p] for r in anelli(el[i])]]] for i,k in enumerate(nomi)]
json.dump({'pv':PV,'centri':{k:[round(v) for v in P(*C['zone'][k][0][:2])] for k in nomi}},open(f'{QUI}/{ID}-zone.json','w'),separators=(',',':'))
# ombre leggere: versante in luce a nord-ovest
Es=nd.gaussian_filter(E,C.get('sfuma',5));gy,gx=np.gradient(Es);d=np.tanh((gx*.7+gy*.7)*C.get('forza',1.5));v=nd.gaussian_filter(1+d*C.get('tono',.34),1.2)
R=f'{QUI}/../../www';Image.fromarray(np.clip(v*128,0,255).astype(np.uint8)).save(f'{R}/img-{ID}.webp',quality=80)
def corto(l):
    r=rdp([tuple(p) for p in l],.45);return [round(v,1) for p in r for v in p]
def tondo(l): # nei mondi inventati i bordi della palude sono morbidi
    if FINTA:
        for _ in range(3):l=[q for a,b in zip(l,l[1:]+l[:1]) for q in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]
    return l
PAL=''.join('M'+'L'.join('%.0f %.0f'%p for p in tondo([P(*q) for q in l]))+'Z' for l in C.get('palude',[])) or 'M0 0'
# campi minati: file di mine ai due lati del confine fra zone avverse
if 'mine' in C:
    A,B=[np.isin(lab,[nomi.index(k) for k in l]) for l in C['mine']];a=nd.gaussian_filter(A.astype(np.float32),6);gy,gx=np.gradient(a);F=[]
    for y,x in zip(*np.where(nd.binary_dilation(A)&nd.binary_dilation(B))):
        if all((x-u)**2+(y-v)**2>324 for u,v in F):F.append((x,y))
    o=[]
    for x,y in F:
        n=math.hypot(gx[y,x],gy[y,x])or 1;u,v=gx[y,x]/n,gy[y,x]/n
        for q,(a,b) in((0,C['mine']),(1,C['mine'][::-1])):
            for d,t in((11,-5),(17,5)):
                X,Y=x+(u*d-v*t if q==0 else -u*d-v*t),y+(v*d+u*t if q==0 else -v*d+u*t)
                if 0<=int(Y)<H and 0<=int(X)<W and lab[int(Y),int(X)]>=0 and nomi[lab[int(Y),int(X)]] in a:o.append([round(float(X)),round(float(Y))])
    C['disegno']['mine']=o
if FINTA:
    from libera import cime,selve
    ce=[C['zone'][k][0][:2] for k in nomi];D=C['disegno'];D['boschi']=D.get('boschi',[])+selve(C,lab,nomi,ce);D['simboli']=cime(C,E,ce+[s[1:3] for s in D.get('simboli',[])])+D.get('simboli',[])
TE={'pal':PAL,'fiumi':[[a,b,corto(l)] for a,b,l in FI],'sbarco':[],'porti':[],**C['disegno']}
open(f'{R}/js/mappe/{ID}-terra.js','w').write(f"// {C['nome']}: fiumi, boschi, ferrovie dell'epoca. Generato da tools/teatri/terreno.py: non modificare a mano\nexport default "+json.dumps(TE,ensure_ascii=False,separators=(',',':'))+';\n')
ar=np.bincount(lab[lab>=0],minlength=len(nomi));print({k:int(a) for k,a in zip(nomi,ar)})
