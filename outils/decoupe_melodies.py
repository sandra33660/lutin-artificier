# depuis la racine du depot : python3 -I outils/decoupe_melodies.py dossier
# dossier contient : gris, creatures, golem, dj, dj2, platines, objets, effets, blocs, ile, ciel, loin, pres (.png)
# Fabrique images/melodies_*.png et js/melodies_cases.js (cases des objets et des plateformes)
import sys,json
import numpy as np
from PIL import Image
from scipy import ndimage as N
from scipy.spatial import cKDTree
D=sys.argv[1];lit=lambda n:np.array(Image.open(f'{D}/{n}.png').convert('RGBA')).astype(float)
def propre(a,mini=1500): # garde les grandes formes bien opaques, retire halo et pixels criards colles au contour
    l,n=N.label(a[...,3]>=200,np.ones((3,3)));t=N.sum(np.ones(l.shape),l,range(1,n+1));m=np.isin(l,[i+1 for i,s in enumerate(t) if s>mini])
    r,v,b=a[...,0],a[...,1],a[...,2];h,k=228,45
    cri=((r>h)&(v<k)&(b<k))|((r<k)&(b>h)&(v<k))|((r>h)&(v>h)&(b<k))|((r>h)&(b>h)&(v<k))|((v>h)&(r<k)&(b<k))|((r<k)&(v>h)&(b>h))
    m&=~(cri&(m&~N.binary_erosion(m,iterations=8)));l,n=N.label(m);t=N.sum(np.ones(l.shape),l,range(1,n+1));m=np.isin(l,[i+1 for i,s in enumerate(t) if s>40])
    a=a.copy();a[...,3]=np.where(m,255,0);return a
def reduit(p,w,h): # sans halo noir
    m=p[...,3]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return Image.fromarray(r.clip(0,255).astype('uint8'))
