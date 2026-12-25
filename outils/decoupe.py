from PIL import Image
import numpy as np
from scipy import ndimage as N
import sys
# usage : python3 outils/decoupe.py planche2.png planche3.png
P2,P3=sys.argv[1:3]
a=np.array(Image.open(P2).convert('RGBA'));m=a[...,3]>=215;m[:,:560]=False
lab,n=N.label(m,np.ones((3,3)));ob=N.find_objects(lab)
# (id, miroir) : tout le monde regarde a droite
F=[(i,1) for i in(2,3,6,4,5)]+[(i,1) for i in(15,16,12,17,13,11,14)]+[(i,1) for i in(23,25,26,27,28)]+[(i,1) for i in(46,44,43,45,48)]+[(i,0) for i in(61,60,58,63)]+[(79,0),(78,0)]+[(100,1),(98,1)]+[(114,1),(115,1)]
CW,CH=184,124;C=8;R=-(-len(F)//C);at=Image.new('RGBA',(CW*C,CH*R))
for k,(i,fl) in enumerate(F):
    s=ob[i-1];p=a[s].copy();mm=lab[s]==i;p[...,3]=np.where(mm,255,0)
    br=(p[...,0]>95)&(p[...,1]>45)&(p[...,3]>0)
    ys=np.where(br.sum(1)>2)[0];p=p[:ys.max()+2]
    if fl:p=p[:,::-1]
    q=p[:50];red=(q[...,3]>0)&(q[...,0]<215)&(q[...,0]>120)&(q[...,1]<60) # bonnet
    face=(q[...,3]>0)&(q[...,0]>225)&(q[...,1]>90)&(q[...,2]<190)
    cx=int(np.median(np.where(face|red)[1])) if i not in(100,98,114,115) else p.shape[1]//2
    x=(k%C)*CW+CW//2-cx-(16 if i in(61,60,58,63) else 0);x=max(x,(k%C)*CW)
    if x+p.shape[1]>(k%C+1)*CW: print('deborde',i,x+p.shape[1]-(k%C+1)*CW)
    at.alpha_composite(Image.fromarray(p),(x,(k//C)*CH+CH-4-p.shape[0]))
at.save('lutin.png');print(at.size,len(F))
b=np.array(Image.open(P3).convert('RGBA'))[0:492,20:395];mk=b[...,3]>=215
l,_=N.label(mk);big=np.argmax(np.bincount(l.ravel())[1:])+1;b[...,3]=np.where(l==big,255,0)
Image.fromarray(b).save('heros.png')
