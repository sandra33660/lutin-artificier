/* PROTOTYPE du royaume des Songes. Les images viennent de vraies planches ; étoiles et veilleuses sont dessinées par le code. */
const toile=(l,hh,fn)=>{const c=document.createElement('canvas');c.width=l;c.height=hh;const g=c.getContext('2d');g.imageSmoothingEnabled=false;fn(g);c.complete=true;return c}; // "complete" : utilisable partout où l'on attend une image
/* ---------- le renard : vraie planche (outils/decoupe_renard.py) ; cases 0 à 27 jouables, 32 à 39 le réveil ---------- */
const RENARD=image('renard');
/* ---------- les créatures : vraie planche (outils/decoupe_songes.py) ; lignes 0 à 3 libérées, 4 à 7 corrompues ; case 7 : la pose spéciale ---------- */
PLANCHES.songes=[image('songes_ennemis'),130,110,107,4];
/* ---------- le grand cauchemar (outils/decoupe_songes_fonds.py) : 4 cases de 300 x 256, de plus en plus doux ---------- */
const CAUCHEMARS=image('songes_cauchemar');
/* ---------- décor ---------- */
const etoileP=(c,b)=>dessin(19,19,p=>{const s=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,r=i%2?3.7:8.4;return[9.5+Math.cos(a)*r,10+Math.sin(a)*r]});
  for(let y=0;y<19;y++)for(let x=0;x<19;x++){let d=false;for(let i=0,j=9;i<10;j=i++){const[a,e]=s[i],[f,g]=s[j];if(e>y+.5!=g>y+.5&&x+.5<(f-a)*(y+.5-e)/(g-e)+a)d=!d}if(d)p(x+y<17?b:c,x,y)}});
S.etoileOff=etoileP('#7d7a96','#a5a2bb');S.etoileOn=etoileP('#ffd84a','#fffbe0');
S.veilleuseOff=dessin(16,22,p=>{p('#4a4262',7,1,2,3);p('#4a4262',3,4,10,2);p('#6d648a',4,6,8,10);p('#4a4262',3,16,10,3)});S.veilleuse=dessin(16,22,p=>{p('#8a5a34',7,1,2,3);p('#8a5a34',3,4,10,2);p('#ffd84a',4,6,8,10);p('#fffbe0',6,8,4,6);p('#8a5a34',3,16,10,3)});
/* l'arbre, la lune, les sols et les plateformes : vraies planches (outils/decoupe_songes_decor.py) */
const ARBRE_LUNE=image('songes_arbre'); // l'arbre en 0,0 (616 x 496), la lune en 620,0 (368 x 368), la feuille-coussin en 620,380 (92 x 48)
const BLOCS_SONGES=image('songes_blocs'); // lignes de 48 : forêt, nuages, cauchemar ; en bas, plateforme de rêve et nuage-trampoline
const SOLS_SONGES=[0,1,2].map(()=>toile(528,48,()=>{}));BLOCS_SONGES.addEventListener('load',()=>SOLS_SONGES.forEach((c,n)=>c.getContext('2d').drawImage(BLOCS_SONGES,0,n*48,528,48,0,0,528,48)));
const alea=i=>{const v=Math.sin(i*91.7+3.1)*24634.6;return v-Math.floor(v)};
const CIEL_SONGES=image('songes_ciel'),BOIS_SONGES=image('songes_bois'),NUAGES_SONGES=image('songes_nuages');
// le croissant du tableau d'origine, taillé dans la pleine lune : il se lève quand le cauchemar s'apaise
const CROISSANT=toile(368,368,()=>{});ARBRE_LUNE.addEventListener('load',()=>{const g=CROISSANT.getContext('2d');g.drawImage(ARBRE_LUNE,620,0,368,368,0,0,368,368);g.globalCompositeOperation='destination-out';for(let y=-168;y<168;y+=4){const w=Math.round(Math.sqrt(168*168-y*y)/4)*4;g.fillRect(256-w,132+y,w*2,4)}});
