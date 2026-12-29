/* L'entraînement : un petit chemin sans danger, avant le tout premier niveau. Un geste à la fois ; la suite n'arrive qu'une fois le geste réussi.
   On ne peut pas y perdre de cœur, et les fusées reviennent toutes seules. Obligatoire la première fois ; à revoir quand on veut avec « Revoir l'entraînement ». */
NIVEAUX.ecole={
 nom:'La première étincelle',ecole:true,musique:'village',theme:'etincelles',l:86,h:14,depart:5,fin:72,
 sol:[[0,13,11],[14,18,9],[19,27,11],[28,32,7],[33,85,11]],plafond:[[50,50,7]],fissures:[[50,8],[50,9],[50,10]],
 plat:[],creux:[],gelees:[],mobiles:[],caisses:[],drapeaux:[],secrets:[],
 ennemis:[['flamme',42]],etincelles:[[2,10],[57,10],[58,10],[59,10],[61,8],[62,8],[64,10],[65,10],[66,10]],
 decor:[['lampe',1],['panneau',7],['tonneau',9.5],['engrenage',21],['lampe',24.5],['banniere',30],['lampe',36],['fourneau',39],['torche',47.5],['lampe',54],['engrenage',60],['fusees',63.5],['lampe',68],['fourneau',77],['torche',81]],mots:[]};
// touches : action montrée (clavier, bouton tactile)     mur : colonne à ne pas dépasser avant d'avoir réussi
const GESTES=[
 {dit:'Va vers la droite',aide:'Garde la flèche appuyée : le lutin court.',touches:['droite'],ok:()=>h.x>9*T},
 {dit:'Ramasse l’étincelle, à gauche',aide:'Les étincelles servent à rendre tes héros plus forts.',touches:['gauche'],mur:12,ok:()=>pris.length>0},
 {dit:'Saute sur la marche',aide:'Avance et saute en même temps.',touches:['droite','sauter'],ok:()=>h.x>14*T&&h.sol&&h.y<=9*T+1||h.x>19.5*T},
 {dit:'Plus haut : saute deux fois !',aide:'Saute, puis saute encore pendant que tu es en l’air.',touches:['droite','sauter','sauter'],ok:()=>h.x>28*T&&h.sol&&h.y<=7*T+1||h.x>32.6*T},
 {dit:'Frappe la petite créature',aide:'Elle n’est pas méchante : elle a perdu sa lumière. Un coup de bâton la lui rend !',touches:['attaquer'],mur:48,ok:()=>!ennemis.length},
 {dit:'Rends ses couleurs à la fleur',aide:'Lance une fusée sur le mur fissuré : elle colore tout autour, et le mur éclate.',touches:['pouvoir'],ok:()=>map[9][50]!=3},
 {dit:'Va jusqu’au grand mortier, à droite',aide:'Ton but dans chaque royaume : y arriver en rendant le plus de couleurs possible. Ramasse aussi les étincelles !',touches:['droite'],but:true,ok:()=>finT>0}];
const FLEUR=48.4; // la grande fleur grise, au pied du mur : elle s'ouvre quand sa case retrouve ses couleurs
let ouverture=0;
function dessineFleurEcole(){if(!N.ecole)return;const ok=zones.some(z=>z.ok&&Math.floor(z.x/T)==48);ouverture=ok?Math.min(1,ouverture+(calme?1:.03)):0;caseVie(ROSE(5)[ok?2+Math.round(ouverture*3):2],FLEUR*T,11*T+2,1,2)}
const TOUCHE_DE={gauche:['←','bg'],droite:['→','bd'],sauter:['Espace','bs'],attaquer:['X','ba'],pouvoir:['C','bf']};
const BLOCAGE=60; // secondes sur un même geste avant de proposer de passer
let geste=0,bravo=0,depuis=0,geste_vu='';
function prepareEcole(){geste=bravo=depuis=0;if(N.ecole)for(const e of ennemis){e.a=41.5*T;e.b=43.5*T}}
const limiteEcole=L=>N.ecole&&GESTES[geste]?.mur?GESTES[geste].mur*T-L:Infinity;
function pasEcole(dt){if(h.fus<2)h.fus=fuseesMax();
  if(bravo>0){bravo-=dt;depuis=0;if(bravo<=0)geste++;return}
  depuis+=dt;
  if(GESTES[geste]?.ok()){if(geste==GESTES.length-1){geste++;return}bravo=1.1;[523,659,784].forEach((f,i)=>bip(f,f,.14,'triangle',.07,i*.08))}}
