# depuis la racine du depot : python3 -I outils/decoupe_foret.py arbres.png lointain.png sousbois.png decor.png blocs.png creatures.png
# Fabrique les images foret_* ; les ronces de foret_ennemis.png viennent de decoupe_gardien.py et sont gardees.
import sys,json
import numpy as np
from PIL import Image
from scipy import ndimage as N
A,L,S,D,B,C=[Image.open(p).convert('RGBA') for p in sys.argv[1:7]]
def pal(im,n=250):
    a=np.array(im)[...,3];q=im.convert('RGB').quantize(n,dither=0);p=q.getpalette()[:n*3];p+=[0]*(765-len(p))+[0,0,0]
    i=np.array(q);i[a==0]=255;o=Image.fromarray(i,'P');o.putpalette(p);o.info['transparency']=255;return o
def net(im,s=120):a=np.array(im);a[...,3]=np.where(a[...,3]>s,255,0);a[a[...,3]==0]=0;return Image.fromarray(a)
def coupe(src,b,k):im=src.crop(b);return net(im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS))
# --- paysages, reduits de moitie : ils se raccordent deja, on retire juste le bord (et on fond quelques pixels du lointain)
def paysage(im,n,voile=0,c=(0,0,0),bord=0,w=0):
    f=np.array(im.crop((bord,0,im.width-bord,im.height)).resize((1086-bord,362),Image.LANCZOS)).astype(float);r=f[:,:f.shape[1]-w].copy()
    if w:k=np.linspace(0,1,w)[None,:,None];r[:,:w]=f[:,-w:]*(1-k)+f[:,:w]*k
    r[...,:3]=r[...,:3]*(1-voile)+np.array(c)*voile;pal(net(Image.fromarray(r.astype('uint8')),130)).save('images/'+n+'.png',optimize=True)
paysage(L,'foret_ciel',w=16);paysage(A,'foret_pres',.3,(12,70,84),2);paysage(S,'foret_sousbois',.18,(10,40,48),6)
# --- blocs de 48 : 3 sols, 3 sous-sols, plateforme de feuilles x3, mur fissure, pierre
o=Image.new('RGBA',(528,48))
def bloc(b):t=B.crop(b).resize((48,48),Image.LANCZOS);t.putalpha(255);return t
for i,x in enumerate((285,640,985)):o.paste(bloc((x,62,x+208,270)),(i*48,0))
for i,b in enumerate(((330,316,540,526),(690,316,896,522),(984,316,1190,522))):
    q=np.array(bloc(b)).astype(float);m=q[...,:3].mean((0,1));q[...,:3]=((q[...,:3]-m)*.6+m)*.8;o.paste(Image.fromarray(q.astype('uint8')),(144+i*48,0))
o.paste(net(B.crop((444,892,732,988)).resize((144,48),Image.LANCZOS)),(288,0))
o.paste(bloc((1181,580,1415,803)),(432,0));o.paste(bloc((831,583,1065,804)),(480,0));o.save('images/foret_blocs.png',optimize=True)
# --- decor
T=dict(archeBois=((13,6,515,303),.62),archePierre=((538,32,842,298),.66),lanterneBois=((865,54,1036,301),.62),champiBleu=((1077,109,1267,303),.6),buisson=((1307,128,1540,295),.42),tronc=((15,334,392,539),.5),souche=((1259,389,1515,542),.42),
 coffreForet=((1005,365,1227,542),.3),drapeauForet=((1539,301,1767,543),.55),racine1=((12,582,272,709),.4),racine2=((400,583,737,710),.4),racine3=((806,583,1192,710),.4),racine4=((1251,572,1767,710),.4),
 petales1=((125,755,280,850),.6),petales2=((435,745,670,855),.6),petales3=((785,740,1130,870),.6))
