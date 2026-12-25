/* Images provisoires dessinées par le code : à remplacer par de vraies planches. */
function dessin(w,hh,fn){const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');fn((col,x,y,a=1,b=1)=>{g.fillStyle=col;g.fillRect(x,y,a,b)});
  const d=g.getImageData(0,0,w,hh),o=d.data.slice();for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!o[i+3]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>x+a>=0&&x+a<w&&y+b>=0&&y+b<hh&&o[((y+b)*w+x+a)*4+3])){d.data.set([43,16,28,255],i)}}
  g.putImageData(d,0,0);return c}
const rond=(p,c,cx,cy,rx,ry)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));p(c,cx-w,cy+y,w*2+1,1)}};
const S={
 goutte:dessin(20,20,p=>{rond(p,'#2f8fd0',10,12,7,6);p('#2f8fd0',8,4,5,4);p('#2f8fd0',10,1,2,4);rond(p,'#57b8ea',8,11,4,4);p('#d8f4ff',5,8,2,3);p('#fff',9,10,3,4);p('#fff',14,10,3,4);p('#2b101c',10,12,2,2);p('#2b101c',15,12,2,2);p('#2b101c',9,9,3,1);p('#2b101c',14,9,3,1);p('#2b101c',11,16,4,1)}),
 cloche:dessin(28,20,p=>{p('#5b4a94',1,4,6,3);p('#5b4a94',3,7,6,3);p('#5b4a94',21,4,6,3);p('#5b4a94',19,7,6,3);rond(p,'#7f6cc4',14,9,5,6);p('#7f6cc4',7,14,15,2);p('#a594e0',10,5,2,7);p('#facc32',10,8,3,3);p('#facc32',16,8,3,3);p('#2b101c',11,9);p('#2b101c',17,9);p('#c8ccd8',13,17,3,2)}),
 cloche2:dessin(28,20,p=>{p('#5b4a94',2,12,6,3);p('#5b4a94',5,9,5,3);p('#5b4a94',20,12,6,3);p('#5b4a94',18,9,5,3);rond(p,'#7f6cc4',14,9,5,6);p('#7f6cc4',7,14,15,2);p('#a594e0',10,5,2,7);p('#facc32',10,8,3,3);p('#facc32',16,8,3,3);p('#2b101c',11,9);p('#2b101c',17,9);p('#c8ccd8',13,17,3,2)}),
 eteignoir:dessin(26,34,p=>{for(let y=0;y<22;y++)p(y<3?'#d8b060':'#9a7434',13-Math.round(1+y*.45),2+y,Math.round(3+y*.9));for(let y=5;y<21;y++)p('#d8b060',14-Math.round(y*.42),2+y,2);p('#6a4c22',2,22,22,3);p('#2b101c',5,25,16,4);p('#ff5a3c',8,25,3,3);p('#ff5a3c',15,25,3,3);p('#6a4c22',6,29,5,3);p('#6a4c22',15,29,5,3)}),
 fusee:dessin(18,9,p=>{p('#d02630',5,2,8,5);p('#ec4e3e',5,2,8,2);p('#facc32',6,2,2,5);p('#facc32',10,2,2,5);p('#ffb23a',13,3,2,3);p('#ffb23a',15,4);p('#a06c44',1,4,4,1)}),
 caisse:dessin(16,16,p=>{p('#a06c44',1,5,14,10);p('#764a30',1,9,14,1);p('#764a30',1,13,14,1);p('#d02630',3,1,2,4);p('#facc32',3,2,2,1);p('#d02630',7,1,2,4);p('#facc32',7,3,2,1);p('#d02630',11,1,2,4);p('#facc32',11,2,2,1)}),
 etinc:dessin(12,12,p=>{p('#facc32',5,1,2,10);p('#facc32',1,5,10,2);p('#facc32',3,3,6,6);p('#fff4dc',5,4,2,4);p('#fff4dc',4,5,4,2)}),
 mortier:dessin(40,34,p=>{p('#764a30',4,26,32,6);p('#a06c44',4,26,32,2);p('#4a4f62',12,6,16,20);p('#6c738c',14,6,4,20);p('#8e95ad',10,4,20,4);p('#facc32',12,14,16,2);p('#facc32',12,20,16,2);p('#d02630',17,0,6,4)}),
 drap0:dessin(16,30,p=>{p('#a06c44',2,2,2,27);p('#7c7f92',4,3,9,8)}),drap1:dessin(16,30,p=>{p('#a06c44',2,2,2,27);p('#f48020',4,3,9,8);p('#facc32',7,5,3,4)})
};
// tuiles 16px
const al=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(77);
const tuile=(fn)=>{const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');fn((col,x,y,a=1,b=1)=>{g.fillStyle=col;g.fillRect(x,y,a,b)});return c};
const terre=p=>{p('#5a3350',0,0,16,16);for(let i=0;i<5;i++){const x=al()*13|0,y=al()*13|0;p(i%2?'#6f4160':'#482643',x,y,3,2)}};
const TS={terre:[0,1,2,3].map(()=>tuile(terre)),herbe:[0,1,2,3].map(()=>tuile(p=>{terre(p);p('#1f8a7a',0,0,16,5);p('#3fc49a',0,0,16,2);for(let x=0;x<16;x+=2)p('#1f8a7a',x,5,2,al()*4|0);for(let i=0;i<3;i++)p('#8af0c0',al()*15|0,0)})),
 plat:tuile(p=>{p('#2b101c',0,0,16,8);p('#a06c44',0,1,16,5);p('#c98d5a',0,1,16,2);p('#764a30',7,1,1,5);p('#facc32',2,3);p('#facc32',13,3)}),
 fiss:tuile(p=>{p('#8a6a86',0,0,16,16);p('#a98aa4',0,0,16,2);p('#2b101c',7,0,1,5);p('#2b101c',5,5,3,1);p('#2b101c',5,5,1,5);p('#2b101c',5,9,6,1);p('#2b101c',10,9,1,7);p('#2b101c',11,4,3,1);p('#2b101c',1,12,4,1)})};
// décors au tiers de la taille
function fond(w,hh,fn){const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');fn(g,w,hh);return c}
const colline=(c1,c2,b,a,f)=>fond(480,200,(g,w,hh)=>{for(let x=0;x<w;x++){const k=x/w*6.2832,y=Math.round(b+Math.sin(k*f)*a+Math.sin(k*(f*2+1)+1)*a*.45);g.fillStyle=c1;g.fillRect(x,y,1,hh);g.fillStyle=c2;g.fillRect(x,y,1,3)}});
const F1=colline('#4b3f8c','#6655ad',70,26,2),F2=colline('#38306f','#4c4290',105,14,3);
const VIL=fond(480,200,(g,w,hh)=>{for(let x=4;x<w-34;){const l=20+(al()*16|0),t=34+(al()*46|0),y=hh-t;g.fillStyle='#2a2358';g.fillRect(x,y,l,t);g.fillStyle='#8e2f5c';for(let i=0;i<l/2+3;i++)g.fillRect(x-3+i,y-i-1,l+6-2*i,1);g.fillStyle='#ffb23a';for(let a=y+6;a<hh-8;a+=12)for(let b=x+4;b<x+l-5;b+=9)if(al()>.4)g.fillRect(b,a,4,6);x+=l+6+(al()*26|0)}});
S.shuriken=dessin(11,11,p=>{p('#c8ccd8',5,1,1,9);p('#c8ccd8',1,5,9,1);p('#8e95ad',4,3,3,5);p('#8e95ad',3,4,5,3);p('#2b101c',5,5)});
S.shuriken2=dessin(11,11,p=>{for(let i=2;i<9;i++){p('#c8ccd8',i,i);p('#c8ccd8',i,10-i)}p('#8e95ad',4,4,3,3);p('#2b101c',5,5)});
/* Vraies planches : objets [position, largeur, hauteur] et royaume des confiseries (outils/decoupe_confiseries.py) */
const image=n=>{const i=new Image();i.src='images/'+n+'.png';return i};
const OBJ=image('objets'),OBJETS={sucette:[0,78,120],sapin:[82,118,170],maison:[204,226,215],barriere:[434,166,92],etincelle:[604,38,38],coeur:[646,32,30],drapeau:[682,116,112],caisse:[802,67,64],drapeauEteint:[873,116,112]};
const OBJ2=image('cavernes_objets');
for(const[n,x,w,hh]of[['cristalBleu',0,121,130],['cristalViolet',125,117,130],['champignon',246,101,112],['lanterne',351,80,124],['arche',435,270,216],['mortier',709,202,150],['souffle1',915,68,40],['souffle2',987,95,56],['souffle3',1086,123,78],['eclat1',1213,27,40],['eclat2',1244,17,28],['eclat3',1265,20,20],['feu1',1289,121,150],['feu2',1414,148,170],['feu3',1566,282,230]])OBJETS[n]=[x,w,hh,OBJ2];
const CAV={blocs:image('cavernes_blocs'),lointain:image('cavernes_lointain'),colonnes:image('cavernes_colonnes'),rochers:image('cavernes_rochers')};
const CONF={ennemis:image('confiseries_ennemis'),blocs:image('confiseries_blocs'),ciel:image('confiseries_ciel'),montagnes:image('confiseries_montagnes'),collines:image('confiseries_collines')};
// planches d'ennemis : image, largeur et hauteur d'une case, ligne des pieds
const PLANCHES={confiseries:[CONF.ennemis,100,90,87],cavernes:[image('cavernes_ennemis'),130,110,107]};
/* Créatures : version corrompue calculée (sombre, yeux rouges), version libérée dessinée. */
const COR=new Map;
function corrompt(im){if(COR.has(im))return COR.get(im);const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height),o=d.data;
  for(let i=0;i<o.length;i+=4){if(!o[i+3])continue;const l=(o[i]*.3+o[i+1]*.6+o[i+2]*.1)/255,oeil=l>.97||(o[i]==250&&o[i+1]==204)||(o[i]==255&&o[i+1]==90);
    if(o[i]==43&&o[i+1]==16){o[i]=168;o[i+1]=58;o[i+2]=140}else if(oeil){o[i]=255;o[i+1]=64;o[i+2]=72}else{o[i]=40+l*105;o[i+1]=24+l*75;o[i+2]=66+l*130}}
  g.putImageData(d,0,0);COR.set(im,c);return c}
const oeilGai=(p,x,y)=>{p('#2b101c',x,y+1);p('#2b101c',x+1,y);p('#2b101c',x+2,y+1)};
S.goutteLibre=dessin(20,20,p=>{rond(p,'#3fb4f2',10,12,7,6);p('#3fb4f2',8,4,5,4);p('#3fb4f2',10,1,2,4);rond(p,'#7ad4ff',8,11,4,4);p('#fff',5,8,2,2);oeilGai(p,8,10);oeilGai(p,13,10);p('#ff8ab0',6,13,2,1);p('#ff8ab0',16,13,1,1);p('#d02630',10,14,4,1);p('#d02630',11,15,2,1)});
S.clocheLibre=dessin(28,20,p=>{p('#b48cff',1,3,6,3);p('#b48cff',3,6,6,3);p('#b48cff',21,3,6,3);p('#b48cff',19,6,6,3);rond(p,'#ffd84a',14,9,5,6);p('#ffd84a',7,14,15,2);p('#fff4dc',10,5,2,7);oeilGai(p,10,8);oeilGai(p,16,8);p('#ff8ab0',10,11,2,1);p('#ff8ab0',18,11,2,1);p('#d02630',13,12,3,1);p('#f48020',13,17,3,2)});
S.eteignoirLibre=dessin(26,38,p=>{p('#fff4dc',12,1,3,3);p('#facc32',11,3,5,6);p('#f48020',12,6,3,3);p('#2b101c',13,9,1,3);p('#ffe9c0',7,12,13,17);p('#fff',8,12,3,17);p('#f4c890',17,12,3,17);oeilGai(p,9,17);oeilGai(p,15,17);p('#ff8ab0',8,20,2,1);p('#ff8ab0',18,20,1,1);p('#d02630',12,21,4,1);p('#d02630',13,22,2,1);p('#d8b060',4,28,19,4);p('#9a7434',4,31,19,1);p('#9a7434',7,33,4,3);p('#9a7434',16,33,4,3)});
