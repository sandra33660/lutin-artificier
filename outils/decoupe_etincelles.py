# depuis la racine du depot : python3 outils/decoupe_etincelles.py ennemis1.png ennemis2.png blocs.png decor.png tresors.png village.png ciel.png ateliers.png
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
def lit(i):return np.array(Image.open(sys.argv[i]).convert('RGBA'))
def reduit(p,w,h):
    q=np.array(Image.fromarray(p).resize((max(1,round(w)),max(1,round(h))),Image.LANCZOS));q[...,3]=np.where(q[...,3]>120,255,0);return Image.fromarray(q)
def boite(a,b,ombre=False,seuil=225): # decoupe une zone et garde le plus gros morceau ; ombre : retire l'ombre violette au sol
    x0,y0,x1,y1=b;p=a[max(0,y0-3):y1+3,max(0,x0-3):x1+3].copy();m=p[...,3]>=seuil
    if ombre:
        c=p[...,:3].astype(int);v=(abs(c-np.array([124,102,142])).max(2)<30)|(abs(c-np.array([100,82,120])).max(2)<24);v[:-34]=False;v=N.binary_opening(v,np.ones((3,5)));m&=~N.binary_dilation(v,iterations=1)
    l,n=N.label(m);m=l==1+np.argmax(N.sum(m,l,range(1,n+1)))
    p[...,3]=np.where(m,255,0);y,x=np.where(m);return p[y.min():y.max()+1,x.min():x.max()+1]
# --- creatures : cases de 130 x 110, pieds a la ligne 106 ; colonnes 0-3 deplacement, 4 touchee, 5-6 liberee, 7 pose speciale ; lignes 6 a 11 corrompues
A,B=lit(1),lit(2)
L=[ # planche, echelle, retourner, boites
 (B,.44,0,[(36,48,154,186),(191,46,305,187),(340,50,450,187),(771,47,877,187),(1220,87,1335,187),(1591,49,1710,187),(1737,76,1855,187),(630,19,751,135)]),
 (B,.42,1,[(15,252,145,411),(178,252,311,411),(340,251,485,411),(508,252,670,414),(1237,330,1365,415),(1740,294,1859,417),(1874,275,2006,418),(1084,288,1204,416)]),
 (B,.52,1,[(11,479,178,674),(194,489,363,677),(384,486,561,677),(568,480,781,677),(1506,493,1681,677),(1702,500,1888,681),(1919,479,2133,685),(779,507,985,677)]),
 (A,.4,1,[(44,27,214,215),(240,35,400,217),(440,39,604,217),(666,24,812,217),(1122,21,1254,215),(884,15,1022,215),(1122,21,1254,215),(884,15,1022,215)]),
 (A,.44,0,[(46,254,199,449),(236,244,385,448),(418,249,569,448),(1597,246,1748,448),(1334,237,1570,445),(1795,249,1938,447),(1979,244,2122,445),(1102,235,1266,413)]),
 (A,.46,0,[(180,508,375,654),(320,492,563,679),(180,508,375,654),(533,488,789,675),(11,508,184,656),(11,508,184,656),(180,508,375,654),(11,508,184,656)])]
