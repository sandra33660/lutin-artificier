/* Images provisoires dessinées par le code : à remplacer par de vraies planches. */
function dessin(w,hh,fn){const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');fn((col,x,y,a=1,b=1)=>{g.fillStyle=col;g.fillRect(x,y,a,b)});
  const d=g.getImageData(0,0,w,hh),o=d.data.slice();for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!o[i+3]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>x+a>=0&&x+a<w&&y+b>=0&&y+b<hh&&o[((y+b)*w+x+a)*4+3])){d.data.set([43,16,28,255],i)}}
  g.putImageData(d,0,0);return c}
const rond=(p,c,cx,cy,rx,ry)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));p(c,cx-w,cy+y,w*2+1,1)}};
const S={
 fusee:dessin(18,9,p=>{p('#d02630',5,2,8,5);p('#ec4e3e',5,2,8,2);p('#facc32',6,2,2,5);p('#facc32',10,2,2,5);p('#ffb23a',13,3,2,3);p('#ffb23a',15,4);p('#a06c44',1,4,4,1)}),
 caisse:dessin(16,16,p=>{p('#a06c44',1,5,14,10);p('#764a30',1,9,14,1);p('#764a30',1,13,14,1);p('#d02630',3,1,2,4);p('#facc32',3,2,2,1);p('#d02630',7,1,2,4);p('#facc32',7,3,2,1);p('#d02630',11,1,2,4);p('#facc32',11,2,2,1)}),
 etinc:dessin(12,12,p=>{p('#facc32',5,1,2,10);p('#facc32',1,5,10,2);p('#facc32',3,3,6,6);p('#fff4dc',5,4,2,4);p('#fff4dc',4,5,4,2)}),
 mortier:dessin(40,34,p=>{p('#764a30',4,26,32,6);p('#a06c44',4,26,32,2);p('#4a4f62',12,6,16,20);p('#6c738c',14,6,4,20);p('#8e95ad',10,4,20,4);p('#facc32',12,14,16,2);p('#facc32',12,20,16,2);p('#d02630',17,0,6,4)}),
 drap0:dessin(16,30,p=>{p('#a06c44',2,2,2,27);p('#7c7f92',4,3,9,8)}),drap1:dessin(16,30,p=>{p('#a06c44',2,2,2,27);p('#f48020',4,3,9,8);p('#facc32',7,5,3,4)})
};
S.shuriken=dessin(11,11,p=>{p('#c8ccd8',5,1,1,9);p('#c8ccd8',1,5,9,1);p('#8e95ad',4,3,3,5);p('#8e95ad',3,4,5,3);p('#2b101c',5,5)});
S.shuriken2=dessin(11,11,p=>{for(let i=2;i<9;i++){p('#c8ccd8',i,i);p('#c8ccd8',i,10-i)}p('#8e95ad',4,4,3,3);p('#2b101c',5,5)});
/* Vraies planches : objets [position, largeur, hauteur] et royaume des confiseries (outils/decoupe_confiseries.py) */
const image=n=>{const i=new Image();i.src='images/'+n+'.png';return i};
const OBJ=image('objets'),OBJETS={sucette:[0,78,120],sapin:[82,118,170],maison:[204,226,215],barriere:[434,166,92],etincelle:[604,38,38],coeur:[646,32,30],drapeau:[682,116,112],caisse:[802,67,64],drapeauEteint:[873,116,112]};
const OBJ2=image('cavernes_objets');
for(const[n,x,w,hh]of[['cristalBleu',0,121,130],['cristalViolet',125,117,130],['champignon',246,101,112],['lanterne',351,80,124],['arche',435,270,216],['mortier',709,202,150],['souffle1',915,68,40],['souffle2',987,95,56],['souffle3',1086,123,78],['eclat1',1213,27,40],['eclat2',1244,17,28],['eclat3',1265,20,20],['feu1',1289,121,150],['feu2',1414,148,170],['feu3',1566,282,230]])OBJETS[n]=[x,w,hh,OBJ2];
const CAV={blocs:image('cavernes_blocs'),lointain:image('cavernes_lointain'),colonnes:image('cavernes_colonnes'),rochers:image('cavernes_rochers')};
const OBJ3=image('etincelles_objets');
for(const[n,x,w,hh]of[['lampeOff',0,109,150],['lampe',113,88,150],['torcheOff',205,46,104],['torche',255,46,104],['engrenage',305,108,104],['engrenage2',417,50,50],['banniere',471,99,130],['manche',574,133,120],['panneau',711,104,92],['corde',819,166,70],['tonneau',989,64,62],['fusees',1057,70,84],['bocal',1131,29,40],['fourneau',1164,129,128],['chaudiere',1297,103,104],['wagon',1404,74,66],['coffre',1482,55,44],['coffreOuvert',1541,57,51]])OBJETS[n]=[x,w,hh,OBJ3];
const ETI={blocs:image('etincelles_blocs'),ciel:image('etincelles_ciel'),village:image('etincelles_village'),ateliers:image('etincelles_ateliers')};
const CONF={ennemis:image('confiseries_ennemis'),blocs:image('confiseries_blocs'),ciel:image('confiseries_ciel'),montagnes:image('confiseries_montagnes'),collines:image('confiseries_collines')};
// planches d'ennemis : image, largeur et hauteur d'une case, ligne des pieds, première ligne des versions corrompues
const OBJ4=image('foret_objets');
for(const[n,x,w,hh]of[['arche1',0,228,117],['arche2',232,212,138],['arche3',448,201,147],['arche4',653,218,152],['pont',875,192,106],['cristal1',1071,88,83],['cristal2',1163,91,89],['cristal3',1258,88,93],['cristal4',1350,113,111],['orbe',1467,44,52],['epine1',1515,72,53],['epine2',1591,67,60],['epine3',1662,82,71],['epine4',1748,91,79],['epine5',1843,117,94],['rosace',1964,210,111],['visage0',2178,94,94],['visage1',2276,91,95],['visage2',2371,90,95],['visage3',2465,85,95],['visage4',2554,88,95],['visage5',2646,87,95]])OBJETS[n]=[x,w,hh,OBJ4];
const OBJ5=image('foret_decor'); // outils/decoupe_foret.py
for(const[n,x,w,hh]of[['archeBois',0,311,184],['archePierre',315,201,176],['lanterneBois',520,106,153],['champiBleu',630,114,116],['buisson',748,98,70],['tronc',850,188,102],['souche',1042,108,64],['coffreForet',1154,67,53],['drapeauForet',1225,125,133],['racine1',1354,104,51],['racine2',1462,135,51],['racine3',1601,154,51],['racine4',1759,206,55],['petales1',1969,93,57],['petales2',2066,141,66],['petales3',2211,207,78],['drapeauForetEteint',2422,125,133],['graine',2551,65,84],['graineDort',2620,65,63]])OBJETS[n]=[x,w,hh,OBJ5];
const FORET={blocs:image('foret_blocs'),ciel:image('foret_ciel'),pres:image('foret_pres'),sousbois:image('foret_sousbois'),boss:image('gardien_boss')};
const PLANCHES={foret:[image('foret_ennemis'),130,110,107,4],confiseries:[CONF.ennemis,100,90,87,3],cavernes:[image('cavernes_ennemis'),130,110,107,3],etincelles:[image('etincelles_ennemis'),130,110,107,6]};
