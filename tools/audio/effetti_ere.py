"""Suoni delle altre epoche: ferro, frecce e macchine d'assedio, polvere nera, draghi e magia, raggi, infetti.
Stanno in banchi a parte (audio/suoni_*.mp3) che si scaricano solo con le guerre che li usano: quelli delle guerre moderne non si toccano.
Uso: npm run suoni:ere [cartella per i WAV]"""
import sys,json,os,re
from concurrent.futures import ProcessPoolExecutor
import numpy as np
import effetti as E,registrati as reg
from effetti import *
def rr():return E.R
def curva(s,*P):return np.interp(T(s),*zip(*P))
def formanti(x,L):return sum(bp(x,f*.88,f*1.13)*g for f,g in L)
def gola(s,f,L,rug=.5,fiato=.3,sub=.4):
    """voce di un animale: corde vocali irregolari, raucedine, risonanze della gola"""
    f=np.broadcast_to(f,(n_(s),))*(1+rug*.06*E.lento(s,34,-1,1)+rug*.05*E.lento(s,11,-1,1));x=osc(f,s,'saw')*(1-.5*rug*E.lento(s,48))+osc(f*.5,s,'saw')*sub+rum(s)*fiato*(.5+.5*np.maximum(0,osc(f,s)));return formanti(x,L)+lp(x,260)*.35
# ---------- ferro ----------
def lama(s,f,g=1):return modi(s,[(f*q*(1+.004*rr().standard_normal()),a*g,d) for q,a,d in((1,.3,.16),(1.47,.42,.2),(2.09,.4,.15),(2.83,.3,.1),(3.71,.22,.07),(4.9,.12,.04))])
def spada(v):
    s=1.;L=[]
    for t,f,g in([(0,1180,1),(.17,1420,.7)],[(0,1010,1)],[(0,1330,.8),(.12,960,1),(.31,1510,.6)],[(0,1240,1),(.21,1080,.75)])[v]:L+=[(t,hp(rum(.05),2600)*giu(.05,.003,.00005)*1.3+osc(210,.05)*giu(.05,.012)*.7),(t,lama(.55,f),g),(t+.012,bp(rum(.16),3200,8500)*curva(.16,(0,0),(.03,.32),(.16,0))*(.4+.6*lento(.16,90)),g)]
    return fine(eco(mix(s,*L),'campo',.16),1.05)
def mischia(v):
    """due file che si urtano: scudi di legno, ferro, spinte"""
    L=[]
    for k in range(15):L.append((.03+rr().random()*1.35,[lambda:spada(rr().integers(4))[:n_(.5)]*.55,lambda:scudo(rr().integers(3)),lambda:lama(.35,900+900*rr().random())*.5][k%3](),.35+.65*rr().random()))
    return fine(eco(caldo(mix(1.9,*L),.9),'campo',.2),2.1)
def scudo(v):s=.3;return modi(s,[(165+22*v,1,.05),(390+40*v,.6,.03),(880,.25,.014)])+lp(rum(s),900)*giu(s,.016)*1.5+hp(rum(s),1800)*giu(s,.003)*.6
def frecce(v):
    """una scarica: corde che schioccano, aste che frusciano via"""
    L=[]
    for k in range((5,7,6)[v]):
        t=.01+k*.045+.05*rr().random();s=.6;f=1700+900*rr().random();w=bp(rum(s),f*.55,f*1.7)*curva(s,(0,0),(.07,.9),(.25,.4),(s,0))*(.72+.28*osc(24+8*rr().random(),s));L+=[(t,modi(.2,[(150+40*rr().random(),.8,.035),(330+60*rr().random(),.5,.024),(760,.2,.01)])+bp(rum(.2),900,3000)*giu(.2,.006)*.7,.7+.3*rr().random()),(t+.012,w,.5+.4*rr().random())]
    return fine(eco(mix(1.1,*L),'campo',.14),1.15)
def tonfo(v):
    """punte che si piantano nel legno e nella terra"""
    return fine(eco(mix(.6,*[(.01+k*.075+.05*rr().random(),modi(.16,[(240+90*rr().random(),.8,.022),(620+200*rr().random(),.45,.016),(1500,.16,.007)])+bp(rum(.16),700,4200)*giu(.16,.006)*.8,.5+.5*rr().random()) for k in range(4+v)]),'campo',.15),.8)
