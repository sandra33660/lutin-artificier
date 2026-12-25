# depuis la racine du depot : python3 -I outils/decoupe_rencontres.py ninja.png neige.png
# Fabrique images/rencontres.png : 8 poses par heros (ligne 0 ninja, ligne 1 neige), cases de 170 x 150, pieds en bas au milieu (x 85, y 146).
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
C,L,PIED=170,150,146;o=Image.new('RGBA',(C*8,L*2))
def reduit(p,k): # reduction sans halo noir
    w,h=round(p.shape[1]*k),round(p.shape[0]*k);m=p[...,3]/255
    f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return r.clip(0,255).astype('uint8')
for ligne,(f,taille) in enumerate(zip(sys.argv[1:3],(69,101))): # taille du heros jouable debout
    a=np.array(Image.open(f).convert('RGBA')).astype(float);a[...,3]=np.where(a[...,3]>235,255,0);H,W=a.shape[:2];k=None;cases=[]
    for n in range(8):
        y0,x0=(n//4)*H//2,(n%4)*W//4;p=a[y0:y0+H//2,x0:x0+W//4].copy();l,q=N.label(p[...,3]>0,np.ones((3,3)));t=N.sum(p[...,3]>0,l,range(1,q+1));g=1+int(np.argmax(t))
        for i,s in enumerate(t,1):
            if s<260:p[l==i]=0
        ys,xs=np.where(l==g);cases.append((p,ys.min(),ys.max()+1,xs.min(),xs.max()+1,l==g))
    b=cases[6];k=taille/(b[2]-b[1])
    for n,(p,h0,h1,g0,g1,corps) in enumerate(cases):
        pieds=np.where(corps[int(h1-(h1-h0)*.12):h1].any(0))[0];cx=(pieds.min()+pieds.max())/2 if n!=7 else g0+(g1-g0)*.56
        r=reduit(p,k);x=round(n*C+C/2-cx*k);y=round(ligne*L+PIED-h1*k);v=Image.new('RGBA',(C*8,L*2));v.paste(Image.fromarray(r),(x,y))
        z=(n*C,ligne*L,n*C+C,ligne*L+L);assert v.getbbox()[0]>=z[0] and v.getbbox()[2]<=z[2] and v.getbbox()[1]>=z[1],(ligne,n,v.getbbox(),z);o.alpha_composite(v)
A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255
q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save('images/rencontres.png',optimize=True);print(q.size)