function animeEcole(){ // le panneau et les boutons à toucher ; ne redessine que si quelque chose a changé
  const vu=N.ecole&&etat=='jeu'&&!page&&GESTES[geste],tactile=document.body.classList.contains('touch'),aide=sauve.appris||depuis>BLOCAGE,k=vu?[geste,bravo>0,tactile,aide].join():'';if(k==geste_vu){if(vu)cadreEcole();return}geste_vu=k;
  $('ecole').hidden=!vu;document.querySelectorAll('.montre').forEach(b=>b.classList.remove('montre'));if(!vu)return;
  const b=$('ecole').querySelector('button');b.hidden=!aide;b.textContent=sauve.appris?'Quitter l’entraînement':'Je n’y arrive pas : passer';
  const image=a=>tactile?`<span class="touche">${($(TOUCHE_DE[a][1]).querySelector('.baton')||$(TOUCHE_DE[a][1]).querySelector('svg')).outerHTML}</span>`:`<kbd class="touche">${TOUCHE_DE[a][0]}</kbd>`;
  $('lecon').innerHTML=bravo>0?'<b class="bien">Bravo !</b>':`<b>${vu.dit}</b><div class="touches">${vu.touches.map(image).join('')}</div><p>${vu.aide}</p>`;
  $('pasapas').innerHTML=GESTES.map((_,i)=>`<i class="${i<geste||i==geste&&bravo>0?'fait':i==geste?'ici':''}"></i>`).join('');
  cadreEcole(true);
  if(bravo<=0){for(const a of vu.touches)$(TOUCHE_DE[a][1]).classList.add('montre');if(vu.but)$('monde').classList.add('montre')}}
/* Le carré ne doit jamais cacher le héros : selon la place au-dessus de sa tête, il se resserre (serre, puis mini),
   et s'il passe quand même derrière en sautant, le carré devient transparent. */
let serrage=0;
function cadreEcole(neuf){const c=$('ecole');if(c.hidden)return;if(neuf)serrage=0;const k=innerHeight/VH,tete=(h.y-h.def.h-cam.y)*k-10,x=(h.x-cam.x)*k,pose=()=>{c.classList.toggle('serre',serrage>0);c.classList.toggle('mini',serrage>1)};if(neuf)pose();
  let r=c.getBoundingClientRect();while(h.sol&&serrage<2&&r.bottom>tete){serrage++;pose();r=c.getBoundingClientRect()}
  c.classList.toggle('voile',r.bottom>tete+6&&x>r.left-20&&x<r.right+20)}
/* L'entraînement est obligatoire une fois, quel que soit le bouton touché, même si une partie est en cours (elle est gardée).
   ensuite : ce qu'on voulait faire en touchant le bouton ; on y va dès que l'entraînement est fini.
   Tous les départs passent par dabord : l'introduction, puis l'entraînement, puis le jeu. */
let ensuite=null;
function dabord(va){const suite=()=>{if(sauve.appris)va();else{ensuite=va;lance(null,'ecole')}};if(jamaisJoue())introduction(suite);else suite()}
function vaEnsuite(){const va=ensuite;ensuite=null;va()}
const demarre=id=>dabord(()=>lance(null,id));
const aFaire=()=>ORDRE.find(id=>ouvert(id)&&!sauve.niveaux[id]?.fini)||ORDRE.find(id=>ouvert(id)&&niveauxDe(id).some(k=>!sauve.niveaux[k]?.fini)); // d'abord les royaumes jamais finis, puis les niveaux ajoutés depuis
function commenceAventure(){if(repriseValide(sauve.partie)){dabord(()=>lance(sauve.partie));return}const id=aFaire();if(id)demarre(id);else dabord(()=>ouvre('carte',ecranTitre))}
function finEcole(){sauve.appris=true;enregistre();const neuf=!sauve.partie&&!Object.keys(sauve.niveaux).length;
  menu('Bravo !','Tu sais tout ce qu’il faut savoir. Les royaumes ont perdu leurs couleurs, et les créatures attendent leur lumière…',false);
  suivant=null;$('suite').hidden=false;$('suite').textContent=neuf?'Commencer l’aventure':'Continuer l’aventure';$('go').hidden=true}
// le bouton n'est là que pour revoir l'entraînement, ou si quelqu'un reste vraiment bloqué sur un geste
function quitteEcole(){sauve.appris=true;enregistre();if(ensuite)vaEnsuite();else{commence('village');ecranTitre()}}
$('ecole').querySelector('button').onclick=quitteEcole;
