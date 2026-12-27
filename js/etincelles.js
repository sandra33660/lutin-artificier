/* Le royaume des Étincelles, en trois niveaux : on y apprend le feu, la vapeur et les machines.
   1-1 est l'ancien niveau unique (niveaux.js) ; ses sauvegardes sont reprises par migreNiveaux. */
Object.assign(NIVEAUX.village,{nom:'Le Village éteint',royaume:'village'});NIVEAUX.village.secrets[0].push(null,'ninja');
NIVEAUX.village1=NIVEAUX.village;
const ETINCELLES={royaume:'village',musique:'village',theme:'etincelles',depart:3,gelees:[],creux:[],fissures:[],mobiles:[]};
NIVEAUX.village2={...ETINCELLES,nom:'Les Grands Fourneaux',l:169,h:17,fin:162,
 sol:[[0,27,13],[28,38,8],[39,64,13],[77,90,11],[91,108,13],[109,116,9],[117,134,13],[139,149,7],[150,168,13]],
 plat:[[43,45,11],[47,49,9],[54,56,6],[85,87,8],[100,102,8],[121,123,11],[142,144,3],[154,156,11]],
 creux:[[109,114,12,12],[144,149,11,12]],facades:[[144,149,11,12]],
 torches:[[13,13,'a'],[48,9,'b'],[55,6,'b'],[94,13,'c'],[101,8,'c']],grilles:[[17,0,12,'a'],[59,0,12,'b']],minutes:{c:13},
 jets:[[26,6,0],[52,5,3.8],[98,6,3.4],[106,7,0,0,'c']],canons:[[62,770,-1250]],ascenseurs:[[135.5,3,13,7,6]],
 ennemis:[['flamme',8],['scarabee',23],['fusee',34],['automate',35],['bombe',46],['fusee',50],['lave',84],['fusee',89],['scarabee',96],['flamme',112],['automate',123],['bombe',129],['scarabee',146],['fusee',144],['flamme',157]],
 caisses:[[6,12],[34,7],[42,12],[82,10],[92,12],[120,12],[141,6],[153,12]],drapeaux:[19,30,41,60,78,92,118,132,140,151],
 etincelles:[[4,12],[5,12],[10,12],[26,10],[26,8],[33,7],[37,7],[52,9],[52,7],[66.5,8],[69,6],[71.5,5],[74,6],[76.5,8],[80,10],[81,10],[98,10],[106,11],[106,9],[111,12],[112,12],[113,12],[127,12],[128,12],[136.5,9],[136.5,6],[147,6],[148,6],[158,12],[159,12]],
 secrets:[[142,144,1,2],[144,146,11,12],[110,114,12,12,null,'ninja'],[126,126,11,12,'echo']],
 decor:[['lampe',1],['panneau',5],['fourneau',9.6],['engrenage',21],['lampe',23],['banniere',30],['torche',37.6],['wagon',40],['lampe',50],['engrenage',57],['tonneau',63.6],['banniere',78],['fourneau',81],['lampe',88],['chaudiere',91.4],['engrenage',103],['corde',111],['lampe',115],['fourneau',118.4],['engrenage',122],['lampe',130.4],['manche',133],['lampe',140],['fourneau',147],['wagon',152],['lampe',157],['banniere',160],['engrenage',166]],
 mots:[[13,8.4,'Une torche éteinte… et une grille fermée.'],[26,4.2,'La vapeur monte. Et toi ?'],[62,7.4,'Ce mortier ne sert pas qu’aux fusées.'],[96.5,5.6,'Les deux torches, vite, avant qu’elles s’éteignent !'],[152,8.6,'Tiens ? Ce mur sonne creux.']]};
