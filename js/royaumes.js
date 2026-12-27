/* Les royaumes en plusieurs niveaux : confiseries, cavernes, forêt, songes et sables.
   L'ancien niveau unique de chaque royaume garde sa place : premier niveau s'il présente un héros, dernier s'il contient le grand face-à-face.
   Difficulté : elle monte et redescend ; un niveau exigeant est suivi d'un niveau plus doux.
   Pas de drapeau au milieu d'une course contre la montre : après une chute, on repart de son début.
   cree(royaume, clé, nom, largeur, hauteur, fin, {...}) : mêmes listes que niveaux.js et mecanismes.js, avec trois raccourcis
     lignes   [de, à, ligne] : une rangée d'étincelles       caisses  colonne seule : posée au sol       decor  rempli tout seul avec DECORS */
const DECORS={confiseries:['sucette','barriere','maison','sucette','sapin'],cavernes:['cristalBleu','champignon','lanterne','cristalViolet','arche'],foret:['lanterneBois','champiBleu','buisson','tronc','souche','archeBois'],songes:['champiBleu','lanterneBois','buisson','tronc','archePierre'],sables:['cactusGrand','palmier','cactusFleur','colonneSable','rocherSable','lanterneSable']};
function cree(royaume,cle,nom,l,h,fin,d){
  const n=NIVEAUX[cle]={royaume,theme:royaume,musique:royaume,depart:3,nom,l,h,fin,plat:[],creux:[],gelees:[],fissures:[],mobiles:[],caisses:[],etincelles:[],secrets:[],mots:[],ennemis:[],drapeaux:[],...d};
  const sol=x=>n.sol.find(s=>x>=s[0]&&x<=s[1]);
  n.caisses=n.caisses.map(c=>Array.isArray(c)?c:[c,sol(c)[2]-1]);for(const[a,b,y]of n.lignes||[])for(let x=a;x<=b;x++)n.etincelles.push([x,y]);
  const pris=[...n.drapeaux.flatMap(x=>[x,x+1]),...n.caisses.map(c=>c[0]),...['torches','leviers','jets','canons'].flatMap(k=>(n[k]||[]).map(o=>o[0])),...(n.gelees||[]).flatMap(g=>[g[0],g[1]]),...(n.ressorts||[]).flatMap(x=>[x,x+1]),...(n.figues||[]),...(n.portes||[]).flatMap(p=>[p[0],...(p[3].dalles||[p[3].rune])]),...(n.oasis||[]).map(o=>o[0]),...n.secrets.flatMap(s=>s[4]?[s[0]]:[]),...(n.grilles||[]).map(g=>g[0]),...(n.trappes||[]).flatMap(t=>[t[0],t[1]])];
  n.decor=[];const G=n.grand;const D=DECORS[royaume];for(let x=1,i=0;x<l-3;x++){const s=sol(x),large=D[i%D.length]=='arche'||D[i%D.length].startsWith('arche')||D[i%D.length]=='maison'?3:2;if(!s||x-s[0]<large-1&&x>2||s[1]-x<large-1||x>fin&&x<fin+5||G&&Math.abs(x-G[1])<8||pris.some(p=>Math.abs(p-x)<large))continue;n.decor.push([D[i++%D.length],x]);x+=7+i%3*2}
}
/* un royaume : ses niveaux dans l'ordre ; l'ancien niveau unique y prend la clé "ancien" */
function range(royaume,nom,cles,ancien){const v=NIVEAUX[royaume];if(v&&!v.niveaux){v.royaume=royaume;NIVEAUX[ancien[0]]=v;v.nom=ancien[1]}
  NIVEAUX[royaume]={nom,ancien:ancien[0],niveaux:cles,get secrets(){return cles.flatMap(k=>NIVEAUX[k].secrets)},get ennemis(){return cles.flatMap(k=>NIVEAUX[k].ennemis)}};
  for(const l of[DIALOGUES,RENCONTRES])for(const k in l)if(l[k].id==royaume)l[k].id=ancien[0]}

/* ---------- Les Confiseries : facile. Le sucre qui rebondit, le soda qui jaillit. ---------- */
cree('confiseries','confiseries2','La Fabrique de caramel',160,18,151,{
 sol:[[0,18,14],[19,21,16],[22,34,14],[35,44,10],[45,62,14],[66,78,12],[79,90,7],[91,97,14],[98,104,9],[105,114,14],[115,122,12],[123,134,8],[135,159,13]],
 plat:[[10,12,11],[26,28,11],[38,40,7],[55,57,9],[70,72,9],[83,85,4],[118,120,9],[127,129,5],[141,143,10]],
 gelees:[[19,21,15],[32,33,13],[121,122,11]],creux:[[84,90,12,13],[98,99,13,13],[100,102,11,13],[103,104,13,13]],
 torches:[[56,9,'a'],[101,14,'b']],grilles:[[61,0,13,'a'],[113,0,13,'b']],jets:[[52,7.5,0],[77,5.6,3.6]],illusions:[['mur',89,90,12,13]],
 ennemis:[['bonbon',8],['guimauve',15],['macaron',29],['bonbon',41],['bonbon',55],['macaron',70],['guimauve',73],['bonbon',85],['bonbon',95],['macaron',101],['guimauve',110],['bonbon',118],['macaron',128],['guimauve',131],['bonbon',146]],
 caisses:[6,30,48,69,82,93,106,126,139],drapeaux:[24,36,47,67,80,92,107,124,137],
 lignes:[[4,6,13],[19,21,12],[63,65,10],[86,88,6],[93,95,13],[136,137,10]],etincelles:[[32.5,10],[52,10],[52,8],[77,9],[77,7],[121.5,8]],
 secrets:[[127,129,3,4],[84,86,12,13,null,'renard'],[83,85,2,3]],
 mots:[[52,4.6,'Du soda sous pression ! Saute dans le jet.'],[101,7.4,'Une torche, tout au fond d’un petit trou…'],[93.5,11.2,'Ce mur en chocolat brille un peu trop.']]});
