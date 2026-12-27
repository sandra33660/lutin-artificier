/* Les héros. Pour en ajouter un : une fiche ici, sa planche dans images/, et son nom dans EQUIPE.
   l : demi-largeur, h : hauteur (ce qui touche le décor)     mur : sait s'accrocher aux murs
   planche : cases de c × hc pixels sur 8 colonnes, pieds à la ligne "pied"
   anims : numéros des cases ; marche et course avancent selon la distance parcourue ("foulee", en pixels) */
const planche=src=>{const i=new Image();i.src=src;return i};
const HEROS={
 artificier:{nom:'Artificier',l:19,h:82,vitesse:310,saut:790,air:'sautFusee',attaque:'baton',tir:'fusee',
  image:planche('images/lutin.png'),c:184,hc:124,pied:120,foulee:{marche:62,course:112},
  anims:{idle:[0,1,2,3,4],marche:[5,6,7,8,9],course:[10,11,12,13,14],monte:[15],haut:[16],apex:[17],chute:[18],pose:[19],att:[20,21,22,22],tir:[24,23],mal:[25,26],ko:[27,28],assis:[18]}},
 ninja:{nom:'Biscuit ninja',l:15,h:42,vitesse:350,saut:740,air:'doubleSaut',mur:true,attaque:'coup',tir:'shuriken',
  image:planche('images/ninja.png'),c:100,hc:75,pied:72,foulee:{marche:56,course:104},
  anims:{idle:[0,0,0,0,0,0,1,1,1,2],marche:[5,9,7,9],course:[4,5,9,7,8],monte:[12],haut:[13],apex:[13],chute:[13],pose:[14],att:[16,17,17,18],tir:[20,19],mal:[24,25],ko:[26,27],assis:[14],mur:[22,23]}},
 neige:{nom:'Bonhomme de neige',l:23,h:82,vitesse:262,saut:760,air:'pilon',attaque:'poing',tir:'souffle',crampons:true, // crampons : ne glisse pas
  image:planche('images/neige.png'),c:150,hc:110,pied:106,foulee:{marche:80,course:132},
  anims:{idle:[0,0,0,1,1,1,2],marche:[8,10,9,7],course:[5,3,8,10,7],monte:[12],haut:[13],apex:[13],chute:[13],pose:[14],att:[16,17,17,18],tir:[20,19],mal:[22,23],ko:[24,25],assis:[23],pilon:[11]}}
};
HEROS.gardien={nom:'Gardien',l:23,h:82,vitesse:275,saut:760,air:'plane',attaque:'feuilles',tir:'racines',crampons:true, // rejoint l'équipe une fois libéré
  image:planche('images/gardien.png'),c:270,hc:140,pied:134,foulee:{marche:84,course:140},
  anims:{idle:[0,0,1,1,2,2,3],marche:[4,5,6,7,8],course:[4,5,6,7,8],monte:[10],haut:[11],apex:[11],chute:[12],pose:[14],att:[19,20,21,22],tir:[25],mal:[15,16],ko:[17,18],assis:[13]}};
const TOUS=['artificier','ninja','neige','gardien','renard','dj'],EQUIPE=['artificier']; // le lutin part seul ; les autres se rencontrent (rencontres.js)
function rejoint(q='gardien'){if(!EQUIPE.includes(q))EQUIPE.push(q);EQUIPE.sort((a,b)=>TOUS.indexOf(a)-TOUS.indexOf(b));document.body.classList.toggle('seul',EQUIPE.length<2)}
{ // qui est déjà là ? Les anciennes sauvegardes n'ont pas de liste : on regarde jusqu'où la partie est allée
  const p=sauve.partie||{},fini=id=>!!sauve.niveaux?.[id]?.fini,achat=n=>Array.isArray(sauve.ameliorations)&&sauve.ameliorations.includes(n),loin=sauve.gardien||fini('foret')||p.id=='foret';
  if(sauve.heros.includes('ninja')||loin||fini('confiseries')||fini('cavernes')||achat('acier')||p.id=='cavernes'||p.id=='confiseries'&&p.cp>49)rejoint('ninja');
  if(sauve.heros.includes('neige')||loin||fini('cavernes')||achat('givre')||p.id=='cavernes'&&p.cp>20)rejoint('neige');
  if(sauve.gardien)rejoint();for(const q of['renard','dj'])if(sauve.heros.includes(q))rejoint(q);document.body.classList.toggle('seul',EQUIPE.length<2);
  if(TOUS.includes(p.qui)&&!EQUIPE.includes(p.qui))p.qui='artificier'} // la partie en cours est gardée, avec le lutin
function choisitImage(p){ // quelle case montrer maintenant
  const A=p.def.anims,v=Math.abs(p.vx),boucle=(l,x)=>l[Math.floor(x)%l.length];
  if(p.mort)return p.mort>1.1?A.ko[0]:A.ko.at(-1);
  if(p.mal>0)return p.mal>.2?A.mal[0]:A.mal.at(-1);
  if(finT)return boucle(A.tir,temps*3);
  if(p.assis)return A.assis[0];
  if(p.att>0){const k=1-p.att/ATTAQUES[p.def.attaque].duree;return A.att[Math.min(A.att.length-1,Math.floor(k*A.att.length))]}
  if(p.pose>0)return A.tir[0];
  if(p.accroche&&A.mur)return boucle(A.mur,Math.abs(p.y)/30);
  if(p.pilon&&!p.sol)return A.pilon[0];
  if(!p.sol&&A.bond&&!p.air)return A.bond[p.vy<0?0:1];
  if(!p.sol)return(p.vy<-420?A.monte:p.vy<-120?A.haut:p.vy<160?A.apex:A.chute)[0];
  if(p.land>0&&v<60)return A.pose[0];
  if(v>200)return boucle(A.course,p.phase/p.def.foulee.course*A.course.length);
  if(v>20)return boucle(A.marche,p.phase/p.def.foulee.marche*A.marche.length);
  return boucle(A.idle,p.qui=='dj'?rythme*2:temps*5)}
function dessineHeros(g,def,i){ // pieds en (0,0), tourné vers la droite
  if(def.image.complete)g.drawImage(def.image,(i%8)*def.c,(i>>3)*def.hc,def.c,def.hc,-def.c/2,-def.pied,def.c,def.hc)}
