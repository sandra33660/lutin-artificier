# depuis la racine du depot : python3 -I outils/decoupe_montagne.py montagne.png (demande opencv-python-headless)
# Fabrique images/montagne.png et le masque de css/style.css, d'apres images/carte.webp
import sys,io,re,base64,cv2,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as N
a=np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(float)
l,n=N.label(a[...,3]>=200);t=N.sum(np.ones(l.shape),l,range(1,n+1));m=np.isin(l,[i+1 for i,s in enumerate(t) if s>300])
r,v,b=[a[...,i] for i in range(3)]
cri=((r>225)&(v<40)&(b<40))|((r<40)&(b>225)&(v<60))|((r>225)&(b>225)&(v<40))|((r>225)&(v>225)&(b<40))
bord=m&~N.binary_erosion(m,iterations=9);m&=~(cri&bord);m=N.binary_opening(m,iterations=1)
l,n=N.label(m);t=N.sum(m,l,range(1,n+1));m=l==1+int(np.argmax(t))
ys,xs=np.where(m);p=a[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();p[...,3]=np.where(m,255,0)[ys.min():ys.max()+1,xs.min():xs.max()+1]
W=860;H=round(W*p.shape[0]/p.shape[1]);al=p[...,3]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((W,H),Image.BOX));q=f(al)
o=np.zeros((H,W,4));o[...,:3]=np.stack([f(p[...,i]*al) for i in range(3)],-1)/np.maximum(q,.01)[...,None];o[...,3]=np.where(q>.5,255,0);o=o.clip(0,255).astype('uint8');dormeur=Image.fromarray(o)
X0,Y0,W,H=455,6,410,205
C=np.array(Image.open('images/carte.webp').convert('RGB'))
# premier plan : ce qui passe devant (arbres, gateaux, moulin, chateau)
g=C[0:300,420:940];ox,oy=420,0
P=lambda k:[(x/2.5+480-ox,y/2.5-oy) for x,y in k]
sur=[[(455,340),(470,290),(540,250),(600,260),(660,300),(680,350),(640,375),(480,375)],[(560,380),(575,400),(560,460),(545,450)],[(345,430),(370,400),(430,400),(440,440),(400,460)],[(575,470),(600,400),(670,370),(750,390),(780,440),(770,560),(590,560)],[(745,320),(750,270),(800,250),(860,270),(880,450),(850,450),(845,320),(810,290),(780,340)],[(890,190),(940,110),(975,190),(975,350),(1050,350),(1050,640),(360,640),(330,510),(440,490),(560,480),(860,470),(915,330),(910,210)],[(1000,170),(1050,110),(1050,360),(990,360)],[(10,410),(70,460),(140,430),(150,440),(90,490),(150,540),(100,530),(115,640),(0,640),(0,460),(50,480)],[(140,600),(250,600),(240,640),(150,640)]]
large=[[(430,350),(450,280),(530,232),(620,240),(685,290),(700,350),(660,385),(610,380),(690,350),(790,400),(800,470),(870,470),(850,320),(810,290),(790,350),(745,355),(728,320),(745,255),(800,230),(870,250),(890,320),(905,320),(880,190),(925,90),(955,90),(985,150),(1050,90),(1150,0),(1150,750),(280,750),(285,520),(340,500),(325,440),(340,390),(400,375),(455,400),(470,440),(540,440),(550,390),(440,380)],[(-150,370),(35,380),(80,440),(155,400),(170,440),(110,490),(170,540),(150,575),(260,580),(265,750),(-150,750)]]
i=Image.new('L',(520,300),0);d=ImageDraw.Draw(i)
for p in large:d.polygon(P(p),fill=1)
j=Image.new('L',(520,300),0);d=ImageDraw.Draw(j)
for p in sur:d.polygon(P(p),fill=1)
i,j=np.array(i),np.array(j);m=np.where(j>0,1,np.where(i>0,3,0)).astype('uint8')
cv2.grabCut(cv2.cvtColor(g,cv2.COLOR_RGB2BGR),m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
av=np.isin(m,(1,3));l,n=N.label(av);t=N.sum(av,l,range(1,n+1));av=np.isin(l,[k+1 for k,s in enumerate(t) if s>60]);av=N.binary_closing(av,iterations=1)|(j>0)
devant=np.zeros(C.shape[:2],bool);devant[0:300,420:940]=av;devant=devant[Y0:Y0+H,X0:X0+W]
L=dormeur.transpose(Image.FLIP_LEFT_RIGHT);a=np.array(L).astype(float);al=a[...,3]/255
f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((W,H),Image.BOX));q=f(al)
rgb=np.stack([f(a[...,k]*al) for k in range(3)],-1)/np.maximum(q,.01)[...,None];vis=(q>.5)&~devant
# de quelle couleur est chaque meche
hs=cv2.cvtColor(rgb.clip(0,255).astype('uint8'),cv2.COLOR_RGB2HSV_FULL).astype(float);h=hs[...,0]*360/255;s=hs[...,1];v=hs[...,2]
c=np.full((H,W),-1);ok=(s>70)&(v>95)
c[ok&((h>=292)|(h<9))]=1;c[ok&(h>=9)&(h<30)&(s>165)]=0;c[ok&(h>=30)&(h<58)]=5;c[ok&(h>=58)&(h<140)]=3;c[ok&(h>=140)&(h<198)]=2;c[ok&(h>=198)&(h<292)]=4
c[(c<0)&(s<150)&(h>=9)&(h<58)]=5
D,I=N.distance_transform_edt(c<0,return_indices=True)[0:2];c=c[I[0],I[1]]
best=np.stack([N.uniform_filter((c==k).astype(float),5) for k in range(6)]);c=best.argmax(0)
# le corps (or) mange les petits bouts oranges : une vraie meche est grande
l,n=N.label(c==0);t=N.sum(c==0,l,range(1,n+1))
for k,z in enumerate(t):
    if z<120:c[l==k+1]=5