cree('confiseries','confiseries3','Les Geysers de soda',165,20,156,{
 sol:[[0,16,15],[17,24,11],[25,40,15],[44,45,16],[50,58,13],[59,66,8],[76,92,14],[93,100,9],[101,118,15],[128,138,13],[139,164,15]],
 plat:[[8,10,12],[29,31,8],[34,36,11],[53,55,10],[62,64,5],[85,87,11],[106,108,12],[132,134,10],[145,147,12]],
 gelees:[[57,58,12]],creux:[[19,24,14,14]],torches:[[81,14,'a'],[86,11,'a'],[97,9,'a']],grilles:[[113,0,14,'a']],minutes:{a:20},
 jets:[[15,9.5,0],[44,10,3.6],[91,7.6,0]],canons:[[116,720,-1400]],ascenseurs:[[69.5,3,13,8,6]],
 ennemis:[['bonbon',11],['macaron',21],['guimauve',31],['bonbon',35],['macaron',54],['bonbon',64],['macaron',80],['guimauve',85],['bonbon',98],['macaron',105],['guimauve',109],['bonbon',133],['bonbon',150],['macaron',147]],
 caisses:[6,28,51,65,78,95,104,130,142],drapeaux:[18,38,51,61,77,129,141],
 lignes:[[4,6,14],[119,120,8],[122,124,5],[126,127,8],[152,154,14]],etincelles:[[15,12],[15,10],[42,13],[47,12],[48,12],[69,7],[71,9],[73,11],[91,11],[91,8]],
 secrets:[[29,31,6,7],[19,21,14,14,null,'ninja'],[62,64,3,4],[145,145,13,14,'echo']],
 mots:[[44,7.4,'Le geyser dort, puis il jaillit. Attends-le.'],[88,5.6,'Trois sucreries à rallumer avant qu’elles refroidissent !'],[26.5,11.6,'Un tunnel à la taille d’un biscuit.']]});
cree('confiseries','confiseries4','Le Grand Gâteau',166,30,158,{grand:['gateau',140,128,151],
 sol:[[0,16,26],[17,28,22],[29,42,14],[43,50,9],[51,60,3],[61,72,9],[73,84,15],[85,98,20],[99,165,24]],
 plat:[[8,10,23],[32,34,11],[37,39,8],[65,67,6],[77,79,12],[90,92,17],[106,108,21],[112,114,18],[118,120,21]],
 gelees:[[15,16,25],[134,135,23],[145,146,23]],creux:[[43,48,13,13],[67,72,13,14]],illusions:[],facades:[[71,72,13,14]],
 leviers:[[20,22,0]],trappes:[[24,25,20,0,0],[22,23,19,0,1],[26,27,17,0,1]],jets:[[41,7,3.4]],ascenseurs:[[46.6,3,8.6,2.6,6]],
 torches:[[56,3,'a'],[66,9,'a'],[80,15,'a'],[92,20,'a']],grilles:[[103,0,23,'a']],minutes:{a:26},
 ennemis:[['bonbon',10],['guimauve',12],['macaron',21],['bonbon',34],['guimauve',38],['macaron',56],['bonbon',68],['macaron',77],['guimauve',81],['bonbon',94],['macaron',109],['guimauve',114],['bonbon',122]],
 caisses:[6,19,33,44,53,63,75,87,101,117,130,150],drapeaux:[18,30,52,105,126],
 lignes:[[4,6,25],[57,59,2],[69,70,7],[82,83,13],[96,97,18],[124,127,23]],etincelles:[[15.5,21],[41,11],[41,8]],
 secrets:[[37,39,6,7],[43,45,13,13,null,'ninja'],[67,69,13,14],[112,114,16,17]],
 mots:[[20,18.2,'Un levier sucré.'],[47,5.6,'Tout en haut, la cerise !'],[57,-.4,'Et maintenant… en bas, et vite !'],[74.6,11.2,'Le glaçage sonne creux.']]});
range('confiseries','Le royaume des confiseries',['confiseries1','confiseries2','confiseries3','confiseries4'],['confiseries1','La Route sucrée']);

