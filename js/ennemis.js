/* Les créatures corrompues. Elles ne meurent pas : on les libère, et elles repartent joyeuses.
   Pour en ajouter un : une entrée ici, une image dans S (dessins.js) et sa version libérée, et son nom dans un niveau.
   pv : coups à encaisser   h : hauteur   planche et ligne : où sont ses images (PLANCHES, dessins.js), avec cas(e) pour choisir la pose ; special(t) : quand, une fois libérée, elle prend sa pose spéciale (case 7)
   vol : flotte   bouge : son comportement */
const marche=(e,v,dt)=>{e.x+=e.d*v*dt;if(e.x<e.a){e.x=e.a;e.d=1}if(e.x>e.b){e.x=e.b;e.d=-1}};
const ENNEMIS={
 // royaume des Étincelles
 flamme:{pv:1,h:46,planche:'etincelles',ligne:0,cas:e=>e.y<e.sol-3?7:Math.floor(e.t*7)&3,bouge(e,dt){ // avance par petits bonds
   if(e.y>=e.sol&&e.t%1.6<.05)e.vy=-330;marche(e,70,dt);e.vy+=1300*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol&&e.vy>0)e.vy=0}},
 scarabee:{pv:1,h:46,planche:'etincelles',ligne:1,roule:e=>e.t%3.4>2.3,cas:e=>e.t%3.4>2.3?7:Math.floor(e.x/16)&3,bouge(e,dt){marche(e,e.t%3.4>2.3?210:65,dt)}}, // se met en boule et fonce
 fusee:{pv:1,h:40,l:30,vol:165,planche:'etincelles',ligne:5,cas:e=>Math.floor(e.t*8)&3,
  bouge(e){e.x=e.x0+Math.sin(e.t*.9)*140;e.y=e.y0+Math.sin(e.t*2.3)*46+30;e.d=Math.cos(e.t*.9)>0?1:-1}},
 automate:{pv:2,h:80,planche:'etincelles',ligne:4,cas:e=>e.y<e.sol-3?7:e.t>1.1?1:0,
  bouge(e,dt){if(e.y>=e.sol){if(e.t>1.5){e.t=0;e.vy=-620;e.d=Math.sign(h.x-e.x)||1;bip(240,520,.12,'triangle',.04)}}else marche(e,130,dt);
   e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol)e.vy=0}},
 bombe:{pv:1,h:54,planche:'etincelles',ligne:3,bouquet:true,cas:e=>e.meche>0?4+(Math.floor(e.meche*12)&1):Math.floor(e.x/14)&3,bouge(e,dt){
   // allume sa mèche quand on approche, explose, puis revient ; touchée à temps, elle devient un bouquet
   if(e.meche>0){e.meche-=dt;if(Math.floor(e.meche*8)!=Math.floor((e.meche+dt)*8)){e.f=.06;bip(900,900,.04,'square',.04)}
     if(e.meche<=0){bruit(.4,.2,900);secoue=calme?0:6;for(let i=0;i<26;i++)parts.push({x:e.x,y:e.y-26,vx:rnd(-280,280),vy:rnd(-280,90),t:rnd(.3,.7),T:.7,c:['#6a5a88','#3a2c52','#ff8a2a'][i%3],s:12,g:0,f:3});
       if(Math.hypot(h.x-e.x,h.y-40-(e.y-26))<100&&!h.mort&&etat=='jeu')blesse(Math.sign(h.x-e.x)||1);e.absent=4}
     return}
   if(Math.abs(h.x-e.x)<115&&Math.abs(h.y-e.y)<90)e.meche=1.1;else marche(e,60,dt)}},
 lave:{pv:3,h:92,l:34,planche:'etincelles',ligne:2,cas:e=>Math.floor(e.x/26)&3,bouge(e,dt){const vu=Math.abs(h.y-e.y)<120&&Math.abs(h.x-e.x)<300;if(vu&&Math.abs(h.x-e.x)>30)e.d=Math.sign(h.x-e.x);marche(e,vu?70:38,dt)}},
 // royaume des confiseries
 bonbon:{pv:1,h:52,planche:'confiseries',ligne:0,cas:e=>Math.floor(e.x/22)&3,bouge(e,dt){ // fonce quand il voit le héros
   const vu=Math.abs(h.y-e.y)<70&&Math.abs(h.x-e.x)<260;if(vu&&!e.vu){e.d=Math.sign(h.x-e.x)||1;bip(300,520,.1,'square',.03)}e.vu=vu;marche(e,vu?185:75,dt)}},
 macaron:{pv:1,h:46,vol:120,planche:'confiseries',ligne:1,cas:e=>Math.floor(e.t*9)&3,
  bouge(e){e.x=e.x0+Math.sin(e.t*.8)*150;e.y=e.y0+Math.sin(e.t*1.6)*72;e.d=Math.cos(e.t*.8)>0?1:-1}},
 guimauve:{pv:2,h:62,planche:'confiseries',ligne:2,cas:e=>e.y<e.sol-4?2:e.t>.95?1:0,bouge(e,dt){ // se tasse, puis bondit vers le héros
   if(e.y>=e.sol){if(e.t>1.25){e.t=0;e.vy=-760;e.d=Math.sign(h.x-e.x)||1}}else marche(e,170,dt);
   e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol){if(e.vy>300)pouf(e.x,e.y,5,'#ffe4d0');e.vy=0}}},
 // forêt enchantée
 ronce:{pv:1,h:54,l:26,planche:'foret',ligne:0,cas:e=>e.pique>.75?7:e.pique>.35?4:Math.floor(e.t*3)&1,bouge(e,dt){ // se hérisse quand on approche : on ne peut plus lui sauter dessus
   const pres=Math.abs(h.x-e.x)<150&&Math.abs(h.y-e.y)<110;e.pique=clamp((e.pique||0)+(pres?1.6:-1.2)*dt,0,1);e.d=Math.sign(h.x-e.x)||1}},
 papillon:{pv:1,h:44,vol:150,planche:'foret',ligne:1,cas:e=>Math.floor(e.t*9)&3,
  bouge(e){e.x=e.x0+Math.sin(e.t*.7)*130;e.y=e.y0+Math.sin(e.t*2.1)*40+Math.sin(e.t*.9)*46;e.d=Math.cos(e.t*.7)>0?1:-1}},
 champignon:{pv:1,h:70,planche:'foret',ligne:2,rebond:-900,cas:e=>Math.floor(e.x/14)&3,bouge(e,dt){marche(e,55,dt)}}, // se promène ; sauter sur son chapeau propulse très haut
 herisson:{pv:1,h:60,l:28,planche:'foret',ligne:3,cas:e=>Math.floor(e.x/18)&3,bouge(e,dt){ // trottine, puis détale par à-coups
   marche(e,e.t%2.6>1.7?190:60,dt)}},
 // cavernes de cristal
 chauve:{pv:1,h:50,vol:190,planche:'cavernes',ligne:0,cas:e=>Math.floor(e.t*8)&3,bouge(e,dt){ // plane, puis plonge vers le héros
   const pres=Math.abs(h.x-e.x)<190&&h.y>e.y-20;e.pl=clamp((e.pl||0)+(pres?1.3:-.8)*dt,0,1);
   const x=e.x0+Math.sin(e.t*.75)*170;e.d=Math.cos(e.t*.75)>0?1:-1;e.x=x;e.y=e.y0+Math.sin(e.t*2)*26+e.pl*120}},
 crabe:{pv:1,h:50,planche:'cavernes',ligne:1,cas:e=>e.t%2.4<1.5?Math.floor(e.x/16)&3:1,bouge(e,dt){if(e.t%2.4<1.5)marche(e,150,dt)}}, // court, s'arrête, repart
 golem:{pv:3,h:92,l:34,planche:'cavernes',ligne:2,cas:e=>Math.floor(e.x/26)&3,bouge(e,dt){const vu=Math.abs(h.y-e.y)<120&&Math.abs(h.x-e.x)<330;if(vu&&Math.abs(h.x-e.x)>30)e.d=Math.sign(h.x-e.x);marche(e,vu?80:42,dt)}}
};
function nouvelEnnemi(n,k,x,[a,b,r]){const d=ENNEMIS[k],y=r*T-(d.vol||0);return{n,k,x,y,x0:x,y0:y,a:a*T+26,b:(b+1)*T-26,d:-1,vy:0,sol:r*T,pv:d.pv,t:rnd(0,6),f:0}}
let libres=[]; // créatures libérées, en train de fêter ça
function libere(e){e.mort=1;mercis(e);sauves.push(e.n);if(NOMS_CREATURES[e.k]&&!N.ecole)rencontre(e.k);score+=2;if(ENNEMIS[e.k].bouquet){boum(e.x,e.y-150,150,56);feux.push({x:e.x,y:e.y-150,t:0})}else libres.push({k:e.k,x:e.x,y:ENNEMIS[e.k].mur?e.sol:e.y,sol:e.sol,t:0,d:e.d});
  colore(e.x,e.y-26,150);for(let i=0;i<16;i++)parts.push({x:e.x+rnd(-20,20),y:e.y-rnd(0,50),vx:rnd(-120,120),vy:rnd(-220,-60),t:rnd(.5,1),T:1,c:['#ff8ab0','#facc32','#fff4dc','#4fe0c0'][i%4],s:6,g:260,f:1});
  [660,880,1100].forEach((f,i)=>bip(f,f*1.1,.12,'triangle',.08,i*.07))}
