/* PROTOTYPE du royaume des Songes. Le renard, les créatures, l'arbre et les sols ont leurs vraies planches ; le reste est provisoire, dessiné par le code. */
const toile=(l,hh,fn)=>{const c=document.createElement('canvas');c.width=l;c.height=hh;const g=c.getContext('2d');g.imageSmoothingEnabled=false;fn(g);c.complete=true;return c}; // "complete" : utilisable partout où l'on attend une image
const grandit=(im,k)=>toile(im.width*k,im.height*k,g=>g.drawImage(im,0,0,im.width*k,im.height*k));
/* ---------- le renard : vraie planche (outils/decoupe_renard.py) ; cases 0 à 27 jouables, 32 à 39 le réveil ---------- */
const RENARD=image('renard');
/* ---------- les créatures : vraie planche (outils/decoupe_songes.py) ; lignes 0 à 3 libérées, 4 à 7 corrompues ; case 7 : la pose spéciale ---------- */
PLANCHES.songes=[image('songes_ennemis'),130,110,107,4];
/* ---------- le grand cauchemar : de plus en plus doux ---------- */
const CAUCHEMARS=[['#1d1236','#3a2560'],['#38296a','#5a4596'],['#7462ba','#9a88dc'],['#d8c4ff','#fff0fb']].map(([a,b],n)=>grandit(dessin(74,56,p=>{
  for(let i=0;i<9;i++){const x=9+i*7;rond(p,a,x,40+(i%2)*5,5,7-n)}rond(p,a,37,28,30-n*2,17);rond(p,b,33,23,20,9);
  if(n<3)for(let i=0;i<5-n;i++)p(a,14+i*11,4+(i%2)*4,4,12);
  if(n==0){for(const[x,s]of[[24,1],[43,-1]])for(let i=0;i<5;i++)p('#ff5468',x+i,24+(s>0?i>>1:2-(i>>1)),1,5);for(let i=0;i<9;i++)p('#ff5468',28+i*2,38-(i%2)*3,2,2)}
  else if(n==1){rond(p,'#ffd27a',27,28,4,4);rond(p,'#ffd27a',46,28,4,4);p('#1d1236',27,28,2,3);p('#1d1236',46,28,2,3);p('#1d1236',33,38,8,2)}
  else if(n==2){rond(p,'#fff4dc',27,28,4,4);rond(p,'#fff4dc',46,28,4,4);p('#33245e',27,29,3,3);p('#33245e',46,29,3,3);p('#8fd8ff',24,34,2,5);p('#33245e',34,38,6,2);p('#33245e',33,39);p('#33245e',40,39)}
  else{p('#6a4a90',24,29,7,1);p('#6a4a90',43,29,7,1);p('#ffb4d4',20,33,5,3);p('#ffb4d4',49,33,5,3);p('#6a4a90',35,35,4,1);p('#6a4a90',34,34);p('#6a4a90',39,34)}}),4));
/* ---------- décor ---------- */
const etoileP=(c,b)=>dessin(19,19,p=>{const s=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,r=i%2?3.7:8.4;return[9.5+Math.cos(a)*r,10+Math.sin(a)*r]});
  for(let y=0;y<19;y++)for(let x=0;x<19;x++){let d=false;for(let i=0,j=9;i<10;j=i++){const[a,e]=s[i],[f,g]=s[j];if(e>y+.5!=g>y+.5&&x+.5<(f-a)*(y+.5-e)/(g-e)+a)d=!d}if(d)p(x+y<17?b:c,x,y)}});