/* ---------- Les Cavernes : exploration. L'eau gèle, les murs cachent des passages. ---------- */
cree('cavernes','cavernes2','Le Lac aux lueurs',178,20,170,{
 plafond:[[0,44,2],[45,84,0],[85,118,0],[119,177,2]],
 sol:[[0,15,14],[16,29,17],[30,44,14],[45,52,10],[53,70,14],[71,84,17],[85,97,12],[98,121,17],[122,130,10],[131,145,17],[146,177,13]],
 eau:[[16,29,14,16],[71,84,14,16],[131,145,13,16]],plat:[[22,23,12],[36,38,11],[56,58,11],[76,79,12],[86,87,10],[89,89,8],[86,87,6],[90,94,4],[108,109,9],[121,121,13],[137,139,11],[152,154,10]],
 torches:[[37,11,'a'],[48,10,'a'],[57,11,'a']],grilles:[[66,0,13,'a']],glissant:[[122,130]],
 stalactites:[[10,3],[34,3],[41,3],[124,3],[128,3],[150,3],[158,3]],
 ennemis:[['crabe',10],['chauve',22],['crabe',40],['golem',62],['chauve',77],['crabe',95],['chauve',104],['golem',110],['crabe',127],['chauve',138],['crabe',153],['golem',160]],
 caisses:[6,34,54,88,103,125,149],drapeaux:[13,31,46,68,91,100,123,147],
 lignes:[[4,6,13],[18,20,12],[25,27,12],[73,75,12],[80,82,12],[112,114,16],[133,135,11],[141,143,11],[163,166,12]],
 secrets:[[108,109,7,8,null,'gardien'],[152,154,8,9],[90,92,2,3]],
 mots:[[22,9.4,'Un souffle bien placé, et le lac devient un pont.'],[48,6.6,'Trois cristaux ouvrent la grille.'],[98,7,'Si seulement on pouvait planer jusque là-bas…']]});
cree('cavernes','cavernes3','Les Galeries jumelles',160,24,151,{
 plafond:[[0,48,3],[49,90,2],[91,159,4]],
 sol:[[0,22,18],[23,34,12],[35,48,18],[49,60,12],[61,75,18],[76,90,10],[91,94,18],[95,106,21],[107,110,18],[111,120,14],[121,159,18]],
 eau:[[95,106,18,20]],cascades:[[44,4,17]],creux:[[23,34,17,17],[27,30,15,16],[111,117,17,17]],illusions:[['mur',113,113,17,17]],
 plat:[[17,18,16],[20,21,14],[27,29,9],[53,55,9],[65,67,15],[82,84,7],[100,101,16],[114,116,11],[128,130,15],[134,136,12]],
 leviers:[[40,18,0]],trappes:[[46,46,16,0,1],[47,48,14,0,1],[36,37,15,0,0]],torches:[[52,12,'a'],[66,15,'a'],[72,18,'a']],minutes:{a:18},jets:[[74,8,0,0,'a']],
 stalactites:[[13,4],[38,4],[57,3],[126,5],[133,5],[141,5]],
 ennemis:[['crabe',11],['golem',15],['crabe',31],['chauve',41],['crabe',57],['golem',69],['chauve',83],['crabe',86],['chauve',101],['crabe',117],['golem',132],['chauve',138],['crabe',143]],
 caisses:[6,25,38,51,63,78,92,113,125],drapeaux:[20,36,50,62,79,92,112,123],
 lignes:[[4,6,17],[31,33,11],[57,59,11],[87,89,9],[97,98,16],[103,104,16],[137,139,17],[145,148,17]],etincelles:[[74,14],[74,11],[74,9]],
 secrets:[[27,29,15,17,null,'ninja'],[114,116,17,17,null,'renard'],[134,136,10,11]],
 mots:[[25,8.2,'Deux chemins : par-dessus… ou par-dessous ?'],[41,12.6,'Une cascade, un levier. Dans quel ordre ?'],[70,13.6,'Si les trois s’allument, le souffle remonte.'],[108.4,14.4,'Un courant d’air, tout au ras du sol.']]});
cree('cavernes','cavernes4','Le Cœur de cristal',202,24,193,{grand:['coeurCristal',176,165,187],
 plafond:[[0,54,3],[55,94,1],[95,201,4]],
 sol:[[0,14,19],[15,26,15],[27,40,22],[41,54,19],[55,66,11],[67,82,19],[83,94,11],[99,112,19],[113,126,13],[127,201,19]],
 eau:[[27,40,18,21]],glissant:[[55,66],[127,146],[170,182]],plat:[[19,21,12],[33,34,16],[45,47,16],[58,60,8],[74,76,15],[87,89,8],[103,105,16],[117,119,10],[135,137,16],[139,141,13],[168,170,16],[182,184,16]],
 creux:[[121,126,17,18]],facades:[[125,126,17,18]],ascenseurs:[[51.8,3,18.5,11,6],[79.8,3,18.5,11,6]],jets:[[111,11,3.4]],
 torches:[[61,11,'a'],[75,15,'a'],[87,11,'a']],grilles:[[92,0,10,'a']],minutes:{a:24},
 stalactites:[[8,4],[18,4],[24,4],[44,4],[71,2],[101,5],[107,5],[118,5],[132,5],[138,5],[144,5],[152,5]],
 ennemis:[['crabe',9],['golem',23],['chauve',33],['crabe',46],['golem',62],['chauve',74],['crabe',72],['chauve',89],['golem',105],['crabe',122],['chauve',136],['golem',148],['crabe',155]],
 caisses:[6,18,43,57,69,85,101,115,130,167,185],drapeaux:[16,42,56,100,114,129,162],
 lignes:[[4,6,18],[30,31,16],[36,38,16],[63,65,10],[70,72,18],[96,97,10],[106,108,18],[156,159,18]],etincelles:[[111,16],[111,13]],
 secrets:[[139,141,11,12],[121,123,17,18],[87,89,6,7],[143,143,17,18,'echo']],
 mots:[[58,5.6,'Le cœur de la montagne bat encore.'],[97,8.4,'Un petit saut… au-dessus du noir.'],[130,14.4,'La paroi d’à côté est toute fine.']]});
