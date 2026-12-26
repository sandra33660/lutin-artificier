# depuis la racine du depot : python3 -I outils/decoupe_berto.py planche.png
# Fabrique images/berto.png : cases de 112 x 96, pieds a la ligne 92, 4 par ligne : attente, marche, lampe, carnet.
# Les poses sont calees sur les cretes de la tete : elles ne bougent pas d'une pose a l'autre.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
C,L,PIED,DEBOUT=112,96,92,86;o=Image.new('RGBA',(C*4,L*4))
def reduit(p,k): # reduction sans halo noir
    w,h=round(p.shape[1]*k),round(p.shape[0]*k);m=p[...,3]/255
    f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return r.clip(0,255).astype('uint8')
a=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(float);l,n=N.label(a[...,3]>200);poses=[]
for i,(ys,xs) in enumerate(N.find_objects(l),1):
    m=l[ys,xs]==i
    if m.sum()<3000:continue
    m=N.binary_opening(m,np.ones((3,3)));m=N.binary_fill_holes(m);p=a[ys,xs].copy();p[...,3]=np.where(m,255,0);yy,xx=np.where(m)
    poses.append((ys.start,xs.start,p[yy.min():yy.max()+1,xx.min():xx.max()+1]))
assert len(poses)==16,len(poses)
poses.sort(key=lambda q:(q[0]*4//a.shape[0],q[1]));k=DEBOUT/poses[0][2].shape[0]
for i,(_,_,p) in enumerate(poses):
    r=reduit(p,k);tete=np.where(r[:r.shape[0]*2//5,:,3].any(0))[0].min();x=i%4*C+38-tete;y=i//4*L+PIED-r.shape[0]
    assert x>=i%4*C and x+r.shape[1]<=i%4*C+C and y>=i//4*L,(i,x,y,r.shape);o.alpha_composite(Image.fromarray(r),(x,y))
A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255
q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save('images/berto.png',optimize=True);print(q.size)
