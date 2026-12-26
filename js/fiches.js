/* Les fiches des créatures, ouvertes depuis la galerie. Pour en ajouter une : la même clé que dans ENNEMIS. */
const FICHES_CREATURES={
 flamme:{caractere:'Vive, chaleureuse, incapable de tenir en place.',habitudes:'Sautille de lanterne en lanterne pour dire bonsoir.',anecdote:'Elle a peur du noir. C’est elle qui l’éclaire, mais ne le lui dis pas.'},
 scarabee:{caractere:'Ponctuel, sérieux, un peu bougon.',habitudes:'Se remonte tout seul chaque matin, puis roule en boule dans les descentes.',anecdote:'Sa clé n’ouvre aucune porte. Il les essaie toutes quand même.'},
 fusee:{caractere:'Rêveuse et tête en l’air.',habitudes:'Fait des boucles au-dessus des toits.',anecdote:'Elle envoie des cartes postales de la Lune. Elle n’y est jamais allée.'},
 automate:{caractere:'Poli, appliqué, très à cheval sur les règles.',habitudes:'S’accroupit, compte jusqu’à trois, puis bondit.',anecdote:'Il dit bonjour à tous les réverbères. Certains lui répondent.'},
 bombe:{caractere:'Émotive : elle éclate pour un rien.',habitudes:'Allume sa mèche dès qu’on s’approche, par timidité.',anecdote:'Libérée, elle n’explose plus qu’en bouquets de fleurs.'},
 lave:{caractere:'Calme, généreux, le cœur vraiment brûlant.',habitudes:'Marche lentement pour ne pas roussir la pelouse.',anecdote:'En hiver, tout le quartier vient se chauffer les mains contre lui.'},
 bonbon:{caractere:'Farceur, malin, collant.',habitudes:'Cache tout ce qui brille dans ses cachettes.',anecdote:'Il a déjà volé son propre emballage. Il le cherche encore.'},
 macaron:{caractere:'Joyeux, gourmand, curieux.',habitudes:'Virevolte autour des visiteurs dans les jardins sucrés.',anecdote:'Il rêve de voler plus haut que les oiseaux, mais il se fatigue vite.'},
 guimauve:{caractere:'Douce, moelleuse, très câline.',habitudes:'Organise des concours de rebond. Elle gagne toujours.',anecdote:'Quand elle s’assoit quelque part, elle garde la forme toute la journée.'},
 chauve:{caractere:'Discrète et élégante.',habitudes:'Se repère grâce aux reflets, au fond des grottes les plus lumineuses.',anecdote:'Elle dort la tête en bas pour admirer son reflet dans le lac.'},
 crabe:{caractere:'Pressé, puis plus du tout, puis pressé de nouveau.',habitudes:'Collectionne les glaçons aux formes bizarres.',anecdote:'Sa plus belle pièce a fondu un mardi. On évite d’en parler.'},
 golem:{caractere:'Impressionnant, mais doux comme la neige.',habitudes:'Protège les petites créatures du froid.',anecdote:'Il essaie de chuchoter. Ça déclenche quand même des avalanches.'},
 ronce:{caractere:'Grincheuse dehors, fleur bleue dedans.',habitudes:'Se hérisse dès qu’on s’approche trop.',anecdote:'Libérée, elle fleurit d’un coup. Elle prétend que c’est le pollen.'},
 papillon:{caractere:'Paisible et un peu mystérieux.',habitudes:'Danse la nuit dans les rayons de lune.',anecdote:'Les croissants sur ses ailes changent avec la lune. Personne ne sait lequel des deux copie l’autre.'},
 champignon:{caractere:'Curieux, serviable, toujours partant.',habitudes:'Se promène à petits pas et prête son chapeau comme tremplin.',anecdote:'Il soulève son chapeau pour saluer. Il y range aussi son goûter.'},
 herisson:{caractere:'Timide, tendre, très rapide quand il faut.',habitudes:'Trottine, puis détale au moindre craquement.',anecdote:'Une framboise a poussé sur son dos. Il la garde pour une grande occasion.'},
 mouton:{caractere:'Moelleux, placide, toujours à moitié endormi.',habitudes:'Se laisse rebondir dessus sans se réveiller tout à fait.',anecdote:'Pour s’endormir, il compte les gens. Il n’est jamais arrivé à trois.'},
 luciole:{caractere:'Attentionnée, discrète, un peu insomniaque.',habitudes:'Fait sa ronde chaque nuit et laisse toujours une lumière allumée.',anecdote:'Elle connaît tous les rêves par leur prénom. Elle ne répète rien.'},
 fantome:{caractere:'Très timide, encore plus gentil.',habitudes:'Suit les visiteurs de loin et se cache les yeux dès qu’on se retourne.',anecdote:'Il a essayé de faire « bouh » une fois. Il s’est fait peur tout seul.'},
 ombre:{caractere:'Il grogne, mais surtout parce qu’il a peur.',habitudes:'Libéré, il fait enfin la sieste. Avec une veilleuse, c’est non négociable.',anecdote:'On croyait qu’il donnait des cauchemars. En fait, il en faisait.'},
 fennec:{caractere:'Joueur, rapide, tout en oreilles.',habitudes:'Bondit de dune en dune et s’assoit pour faire semblant de rien.',anecdote:'Il entend une étincelle tomber à trois royaumes d’ici. Mais pas quand on l’appelle.'},
 gecko:{caractere:'Curieux et toujours collé à quelque chose.',habitudes:'Grimpe aux murs des ruines pour regarder le soleil se coucher deux fois.',anecdote:'Sa queue s’enroule quand il réfléchit. Elle est très souvent enroulée.'},
 epineux:{caractere:'Tendre, prudent, un peu piquant.',habitudes:'Se met en boule dès qu’il a peur, puis attend qu’on oublie.',anecdote:'Sa fleur s’ouvre quand on lui fait un compliment. Il fait comme si de rien n’était.'},
 solaire:{caractere:'Fier, lumineux, un brin théâtral.',habitudes:'Déploie ses ailes à midi pile, même quand personne ne regarde.',anecdote:'Il dit qu’il porte le soleil sur son dos. En vérité, c’est sa sieste qui le réchauffe.'},
 picoti:{caractere:'Bavard, matinal, un peu diva.',habitudes:'Chante et fait tinter sa clochette à chaque changement de note.',anecdote:'Il connaît une seule chanson. Il change juste les paroles.'},
 tambourine:{caractere:'Énergique, généreuse, jamais fatiguée.',habitudes:'Joue de son petit tambour, puis saute pile sur le temps.',anecdote:'Quand elle dort, son ventre continue de battre la mesure.'},
 vinylou:{caractere:'Tranquille, rêveur, un peu nostalgique.',habitudes:'Fait tourner sa coquille en rythme, et file quand le refrain arrive.',anecdote:'Il a une face A et une face B. La B, c’est quand il a faim.'},
 diapason:{caractere:'Tout doux, sensible, l’oreille absolue.',habitudes:'Danse en faisant vibrer ses antennes.',anecdote:'Il éternue toujours en la. Toujours.'}
};
PAGES.fiche={titre:'',html(){const k=bete,f=FICHES_CREATURES[k],id=ORDRE.find(id=>creaturesDe(id).includes(k));this.titre=NOMS_CREATURES[k];
  return`<div class="fiche"><figure><canvas data-bete="${k}" data-forme="corrompue" width="130" height="110"></canvas><figcaption>Corrompue</figcaption></figure><figure><button id="coucou" aria-label="Dire bonjour"><canvas data-bete="${k}" width="130" height="110"></canvas></button><figcaption>Libérée : touche-la !</figcaption></figure></div>
   <dl class="traits"><dt>Vient de</dt><dd>${NIVEAUX[id].nom}</dd><dt>Caractère</dt><dd>${f.caractere}</dd><dt>Habitudes</dt><dd>${f.habitudes}</dd><dt>On raconte que…</dt><dd>${f.anecdote}</dd></dl>`},
 apres(){$('coucou').onclick=e=>{const c=e.currentTarget;c.classList.remove('saute');void c.offsetWidth;c.classList.add('saute');[660,880,1100].forEach((f,i)=>bip(f,f*1.15,.12,'triangle',.08,i*.08))}}};