range('cavernes','Les cavernes de cristal',['cavernes1','cavernes2','cavernes3','cavernes4'],['cavernes1','Le Lac gelé']);

/* ---------- La Forêt : intermédiaire. Elle commence tout doucement. ---------- */
cree('foret','foret1','L’Orée endormie',152,15,143,{
 sol:[[0,20,12],[24,38,12],[39,50,9],[54,70,12],[71,80,7],[81,100,12],[104,116,10],[117,151,12]],
 plat:[[10,12,9],[28,30,9],[43,45,6],[59,61,9],[66,68,9],[75,77,4],[88,90,9],[101,103,10],[109,111,7],[124,126,9],[131,133,6]],
 creux:[[74,80,10,11]],facades:[[79,80,10,11]],torches:[[34,12,'a']],grilles:[[47,0,8,'a']],
 ennemis:[['ronce',9],['champignon',15],['papillon',29],['herisson',29],['champignon',60],['ronce',64],['papillon',76],['herisson',88],['champignon',94],['papillon',110],['ronce',113],['herisson',128],['champignon',136]],
 caisses:[6,26,41,56,73,86,107,121],drapeaux:[25,40,55,72,83,105,118],
 lignes:[[4,6,11],[21,23,9],[51,53,8],[78,79,6],[84,86,11],[137,140,11]],
 secrets:[[75,77,2,3],[74,76,10,11],[131,133,4,5]],
 mots:[[34,7.6,'Une lanterne endormie, une barrière fermée…'],[82.6,8,'Des feuilles trop bien rangées.']]});
cree('foret','foret2','La Cloche oubliée',160,18,151,{
 sol:[[0,18,14],[19,30,10],[31,44,14],[49,60,12],[61,70,6],[71,88,14],[89,100,9],[101,116,14],[120,132,12],[133,159,14]],
 plat:[[8,10,11],[15,17,12],[23,25,7],[36,38,11],[46,47,12],[56,58,9],[64,66,3],[76,78,11],[93,95,6],[106,108,11],[112,114,8],[125,127,9],[140,142,11]],
 creux:[[89,94,13,13]],torches:[[37,11,'a'],[80,14,'b'],[94,6,'b'],[107,11,'b']],grilles:[[43,0,13,'a'],[111,0,13,'b']],minutes:{b:18},
 leviers:[[51,12,0]],trappes:[[54,54,10,0,0],[59,60,8,0,1],[57,57,6,0,1]],ascenseurs:[[85.6,3,13.6,8.6,5.6]],
 ennemis:[['herisson',9],['papillon',24],['ronce',27],['champignon',40],['ronce',57],['papillon',66],['herisson',77],['champignon',83],['papillon',95],['ronce',98],['herisson',105],['papillon',126],['champignon',129],['ronce',146]],
 caisses:[6,21,33,50,63,73,91,103,122,136],drapeaux:[20,32,62,72,121,134],
 lignes:[[4,6,13],[27,29,9],[67,69,5],[84,86,12],[117,119,10],[147,149,13]],
 secrets:[[64,66,1,2],[89,91,13,13,null,'ninja'],[140,140,12,13,'echo']],
 mots:[[52.6,8,'Ce levier fait bouger les branches.'],[88,5.4,'Trois lanternes, et le temps d’une chanson.'],[138,8.4,'On dit qu’une cloche dormait ici…']]});
cree('foret','foret3','Les Racines creuses',164,20,155,{
 sol:[[0,18,13],[19,40,9],[41,54,17],[55,72,11],[73,86,17],[90,104,13],[105,120,8],[121,163,16]],
 plat:[[13,15,11],[24,26,6],[33,35,6],[45,47,14],[50,52,12],[60,62,8],[66,68,5],[77,79,14],[82,84,12],[87,89,14],[95,97,10],[101,103,10],[110,112,5],[128,130,13],[134,136,10]],
 creux:[[19,40,12,12],[27,32,11,12],[55,60,15,16],[62,72,15,16],[105,112,11,12]],facades:[[55,57,15,16]],illusions:[['mur',105,106,11,12]],fissures:[[61,15],[61,16]],
 torches:[[29,13,'a'],[33.5,6,'a']],grilles:[[38,0,8,'a']],
 ennemis:[['ronce',10],['papillon',26],['herisson',30],['champignon',49],['ronce',64],['papillon',61],['herisson',80],['champignon',95],['ronce',100],['papillon',111],['herisson',116],['ronce',132],['champignon',140],['papillon',137],['herisson',148]],
 caisses:[6,22,44,57,75,92,107,125],drapeaux:[21,42,56,74,91,106,123],
 lignes:[[4,6,12],[22,24,12],[35,37,12],[64,69,16],[87,89,12],[117,119,7],[143,146,15]],
 secrets:[[66,68,3,4],[63,65,15,16],[109,111,11,12,null,'renard'],[27,28,11,12,null,'ninja']],
 mots:[[17.6,9.2,'Une lanterne brille sous les racines…'],[53,13.4,'Il y a un vide, derrière ces racines.'],[103,9,'Le bois, ici, a l’air de rêver.']]});