NIVEAUX.village3={...ETINCELLES,nom:'La Grande Horloge',l:172,h:20,fin:164,
 sol:[[0,21,16],[31,50,16],[51,60,9],[72,84,9],[85,114,16],[124,133,10],[134,171,16]],
 plat:[[17,20,10],[39,41,14],[43,45,12],[44,46,5],[92,94,14],[96,98,12],[103,105,9],[127,129,7],[139,141,14],[142,144,12],[149,151,8]],
 creux:[[79,84,14,15]],facades:[[79,84,14,15]],
 torches:[[18.5,10,'a'],[88,16,'b'],[97,12,'b'],[104,9,'b'],[138,16,'c'],[143,12,'c'],[150,8,'c'],[156,16,'c']],grilles:[[33,0,15,'a'],[107,0,15,'b'],[159,0,15,'c']],minutes:{b:16,c:30},
 leviers:[[8,16,0],[32,16,0],[153,16,1]],trappes:[[11,12,14,0,0],[14,15,12,0,0],[22,24,16,0,1],[26,27,16,0,1],[29,30,16,0,1],[145,146,10,1,1]],
 jets:[[101,8,3.6]],canons:[[112,600,-1500]],ascenseurs:[[47.6,2.6,15.8,9,7],[61.5,3,13,8,6],[67.2,3,13,8,6,.5]],
 ennemis:[['scarabee',12],['automate',41],['bombe',44],['scarabee',38],['fusee',55],['lave',57],['automate',81],['fusee',94],['bombe',99],['scarabee',103],['fusee',112],['automate',131],['flamme',141],['fusee',146],['lave',151]],
 caisses:[[5,15],[37,15],[54,8],[77,8],[90,15],[110,15],[127,9],[136,15],[154,15]],drapeaux:[35,52,73,86,109,125,135],
 etincelles:[[4,15],[10,15],[23,15],[26.5,15],[29.5,15],[36,15],[48.5,12],[48.5,9],[59,8],[63,7],[66,8],[69,7],[75,8],[76,8],[101,12],[101,10],[115,8],[117.5,5],[120,5],[122.5,7],[131,9],[132,9],[147,15],[148,15],[161,15],[162,15]],
 secrets:[[44,46,3,4],[79,81,14,15]],
 decor:[['lampe',1],['engrenage',5],['fourneau',15],['lampe',35],['tonneau',36.6],['fourneau',42],['engrenage',49],['banniere',52],['lampe',58],['banniere',73],['wagon',75.5],['lampe',82],['chaudiere',90],['engrenage',94],['fourneau',99.6],['lampe',105],['manche',113],['banniere',125],['lampe',129.6],['tonneau',133],['lampe',136],['lampe',161],['banniere',166],['engrenage',169]],
 mots:[[8,11.6,'Un levier : il change quelque chose, mais quoi ?'],[97,6.4,'Trois torches. Et le temps file…'],[87.6,11.8,'Il y a un courant d’air dans ce mur.'],[147,3.6,'Quatre torches pour réveiller l’Horloge.']]};
NIVEAUX.village={nom:'Le royaume des Étincelles',niveaux:['village1','village2','village3'],get secrets(){return this.niveaux.flatMap(k=>NIVEAUX[k].secrets)},get ennemis(){return this.niveaux.flatMap(k=>NIVEAUX[k].ennemis)}};
for(const k in DIALOGUES)if(DIALOGUES[k].id=='village')DIALOGUES[k].id='village1';
Object.assign(DIALOGUES,{
 'village-fourneaux':{id:'village2',x:4,dit:[['artificier','Les Grands Fourneaux… C’est ici que naît toute la lumière du village.']]},
 'village-disque':{id:'village2',x:120,sans:'dj',dit:[['artificier','Cette drôle de machine vibre… mais rien ne la réveille.'],['artificier','Je reviendrai. Quelqu’un saura sûrement lui parler.']]},
 'village-disque-dj':{id:'village2',x:118,dit:[['dj','Un disque perdu ! Je l’entends d’ici.'],['artificier','Moi, je n’entends rien.'],['dj','Laisse-moi lui envoyer un petit écho.']]},
 'village-horloge':{id:'village3',x:4,dit:[['artificier','La Grande Horloge s’est arrêtée. Voilà pourquoi il fait toujours nuit, ici.']]},
 'village-cadran':{id:'village3',x:134,dit:[['artificier','L’Horloge est juste derrière cette grille. Quatre torches, et il faudra courir !']]}
});