def catapulta(v):
    s=1.5;t=T(s);scr=bp(osc(np.interp(t,[0,.34],[62,120]),s,'saw')*(.4+.6*lento(s,60)),380,2200)*curva(s,(0,0),(.05,.5),(.3,.55),(.35,0));w=bp(rum(s),180,1100)*curva(s,(0,0),(.36,0),(.46,.9),(.8,0));b=.36
    return fine(eco(caldo(mix(s,(0,scr),(0,w),(b,modi(.7,[(88,1.3,.12),(176,.9,.09),(341,.7,.06),(730,.35,.03)])+lp(rum(.7),700)*giu(.7,.03)*1.8),(b+.16,modi(.3,[(120,.6,.07),(260,.4,.04)]),.7),(b+.02,sum(modi(.6,[(470+k*90,.13,.02)]) for k in range(3)))),1.4),'valle',.22),1.8)
def masso(v):
    s=1.7;L=[(0,osc(82*np.exp(-T(s)*7)+34,s)*giu(s,.17,.001)*2.2+lp(rum(s),620)*giu(s,.07,.001)*2.4+hp(rum(s),1200)*giu(s,.006)*.9)]
    for _ in range(22):a=.05+rr().gamma(2,.17);L.append((min(a,1.5),modi(.09,[(500+1500*rr().random(),.5,.012),(280+260*rr().random(),.5,.02)])+bp(rum(.09),600,3600)*giu(.09,.008)*.6,.55*rr().random()*np.exp(-a*1.2)))
    return fine(eco(caldo(mix(s,*L),1.3),'valle',.24),1.95)
def zoccoli(s,n,P=.42,cresce=1):
    L=[]
    for h in range(n):
        o=rr().random()*.3;p=P*(1+.05*rr().standard_normal());g=.5+.5*rr().random()
        for k in range(int(s/p)+1):
            for z,v in((0,1),(.1,.8),(.17,.9)):
                a=o+k*p+z+.006*rr().standard_normal()
                if 0<=a<s-.14:L.append((a,osc(170*np.exp(-T(.13)*25)+70,.13)*giu(.13,.024)*1.4+bp(rum(.13),260,2100)*giu(.13,.014)*.75,v*g*(.75+.4*rr().random())))
    x=mix(s,*L);return x*curva(s,(0,.25 if cresce else 1),(s*.62,1),(s*.8,.85),(s,0))
def grida(s,n=9,alto=1.):
    """uomini che urlano insieme, lontani uno dall'altro: solo l'impasto, nessuna parola"""
    o=np.zeros(n_(s))
    for k in range(n):
        d=.7+.6*rr().random();a=rr().random()*max(.05,s-d-.05);f=(150+95*rr().random())*alto;u=T(d)/d;x=osc(f*(1+.28*np.sin(np.pi*u**.7))*(1+.012*osc(5.5,d)),d,'saw')*(1-.3*lento(d,30))+rum(d)*.35;y=formanti(x,[(620+150*rr().random(),1),(1080+160*rr().random(),.75),(2550,.35)])*np.sin(np.pi*u)**.7;i=n_(a);o[i:i+len(y)]+=y[:len(o)-i]*(.4+.6*rr().random())
    return o/(o.std()+1e-9)*.22
def carica():s=3.1;return fine(eco(caldo(zoccoli(s,7)*.75+grida(s,11)*.55*curva(s,(0,.3),(1.6,1),(s,.2)),1.1),'campo',.16),3.2)
def corno(v):
    """corno da guerra: fiato, attacco sporco, quinta che sale"""
    s=2.3;t=T(s);N=([(0,.55,146.8),(.55,2.1,220)],[(0,2.,116.5)])[v];o=np.zeros(n_(s))
    for a,b,f in N:
        d=b-a;u=T(d);g=f*(1+.035*np.exp(-u/.05)*-1+.005*osc(5,d)*np.minimum(1,u/.5));e=np.interp(u,[0,.07,.2,d-.16,d],[0,.8,1,.85,0]);x=sum(osc(g*k,d)*np.exp(-.32*k*(1.55-.75*e))*(1 if k%2 else .8) for k in range(1,15))+bp(rum(d),300,1800)*.06;o[n_(a):n_(a)+len(x)]+=x*e
    return fine(eco(caldo(norm(o),1.5),'valle',.8),2.6)
