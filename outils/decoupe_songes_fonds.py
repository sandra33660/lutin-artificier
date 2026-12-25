# depuis la racine du depot : python3 -I outils/decoupe_songes_fonds.py ciel.png sapins.png mer.png cauchemar.png
# Fabrique images/songes_ciel, songes_bois, songes_nuages (paysages reduits de moitie, bords raccordes) et songes_cauchemar (4 cases de 300 x 256).
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
def reduit(p,w,h): # reduction sans halo
    m=p[...,3]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return r.clip(0,255)
def range_(r,nom):
    o=Image.fromarray(r.astype('uint8'));A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255
    q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save('images/'+nom+'.png',optimize=True);print(nom,q.size,'bas #%02x%02x%02x'%tuple(int(v) for v in r[-2,:,:3].mean(0)))
def net(a): # le plus grand dessin seulement, sans residus, trous bouches
    l,n=N.label(a[...,3]>=200);m=N.binary_fill_holes(l==1+int(np.argmax(N.sum(l>0,l,range(1,n+1)))));a=a.copy();a[...,3]=np.where(m,255,0);return a
def paysage(f,nom,haut=0,w=24):
    a=net(np.array(Image.open(f).convert('RGBA')).astype(float));r=reduit(a,1086,362)[haut:];o=r[:,:-w].copy();k=np.linspace(0,1,w)[None,:,None]
    g,d=r[:,:w],r[:,-w:];mg,md=g[...,3:]>0,d[...,3:]>0;c=np.where(mg&md,d*(1-k)+g*k,np.where(mg,g,d));c[...,3]=np.where((md[...,0]&(k[...,0]<.5))|(mg[...,0]&(k[...,0]>=.5)),255,0);o[:,:w]=c;range_(o,nom)
paysage(sys.argv[1],'songes_ciel');paysage(sys.argv[2],'songes_bois',170);paysage(sys.argv[3],'songes_nuages',206)
a=np.array(Image.open(sys.argv[4]).convert('RGBA')).astype(float);l,n=N.label(a[...,3]>=200);o=np.zeros((256,1200,4))
B=sorted((q for i,q in enumerate(N.find_objects(l),1) if (l[q]==i).sum()>3000),key=lambda q:q[1].start);assert len(B)==4
for i,(ys,xs) in enumerate(B):
    p=net(a[ys,xs]);v=reduit(p,296,round(296*p.shape[0]/p.shape[1]));h,w=v.shape[:2];o[254-h:254,i*300+2:i*300+2+w]=v
range_(o,'songes_cauchemar')
