# depuis la racine du depot : python3 -I outils/decoupe_gardien.py planche_boss.png planche_heros.png
# Fabrique images/gardien.png (heros), gardien_boss.png + js/gardien_cases.js (boss), foret_objets.png, foret_ennemis.png
# et un decor de foret provisoire (foret_ciel, foret_loin, foret_pres, foret_blocs), a remplacer par de vrais paysages.
import sys,json,colorsys
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as N
B,G=[Image.open(p).convert('RGBA') for p in sys.argv[1:3]]
def net(im,s=110):
    a=np.array(im);a[...,3]=np.where(a[...,3]>s,255,0);a[a[...,3]==0]=0;return Image.fromarray(a)
def coupe(src,box,k=1):
    im=src.crop(box);return net(im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS))
def pal(im,n=250): # moins de couleurs = fichier bien plus leger
    a=np.array(im)[...,3];q=im.convert('RGB').quantize(n,dither=0);p=q.getpalette()[:n*3];p+=[0]*(765-len(p))+[0,0,0]
    i=np.array(q);i[a==0]=255;o=Image.fromarray(i,'P');o.putpalette(p);o.info['transparency']=255;return o
def miettes(im,seuil): # enleve les morceaux du voisin (petits, colles au bord) et tout ce qui est sous le seuil
    a=np.array(im);l,_=N.label(a[...,3]>0,np.ones((3,3)))
    for j,s in enumerate(N.find_objects(l),1):
        c=(l==j).sum();bord=s[1].start==0 or s[1].stop==a.shape[1] or s[0].start==0
        if c<seuil or bord and c<700:a[l==j]=0
    return Image.fromarray(a)
def hsv(im):
    a=np.array(im);return a,np.array(Image.fromarray(a[...,:3]).convert('HSV')).astype(int)
def corrompt(im,f): # feuillage et fleurs vers le violet sombre ; f = force
    a,h=hsv(im);H,S,V=h[...,0],h[...,1],h[...,2];m=((H>38)&(H<125)&(S>70))|((H>215)&(S>60)&(V>120));l=V[...,None]/255
    c=a[...,:3].astype(float);v=np.array([112,96,150])*l*.95;c[m]=(c*(1-f)+v*f)[m];c[~m]=(c*(1-.22*f)+np.array([90,40,120])*l*.22*f)[~m]
    return Image.fromarray(np.dstack([c.clip(0,255).astype('uint8'),a[...,3]]))
def range_(cases,l=1500): # range les cases en etageres
    x=y=hh=0;pos=[]
    for im in cases:
        if x+im.width>l:x,y,hh=0,y+hh+2,0
        pos.append((x,y));x+=im.width+2;hh=max(hh,im.height)
    o=Image.new('RGBA',(l,y+hh))
    for im,p in zip(cases,pos):o.paste(im,p)
    return o,pos
# --- le boss : [nom, boite, milieu du tronc]
GRAND=[((17,7,307,265),175),((330,6,597,265),468),((623,6,880,263),755),((908,7,1170,265),1040),((1193,6,1468,265),1330),((1489,5,1761,265),1624)]
P=dict(marche=[((13,285,173,435),90),((708,287,906,435),797)],choc=[((334,289,482,435),405),((169,291,322,435),255),((502,290,707,435),590)],
 griffe=[((919,284,1099,436),1000),((1121,287,1317,436),1185),((1333,285,1546,434),1395),((1559,285,1759,436),1628)],
 boule=[((9,445,194,599),90),((207,447,368,599),250),((379,450,525,599),425),((533,459,675,599),580)],
 racines=[((898,447,1038,598),965),((1056,449,1180,598),1115),((1193,488,1315,598),1258),((1325,503,1452,598),1390)])
cases=[];C={}
for n,(b,cx) in enumerate(GRAND):
    im=coupe(B,b,.82);C.setdefault('grand',[]).append([len(cases),round((cx-b[0])*.82)]);cases.append(im)
for n,l in P.items():
    for v,f in enumerate((1,.5,0)):
        for b,cx in l:
            im=miettes(coupe(B,b,1.32),12);C.setdefault(n+str(v),[]).append([len(cases),round((cx-b[0])*1.32)]);cases.append(corrompt(im,f) if f else im)
