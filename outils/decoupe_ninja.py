# depuis la racine du depot : python3 outils/decoupe_ninja.py planche_ninja.png
# Range les 28 poses de la planche (lues de gauche a droite, ligne par ligne) dans images/ninja.png
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
a=np.array(Image.open(sys.argv[1]).convert('RGBA'))
m=a[...,3]>=215
# bande de mur dessinee avec les deux poses d'escalade : on l'enleve, sauf derriere la main
for x0,x1,h0,h1 in((219,236,724,746),(402,418,728,748)):
    b=m[675:815,x0:x1].copy();m[675:815,x0:x1]=False;w=9;m[h0:h1,x0:x0+w]=b[h0-675:h1-675,:w]
lab,_=N.label(m,np.ones((3,3)))
P=[(s,i) for i,s in enumerate(N.find_objects(lab),1) if (lab[s]==i).sum()>1500]
LIGNES=[134,269,415,542,671,800,921,1014] # sol de chaque ligne de la planche
P.sort(key=lambda p:(min(range(8),key=lambda l:abs(LIGNES[l]-p[0][0].stop) if l!=2 else (0 if 270<p[0][0].start<320 else 999)),p[0][1].start))
assert len(P)==28,len(P)
CW,CH,C=184,138,8;at=Image.new('RGBA',(CW*C,CH*-(-len(P)//C)))
for k,(s,i) in enumerate(P):
    p=a[s].copy();p[...,3]=np.where(lab[s]==i,255,0);r,g,b=[p[...,j].astype(int) for j in range(3)]
    tete=(p[...,3]>0)&(r>190)&(g>90)&(g<190)&(b<110);tete[int(len(p)*.5):]=False
    cx=int(np.median(np.where(tete)[1])) if k<25 else p.shape[1]//2+10
    leve=max(0,269-s[0].stop) if 3<=k<11 else 0 # rebond naturel de la course
    x=max(k%C*CW,k%C*CW+CW//2-cx+4);at.alpha_composite(Image.fromarray(p),(x,k//C*CH+CH-6-leve-p.shape[0]))
at=at.resize((100*C,75*4),Image.LANCZOS) # cases de 100 x 75, pieds a la ligne 72
q=np.array(at);q[...,3]=np.where(q[...,3]>110,255,0);at=Image.fromarray(q)
at.save('images/ninja.png',optimize=True);print(at.size)
