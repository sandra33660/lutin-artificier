/* Les niveaux. Toutes les positions sont en cases (T pixels).
   sol : [de, à, ligne du dessus]     plat : plateformes traversables [de, à, ligne]
   creux : trous dans le sol [de, à, ligne haute, ligne basse]     fissures : [colonne, ligne]
   secrets : zones à découvrir [de, à, ligne haute, ligne basse]
     avec 'graine' en 5e : graine endormie, que seules les racines du Gardien réveillent
   gelees : gelée qui fait rebondir [de, à, ligne]     decor : [objet, colonne]     theme : habillage (rendu.js)
   plafond : roche au-dessus [de, à, dernière ligne]     glissant : sols de glace [de, à]     (voir aussi glace.js)
   eau : bassins [de, à, surface, fond]     cascades : [colonne, de, à]     stalactites : [colonne, ligne du dessus]
   ennemis : [type, colonne]     mobiles : [départ, ligne, largeur, course] */
const NIVEAUX={
 village:{
  nom:'Le royaume des Étincelles',musique:'village',theme:'etincelles',l:176,h:14,depart:3,fin:166,
  sol:[[0,22,11],[26,38,11],[39,46,9],[50,66,11],[75,95,10],[96,103,6],[104,120,10],[129,150,11],[151,175,10]],
  plat:[[12,15,8],[17,20,6],[29,32,8],[55,58,8],[60,63,6],[69,70,9],[72,73,8],[80,84,7],[108,111,7],[113,116,5],[134,137,8],[140,143,6],[87,90,3]],
  gelees:[[85,85,9]],
  creux:[[39,44,10,10],[97,101,8,9]],
  fissures:[[96,8],[96,9]],
  mobiles:[[122,9,3.5,3]],
  ennemis:[['flamme',14],['scarabee',31],['flamme',43],['fusee',36],['bombe',56],['fusee',62],['automate',64],['scarabee',82],['fusee',87],['automate',91],['bombe',107],['fusee',114],['automate',117],['flamme',133],['scarabee',138],['fusee',141],['lave',147],['bombe',156]],
  caisses:[[8,10],[34,10],[57,7],[78,9],[93,9],[110,6],[131,10],[153,9]],
  drapeaux:[52,105,130],
  etincelles:[[5,10],[6,10],[7,10],[23.5,7],[24.5,7],[40,8],[41,8],[42,8],[41,10],[42,10],[43,10],[44,10],[47.5,7],[48.5,7],[76,9],[77,9],[98,9],[99,9],[100,9],[101,9],[97,5],[99,5],[101,5],[103,5],[122,7],[124,7],[126,7],[145,10],[146,10],[158,9],[159,9],[160,9]],
  secrets:[[39,44,10,10],[97,101,8,9],[87,90,1,2],[88,88,9,9,'graine']],
  decor:[['lampe',1],['panneau',4.5],['tonneau',9],['fusees',10.4],['lampe',18],['engrenage',21],['banniere',27],['fourneau',29.5],['lampe',34.5],['torche',45.6],['corde',51.5],['chaudiere',54],['lampe',59],['engrenage',61.5],['wagon',63.5],['banniere',76],['torche',79],['fourneau',82],['lampe',90.5],['torche',97],['torche',102],['engrenage',106],['lampe',109],['tonneau',112],['tonneau',113.4],['manche',118],['panneau',130.5],['chaudiere',134],['lampe',137],['fourneau',142],['engrenage',145],['banniere',149],['corde',152],['lampe',155],['fusees',158.5],['engrenage',161],['torche',164],['lampe',171.5],['fourneau',174]],
  mots:[[37.6,7.2,'Un petit trou... pour un petit héros ?'],[92.5,7.6,'Ce mur est fissuré.'],[82,5,'Ce ressort va très haut...'],[89,8.3,'Zzz...']]
 },
 confiseries:{
  nom:'Le royaume des confiseries',musique:'confiseries',theme:'confiseries',l:196,h:22,depart:3,fin:186,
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
  secrets:[[54,65,1,2],[86,92,12,13],[144,149,11,11],[155,155,11,11,'graine']],
  decor:[['sucette',1],['maison',8],['barriere',14.5],['sucette',28],['maison',44],['sucette',51],['barriere',70],['sucette',76],['sapin',82],['sucette',96],['barriere',99.5],['maison',130],['sucette',127],['sucette',142],['barriere',146],['maison',158],['sucette',164],['sucette',178],['maison',183]],
  mots:[[21.5,9.4,'Garde Sauter appuyé sur la gelée !'],[48.5,9.2,'Trop petit pour un lutin...'],[81,8,'Encore un mur fissuré.'],[131.5,6.4,'Un ninja, ça grimpe aux murs.'],[156,10.3,'Zzz...']]
 },
 cavernes:{
  nom:'Les cavernes de cristal',musique:'cavernes',theme:'cavernes',l:200,h:20,depart:3,fin:189,
  sol:[[0,22,15],[23,30,18],[31,48,15],[49,60,13],[61,72,7],[73,84,12],[85,102,17],[103,118,12],[119,130,5],[131,146,12],[150,163,10],[164,176,5],[177,199,12]],
  plafond:[[0,48,4],[49,58,2],[59,80,0],[81,114,3],[115,130,0],[131,146,2],[147,163,1],[164,176,0],[177,199,3]],
  plat:[[14,17,12],[36,39,12],[54,57,9],[76,79,9],[110,114,8],[136,139,9],[153,156,7],[181,184,9]],
  creux:[[119,130,11,11],[122,126,9,11],[164,172,8,9]],
  fissures:[],mobiles:[],
  glissant:[[61,72],[131,146]],
  eau:[[23,30,15,17],[85,102,12,16]],
  cascades:[[44,5,14],[164,8,9]],
  stalactites:[[13,5],[52,3],[56,3],[82,4],[91,4],[96,4],[106,4],[133,3],[138,3],[143,3],[152,2],[158,2],[180,4]],
  ennemis:[['crabe',11],['crabe',18],['chauve',35],['crabe',38],['chauve',55],['crabe',52],['golem',67],['chauve',80],['crabe',78],['chauve',90],['chauve',98],['crabe',109],['golem',114],['crabe',135],['golem',141],['chauve',137],['chauve',154],['golem',158],['crabe',183]],
  caisses:[[8,14],[34,14],[42,14],[51,12],[75,11],[107,11],[133,11],[151,9],[161,9],[179,11]],
  drapeaux:[33,75,104,151,178],
  etincelles:[[5,14],[6,14],[7,14],[24.5,12],[26.5,12],[28.5,12],[46,14],[47,14],[60,11],[60,9],[63,6],[65,6],[69,6],[87,10],[90,10],[93,10],[96,10],[99,10],[120,11],[123,9],[124,9],[125,9],[128,11],[121,4],[125,4],[129,4],[133,11],[137,11],[144,11],[147,9],[148,9],[166,9],[168,9],[169,9],[170,9],[171,9],[166,4],[170,4],[174,4]],
  secrets:[[122,126,9,11],[165,172,8,9],[120,129,3,4],[156,156,9,9,'graine']],
  decor:[['cristalBleu',1],['arche',9],['champignon',16],['lanterne',21],['cristalViolet',32],['champignon',40],['lanterne',47],['cristalBleu',50],['champignon',59],['cristalViolet',64],['cristalBleu',71],['lanterne',83],['champignon',74],['lanterne',103],['cristalViolet',108],['champignon',116],['cristalBleu',121],['champignon',127],['cristalBleu',132],['cristalViolet',145],['champignon',153],['lanterne',162],['cristalBleu',168],['cristalViolet',175],['arche',184],['champignon',193],['cristalBleu',196]],
  mots:[[20,10,'Le souffle du bonhomme de neige gèle l\u2019eau.'],[41,8.6,'Gèle la cascade, puis fais-la éclater !'],[57.5,6.2,'Une créature gelée fait une bonne marche.'],[83,8,'La glace finit par fondre...'],[160,6.4,'Et derrière cette cascade ?'],[157,8.3,'Zzz...']]
 },
 foret:{ // boss : [colonne du gardien, première et dernière colonne de la clairière]
  nom:'La forêt enchantée',musique:'foret',theme:'foret',l:78,h:14,depart:3,fin:68,boss:[55,41,60],
  sol:[[0,14,11],[18,26,10],[30,34,9],[35,77,11]],
  plat:[[15,16,9],[20,22,4],[27,28,7],[44,46,8],[55,57,8]],
  creux:[[31,34,10,10]],fissures:[],mobiles:[],
  ennemis:[['ronce',9],['papillon',13],['ronce',22],['papillon',25],['ronce',33],['papillon',36],['champignon',12],['herisson',20]],
  caisses:[[7,10],[24,9],[42,10],[59,10]],
  drapeaux:[38],
  etincelles:[[5,10],[6,10],[11,10],[12,10],[19,9],[20,9],[25,9],[31,8],[32,8],[32,10],[33,10],[36,10],[64,10],[65,10],[66,10]],
  secrets:[[20,22,2,3],[31,33,10,10]],
  decor:[['archeBois',1.5],['lanterneBois',5.5],['champiBleu',8],['tronc',11.5],['buisson',14],['archePierre',19.5],['buisson',22],['lanterneBois',24.5],['champiBleu',31],['souche',33.5],['lanterneBois',36],['archeBois',61.5],['champiBleu',64],['buisson',66],['tronc',73.5],['lanterneBois',76]],
  mots:[[7.5,7.6,'Les ronces se hérissent : frappe-les, ne saute pas dessus.'],[13.5,5.8,'Saute sur un champignon : quel ressort !'],[36.5,7.6,'Quelqu\u2019un gronde dans la clairière...']]
 }
};
// Le refuge n'est pas un royaume à restaurer : il n'est pas dans ORDRE. "paisible" coupe le voile, la fin et les combats ; le reste est dans refuge.js. place : colonnes pavées
NIVEAUX.refuge={
 nom:'Le refuge des lumières',musique:'refuge',theme:'refuge',paisible:true,l:260,h:14,depart:75,place:[62,99],
 sol:[[0,259,11]],plat:[],creux:[],fissures:[],mobiles:[],ennemis:[],caisses:[],drapeaux:[],etincelles:[],secrets:[],
 decor:[['porte',3.5],['enseigne',8],['atelier',13],['alambic',19.2],['nid',25],['auvent',31],['lampadaire',34.2],
  ['enseigne',37],['painEpices',42],['sucettes',47.8],['kiosque',52.5],['guimauves',58],
  ['tableau',64],['podium',70],['banc',75],['banc',88.5],
  ['enseigne',101],['grotte',106],['bassin',112.5],['archeCristal',118.5],['couchette',124],['lampadaire',127],
  ['enseigne',130],['arbreMaison',135.5],['champiMaison',142],['terrier',147],['tonnelle',152.3],['lampadaire',156],
  ['enseigne',159],['champiBleu',163],['lanterneBois',175.5],['lanterneBois',187.6],['archePierre',191],['enseigne',195],['cactusGrand',199.3],['lanterneSable',202],['palmier',205.5],['rocherSable',210],['mare',213.4],['cactusFleur',207.8],['palmier',223.5],['enseigne',224.6],['trompettes',227.6],['champisMusique',233.6],['harpe',247.4],['cleSol',252.2],['porte',256]],
 mots:[[3.9,6.6,'La carte'],[256.4,6.6,'La carte']]
};
const ORDRE=['village','confiseries','cavernes','foret','songes','sables','melodies']; // les trois derniers sont décrits dans songes.js, sables.js et melodies.js
/* Un royaume est un seul niveau, ou plusieurs : NIVEAUX.x={nom,niveaux:[clés]}, et chaque niveau porte royaume:'x'.
   sauve.niveaux garde chaque niveau, et le royaume entier : moyenne des niveaux, fini quand son dernier niveau l'est. */
