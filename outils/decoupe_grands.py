"""Découpe les trois planches des grands gardiens : python3 -I outils/decoupe_grands.py horloge.png gateau.png coeur.png
Écrit images/grands.webp et js/grands_cases.js. Les halos (peu opaques) et les poussières isolées sont retirés."""
import sys,json
from collections import deque
from PIL import Image,ImageFilter
import numpy as np
# nom : planche, zone, échelle dans le jeu, morceaux gardés (1 = le plus gros seulement, 0 = tous ceux de plus de 60 points)
E=[]
for k,(n,z,s) in enumerate([('horloge',(0,20,1774,425),.9),('gateau',(0,60,1774,495),.787),('coeur',(0,20,1774,400),.8)]):
    for i in range(4):x0=[0,440,888,1330][i];E.append((n+str(i),k,(x0,z[1],[440,886,1328,1774][i],z[3]),s,1))
E+=[('grandeAiguille',0,(70,535,385,655),.42,1),('petiteAiguille',0,(135,660,310,750),.42,1),('rouageG',0,(515,500,815,800),.21,1),('rouageFond',0,(515,500,815,800),.42,1),('contrepoids',0,(1000,510,1225,815),.27,1),('chaine',0,(1495,465,1610,845),.27,1),
 ('flamme0',1,(50,640,160,785),.42,1),('flamme1',1,(165,635,280,785),.42,1),('flamme2',1,(281,630,395,785),.42,1),('gelee',1,(470,580,860,830),.31,1),('geleeEcrasee',1,(910,630,1310,830),.31,1),('bonbonG',1,(1410,570,1700,840),.18,1),
 ('cristalDore',2,(110,475,335,850),.27,1),('stalactiteG',2,(570,500,750,815),.32,1),('prison',2,(888,455,1328,850),.8,1),('eclatsG',2,(1390,490,1705,815),.6,0)]
P=[Image.open(a).convert('RGBA') for a in sys.argv[1:4]]
def morceaux(m):
    vu=np.zeros(m.shape,bool);l=[];hh,w=m.shape
    for y,x in zip(*np.nonzero(m)):
        if vu[y,x]:continue
        q=deque([(y,x)]);vu[y,x]=True;c=[]
        while q:
            a,b=q.popleft();c.append((a,b))
            for i,j in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                if 0<=i<hh and 0<=j<w and m[i,j] and not vu[i,j]:vu[i,j]=True;q.append((i,j))
        l.append(c)
    return sorted(l,key=len,reverse=True)
im=[]
def terni(i):
    a=np.array(i).astype(float);l=a[...,:3]@[.35,.45,.2]
    for c,k in enumerate((.72,.7,.76)):a[...,c]=l*k+[18,16,24][c]
    a[a[...,3]==0]=0;return Image.fromarray(a.clip(0,255).astype('uint8'))
for n,k,z,s,un in E:
    a=np.array(P[k].crop(z));m=a[...,3]>=215;m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MedianFilter(3)))>0
    g=np.zeros(m.shape,bool);l=morceaux(m)
    for c in (l[:1] if un else [c for c in l if len(c)>60]):
        for y,x in c:g[y,x]=True
    a[...,3]=g*255;a[~g]=0;i=Image.fromarray(a);b=i.getbbox();i=i.crop(b)
    # couleurs prémultipliées avant de réduire : pas de liseré sombre
    r=i.convert('RGBa').resize((max(1,round(i.width*s)),max(1,round(i.height*s))),Image.LANCZOS).convert('RGBA');r.putalpha(r.getchannel('A').point(lambda v:255 if v>127 else 0));im.append((n,r))
im.append(('rouageTerni',terni(dict(im)['rouageFond'])))
cases={};x=y=h=0;W=1500
for n,i in im:
    if x+i.width>W:x=0;y+=h+2;h=0
    cases[n]=[x,y,i.width,i.height];x+=i.width+2;h=max(h,i.height)
o=Image.new('RGBA',(W,y+h))
for n,i in im:o.paste(i,tuple(cases[n][:2]))
o.save('images/grands.webp',quality=92,method=6)
open('js/grands_cases.js','w').write('/* Écrit par outils/decoupe_grands.py : [x, y, largeur, hauteur] dans images/grands.webp */\nconst CASES_GRANDS='+json.dumps(cases,separators=(',',':'))+';\n')
print(o.size,cases)
