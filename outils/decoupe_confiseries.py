# depuis la racine du depot : python3 outils/decoupe_confiseries.py ennemis.png blocs.png objets.png paysage.png
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
def lit(f):return np.array(Image.open(f).convert('RGBA'))
def morceaux(a,seuil,mini):
    m=a[...,3]>=seuil;lab,_=N.label(m)
    o=[]
    for i,s in enumerate(N.find_objects(lab),1):
        k=lab[s]==i
        if k.sum()>=mini:
            p=a[s].copy();p[...,3]=np.where(k,255,0);o.append((s[1].start,s[0].start,p))
    return o
def reduit(p,w,h):
    q=np.array(Image.fromarray(p).resize((w,h),Image.LANCZOS));q[...,3]=np.where(q[...,3]>110,255,0);return Image.fromarray(q)
# --- ennemis : 3 lignes de 7 poses (marche x4, touche, libere x2), cases de 100 x 90, pieds a la ligne 86
# lignes 0 a 2 : en couleurs ; lignes 3 a 5 : corrompus
P=morceaux(lit(sys.argv[1]),215,6000);assert len(P)==21,len(P)
P.sort(key=lambda p:(p[1]//310,p[0]))
at=Image.new('RGBA',(700,540));E=[.44,.44,.5]
for k,(x,y,p) in enumerate(P):
    l,c=divmod(k,7);h,w=p.shape[:2];q=reduit(p,round(w*E[l]),round(h*E[l]))
    for corrompu in (0,1):
        r=q
        if corrompu:
            b=np.array(q).astype(float);g=(b[...,0]*.3+b[...,1]*.6+b[...,2]*.1)/255
            for j,(d,f) in enumerate(((46,190),(26,150),(74,225))):b[...,j]=b[...,j]*.22+(d+(f-d)*g)*.78
            r=Image.fromarray(b.astype('uint8'))
        at.alpha_composite(r,(c*100+50-r.width//2,(l+3*corrompu)*90+86-r.height))
at.save('images/confiseries_ennemis.png',optimize=True)
# --- blocs de 48 : 3 sols, 3 sous-sols, plateforme (gauche, milieu, droite), fissure, gelee
B=lit(sys.argv[2])
def coupe(x0,y0,x1,y1,w=48,h=48):
    q=B[y0:y1,x0:x1].copy();return Image.fromarray(q).resize((w,h),Image.LANCZOS).convert('RGBA')
sols=[coupe(x+9,110,x+249,329) for x in (120,428,735)]
bas=np.mean([np.array(s)[34:,:,:3].reshape(-1,3).mean(0) for s in sols],0)
sous=[]
for x,y,x1,y1 in((160,455,300,600),(230,450,365,585),(445,462,480+110,600)):
    q=np.array(coupe(x,y,x1,y1)).astype(float);q[...,:3]=np.clip(q[...,:3]*(bas/q[...,:3].reshape(-1,3).mean(0))*.82,0,255);q[...,:3]=q[...,:3]*.5+q[...,:3].reshape(-1,3).mean(0)*.46;sous.append(Image.fromarray(q.astype('uint8')))
bl=Image.new('RGBA',(48*11,48))
for i,t in enumerate(sols+sous):t.putalpha(255);bl.paste(t,(i*48,0))
M=morceaux(B,215,8000);M.sort(key=lambda p:p[1]);pl=[p for _,_,p in M if p.shape[1]>300][0]
bl.paste(reduit(pl,144,30),(6*48,0))
G=sorted([p for p in M if p[1]>600 and p[0]>900],key=lambda p:p[0]);assert len(G)==2
for i,(_,_,p) in enumerate(G):bl.paste(reduit(p,48,48),((9+i)*48,0))
bl.save('images/confiseries_blocs.png',optimize=True)
# --- objets, posés sur le sol
O=morceaux(lit(sys.argv[3]),250,9000);print([(x,y,p.shape[:2]) for x,y,p in O])
haut=[p for p in O if p[1]<400];basr=[p for p in O if p[1]>=400];haut.sort(key=lambda p:p[0]);basr.sort(key=lambda p:p[0])
noms=dict(zip(['sucette','sapin','maison','barriere','etincelle','coeur','drapeau','caisse'],haut+basr))
H=dict(sucette=120,sapin=170,maison=215,barriere=92,etincelle=38,coeur=30,drapeau=112,caisse=64)
x=0;ob=Image.new('RGBA',(1100,216));fiche={}
for n,(_,_,p) in noms.items():
    h=H[n];w=round(p.shape[1]*h/p.shape[0]);ob.paste(reduit(p,w,h),(x,0));fiche[n]=[x,w,h];x+=w+4
g=ob.crop((fiche['drapeau'][0],0,fiche['drapeau'][0]+fiche['drapeau'][1],H['drapeau']));v=np.array(g);l=(v[...,:3]@[.3,.6,.1]*.6+40);v[...,:3]=l[...,None]*[1,.95,1.12];ob.paste(Image.fromarray(v),(x,0));fiche['drapeauEteint']=[x,g.width,112];x+=g.width
ob.crop((0,0,x,216)).save('images/objets.png',optimize=True);print(fiche)
# --- paysage : ciel, montagnes, collines. Le damier gris et blanc de la planche est du faux transparent : on l'efface.
F=lit(sys.argv[4])
def couche(y0,y1,brume=0):
    q=F[y0:y1].copy();c=q[...,:3].astype(int)
    faux=(c.max(2)-c.min(2)<=9)&(c.min(2)>=230)
    lab,n=N.label(faux);t=N.sum(faux,lab,range(1,n+1));haut=set(np.unique(lab[:12]))-{0}
    ote=np.isin(lab,[i+1 for i in range(n) if t[i]>150 or i+1 in haut])
    ote|=N.binary_dilation(ote,iterations=2)&(c.min(2)>=205) # lisere clair
    ote[:4]=True;q[...,3]=np.where(ote,0,255)
    lab,n=N.label(~ote);t=N.sum(~ote,lab,range(1,n+1));q[np.isin(lab,[i+1 for i in range(n) if t[i]<400]),3]=0
    if brume>.2: # le raccord des collines coupe une sucette : on le cache derriere l'arbre rose et sa butte
        from PIL import ImageDraw
        m=Image.new('L',(q.shape[1],887));d=ImageDraw.Draw(m)
        d.rectangle((612,640,806,765),fill=1);d.polygon([(690,760),(735,760),(738,845),(672,845)],fill=1);d.polygon([(580,887),(610,860),(650,843),(720,838),(800,845),(850,862),(875,887)],fill=1)
        m=np.array(m)[y0:y1]*(q[...,3]>0);dec=lambda a:np.roll(a,-728,axis=1);v=dec(m)>0;q[v]=dec(q)[v];c=q[...,:3].astype(int)
    q[...,:3]=c*(1-brume)+np.array([214,150,226])*brume
    return q
def fondu(q,n=90): # raccord : le bord droit se fond dans le bord gauche
    r=q[:,:-n].astype(float);k=np.linspace(0,1,n)[None,:,None];r[:,:n]=q[:,-n:]*(1-k)+q[:,:n]*k;return r.astype('uint8')
def range_(q,f):Image.fromarray(q).quantize(200,method=Image.FASTOCTREE,dither=0).save(f,optimize=True)
range_(fondu(F[0:281]),'images/confiseries_ciel.png')
range_(couche(284,543,.12),'images/confiseries_montagnes.png')
range_(couche(546,887,.28),'images/confiseries_collines.png')
