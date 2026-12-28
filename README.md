# BLOOM : Le lutin artificier

*Rends ses couleurs au monde.*

Jeu de plateforme 2D rétro : Bloom, un lutin artificier, rend ses couleurs à un monde devenu gris, à coups de feux d'artifice.

Sept royaumes, trente niveaux, six héros, jouable au clavier ou au doigt. La partie est sauvegardée sur l'appareil à chaque drapeau. Les cœurs suivent d'un niveau à l'autre ; plus aucun cœur, et le niveau recommence.

## Jouer

Ouvrir `index.html` dans un navigateur. Il n'y a rien à installer.

| Action | Touche |
|---|---|
| Courir | ← → |
| Sauter, puis encore une fois en l'air | Espace |
| Attaquer | X |
| Pouvoir | C |
| Choisir un héros | E, ou Maj pour le suivant |

## Fichiers

| Fichier | Rôle |
|---|---|
| `js/heros.js` | fiches des héros et choix des animations |
| `js/pouvoirs.js` | sauts spéciaux, attaques et tirs, réutilisables |
| `js/ennemis.js` | types d'ennemis et comportements |
| `js/niveaux.js` | plans des niveaux |
| `js/moteur.js` | règles et déplacement communs |
| `js/actions.js` | actions du joueur, indépendantes de l'appareil |
| `js/clavier.js`, `js/tactile.js` | traduisent touches et boutons en actions |
| `js/restauration.js` | couleurs rendues au monde, pourcentage, secrets |
| `js/glace.js` | eau, cascades et créatures gelées, stalactites |
| `js/dialogues.js` | petites conversations entre héros |
| `js/fiches.js` | textes des fiches de créatures |
| `js/refuge.js` | le refuge où vivent les créatures libérées |
| `js/rencontres.js` | libération du Biscuit ninja et du Bonhomme de neige, apprentissage de leurs pouvoirs |
| `js/refuge_vie.js` | bancs, jeux entre créatures, fête du refuge |
| `js/songes.js` | le royaume des Songes : plateformes de rêve, illusions, renard, cauchemar |
| `js/songes_dessins.js` | ses images : vraies planches ; étoiles et veilleuses dessinées par le code |
| `js/sables.js` | les Sables fleuris : cactus-ressorts, runes, dalles, oasis, Dino Cactus |
| `js/sables_cases.js` | fabriqué par `outils/decoupe_sables.py` : place de chaque objet dans son image |
| `js/dj.js` | la DJ des Échos, le temps musical (`rythme`) et la musique house des Mélodies |
| `js/pieges.js` | pièges de chaque royaume : geysers, sables mouvants, lianes, ondes… et leur conseil dans Pause |
| `js/equilibre.js` | réglages de la difficulté : vitesse des créatures par royaume, créatures et drapeaux par niveau, coup de pouce quand un niveau résiste |
| `sw.js`, `js/installer.js`, `manifest.webmanifest` | icône sur l'écran d'accueil et jeu sans Internet. Après avoir ajouté un fichier : `node outils/liste_hors_ligne.js` |
| `js/partie.js` | enregistrement en cours de route et en quittant, page « Ma partie » : code pour reprendre ailleurs |
| `js/epreuves.js` | les sept épreuves d’équipe : un petit niveau à plusieurs héros par royaume, construit salle par salle |
| `js/grands_cases.js` | cases de `images/grands.webp`, écrites par `outils/decoupe_grands.py` |
| `js/grands.js` | trois grands face-à-face : la Grande Horloge, le Grand Gâteau, le Cœur de cristal ; cœurs des arènes |
| `js/titre.js` | décor animé de l'écran titre |
| `js/passages.js` | pièces secrètes cachées jusqu’à leur découverte, indications écrites, indice du menu Pause |
| `js/coeurs.js` | cœurs à ramasser |
| `js/choix.js` | grille des héros |
| `js/mecanismes.js` | communs à tous les royaumes : torches et grilles, course contre la montre, vapeur, mortiers, ascenseurs, leviers, fausses parois, disques perdus |
| `js/etincelles.js` | le royaume des Étincelles, en trois niveaux |
| `js/royaumes.js` | les autres royaumes en plusieurs niveaux, et la reprise des anciennes sauvegardes |
| `js/melodies.js` | le royaume des Mélodies, en quatre niveaux : instruments, tambours, plateformes rythmiques, barrières sonores, Golem des Résonances |
| `js/melodies_cases.js` | fabriqué par `outils/decoupe_melodies.py` : place de chaque objet dans son image |
| `js/gardien.js` | le boss de la forêt, puis l'ami |
| `js/ecrans.js` | carte du monde, héros et améliorations, galerie |
| `js/intro.js` | cinématique d'introduction : cinq illustrations, textes, musique |
| `js/ecole.js` | l'entraînement avant le premier niveau, et l'ordre des départs |
| `js/berto.js` | Berto au refuge : son carnet, ses trois petits jeux, ses BD, les boutons « Sortir » et « S'asseoir / Se lever » |
| `js/vie.js` | fleurs, papillons, lucioles et oiseaux des zones restaurées |
| `js/musique.js` | musique de fond, qui s'enrichit avec les couleurs |
| `js/effets.js`, `js/rendu.js` | particules, affichage |
| `js/sauvegarde.js` | sauvegarde locale |
| `js/dessins.js`, `js/son.js` | images (découpées ou provisoires) et bruitages |
| `js/main.js` | écrans et boucle du jeu |
| `outils/decoupe_*.py` | fabriquent les images à partir des planches |
| `outils/explorateur.js` | joue un niveau tout seul et prouve qu’on peut le finir : `node outils/explorateur.js foret2 artificier,ninja` |
| `android/` | l'application Android : `cd android && gradle assembleDebug` (essai) ou `gradle bundleRelease` (Play Store). Elle recopie le jeu tel quel, sans Internet. |
| `outils/robot.js` | tests : parcours complet avec chaque héros, règles, sauvegarde |

Pour ajouter un héros, un ennemi ou un niveau, suivre le mode d'emploi en haut du fichier correspondant.

## À faire

- [x] Base modulaire, changement de héros, sauvegarde, course en boucle
- [x] Restauration en pourcentage, créatures libérées, musique évolutive, vraie planche du ninja
- [x] Niveau 2 : le royaume des confiseries (gelée qui rebondit, bonbons, macarons, guimauves)
- [x] Vue plus large, boutons tactiles discrets, fleurs et papillons
- [x] Bonhomme de neige, cavernes de cristal, combinaison glace + explosion
- [x] Le royaume des Étincelles, coffres dans les secrets
- [x] Carte du monde, héros et améliorations, galerie, pause
- [x] La forêt enchantée, son gardien corrompu, qui devient le quatrième héros
- [x] Vrais décors de la forêt, champignon marcheur et hérisson feuillu
- [x] Étape 5 : améliorations du Gardien, graines endormies, fête à 100 %, fiches des créatures, dialogues entre héros
- [x] Le refuge des lumières, version simple
- [x] Refuge plus vivant : bancs, jeux à deux, fête autour de la fontaine
- [x] Les héros se rencontrent au fil de l'aventure
- [x] Cinématique d'introduction
- [x] Bouton Jouer, entraînement pour débuter, royaume conseillé sur la carte
- [x] Berto au refuge : son carnet, cache-cache et pluie d'étincelles
- [x] Version itch.io
- [ ] Application Android (version d'essai prête), puis Google Play

## Droits

Dessins originaux, personnages et images © Sandra Brun, tous droits réservés.
