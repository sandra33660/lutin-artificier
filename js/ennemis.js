/* Les ennemis. Pour en ajouter un : une entrée ici, une image dans S (dessins.js), et son nom dans un niveau.
   pv : coups à encaisser   h : hauteur   vol : flotte   bouge : son comportement */
const marche=(e,v,dt)=>{e.x+=e.d*v*dt;if(e.x<e.a){e.x=e.a;e.d=1}if(e.x>e.b){e.x=e.b;e.d=-1}};
const ENNEMIS={
 goutte:{pv:1,h:46,image:()=>S.goutte,bouge(e,dt){marche(e,70,dt)}},
 cloche:{pv:1,h:46,vol:150,image:e=>Math.sin(e.t*14)>0?S.cloche2:S.cloche,
  bouge(e){e.x=e.x0+Math.sin(e.t*.9)*130;e.y=e.y0+Math.sin(e.t*2.3)*46+30;e.d=Math.cos(e.t*.9)>0?1:-1}},
 eteignoir:{pv:2,h:80,image:()=>S.eteignoir,
  bouge(e,dt){if(e.y>=e.sol){if(e.t>1.5){e.t=0;e.vy=-620;e.d=Math.sign(h.x-e.x)||1}}else marche(e,130,dt);
   e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol)e.vy=0}}
};
function nouvelEnnemi(n,k,x,[a,b,r]){const d=ENNEMIS[k],y=r*T-(d.vol||0);return{n,k,x,y,x0:x,y0:y,a:a*T+26,b:(b+1)*T-26,d:-1,vy:0,sol:r*T,pv:d.pv,t:rnd(0,6),f:0}}
function toucheEnnemi(e,degats){e.pv-=degats;e.f=.15;
  if(e.pv<=0){e.mort=1;tues.push(e.n);boum(e.x,e.y-26,80,30);score+=2;bip(500,900,.12)}else{e.x+=h.d*20;bip(220,160,.1)}}
function pasEnnemis(dt){
  for(const e of ennemis){if(e.mort)continue;const d=ENNEMIS[e.k];e.t+=dt;e.f=Math.max(0,e.f-dt);if(Math.abs(e.x-h.x)>1100)continue;
    d.bouge(e,dt);
    if(etat=='jeu'&&!finT&&!h.mort&&Math.abs(e.x-h.x)<h.def.l+21&&h.y>e.y-d.h&&h.y-h.def.h<e.y){
      if(h.vy>60&&h.y<e.y-d.h+34){h.vy=Actions.tenue('sauter')?-760:-480;h.air=true;toucheEnnemi(e,1)}else if(h.att<=0)blesse(Math.sign(h.x-e.x)||1)}}
  ennemis=ennemis.filter(e=>!e.mort);
}