yy,xx=np.mgrid[0:H,0:W]
c[(c==2)&((yy>118)|((xx<75)&(yy>85)))]=4 # les meches bleues pres du visage : les Songes
c[(c==0)&(yy>125)]=5
for q0 in(1,0,2,3,4):
    l,n=N.label((c==q0)&(q>.5));t=N.sum(np.ones(l.shape),l,range(1,n+1))
    for k,z in enumerate(t):
        if z<45:c[l==k+1]=5
nez=(c==1)&(xx>55)&(xx<100)&(yy>115);c[nez]=5
g=rgb@np.array([.3,.59,.11]);k=(g/255)**.9
base=np.stack([46+k*108,42+k*92,84+k*106],-1)
# la colline : memes volumes, presque aucun detail, teintes de la montagne d'origine
fl=N.gaussian_filter(np.where(q>.5,g,110),2.2);kk=((fl-60)/150).clip(0,1);haut=(1-yy/H)
A_=np.array([58,44,132.]);B_=np.array([112,70,140.]);C_=np.array([176,104,122.])
z=(kk*.75+haut*.35).clip(0,1)[...,None];colline=np.where(z<.5,A_+(B_-A_)*z*2,B_+(C_-B_)*(z-.5)*2)
bas=((yy-120)/80).clip(0,1)[...,None];colline=colline*(1-bas*.55)+np.array([104,70,168.])*bas*.55
cases=[]
def sort(x,w):
    o=np.zeros((H,W,4),'uint8');o[...,:3]=x.clip(0,255);o[...,3]=np.where(w,255,0);o[~w]=0;cases.append(Image.fromarray(o))
plein=q>.5;sort(colline,plein);sort(base,plein)
for k in range(5):sort(rgb,plein&(c==k))
# 7 cases l'une sous l'autre, avec 6 pixels libres en haut de chacune
o=Image.new('RGBA',(W,(H+6)*7))
for i,p in enumerate(cases):o.paste(p,(0,(H+6)*i+6))
A=np.array(o)[...,3];c=o.convert('RGB').quantize(250,dither=0);k=c.getpalette()[:750];k+=[0]*(768-len(k));i=np.array(c);i[A==0]=255
c=Image.fromarray(i,'P');c.putpalette(k);c.info['transparency']=255;c.save('images/montagne.png',optimize=True);print(c.size)
# le masque (ce qui passe devant) est ecrit directement dans css/style.css
M=np.zeros((H+6,W,4),'uint8');M[...,3]=255;M[6:][devant]=0;M[:6][devant[:1].repeat(6,0)]=0;z=io.BytesIO();Image.fromarray(M).quantize(4).save(z,'PNG',optimize=True)
s=open('css/style.css').read();s=re.sub(r'--masque:url\([^)]*\)','--masque:url(data:image/png;base64,'+base64.b64encode(z.getvalue()).decode()+')',s);open('css/style.css','w').write(s)
