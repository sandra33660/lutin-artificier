/* Les pouvoirs, réutilisables par tous les héros. Chacun reçoit le héros p.
   AIR : appui sur sauter en l'air (renvoie true s'il a servi)   ATTAQUES : au corps à corps   TIRS : à distance */
const AIR={
 plane(p){p.plane=true;p.vy=Math.min(p.vy,-260);bip(500,760,.2,'triangle',.06);for(let i=0;i<8;i++)parts.push({x:p.x+rnd(-30,30),y:p.y-70,vx:rnd(-70,70),vy:rnd(-20,60),t:.7,T:.7,c:i%3?'#8fd048':'#ff9ac4',s:6,g:60,f:2});return true}, // plane tant qu'on garde Sauter appuyé
 sautFusee(p){if(p.fus<1){bip(140,90,.12);return false}
  p.fus--;p.vy=-980;bip(200,1300,.4,'triangle',.09);bruit(.3,.12,2500);boum(p.x,p.y+6,60,20);
  for(let i=0;i<14;i++)parts.push({x:p.x+rnd(-8,8),y:p.y,vx:rnd(-60,60),vy:rnd(100,380),t:rnd(.2,.5),T:.5,c:['#facc32','#f48020','#fff4dc'][i%3],s:8,g:0,f:2});return true},
 pilon(p){p.pilon=true;p.vy=900;p.vx*=.3;bip(700,160,.25,'triangle',.08);return true}, // retombe de tout son poids
 doubleSaut(p){p.vy=-700;bip(420,900,.14);pouf(p.x,p.y,7,'#ffe0a0');colore(p.x,p.y-20,110,'entaille',p.d*-.8);return true}
};
const ATTAQUES={ // duree, portee devant le héros, hauteur visée
 feuilles:{duree:.34,portee:112,y:44,degats:1,son(){bip(360,180,.14,'triangle',.08);bruit(.14,.05,3500)},couleur(p){colore(p.x+p.d*60,p.y-44,120)}},
 poing:{duree:.34,portee:96,y:44,degats:2,son(){bip(220,90,.16,'square',.06);bruit(.1,.08,1500)},couleur(p){colore(p.x+p.d*60,p.y-44,115,'flocon')}},
 baton:{duree:.3,portee:104,y:46,degats:1,son(){bip(300,120,.12,'sawtooth',.05);bruit(.12,.06,5000)}},
 coup:{duree:.22,portee:74,y:24,degats:1,son(){bip(500,200,.09,'square',.05)},couleur(p){colore(p.x+p.d*55,p.y-30,125,'entaille',p.d*.7);eclat(p.x+p.d*50,p.y-30,p.d*.7,62)}}
};
function explose(x,y){toucheGrand(x,y,100);exploseMecas(x,y);boum(x,y,120);for(const e of ennemis)if(!e.mort&&Math.hypot(e.x-x,e.y-26-y)<105)toucheEnnemi(e,2);
  const a=Math.floor((x-70)/T),b=Math.floor((x+70)/T);let casse=false;
  for(let i=a;i<=b;i++)for(let j=0;j<H;j++)if(at(i,j)==3&&Math.abs(j*T+24-y)<130)casse=true;
  if(casse){for(let j=0;j<H;j++)for(let i=a;i<=b;i++)if(at(i,j)==3){map[j][i]=0;pouf(i*T+24,j*T+40,10,'#a98aa4')}[523,659,784,1046].forEach((f,i)=>bip(f,f,.14,'square',.05,i*.08))}}
