# depuis la racine du depot : python3 outils/decoupe_cavernes.py neige.png ennemis.png blocs.png objets.png vie.png lointain.png colonnes.png rochers.png
import sys,colorsys
import numpy as np
from PIL import Image
from scipy import ndimage as N
def lit(i):return np.array(Image.open(sys.argv[i]).convert('RGBA'))
def morceaux(a,seuil,mini):
    m=a[...,3]>=seuil;lab,_=N.label(m,np.ones((3,3)));o=[]
    for i,s in enumerate(N.find_objects(lab),1):
        k=lab[s]==i
        if k.sum()>=mini:p=a[s].copy();p[...,3]=np.where(k,255,0);o.append((s[1].start,s[0].start,p))
    return o
def reduit(p,w,h):
    q=np.array(Image.fromarray(p).resize((max(1,round(w)),max(1,round(h))),Image.LANCZOS));q[...,3]=np.where(q[...,3]>110,255,0);return Image.fromarray(q)
def ech(p,k):return reduit(p,p.shape[1]*k,p.shape[0]*k)
def boite(a,b,seuil,seul=True): # decoupe une zone ; seul : garde le plus gros morceau
    x0,y0,x1,y1=b;p=a[y0:y1,x0:x1].copy();m=p[...,3]>=seuil
    if seul:lab,n=N.label(m,np.ones((3,3)));m=lab==1+np.argmax(N.sum(m,lab,range(1,n+1)))
    p[...,3]=np.where(m,255,0);y,x=np.where(m);return p[y.min():y.max()+1,x.min():x.max()+1]
# --- bonhomme de neige : 26 poses, cases de 150 x 110, pieds a la ligne 106
P=morceaux(lit(1),215,6000);assert len(P)==26,len(P)
L=[160,320,478,622,757,893,1009]
def ligne(p):
    b=p[1]+p[2].shape[0];return 2 if 310<p[1]<360 else min(range(7),key=lambda l:abs(L[l]-b))
