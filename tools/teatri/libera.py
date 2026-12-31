"""Quote inventate per i mondi che non esistono (fantasy, pianeti). Lo usa terreno.py quando in ID-terreno.json c'e' la chiave "finta".
Tutto e' in punti della mappa e nasce dal seme: stesso file, stessa mappa.
"finta": {"seme":n, "terre":[[[x,y],...]] contorni a grandi linee, "acque":[...] golfi e laghi, "frastaglio":pixel di costa frastagliata,
 "fiordi":quanto entra il mare (0-2), "piana":quota media, "colline":quanto ondula la pianura, "monti":[{"p":[[x,y],...],"h":altezza,"w":larghezza}], "coni":[[x,y,altezza,raggio]], "conche":[[x,y,profondita,raggio]]}"""
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
def rumore(rn,W,H,passo,ottave=4,cresta=False):
    o=np.zeros((H,W),np.float32);a=1;s=0
    for _ in range(ottave):
        k=max(2,int(passo));g=rn.random((H//k+4,W//k+4)).astype(np.float32);b=nd.zoom(g,k,order=3)[k//2:k//2+H,k//2:k//2+W]*2-1
        o+=a*((1-np.abs(b)*2) if cresta else b);s+=a;a*=.5;passo/=2
    return o/s
def quote(C):
    W,H,F=C['w'],C['h'],C['finta'];rn=np.random.default_rng(F['seme']);yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    def pieno(L):
        m=Image.new('1',(W,H));d=ImageDraw.Draw(m)
        for l in L:d.polygon([tuple(p) for p in l],fill=1)
        return np.array(m)
    t=pieno(F['terre'])&~pieno(F.get('acque',[]))
    # la costa: distanza con segno dal contorno a grandi linee, piu' rumore a piu' scale
    f=F.get('frastaglio',26);d=nd.distance_transform_edt(t)-nd.distance_transform_edt(~t);d=nd.gaussian_filter(d,9)+rumore(rn,W,H,150,5)*f*2.2+rumore(rn,W,H,46,3)*f*F.get('fiordi',.9)+rumore(rn,W,H,18,2)*f*.22
    # via gli specchi d'acqua chiusi e gli scogli troppo piccoli per vedersi
    for segno,minimo in((-1,F.get('lago',3000)),(1,F.get('scoglio',260))):
        L,k=nd.label(d*segno>0);z=nd.sum(np.ones_like(L),L,range(1,k+1));m=np.isin(L,1+np.where(z<minimo)[0]);d[m]=-segno*2
    terra=d>0;E=F.get('piana',60)*(1-np.exp(-np.maximum(d,0)/70))*(1+.8*rumore(rn,W,H,170,4))+np.maximum(d,0)**.5*2
    creste=rumore(rn,W,H,84,5,True);fini=rumore(rn,W,H,34,3,True);onda=rumore(rn,W,H,130,3)*34,rumore(rn,W,H,130,3)*34
    for m in F.get('monti',[]):
        D=np.full((H,W),1e9,np.float32);P=m['p']
        for a,b in zip(P,P[1:]):
            ux,uy=b[0]-a[0],b[1]-a[1];k=np.clip(((xx+onda[0]-a[0])*ux+(yy+onda[1]-a[1])*uy)/(ux*ux+uy*uy),0,1);D=np.minimum(D,np.hypot(xx+onda[0]-a[0]-k*ux,yy+onda[1]-a[1]-k*uy))
        g=np.exp(-(D/m['w'])**2);E+=m['h']*g*(.45+.55*np.clip(creste*.7+fini*.3+.35,0,1.4))
    for x,y,h,r in F.get('coni',[]):E+=h*np.exp(-np.hypot(xx-x,yy-y)/r)*(1+.18*creste)
    for x,y,h,r in F.get('conche',[]):E-=h*np.exp(-(np.hypot(xx-x,yy-y)/r)**2)
    E+=8*fini+rumore(rn,W,H,60,3)*F.get('colline',26);E=np.maximum(E,1.5);E[~terra]=0;return E.astype(np.float32)
def cime(C,E,centri):
    """Le vette da disegnare sulla mappa: i punti piu' alti, distanti fra loro e lontani dalle citta'. "cime" nel json: quota minima."""
    H,W=E.shape;q=nd.gaussian_filter(E,4);m=C['finta'].get('cime',330);passo=C['finta'].get('passo',31);yy,xx=np.where((q>=nd.maximum_filter(q,15))&(q>m));o=[]
    for k in np.argsort(-q[yy,xx]):
        x,y=int(xx[k]),int(yy[k])
        if all((x-a)**2+((y-b)*1.5)**2>passo**2 for _,a,b,_ in o) and all(abs(x-a)>40 or not -44<y-b<32 for a,b in centri):o.append(['monte',x,y,round(float(min(1.5,.7+(q[y,x]-m)/900)),2)])
    return sorted(o,key=lambda r:r[2])
def selve(C,lab,nomi,centri):
    """Boschi fitti nelle zone elencate in "selva": macchie [x,y,a,b] che riempiono la zona e lasciano libera la citta'."""
    rn=np.random.default_rng(C['finta']['seme']+1);o=[]
    for k in C['finta'].get('selva',[]):
        d=nd.distance_transform_edt(np.pad(lab==nomi.index(k),1))[1:-1,1:-1];yy,xx=np.where(d>17);p=[]
        for j in rn.permutation(len(xx)):
            x,y=int(xx[j]),int(yy[j]);r=min(30,float(d[y,x])-3)
            if all((x-a)**2+(y-b)**2>(r+c)**2*.72 for a,b,c in p) and all(abs(x-a)>40+r*.8 or not -30-r*.7<y-b<26+r*.7 for a,b in centri):p.append((x,y,r))
        o+=[[x,y,round(r),round(r*.8)] for x,y,r in p]
    return o
