# depuis la racine du depot : python3 -I outils/decoupe_renard.py heros.png reveil.png
# Fabrique images/renard.png : cases de 140 x 96, pieds a la ligne 92, 8 par ligne. Cases 0 a 27 : heros jouable ; 32 a 39 : reveil.
# Le museau est toujours a la meme place : c'est lui qui evite les tremblements d'une pose a l'autre.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
C,L,PIED,DEBOUT=140,96,92,70;o=Image.new('RGBA',(C*8,L*5))
def reduit(p,k): # reduction sans halo noir
    w,h=round(p.shape[1]*k),round(p.shape[0]*k);m=p[...,3]/255
    f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return r.clip(0,255).astype('uint8')
def poses(f,seuil,rangs): # chaque pose, rangee par rangee ; le halo flou autour est retire
    a=np.array(Image.open(f).convert('RGBA')).astype(float);l,n=N.label(a[...,3]>=seuil,np.ones((3,3)));r=[]
    for i,(ys,xs) in enumerate(N.find_objects(l),1):
        m=l[ys,xs]==i
        if m.sum()<3000:continue
        # on enleve les fils du halo restes accroches au contour
        m=N.binary_opening(m,np.ones((3,3)));q,k=N.label(m);m=q==1+int(np.argmax(N.sum(m,q,range(1,k+1))));m=N.binary_fill_holes(m)&(a[ys,xs,3]>=seuil-90)
        yy,xx=np.where(m);p=a[ys,xs].copy();p[...,3]=np.where(m,255,0);p=p[yy.min():yy.max()+1,xx.min():xx.max()+1]
        r.append((ys.start+yy.min(),ys.start+yy.max()+1,xs.start+xx.min(),p))
    H=a.shape[0];r.sort(key=lambda q:(int((q[0]+q[1])/2*rangs/H),q[2]));return r
h,v=poses(sys.argv[1],200,4),poses(sys.argv[2],200,2);assert len(h)==28 and len(v)==8,(len(h),len(v))
def pose(case,p,k,museau,bas):
    r=reduit(p,k);x=round((case%8)*C+C/2+museau-r.shape[1]);y=(case//8)*L+PIED+round(bas)-r.shape[0]
    assert x>=(case%8)*C and x+r.shape[1]<=(case%8)*C+C and y>=(case//8)*L,(case,x,y,r.shape);o.alpha_composite(Image.fromarray(r),(x,y))
k=DEBOUT/h[0][3].shape[0];sol=max(q[1] for q in h[7:12])
for i,(y0,y1,x0,p) in enumerate(h):pose(i,p,k,37,(y1-sol)*k if 7<=i<12 else 0) # en course, il quitte un peu le sol
k=DEBOUT/v[6][3].shape[0]
for i,(y0,y1,x0,p) in enumerate(v):pose(32+i,p,k,46 if i<5 else 37 if i!=5 else 42,0)
A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255
q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save('images/renard.png',optimize=True);print(q.size)