P.sort(key=lambda p:(ligne(p),p[0]));K=.64;at=Image.new('RGBA',(1200,440))
for i,(x,y,p) in enumerate(P):
    q=ech(p,K);m=np.array(q)[...,3]>0;haut=m[:int(len(m)*.28)];cx=int(np.median(np.where(haut)[1])) if i<24 else q.width//2+12
    leve=round(max(0,320-y-p.shape[0])*K) if 3<=i<11 else 0
    gx=min(max(75-cx+4,0),150-q.width);at.alpha_composite(q,(i%8*150+gx,i//8*110+106-leve-q.height))
at.save('images/neige.png',optimize=True)
# --- ennemis : cases de 130 x 110, pieds a la ligne 106 ; lignes 3 a 5 corrompues
P=morceaux(lit(2),215,6000);assert len(P)==21,len(P)
P.sort(key=lambda p:(0 if p[1]<300 else 1 if p[1]<600 else 2,p[0]));at=Image.new('RGBA',(910,660));E=[.48,.46,.6]
for k,(x,y,p) in enumerate(P):
    l,c=divmod(k,7);q=ech(p,E[l])
    for corrompu in (0,1):
        r=q
        if corrompu:
            b=np.array(q).astype(float);g=(b[...,0]*.3+b[...,1]*.6+b[...,2]*.1)/255
            for j,(d,f) in enumerate(((44,176),(24,120),(58,190))):b[...,j]=b[...,j]*.15+(d+(f-d)*g)*.85
            r=Image.fromarray(b.astype('uint8'))
        at.alpha_composite(r,(c*130+65-r.width//2,(l+3*corrompu)*110+106-r.height))
at.save('images/cavernes_ennemis.png',optimize=True)
# --- blocs : 3 sols (neige, glace, neige), 3 sous-sols, plateforme x3, glace fissuree, glace lisse, surface d'eau, eau profonde, stalactite
B=lit(3)
def coupe(x0,y0,x1,y1):return Image.fromarray(B[y0:y1,x0:x1]).resize((48,48),Image.LANCZOS)
sols=[coupe(66,150,276,358),coupe(318,154,516,358),coupe(558,170,756,358)]
bas=np.mean([np.array(s)[32:,:,:3].reshape(-1,3).mean(0) for s in sols],0);sous=[]
for x,y,x1,y1 in((800,156,994,358),(1040,156,1234,358),(1280,156,1484,358)):
    q=np.array(coupe(x,y,x1,y1)).astype(float);m=q[...,:3].reshape(-1,3).mean(0);q[...,:3]=np.clip(((q[...,:3]-m)*.5+m)*(.45+.55*bas/m)*.72,0,255);sous.append(Image.fromarray(q.astype('uint8')))
bl=Image.new('RGBA',(48*13+64,64))
for i,t in enumerate(sols+sous):t.putalpha(255);bl.paste(t,(i*48,0))
M={(x//20*20,y//20*20):p for x,y,p in morceaux(B,215,8000)}
def pres(x,y):return M[min(M,key=lambda k:abs(k[0]-x)+abs(k[1]-y))]
bl.paste(reduit(pres(189,746),144,34),(288,0));bl.paste(reduit(pres(324,408),48,48),(432,0));bl.paste(reduit(pres(51,407),48,48),(480,0))
for i,b in enumerate(((602,428,822,632),(868,476,1110,632))):t=coupe(*b);t.putalpha(255);bl.paste(t,(528+i*48,0))
st=reduit(pres(840,693),62,63);bl.paste(st,(625,0));bl.save('images/cavernes_blocs.png',optimize=True)
# --- objets et effets
O=lit(4);H=[('cristalBleu',(36,62,309,356),215,1,130),('cristalViolet',(333,60,600,356),215,1,130),('champignon',(612,90,858,358),215,1,112),('lanterne',(895,80,1080,354),215,1,124),('arche',(1096,20,1514,358),215,1,216),('mortier',(70,630,515,960),215,1,150),
 ('souffle1',(100,455,275,570),200,0,40),('souffle2',(325,440,570,590),200,0,56),('souffle3',(600,405,912,602),200,0,78),('eclat1',(1020,446,1118,592),215,1,40),('eclat2',(1208,460,1274,562),215,1,28),('eclat3',(1126,498,1185,557),215,1,20),
 ('feu1',(590,675,785,932),190,0,150),('feu2',(845,675,1048,936),190,0,170),('feu3',(1085,648,1396,908),228,0,230)]
x=0;ob=Image.new('RGBA',(2400,232));f={}
for n,b,s,seul,h in H:
    p=boite(O,b,s,seul);q=reduit(p,p.shape[1]*h/p.shape[0],h);ob.paste(q,(x,0));f[n]=[x,q.width,h];x+=q.width+4
ob.crop((0,0,x,232)).save('images/cavernes_objets.png',optimize=True);print(f)
# --- vie : cases de 64 x 56, base a la ligne 54. Lignes : papillon x4 (4 teintes), luciole x2 + oiseau x4, fleur rose x3 teintes (pousses x2 + fleur x4), fleur de cristal x2 teintes
V=lit(5)
def teinte(im,d,s=1):
    q=np.array(im.convert('RGB').convert('HSV')).astype(int);q[...,0]=(q[...,0]+d)%256;q[...,1]=np.clip(q[...,1]*s,0,255);r=np.dstack([np.array(Image.fromarray(q.astype('uint8'),'HSV').convert('RGB')),np.array(im)[...,3]]);return Image.fromarray(r)
def z(l,k,s=250):return [ech(boite(V,b,s),k) for b in l]
pap=z([(150,24,320,180),(376,14,560,184),(612,38,794,184),(838,30,1034,182)],.24);luc=z([(1112,50,1260,196),(1306,50,1440,200)],.24);ois=z([(176,244,384,382),(474,228,664,380),(750,230,942,378),(1030,244,1240,384)],.27)
rose=z([(212,436,370,562),(442,424,628,564),(696,424,852,564),(946,412,1128,562)],.3);cri=z([(172,604,356,770),(424,604,618,770),(688,590,884,766),(954,584,1176,764)],.3);pou=z([(270,848,396,954),(490,812,628,956)],.26)
def rosef(im,d,s=1): # ne change que le rose, garde feuilles et coeur
    q=np.array(im);h=np.array(im.convert('RGB').convert('HSV'))[...,0].astype(int);r=np.array(teinte(im,d,s));k=(h>200)|(h<6);q[k]=r[k];return Image.fromarray(q)
R=[[teinte(p,d) for p in pap] for d in (0,40,90,170)]+[luc+ois]+[pou+[rosef(p,d,s) for p in rose] for d,s in ((0,1),(60,1.3),(190,.9))]+[pou[:0]+cri,[teinte(p,215) for p in cri]]
v=Image.new('RGBA',(64*6,56*len(R)))
for j,l in enumerate(R):
    for i,p in enumerate(l):v.alpha_composite(p,(i*64+32-p.width//2,j*56+54-p.height))
v.save('images/vie.png',optimize=True);print(len(R))
# --- paysage, reduit de moitie
def couche(i,brume,coul,seuil=235):
    a=lit(i)
    if brume is not None:
        m=a[...,3]>=seuil;lab,n=N.label(m);t=N.sum(m,lab,range(1,n+1));m&=~np.isin(lab,[k+1 for k in range(n) if t[k]<2000]);a[...,3]=np.where(m,255,0)
        a[...,:3]=a[...,:3]*(1-brume)+np.array(coul)*brume
    q=np.array(Image.fromarray(a).resize((1086,362),Image.LANCZOS));q[...,3]=np.where(q[...,3]>120,255,0);return q
for i,n,b in((6,'lointain',None),(7,'colonnes',.38),(8,'rochers',.2)):
    q=couche(i,b,(52,50,130))
    if n=='lointain':
        k=np.linspace(0,1,70)[None,:,None];r=q[:,:-70].astype(float);r[:,:70]=q[:,-70:]*(1-k)+q[:,:70]*k;q=r.astype('uint8')
    Image.fromarray(q).quantize(220,method=Image.FASTOCTREE,dither=0).save('images/cavernes_'+n+'.png',optimize=True)
