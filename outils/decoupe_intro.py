# depuis la racine du depot : python3 -I outils/decoupe_intro.py 1.png 2.png 3.png 4.png 5.png (demande opencv-python-headless)
# Fabrique images/intro_1.webp a intro_5.webp. Dans la derniere, la montagne du fond est celle de la carte (images/montagne.png).
import sys
import cv2
import numpy as np
from PIL import Image
from scipy import ndimage as N
W,H=1672,941
for i,f in enumerate(sys.argv[1:6]):
    p=Image.open(f).convert('RGB')
    if p.size!=(W,H):p=p.resize((W,H),Image.LANCZOS)
    if i==4:
        a=np.array(p).astype(float);x0,x1,y0,y1=440,800,170,360
        # le ciel : tout ce qu'on atteint depuis l'horizon sans traverser un contour
        z=a[y0:y1,x0:x1].astype('uint8').copy();h,w=z.shape[:2];m=np.zeros((h+2,w+2),'uint8')
        for sx,sy in((500,185),(560,215),(545,262),(600,225),(690,215),(655,190),(740,180),(555,330),(515,280)):cv2.floodFill(z,m,(sx-x0,sy-y0),0,(5,)*3,(5,)*3,4|cv2.FLOODFILL_MASK_ONLY|(1<<8))
        ciel=N.binary_closing(m[1:-1,1:-1]>0,iterations=2)
        b=a[y0:y1,x0:x1]
        # on retire l'ancienne colline (elle va de x=480 a x=640) puis on pose la notre
        yy,xx=np.mgrid[y0:y1,x0:x1];col=(yy>238)&(yy<300)&(xx>478)&(xx<640)
        fond=np.array([np.median(b[r][ciel[r]&~col[r]],0) if (ciel[r]&~col[r]).sum()>8 else [np.nan]*3 for r in range(h)]);
        for k in range(3):v=fond[:,k];q=np.isnan(v);v[q]=np.interp(np.where(q)[0],np.where(~q)[0],v[~q])
        fond=N.gaussian_filter1d(fond,5,axis=0)[:,None]
        d=N.gaussian_filter(col.astype(float),4)[...,None];b2=b*(1-d)+fond*d
        c=Image.open('images/montagne.png').convert('RGBA').crop((0,0,410,211));lw,lh,lx,ly=300,154,488,206
        c=np.array(c.resize((lw,lh),Image.BOX)).astype(float);al=np.zeros((h,w));g=np.zeros((h,w));al[ly-y0:ly-y0+lh,lx-x0:lx-x0+lw]=c[:h-ly+y0,:,3]/255;g[ly-y0:ly-y0+lh,lx-x0:lx-x0+lw]=c[:h-ly+y0,:,:3].mean(-1)
        al=N.gaussian_filter(al,1.1);brume=np.clip((325-yy)/85,0,1)
        ton=fond-26+(np.where(al>.5,g,95)[...,None]-95)*.13
        o=(al*brume*.95)[...,None];r=b2*(1-o)+ton*o;s=N.gaussian_filter(ciel.astype(float),.6)[...,None];a[y0:y1,x0:x1]=b*(1-s)+r*s
        p=Image.fromarray(a.clip(0,255).astype('uint8'))
    p.save(f'images/intro_{i+1}.webp',quality=82,method=6);print(i+1)
