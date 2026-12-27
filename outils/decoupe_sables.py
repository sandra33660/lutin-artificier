# depuis la racine du depot : python3 -I outils/decoupe_sables.py dossier
# dossier contient : creatures_gris, creatures, dino_gris, dino, objets, decor, blocs, ile, ciel, loin, pres (.png)
# Fabrique images/sables_*.png et js/sables_cases.js (cases des objets et des plateformes)
import sys,json
import numpy as np
from PIL import Image
from scipy import ndimage as N
D=sys.argv[1];lit=lambda n:np.array(Image.open(f'{D}/{n}.png').convert('RGBA')).astype(float)
def propre(a,mini=1500): # garde les grandes formes bien opaques, retire halo et pixels criards colles au contour
    l,n=N.label(a[...,3]>=200,np.ones((3,3)));t=N.sum(np.ones(l.shape),l,range(1,n+1));m=np.isin(l,[i+1 for i,s in enumerate(t) if s>mini])
    r,v,b=a[...,0],a[...,1],a[...,2];h,k=228,45
    cri=((r>h)&(v<k)&(b<k))|((r<k)&(b>h)&(v<k))|((r>h)&(v>h)&(b<k))|((r>h)&(b>h)&(v<k))|((v>h)&(r<k)&(b<k))|((r<k)&(v>h)&(b>h))
    m&=~(cri&(m&~N.binary_erosion(m,iterations=8)));l,n=N.label(m);t=N.sum(np.ones(l.shape),l,range(1,n+1));m=np.isin(l,[i+1 for i,s in enumerate(t) if s>40])
    a=a.copy();a[...,3]=np.where(m,255,0);return a
def reduit(p,w,h): # sans halo noir
    m=p[...,3]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return Image.fromarray(r.clip(0,255).astype('uint8'))
