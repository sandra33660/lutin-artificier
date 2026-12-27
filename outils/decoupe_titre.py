"""Prépare le logo et les deux écrans titre : python3 outils/decoupe_titre.py paysage.png portrait.png logo.png"""
import sys
from PIL import Image
p,v,l=[Image.open(a) for a in sys.argv[1:4]]
p.convert('RGB').save('images/titre_paysage.webp',quality=84,method=6)
v.convert('RGB').save('images/titre_portrait.webp',quality=84,method=6)
l=l.convert('RGBA');l=l.crop(l.getchannel('A').point(lambda a:255 if a>60 else 0).getbbox());l=l.resize((1000,round(1000*l.height/l.width)),Image.LANCZOS)
a=l.getchannel('A').point(lambda a:0 if a<70 else 255 if a>190 else round((a-70)*255/120));l.putalpha(a)  # retire le léger halo du détourage
l.save('images/logo.webp',quality=90,method=6)
print(l.size)