cree('foret','foret4','Les Passerelles de la canopée',166,22,157,{
 sol:[[0,14,18],[15,24,13],[30,38,13],[39,46,8],[60,70,10],[76,82,14],[83,92,6],[104,114,12],[115,124,7],[136,165,16]],
 plat:[[11,13,16],[18,20,10],[26,28,13],[33,35,10],[48,50,8],[52,54,10],[56,58,10],[64,66,7],[72,74,12],[86,88,3],[95,97,9],[99,101,11],[108,110,9],[128,129,11],[132,133,13],[142,144,13],[148,150,10]],
 torches:[[41,8,'a'],[65,7,'a'],[80,14,'a']],jets:[[82,4.6,0,0,'a'],[113,5.6,3.6]],ascenseurs:[[125,3,13,7,6]],
 ennemis:[['papillon',20],['ronce',21],['papillon',34],['champignon',36],['herisson',43],['papillon',65],['ronce',68],['papillon',87],['herisson',90],['papillon',109],['champignon',111],['ronce',121],['herisson',145],['papillon',148],['champignon',152]],
 caisses:[6,17,32,61,78,85,106,118,140],drapeaux:[16,31,40,62,77,84,105,116,138],
 lignes:[[4,6,17],[21,23,12],[43,45,7],[67,69,9],[89,91,5],[153,155,15]],etincelles:[[82,11],[82,8],[113,9],[113,7]],
 secrets:[[86,88,1,2],[95,97,7,8],[148,150,8,9]],
 mots:[[25,9.4,'Ne regarde pas en bas.'],[79.6,9.6,'Trois lanternes réveillent le vent.'],[126,4,'Tout doucement…']]});
range('foret','La forêt enchantée',['foret1','foret2','foret3','foret4','foret5'],['foret5','La Clairière du Gardien']);

/* ---------- Les Songes : observer, réfléchir. secteur : 0 sous-bois, 1 nuages, 2 rêve sombre ---------- */
cree('songes','songes1','Le Pré des nuages',150,18,141,{secteur:0,
 sol:[[0,16,12],[24,36,12],[37,46,8],[52,64,12],[74,86,12],[87,96,7],[97,112,12],[120,149,12]],
 reves:[[18,19,11],[21,22,10],[48,50,8],[66,67,11],[69,70,9],[72,72,11],[114,115,11],[117,118,10]],gelees:[[84,85,11],[35,36,11]],
 plat:[[9,11,9],[28,30,9],[56,58,9],[78,80,9],[91,93,4],[103,105,9],[107,109,6],[126,128,9],[132,134,6]],
 torches:[[43,8,'a'],[57,9,'a']],grilles:[[62,0,11,'a']],
 ennemis:[['mouton',10],['luciole',29],['mouton',31],['mouton',56],['fantome',59],['luciole',79],['mouton',92],['luciole',104],['mouton',108],['fantome',129],['mouton',134]],
 caisses:[6,26,39,54,76,89,100,123],drapeaux:[25,38,53,75,88,98,121],
 lignes:[[4,6,11],[18,19,10],[21,22,9],[48,50,7],[114,115,10],[136,138,11]],etincelles:[[69.5,7],[84.5,8]],
 secrets:[[91,93,2,3],[132,134,4,5],[107,109,4,5]],
 mots:[[13.6,8.4,'Ici, les plateformes rêvent. Réveille-les !'],[43,4.6,'Deux veilleuses pour une barrière.']]});
cree('songes','songes2','Les Escaliers du ciel',164,24,155,{secteur:1,
 sol:[[0,14,19],[15,26,14],[32,42,14],[43,52,8],[60,72,13],[73,82,6],[92,104,17],[105,114,11],[122,132,11],[133,163,18]],
 reves:[[28,29,13],[54,55,9],[57,58,11],[84,85,8],[87,88,11],[116,117,10],[119,120,9]],
 plat:[[8,10,16],[19,21,11],[36,38,11],[47,49,5],[64,66,10],[76,78,3],[96,98,14],[109,111,8],[126,128,8],[139,141,15],[145,147,12]],
 leviers:[[36,14,0],[95,17,1]],trappes:[[39,39,12,0,0],[40,41,11,0,1],[37,37,8,0,1],[99,100,14,1,0],[101,102,14,1,1],[103,104,12,1,1]],
 jets:[[13,12.6,0]],ascenseurs:[[69.5,3,12.6,6,6]],illusions:[['chemin',148,150,9,9],['chemin',144,146,6,6],['chemin',140,142,3,3]],
 ennemis:[['mouton',9],['luciole',22],['mouton',23],['luciole',48],['fantome',67],['mouton',65],['luciole',78],['fantome',98],['mouton',101],['luciole',112],['mouton',128],['fantome',142],['mouton',147]],
 caisses:[6,17,33,45,62,75,94,107,124,137],drapeaux:[16,34,44,61,74,93,106,123,135],
 lignes:[[4,6,18],[23,25,13],[50,51,7],[80,81,5],[116,117,9],[119,120,8],[129,131,10]],etincelles:[[13,16],[13,14]],
 secrets:[[76,78,1,2],[140,142,1,2,null,'renard'],[47,49,3,4]],
 mots:[[36,8.8,'Le levier déplace les nuages.'],[143,13.8,'Tu ne trouves pas que ça scintille, là-haut ?']]});