ech=lambda p,k:reduit(p,round(p.shape[1]*k),round(p.shape[0]*k))
def cases(a,mini=1500): # les 16 dessins d'une planche 4 x 4, rognes, dans l'ordre
    a=propre(a,mini);l,n=N.label(a[...,3]>0,np.ones((3,3)));B=[[] for _ in range(16)]
    for i,s in enumerate(N.find_objects(l),1):
        yc,xc=N.center_of_mass(l==i) if (l[s]==i).sum()>1500 else ((s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2)
        B[min(3,int(yc*4/a.shape[0]))*4+min(3,int(xc*4/a.shape[1]))].append(i)
    r=[]
    for ids in B:
        m=np.isin(l,ids);yy,xx=np.where(m);p=a.copy();p[...,3]=np.where(m,255,0);r.append(p[yy.min():yy.max()+1,xx.min():xx.max()+1])
    return r
def sauve(o,n,c=250):
    A=np.array(o)[...,3];B=np.array(o.convert('RGB'))[A>0];r=int(len(B)**.5);m=Image.fromarray(B[:r*r].reshape(r,r,3)).quantize(c,method=Image.MAXCOVERAGE,kmeans=2,dither=0) # palette calculee sur les seuls pixels visibles
    q=o.convert('RGB').quantize(palette=m,dither=0);p=m.getpalette()[:c*3];p+=[0]*(768-len(p));i=np.array(q);i[A==0]=255
    q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save(f'images/sables_{n}.png',optimize=True);print(n,q.size)
# --- creatures : cases 130 x 110, pieds a 107 ; fennec, gecko, herisson-cactus, scarabee solaire, puis les memes corrompues
#     0-3 marche, 4 touche, 5-6 joie, 7 speciale (fennec et gecko assis, cactus en boule, scarabee en vol)
o=Image.new('RGBA',(130*8,110*8));H=[98,58,76,72]
for v,f in enumerate(('creatures','creatures_gris')):
    P=cases(lit(f))
    for c in range(4):
        k=H[c]/P[c].shape[0];q=[ech(P[l*4+c],k) for l in range(4)];if_=lambda i,dy=0:(q[i],dy)
        pas=[if_(1),if_(1,3),if_(1),if_(1,3)] if c==0 else [if_(0),if_(1),if_(0,2),if_(1)]
        for i,(im,dy) in enumerate(pas+[if_(2),if_(3),if_(0),[if_(0),if_(0),if_(2),if_(3)][c]]):
            im=im.crop((0,0,min(130,im.width),im.height));o.alpha_composite(im,(i*130+65-im.width//2,(v*4+c)*110+max(0,107-im.height-dy)))
sauve(o,'ennemis')
# --- le dino cactus : cases 210 x 216, pieds a 212 ; 16 poses corrompues puis 16 en couleurs, 8 par ligne. Cadre commun : les deux versions se superposent
o=Image.new('RGBA',(210*8,216*4))
for v,f in enumerate(('dino_gris','dino')):
    for i,p in enumerate(cases(lit(f))):
        im=ech(p,.7);o.alpha_composite(im,(i%8*210+105-im.width//2,(v*2+i//8)*216+212-im.height))
sauve(o,'dino')
# --- objets, ranges en etageres
O=dict(objets=('figue0 .5 figue1 .5 figue2 .5 figue3 .5 fontaineS0 .66 fontaineS1 .66 fontaineS2 .66 fontaineS3 .66 rune0 .5 rune1 .5 dalle0 .4 dalle1 .4 ressort0 .48 ressort1 .48 graineDoree .3 coupeSables .2'),
 decor=('cactusGrand .55 figuier .5 cactusBoule .4 cactusFleur .55 fleursRoses .36 fleursJaunes .36 fleursViolettes .4 agave .36 rocherSable .6 aiguille .75 colonneSable .62 archeSable .85 palmier .85 mare .62 amphore .36 lanterneSable .5'))
L=[]
for f,s in O.items():
    s=s.split()
    for n,k,p in zip(s[::2],s[1::2],cases(lit(f))):L.append((n,ech(p,float(k))))
L.sort(key=lambda t:-t[1].height);J={};x=y=hh=0;pos=[]
for n,im in L:
    if x+im.width>1200:x,y,hh=0,y+hh+2,0
    pos.append((x,y));J[n]=[x,y,im.width,im.height];x+=im.width+2;hh=max(hh,im.height)
o=Image.new('RGBA',(1200,y+hh))
for (n,im),p in zip(L,pos):o.paste(im,p)
sauve(o,'objets')
# --- sols : 3 cases de dessus, puis roche de 3 x 2 cases, mur fissure, bloc de porte (2), eau (3 x 2) ; ensuite les plateformes de 2 a 5 cases
a=lit('blocs');b=propre(a);case=lambda x0,y0,x1,y1,w,h:reduit(np.dstack([a[y0:y1,x0:x1,:3],np.full((y1-y0,x1-x0),255.)]),w,h)
o=Image.new('RGBA',(768,256))
def boucle(im,d=10): # raccord gauche-droite adouci
    p=np.array(im).astype(float);w=p.shape[1]-d;t=np.linspace(0,1,d)[None,:,None];p[:,:d]=p[:,:d]*t+p[:,w:]*(1-t);return Image.fromarray(p[:,:w].clip(0,255).astype('uint8'))
o.paste(boucle(case(372,100,632,186,154,48)),(0,0));o.paste(boucle(case(1000,66,1260,238,154,96)),(0,48))
o.paste(case(692,612,940,838,48,48),(144,0));o.paste(case(1012,612,1262,838,96,96),(192,0));o.paste(boucle(case(1000,948,1262,1136,154,96)),(288,0))
M=[propre(a[340:575,x0:x1],800) for x0,x1 in((30,322),(368,638),(674,960),(1010,1262))];K=.56;q=[ech(p[45:],K) for p in M];x=0
for n in range(2,6): # bout gauche, milieu, bout droit
    w=n*48+12;im=Image.new('RGBA',(w,106))
    if n==2:im.paste(q[3].crop((4,0,4+w,106)),(0,0))
    else:
        g=q[0].crop((q[0].getbbox()[0],0,q[0].width,106));d=q[2].crop((0,0,q[2].getbbox()[2],106));m=w//2
        if n==5:g=g.crop((0,0,96,106));im.paste(q[1].crop((20,0,130,106)),(80,0));im.paste(g,(0,0));d=d.crop((d.width-96,0,d.width,106));im.paste(d,(w-96,0))
        else:im.paste(g.crop((0,0,m,106)),(0,0));im.paste(d.crop((d.width-(w-m),0,d.width,106)),(m,0))
    o.paste(im,(x,148));x+=w+4
sauve(o,'blocs')
# --- ile, ciel, dunes
p=propre(lit('ile') ,3000);yy,xx=np.where(p[...,3]>0);p=p[yy.min():yy.max()+1,xx.min():xx.max()+1];sauve(reduit(p,440,round(440*p.shape[0]/p.shape[1])),'ile')
Image.open(f'{D}/ciel.png').convert('RGB').resize((887,444),Image.BOX).quantize(200,dither=0).save('images/sables_ciel.png',optimize=True)
def cretes(z,d,w): # les deux bords glissent vers une meme ligne de crete
    for x in range(d):
        t=x/(d-1);G,R=z[:,x].copy(),z[:,w+x].copy();h=[int(np.argmax(c[:,3]>0)) for c in(G,R)];y=round(h[1]*(1-t)+h[0]*t);n=len(G);u=np.arange(n)
        f=lambda c,h0:c[np.clip(np.where(u<y+60,h0+(u-y)*(60+y-h0)/60,u),0,n-1).astype(int)]
        c=f(G,h[0])*t+f(R,h[1])*(1-t);c[:y]=0;c[y:,3]=255;z[:,x]=c
    return z[:,:w]
def fond(n,k,y0):
    p=propre(lit(n),2000);p=p[y0:];im=reduit(p,round(p.shape[1]*k),round(p.shape[0]*k));z=np.array(im).astype(float);d=70;w=z.shape[1]-d;t=np.linspace(0,1,d)[None,:]
    if n=='loin':sauve(Image.fromarray(cretes(z,d,w).clip(0,255).astype('uint8')),n);return
    # raccord : la droite fond dans la gauche, sans trou
    g,r=z[:,:d].copy(),z[:,w:].copy();ga,ra=g[...,3]>0,r[...,3]>0;t2=np.broadcast_to(t,ga.shape);mix=g[...,:3]*t2[...,None]+r[...,:3]*(1-t2[...,None])
    c=np.where((ga&ra)[...,None],mix,np.where(ga[...,None],g[...,:3],r[...,:3]));al=np.where(ga&ra,255,np.where(ga,np.where(t2>.5,255,0),np.where(ra,np.where(t2<=.5,255,0),0)));z[:,:d,:3]=c;z[:,:d,3]=al
    sauve(Image.fromarray(z[:,:w].clip(0,255).astype('uint8')),n)
fond('loin',.5,400);fond('pres',.62,250)
open('js/sables_cases.js','w').write('/* Fabriqué par outils/decoupe_sables.py : objets des Sables fleuris [x, y, largeur, hauteur] dans images/sables_objets.png */\nconst CASES_SABLES='+json.dumps(J,separators=(',',':'))+';\n')
print(J)
