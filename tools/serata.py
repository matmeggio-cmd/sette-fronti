# Contributo di ogni regola aggiuntiva al distacco finale: regressione sulla mediana. Uso: python3 tools/serata.py dati.txt
import sys,numpy as np,collections
D=collections.defaultdict(list)
for l in open(sys.argv[1]):
    p=l.split();D[p[0],p[1]].append(list(map(int,p[2:])))
K=['units','adv','crt','ev','obj','tech','alc','nuc','cmd','pat']
for (s,c),L in D.items():
    A=np.array(L,float);y=A[:,0];X=A[:,1:]
    on=[j for j in range(10) if X[:,j].std()>0];base=[j for j in range(10) if X[:,j].min()==1]
    M=np.c_[np.ones(len(y)),X[:,on]];b=np.linalg.lstsq(M,y,rcond=None)[0]
    lam=1.0
    for _ in range(80):
        w=1/np.maximum(np.abs(y-M@b),1.0);W=M*w[:,None];P=np.eye(M.shape[1])*8;P[0,0]=0
        b=np.linalg.solve(M.T@W+P/8,W.T@y)
    r=y-M@b;d={K[j]:round(v) for j,v in zip(on,b[1:]) if abs(v)>=1.5}
    print(s,c,len(y),'base',round(b[0]),d,'vinceAX',round(np.mean(r>0),2),'senza corr',round(np.mean(y>0),2))