def remi():
    s=3.2;L=[]
    for k in range(3):
        a=.05+k*1.;L+=[(a,osc(105*np.exp(-T(.4)*9)+62,.4)*giu(.4,.09)*1.2),(a+.1,bp(osc(95,.3,'saw')*lento(.3,50),400,1900)*curva(.3,(0,0),(.12,.35),(.3,0)))]
        for j in range(6):L.append((a+.2+.05*rr().random(),bp(rum(.6),350,3800)*curva(.6,(0,0),(.05,.8),(.2,.35),(.6,0))*(.6+.4*lento(.6,22)),.28+.2*rr().random()))
    return fine(eco(mix(s,*L),'mare',.2),3.3)
def tamburo(v):
    L=[(a,osc((98-6*v)*np.exp(-T(.7)*4)+52,.7)*giu(.7,.16)*1.5+lp(rum(.7),700)*giu(.7,.014)*1.1,g) for a,g in((0,1),(.42,.7),(.63,.75),(.84,1),(1.26,.6))];return fine(eco(caldo(mix(2.,*L),1.2),'valle',.35),2.4)
def grido(v):return fine(eco(grida(1.6,12+2*v,1+.06*v),'campo',.25),1.8)
# ---------- polvere nera ----------
def moschetto(v,acc=1):
    """acciarino che scatta, polvere del focone che soffia, poi il colpo pieno e grave"""
    r=np.random.default_rng(400+v);a=.07*acc;x=reg.somma(1.5,(modi(.05,[(2700,.3,.004),(1500,.35,.006)])+hp(rum(.05),2500)*giu(.05,.002)*.5,0,.35),(hp(rum(.1),2200)*curva(.1,(0,0),(.02,.8),(.1,.2)),.012,.22*acc),(reg.colpo(['bang_04','bang_02','bang_07'][v],[.92,.8,1][v]),a,1),(reg.filtra(reg.colpo('cannon_01',1.5),0,700),a,.55),(bp(rum(.5),500,3800)*giu(.5,.09,.004),a+.01,.22));return fine(reg.stanza(x,1.1,3000,.36,r),1.45)
def scarica(v):
    """un plotone: colpi quasi insieme, mai del tutto"""
    r=np.random.default_rng(430+v);P=[(moschetto(rr().integers(3),.3)[:n_(1.1)],.01+abs(rr().normal(0,.085)),.4+.3*rr().random()) for _ in range(11)];return fine(caldo(norm(reg.somma(2.1,*P)),1.5),2.1)
def cannonea(v):
    """cannone ad avancarica: più grave e più tondo di quello moderno, col fumo che soffia dopo"""
    r=np.random.default_rng(460+v);a,p=[('cannon_01',.66),('cannon_04',.62),('cannon_03',.64)][v];x=reg.somma(2.5,(reg.colpo(a,p),0,1),(reg.filtra(reg.colpo('cannon_02',p*.8),0,300),0,.9),(bp(rum(1.3),250,1900)*curva(1.3,(0,0),(.05,.9),(.35,.4),(1.3,0)),.03,.2));return fine(reg.stanza(x,2.,1800,.45,r),2.6)
def bordata():
    P=[(cannonea(k%3)[:n_(2.)],.02+k*.17+.05*rr().random(),.6+.3*rr().random()) for k in range(6)];return fine(caldo(norm(reg.somma(3.3,*P)),1.5),3.4)
def tromba():
    """la carica alla tromba: tre note, scritte qui"""
    o=[];t=0;L=[]
    for f,d in((392,.13),(392,.13),(523.3,.26),(392,.13),(523.3,.13),(659.3,.55)):
        u=T(d+.05);e=np.interp(u,[0,.012,.05,d-.02,d+.05],[0,1,.85,.75,0]);L.append((t,sum(osc(f*k*(1-.02*np.exp(-u/.015)),d+.05)*np.exp(-.24*k) for k in range(1,14))*e));t+=d
    return fine(eco(caldo(norm(mix(1.6,*L)),1.3),'valle',.55),1.9)
def vele():
    s=3.;c=bp(osc(np.interp(T(s),[0,.8,1.5,2.4,s],[70,96,60,88,66]),s,'saw')*lento(s,38),300,1500)*curva(s,(0,0),(.5,.4),(1.2,.05),(1.9,.35),(s,0));f=lp(rosa(s),1100)*(lento(s,6)**2)*curva(s,(0,0),(.3,.5),(2.2,.5),(s,0));a=bp(rosa(s),300,3200)*curva(s,(0,0),(1,.3),(2,.22),(s,0))*(.5+.5*lento(s,2));return fine(eco(c+f*.6+a,'mare',.2),s)
