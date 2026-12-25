/* PROTOTYPE du royaume des Songes : images provisoires dessinées par le code, à remplacer par de vraies planches une fois le jeu validé. */
const toile=(l,hh,fn)=>{const c=document.createElement('canvas');c.width=l;c.height=hh;const g=c.getContext('2d');g.imageSmoothingEnabled=false;fn(g);c.complete=true;return c}; // "complete" : utilisable partout où l'on attend une image
const grandit=(im,k)=>toile(im.width*k,im.height*k,g=>g.drawImage(im,0,0,im.width*k,im.height*k));
const enGris=im=>toile(im.width,im.height,g=>{g.drawImage(im,0,0);const d=g.getImageData(0,0,im.width,im.height),o=d.data;for(let i=0;i<o.length;i+=4)o[i]=o[i+1]=o[i+2]=(o[i]*.3+o[i+1]*.59+o[i+2]*.11)*.85;g.putImageData(d,0,0)});
/* ---------- le renard : 8 cases par ligne, 120 x 96, pieds à 92 ---------- */
const RENARD_CASES=[ // pattes (4 décalages), corps, queue [x, y], tete, oeil : o ouvert, - fermé, x touché     couche : endormi en boule
 {},{corps:1,queue:[0,1]},{oeil:'-'},{pattes:[3,-2,3,-2],queue:[0,-1]},{pattes:[1,0,1,0],corps:-1},{pattes:[-2,3,-2,3],queue:[0,1]},{pattes:[0,1,0,1],corps:-1},
 {pattes:[-3,-3,4,4],corps:-2,queue:[0,4],tete:-1},{pattes:[2,2,-1,1],corps:-1,queue:[0,-5],tete:1},{corps:2,queue:[0,2]},
 {queue:[5,-7]},{queue:[27,-2],devant:true},{queue:[29,3],devant:true},{tete:-2,queue:[0,-4],eclat:true},{corps:1,oeil:'x',queue:[0,-2]},{couche:true,oeil:'x'},{assis:true},{couche:true,oeil:'-'},{corps:2,tete:3,oeil:'-',pattes:[-3,-3,4,4],queue:[0,-6]}];
function dessineRenard(p,o){const R='#ef8238',F='#c85a26',B='#fff0dc',N='#5a2a2c',[a,b,c,d]=o.pattes||[0,0,0,0],y=o.corps||0,[qx,qy]=o.queue||[0,0],t=y+(o.tete||0);
  if(o.couche){rond(p,F,18,24,11,6);rond(p,R,18,23,10,5);rond(p,R,27,24,5,4);p(R,25,18,2,3);p(R,30,18,2,3);p(N,25,18);p(N,31,18);p(B,28,26,5,2);p(N,33,25);if(o.oeil=='x'){p(N,28,23);p(N,30,23);p(N,29,24)}else p(N,28,24,3,1);rond(p,F,14,27,9,3);rond(p,B,24,28,3,2);return}
  const queue=()=>{rond(p,F,8+qx,19+qy,5,4);rond(p,R,8+qx,18+qy,5,3);rond(p,B,o.devant?12+qx:4+qx,17+qy,2,2)};if(!o.devant)queue();
  if(o.assis){rond(p,R,18,22,5,7);p(B,21,20,3,7);p(N,17,28,3,2);p(N,22,28,3,2)}
  else{p(F,13+a,25,2,4);p(F,21+c,25,2,4);p(R,16+b,25,2,4);p(R,24+d,25,2,4);for(const x of[13+a,21+c,16+b,24+d])p(N,x,28,2,2);rond(p,R,19,22+y,7,4);p(B,18,25+y,6,1)}
  p(R,22,9+t,3,4);p(R,29,9+t,3,4);p(N,22,9+t,2,1);p(N,30,9+t,2,1);rond(p,R,27,16+t,6,4);p(B,27,18+t,7,2);p(R,32,16+t,2,2);p(N,34,17+t);
  if(o.oeil=='-')p(N,28,16+t,3,1);else if(o.oeil=='x'){p(N,28,15+t);p(N,30,15+t);p(N,29,16+t);p(N,28,17+t);p(N,30,17+t)}else{p(N,29,14+t,2,3);p('#fff',30,14+t)}
  if(o.devant)queue();if(o.eclat){p('#ffe88a',36,8,1,5);p('#ffe88a',34,10,5,1)}}
