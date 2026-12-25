# depuis la racine du depot : python3 -I outils/decoupe_songes.py liberees.png corrompues.png
# Fabrique images/songes_ennemis.png : cases de 130 x 110, pieds a la ligne 107 ; lignes mouton, luciole, fantome, cauchemar, puis les memes corrompues.
# Poses : 4 de deplacement, touche, 2 de joie, speciale. La 3e pose de marche a les yeux fermes : on reprend la 1re, sinon les yeux clignotent sans arret.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
C,L,PIED=130,110,107;TAILLES=(70,80,76,72);o=Image.new('RGBA',(C*8,L*8))
def reduit(p,k): # reduction sans halo noir
    w,h=round(p.shape[1]*k),round(p.shape[0]*k);m=p[...,3]/255
    f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return r.clip(0,255).astype('uint8')
def poses(f): # le halo et les residus de couleur autour des dessins sont retires
    a=np.array(Image.open(f).convert('RGBA')).astype(float);l,n=N.label(a[...,3]>=200,np.ones((3,3)));r=[]
    for i,(ys,xs) in enumerate(N.find_objects(l),1):
        m=l[ys,xs]==i
        if m.sum()<3000:continue
        yy,xx=np.where(m);p=a[ys,xs].copy();p[...,3]=np.where(m,255,0)
        r.append((ys.start+yy.min(),xs.start+xx.min(),p[yy.min():yy.max()+1,xx.min():xx.max()+1]))
    assert len(r)==32,len(r);r.sort(key=lambda q:(int((q[0]+q[2].shape[0]/2)*4/a.shape[0]),q[1]));return r
for moitie,f in enumerate(sys.argv[1:3]):
    r=poses(f)
    for _,_,p in r if moitie else (): # yeux rouges ravives, pour les voir de loin
        R,G,B=p[...,0],p[...,1],p[...,2];m=(R>75)&(G<R*.42)&(B<R*.45);p[m,:3]=(p[m,:3]*1.75+[25,8,16]).clip(0,255)
    for l in range(4):
        rang=r[l*8:l*8+8];k=TAILLES[l]/rang[0][2].shape[0]
        for c in range(8):
            p=reduit(rang[0 if c==2 else c][2],k);v=Image.fromarray(p)
            x=c*C+(C-v.width)//2;y=(moitie*4+l)*L+PIED-v.height;assert v.width<=C and v.height<=PIED,(l,c,v.size);o.alpha_composite(v,(x,y))
A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255
q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save('images/songes_ennemis.png',optimize=True);print(q.size)
