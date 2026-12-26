# depuis la racine du depot : python3 -I outils/recadre_bd.py dossier_des_photos
# Photos des cases de BD -> images/bd_*.jpg : recadrees sur leur cadre, redressees, eclairage egalise, sans metadonnees.
# Le trait n'est pas redessine. Coins du cadre dans l'ordre haut gauche, haut droit, bas droit, bas gauche.
import sys
import numpy as np
from PIL import Image
CASES={'lampe':('e7e2e23c',20,90,1745,5,1745,1680,5,1785),'ombre':('6213cf32',45,45,1480,30,1565,1490,0,1520),
'carte':('03e3b013',0,90,1745,0,1848,1690,0,1770),'canape':('a80aecd1',0,85,1600,15,1812,1540,0,1656),
'tabouret':('8a510d52',25,75,1610,5,1825,1640,0,1785),'machine':('6fdb7557',40,100,1780,35,1800,1770,0,1880),
'echasses':('c83f5b56',105,85,1320,5,1410,1225,5,1265),'fete':('2f6c32e0',125,75,1720,60,1780,1740,45,1745),
'miroir':('1ed85b70',60,65,1610,25,1640,1480,0,1530),'chaise':('2157ca4a',80,100,1625,35,1684,1690,5,1730),
'crepe':('69d97c42',80,70,1075,0,1186,880,55,965),'canard':('dc59b1ce',155,70,1940,30,1910,1680,35,1745),
'magie':('a29a89be',95,45,1770,50,1690,1705,0,1630),'etoiles':('3d033699',140,45,1700,50,1805,1700,120,1780),
'ogre':('d9c1fa90',90,95,1440,65,1545,1400,10,1460),'meteore':('e8c72dba',60,90,1780,75,1845,1700,85,1720),
'boite':('e657f33b',90,70,1480,0,1535,1310,15,1370),'moustique':('6c3292b3',50,85,1205,25,1215,1125,95,1170),
'cactus':('82fa9497',0,60,1690,25,1848,1705,0,1710),
'loupe':('08a9db8d',0,55,1790,40,1820,1725,0,1775),'squelette':('c63f5cc2',165,60,1275,45,1320,1075,130,1120),
'pomme':('58a7005c',258,70,1425,105,1460,1300,175,1295)}
for nom,(f,*c) in CASES.items():
    im=Image.open(f'{sys.argv[1]}/{f}-image.jpg').convert('L');q=np.array(c,float).reshape(4,2);d=lambda a,b:np.hypot(*(q[a]-q[b]))
    w=640;h=round(w*(d(0,3)+d(1,2))/(d(0,1)+d(3,2)));dst=[(0,0),(w,0),(w,h),(0,h)];A=[];B=[]
    for (x,y),(u,v) in zip(dst,q):A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];B+=[u,v]
    k=np.linalg.solve(np.array(A,float),np.array(B,float));g=3;G=np.diag([1/g,1/g,1]);M=np.append(k,1).reshape(3,3)@G # agrandi puis reduit : trait lisse
    a=np.array(im.transform((w*g,h*g),Image.PERSPECTIVE,(M/M[2,2]).ravel()[:8],Image.BICUBIC,fillcolor=255).resize((w,h),Image.BOX)).astype(float)
    y,x=np.mgrid[0:h,0:w]/w-.5;F=np.stack([np.ones_like(x),x,y,x*x,y*y,x*y],-1).reshape(-1,6);v=a.ravel();s=v>(v.min()+v.max())/2
    for _ in range(4):
        p=F[s][::7];papier=F@np.linalg.lstsq(p,v[s][::7],rcond=None)[0];s=v>papier*.82
    o=((v/papier-.2)/.72).clip(0,1).reshape(h,w)*255;Image.fromarray(o.astype('uint8')).save(f'images/bd_{nom}.jpg',quality=78,optimize=True)