cree('songes','songes3','La Chambre aux veilleuses',160,18,151,{secteur:2,plafond:[[0,32,3],[33,64,1],[65,120,3],[121,159,2]],
 sol:[[0,20,13],[21,32,9],[33,50,13],[54,66,11],[67,84,15],[85,96,9],[97,116,13],[120,130,11],[131,159,13]],
 plat:[[17,19,11],[25,27,7],[38,40,10],[44,46,7],[58,60,8],[71,73,12],[77,79,10],[90,91,6],[102,104,10],[108,110,8],[125,127,8],[138,140,10]],
 creux:[[21,27,12,12],[91,96,11,12],[60,66,14,14]],facades:[[95,96,11,12]],
 torches:[[16,13,'a'],[26,7,'a'],[39,10,'b'],[45,7,'b'],[56,11,'b'],[72,12,'c'],[88,9,'c'],[103,10,'c'],[109,8,'c']],grilles:[[31,0,8,'a'],[64,0,10,'b'],[114,0,12,'c']],minutes:{b:18,c:26},jets:[[83,7,3.4]],
 ennemis:[['ombre',10],['fantome',25],['ombre',42],['fantome',46],['luciole',58],['ombre',74],['fantome',80],['ombre',92],['fantome',105],['ombre',106],['luciole',125],['ombre',137],['fantome',148]],
 caisses:[6,23,35,55,69,87,99,122,134],drapeaux:[22,34,55,68,121,132],
 lignes:[[4,6,12],[51,53,10],[61,63,10],[80,82,14],[117,119,10],[147,149,12]],etincelles:[[83,12],[83,9]],
 secrets:[[21,23,12,12,null,'ninja'],[91,93,11,12],[60,62,14,14,null,'ninja']],
 mots:[[13,9.4,'Le noir a peur de la moindre lueur.'],[45,3.8,'Les veilleuses se rendorment vite…'],[98.6,8.8,'Ce coin sombre est plus profond qu’il n’en a l’air.']]});
cree('songes','songes4','Le Rêve à l’envers',160,22,151,{secteur:1,
 sol:[[0,18,17],[19,30,11],[42,54,15],[55,64,8],[74,88,17],[89,98,9],[112,124,14],[125,159,17]],
 reves:[[33,34,12],[36,37,14],[39,40,16],[66,67,10],[69,70,13],[72,72,16],[100,101,11],[109,110,15]],gelees:[[50,51,14],[17,18,16]],
 plat:[[10,12,14],[23,25,8],[46,48,12],[59,61,5],[78,80,14],[93,95,6],[116,118,11],[130,132,14],[136,138,11]],
 torches:[[79,14,'a'],[84,17,'a'],[94,6,'a']],minutes:{a:16},grilles:[[122,0,13,'a']],jets:[[87,7.4,0]],ascenseurs:[[104,3,16,10,6]],
 creux:[[55,60,13,14]],facades:[[55,56,13,14]],
 ennemis:[['mouton',10],['luciole',24],['mouton',26],['fantome',48],['mouton',46],['luciole',60],['mouton',80],['fantome',84],['luciole',94],['mouton',118],['luciole',131],['fantome',139],['mouton',146]],
 caisses:[6,21,44,57,76,91,114,128],drapeaux:[20,43,56,75,127],
 lignes:[[4,6,16],[27,29,10],[62,63,7],[81,82,16],[119,120,13],[141,144,16]],etincelles:[[17.5,13],[50.5,11],[87,14],[87,11],[87,8]],
 secrets:[[59,61,3,4],[58,60,13,14],[142,142,15,16,'echo']],
 mots:[[31.6,8,'Le chemin descend vers le ciel.'],[90,3.6,'Une veilleuse perchée. Elle s’éteint vite !'],[51.6,11.4,'Ce nuage a oublié d’être solide.']]});
range('songes','Le royaume des Songes',['songes1','songes2','songes3','songes4','songes5'],['songes5','Le Sommeil du Renard']);

/* ---------- Les Sables : agilité et précision. ---------- */
const DUNES={ressorts:[],portes:[],oasis:[],figues:[]};
cree('sables','sables1','Les Premières Dunes',154,18,145,{...DUNES,
 sol:[[0,16,12],[20,32,12],[33,44,6],[48,60,12],[61,70,9],[75,90,12],[91,102,6],[106,118,12],[119,153,12]],
 plat:[[9,11,9],[17,18,10],[24,26,9],[37,39,3],[45,46,9],[52,54,9],[65,67,6],[71,73,9],[79,81,9],[95,97,3],[111,113,9],[124,126,9],[130,132,6]],
 ressorts:[30,87],figues:[13,50,64,100,140],portes:[[116,3,11,{rune:110}]],
 ennemis:[['fennec',10],['solaire',26],['epineux',40],['fennec',55],['epineux',67],['solaire',82],['epineux',97],['fennec',112],['solaire',128],['epineux',136]],
 caisses:[6,22,35,51,77,93,108,122],drapeaux:[21,34,49,62,76,92,107,120],
 lignes:[[4,6,11],[41,43,5],[56,58,11],[103,105,9],[142,144,11]],etincelles:[[30.5,8],[30.5,5],[87.5,8],[87.5,5]],
 secrets:[[37,39,1,2],[95,97,1,2],[130,132,4,5]],
 mots:[[30.6,7.2,'Un cactus-boule boudeur. Un peu de couleur ?'],[110,7.6,'Une rune. Et si on la réveillait ?']]});