at=Image.new('RGBA',(1040,1320))
for l,(a,k,tourne,bs) in enumerate(L):
    for c,b in enumerate(bs):
        p=boite(a,b,l!=5);im=Image.fromarray(p)
        if l==5 and c<5:im=im.rotate(-38,Image.BICUBIC,expand=True);p=np.array(im);y,x=np.where(p[...,3]>128);p=p[y.min():y.max()+1,x.min():x.max()+1]
        q=reduit(p,p.shape[1]*k,p.shape[0]*k)
        if tourne:q=q.transpose(Image.FLIP_LEFT_RIGHT)
        q=q.crop((max(0,q.width-124),0,q.width,q.height)) if q.width>124 else q
        for corrompu in (0,1):
            r=q
            if corrompu:
                f=np.array(q).astype(float);g=(f[...,0]*.3+f[...,1]*.6+f[...,2]*.1)/255;oeil=(g>.72)&(f[...,2]<190)
                for j,(d,e) in enumerate(((52,196),(26,130),(78,214))):f[...,j]=np.where(oeil,(255,70,80)[j],f[...,j]*.15+(d+(e-d)*g)*.85)
                f=np.pad(f,((2,2),(2,2),(0,0)));m=f[...,3]>0;f[N.binary_dilation(m,iterations=2)&~m]=(255,110,200,255);r=Image.fromarray(f.astype('uint8')) # lisere clair : se detache du decor violet
            at.alpha_composite(r,(c*130+65-r.width//2,(l+6*corrompu)*110+106+2*corrompu-r.height))
at.save('images/etincelles_ennemis.png',optimize=True)
# --- blocs : 3 sols, 3 sous-sols, plateforme x3, mur fissure, ressort, plateforme mobile
T=lit(3)
def coupe(x0,y0,x1,y1):t=Image.fromarray(T[y0:y1,x0:x1]).resize((48,48),Image.LANCZOS);t.putalpha(255);return t
bl=Image.new('RGBA',(720,72))
for i,b in enumerate(((400,46,520,164),(640,46,760,164),(1270,44,1368,162))):bl.paste(coupe(*b),(i*48,0))
for i,b in enumerate(((400,84,482,164),(500,84,580,164),(700,84,782,164))):
    q=np.array(coupe(*b)).astype(float);m=q[...,:3].mean((0,1));q[...,:3]=(((q[...,:3]-m)*.5+m)*.7)*.62+np.array((62,34,74))*.38;bl.paste(Image.fromarray(q.astype('uint8')),(144+i*48,0))
def piece(b,w,h):p=boite(T,b);return reduit(p,w,h)
bl.paste(piece((18,388,245,475),144,40),(288,0));bl.paste(piece((569,204,710,338),48,48),(432,0));bl.paste(piece((862,388,985,495),48,48),(480,0));bl.paste(piece((270,388,471,506),168,70),(528,0))
bl.save('images/etincelles_blocs.png',optimize=True)
# --- decor et tresors
O,C=lit(4),lit(5);H=[('lampeOff',O,(21,35,145,206),150),('lampe',O,(170,38,269,204),150),('torcheOff',O,(751,41,825,211),104),('torche',O,(858,45,933,211),104),('engrenage',O,(1704,404,1839,536),104),('engrenage2',O,(1958,439,2015,498),50),('banniere',O,(23,227,144,389),130),('manche',O,(1138,240,1298,385),120),('panneau',O,(1557,246,1712,382),92),('corde',O,(1893,265,2163,379),70),('tonneau',O,(445,425,554,530),62),('fusees',O,(578,384,701,530),84),('bocal',O,(1278,416,1363,533),40),('fourneau',T,(883,523,1063,703),128),('chaudiere',O,(1415,24,1603,214),104),('wagon',T,(1516,581,1648,699),66),('coffre',C,(1009,500,1253,693),44),('coffreOuvert',C,(1288,474,1536,696),51)]
x=0;ob=Image.new('RGBA',(2400,152));f={}
for n,a,b,h in H:p=boite(a,b);q=reduit(p,p.shape[1]*h/p.shape[0],h);ob.paste(q,(x,0));f[n]=[x,q.width,h];x+=q.width+4
ob.crop((0,0,x,152)).save('images/etincelles_objets.png',optimize=True);print(str(f).replace(' ',''))
# --- paysage, reduit de moitie
def sauve(a,n):
    q=np.array(Image.fromarray(a).resize((1086,362),Image.LANCZOS));q[...,3]=np.where(q[...,3]>120,255,0)
    if n=='ciel':k=np.linspace(0,1,120)[None,:,None];r=q[:,:-120].astype(float);r[:,:120]=q[:,-120:]*(1-k)+q[:,:120]*k;q=r.astype('uint8')
    Image.fromarray(q).quantize(230,method=Image.FASTOCTREE,dither=0).save('images/etincelles_'+n+'.png',optimize=True)
def sansfond(a,m,mini):
    l,n=N.label(m);t=N.sum(m,l,range(1,n+1));return np.isin(l,[i+1 for i in range(n) if t[i]>mini])
def brume(a,k,c):a[...,:3]=a[...,:3]*(1-k)+np.array(c)*k
V=lit(6);m=N.binary_dilation(sansfond(V,V[...,:3].min(2)>222,120),iterations=2);V[...,3]=np.where(m,0,255);brume(V,.12,(150,80,150));sauve(V,'village')
sauve(lit(7),'ciel')
W=lit(8);n0=N.binary_opening(W[...,:3].max(2)<16,np.ones((7,7)));n0[430:]=False;W[...,3]=np.where(N.binary_dilation(sansfond(W,n0,150),iterations=2)&(W[...,:3].max(2)<30),0,255);W[:100][W[:100,:,:3].max(2)<75]=0;W[...,:3]=np.clip((W[...,:3].astype(float)-90)*.7+90,0,255);brume(W,.5,(58,34,104));sauve(W,'ateliers')
