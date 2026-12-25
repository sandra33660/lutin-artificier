# Le lutin artificier

Jeu de plateforme 2D rétro : un lutin artificier rend ses couleurs à un monde devenu gris, à coups de feux d'artifice.

Prototype : un niveau, jouable au clavier ou au doigt.

## Jouer

Ouvrir `index.html` dans un navigateur. Il n'y a rien à installer.

| Action | Touche |
|---|---|
| Courir | ← → |
| Sauter | Espace |
| Saut-fusée | Espace une 2e fois en l'air (utilise une fusée) |
| Coup de bâton | X |
| Tirer une fusée | C |

## Fichiers

- `index.html` : tout le jeu (niveau, règles, dessins des décors et ennemis, sons)
- `lutin.png` : les animations du lutin, cases de 184 × 124
- `heros.png` : le grand lutin de l'écran titre
- `outils/decoupe.py` : fabrique les deux images à partir des planches d'origine (Python, Pillow, NumPy, SciPy)
- `outils/robot.js` : termine le niveau tout seul, invincible, pour vérifier qu'il reste faisable (Node, Playwright)

## À faire

- [ ] Course plus fluide
- [ ] Ennemis et décors au niveau du lutin
- [ ] Musique
- [ ] 2e niveau et boss (éteignoir géant)
- [ ] Version itch.io, puis Android