o,pos=range_(cases);pal(o).save('images/gardien_boss.png',optimize=True);print('boss',o.size)
J={k:[[*pos[i],cases[i].width,cases[i].height,c] for i,c in l] for k,l in C.items()}
open('js/gardien_cases.js','w').write('/* Fabriqué par outils/decoupe_gardien.py : cases du boss [x, y, largeur, hauteur, milieu du tronc]. Le chiffre : 0 corrompu, 1 à moitié, 2 en couleurs. */\nconst CASES='+json.dumps(J,separators=(',',':'))+';\n')
# --- le heros : cases de 270 x 140, pieds a la ligne 134
F=[((9,9,205,187),118),((227,9,417,187),331),((436,10,611,188),532),((637,8,817,188),738),((841,17,1017,189),935),((1041,15,1195,189),1122),((1212,16,1387,189),1305),((1404,17,1578,189),1500),((1596,23,1765,188),1692),
 ((12,234,138,367),86),((154,227,278,346),215),((290,202,431,328),358),((445,218,573,337),505),((587,235,708,357),648),((723,254,855,367),795),
 ((1185,220,1310,367),1248),((1331,238,1451,367),1392),((1467,249,1609,368),1538),((1627,274,1765,368),1695),
 ((12,384,160,532),88),((172,396,355,537),232),((365,397,548,537),418),((561,393,804,537),628),((821,389,1003,534),895),((1209,390,1343,533),1275),((29,547,225,694),130)]