const niveauxDe=id=>NIVEAUX[id].niveaux||[id],royaumeDe=id=>NIVEAUX[id].royaume||id;
const niveauOuvert=(id,l=niveauxDe(royaumeDe(id)),i=l.indexOf(id))=>i<1||!!sauve.niveaux[id]||!!sauve.niveaux[l[i-1]]?.fini;
const entree=id=>{const l=niveauxDe(id);return l.find(k=>!sauve.niveaux[k]?.fini)||l.find(k=>(sauve.niveaux[k]?.restauration||0)<100)||l[0]}; // par où commencer un royaume
function majRoyaume(id){const r=royaumeDe(id);if(r==id)return;const l=niveauxDe(r).map(k=>sauve.niveaux[k]),som=f=>l.reduce((s,n)=>s+(n?f(n)||0:0),0);
  sauve.niveaux[r]={fini:!!l.at(-1)?.fini||!!sauve.niveaux[r]?.fini,meilleur:som(n=>n.meilleur),restauration:Math.floor(som(n=>n.restauration)/l.length),reste:l.every(Boolean)?{secrets:som(n=>n.reste?.secrets),etincelles:som(n=>n.reste?.etincelles),creatures:som(n=>n.reste?.creatures),couleurs:l.some(n=>n.reste?.couleurs),pour:l.flatMap(n=>n.reste?.pour||[])}:null}}
