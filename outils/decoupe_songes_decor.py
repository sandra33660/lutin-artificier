# depuis la racine du depot : python3 -I outils/decoupe_songes_decor.py arbre_lune.png sols.png feuille.png
# Fabrique images/songes_arbre.png (l'arbre en 0,0 ; la lune en 620,0 ; la feuille-coussin en 620,380) et images/songes_blocs.png :
#   lignes 0 a 2 (foret, nuages, cauchemar), cases de 48 : 3 surfaces, 3 sous-sols, plateforme gauche, milieu, droite
#   ligne 3 : plateforme de reve gauche, milieu, droite, puis le nuage-trampoline (144 a 288)
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
A,B,F=[np.array(Image.open(f).convert('RGBA')).astype(float) for f in sys.argv[1:4]]
def reduit(p,w,h): # reduction sans halo
    m=p[...,3]/255;f=lambda x:np.array(Image.fromarray(x.astype('float32')).resize((w,h),Image.BOX));al=f(m);r=np.zeros((h,w,4))
    r[...,:3]=np.stack([f(p[...,i]*m) for i in range(3)],-1)/np.maximum(al,.01)[...,None];r[...,3]=np.where(al>.5,255,0);r[al<=.5]=0;return r.clip(0,255).astype('uint8')
def pieces(a): # chaque dessin, sans les residus de couleur autour ; range par ligne
    l,n=N.label(a[...,3]>=200);r=[]
    for i,(ys,xs) in enumerate(N.find_objects(l),1):
        m=l[ys,xs]==i
        if m.sum()<3000:continue
        p=a[ys,xs].copy();p[...,3]=np.where(N.binary_fill_holes(m) if a is B else m,255,0);r.append((ys.start,xs.start,p))
    return r
def range_(o,nom):
    A=np.array(o)[...,3];q=o.convert('RGB').quantize(250,dither=0);p=q.getpalette()[:750];p+=[0]*(765-len(p))+[0,0,0];i=np.array(q);i[A==0]=255
    q=Image.fromarray(i,'P');q.putpalette(p);q.info['transparency']=255;q.save('images/'+nom+'.png',optimize=True);print(nom,q.size)
arbre,lune=sorted(pieces(A),key=lambda q:q[1]);K=.58
o=Image.new('RGBA',(990,500));h,w=arbre[2].shape[:2];o.paste(Image.fromarray(reduit(arbre[2],round(w*K),round(h*K))),(0,0));o.paste(Image.fromarray(reduit(lune[2],368,368)),(620,0));f=pieces(F)[0][2][:,::-1];o.paste(Image.fromarray(reduit(f,92,round(92*f.shape[0]/f.shape[1]))),(620,380));range_(o,'songes_arbre')
P=pieces(B);assert len(P)==23,len(P)
o=Image.new('RGBA',(528,192))
def pose(p,x,y,w,h):o.paste(Image.fromarray(reduit(p,w,h)),(x,y))
def raccord(t,ref,n=5,haut=False): # les bords rejoignent ceux d'une case de reference : plus de couture
    t=t.astype(float);r=ref.astype(float)
    for k in range(n):
        q=.5*(1-k/n)
        for a,b in((k,-1-k),(-1-k,k)):t[:,a]=t[:,a]*(1-q)+r[:,b]*q
        if haut:
            for a,b in((k,-1-k),(-1-k,k)):t[a]=t[a]*(1-q)+r[b]*q
    return t.clip(0,255).astype('uint8')
for l,(y0,y1) in enumerate(((50,250),(290,500),(530,720))):
    r=sorted((q for q in P if y0<=q[0]<y1),key=lambda q:q[1]);cases=[]
    r=[q for q in r if q[1]<1300]+[q for q in P if q[1]>1300 and y0<=q[0]<y1]
    for c,(_,_,p) in enumerate(r[:6]):
        m=5;q=p[(2 if c<3 else m):-m,m:-m].copy();q[...,3]=255;cases.append(reduit(q,48,48))
    for c in range(6):o.paste(Image.fromarray(raccord(cases[c],cases[0 if c<3 else 3],9 if l==1 else 5,c>2)),(c*48,l*48))
    p=r[6][2];pose(p,288,l*48,144,round(144*p.shape[0]/p.shape[1]))
reve,nuage=sorted((q for q in P if q[0]>740),key=lambda q:q[1]);p=reve[2];w=p.shape[1]//2;H=30
for c,q in enumerate((p[:,:w],np.concatenate((p[:,w:w+w//2],p[:,w//2:w]),1),p[:,w:w*2])):pose(q,c*48,144,48,H)
pose(nuage[2],144,144,144,48);range_(o,'songes_blocs')