CW,CH=270,140;o=Image.new('RGBA',(CW*8,CH*-(-len(F)//8)))
for i,(b,cx) in enumerate(F):
    k=.62 if i<9 else .82 if i<19 else .76 if i<25 else .74;im=miettes(coupe(G,b,k),1200 if 10<=i<14 else 12)
    x=CW//2-round((cx-b[0])*k);cel=Image.new('RGBA',(CW,CH));cel.paste(im,(x,134-im.height+1));o.paste(cel,(i%8*CW,i//8*CH))
pal(o).save('images/gardien.png',optimize=True);print('heros',o.size)
# --- objets
O=dict(arche1=(B,(1145,635,1297,713),1.5),arche2=(B,(1311,621,1452,713),1.5),arche3=(B,(1467,615,1601,713),1.5),arche4=(B,(1618,612,1763,713),1.5),pont=(G,(588,558,828,691),.8),
 cristal1=(B,(690,626,778,709),1),cristal2=(B,(794,623,885,712),1),cristal3=(B,(901,619,989,712),1),cristal4=(B,(1007,611,1110,712),1.1),orbe=(B,(735,508,769,548),1.3),
 epine1=(B,(14,643,94,702),.9),epine2=(B,(114,635,188,702),.9),epine3=(B,(207,627,298,706),.9),epine4=(B,(320,617,421,705),.9),epine5=(B,(444,613,561,707),1),rosace=(B,(1554,743,1764,854),1),
 visage0=(G,(19,735,137,853),.8),visage1=(G,(149,734,263,853),.8),visage2=(G,(274,734,386,853),.8),visage3=(G,(396,734,502,853),.8),visage4=(G,(513,734,623,853),.8),visage5=(G,(634,734,743,853),.8))
ims=[coupe(*v) for v in O.values()];o=Image.new('RGBA',(sum(i.width+4 for i in ims),max(i.height for i in ims)));x=0;L=[]
for n,im in zip(O,ims):o.paste(im,(x,0));L.append([n,x,im.width,im.height]);x+=im.width+4
pal(o).save('images/foret_objets.png',optimize=True);print(json.dumps(L).replace('"',"'").replace(' ',''))
# --- ennemis de la foret : cases 130 x 110, pieds 107 ; lignes 0-1 liberes, 2-3 corrompus
o=Image.new('RGBA',(130*8,440))
def pose(im,c,l,bas=107):o.alpha_composite(im,(c*130+65-im.width//2,l*110+bas-im.height))
def teinte(im,h0,s=1,v=1):
    a,h=hsv(im);h[...,0]=h0;h[...,1]=(h[...,1]*s).clip(0,255);h[...,2]=(h[...,2]*v).clip(0,255)
    return Image.fromarray(np.dstack([np.array(Image.fromarray(h.astype('uint8'),'HSV').convert('RGB')),a[...,3]]))
ep=[coupe(*O['epine%d'%i][:2],.95) for i in range(1,6)];fl=coupe(G,(1153,740,1210,791),1.25)
for c,i in enumerate((0,1,0,1,2)):pose(ep[i],c,2)
pose(ep[4],7,2)
for c,dy in((5,0),(6,5)):pose(teinte(ep[1],70,.9,1.7),c,0);pose(fl,c,0,82-dy)
for c in range(5):pose(teinte(ep[1],70,.9,1.7),c,0)
bl=coupe(B,(561,758,627,823),1.05)
for l,im in((1,bl),(3,teinte(bl,205,1,.75))):
    for c,k in enumerate((1,.7,.4,.7,.85,1,.5,1)):pose(im.resize((round(im.width*k),im.height),Image.LANCZOS),c,l)
pal(net(o)).save('images/foret_ennemis.png',optimize=True)
# --- blocs : ceux des confiseries, glacage rose -> herbe
a,h=hsv(Image.open('images/confiseries_blocs.png').convert('RGBA'));H,S,V=h[...,0],h[...,1],h[...,2];r=((H>205)&(H<250))|((S<70)&(V>170))
h[...,0]=np.where(r,72+((255-V)//9),H);h[...,1]=np.where(r,(S*.5+120).clip(0,210),S*.75);h[...,2]=np.where(r,V*.72,V*.72)
Image.fromarray(np.dstack([np.array(Image.fromarray(h.astype('uint8'),'HSV').convert('RGB')),a[...,3]])).save('images/foret_blocs.png',optimize=True)
# --- paysages provisoires, au tiers de la taille
R=np.random.default_rng(7);W,Hh=480,240
ciel=Image.new('RGB',(W,Hh));d=ImageDraw.Draw(ciel);t=[(24,34,74),(30,52,92),(38,78,108),(52,108,120),(84,140,124),(140,172,128)]
for y in range(Hh):
    q=y/Hh*(len(t)-1);i=int(q);d.line((0,y,W,y),t[i])
    if q-i>.72:
        for x in range(y%2,W,2):d.point((x,y),t[min(i+1,5)])
for _ in range(90):d.point((int(R.integers(W)),int(R.integers(110))),(210,230,220))
for rr,c in((23,(120,160,150)),(19,(196,214,170)),(16,(244,240,204))):d.ellipse((330-rr,56-rr,330+rr,56+rr),c)
ciel.save('images/foret_ciel.png',optimize=True)
def sapins(nom,n,ht,cols,sol):
    im=Image.new('RGBA',(W,Hh));d=ImageDraw.Draw(im)
    for i in range(n):
        x=int((i+R.uniform(-.3,.3))*W/n);hh=int(R.integers(*ht));base=Hh-sol+int(R.integers(0,8));et=int(hh/13)+2
        for dx in(-W,0,W):
            X=x+dx;d.rectangle((X-2-hh//50,base-hh//5,X+2+hh//50,Hh),cols[2])
            for e in range(et):
                y=base-hh//7-int((et-e-1)*hh*.8/et);w=int(4+(e+1)/et*hh*.26)
                for j in range(int(hh/et*1.5)):
                    ww=int(w*(j+1)/(hh/et*1.5));yy=y-int(hh/et*1.5)+j;d.line((X-ww,yy,X+ww,yy),cols[0]);d.line((X-ww,yy,X-ww//3,yy),cols[1])
                for k in range(-w,w,4):d.rectangle((X+k,y,X+k+1,y+1),cols[0])
    for x in range(0,W,9): # buissons au pied des arbres
        r=int(R.integers(9,17))
        for dx in(-W,0,W):d.ellipse((x+dx-r,Hh-sol-r+5,x+dx+r,Hh-sol+r+5),cols[2])
    d.rectangle((0,Hh-sol+6,W,Hh),cols[2]);im.save('images/'+nom+'.png',optimize=True)
sapins('foret_loin',26,(70,130),((36,84,98),(48,104,110),(30,70,88)),24)
sapins('foret_pres',11,(130,205),((20,52,62),(30,72,72),(16,40,52)),20)
