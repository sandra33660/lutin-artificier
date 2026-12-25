/* Les pouvoirs, réutilisables par tous les héros. Chacun reçoit le héros p.
   AIR : appui sur sauter en l'air (renvoie true s'il a servi)   ATTAQUES : au corps à corps   TIRS : à distance */
const AIR={
 sautFusee(p){if(p.fus<1){bip(140,90,.12);return false}
  p.fus--;p.vy=-980;bip(200,1300,.4,'triangle',.09);bruit(.3,.12,2500);boum(p.x,p.y+6,60,20);
  for(let i=0;i<14;i++)parts.push({x:p.x+rnd(-8,8),y:p.y,vx:rnd(-60,60),vy:rnd(100,380),t:rnd(.2,.5),T:.5,c:['#facc32','#f48020','#fff4dc'][i%3],s:8,g:0,f:2});return true},
 doubleSaut(p){p.vy=-700;bip(420,900,.14);pouf(p.x,p.y,7,'#ffe0a0');colore(p.x,p.y-20,110,'entaille',p.d*-.8);return true}
};
const ATTAQUES={ // duree, portee devant le héros, hauteur visée
 baton:{duree:.3,portee:104,y:46,degats:1,son(){bip(300,120,.12,'sawtooth',.05);bruit(.12,.06,5000)}},
 coup:{duree:.22,portee:74,y:24,degats:1,son(){bip(500,200,.09,'square',.05)},couleur(p){colore(p.x+p.d*55,p.y-30,125,'entaille',p.d*.7);eclat(p.x+p.d*50,p.y-30,p.d*.7,62)}}
};
function explose(x,y){boum(x,y,120);for(const e of ennemis)if(!e.mort&&Math.hypot(e.x-x,e.y-26-y)<105)toucheEnnemi(e,2);
  const a=Math.floor((x-70)/T),b=Math.floor((x+70)/T);let casse=false;
  for(let i=a;i<=b;i++)for(let j=0;j<H;j++)if(at(i,j)==3&&Math.abs(j*T+24-y)<130)casse=true;
  if(casse){for(let j=0;j<H;j++)for(let i=a;i<=b;i++)if(at(i,j)==3){map[j][i]=0;pouf(i*T+24,j*T+40,10,'#a98aa4')}[523,659,784,1046].forEach((f,i)=>bip(f,f,.14,'square',.05,i*.08))}}
function eclat(x,y,a,l){for(let i=-6;i<=6;i++)parts.push({x:x+Math.cos(a)*l*i/6,y:y+Math.sin(a)*l*i/6,vx:0,vy:0,t:.22-Math.abs(i)*.015,T:.22,c:i%2?'#fff':'#9ff0dc',s:9-Math.abs(i),g:0,f:0})}
const TIRS={
 fusee:{cout:1,attente:.28,vitesse:640,duree:1.1,y:52,x:46,image:()=>S.fusee,son(){bip(300,1400,.35,'triangle',.08)},
  trainee(t){parts.push({x:t.x-t.d*24,y:t.y+rnd(-3,3),vx:-t.vx*.1,vy:rnd(-20,20),t:.3,T:.3,c:Math.random()>.5?'#facc32':'#f48020',s:7,g:0,f:2})},
  fin(t){explose(t.x,t.y)}},
 shuriken:{cout:0,attente:.38,vitesse:760,duree:.5,y:26,x:26,image:t=>t.t*16%2<1?S.shuriken:S.shuriken2,son(){bip(1200,700,.08,'square',.04)},
  trainee(){},
  fin(t,e){const l=Math.abs(t.x-t.x0)/2+50;colore((t.x+t.x0)/2,t.y,l,'entaille',t.d*-.06);eclat((t.x+t.x0)/2,t.y,t.d*-.06,l*.9);if(e)toucheEnnemi(e,1);pouf(t.x,t.y+6,4,'#c8ccd8')}}
};
let tirs=[];
function pasTirs(dt){tirs=tirs.filter(t=>{const d=TIRS[t.k];t.t-=dt;t.x+=t.vx*dt;d.trainee(t);
  const e=ennemis.find(e=>!e.mort&&Math.abs(e.x-t.x)<36&&t.y>e.y-ENNEMIS[e.k].h-6&&t.y<e.y+10);
  if(e||t.t<=0||solide(t.x+t.d*16,t.y)){d.fin(t,e);return false}return true})}
