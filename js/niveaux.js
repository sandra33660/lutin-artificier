/* Les niveaux. Toutes les positions sont en cases (T pixels).
   sol : [de, à, ligne du dessus]     plat : plateformes traversables [de, à, ligne]
   creux : trous dans le sol [de, à, ligne haute, ligne basse]     fissures : [colonne, ligne]
   secrets : zones à découvrir [de, à, ligne haute, ligne basse]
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
 }
};
let N,map,etinc,caisses,ennemis,mobiles,W,H;
const solEn=x=>N.sol.find(s=>x>=s[0]&&x<=s[1])[2]; // ligne du sol dans une colonne
const at=(x,y)=>x<0||x>=W?1:y<0||y>=H?0:map[y][x]; // 0 vide, 1 sol, 2 plateforme, 3 mur fissuré
function solide(x,y){const c=at(Math.floor(x/T),Math.floor(y/T));return c==1||c==3}
function chargeNiveau(id){
  N=NIVEAUX[id];N.id=id;W=N.l;H=N.h;
  map=Array.from({length:H},()=>new Uint8Array(W));
  for(const[a,b,r]of N.sol)for(let x=a;x<=b;x++)for(let y=r;y<H;y++)map[y][x]=1;
  for(const[a,b,r]of N.plat)for(let x=a;x<=b;x++)map[r][x]=2;
  for(const[a,b,c,d]of N.creux)for(let x=a;x<=b;x++)for(let y=c;y<=d;y++)map[y][x]=0;
  for(const[x,y]of N.fissures)map[y][x]=3;
  const pos=[...N.etincelles];for(const[a,b,r]of N.plat)for(let x=a;x<=b;x++)pos.push([x,r-1]);
  etinc=pos.map(([x,y],n)=>({n,x:x*T+24,y:y*T+24}));
  caisses=N.caisses.map(([x,y])=>({x:x*T+24,y:y*T+24,t:0}));
  mobiles=N.mobiles.map(([x,y,w,c])=>({x:x*T,x0:x*T,y:y*T,w:w*T,c:c*T,dx:0}));
  ennemis=N.ennemis.map(([k,x],n)=>{const s=N.sol.find(s=>x>=s[0]&&x<=s[1]);return nouvelEnnemi(n,k,x*T+24,s)});
  libres=[];prepareRestauration();
}