const RENARD=toile(960,288,g=>RENARD_CASES.forEach((o,i)=>g.drawImage(dessin(40,32,p=>dessineRenard(p,o)),(i%8)*120,(i>>3)*96,120,96)));
const DORMEUR=toile(120,96,g=>g.drawImage(RENARD,120,192,120,96,0,0,120,96)),DORMEUR_GRIS=enGris(DORMEUR);
/* ---------- les créatures : cases de 130 x 110, pieds à 107 ; lignes 0 à 3 libérées, 4 à 7 corrompues ---------- */
const BETES_SONGES=[
 (p,c,mal)=>{const s=[0,1,0,-1,0,0,0,2][c],b=mal?'#6f6590':'#fff4fb',o=mal?'#544a74':'#e6cdf0',j=[5,6].includes(c)?-1:0; // mouton-nuage
   for(const x of[15,20,25])p('#4a3a50',x+(x%2?s:-s),30,2,5);rond(p,o,21,24+j,10,6);for(const[x,y]of[[14,22],[20,18],[26,20],[28,25],[18,26]])rond(p,b,x,y+j,5,4);rond(p,mal?'#3a3050':'#f3c9b0',31,21+j,4,4);yeux(p,31,20+j,mal,c)},
 (p,c,mal)=>{const a=c%2?0:4;rond(p,mal?'#5c5478':'#bfe8ff',14,14-a/2,6,2+a/2|0);rond(p,mal?'#5c5478':'#bfe8ff',27,14-a/2,6,2+a/2|0);rond(p,mal?'#3b3355':'#5a4a80',20,17,5,5);rond(p,mal?'#6a5a78':'#ffe27a',20,26,5,5);p(mal?'#4a4262':'#fff8d0',18,24,4,4);yeux(p,21,16,mal,c)}, // luciole-lanterne
 (p,c,mal)=>{const b=mal?'#5d5480':'#f1ecff';rond(p,b,21,16,9,9);p(b,12,16,19,12);for(let i=0;i<4;i++)p(b,12+i*5,28,4,2+((i+c)%2)*2);p(mal?'#463d68':'#ffc4dc',14,20,3,2);yeux(p,24,16,mal,c)}, // petit fantôme
 (p,c,mal)=>{const b=mal?'#2c1f4a':'#b9a2f2',s=c%2;for(let i=0;i<5;i++)p(b,11+i*4,13-(i+s)%2*3,3,6);rond(p,b,21,24,11,9);p(b,11,31,21,4);if(!mal)p('#ffd0e6',14,26,3,2);yeux(p,25,22,mal,c)}]; // petit cauchemar
function yeux(p,x,y,mal,c){if(mal){p('#ff4a5a',x-2,y,2,2);p('#ff4a5a',x+2,y,2,2)}else if(c>4){p('#2b101c',x-3,y,3,1);p('#2b101c',x+1,y,3,1)}else{p('#2b101c',x-2,y,2,2);p('#2b101c',x+2,y,2,2)}}
PLANCHES.songes=[toile(1040,880,g=>{for(let l=0;l<8;l++)for(let c=0;c<8;c++)g.drawImage(dessin(43,36,p=>BETES_SONGES[l%4](p,c,l>3)),c*130,l*110+1,129,108)}),130,110,107,4];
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
const ARBRE_LUNE=grandit(dessin(150,150,p=>{ // tronc à droite, longue branche à gauche, feuillage rose
  const E='#5a3a5c',D='#7a5276';for(let y=40;y<150;y++){const l=8+Math.max(0,y-130)*.5|0;p(E,104-l,y,l*2,1);p(D,104-l+3,y,3,1)}
  for(let x=22;x<104;x++){const y=76+Math.round(Math.sin(x*.07)*2),l=3+(x>>5);p(E,x,y,1,l+2);p(D,x,y,1,2)}
  for(const[x,y,r]of[[100,34,24],[76,28,18],[124,38,20],[104,16,15],[58,38,11],[138,50,10],[22,72,6],[30,80,4]]){rond(p,'#a83e86',x,y,r,r*.8|0);rond(p,'#e077b4',x-2,y-3,r*.8|0,r*.55|0);rond(p,'#ffb6d8',x-4,y-6,r*.4|0,r*.25|0)}}),3);
