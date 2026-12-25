# depuis la racine du depot : python3 -I outils/decoupe_songes_ile.py ile.png
# Fabrique images/songes_ile.png : l'ile des Songes pour la carte du monde, sans les residus de couleur du detourage
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
a=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(float)
l,n=N.label(a[...,3]>=200);t=N.sum(np.ones(l.shape),l,range(1,n+1));m=np.isin(l,[i+1 for i,s in enumerate(t) if s>3000])
# les pixels rouges, verts, bleus ou jaunes francs colles au contour viennent du detourage
r,v,b=a[...,0],a[...,1],a[...,2];cri=((r>225)&(v<40)&(b<40))|((r<40)&(b>225)&(v<40))|((r>225)&(v>225)&(b<40))|((r>225)&(b>225)&(v<40))|((v>225)&(r<40)&(b<40))
bord=m&~N.binary_erosion(m,iterations=8);m&=~(cri&bord)
ys,xs=np.where(m);a[...,3]=np.where(m,255,0);p=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
w=440;h=round(w*p.shape[0]/p.shape[1]);al=p[...,3]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));q=f(al)
o=np.zeros((h,w,4));o[...,:3]=np.stack([f(p[...,i]*al) for i in range(3)],-1)/np.maximum(q,.01)[...,None];o[...,3]=np.where(q>.5,255,0);o=Image.fromarray(o.clip(0,255).astype('uint8'))
A=np.array(o)[...,3];c=o.convert('RGB').quantize(250,dither=0);k=c.getpalette()[:750];k+=[0]*(768-len(k));i=np.array(c);i[A==0]=255
c=Image.fromarray(i,'P');c.putpalette(k);c.info['transparency']=255;c.save('images/songes_ile.png',optimize=True);print(c.size,n)
