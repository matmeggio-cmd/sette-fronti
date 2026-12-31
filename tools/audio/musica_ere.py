"""Musiche delle cinque ere, del Giappone dei samurai e della città assediata: tre brani per ognuna, scritti qui nota per nota.
calma e tensione hanno stessi accordi, tempo e durata, perché nel gioco suonano insieme e si dosano."""
import voci as V
def componi(brano,I,CH):
    CH.update({'Dv':'D2 A3 D4 A4','Eb':'Eb2 Bb3 Eb4 G4','Ek':'Eb2 Bb3 Eb4 G4','Dk':'D2 A3 D4 G4','Gk':'G2 G3 D4 G4','Bk':'Bb1 Bb3 D4 F4','C7':'C2 G3 Bb3 E4','Fa':'F2 A3 C4 G4','Ca':'C2 G3 D4 E4','Gm9':'G2 Bb3 D4 A4','Asus':'A1 A3 D4 E4','Dq':'D2 A3 D4 F4','Ebz':'Eb2 G3 Bb3 D4','Gz':'G2 Bb3 D4 F4'})
    I.update({'lira':(24,'arpa',1),'lira2':(46,'arpa',-1),'aulo':(68,'solo',-2),'canne':(75,'solo',-1),'corin':(69,'solo',-1),'tamb':(116,'perc',-1),'corno2':(61,'ottoni',-2),'shan':(111,'solo',-7),
      'liuto':(24,'arpa',2),'dolce':(74,'solo',-1),'vielle':(110,'solo',-5),'organetto':(19,'coro',-9),'voci':(52,'coro',0),'piva':(109,'solo',-10),'ciar':(68,'solo',-1),
      'koto':(107,'arpa',2),'shaku':(77,'solo',0),'shami':(106,'arpa',0),'fue':(72,'solo',-5),
      'oboe':(68,'solo',-2),'fag':(70,'solo',-1),'piffero':(72,'solo',-6),'quart':(48,'archi',-1),'clav':(6,'arpa',-4),
      'coro2':(53,'coro',-2),'cel':(8,'arpa',1),'flau':(73,'solo',0),
      'stap':(V.V['tappeto'],'coro',0),'sgoc':(V.con(V.V['goccia'],V.eco(.46875,.45)),'chit',-2),'svet':(V.con(V.V['vetro'],V.eco(.625,.36)),'solo',0),'sbas':(V.V['basso'],'bassi',-1),'smor':(V.V['morso'],'bassi',-3),'sott':(V.V['ottone'],'ottoni',2),'sbat':(V.V['colpi'],'kit',-2),
      'cuore':(V.V['cuore'],'perc',0),'fiato':(V.V['fiato'],'coro',2),'rasc':(V.V['raschio'],'coro',-6),'pianr':(0,'solo',2,V.nastro(13,.5)),'cari':(8,'solo',4,V.nastro(18,.7)),'zbas':(V.V['morso'],'bassi',-5)})
    larga=dict(sec=3.2,scuro=1.1,primi=0)
    # ---------- Antichità: lira, aulos, tamburo a cornice; in sei ottavi ----------
    AN=['Dm','Dm','C','Dm','F','C','Gm','Dm','Bb','C','Dm','Dm','Gm','Am','Dm','Dm']
    A1='A4:3 G4:1 F4:2 | G4:1 A4:1 F4:1 D4:3 | E4:3 G4:1 E4:2 | F4:1 E4:1 F4:1 D4:3 | C5:3 A4:1 C5:2 | G4:1 A4:1 G4:1 E4:3 | Bb4:3 A4:1 G4:2 | A4:2 F4:1 D4:3'
    A2='D5:3 C5:1 Bb4:2 | C5:1 Bb4:1 G4:1 E4:3 | A4:3 D5:1 A4:2 | F4:6 | G4:2 A4:1 Bb4:3 | A4:2 G4:1 E4:3 | F4:1 G4:1 A4:1 F4:2 E4:1 | D4:6'
    @brano('calma_antica',144,AN,6,seme=51,lufs=-21,sala=larga)
    def _(o):
        o.arpeggio('lira',0,96,.44,1,(0,1,2,3,2,1));o.arpeggio('lira2',48,96,.3,2,(1,3,2))
        o.linea('aulo',A1,0,.6);o.linea('canne',A2,48,.58);o.linea('corin',A2,48,.36,-12)
        for j in range(16):c=o.ac(j*6);o.nota('cello',j*6,6.1,c[0]+12,.34);o.nota('vla',j*6,6.1,c[1],.26)
        o.fraseg('cello',0,96);o.fraseg('vla',0,96);o.tappeto(.2,48,96,'vln',None)
        o.colpi('tamb',50,[(0,.7),(2,.3),(3,.5),(5,.35)],.34,12,96);o.colpi('kit',54,[(3,.5),(5,.3)],.2,24,96)
    @brano('tensione_antica',144,AN,6,seme=52)
    def _(o):
        o.ost('arco',[0,None,0,7,0,0],1,.62,acc=3);o.ost('cb',[0,None,None,0,None,0],1,.76);o.tappeto(.32,0,96,'trem',None)
        o.colpi('taiko',38,[(0,1),(2,.45),(3,.75),(4,.35),(5,.5)],.62);o.colpi('tamb',52,[(1,.4),(2,.6),(4,.5),(5,.6)],.36,24,96);o.colpi('kit',54,[(k,.6 if k%3==0 else .3) for k in range(6)],.26)
        o.linea('corno','-:24 | F3:6 | G3:6 | G3:3 Bb3:3 | A3:6 | -:24 | Bb3:6 | A3:6 | F3:3 A3:3 | D3:6',0,.56)
        for b in(42,90):o.rullo('taiko',45,b,6,.12,.55,.5)
    AB=['Dm','Dm','C','Dm','Dm','Bb','C','Dm','Gm','Dm','Eb','Dm','Bb','C','Dm','Dm']
    B1='D4:1.5 D4:.5 A4:2 | G4:1 F4:1 D4:2 | C4:1.5 C4:.5 G4:2 | F4:1 E4:1 D4:2 | D4:1.5 D4:.5 A4:2 | Bb4:1.5 A4:.5 F4:2 | G4:1 A4:1 C5:2 | A4:4'
    B2='Bb4:1.5 A4:.5 G4:2 | A4:1 G4:1 F4:2 | G4:1.5 F4:.5 Eb4:2 | F4:1 E4:1 D4:2 | D5:1.5 C5:.5 Bb4:2 | C5:1 Bb4:1 G4:2 | A4:1.5 G4:.5 F4:1 E4:1 | D4:4'
    @brano('battaglia_antica',128,AB,seme=53,lufs=-17)
    def _(o):
        o.ost('arco',[0,0,7,0,0,7,12,7],.5,.78,ott=12);o.ost('cb',[0,None,0,0],.5,.86);o.colpi('tuba','r',[(0,.9),(1.5,.6),(2,.7)],.8,d=.6)
        o.colpi('taiko',38,[(0,1),(.5,.45),(1,.7),(1.5,.55),(2,.95),(3,.75),(3.5,.6)],.92);o.colpi('tamb',50,[(1,.8),(1.75,.5),(3,.9),(3.75,.6)],.66);o.colpi('kit',54,[(k*.5,.8 if k%2 else .45) for k in range(8)],.42);o.colpi('timp','r',[(0,1),(2,.7)],.85)
        o.linea('corno',B1,0,.86);o.linea('tbn',B1,0,.66,-12);o.linea('corno',B2,32,.88);o.linea('tromba',B2,32,.66);o.linea('ciar',B2,32,.62,12);o.tappeto(.42,0,64,'vln',None,12);o.tappeto(.3,32,64,'voci',None)
        for b in(0,16,32,48):o.nota('kit',b,4,49,.55)
        for b in(30,62):o.rullo('taiko',45,b,2,.3,.8,.25)
    # ---------- Medioevo: liuto, flauto dolce, organo portativo, viella; in tre ----------
    ME=["Dm","C","F","C","Dm","Am","C","Dm"]*2+["F","C","Dm","Am","G","Dm","C","Dm"]
    M1='D5:2 E5:1 | C5:2 G4:1 | A4:2 C5:1 | G4:3 | F4:1 G4:1 A4:1 | C5:2 B4:1 | G4:1 F4:1 E4:1 | D4:3'
    M2='A4:2 C5:1 | G4:2 E4:1 | F4:1 G4:1 A4:1 | E4:3 | B4:2 D5:1 | A4:2 F4:1 | G4:1 F4:1 E4:1 | D4:3'
    @brano('calma_medio',108,ME,3,seme=54,lufs=-21,sala=dict(sec=3.6,scuro=1.,primi=1))
    def _(o):
        o.arpeggio('liuto',0,72,.42,.5,(0,2,1,3,2,1));o.linea('dolce',M1,0,.56);o.linea('vielle',M1,24,.5);o.linea('dolce',M1,24,.4,12);o.linea('voci',M2,48,.6);o.linea('dolce',M2,48,.44,12)
        for j in range(24):
            c=o.ac(j*3);o.nota('cello',j*3,3.05,c[0]+12,.3)
            if j>7:
                for m in c[1:]:o.nota('organetto',j*3,2.96,m,.3)
        o.fraseg('cello',0,72);o.colpi('tamb',50,[(0,.6),(1.5,.25),(2,.4)],.3,24,72)
        for b in(0,24,48):o.nota('camp',b,3,62,.24)
    @brano('tensione_medio',108,ME,3,seme=55)
    def _(o):
        o.ost('arco',[0,0,7,0,7,0],.5,.58,acc=6);o.ost('cb',[0,None,0],1,.74);o.tappeto(.3,0,72,'trem',None);o.colpi('taiko',38,[(0,1),(1,.4),(2,.65),(2.5,.45)],.62);o.colpi('tamb',52,[(.5,.4),(1.5,.5),(2,.6)],.34,12,72)
        for j in range(24):
            c=o.ac(j*3);o.nota('voci',j*3,3.05,c[0]+12,.4);o.nota('voci',j*3,3.05,c[0]+19,.32)
        o.fraseg('voci',0,72);o.linea('tbn','-:24 | D3:3 | E3:3 | F3:3 | E3:3 | D3:3 | C3:3 | E3:3 | D3:3 | -:24',0,.5)
        for b in(0,24,48):o.nota('camp',b,4,50,.42)
        for b in(21,45,69):o.rullo('taiko',45,b,3,.1,.5,.25)
    MB=['Dm','Dm','C','C','Dm','Dm','Am','Dm','F','C','G','Dm','F','C','Am','Dm']
    N1='D4:2 E4:1 F4:2 G4:1 | A4:3 D4:3 | G4:2 F4:1 E4:2 G4:1 | C4:3 E4:3 | D4:2 E4:1 F4:2 G4:1 | A4:3 D5:3 | C5:2 B4:1 A4:2 E4:1 | F4:2 E4:1 D4:3'
    N2='A4:2 A4:1 C5:3 | G4:2 G4:1 C5:3 | B4:2 A4:1 G4:2 B4:1 | A4:6 | A4:2 C5:1 A4:3 | G4:2 E4:1 G4:3 | A4:2 G4:1 E4:3 | D4:6'
    @brano('battaglia_medio',204,MB,6,seme=56,lufs=-17,sala=dict(sec=2.,scuro=1.1,primi=1))
    def _(o):
        o.colpi('taiko',38,[(0,1),(2,.5),(3,.9),(5,.6)],.92);o.colpi('tamb',50,[(1,.4),(2,.7),(4,.5),(5,.8)],.6);o.colpi('drum',38,[(0,.7),(2,.4),(3,.8),(4,.4),(5,.6)],.42);o.colpi('timp','r',[(0,1),(3,.65)],.85);o.colpi('kit',54,[(2,.6),(5,.7)],.42)
        o.ost('arco',[0,7,0,12,7,0],1,.76,ott=12,acc=3);o.ost('cb',[0,None,0,0,None,0],1,.86);o.stab([b+t for b in range(0,96,6) for t in(0,3)],.56,d=1.2)
        o.linea('ciar',N1,0,.72);o.linea('corno',N1,0,.8);o.linea('piva',N1,0,.5,12);o.linea('corno',N2,48,.88);o.linea('tromba',N2,48,.7);o.linea('ciar',N2,48,.6,12);o.tappeto(.44,0,96,'vln',None,12);o.tappeto(.34,48,96,'voci',None)
        for b in(0,24,48,72):o.nota('kit',b,5,49,.55);o.nota('camp',b,5,62,.4)
    # ---------- Giappone: koto, shakuhachi, shamisen, taiko; scala re mi♭ sol la si♭ ----------
    GI=['Dk','Dk','Gk','Gk','Ek','Dk','Gk','Dk','Ek','Gk','Dk','Dk']
    S1='A4:3 Bb4:1 | A4:4 | G4:2 Bb4:1 A4:1 | G4:4 | G4:1 Bb4:3 | A4:4 | D5:3 Bb4:1 | A4:2 G4:2 | Bb4:2 G4:2 | G4:1 A4:1 Bb4:2 | A4:1 G4:3 | D4:4'
    @brano('calma_giappone',72,GI,seme=57,lufs=-21,sala=dict(sec=3.8,scuro=1.1,primi=0))
    def _(o):
        o.linea('shaku',S1,0,.66)
        # il koto risponde: accordo spezzato, poi una scala che scende o sale nei respiri del flauto
        G={'Dk':'D4 G4 A4 D5 G5 A5','Gk':'D4 G4 Bb4 D5 G5 Bb5','Ek':'Eb4 G4 Bb4 Eb5 G5 Bb5'}
        import re;num=lambda s:[{'D':2,'E':4,'G':7,'A':9,'B':11}[x[0]]-('b' in x)+12*(int(x[-1])+1) for x in s.split()]
        for j in range(12):
            b=j*4;c=o.ac(b);S=num(G[o.ch[j]]);o.nota('koto',b,4,c[0]+12,.62);o.nota('koto',b+.5,3,c[0]+19,.44)
            for k,q in enumerate((S[1],S[2],S[3])):o.nota('koto',b+1+k*.5,3,q,.44-.04*k)
            if j%2:
                for k,q in enumerate(S[::-1] if j%4==1 else S):o.nota('koto',b+2.5+k*.25,2.4,q,.3+.03*k)
            else:o.nota('koto',b+3,2,S[4],.34);o.nota('koto',b+3.5,2,S[3],.28)
        for j in range(12):c=o.ac(j*4);o.nota('cello',j*4,4.05,c[0]+12,.26);o.nota('vla',j*4,4.05,c[2],.2)
        o.fraseg('cello',0,48);o.fraseg('vla',0,48);o.colpi('taiko',40,[(0,.6),(3.5,.3)],.3,8,48,8);o.colpi('camp',74,[(0,.5)],.26,0,48,16)
    @brano('tensione_giappone',72,GI,seme=58)
    def _(o):
        o.ost('shami',[0,None,12,0,None,12,7,None],.25,.6,ott=12);o.ost('cb',[0,None,None,0],.5,.7);o.tappeto(.32,0,48,'trem',None);o.colpi('taiko',36,[(0,1),(1.5,.5),(2,.7),(3.25,.4),(3.5,.55)],.66);o.colpi('tamb',52,[(.5,.4),(1,.6),(2.5,.45),(3,.65)],.4,8,48);o.colpi('legno',76,[(0,.8),(3,.4)],.36)
        o.linea('shaku','-:16 | Bb3:4 | A3:4 | G3:4 | A3:4 | -:16',0,.5)
        # colpi che si rincorrono sempre più fitti
        for b0 in(14,30,46):
            t=0;k=0
            while t<1.95:o.nota('legno',b0+t,.2,72,.3+.35*t/2);t+=max(.09,.5*.8**k);k+=1
    GB=['Dk','Dk','Gk','Dk','Dk','Bk','Ek','Dk','Gk','Dk','Ek','Dk','Bk','Gk','Ek','Dk']
    T1='D4:1.5 G4:.5 A4:2 | A4:1 Bb4:1 A4:2 | D5:1.5 Bb4:.5 G4:2 | A4:4 | D4:1.5 G4:.5 A4:2 | Bb4:1.5 A4:.5 F4:2 | G4:1 Bb4:1 Eb5:2 | D5:4'
    T2='D5:1.5 Bb4:.5 G4:2 | A4:1 G4:1 D4:2 | G4:1.5 Bb4:.5 Eb5:2 | D5:1 Bb4:1 A4:2 | F4:1.5 G4:.5 Bb4:2 | D5:1 Bb4:1 G4:2 | G4:1 Eb4:1 G4:1 Bb4:1 | A4:2 D4:2'
    @brano('battaglia_giappone',132,GB,seme=59,lufs=-17)
    def _(o):
        o.colpi('taiko',36,[(0,1),(.75,.6),(1.5,.75),(2,.95),(2.5,.5),(3,.8),(3.5,.65)],1.);o.colpi('taiko',45,[(.5,.5),(1,.8),(1.75,.5),(2.25,.55),(3,.85),(3.25,.5),(3.75,.6)],.8);o.colpi('tamb',52,[(1,.8),(3,.9),(3.5,.5)],.6);o.colpi('legno',76,[(k*.5,.8 if k%4==0 else .4) for k in range(8)],.42);o.colpi('timp','r',[(0,1),(2,.6)],.75)
        o.ost('shami',[0,0,12,0,7,0,12,7],.25,.74,ott=12);o.ost('arco',[0,0,7,0],.5,.68);o.ost('cb',[0,0],1,.84);o.linea('fue',T1,0,.62,12);o.linea('corno',T1,0,.82);o.linea('corno',T2,32,.86);o.linea('tromba',T2,32,.62);o.linea('fue',T2,32,.62,12);o.tappeto(.44,0,64,'vln',None,12);o.tappeto(.3,32,64,'voci',None)
        for b in(0,16,32,48):o.nota('kit',b,4,52,.6);o.nota('kit',b,4,49,.4)
        for b in(15,31,47,63):o.rullo('taiko',42,b,1,.45,.95,.125)
    # ---------- Imperi: fiati da serenata, archi pizzicati, poi pifferi e tamburi ----------
    IM=['Dm','Dm','A','A','Dm','Gm','A','Dm','F','F','C','F','Gm','Dm','A','Dm']
    J1='D5:1.5 E5:.5 F5:1 | A4:2 D5:1 | C#5:1.5 D5:.5 E5:1 | A4:3 | F5:1.5 E5:.5 D5:1 | Bb4:2 D5:1 | C#5:1 E5:1 C#5:1 | D5:3'
    J2='C5:1.5 D5:.5 C5:1 | A4:2 F4:1 | G4:1.5 A4:.5 G4:1 | A4:3 | Bb4:1.5 A4:.5 G4:1 | A4:2 F4:1 | E4:1 A4:1 C#4:1 | D4:3'
    @brano('calma_imperi',72,IM,3,seme=61,lufs=-21)
    def _(o):
        o.linea('oboe',J1,0,.56);o.linea('clar',J1,0,.4,-12);o.linea('violino',J2,24,.5,12);o.linea('clar',J2,24,.52)
        o.arpeggio('pizz',0,48,.4,.5,(0,1,2,3,2,1));o.arpeggio('piano',0,48,.22,.5,(0,2,1,3,1,2));o.tappeto(.26,0,48,'quart','cb')
        o.linea('fag','D3:3 | F3:3 | E3:3 | C#3:3 | D3:3 | G3:3 | A3:2 G3:1 | F3:3 | F3:3 | A3:3 | C4:2 Bb3:1 | A3:3 | G3:3 | F3:2 D3:1 | A3:3 | D3:3',0,.42);o.linea('corno','-:12 | A3:3 | Bb3:3 | A3:3 | A3:3 | C4:3 | C4:3 | Bb3:3 | C4:3 | D4:3 | A3:3 | A3:3 | A3:3',0,.32)
    @brano('tensione_imperi',72,IM,3,seme=62)
    def _(o):
        o.ost('arco',[0,0,0,7,0,0],.25*2,.56,acc=6);o.ost('cb',[0,None,0],1,.72);o.tappeto(.32,0,48,'trem',None);o.colpi('timp','r',[(0,.8),(1.5,.35),(2,.5)],.74)
        o.colpi('drum',38,[(0,.8),(.5,.35),(.75,.45),(1,.7),(1.5,.35),(1.75,.45),(2,.7),(2.25,.4),(2.5,.5),(2.75,.55)],.36,3,48)
        for b in(9,21,33,45):o.rullo('drum',38,b,3,.06,.42)
        o.linea('corno','-:12 | A3:1.5 A3:.5 D4:1 | D4:3 | C#4:1.5 C#4:.5 E4:1 | D4:3 | -:12 | D4:1.5 D4:.5 Bb3:1 | A3:3 | A3:1.5 A3:.5 C#4:1 | D4:3',0,.5)
    IB=['Dm','Dm','A','Dm','Gm','Dm','A','A','F','C','Dm','A','Bb','Gm','A','Dm']
    K1='D4:.75 D4:.25 D4:1 F4:1 A4:1 | A4:1.5 G4:.5 F4:1 D4:1 | E4:.75 E4:.25 E4:1 A4:1 E4:1 | F4:2 D4:2 | G4:.75 G4:.25 G4:1 Bb4:1 D5:1 | A4:1.5 G4:.5 F4:2 | E4:1 F4:1 E4:1 C#4:1 | A4:4'
    K2='C5:1.5 A4:.5 F4:1 A4:1 | G4:1.5 E4:.5 C4:1 E4:1 | F4:1 A4:1 D5:2 | C#5:4 | D5:1.5 C5:.5 Bb4:1 D5:1 | Bb4:1.5 A4:.5 G4:2 | A4:1 G4:1 E4:1 C#4:1 | D4:4'
    @brano('battaglia_imperi',126,IB,seme=63,lufs=-17)
    def _(o):
        o.colpi('drum',38,[(0,1),(.5,.4),(.75,.5),(1,.85),(1.5,.4),(1.75,.5),(2,.95),(2.5,.45),(2.75,.5),(3,.85),(3.25,.5),(3.5,.6),(3.75,.65)],.6);o.colpi('timp','r',[(0,1),(2,.8),(3,.5)],.85);o.colpi('taiko',36,[(0,1),(2,.8)],.85)
        o.ost('arco',[0,0,'3',0,7,0,'3',0],.5,.74,ott=12);o.ost('cb',[0,7,0,7],1,.84);o.colpi('tuba','r',[(0,.9),(2,.75)],.78,d=.8)
        o.linea('piffero',K1,0,.6,12);o.linea('corno',K1,0,.78);o.linea('clar',K1,0,.5);o.linea('tromba',K2,32,.76);o.linea('corno',K2,32,.84);o.linea('piffero',K2,32,.62,12);o.linea('vln',K2,32,.7,12);o.tappeto(.4,0,64,'quart',None);o.stab([b+t for b in range(32,64,4) for t in(0,2)],.6,d=.7)
        for b in(0,16,32,48):o.nota('kit',b,4,49,.6)
        for b in(14,30,46,62):o.rullo('drum',38,b,2,.2,.7)
    # ---------- Fantasy: arpa, celesta, coro, corni; il sol maggiore apre la porta ----------
    FA=['Dm','F','C','G','Dm','Bb','F','C','Gm','Dm','Bb','A']
    W1='A4:3 D5:1 | C5:3 A4:1 | G4:2 C5:2 | B4:4 | D5:2 F5:2 | D5:3 C5:1 | C5:2 A4:2 | G4:4 | Bb4:2 D5:2 | A4:3 F4:1 | F4:2 D5:2 | C#5:4'
    @brano('calma_fantasy',72,FA,seme=64,lufs=-21,sala=dict(sec=4.2,scuro=.9,primi=0))
    def _(o):
        o.arpeggio('arpa',0,48,.42,.5,(0,1,2,3,2,3,2,1));o.linea('flau',W1,0,.58);o.tappeto(.34,0,48,'voci','cb');o.tappeto(.26,16,48,'vln',None,12)
        o.linea('corno','-:16 | F3:4 | F3:2 Bb3:2 | A3:4 | E3:2 G3:2 | G3:4 | F3:2 A3:2 | Bb3:4 | A3:4',0,.46);o.linea('violino',W1.split(' | ',4)[4],16,.36,12)
        for j in range(12):
            c=o.ac(j*4)
            for k,(t,q) in enumerate(((.25,3),(1.75,2),(2.75,3))):o.nota('cel',j*4+t,2,c[q]+(24 if k!=1 else 24),.26)
        for b in(0,16,32):o.nota('kit',b,6,59,.16)
    @brano('tensione_fantasy',72,FA,seme=65)
    def _(o):
        o.ost('arco',[0,0,7,0,12,0,7,0],.5,.6);o.ost('cb',[0,None,None,0,0,None,0,None],.5,.72);o.tappeto(.46,0,48,'trem',None);o.colpi('taiko',36,[(0,1),(1.5,.5),(2.5,.7),(3.5,.4)],.5);o.colpi('timp','r',[(0,.7),(3,.4)],.7)
        o.tappeto(.46,0,48,'coro2',None);o.linea('tbn','-:16 | D3:4 | D3:2 F3:2 | F3:4 | E3:4 | G3:4 | F3:4 | F3:2 D3:2 | E3:4',0,.5)
        for b in(14,30,46):o.rullo('taiko',42,b,2,.12,.6);o.rullo('kit',59,b,2,.05,.3)
    FB=['Dm','Bb','C','Dm','Dm','Bb','Gm','A','Dm','F','C','G','Bb','C','Dm','Dm']
    X1='D4:3 E4:.5 F4:.5 | F4:3 D4:1 | E4:2 G4:2 | A4:4 | D5:3 C5:.5 A4:.5 | Bb4:3 F4:1 | G4:2 Bb4:2 | A4:4'
    X2='D5:2 A4:1 D5:1 | C5:3 A4:1 | G4:2 C5:2 | B4:4 | D5:3 C5:.5 Bb4:.5 | C5:2 E5:2 | D5:4 | A4:2 D4:2'
    @brano('battaglia_fantasy',132,FB,seme=66,lufs=-17,sala=dict(sec=3.,scuro=1.,primi=1))
    def _(o):
        o.ost('arco',[0,0,12,0,0,12,0,7],.5,.8,ott=12);o.ost('cb',[0,None,0,0],.5,.86);o.colpi('taiko',36,[(0,1),(.75,.55),(1.5,.8),(2.5,.7),(3,.9),(3.5,.55)],1.);o.colpi('drum',38,[(1,.8),(3,.9),(3.5,.4),(3.75,.5)],.46);o.colpi('timp','r',[(0,1),(1.5,.6),(3,.6)],.88)
        o.linea('corno',X1,0,.9);o.linea('tbn',X1,0,.7,-12);o.linea('coro2',X1,0,.7);o.linea('corno',X2,32,.9);o.linea('tromba',X2,32,.72);o.linea('vln',X2,32,.8,12);o.tappeto(.6,0,64,'voci',None);o.tappeto(.44,0,32,'vln',None,12);o.colpi('tuba','r',[(0,.9),(1.5,.6),(3,.6)],.8,d=.7);o.arpeggio('arpa',32,64,.4,.5,(1,2,3,2),12)
        for b in(0,16,32,48):o.nota('kit',b,5,49,.7);o.nota('camp',b,5,50,.6)
        for b in(30,62):o.rullo('timp',45,b,2,.3,.9)
    # ---------- Futuro: tappeti larghi, gocce che rimbalzano, basso pulsante ----------
    FU=['Dm9','Dm9','Bbm7','Bbm7','Fa','Fa','Ca','Ca','Gm9','Gm9','Dm9','Dm9','Bbm7','Bbm7','Asus','A7']
    Y1='A4:3 C5:1 | E5:4 | D5:3 C5:1 | A4:4 | C5:3 A4:1 | G4:4 | G4:2 D5:2 | E5:4 | D5:3 Bb4:1 | A4:4 | F4:2 A4:2 | E4:4 | D5:2 F5:2 | A4:4 | E5:2 D5:2 | C#5:4'
    @brano('calma_futuro',96,FU,seme=67,lufs=-21,sala=dict(sec=4.,scuro=.9,primi=0))
    def _(o):
        o.linea('svet',Y1,0,.5)
        for j in range(16):
            c=o.ac(j*4)
            for m in c[1:]:o.nota('stap',j*4,4.02,m,.5,.0)
            o.nota('sbas',j*4,3.6,c[0]+(12 if c[0]<33 else 0),.4);o.nota('sbas',j*4+3.5,.45,c[0]+12+(12 if c[0]<33 else 0),.22)
        o.arpeggio('sgoc',0,64,.34,.5,(1,2,3,2,1,3,2,3),12);o.colpi('sbat',60,[(1,.5),(2.75,.3),(3,.4)],.24,16,64);o.colpi('sbat',50,[(0,.5)],.34,16,64,8)
    @brano('tensione_futuro',96,FU,seme=68)
    def _(o):
        o.ost('sbas',[0,0,12,0,0,7,0,12],.25*2,.6,corto=.6);o.ost('sgoc',[0,7,12,7,0,12,7,12],.25,.36,ott=24,corto=.8);o.colpi('sbat',50,[(0,1),(1.5,.5),(2.5,.7)],.6);o.colpi('sbat',60,[(k*.5,.8 if k%2==0 else .4) for k in range(8)],.36);o.colpi('sbat',42,[(k*.25,.7 if k%4==2 else .3) for k in range(16)],.3,16,64)
        o.tappeto(.3,0,64,'trem',None);o.linea('sott','-:16 | A3:4 | G3:4 | G3:4 | D4:4 | -:16 | D4:4 | F4:4 | D4:4 | C#4:4',0,.5);o.colpi('sbat',72,[(0,.5)],.36,0,64,16)
    FD=['Dm','Dm','Bb','Bb','F','F','C','C','Dm','Dm','Bb','Bb','Gm','Gm','A','A']
    Z1='D4:1.5 A4:1.5 G4:1 | F4:3 E4:1 | D4:1.5 F4:1.5 Bb4:1 | A4:4 | A4:1.5 C5:1.5 A4:1 | F4:3 A4:1 | G4:1.5 C5:1.5 E5:1 | D5:2 C5:2'
    Z2='D5:1.5 A4:1.5 D5:1 | F5:3 E5:1 | D5:1.5 Bb4:1.5 D5:1 | F5:4 | D5:1.5 Bb4:1.5 G4:1 | Bb4:3 A4:1 | C#5:1.5 E5:1.5 C#5:1 | A4:4'
    @brano('battaglia_futuro',138,FD,seme=69,lufs=-17,sala=dict(sec=1.8,scuro=.9,primi=1))
    def _(o):
        o.ost('smor',[0,0,0,12,0,0,10,0],.5,.78,corto=.85);o.ost('sgoc',[0,7,12,7,0,12,7,12],.25,.44,ott=24,corto=.8);o.ost('arco',[0,0,'3',0,7,0,'3',0],.5,.62,ott=12)
        o.colpi('sbat',36,[(0,1),(1,.85),(2,1),(2.75,.5),(3,.85)],.85);o.colpi('sbat',38,[(1,.9),(3,1)],.75);o.colpi('sbat',42,[(k*.25,.8 if k%2==0 else .4) for k in range(16)],.5);o.colpi('sbat',46,[(k+.5,.7) for k in range(4)],.4);o.colpi('taiko',36,[(0,1),(1.5,.6),(2.5,.7)],.7)
        o.linea('sott',Z1,0,.86);o.linea('corno',Z1,0,.72);o.linea('sott',Z2,32,.84);o.linea('corno',Z2,32,.8,-12);o.linea('svet',Z2,32,.7);o.linea('vln',Z2,32,.62)
        for j in range(16):
            for m in o.ac(j*4)[1:]:o.nota('stap',j*4,4.,m,.5,.0)
        for b in(0,16,32,48):o.nota('kit',b,4,49,.5);o.nota('sbat',b,1,72,.6)
    # ---------- Città assediata: un cuore lento, un carillon guasto, lamiere nel vento ----------
    ZO=['Dm','Dm','Bb','A','Dm','Gz','Dm','Bb','Gm','A']
    Q1='D5:1.5 F5:.5 E5:1 C#5:1 | D5:3 A4:1 | Bb4:1.5 D5:.5 F5:1 D5:1 | E5:4 | F5:1.5 E5:.5 D5:1 A4:1 | Bb4:3 G4:1 | A4:1.5 D5:.5 F5:1 E5:1 | D5:4 | Bb4:1 G4:1 D5:2 | C#5:4'
    @brano('calma_zombi',60,ZO,seme=71,lufs=-22,sala=dict(sec=4.4,scuro=1.5,primi=0))
    def _(o):
        o.linea('cari',Q1,0,.46);o.linea('pianr','D3:4 | A2:4 | Bb2:4 | A2:4 | D3:4 | G2:4 | A2:4 | Bb2:4 | G2:4 | A2:4',0,.5);o.linea('pianr','-:16 | A3:4 | Bb3:4 | F3:4 | D3:4 | -:8',0,.4)
        o.colpi('cuore',48,[(0,1)],.36,0,40,2);o.tappeto(.36,0,40,'vln',None);o.linea('cello','D3:4 | F3:4 | D3:4 | E3:4 | F3:4 | D3:4 | A2:4 | F3:4 | D3:4 | E3:4',0,.34)
        for b,m,d in((2,62,7),(14,57,7),(25,62,7),(33,57,6)):o.nota('fiato',b,d,m,.6)
        for b,m in((11.5,69),(30.5,65)):o.nota('rasc',b,2.6,m,.3)
    @brano('tensione_zombi',60,ZO,seme=72,lufs=-20)
    def _(o):
        o.colpi('cuore',48,[(0,1),(1,.85)],.34,0,40,2);o.ost('cb',[0,None,0,None],.5,.5);o.tappeto(.62,0,40,'trem',None);o.tappeto(.56,0,40,'voci',None);o.ost('arco',[0,None,None,0,None,0,None,None],.25*2,.46);o.colpi('sbat',50,[(0,.9),(2.5,.5)],.36);o.colpi('legno',60,[(k*.5,.6 if k%4==0 else .3) for k in range(8)],.24)
        o.linea('corno','-:16 | D3:4 | D3:4 | F3:4 | F3:4 | D3:4 | E3:4',0,.44)
        for b,m in((3,64),(12,69),(21,62),(35,67)):o.nota('rasc',b,3.4,m,.5)
        for b in(6,18,28,38):o.rullo('timp',45,b,2,.08,.5)
    ZB=['Dm','Dm','Bb','Bb','Dm','Dm','Gm','A','Dm','Dm','Bb','A']
    @brano('battaglia_zombi',108,ZB,seme=73,lufs=-17,sala=dict(sec=1.8,scuro=1.2,primi=1))
    def _(o):
        o.ost('zbas',[0,0,None,0,0,None,0,1],.5,.84,corto=.8);o.ost('cb',[0,0],1,.8);o.ost('arco',[0,0,'3',0,0,'3',0,1],.5,.76,ott=12);o.colpi('cuore',48,[(0,1),(2,.9)],.8);o.colpi('sbat',36,[(0,1),(1.5,.6),(2,.8),(3.5,.5)],.7);o.colpi('sbat',38,[(1,.7),(3,.9)],.6);o.colpi('taiko',36,[(0,1),(1.5,.7),(2.5,.8),(3.5,.6)],.9);o.colpi('legno',57,[(k*.5,.8 if k%3==0 else .4) for k in range(8)],.4)
        U='D4:3 E4:1 | F4:2 E4:1 D4:1 | F4:3 D4:1 | Bb3:4 | D4:2 A4:2 | F4:3 E4:1 | G4:2 Bb4:2 | A4:4 | D5:2 A4:2 | F4:2 E4:1 D4:1 | F4:2 D4:2 | C#4:4'
        o.linea('corno',U,0,.86);o.linea('tbn',U,0,.68,-12);o.linea('arco',' | '.join(U.split(' | ')[4:]),16,.7,12);o.stab([b+t for b in range(0,48,8) for t in(0,1.5,6.5)],.7,d=.4);o.tappeto(.48,0,48,'trem',None,12);o.tappeto(.36,16,48,'voci',None)
        for b in(0,16,32):o.nota('kit',b,4,49,.55);o.nota('sbat',b,1,72,.7)
        for b,m in((7,66),(23,69),(39,71)):o.nota('rasc',b,2.4,m,.6)
