/* Les héros. Pour en ajouter un : une fiche ici, sa planche dans images/, et son nom dans EQUIPE.
   l : demi-largeur, h : hauteur (ce qui touche le décor)     mur : sait s'accrocher aux murs
   planche : cases de c × hc pixels sur 8 colonnes, pieds à la ligne "pied"
   anims : numéros des cases ; marche et course avancent selon la distance parcourue ("foulee", en pixels) */
const planche=src=>{const i=new Image();i.src=src;return i};
const HEROS={
 artificier:{nom:'Artificier',l:19,h:82,vitesse:310,saut:790,air:'sautFusee',attaque:'baton',tir:'fusee',
  image:planche('images/lutin.png'),c:184,hc:124,pied:120,foulee:{marche:62,course:112},
  anims:{idle:[0,1,2,3,4],marche:[5,6,7,8,9],course:[10,11,12,13,14],monte:[15],haut:[16],apex:[17],chute:[18],pose:[19],att:[20,21,22,22],tir:[24,23],mal:[25,26],ko:[27,28]}},
 ninja:{nom:'Biscuit ninja',provisoire:true,l:15,h:42,vitesse:350,saut:740,air:'doubleSaut',mur:true,attaque:'coup',tir:'shuriken',
  cases:NINJA,foulee:{marche:40,course:62},
  anims:{idle:[0,0,0,1],marche:[2,0,3,0],course:[2,0,3,0],monte:[4],haut:[4],apex:[4],chute:[5],pose:[1],att:[6,6,7],tir:[7,6],mal:[5],ko:[8],mur:[9]}}
};
const EQUIPE=['artificier','ninja'];
function choisitImage(p){ // quelle case montrer maintenant
  const A=p.def.anims,v=Math.abs(p.vx),boucle=(l,x)=>l[Math.floor(x)%l.length];
  if(p.mort)return p.mort>1.1?A.ko[0]:A.ko.at(-1);
  if(p.mal>0)return p.mal>.2?A.mal[0]:A.mal.at(-1);
  if(finT)return boucle(A.tir,temps*3);
  if(p.att>0){const k=1-p.att/ATTAQUES[p.def.attaque].duree;return A.att[Math.min(A.att.length-1,Math.floor(k*A.att.length))]}
  if(p.pose>0)return A.tir[0];
  if(p.accroche&&A.mur)return A.mur[0];
  if(!p.sol)return(p.vy<-420?A.monte:p.vy<-120?A.haut:p.vy<160?A.apex:A.chute)[0];
  if(p.land>0&&v<60)return A.pose[0];
  if(v>200)return boucle(A.course,p.phase/p.def.foulee.course*A.course.length);
  if(v>20)return boucle(A.marche,p.phase/p.def.foulee.marche*A.marche.length);
  return boucle(A.idle,temps*5)}
function dessineHeros(g,def,i){ // pieds en (0,0), tourné vers la droite
  if(def.cases){const c=def.cases[i];g.drawImage(c,-c.width*1.5,-c.height*3+3,c.width*3,c.height*3)}
  else if(def.image.complete)g.drawImage(def.image,(i%8)*def.c,(i>>3)*def.hc,def.c,def.hc,-def.c/2,-def.pied,def.c,def.hc)}