# ---------- draghi, bestie, magia ----------
def drago(v):
    s=2.3-.3*v;f=curva(s,(0,95),(.25,175-20*v),(.9,120),(s,58));x=gola(s,f,[(390,1),(820,.95),(1650,.7),(2900,.4)],1.6,.7,.8)*curva(s,(0,0),(.09,.9),(.5,1),(1.3,.6),(s,0));y=bp(rum(s),900,5200)*curva(s,(0,0),(.15,.35),(.7,.25),(s,0))*(.5+.5*lento(s,40));return fine(eco(caldo(norm(x)*1.5+y*.35,1.9),'valle',.6),2.9-.3*v)
def fuoco(v):
    s=1.9;r=bruno(s)*.55+bp(rum(s),200,2400)*(.4+.6*lento(s,17))*.75+hp(rum(s),2600)*(lento(s,70)**4)*.5;return fine(eco(caldo(r*curva(s,(0,0),(.1,1),(.7,.85),(1.2,.45),(s,0)),1.3),'campo',.2),2.)
def magia(v):
    s=1.4;t=T(s);u=np.minimum(1,t/.6);f=[330,392,294][v]*2**(u*1.0);x=sum(osc(f*q*(1+.004*osc(6+k,s)),s)*a for k,(q,a) in enumerate(((1,.5),(1.5,.35),(2.01,.3),(3.02,.14))))*curva(s,(0,0),(.08,.7),(.5,1),(.62,.3),(s,0));w=bp(rum(s),700,4200)*curva(s,(0,0),(.4,.4),(.6,.65),(1.,0))*.4
    C=[(.1+k*.055,modi(.7,[(1568*2**([0,3,7,10,12,15,19][k%7]/12)*[1,1.189,.89][v],.16,.2),(4100+300*k,.05,.08)]),.7) for k in range(9)];return fine(eco(mix(s,(0,x),(0,w),*C),'valle',.6),1.8)
def magiau(v):
    s=1.2;t=T(s);x=osc(620*np.exp(-t*5)+90,s)*giu(s,.2,.002)*1.1+bp(rum(s),400,3600)*giu(s,.1,.001)*1.2+modi(s,[(f*(1+.06*v),.22,.35) for f in(1174,1760,2637,3520)]);return fine(eco(caldo(x,1.2),'valle',.5),1.7)
def bestia(v):
    s=[1.2,.9,1.1][v];f=curva(s,*[[(0,120),(.2,150),(s,85)],[(0,210),(.2,280),(s,150)],[(0,75),(.3,100),(s,60)]][v]);return fine(eco(caldo(norm(gola(s,f,[(520,1),(1050,.8),(2100,.55),(3300,.3)],1.3,.5,.5)*curva(s,(0,0),(.05,1),(s*.55,.8),(s,0)))*1.2,1.6),'campo',.3),s+.35)
def ali():
    s=2.6;return fine(eco(caldo(mix(s,*[(.05+k*.46,lp(rum(.42),650)*curva(.42,(0,0),(.12,1),(.2,.45),(.42,0))*1.5+osc(58,.42)*curva(.42,(0,0),(.12,.8),(.3,0))+bp(rum(.42),700,2600)*curva(.42,(0,0),(.13,.3),(.25,0)),1-.13*k) for k in range(5)]),1.2),'campo',.2),2.7)
# ---------- raggi e astronavi ----------
def raggio(v):
    """scarica secca: la nota crolla in un attimo, con un filo di ronzio sotto"""
    s=.5;t=T(s);f=[2300,1900,2600,2100][v]*np.exp(-t*[15,12,17,13][v])+[190,160,230,175][v];x=osc(f,s)*giu(s,.1,.001)+osc(f*1.007,s,'saw')*giu(s,.055,.001)*.35+hp(rum(s),2500)*giu(s,.006)*.6+osc(110,s)*giu(s,.06)*.5
    y=mix(.8,(0,x),(.13,x,.55) if v%2 else (0,x,0));return fine(eco(caldo(y,1.3),'campo',.25),1.)