ims={n:coupe(D,*v) for n,v in T.items()}
def eteint(im):a=np.array(im).astype(float);a[...,:3]=a[...,:3].mean(2,keepdims=True)*.6+22;return Image.fromarray(a.astype('uint8'))
ims['drapeauForetEteint']=eteint(ims['drapeauForet']);ims['graine']=coupe(D,(828,362,958,530),.5);g=np.array(eteint(coupe(D,(828,404,958,530),.5)));g[...,:3]=g[...,:3]*.75+60;ims['graineDort']=Image.fromarray(g)
o=Image.new('RGBA',(sum(i.width+4 for i in ims.values()),max(i.height for i in ims.values())));x=0;J=[]
for n,im in ims.items():o.paste(im,(x,0));J.append([n,x,im.width,im.height]);x+=im.width+4
pal(o).save('images/foret_decor.png',optimize=True);print(json.dumps(J).replace('"',"'").replace(' ',''))
# --- creatures : lignes 0 ronce, 1 papillon, 2 champignon, 3 herisson, puis les memes corrompues
V=Image.open('images/foret_ennemis.png').convert('RGBA');v=2 if V.height==440 else 4
o=Image.new('RGBA',(1040,880));o.paste(V.crop((0,0,1040,110)),(0,0));o.paste(V.crop((0,v*110,1040,v*110+110)),(0,440))
R=[(.42,[(37,63,273,264),(328,23,551,274),(580,81,866,274),(890,83,1103,274),(1161,97,1348,274),(1385,34,1640,274),(1664,28,1897,274)],3),
 (.39,[(33,327,241,540),(302,326,515,540),(576,328,788,540),(851,328,1061,540),(1120,337,1331,540),(1379,316,1612,539),(1646,313,1886,540)],4),
 (.43,[(38,604,270,789),(311,600,540,787),(581,605,810,790),(855,604,1081,789),(1115,607,1330,789),(1382,606,1625,794),(1652,585,1900,795)],4)]
def corrompt(im,herisson):
    f=np.array(im).astype(float);m=f[...,3]>0;c=f[...,:3].copy();g=(c@[.3,.6,.1])/255
    for j,(d,e) in enumerate(((44,206),(20,120),(74,220))):f[...,j]=c[...,j]*.12+(d+(e-d)*g)*.88
    if herisson: # ses yeux violets deviennent rouges et brillants
        oeil=(c[...,2]>c[...,1]+18)&(c[...,2]>c[...,0]+4)&(g<.42)&m;lb,n=N.label(oeil,np.ones((3,3)))
        for i in range(1,n+1):
            if (lb==i).sum()<9:oeil[lb==i]=False
        f[N.binary_dilation(oeil)&m]=(255,70,90,255)
    f=np.pad(f,((2,2),(2,2),(0,0)));m=f[...,3]>0;f[N.binary_dilation(m,iterations=2)&~m]=(255,130,215,255);return Image.fromarray(f.clip(0,255).astype('uint8'))
for l,(k,bs,sp) in enumerate(R,1):
    for i,b in enumerate(bs+[bs[sp]]):
        q=coupe(C,b,k)
        for z,r in((0,q),(1,corrompt(q,l==3))):o.alpha_composite(r,(max(i*130,i*130+65-r.width//2),(l+4*z)*110+107+2*z-r.height))
P=o.load() # yeux rouges du papillon et du champignon : place dans la case, pour les 4 poses de deplacement
for l,poses in((1,[[(102,59)],[(98,57)],[(91,55)],[(91,55)]]),(2,[[(82,78),(93,75)],[(81,78),(93,75)],[(82,78),(93,75)],[(82,78),(93,75)]])):
    for i in range(8):
        for x,y in poses[i] if i<4 else poses[3] if i==7 and l==1 else []:
            for dx in(-1,0,1):
                for dy in(-2,-1,0,1,2):P[i*130+x+dx,(l+4)*110+y+dy]=(255,220,150,255) if (dx,dy)==(0,-1) else (255,70,90,255)
pal(o).save('images/foret_ennemis.png',optimize=True)
