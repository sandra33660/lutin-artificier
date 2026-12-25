/* Les niveaux. Toutes les positions sont en cases (T pixels).
   sol : [de, à, ligne du dessus]     plat : plateformes traversables [de, à, ligne]
   creux : trous dans le sol [de, à, ligne haute, ligne basse]     fissures : [colonne, ligne]
   secrets : zones à découvrir [de, à, ligne haute, ligne basse]
   gelees : gelée qui fait rebondir [de, à, ligne]     decor : [objet, colonne]     theme : habillage (rendu.js)
   ennemis : [type, colonne]     mobiles : [départ, ligne, largeur, course] */
const NIVEAUX={
 village:{
  nom:'Le village éteint',musique:'village',l:176,h:14,depart:3,fin:166,
  ciel:[[34,30,92],[232,112,122]],
  sol:[[0,22,11],[26,38,11],[39,46,9],[50,66,11],[75,95,10],[96,103,6],[104,120,10],[129,150,11],[151,175,10]],
  plat:[[12,15,8],[17,20,6],[29,32,8],[55,58,8],[60,63,6],[69,70,9],[72,73,8],[80,84,7],[108,111,7],[113,116,5],[134,137,8],[140,143,6]],
  creux:[[39,44,10,10],[97,101,8,9]],
  fissures:[[96,8],[96,9]],
  mobiles:[[122,9,3.5,3]],
  ennemis:[['goutte',14],['goutte',31],['goutte',43],['cloche',36],['goutte',56],['cloche',62],['eteignoir',64],['goutte',82],['cloche',87],['eteignoir',91],['goutte',107],['cloche',114],['eteignoir',117],['goutte',133],['goutte',138],['cloche',141],['eteignoir',147],['goutte',156]],
  caisses:[[8,10],[34,10],[57,7],[78,9],[93,9],[110,6],[131,10],[153,9]],
  drapeaux:[52,105,130],
  etincelles:[[5,10],[6,10],[7,10],[23.5,7],[24.5,7],[40,8],[41,8],[42,8],[41,10],[42,10],[43,10],[44,10],[47.5,7],[48.5,7],[76,9],[77,9],[98,9],[99,9],[100,9],[101,9],[97,5],[99,5],[101,5],[103,5],[122,7],[124,7],[126,7],[145,10],[146,10],[158,9],[159,9],[160,9]],
  secrets:[[39,44,10,10],[97,101,8,9]],
  mots:[[37.6,7.2,'Un petit trou... pour un petit héros ?'],[92.5,7.6,'Ce mur est fissuré.']]
 },
 confiseries:{
  nom:'Le royaume des confiseries',musique:'confiseries',theme:'confiseries',l:196,h:22,depart:3,fin:186,
  ciel:[[88,60,214],[250,170,140]],
  sol:[[0,24,17],[25,36,12],[40,52,14],[53,66,3],[67,84,14],[85,92,5],[93,104,14],[107,109,15],[112,114,14],[117,119,14],[124,136,12],[137,150,2],[151,170,12],[174,195,12]],
  plat:[[9,11,14],[14,17,12],[29,32,9],[44,46,11],[71,74,11],[77,80,9],[97,100,11],[127,129,9],[152,153,4],[155,157,6],[159,161,8],[163,166,9],[178,180,9]],
  gelees:[[21,22,16],[107,109,14],[112,114,13],[117,119,13],[133,134,11]],
  creux:[[53,66,13,13],[85,92,12,13],[144,150,11,11]],
  fissures:[[85,12],[85,13]],
  mobiles:[],
  ennemis:[['bonbon',13],['bonbon',19],['macaron',30],['guimauve',34],['bonbon',47],['macaron',50],['guimauve',72],['bonbon',78],['macaron',76],['bonbon',98],['guimauve',101],['macaron',113],['bonbon',129],['macaron',134],['guimauve',143],['bonbon',147],['macaron',156],['bonbon',160],['guimauve',166],['bonbon',181]],
  caisses:[[7,16],[31,8],[69,13],[81,13],[95,13],[125,11],[141,1],[168,11],[176,11]],
  drapeaux:[41,94,126,140],
  etincelles:[[5,16],[6,16],[21,13],[22,13],[21.5,11],[37.5,10],[38.5,10],[55,13],[57,13],[59,13],[61,13],[63,13],[65,13],[57,2],[59,2],[61,2],[63,2],[86,13],[88,13],[90,13],[92,13],[87,4],[90,4],[106,12],[110.5,10],[115.5,9],[121,9],[122,9],[136,9],[136,7],[136,5],[136,3],[145,11],[146,11],[147,11],[148,11],[172,9],[173,9]],
  secrets:[[54,65,1,2],[86,92,12,13],[144,149,11,11]],
  decor:[['sucette',1],['maison',8],['barriere',14.5],['sucette',28],['maison',44],['sucette',51],['barriere',70],['sucette',76],['sapin',82],['sucette',96],['barriere',99.5],['maison',130],['sucette',127],['sucette',142],['barriere',146],['maison',158],['sucette',164],['sucette',178],['maison',183]],
  mots:[[21.5,9.4,'Garde Sauter appuyé sur la gelée !'],[48.5,9.2,'Trop petit pour un lutin...'],[81,8,'Encore un mur fissuré.'],[131.5,6.4,'Un ninja, ça grimpe aux murs.']]
 }
};
const ORDRE=['village','confiseries'];
let N,map,seg,etinc,caisses,ennemis,mobiles,W,H;
const solEn=x=>N.sol.find(s=>x>=s[0]&&x<=s[1])[2]; // ligne du sol dans une colonne
const at=(x,y)=>x<0||x>=W?1:y<0||y>=H?0:map[y][x]; // 0 vide, 1 sol, 2 plateforme, 3 mur fissuré, 4 gelée
function solide(x,y){const c=at(Math.floor(x/T),Math.floor(y/T));return c==1||c>2}
function chargeNiveau(id){
  N=NIVEAUX[id];N.id=id;W=N.l;H=N.h;
  map=Array.from({length:H},()=>new Uint8Array(W));seg=new Uint8Array(W);N.sol.forEach(([a,b],i)=>seg.fill(i,a,b+1));
  for(const[a,b,r]of N.sol)for(let x=a;x<=b;x++)for(let y=r;y<H;y++)map[y][x]=1;
  for(const[a,b,r]of N.plat)for(let x=a;x<=b;x++)map[r][x]=2;
  for(const[a,b,c,d]of N.creux)for(let x=a;x<=b;x++)for(let y=c;y<=d;y++)map[y][x]=0;
  for(const[x,y]of N.fissures)map[y][x]=3;
  for(const[a,b,r]of N.gelees||[])for(let x=a;x<=b;x++)map[r][x]=4;
  const pos=[...N.etincelles];for(const[a,b,r]of N.plat)for(let x=a;x<=b;x++)pos.push([x,r-1]);
  etinc=pos.map(([x,y],n)=>({n,x:x*T+24,y:y*T+24}));
  caisses=N.caisses.map(([x,y])=>({x:x*T+24,y:y*T+24,t:0}));
  mobiles=N.mobiles.map(([x,y,w,c])=>({x:x*T,x0:x*T,y:y*T,w:w*T,c:c*T,dx:0}));
  ennemis=N.ennemis.map(([k,x],n)=>{const s=N.sol.find(s=>x>=s[0]&&x<=s[1]);return nouvelEnnemi(n,k,x*T+24,s)});
  libres=[];prepareRestauration();
}