def plasma(v):
    s=1.;t=T(s);c=curva(s,(0,0),(.16,.5),(.18,0),(s,0))*osc(np.interp(t,[0,.17],[180,760]),s,'saw')*.3;f=np.where(t>.16,(420-40*v)*np.exp(-np.maximum(0,t-.16)*6)+55,0);x=(osc(f,s)*1.3+osc(f*1.5,s,'saw')*.3)*np.where(t>.16,np.exp(-np.maximum(0,t-.16)/.2),0)+bp(rum(s),250,2800)*np.where(t>.16,np.exp(-np.maximum(0,t-.16)/.07),0)*1.2;return fine(eco(caldo(lp(c,3000)+x,1.5),'valle',.35),1.5)
def urtop(v):
    s=1.5;t=T(s);x=osc(140*np.exp(-t*5)+32,s)*giu(s,.26,.002)*2+lp(rum(s),1500)*giu(s,.11,.001)*2+bp(rum(s),1500,7000)*giu(s,.3,.002)*(lento(s,85)**4)*2.4+osc(900*np.exp(-t*4)+120,s)*giu(s,.12)*.4;return fine(eco(caldo(x,1.5),'valle',.35),2.1)
def astronave():
    s=3.6;t=T(s);u=(t-1.5)*1.5;d=np.sqrt(1+u*u);k=1-.13*u/d;x=sum(osc(f*k,s,'saw')*a for f,a in((55,.5),(55.4,.5),(82.6,.35),(110.7,.25)));x=lp(x,700)*.8+osc(740*k,s)*.05*(1+osc(7,s))+bp(rum(s),200,1800)*.35*(.7+.3*lento(s,12));return fine(eco(caldo(norm(x*(1/d)**1.3)*np.minimum(1,t/.4),1.4),'valle',.3)[:n_(s)],s)
def servo():
    s=2.6;L=[]
    for k in range(4):f=np.interp(T(.42),[0,.1,.34,.42],[190,430,400,220]);L+=[(.03+k*.62,(osc(f,.42,'saw')*.22+osc(f*2.02,.42)*.18)*curva(.42,(0,0),(.05,1),(.34,.8),(.42,0))),(.03+k*.62+.42,modi(.4,[(92,1.4,.06),(210,.7,.05),(1240,.18,.03)])+lp(rum(.4),900)*giu(.4,.02)*1.4)]
    return fine(eco(caldo(mix(s,*L),1.2),'campo',.2),2.8)
# ---------- infetti ----------
def infetto(v):
    s=[1.9,1.5,2.1][v];f=curva(s,*[[(0,92),(.5,128),(1.2,104),(s,78)],[(0,140),(.3,185),(s,110)],[(0,70),(.8,96),(1.3,120),(s,66)]][v]);w=E.lento(s,3,.8,1.2);x=gola(s,f,[(480,1),(900,.7),(2300,.32)],1.5,.7,.5);return fine(eco(caldo(norm(x*curva(s,(0,0),(.25,.8),(s*.6,1),(s,0))*w),1.4),'valle',.55),s+.5)
def ringhio(v):
    s=.95;f=curva(s,(0,150+40*v),(.14,290+60*v),(.4,240),(s,130));return fine(eco(caldo(norm(gola(s,f,[(700,1),(1350,.9),(2700,.6)],1.8,.9,.4)*curva(s,(0,0),(.04,1),(.5,.8),(s,0)))*1.3,1.8),'campo',.3),1.25)
def morso(v):
    L=[(.02+k*.13+.03*rr().random(),modi(.12,[(340+120*rr().random(),.6,.016),(900,.3,.008)])+lp(rum(.12),1800)*giu(.12,.018,.003)*1.4+bp(rum(.12),1500,5000)*lento(.12,120)**3*giu(.12,.03)*1.1,.7+.3*rr().random()) for k in range(3)];return fine(mix(.6,*L),.6)
def sputo(v):
    s=1.1;x=bp(rum(s),500,3400)*curva(s,(0,0),(.06,1),(.2,.3),(.34,.1),(.36,.9),(.5,.4),(s,0))*(.5+.5*lento(s,45))+hp(rum(s),3500)*curva(s,(0,0),(.36,0),(.45,.35),(s,0))*(lento(s,60)**2);return fine(eco(x,'campo',.15),1.2)