function eclat(x,y,a,l){for(let i=-6;i<=6;i++)parts.push({x:x+Math.cos(a)*l*i/6,y:y+Math.sin(a)*l*i/6,vx:0,vy:0,t:.22-Math.abs(i)*.015,T:.22,c:i%2?'#fff':'#9ff0dc',s:9-Math.abs(i),g:0,f:0})}
const TIRS={
 racines:{cout:0,attente:.9,pose(p){ // un pont de racines devant soi : au-dessus d'un trou il est à plat, sinon c'est une marche
   if(eveilleGraine(p)||toucheePousse(p))return;const long=amelioree('racines'),w=long?264:176,x=p.x+p.d*(30+w/2),c=Math.floor((p.x+p.d*118)/T),l=Math.floor((p.y+6)/T);let vide=true;for(let y=l;y<=l+1;y++)if(at(c,y)&&at(c,y)<EAU)vide=false;
   const y=vide?p.y:p.y-74;if(solide(p.x+p.d*118,y-8)||solide(p.x+p.d*118,y-40)){bip(140,90,.12);return}
   mobiles=mobiles.filter(m=>!m.pont);mobiles.push({x:x-w/2,x0:x-w/2,y,w,c:0,dx:0,pont:long?10:6,age:0,d:p.d});
   bruit(.3,.12,700);bip(120,300,.3,'triangle',.09);for(let i=0;i<5;i++)pouf(x+(i-2)*w/5,y+70,3,'#a98a5c');colore(x,y,long?200:150);petales.push({x,y:y-26,t:0})}},
 souffle:{cout:0,attente:.5,vitesse:470,duree:.62,y:46,x:40,objet:t=>t.t>.45?'souffle1':t.t>.28?'souffle2':'souffle3',son(){bruit(.45,.09,2200);bip(900,1500,.3,'sine',.04)},
  trainee(t){const x=Math.floor(t.x/T),y=Math.floor(t.y/T);for(let j=y;j<=y+3;j++){const c=at(x,j);if(c==EAU||c==GELEE_EAU){geleEau(x,j);break}if(c&&c!=2)break}
   if(Math.random()<.5)parts.push({x:t.x-t.d*30,y:t.y+rnd(-16,16),vx:t.vx*.3,vy:rnd(-20,40),t:.4,T:.4,c:Math.random()>.5?'#fff':'#8fdcff',s:6,g:0,f:2})},
  fin(t,e){colore((t.x+t.x0)/2,t.y,Math.abs(t.x-t.x0)/2+60,'flocon');if(e)fige(e);const x=Math.floor((t.x+t.d*18)/T),y=Math.floor(t.y/T);if(at(x,y)==CASCADE)geleCascade(x,y)}},
 fusee:{cout:1,attente:.28,vitesse:640,duree:1.1,y:52,x:46,image:()=>S.fusee,son(){bip(300,1400,.35,'triangle',.08)},
  trainee(t){parts.push({x:t.x-t.d*24,y:t.y+rnd(-3,3),vx:-t.vx*.1,vy:rnd(-20,20),t:.3,T:.3,c:Math.random()>.5?'#facc32':'#f48020',s:7,g:0,f:2})},
  fin(t){explose(t.x,t.y)}},
 shuriken:{cout:0,attente:.38,vitesse:760,duree:.5,y:26,x:26,image:t=>t.t*16%2<1?S.shuriken:S.shuriken2,son(){bip(1200,700,.08,'square',.04)},
  trainee(){},
  fin(t,e){const l=Math.abs(t.x-t.x0)/2+50;colore((t.x+t.x0)/2,t.y,l,'entaille',t.d*-.06);eclat((t.x+t.x0)/2,t.y,t.d*-.06,l*.9);if(e)toucheEnnemi(e,1);pouf(t.x,t.y+6,4,'#c8ccd8')}}
};
let tirs=[],petales=[]; // petales : bouffées de fleurs, affichées par rendu.js
function pasTirs(dt){for(const q of petales)q.t+=dt;petales=petales.filter(q=>q.t<.6);tirs=tirs.filter(t=>{const d=TIRS[t.k];t.t-=dt;t.x+=t.vx*dt;d.trainee(t);
  const e=ennemis.find(e=>!e.mort&&Math.abs(e.x-t.x)<36&&t.y>e.y-ENNEMIS[e.k].h-6&&t.y<e.y+10&&!(t.k=='souffle'&&e.gel>0));
  if(toucheBoss(t.x,t.y,t.k=='fusee'?2:.5)){d.fin(t);return false}
  if(reveilleSables(t.x,t.y,46)){d.fin(t);return false}
  if(prison&&touchePrison(t.x,t.y)){d.fin(t);return false}
  if(e||t.t<=0||solide(t.x+t.d*16,t.y)&&!(t.k=='echo'&&(surBarriere(t.x+t.d*16,t.y)||surVitre(t.x+t.d*16,t.y)))){d.fin(t,e);return false}return true})}