ech=lambda p,k:reduit(p,round(p.shape[1]*k),round(p.shape[0]*k))
def cases(a,mini=1500,nl=4,nc=4): # les dessins d'une planche, 4 x 4 sauf avis contraire, rognes, dans l'ordre
    a=propre(a,mini);l,n=N.label(a[...,3]>0,np.ones((3,3)));B=[[] for _ in range(nl*nc)]
    for i,s in enumerate(N.find_objects(l),1):
        yc,xc=N.center_of_mass(l==i) if (l[s]==i).sum()>1500 else ((s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2)
        B[min(nl-1,int(yc*nl/a.shape[0]))*nc+min(nc-1,int(xc*nc/a.shape[1]))].append(i)
    r=[]
    for ids in B:
        m=np.isin(l,ids);yy,xx=np.where(m);p=a.copy();p[...,3]=np.where(m,255,0);r.append(p[yy.min():yy.max()+1,xx.min():xx.max()+1])
    return r
def sauve(o,n,c=250):
    A=np.array(o)[...,3];B=np.array(o.convert('RGB'))[A>0];r=int(len(B)**.5);m=Image.fromarray(B[:r*r].reshape(r,r,3)).quantize(c,method=Image.MAXCOVERAGE,kmeans=2,dither=0) # palette calculee sur les seuls pixels visibles
    q=o.convert('RGB').quantize(palette=m,dither=0);p=m.getpalette()[:c*3];p+=[0]*(768-len(p));i=np.array(q);i[A==0]=255
    q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save(f'images/melodies_{n}.png',optimize=True);print(n,q.size)
# --- creatures : cases 130 x 110, pieds a 107 ; oiseau, grenouille, escargot, lapin, puis les memes corrompues
#     0-3 marche, 4 touche, 5-6 joie, 7 speciale
PETIT=100 # taille en dessous de laquelle un morceau detache est oublie
o=Image.new('RGBA',(130*8,110*8));H=[66,72,74,86]
for v,f in enumerate(('creatures','gris')):
    P=cases(lit(f),PETIT)
    for c in range(4):
        k=H[c]/P[c].shape[0];q=[ech(P[l*4+c],k) for l in range(4)]
        for i,(im,dy) in enumerate([(q[0],0),(q[1],2),(q[0],2),(q[1],0),(q[2],0),(q[3],0),(q[0],0),(q[3],0)]):
            im=im.crop((max(0,im.width-130)//2,0,min(130,im.width)+max(0,im.width-130)//2,im.height));o.alpha_composite(im,(i*130+65-im.width//2,(v*4+c)*110+max(0,107-im.height-dy)))
sauve(o,'ennemis')
# --- la DJ des Echos : cases 150 x 126, pieds a 122 ; 32 poses, puis 32-34 endormie, assise grise, assise a moitie reveillee
P=cases(lit('dj'),PETIT)+cases(lit('dj2'),PETIT);K=.46;o=Image.new('RGBA',(150*8,126*5))
def gris(im,part=1,k=.62): # sans couleurs, de haut en bas
    a=np.array(im).astype(float);n=round(a.shape[0]*part);l=a[:n,:,:3]@[.3,.59,.11]*k+38;a[:n,:,:3]=np.stack([l,l*.98,l*1.08],-1);return Image.fromarray(a.clip(0,255).astype('uint8'))
def pose(im,i):o.alpha_composite(im,(i%8*150+75-im.width//2,i//8*126+122-im.height))
Q=[ech(p,K) for p in P]
for i,im in enumerate(Q):pose(im,i)
pose(gris(Q[26]),32);pose(gris(Q[28]),33);pose(gris(Q[28],.55),34);pose(gris(Q[25]),35)
sauve(o,'dj')
# --- la DJ derriere ses platines : 4 cases de 190 x 236
P=cases(lit('platines'),PETIT,1,4);o=Image.new('RGBA',(190*4,236))
for i,p in enumerate(P):im=ech(p,180/P[0].shape[1]);o.alpha_composite(im,(i*190+95-im.width//2,234-im.height))
sauve(o,'platines')
# --- le golem : cases 256 x 240, pieds a 236 ; 12 poses grises, les 12 memes recolorees d'apres ses poses en couleurs, puis ses 4 poses joyeuses
P=[ech(p,.86) for p in cases(lit('golem'),PETIT)]
def indices(im,k,part): # place dans le corps, clarte, clarte autour
    a=np.array(im).astype(float);l=a[...,:3]@[.3,.59,.11];m=a[...,3]>0;l=(l-l[m].mean())/l[m].std();l[~m]=-2;yy,xx=np.where(m);h,w=m.shape
    f=[N.uniform_filter(l,5),N.uniform_filter(l,13),l,N.sobel(N.uniform_filter(l,5),0)/3,N.sobel(N.uniform_filter(l,5),1)/3]
    return np.column_stack([(xx-w/2)*part,(h-yy)*part*200/h*1.0]+[g[yy,xx]*k for g in f]),yy,xx,a
R=[indices(P[i],9,.42) for i in(12,13,14,15)];F=np.vstack([r[0] for r in R]);C=np.vstack([r[3][r[1],r[2],:3] for r in R]);T=cKDTree(F)
def recolore(im):
    f,yy,xx,a=indices(im,9,.42);_,j=T.query(f,5,workers=-1);c=np.median(C[j],1);b=np.zeros(a.shape);b[yy,xx,:3]=c;b[yy,xx,3]=255
    for i in range(3):b[...,i]=np.where(b[...,3]>0,N.median_filter(b[...,i],3),0) # teintes lissees, mais les traits du dessin gris
    l=a[...,:3]@[.3,.59,.11];lb=b[...,:3]@[.3,.59,.11];g=N.gaussian_filter(lb,2)/np.maximum(N.gaussian_filter(l,2),8);b[...,:3]*=(np.clip(l*g,0,255)/np.maximum(lb,6))[...,None].clip(.3,1.7)
    return Image.fromarray(b.clip(0,255).astype('uint8'))
L=P[:12]+[P[12],P[13]]+[recolore(p) for p in P[2:12]]+P[12:];o=Image.new('RGBA',(256*8,240*4))
for i,im in enumerate(L):o.alpha_composite(im.crop((0,0,min(256,im.width),im.height)),(i%8*256+max(0,128-im.width//2),i//8*240+236-im.height))
sauve(o,'golem')
# --- objets et effets, ranges en etageres
O=dict(objets='harpe .5 cloche .5 grosTambour .44 synthe .46 trompettes .4 noteCristal .2 champisMusique .42 cleSol .42 archeMusique .8 colonneMusique .62 gramophone .46 enceintes .62 carillon .42 tablePlatines .5 egaliseur .46 coupeMelodies .19',
 effets='onde0 .32 onde1 .32 onde2 .32 onde3 .32 socle0 .4 socle1 .4 cristal0 .44 cristal1 .44 barriere0 .44 barriere1 .44 pontSon0 .53 pontSon1 .53 notes0 .4 notes1 .4 notes2 .4 notes3 .4')
E=[]
for f,s in O.items():
    s=s.split()
    for n,k,p in zip(s[::2],s[1::2],cases(lit(f),40)):E.append((n,ech(p,float(k))))
E.sort(key=lambda t:-t[1].height);J={};x=y=hh=0;pos=[]
for n,im in E:
    if x+im.width>1200:x,y,hh=0,y+hh+2,0
    pos.append((x,y));J[n]=[x,y,im.width,im.height];x+=im.width+2;hh=max(hh,im.height)
o=Image.new('RGBA',(1200,y+hh))
for (n,im),p in zip(E,pos):o.paste(im,p)
sauve(o,'objets')
# --- sols : 6 x 3 cases de dessus (arcades), roche 4 x 2, mur fissure, bloc precieux ; puis plateformes de 2 a 5 cases, piano, tambour, xylophone, poteau
a=lit('blocs');b=propre(a,PETIT);case=lambda x0,y0,x1,y1,w,h:reduit(np.dstack([a[y0:y1,x0:x1,:3],np.full((y1-y0,x1-x0),255.)]),w,h)
def boucle(im,d=12):
    p=np.array(im).astype(float);w=p.shape[1]-d;t=np.linspace(0,1,d)[None,:,None];p[:,:d]=p[:,:d]*t+p[:,w:]*(1-t);return Image.fromarray(p[:,:w].clip(0,255).astype('uint8'))
l,n=N.label(b[...,3]>0,np.ones((3,3)));B=sorted([s for i,s in enumerate(N.find_objects(l),1) if (l[s]==i).sum()>4000],key=lambda s:(round((s[0].start+s[0].stop)/2/200),s[1].start))
for s in B:print(s[1].start,s[0].start,s[1].stop,s[0].stop)
o=Image.new('RGBA',(900,420))
o.paste(boucle(case(328,56,678,232,300,144)),(0,0));r=boucle(case(1146,74,1400,226,204,96));o.paste(r,(288,0))
o.paste(case(823,520,1032,705,48,48),(480,0));o.paste(case(1180,520,1396,705,48,48),(528,0))
morceau=lambda s,k:ech(b[s],k)
G,M,D2,S2=[morceau(s,.5) for s in B[2:6]];x=0
for n in range(2,6):
    w=n*48+12;im=Image.new('RGBA',(w,84))
    if n==2:q=morceau(B[5],w/(B[5][1].stop-B[5][1].start));im.paste(q.crop((0,0,w,84)),(0,0))
    elif n==3:im.paste(M.resize((w,M.height),Image.NEAREST),(0,0))
    else:
        if n==5:im.paste(M,((w-M.width)//2,0));g,d=G.crop((0,0,76,84)),D2.crop((D2.width-76,0,D2.width,84))
        else:g,d=G.crop((0,0,w//2,84)),D2.crop((D2.width-w//2,0,D2.width,84))
        im.paste(g,(0,0),g);im.paste(d,(w-d.width,0),d)
    o.paste(im,(x,148));x+=w+4
x=0
for s,k in((B[10],.5),(B[11],.5),(B[12],.5)):im=morceau(s,k);o.paste(im,(x,240));print('gros',x,240,im.size);x+=im.width+4
s=B[13];im=ech(b[s[0],s[1].start:s[1].start+50],.6);o.paste(im,(x,240));print('poteau',x,im.size)
sauve(o,'blocs')
# --- ile et paysages
p=propre(lit('ile'),3000);yy,xx=np.where(p[...,3]>0);p=p[yy.min():yy.max()+1,xx.min():xx.max()+1];sauve(reduit(p,440,round(440*p.shape[0]/p.shape[1])),'ile')
Image.open(f'{D}/ciel.png').convert('RGB').resize((887,444),Image.BOX).quantize(200,dither=0).save('images/melodies_ciel.png',optimize=True)
def fond(n,k,y0=0): # la droite fond dans la gauche
    p=propre(lit(n),2000);p=p[y0:];z=np.array(ech(p,k)).astype(float);d=70;w=z.shape[1]-d;t=np.linspace(0,1,d)[None,:]
    g,r=z[:,:d].copy(),z[:,w:].copy();ga,ra=g[...,3]>0,r[...,3]>0;t2=np.broadcast_to(t,ga.shape);mix=g[...,:3]*t2[...,None]+r[...,:3]*(1-t2[...,None])
    c=np.where((ga&ra)[...,None],mix,np.where(ga[...,None],g[...,:3],r[...,:3]));al=np.where(ga&ra,255,np.where(ga,np.where(t2>.5,255,0),np.where(ra,np.where(t2<=.5,255,0),0)));z[:,:d,:3]=c;z[:,:d,3]=al
    sauve(Image.fromarray(z[:,:w].clip(0,255).astype('uint8')),n)
fond('loin',.5);fond('pres',.62)
open('js/melodies_cases.js','w').write('/* Fabriqué par outils/decoupe_melodies.py : objets du royaume des Mélodies [x, y, largeur, hauteur] dans images/melodies_objets.png */\nconst CASES_MELODIES='+json.dumps(J,separators=(',',':'))+';\n')
print(J)