S.etoileOff=etoileP('#7d7a96','#a5a2bb');S.etoileOn=etoileP('#ffd84a','#fffbe0');
S.veilleuseOff=dessin(16,22,p=>{p('#4a4262',7,1,2,3);p('#4a4262',3,4,10,2);p('#6d648a',4,6,8,10);p('#4a4262',3,16,10,3)});S.veilleuse=dessin(16,22,p=>{p('#8a5a34',7,1,2,3);p('#8a5a34',3,4,10,2);p('#ffd84a',4,6,8,10);p('#fffbe0',6,8,4,6);p('#8a5a34',3,16,10,3)});
/* l'arbre, la lune, les sols et les plateformes : vraies planches (outils/decoupe_songes_decor.py) */
const ARBRE_LUNE=image('songes_arbre'); // l'arbre en 0,0 (616 x 496), la lune en 620,0 (368 x 368)
const BLOCS_SONGES=image('songes_blocs'); // lignes de 48 : forêt, nuages, cauchemar ; en bas, plateforme de rêve et nuage-trampoline
const SOLS_SONGES=[0,1,2].map(()=>toile(528,48,()=>{}));BLOCS_SONGES.addEventListener('load',()=>SOLS_SONGES.forEach((c,n)=>c.getContext('2d').drawImage(BLOCS_SONGES,0,n*48,528,48,0,0,528,48)));
const alea=i=>{const v=Math.sin(i*91.7+3.1)*24634.6;return v-Math.floor(v)};
// paysages provisoires : ciel bleu, nuages roses et mauves au liseré blanc, sapins bruns
const CIEL_SONGES=toile(1023,363,g=>{const n=['#173562','#1d4274','#245086','#2c5f97','#4a72a6','#7f86b4','#b48fb8','#d99aac','#eeb0a4'];
  for(let y=0;y<121;y++)for(let x=0;x<341;x++){const v=y/121*8.99,i=Math.floor(v);g.fillStyle=n[Math.min(8,v-i>[.2,.7,.95,.45][(x&1)+(y&1)*2]?i+1:i)];g.fillRect(x*3,y*3,3,3)}
  for(let i=0;i<150;i++){g.fillStyle=i%4?'#e4ecff':'#fff6d8';const s=i%9?3:6,x=(alea(i)*341|0)*3,y=(alea(i+400)*75|0)*3;g.fillRect(x,y,s,s);if(i%13==0){g.fillRect(x-6,y,18,3);g.fillRect(x,y-6,3,18)}}});
const boule=(g,c,x,y,r,l=1.5)=>{g.fillStyle=c;for(let j=-r;j<r;j+=3){const w=Math.sqrt(r*r-j*j)*l;g.fillRect(Math.round((x-w)/3)*3,Math.round((y+j)/3)*3,Math.round(w*2/3)*3,3)}};
function bancNuages(g,l,lis,rangs){for(const[c,o,y0,n,g0]of rangs){const b=Array.from({length:n},(_,i)=>[(i+alea(i+g0)*.6)*l/n,y0+alea(i+g0+30)*44,30+alea(i+g0+60)*30]);
  for(const[t,m]of[[lis,3],[c,0]])for(const[x,y,r]of b)for(const q of[-l,0,l])boule(g,t,x+q,y,r+m);
  for(const[x,y,r]of b)for(const q of[-l,0,l])boule(g,o,x+q-r*.3,y-r*.25,r*.45);g.fillStyle=c;g.fillRect(0,y0+44,l,400)}}
const BOIS_SONGES=toile(1020,360,g=>{bancNuages(g,1020,'#f6d4d2',[['#c97f92','#d78f9c',90,9,0],['#9a78b2','#aa88c0',150,8,7]]);
  for(let k=0;k<2;k++)for(let i=0;i<12;i++){const x=Math.round((i*85+k*40+alea(i+k*20)*30)/3)*3,hh=Math.round((130+alea(i+50+k*9)*90-k*30)/3)*3,c=k?'#5a3440':'#7d4c50';
    for(const q of[0,-1020,1020])for(let y=0;y<hh;y+=3){const e=y%42,w=Math.round((3+(y/hh)*34+e*.36)/3)*3;g.fillStyle=c;g.fillRect(x+q-w,360-hh+y,w*2,3);if(e>27&&y<hh-20){g.fillStyle=k?'#e8c4cc':'#d9aeb8';g.fillRect(x+q+w-6,360-hh+y,6,3)}}}g.fillStyle='#5a3440';g.fillRect(0,339,1020,21)});
const NUAGES_SONGES=toile(1020,240,g=>bancNuages(g,1020,'#d8a4c0',[['#7d6cae','#8b7aba',70,9,3],['#9a74ae','#a983ba',120,8,11],['#bf7f9e','#cc8fa9',170,9,17]]));
