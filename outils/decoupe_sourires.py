# depuis la racine du depot, apres decoupe_etincelles.py : python3 -I outils/decoupe_sourires.py sourires.png
# Remplace les poses "liberee" (cases 5 et 6) de la bombe et de la fusee dans etincelles_ennemis.png.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
S=Image.open(sys.argv[1]).convert('RGBA');F='images/etincelles_ennemis.png';V=Image.open(F);o=V.convert('RGBA')
a=np.array(S);a[...,3]=np.where(a[...,3]>200,255,0);l,n=N.label(a[...,3]>0,np.ones((3,3)))
bs=[(s[1].start,s[0].start,s[1].stop,s[0].stop) for i,s in enumerate(N.find_objects(l),1) if (l[s]==i).sum()>5000]
bs.sort(key=lambda b:(b[1]>500,b[0]));assert len(bs)==4,bs
def reduit(b,k): # reduction sans halo noir
    p=a[b[1]:b[3],b[0]:b[2]].astype(float);w,h=round(p.shape[1]*k),round(p.shape[0]*k);m=p[...,3]/255
    f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return Image.fromarray(r.clip(0,255).astype('uint8'))
for (ligne,k,bas),paire in zip(((3,.245,107),(5,.27,None)),(bs[:2],bs[2:])):
    for i,b in enumerate(paire):
        c=5+i;q=reduit(b,k);old=o.crop((c*130,ligne*110,c*130+130,ligne*110+110)).getbbox();print(ligne,c,'avant',old,'apres',q.size)
        o.paste((0,0,0,0),(c*130,ligne*110,c*130+130,ligne*110+110))
        y=bas-q.height if bas else (old[1]+old[3]-q.height)//2
        o.alpha_composite(q,(c*130+65-q.width//2,ligne*110+max(0,min(110-q.height,y))))
if V.mode=='P': # meme palette de 250 couleurs que les autres planches
    A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255;o=Image.fromarray(i,'P');o.putpalette(p);o.info['transparency']=255
o.save(F,optimize=True);print(V.mode)