cree('sables','sables2','Le Puits asséché',164,18,155,{...DUNES,
 sol:[[0,16,12],[17,28,8],[29,34,12],[35,46,16],[47,58,12],[59,68,7],[72,84,12],[85,96,16],[97,108,12],[109,118,5],[122,134,12],[135,163,12]],
 plat:[[8,10,9],[14,15,10],[21,23,5],[50,52,9],[63,65,4],[69,70,9],[76,78,9],[101,103,9],[112,114,2],[126,128,9],[140,142,9]],
 oasis:[[32,12,35,46,12,[[36,37],[39,41],[43,44]]],[81,12,85,96,12,[[87,88],[91,93]]]],ressorts:[56,106],figues:[12,26,61,99,125,150],
 creux:[[59,65,10,11]],facades:[],illusions:[['mur',59,60,10,11]],torches:[[77,9,'a'],[102,9,'a'],[115,5,'a']],minutes:{a:28},grilles:[[131,0,11,'a']],
 ennemis:[['fennec',9],['solaire',24],['epineux',51],['fennec',54],['solaire',64],['epineux',77],['fennec',102],['solaire',114],['epineux',128],['fennec',143],['epineux',147]],
 caisses:[6,19,30,49,62,74,99,111,124,137],drapeaux:[18,48,60,73,136],
 lignes:[[4,6,11],[25,27,7],[36,37,10],[39,41,10],[43,44,10],[87,88,10],[91,93,10],[151,153,11]],etincelles:[[56.5,8],[56.5,5],[106.5,8],[106.5,5]],
 secrets:[[63,65,2,3],[63,65,10,11,null,'renard'],[112,114,0,1],[139,139,10,11,'echo']],
 mots:[[32,7.4,'La fontaine attend qu’on l’appelle.'],[55.6,8.2,'Un mirage… dans un mur ?'],[104,6,'Trois lanternes, et le vent du désert.']]});
cree('sables','sables3','Le Temple des dalles',166,18,157,{...DUNES,ruines:[52,110],
 sol:[[0,18,12],[19,30,8],[31,51,12],[52,76,12],[77,92,12],[93,111,12],[112,122,7],[126,165,12]],plafond:[[52,110,3]],
 plat:[[9,11,9],[16,17,10],[23,25,5],[36,38,9],[60,62,9],[66,68,6],[81,83,9],[86,88,9],[98,100,9],[103,105,6],[116,118,4],[123,124,9],[132,134,9],[138,140,6]],
 portes:[[74,4,11,{dalles:[56,71]}],[91,4,11,{dalles:[78,85,89]}],[109,4,11,{rune:95}]],ressorts:[28,147],figues:[13,34,46,114,129,152],
 leviers:[[64,12,0]],trappes:[[63,64,9,0,1],[65,65,8,0,0]],creux:[[112,117,10,11]],fissures:[[112,10],[112,11]],
 ennemis:[['fennec',10],['epineux',26],['solaire',37],['fennec',45],['epineux',62],['epineux',82],['fennec',100],['solaire',118],['fennec',133],['epineux',138],['solaire',144]],
 caisses:[6,21,33,54,79,96,114,128],drapeaux:[20,32,53,77,94,113,127],
 lignes:[[4,6,11],[39,41,11],[69,70,11],[87,88,11],[101,103,11],[119,121,6],[153,155,11]],
 secrets:[[66,68,4,5],[113,115,10,11],[138,140,4,5]],
 mots:[[57,8,'Deux dalles… et de bonnes jambes.'],[84,6.6,'Trois dalles ! Trouve le bon ordre.'],[95,8,'La dernière rune.']]});
cree('sables','sables4','La Tempête dorée',172,20,163,{...DUNES,
 sol:[[0,14,14],[15,26,10],[40,50,14],[51,60,8],[70,80,14],[81,90,6],[100,110,14],[111,120,9],[134,171,13]],
 plat:[[8,10,11],[12,13,12],[19,21,7],[44,46,11],[55,57,5],[62,63,9],[66,67,11],[74,76,11],[85,87,3],[92,93,8],[96,97,11],[104,106,11],[115,117,6],[140,142,10],[146,148,7]],
 canons:[[24,760,-1150],[118,760,-1150]],ressorts:[48,108],jets:[[79,4.6,3.4]],figues:[42,72,103,137,152],
 torches:[[75,11,'a'],[77,14,'a'],[86,3,'a']],minutes:{a:22},grilles:[[89,0,5,'a']],
 ennemis:[['fennec',9],['solaire',21],['fennec',45],['epineux',57],['solaire',75],['fennec',78],['epineux',87],['solaire',105],['epineux',117],['fennec',142],['epineux',147],['solaire',153]],
 caisses:[6,17,43,53,71,84,102,113,139],drapeaux:[16,41,52,101,112,136],
 lignes:[[4,6,13],[28,29,5],[31,33,3],[35,36,5],[122,123,4],[125,127,2],[129,130,4],[157,160,12]],etincelles:[[48.5,10],[48.5,7],[79,10],[79,7],[108.5,10]],
 secrets:[[55,57,3,4],[146,148,5,6],[115,117,4,5]],
 mots:[[24,5.6,'Le vent est trop fort pour marcher. Alors, vole !'],[74,7.6,'Trois torches : en bas, au milieu, tout en haut.'],[80,2.6,'Attends la rafale.'],[118,4.4,'Encore un petit tour ?']]});