let N,map,seg,etinc,caisses,ennemis,mobiles,W,H;
const solEn=x=>N.sol.find(s=>x>=s[0]&&x<=s[1])[2]; // ligne du sol dans une colonne
const at=(x,y)=>x<0||x>=W?1:y<0&&(N.plafond||N.barrieres||N.grilles)?+(map[0][x]==1):y<0||y>=H?0:map[y][x]; // 0 vide, 1 sol, 2 plateforme, 3 mur fissuré, 4 gelée ; 5 à 8 : glace.js
function solide(x,y){const c=at(Math.floor(x/T),Math.floor(y/T));return c==1||c>2&&c<7}
function chargeNiveau(id){id=niveauxDe(id)[0];
  N=NIVEAUX[id];N.id=id;W=N.l;H=N.h;
  map=Array.from({length:H},()=>new Uint8Array(W));seg=new Uint8Array(W);N.sol.forEach(([a,b],i)=>seg.fill(i,a,b+1));
  for(const[a,b,r]of N.sol)for(let x=a;x<=b;x++)for(let y=r;y<H;y++)map[y][x]=1;
  for(const[a,b,r]of N.plafond||[])for(let x=a;x<=b;x++)for(let y=0;y<=r;y++)if(r)map[y][x]=1;
  for(const[a,b,r]of N.plat)for(let x=a;x<=b;x++)map[r][x]=2;
  for(const[a,b,c,d]of N.creux)for(let x=a;x<=b;x++)for(let y=c;y<=d;y++)map[y][x]=0;
  for(const[x,y]of N.fissures)map[y][x]=3;
  for(const[a,b,r]of N.gelees||[])for(let x=a;x<=b;x++)map[r][x]=4;
  const pos=[...N.etincelles];for(const[a,b,r]of N.plat)for(let x=a;x<=b;x++)pos.push([x,r-1]);
  etinc=pos.map(([x,y],n)=>({n,x:x*T+24,y:y*T+24}));
  caisses=N.caisses.map(([x,y])=>({x:x*T+24,y:y*T+24,t:0}));
  mobiles=N.mobiles.map(([x,y,w,c])=>({x:x*T,x0:x*T,y:y*T,w:w*T,c:c*T,dx:0}));
  ennemis=N.ennemis.map(([k,x],n)=>{const s=N.sol.find(s=>x>=s[0]&&x<=s[1]);return nouvelEnnemi(n,k,x*T+24,s)});
  prepareGlace();if(N.ressorts)for(const x of N.ressorts)map[solEn(x)-2].fill(2,x,x+2);libres=[];prepareRestauration();prepareMachines();prepareBoss();prepareRencontre();prepareSonges();prepareSables();prepareMelodies();prepareMecas();prepareGrand();preparePieges();prepareEpreuve();if(N.paisible)prepareRefuge();
}
