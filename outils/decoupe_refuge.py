# depuis la racine du depot : python3 -I outils/decoupe_refuge.py ciel.png collines.png premier.png cristal_foret.png etincelles_confiseries.png animations.png terrain.png mobilier.png
# Fabrique les images refuge_*. Affiche la liste des objets, a recopier dans js/dessins.js.
import sys,json
import numpy as np
from PIL import Image
from scipy import ndimage as N
C,L,P,CF,EC,A,B,M=[Image.open(p).convert('RGBA') for p in sys.argv[1:9]]
def pal(im,n=250):
    a=np.array(im)[...,3];q=im.convert('RGB').quantize(n,dither=0);p=q.getpalette()[:n*3];p+=[0]*(765-len(p))+[0,0,0]
    i=np.array(q);i[a==0]=255;o=Image.fromarray(i,'P');o.putpalette(p);o.info['transparency']=255;return o
def net(im,s=120):a=np.array(im);a[...,3]=np.where(a[...,3]>s,255,0);a[a[...,3]==0]=0;return Image.fromarray(a)
def franc(im):a=np.array(im);a[...,3]=np.where(a[...,3]>190,255,0);a[a[...,3]==0]=0;return Image.fromarray(a) # les halos colores sont presque transparents : on les retire avant de reduire
def reduit(im,w,h): # reduction sans que le noir des zones vides bave sur les bords
    a=np.array(franc(im)).astype(float);m=a[...,3:]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX if im.width/w>1.9 else Image.BILINEAR))
    al=f(m[...,0]);c=np.stack([f(a[...,i]*m[...,0]) for i in range(3)],-1)/np.maximum(al,.01)[...,None];o=np.zeros((h,w,4));o[...,:3]=c.clip(0,255);o[...,3]=np.where(al>.5,255,0);o[al<=.5]=0;return Image.fromarray(o.astype('uint8'))
def coupe(src,b,k):im=src.crop(b);return reduit(im,round(im.width*k),round(im.height*k))
def seul(im): # retire les miettes des images voisines : tout ce qui touche un bord sans faire partie de l'objet
    a=np.array(im);l,n=N.label(a[...,3]>0,np.ones((3,3)));t=np.bincount(l.ravel());t[0]=0;g=t.argmax()
    for i in set(np.concatenate([l[0],l[-1],l[:,0],l[:,-1]]))-{0,g}:a[l==i]=0
    return Image.fromarray(a)
# --- paysages, reduits de moitie, avec un petit fondu au raccord
def paysage(im,n,y0,w=16,bord=2):
    im=franc(im).crop((bord,y0,im.width-bord,724));f=np.array(reduit(im,1084,(724-y0)//2)).astype(float);r=f[:,:-w].copy();k=np.linspace(0,1,w)[None,:,None]
    a,b=f[:,-w:],f[:,:w];plein=(a[...,3:]>0)&(b[...,3:]>0);r[:,:w]=np.where(plein,a*(1-k)+b*k,np.where(k>.5,b,a));pal(net(Image.fromarray(r.astype('uint8')))).save('images/'+n+'.png',optimize=True);print(n,r.shape[:2])
paysage(C,'refuge_ciel',0);paysage(L,'refuge_collines',324);paysage(P,'refuge_premier',528)
# --- blocs de 48 : 3 herbes, 3 terres, planche x3, dalle de la place, pave
o=Image.new('RGBA',(528,48))
def bloc(b):t=B.crop(b).resize((48,48),Image.LANCZOS);t.putalpha(255);return t
for i,x in enumerate((404,661,919)):o.paste(bloc((x,80,x+214,249)),(i*48,0));o.paste(bloc((x,303,x+214,496)),(144+i*48,0))
o.paste(coupe(B,(786,873,1041,941),144/255),(288,0));o.paste(bloc((562,584,697,703)),(432,0));o.paste(bloc((236,548,455,749)),(480,0));o.save('images/refuge_blocs.png',optimize=True)
# --- batiments et mobilier
T=dict(atelier=(EC,(15,10,549,408),.62),alambic=(EC,(559,26,916,406),.56),nid=(EC,(942,51,1352,405),.56),auvent=(EC,(1369,119,1759,405),.6),
 painEpices=(EC,(7,436,517,853),.62),kiosque=(EC,(539,466,928,855),.58),sucettes=(EC,(969,472,1307,853),.5),guimauves=(EC,(1341,564,1770,845),.56),
 grotte=(CF,(10,39,440,365),.68),bassin=(CF,(462,139,882,364),.6),archeCristal=(CF,(902,51,1350,364),.62),couchette=(CF,(1398,133,1748,366),.56),
 arbreMaison=(CF,(5,435,498,843),.66),champiMaison=(CF,(481,511,858,837),.6),terrier=(CF,(891,601,1295,837),.56),tonnelle=(CF,(1315,481,1766,841),.6),
 grandArbre=(M,(4,0,612,463),1),podium=(M,(1066,111,1521,450),.6),banc=(M,(20,530,383,729),.42),lampadaire=(M,(402,460,580,730),.62),enseigne=(M,(627,476,883,726),.62),jardiniere=(M,(945,548,1245,732),.42),panier=(M,(1297,560,1501,730),.3),
 coupe=(M,(19,808,244,1013),.22),tableau=(M,(556,749,873,1014),.62),porte=(M,(906,749,1274,1015),.72))
# animations : quatre images de meme cadre, pour qu'elles ne sautent pas
for i in range(4):
    x=i*363;T['fontaine%d'%i]=(A,(78+x,10,366+x,247),.72);T['lanterneFleur%d'%i]=(A,(122+x,524,324+x,763),.36);T['tendresse%d'%i]=(A,((130,470,838,1200)[i],800,(330,700,1038,1380)[i],1000),.5)
for i,(x,w) in enumerate(((124,180),(486,180),(849,186),(1211,214))):T['pousse%d'%i]=(A,(x,272,x+w,496),.5)
# --- l'ile du refuge, pour la carte du monde : deux bords de terrain et l'arbre
I=Image.new('RGBA',(220,190));g,d=coupe(B,(166,800,408,1006),.4),coupe(B,(489,800,733,1006),.4);I.paste(g,(14,106));I.paste(d,(14+g.width,106))
t=seul(coupe(M,(4,0,612,463),.31));I.alpha_composite(t,(110-t.width//2,0));pal(I).save('images/refuge_ile.png',optimize=True)
O=Image.new('RGBA',(2048,1400));x=y=h=0;J=[]
for n,(s,b,k) in sorted(T.items(),key=lambda t:-(t[1][1][3]-t[1][1][1])*t[1][2]):
    im=coupe(s,b,k) if s is A else seul(coupe(s,b,k))
    if x+im.width>2048:x=0;y+=h+4;h=0
    O.paste(im,(x,y));J.append([n,x,y,im.width,im.height]);x+=im.width+4;h=max(h,im.height)
pal(O.crop((0,0,2048,y+h))).save('images/refuge_objets.png',optimize=True);print(y+h);print(json.dumps(sorted(J)).replace('"',"'").replace(' ',''))
