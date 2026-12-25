/* Les créatures corrompues. Elles ne meurent pas : on les libère, et elles repartent joyeuses.
   Pour en ajouter un : une entrée ici, une image dans S (dessins.js) et sa version libérée, et son nom dans un niveau.
   pv : coups à encaisser   h : hauteur   planche et ligne : où sont ses images (PLANCHES, dessins.js), avec cas(e) pour choisir la pose
   vol : flotte   bouge : son comportement */
const marche=(e,v,dt)=>{e.x+=e.d*v*dt;if(e.x<e.a){e.x=e.a;e.d=1}if(e.x>e.b){e.x=e.b;e.d=-1}};
const ENNEMIS={
 goutte:{pv:1,h:46,image:()=>S.goutte,bouge(e,dt){marche(e,70,dt)}},
 cloche:{pv:1,h:46,vol:150,image:e=>Math.sin(e.t*14)>0?S.cloche2:S.cloche,
  bouge(e){e.x=e.x0+Math.sin(e.t*.9)*130;e.y=e.y0+Math.sin(e.t*2.3)*46+30;e.d=Math.cos(e.t*.9)>0?1:-1}},
 eteignoir:{pv:2,h:80,image:()=>S.eteignoir,
  bouge(e,dt){if(e.y>=e.sol){if(e.t>1.5){e.t=0;e.vy=-620;e.d=Math.sign(h.x-e.x)||1}}else marche(e,130,dt);
   e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol)e.vy=0}},
 // royaume des confiseries
 bonbon:{pv:1,h:52,planche:'confiseries',ligne:0,cas:e=>Math.floor(e.x/22)&3,bouge(e,dt){ // fonce quand il voit le héros
   const vu=Math.abs(h.y-e.y)<70&&Math.abs(h.x-e.x)<260;if(vu&&!e.vu){e.d=Math.sign(h.x-e.x)||1;bip(300,520,.1,'square',.03)}e.vu=vu;marche(e,vu?185:75,dt)}},
 macaron:{pv:1,h:46,vol:120,planche:'confiseries',ligne:1,cas:e=>Math.floor(e.t*9)&3,
  bouge(e){e.x=e.x0+Math.sin(e.t*.8)*150;e.y=e.y0+Math.sin(e.t*1.6)*72;e.d=Math.cos(e.t*.8)>0?1:-1}},
 guimauve:{pv:2,h:62,planche:'confiseries',ligne:2,cas:e=>e.y<e.sol-4?2:e.t>.95?1:0,bouge(e,dt){ // se tasse, puis bondit vers le héros
   if(e.y>=e.sol){if(e.t>1.25){e.t=0;e.vy=-760;e.d=Math.sign(h.x-e.x)||1}}else marche(e,170,dt);
   e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol){if(e.vy>300)pouf(e.x,e.y,5,'#ffe4d0');e.vy=0}}},
 // cavernes de cristal
 chauve:{pv:1,h:50,vol:190,planche:'cavernes',ligne:0,cas:e=>Math.floor(e.t*8)&3,bouge(e,dt){ // plane, puis plonge vers le héros
   const pres=Math.abs(h.x-e.x)<190&&h.y>e.y-20;e.pl=clamp((e.pl||0)+(pres?1.3:-.8)*dt,0,1);
   const x=e.x0+Math.sin(e.t*.75)*170;e.d=Math.cos(e.t*.75)>0?1:-1;e.x=x;e.y=e.y0+Math.sin(e.t*2)*26+e.pl*120}},
 crabe:{pv:1,h:50,planche:'cavernes',ligne:1,cas:e=>e.t%2.4<1.5?Math.floor(e.x/16)&3:1,bouge(e,dt){if(e.t%2.4<1.5)marche(e,150,dt)}}, // court, s'arrête, repart
 golem:{pv:3,h:92,l:34,planche:'cavernes',ligne:2,cas:e=>Math.floor(e.x/26)&3,bouge(e,dt){const vu=Math.abs(h.y-e.y)<120&&Math.abs(h.x-e.x)<330;if(vu&&Math.abs(h.x-e.x)>30)e.d=Math.sign(h.x-e.x);marche(e,vu?80:42,dt)}}
};
function nouvelEnnemi(n,k,x,[a,b,r]){const d=ENNEMIS[k],y=r*T-(d.vol||0);return{n,k,x,y,x0:x,y0:y,a:a*T+26,b:(b+1)*T-26,d:-1,vy:0,sol:r*T,pv:d.pv,t:rnd(0,6),f:0}}
let libres=[]; // créatures libérées, en train de fêter ça
function libere(e){e.mort=1;sauves.push(e.n);score+=2;libres.push({k:e.k,x:e.x,y:e.y,sol:e.sol,t:0,d:e.d});
  colore(e.x,e.y-26,150);for(let i=0;i<16;i++)parts.push({x:e.x+rnd(-20,20),y:e.y-rnd(0,50),vx:rnd(-120,120),vy:rnd(-220,-60),t:rnd(.5,1),T:1,c:['#ff8ab0','#facc32','#fff4dc','#4fe0c0'][i%4],s:6,g:260,f:1});
  [660,880,1100].forEach((f,i)=>bip(f,f*1.1,.12,'triangle',.08,i*.07))}
function pasLibres(dt){for(const e of libres){e.t+=dt;if(e.t>1.5){e.x+=e.d*(ENNEMIS[e.k].vol?150:230)*dt;if(ENNEMIS[e.k].vol)e.y-=170*dt}
    if(Math.random()<dt*7)parts.push({x:e.x+rnd(-22,22),y:e.y-rnd(20,60),vx:0,vy:-50,t:.6,T:.6,c:Math.random()>.5?'#ff8ab0':'#facc32',s:6,g:0,f:0})}
  libres=libres.filter(e=>e.t<3.2)}
function toucheEnnemi(e,degats){if(e.gel>0){e.pv=0;givre(e.x,e.y-30,22);bruit(.15,.12,3500)}e.pv-=degats;e.f=.15;
  if(e.pv<=0)libere(e);else{e.x+=h.d*20;bip(220,160,.1)}}
function pasEnnemis(dt){
  for(const e of ennemis){if(e.mort)continue;const d=ENNEMIS[e.k];e.t+=dt;e.f=Math.max(0,e.f-dt);if(Math.abs(e.x-h.x)>1100)continue;
    if(e.gel>0){e.gel-=dt;e.t-=dt;continue}
    d.bouge(e,dt);
    if(etat=='jeu'&&!finT&&!h.mort&&Math.abs(e.x-h.x)<h.def.l+(d.l||21)&&h.y>e.y-d.h&&h.y-h.def.h<e.y){
      if(h.vy>60&&!h.pilon&&h.y<e.y-d.h+34){h.vy=Actions.tenue('sauter')?-760:-480;h.air=true;toucheEnnemi(e,1)}else if(h.att<=0&&!h.pilon)blesse(Math.sign(h.x-e.x)||1)}}
  ennemis=ennemis.filter(e=>!e.mort);
}