range('sables','Les Sables fleuris',['sables1','sables2','sables3','sables4','sables5'],['sables5','Le Sanctuaire du Dino Cactus']);
/* ceux qui arrivent les premiers parlent au premier niveau */
for(const[k,id,x]of[['foret-equipe','foret1',5],['foret-silence','foret1',58],['songes-arrivee','songes1',4],['sables-arrivee','sables1',4]])Object.assign(DIALOGUES[k],{id,x});
Object.assign(DIALOGUES,{
 'confiseries-fabrique':{id:'confiseries2',x:4,dit:[['ninja','La fabrique ! C’est ici que je suis né. Enfin… que j’ai cuit.'],['artificier','Tu te souviens de la recette ?'],['ninja','Un secret. Même pour moi.']]},
 'confiseries-chocolat':{id:'confiseries2',x:92,sans:'renard',dit:[['ninja','Ce mur en chocolat… il ne sent rien du tout.'],['artificier','Bizarre. Il faudrait des yeux plus malins que les nôtres.']]},
 'confiseries-chocolat-renard':{id:'confiseries2',x:91,dit:[['renard','Ce mur rêve qu’il est un mur. Laissez-moi l’éclairer.']]},
 'confiseries-disque':{id:'confiseries3',x:139,sans:'dj',dit:[['artificier','Encore une machine qui vibre toute seule.'],['ninja','Elle attend quelqu’un. Mais pas nous.']]},
 'confiseries-disque-dj':{id:'confiseries3',x:137,dit:[['dj','Oh, celui-là a du rythme ! Attendez voir…']]},
 'confiseries-gateau':{id:'confiseries4',x:4,dit:[['artificier','C’est… un gâteau ?'],['ninja','C’est LE gâteau. Personne n’a jamais soufflé la bougie.']]},
 'cavernes-lac':{id:'cavernes2',x:4,dit:[['neige','Un lac. Un vrai. Reculez, je m’en occupe.'],['ninja','Je déteste être trempé. Je deviens tout mou.']]},
 'cavernes-vide':{id:'cavernes2',x:87,sans:'gardien',dit:[['artificier','Là-bas, au milieu… un coffre !'],['neige','Trop loin pour sauter. Il faudrait savoir planer.']]},
 'cavernes-vide-gardien':{id:'cavernes2',x:86,dit:[['gardien','Ce vide ne me fait pas peur. Je plane comme une feuille.']]},
 'cavernes-galeries':{id:'cavernes3',x:4,dit:[['ninja','Deux galeries, l’une sur l’autre. Je prends celle du bas !'],['neige','Évidemment. Moi, je n’y rentre pas.']]},
 'cavernes-coeur':{id:'cavernes4',x:4,dit:[['neige','Vous l’entendez ? La montagne a un cœur.'],['artificier','Il bat tout doucement. Allons le réveiller.']]},
 'cavernes-disque':{id:'cavernes4',x:137,sans:'dj',dit:[['neige','Même ici, une de ces machines silencieuses.'],['artificier','On finira bien par trouver qui sait s’en servir.']]},
 'foret-cloche':{id:'foret2',x:134,sans:'dj',dit:[['ninja','Pas de cloche. Juste cette drôle de machine.'],['artificier','Peut-être que c’est elle, la cloche. Il lui manque sa musique.']]},
 'foret-cloche-dj':{id:'foret2',x:133,dit:[['dj','Une cloche, un disque… C’est pareil : ça ne demande qu’à sonner.']]},
 'foret-racines':{id:'foret3',x:4,dit:[['ninja','La forêt est creuse, là-dessous.'],['neige','Alors marchons doucement.']]},
 'foret-canopee':{id:'foret4',x:4,dit:[['artificier','On monte jusqu’aux feuilles ?'],['neige','Je suis fait pour le bas. Très bas.'],['ninja','Le dernier en haut est un biscuit mou !']]},
 'songes-escaliers':{id:'songes2',x:4,dit:[['gardien','Un escalier de nuages. Il ne mène nulle part… donc partout.']]},
 'songes-veilleuses':{id:'songes3',x:4,dit:[['ninja','Qui a éteint la lumière ?'],['gardien','Personne. Elle s’est endormie.']]},
 'songes-envers':{id:'songes4',x:4,dit:[['neige','Tout est à l’envers, ici.'],['artificier','Parfait. Pour une fois, on tombera vers le haut.']]},
 'sables-puits':{id:'sables2',x:4,dit:[['renard','Il y avait un village, autour de ce puits.'],['gardien','Il y en aura un autre.']]},
 'sables-mirage':{id:'sables2',x:50,dit:[['renard','Ce mur est un mirage. Un très vieux mirage.']]},
 'sables-temple':{id:'sables3',x:40,dit:[['artificier','Des dalles qui s’allument. Je sens que je vais courir.'],['neige','Je vous attends ici ?'],['ninja','Tu viens aussi.']]},
 'sables-tempete':{id:'sables4',x:4,dit:[['ninja','Tout ce vent ! J’ai déjà perdu trois miettes.'],['artificier','Regardez : des mortiers. On va passer par le haut !']]}
});
/* anciennes sauvegardes : ce qui était gagné dans l'ancien niveau unique va dans le niveau qui l'a remplacé ; un royaume déjà terminé le reste, et les héros aussi */
function migreNiveaux(){const n=sauve.niveaux;let change=false;for(const r of ORDRE){const l=NIVEAUX[r].niveaux;if(!l||l.includes(r))continue;const k=NIVEAUX[r].ancien||l[0];
    if(n[r]&&!l.some(q=>n[q])){n[k]={...n[r]};majRoyaume(k);change=true}
    if(sauve.partie?.id==r){sauve.partie.id=k;change=true}}
  if(change){for(const q of EQUIPE)if(q!='artificier'&&q!='gardien'&&!sauve.heros.includes(q))sauve.heros.push(q);enregistre()}}
migreNiveaux();