const LUNE=grandit(dessin(92,92,p=>{rond(p,'#ffe9b0',46,46,42,42);rond(p,'#fff6d8',42,42,36,36);for(const[x,y,r]of[[30,34,6],[56,28,4],[60,56,8],[36,62,4]])rond(p,'#f3d596',x,y,r,r)}),4);
// trois sols : la forêt de nuit, les nuages, le cauchemar
const solSonges=(haut,bord,corps,ombre,plat,forme)=>toile(528,48,g=>{for(let i=0;i<11;i++){const p=(c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(i*48+x*3,y*3,a*3,b*3)};
  if(i>5&&i<9){p(plat[0],0,0,16,3);p(plat[1],0,3,16,2);p(plat[2],i==6?1:0,5,i==7?16:15,1);continue}
  if(i==10){p('#b48cff',0,3,16,13);p('#e6d2ff',1,1,14,4);p('#fff',3,2,4,1);continue}
  p(corps,0,0,16,16);for(let k=0;k<7;k++){const a=(k*7+i*5)%14,b=(k*5+i*3)%13;p(ombre,a,b+1,forme,1)}
  if(i<3||i==9){p(haut,0,0,16,4);for(let x=0;x<16;x+=2)p(haut,x,4,2,(x*3+i)%5>2?2:1);p(bord,0,0,16,1)}}});
const SOLS_SONGES=[solSonges('#3f8f86','#8fe0c0','#4b3a78','#3a2c62',['#8a5f86','#6b4569','#452c48'],2),solSonges('#ffe2f2','#ffffff','#d9b3ea','#c39add',['#fff4fb','#f0c8e8','#c79ad8'],4),solSonges('#6d3a8c','#c05fd0','#2b1d4a','#3d2a66',['#6d3a8c','#4a2768','#2a1740'],3)];
const REVE=toile(48,30,g=>{const p=(c,x,y,a,b=1)=>{g.fillStyle=c;g.fillRect(x*3,y*3,a*3,b*3)};p('#fff8d8',0,0,16,1);p('#ffc6e6',0,1,16,3);p('#c79cff',0,4,16,2);p('#9a78e8',1,6,13);p('#9a78e8',3,7,4,2);p('#9a78e8',10,7,3);p('#fff',3,2,2);p('#fff',11,3,2)});
const alea=i=>{const v=Math.sin(i*91.7+3.1)*24634.6;return v-Math.floor(v)};
const CIEL_SONGES=toile(1023,363,g=>{const n=['#141448','#1c1a5a','#2a226e','#3f2c80','#5c388e','#7f4798','#a85a9e','#cf74a6','#ee96b0'];
  for(let y=0;y<121;y++)for(let x=0;x<341;x++){const v=y/121*8.99,i=Math.floor(v);g.fillStyle=n[Math.min(8,v-i>[.2,.7,.95,.45][(x&1)+(y&1)*2]?i+1:i)];g.fillRect(x*3,y*3,3,3)}
  for(let i=0;i<150;i++){g.fillStyle=i%4?'#cfd2ff':'#fff6c8';const s=i%9?3:6;g.fillRect((alea(i)*341|0)*3,(alea(i+400)*75|0)*3,s,s)}});
const BOIS_SONGES=toile(1020,360,g=>{for(let k=0;k<2;k++)for(let i=0;i<12;i++){const x=(i*85+k*40+alea(i+k*20)*30)|0,y=360,hh=170+alea(i+50+k*9)*130-k*50|0,c=k?'#33266a':'#4c3888';g.fillStyle=c;for(const q of[0,-1020]){g.fillRect(x+q-6,y-hh,14,hh);for(let r=0;r<4;r++){const l=54-r*10;g.fillRect(x+q-l,y-hh+30-r*21,l*2,24)}}}g.fillStyle='#33266a';g.fillRect(0,318,1020,42)});
const NUAGES_SONGES=toile(1020,240,g=>{for(let i=0;i<26;i++){const x=alea(i)*1020,y=70+alea(i+30)*130,r=34+alea(i+60)*40;g.fillStyle=['#8a68c0','#c98cc8','#f2b4d2'][i%3];for(const q of[-1020,0,1020])for(let j=-r;j<r;j+=6){const w=Math.sqrt(r*r-j*j)*1.5;g.fillRect(Math.round((x+q-w)/6)*6,Math.round((y+j*.6)/6)*6,Math.round(w/3)*6,6)}}g.fillStyle='#f2b4d2';g.fillRect(0,204,1020,36)});