V=lambda f,n:[lambda v=v:f(v) for v in range(n)]
BANCHI=dict(ferro=dict(spada=(V(spada,4),-13),mischia=(V(mischia,2),-10),scudo=(V(scudo,3),-12),frecce=(V(frecce,3),-12),tonfo=(V(tonfo,3),-14),catapulta=(V(catapulta,2),-8),masso=(V(masso,2),-6),carica=([carica],-8),corno=(V(corno,2),-11),remi=([remi],-12),tamburo=(V(tamburo,2),-10),grido=(V(grido,2),-15),vele=([vele],-14)),
 polvere=dict(moschetto=(V(moschetto,3),-9),salva=(V(scarica,2),-7),cannonea=(V(cannonea,3),-5),bordata=([bordata],-5),tromba=([tromba],-13)),
 fantasy=dict(drago=(V(drago,2),-7),fuoco=(V(fuoco,2),-9),magia=(V(magia,3),-13),magiau=(V(magiau,2),-10),bestia=(V(bestia,3),-10),ali=([ali],-12)),
 futuro=dict(raggio=(V(raggio,4),-13),plasma=(V(plasma,3),-9),urtop=(V(urtop,2),-6),astronave=([astronave],-10),servo=([servo],-11)),
 zombi=dict(infetto=(V(infetto,3),-13),ringhio=(V(ringhio,2),-11),morso=(V(morso,2),-14),sputo=([lambda:sputo(0)],-13)))
def banco_ere(q):
    nome,seme=q;E.R=np.random.default_rng(seme);pos=.12;I={};t0=np.zeros(n_(pos));t0[n_(.01):n_(.0115)]=.7;tot=[t0] # stesso impulso d'inizio degli altri banchi
    for k,(fs,v) in BANCHI[nome].items():
        I[k]=[]
        for f in fs:x=piccolo(hp(f(),28),8);x=x/np.abs(x).max()*db(v);b=n_(.004);x[-b:]*=np.linspace(1,0,b);I[k].append([round(pos,4),round(len(x)/SR,4)]);tot+=[x,np.zeros(n_(.1))];pos+=len(x)/SR+n_(.1)/SR
    y=np.concatenate(tot);salva(y,WWW+f'audio/suoni_{nome}.mp3',80);return nome,I,y
# riscrive solo la riga dei banchi nuovi e le durate delle musiche: gli indici dei suoni moderni restano com'erano
def indice(I=None):
    p=QUI+'/suoni_ere.json'
    if I:json.dump(I,open(p,'w'))
    I=json.load(open(p));f=WWW+'js/cues.js';s=re.sub(r'\n// Banchi delle altre epoche.*?;(?=\n)','',open(f).read(),flags=re.S);D=json.load(open(QUI+'/durate.json'));j=lambda x:json.dumps(x,separators=(',',':'))
    s=re.sub(r'export const LEN=.*?;\n',lambda m:'export const LEN='+j(D)+';\n',s);s=s.replace('\nexport const AMB=','\n// Banchi delle altre epoche: file audio/suoni_*.mp3\nexport const FXE='+j({'suoni_'+k:v for k,v in I.items()})+';\nexport const AMB=');open(f,'w').write(s)
if __name__=='__main__':
    with ProcessPoolExecutor(3) as e:B=list(e.map(banco_ere,[(k,300+j) for j,k in enumerate(BANCHI)]))
    err=[]
    for nome,I,y in B:
        for k,L in I.items():
            for a,d in L:
                s=y[n_(a):n_(a+d)];F=np.abs(np.fft.rfft(s))**2;f=np.fft.rfftfreq(len(s),1/SR);c=(F*f).sum()/F.sum();u=np.abs(s);print(f"{nome:8}{k:10}{d:5.2f}s picco {20*np.log10(u.max()):6.1f} rms {10*np.log10((s**2).mean()):6.1f} centro {c:6.0f} Hz  attacco {np.flatnonzero(u>.5*u.max())[0]/SR*1e3:5.0f} ms  sopra 420 Hz {F[f>420].sum()/F.sum()*100:3.0f}%")
                if not np.isfinite(s).all():err.append(k)
        if len(sys.argv)>1:os.makedirs(sys.argv[1],exist_ok=True);np.save(f'{sys.argv[1]}/{nome}.npy',y)
    indice({n:I for n,I,_ in B});print('ERRORI '+str(err) if err else 'OK');sys.exit(bool(err))