function pasLibres(dt){for(const e of libres){e.t+=dt;if(e.t>1.5){e.x+=e.d*(ENNEMIS[e.k].vol?150:230)*dt;if(ENNEMIS[e.k].vol)e.y-=170*dt}
    if(Math.random()<dt*7)parts.push({x:e.x+rnd(-22,22),y:e.y-rnd(20,60),vx:0,vy:-50,t:.6,T:.6,c:Math.random()>.5?'#ff8ab0':'#facc32',s:6,g:0,f:0})}
  libres=libres.filter(e=>e.t<3.2)}
function toucheEnnemi(e,degats){if(e.gel>0){e.pv=0;givre(e.x,e.y-30,22);bruit(.15,.12,3500)}e.pv-=degats;e.f=.15;
  if(e.pv<=0)libere(e);else{e.x+=h.d*20;bip(220,160,.1)}}
function pasEnnemis(dt){const vif=dt*tempoIci();
  for(const e of ennemis){if(e.mort)continue;const d=ENNEMIS[e.k];if(e.absent>0){e.absent-=dt;e.y=-9999;if(e.absent<=0){e.x=e.x0;e.y=e.sol;pouf(e.x,e.y,8)}continue}e.t+=vif;e.f=Math.max(0,e.f-dt);if(Math.abs(e.x-h.x)>1100)continue;
    if(e.gel>0){e.gel-=dt;e.t-=vif;continue}
    d.bouge(e,vif);
    if(etat=='jeu'&&!finT&&!h.mort&&Math.abs(e.x-h.x)<h.def.l+(d.l||21)&&h.y>e.y-d.h&&h.y-h.def.h<e.y){
      if(h.vy>60&&!h.pilon&&!(e.pique>.75)&&h.y<e.y-d.h+34){h.vy=d.rebond||(Actions.tenue('sauter')?-760:-480);h.air=true;toucheEnnemi(e,1)}else if(h.att<=0&&!h.pilon)blesse(Math.sign(h.x-e.x)||1)}}
  ennemis=ennemis.filter(e=>!e.mort);
}
