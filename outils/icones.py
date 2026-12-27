"""Icônes de l'application, à partir de images/heros.png : le visage du lutin sur le ciel de l'écran titre.
Usage : python3 -I outils/icones.py (depuis la racine du dépôt)."""
from PIL import Image, ImageDraw
import math
h=Image.open('images/heros.png').convert('RGBA')
def icone(n,part,bas,nom):
    S=1024;im=Image.new('RGB',(S,S));d=ImageDraw.Draw(im)
    for y in range(S):
        t=y/S;a,b,c=(38,26,104),(142,70,190),(255,170,120)
        p,q,u=(a,b,t/.65) if t<.65 else (b,c,(t-.65)/.35)
        d.line((0,y,S,y),tuple(round(i+(j-i)*u) for i,j in zip(p,q)))
    for x,y,r in((150,170,26),(300,90,14),(880,560,20),(110,520,16),(900,120,18)):
        d.rectangle((x-r,y-4,x+r,y+4),'#fff4dc');d.rectangle((x-4,y-r,x+4,y+r),'#fff4dc')
    l=round(S*part);b=h.crop((0,0,375,bas));H=round(l*b.height/b.width);v=b.resize((l,H),Image.NEAREST)
    im.paste(v,((S-l)//2,S-H),v)
    im.resize((n,n),Image.LANCZOS).quantize(200).save('images/'+nom,optimize=True)
icone(512,1,330,'icone_512.png');icone(192,1,330,'icone_192.png');icone(180,1,330,'icone_apple.png');icone(512,.74,390,'icone_ronde.png')
