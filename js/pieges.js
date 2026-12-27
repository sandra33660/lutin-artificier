/* Les pièges et les obstacles. Tous s'annoncent avant d'agir, coûtent un cœur au plus, et aucun ne ferme jamais le chemin.
   PIEGES[niveau] : listes de
   ['jet', colonne, hauteur, période, décalage]     jaillit du sol : étincelles, soda bouillant, ronces, épines, pulsations
   ['roue', de, à]                                  roule au sol : engrenage qui va et vient ; dans les Sables, un rocher qui repart toujours de la droite
   ['cycle', de, à, ligne, décalage]                plateforme qui se range puis revient
   ['cede', de, à, ligne]                           plateforme qui s'effondre peu après qu'on y a posé le pied, puis revient
   ['colle', de, à]                                 caramel qui ralentit ; dans les Sables, sable mouvant où l'on s'enfonce
   ['cristal', colonne]                             tremble quand on approche, puis éclate
   ['plante', colonne]                              se referme sur ce qui s'attarde dessus
   ['liane', colonne, ligne, longueur]              se balance : on s'y accroche en sautant, on repart en sautant
   ['nuage', de, à]                                 cauchemar qui dérive en montant et descendant
   ['vent', de, à, force]                           rafales
   ['onde', colonne, sens, portée]                  enceinte qui envoie une onde au ras du sol */
const PIEGES={
 village1:[['jet',60,2,3.6],['jet',112,2,3.6],['cycle',113,116,5],['jet',145,2,3.2]],
 village2:[['jet',10,2,3.4],['cycle',154,156,11],['jet',88,2,3.2],['jet',129,2,3.2],['jet',156,2,3],['jet',159,2,3,1.5]],
 village3:[['jet',14,2,3.2],['cycle',43,45,12],['jet',43,2,3],['roue',78,82],['jet',130,2,3]],
 confiseries1:[['colle',32,34],['colle',73,76],['jet',102,2,3.4],['cede',159,161,8],['jet',164,2,3.2],['colle',179,182]],
 confiseries2:[['colle',10,13],['cede',26,28,11],['jet',39,2,3.2],['cede',118,120,9],['jet',87,2,3],['colle',129,132],['jet',142,2,3],['jet',145,2,3,1.5]],
 confiseries3:[['jet',9,2,3.2],['colle',32,35],['cede',34,36,11],['jet',63,2,3],['jet',110,2,3],['colle',134,136],['jet',149,2,3],['jet',152,2,3,1.5]],
 confiseries4:[['jet',8,2,3],['cede',32,34,11],['jet',36,2,3],['cede',106,108,21],['colle',109,111],['cede',112,114,18],['jet',119,2,3]],
 cavernes1:[['cristal',70],['cristal',116],['cristal',40],['cristal',186]],
 cavernes2:[['cristal',60],['cristal',94],['cristal',107],['cristal',114],['cede',137,139,11],['cede',152,154,10],['cristal',154],['cristal',163]],
 cavernes3:[['cristal',9],['cristal',46],['cristal',81],['cristal',88],['cristal',117],['cede',128,130,15],['cristal',129],['cristal',147]],
 cavernes4:[['cristal',11],['cristal',21],['cristal',48],['cede',103,105,16],['cristal',124],['cede',135,137,16],['cristal',157]],
 foret1:[['jet',13,2,3.6],['liane',22,3,6],['liane',52,2,6],['plante',62],['plante',91],['jet',98,2,3.4],['cede',101,103,10],['jet',127,2,3.2],['plante',133]],
 foret2:[['plante',12],['jet',25,2,3.2],['jet',68,2,3],['liane',118,4,6],['plante',126],['plante',144],['jet',148,2,3]],
 foret3:[['plante',12],['jet',25,2,3.2],['plante',47],['jet',51,2,3],['jet',60,2,3],['plante',67],['jet',78,2,3],['plante',83],['cede',87,89,14],['jet',98,2,3],['plante',113],['jet',129,2,3],['plante',135],['jet',143,2,3]],
 foret4:[['plante',22],['cede',26,28,13],['cede',52,54,10],['jet',67,2,3],['jet',88,2,3],['cede',99,101,11],['plante',110],['plante',143],['jet',149,2,3]],
 songes1:[['cede',28,30,9],['nuage',79,84],['nuage',105,110],['cede',126,128,9],['nuage',126,132]],
 songes2:[['nuage',20,25],['cede',47,49,5],['nuage',66,71],['nuage',109,113],['cede',126,128,8],['nuage',140,146]],
 songes3:[['nuage',8,13],['nuage',124,129],['cede',138,140,10],['nuage',139,146]],
 songes4:[['cede',10,12,14],['nuage',23,28],['nuage',58,63],['nuage',115,120],['cede',130,132,14],['nuage',131,137],['cede',136,138,11]],
 songes5:[['nuage',134,140]],
 sables1:[['colle',25,28],['jet',37,2,3.6],['jet',57,2,3.4],['colle',80,83],['jet',96,2,3.2],['colle',126,129],['roue',131,137]],
 sables2:[['jet',10,2,3.2],['jet',22,2,3.2],['jet',66,2,3],['jet',128,2,3],['colle',142,145],['jet',148,2,3]],
 sables3:[['jet',10,2,3],['colle',23,26],['roue',37,43],['jet',49,2,3],['jet',105,2,3],['jet',120,2,3],['colle',134,137],['jet',142,2,3]],
 sables4:[['jet',10,2,3],['vent',43,58,-120],['colle',56,58],['vent',103,116,-120],['vent',139,158,-130],['colle',143,146],['roue',155,160]],
 sables5:[['jet',64,2,3.2]],
 melodies1:[['jet',27,2,3.6],['jet',44,2,3.6],['onde',61,-1,10],['onde',109,-1,7]],
 melodies2:[['jet',14,2,3.2],['jet',98,2,3],['onde',126,-1,7]],
 melodies3:[['jet',10,2,3],['jet',17,2,3],['jet',93,2,3],['jet',111,2,3],['onde',116,-1,6]],
 melodies4:[['jet',7,2,3],['jet',57,2,3],['jet',107,2,3],['onde',113,-1,6]]
};
/* pour le menu Pause : une phrase seulement si on la demande */
const CONSEILS={jet:'Ça s’allume au sol juste avant de jaillir. Attends la fin, puis passe.',roue:'Ce qui roule se saute, au bon moment.',cycle:'Cette plateforme clignote avant de se ranger.',cede:'Cette plateforme ne tient pas longtemps : saute vite !',cristal:'Un cristal qui tremble va éclater. Éloigne-toi, ou passe en courant.',plante:'Cette plante se referme sur ceux qui s’attardent.',liane:'Saute vers la liane pour t’y accrocher, puis saute encore pour repartir.',nuage:'Le nuage monte et descend : passe dessous ou saute par-dessus.',vent:'Le vent souffle par rafales. Avance quand il se calme.',onde:'Saute par-dessus l’onde.'};
const conseilPiege=()=>{const p=pieges.filter(p=>Math.abs(p.x-h.x)<p.l+7*T&&Math.abs(p.y-h.y)<7*T).sort((a,b)=>Math.abs(a.x-h.x)-a.l-Math.abs(b.x-h.x)+b.l)[0];return p&&(p.k=='colle'?N.theme=='sables'?'Ne reste pas immobile dans ce sable, ou tu t’enfonces.':'Le caramel colle : on y marche lentement, on y saute moins haut.':CONSEILS[p.k])};
let pieges=[];
function preparePieges(){pieges=(PIEGES[N.id]||[]).map(([k,a,b,c,d])=>{
  const large=['roue','colle','nuage','vent','cede','cycle'].includes(k),x=large?(a+b+1)/2*T:(a+.5)*T,p={k,x,l:large?(b-a+1)/2*T:24,a:a*T,b:(b+1)*T,y:(N.sol.find(s=>a>=s[0]&&a<=s[1])?.[2]||0)*T,t:0,on:false};
  if(k=='jet')Object.assign(p,{haut:b*T,per:c,dec:d||0});
  if(k=='cede'||k=='cycle')Object.assign(p,{y:c*T,r:c,c0:a,c1:b,dec:d||0,la:true});
  if(k=='liane')Object.assign(p,{y:b*T,long:c*T,ang:0,repos:0});
  if(k=='vent')p.force=c;if(k=='onde')Object.assign(p,{sens:b,portee:c*T,ox:null});if(k=='roue'){p.rx=N.theme=='sables'?p.b-20:p.a+30;p.d=1;p.rot=0}
  return p})}
const versHeros=x=>Math.sign(h.x-x)||1,entend=(p,d=460)=>Math.abs(p.x-h.x)<d&&Math.abs(p.y-h.y)<420;
const posePlanche=(p,v)=>{p.la=v;for(let x=p.c0;x<=p.c1;x++)map[p.r][x]=v?2:0};
const touchePiege=(x,y0,y1,l)=>!h.mort&&!h.liane&&!h.mortier&&Math.abs(h.x-x)<h.def.l+l&&h.y>y0&&h.y-h.def.h<y1;
const surPlanche=p=>h.sol&&!h.mob&&Math.abs(h.y-p.y)<3&&h.x>p.a-12&&h.x<p.b+12;
/* le sol qui colle : [vitesse, saut] */
function freinPiege(p){if(p.sol)for(const q of pieges)if(q.k=='colle'&&Math.abs(p.y-q.y)<3&&p.x>q.a&&p.x<q.b)return N.theme=='sables'?[.62,.88]:[.5,.86];return[1,1]}
function pasPieges(dt){
  if(finT)return;h.enlise=h.enlise||0;let mouvant=false;
  for(const p of pieges){p.t+=dt;if(p.k=='jet'){const q=((temps+p.dec)%p.per+p.per)%p.per/p.per,avant=p.on;p.on=q<.32;p.alerte=q>.74?(q-.74)/.26:0;p.q=q;if(p.on&&!avant&&entend(p)){bruit(.16,.05,2200);p.k0=temps}
      if(p.on&&touchePiege(p.x,p.y-p.haut*Math.min(1,q/.05),p.y+6,13))blesse(versHeros(p.x))}
    else if(p.k=='roue'){if(N.theme=='sables'){p.rx-=150*dt;p.rot-=150*dt/24;if(p.rx<p.a+20){pouf(p.rx,p.y-20,10,'#d8a868');p.rx=p.b-20;p.repos=1.6}if(p.repos>0){p.repos-=dt;p.rx=p.b-20}}
      else{p.rx+=p.d*105*dt;p.rot+=p.d*105*dt/24;if(p.rx>p.b-28)p.d=-1;if(p.rx<p.a+28)p.d=1}
      if(!(p.repos>0)&&touchePiege(p.rx,p.y-38,p.y+4,14))blesse(versHeros(p.rx))}
    else if(p.k=='cycle'){const q=((temps+p.dec)%4.4+4.4)%4.4;p.alerte=q>2.3&&q<3;const la=q<3;if(la!=p.la){if(la&&dansPlanche(p))continue;posePlanche(p,la);if(entend(p))bip(la?420:260,la?620:140,.08,'square',.03)}}
    else if(p.k=='cede'){if(p.la){if(p.chute==null&&surPlanche(p)){p.chute=.85;if(entend(p))bruit(.2,.06,900)}
        if(p.chute!=null&&(p.chute-=dt)<=0){p.chute=null;p.retour=2.4;posePlanche(p,false);for(let x=p.a+12;x<p.b;x+=24)pouf(x,p.y+10,3,TEINTE_CEDE[N.theme]?.[1]||'#fff');bruit(.2,.09,600)}}
      else if((p.retour-=dt)<=0&&!dansPlanche(p))posePlanche(p,true)}
    else if(p.k=='colle'){if(N.theme=='sables'&&h.sol&&Math.abs(h.y-p.y)<3&&h.x>p.a&&h.x<p.b&&!h.mort){mouvant=true;h.enlise+=dt/(Math.abs(h.vx)>60?3.4:1.7);if(h.enlise>=1){h.enlise=0;const g=h.x<p.x;h.x=g?p.a-26:p.b+26;h.vx=0;blesse(g?-1:1)}}}
    else if(p.k=='cristal'){if(!p.etat){if(Math.abs(h.x-p.x)<105&&h.y>p.y-3.2*T&&h.y<p.y+T&&!h.mort){p.etat='tremble';p.t=0;bip(1200,1500,.3,'triangle',.05)}}
      else if(p.etat=='tremble'&&p.t>.85){p.etat='eclate';p.t=0;givre(p.x,p.y-30,18);bruit(.18,.13,3800);if(Math.hypot(h.x-p.x,h.y-30-(p.y-30))<92&&!h.mort)blesse(versHeros(p.x))}
      else if(p.etat=='eclate'&&p.t>4.5&&Math.abs(h.x-p.x)>150)p.etat=null}
    else if(p.k=='plante'){const dessus=!h.mort&&Math.abs(h.x-p.x)<34&&h.y>p.y-30&&h.y<p.y+6;if(!p.etat){if(dessus){p.etat='alerte';p.t=0;bip(300,520,.2,'triangle',.05)}}
      else if(p.etat=='alerte'&&p.t>.6){p.etat='ferme';p.t=0;bruit(.08,.12,1400);if(!h.mort&&Math.abs(h.x-p.x)<36&&h.y>p.y-44&&h.y<p.y+6)blesse(versHeros(p.x))}
      else if(p.etat=='ferme'&&p.t>1.6)p.etat=null}
    else if(p.k=='liane'){p.repos-=dt;p.ang=.72*Math.sin(p.t*1.75);if(!h.liane&&!h.sol&&!h.mort&&h.mal<=0&&p.repos<=0){const[x,y]=boutLiane(p);if(Math.abs(h.x-x)<34&&Math.abs(h.y-h.def.h*.75-y)<46){h.liane=p;h.vx=h.vy=0;h.buf=0;h.pilon=false;h.plane=false;bip(330,440,.12,'triangle',.07)}}}
    else if(p.k=='nuage'){p.nx=p.x+Math.sin(p.t*.75)*(p.l-34);p.ny=p.y-92+Math.sin(p.t*1.5)*58;if(touchePiege(p.nx,p.ny-22,p.ny+20,20))blesse(versHeros(p.nx))}
    else if(p.k=='vent'){const q=p.t%5;p.on=q>1&&q<3.2;p.alerte=q>.3&&q<=1;if(p.on&&!h.mort&&!h.vole&&!h.liane&&!h.mortier&&h.x>p.a&&h.x<p.b&&h.y>p.y-9*T&&h.y<p.y+7*T){const dx=p.force*dt,s=Math.sign(dx);if(![4,h.def.h/2,h.def.h-3].some(o=>solide(h.x+dx+s*h.def.l,h.y-o)))h.x+=dx}
      if((p.on||p.alerte)&&!calme&&Math.random()<(p.on?.7:.25)&&Math.abs(h.x-p.x)<p.l+600){const x=clamp(h.x+rnd(-500,500),p.a,p.b);parts.push({x,y:h.y-rnd(-10,260),vx:p.force*(p.on?4:1.6),vy:rnd(-10,20),t:.8,T:.8,c:'#f4d49a',s:5,g:0,f:0})}}
    else if(p.k=='onde'){const q=p.t%4;p.alerte=q>3.1;if(p.ox==null&&q<.1&&p.t>1){p.ox=0;if(entend(p,700))bip(140,70,.25,'sine',.12)}if(p.ox!=null){p.ox+=235*dt;const x=p.x+p.sens*(30+p.ox);if(touchePiege(x,p.y-30,p.y+6,9))blesse(p.sens);if(p.ox>p.portee)p.ox=null}}}
  if(!mouvant)h.enlise=Math.max(0,h.enlise-dt*4)}
const dansPlanche=p=>h.x+h.def.l>p.a&&h.x-h.def.l<p.b&&h.y>p.y+1&&h.y-h.def.h<p.y+T;
const boutLiane=p=>[p.x+Math.sin(p.ang)*p.long,p.y+Math.cos(p.ang)*p.long];
/* accroché à une liane : on se balance avec elle, puis on saute */
function pasLiane(p,dt){const l=p.liane;for(const k of['att','tir','pose','mal','inv','buf','land','bloc','change'])p[k]=Math.max(0,p[k]-dt);
  if(p.mort||p.mal>0){p.liane=null;l.repos=.5;return}const[x,y]=boutLiane(l),d=Actions.tenue('droite')-Actions.tenue('gauche');p.x=x;p.y=y+p.def.h*.75;p.vx=p.vy=0;p.sol=false;p.mob=null;p.air=true;p.coy=0;p.accroche=0;if(d)p.d=d;colore(x,y,110);
  if(p.buf>0){p.buf=0;p.liane=null;l.repos=.5;const v=.72*1.75*Math.cos(l.t*1.75)*l.long*Math.cos(l.ang);p.vx=clamp(v*.8+d*p.def.vitesse*.9,-460,460);p.vy=-p.def.saut*.9;p.propulse=true;bip(260,560,.16)}
  interactions(p)}
/* ---------- dessin : par-dessus le voile gris, pour rester toujours lisible. On réemploie les objets des royaumes ; le reste est dessiné ici, en pixels de 3 ---------- */
const TEINTE_JET={etincelles:['#fff4b0','#ffb02a','#f0601c'],confiseries:['#ffffff','#ffb8dc','#f0609c'],melodies:['#ffffff','#7ce8ff','#b060f0']},TEINTE_CEDE={confiseries:[0,'#e0a058'],cavernes:[0,'#7cc8f0'],foret:[0,'#9a6a3c'],songes:[0,'#c8b0f0']};
const mouchete=(p,l,c)=>l.forEach(([x,y,a=1,b=1])=>p(c,x,y,a,b));
const DESSINS_PIEGES={
 grille:dessin(20,6,p=>{p('#6a4a3a',1,1,18,4);p('#a8743a',1,1,18,1);p('#4a3028',1,4,18,1);mouchete(p,[[4,2,2,2],[9,2,2,2],[14,2,2,2]],'#1d1220')}),
 bouche:dessin(20,6,p=>{p('#f0609c',1,1,18,4);p('#ffd0e8',2,1,16,1);p('#a83a6c',1,4,18,1);mouchete(p,[[5,2,10,2]],'#5a1c3c');mouchete(p,[[2,2,2,1],[16,3,2,1]],'#fff')}),
 dalle:dessin(20,6,p=>{p('#5a3c8c',1,1,18,4);p('#c8a040',1,1,18,1);p('#3a2060',1,4,18,1);mouchete(p,[[4,2,2,2],[9,2,2,2],[14,2,2,2]],'#7ce8ff')}),
 rocher:dessin(20,20,p=>{rond(p,'#a86c3c',10,10,8,8);rond(p,'#c88a50',9,8,6,5);rond(p,'#e4b078',8,6,3,2);mouchete(p,[[4,12,4,1],[7,13,1,3],[12,5,1,4],[13,8,3,1],[14,13,2,1],[11,15,3,1]],'#7a4626');mouchete(p,[[5,9,2,1],[12,11,2,1],[9,16,2,1]],'#e4b078')}),
 biscuit:dessin(50,9,p=>{p('#c87c3c',1,1,48,7);p('#e8b068',1,1,48,4);p('#f8d49c',2,1,46,1);p('#8a4a24',1,7,48,1);for(let x=5;x<47;x+=6)p('#a8602c',x,3,1,2);for(const x of[9,17,26,33,42])p('#5a2c1c',x,2+x%3,2,2);p('#c87c3c',1,1);p('#c87c3c',48,1)}),
 glacon:dessin(50,10,p=>{p('#5cb0e8',1,1,48,6);p('#a8e0fc',1,1,48,3);p('#fff',2,1,46,1);for(let x=3;x<47;x+=5)p('#7cc8f0',x,7,2,1+x%2);mouchete(p,[[10,2,1,3],[11,4,2,1],[13,5,1,2],[27,1,1,3],[26,4,1,2],[38,2,1,2],[39,4,1,3],[37,3,1,1]],'#2c6cac')}),
 branche:dessin(50,9,p=>{p('#7a4c2c',1,2,48,5);p('#a8703c',1,2,48,2);p('#4a2c1c',1,6,48,1);mouchete(p,[[8,4,6,1],[20,5,8,1],[34,4,7,1]],'#5a341c');mouchete(p,[[1,1,9,1],[14,1,7,1],[29,1,11,1],[45,1,4,1]],'#7cb04c');mouchete(p,[[3,2,3,1],[16,2,2,2],[33,2,4,1]],'#4c8a3c');p('#e8c890',1,3,1,3);p('#e8c890',48,3,1,3)}),
 planteOuverte:dessin(34,18,p=>{p('#2c6a34',12,15,10,2);for(const d of[0,1]){const m=(c,x,y,a,b)=>p(c,d?34-x-a:x,y,a,b);m('#4c9a3c',2,6,4,7);m('#4c9a3c',4,10,8,5);m('#4c9a3c',9,12,7,4);m('#7cc84c',2,7,1,5);m('#7cc84c',5,13,6,1);m('#d83c74',4,5,4,6);m('#d83c74',7,8,5,4);m('#d83c74',11,10,5,3);m('#f87ca0',5,6,2,4);m('#f87ca0',8,9,3,1);m('#a02454',12,12,4,1);m('#fff4dc',2,2,1,4);m('#fff4dc',5,2,1,3);m('#fff4dc',8,5,1,3);m('#fff4dc',11,7,1,3)}p('#ffe14a',15,11,4,2)}),
 planteFermee:dessin(24,22,p=>{p('#2c6a34',8,19,8,2);rond(p,'#4c9a3c',12,11,9,8);rond(p,'#7cc84c',9,9,5,5);p('#a02454',11,3,2,16);mouchete(p,[[9,5,3,1],[12,7,3,1],[9,9,3,1],[12,11,3,1],[9,13,3,1],[12,15,3,1]],'#fff4dc');mouchete(p,[[6,7,1,3],[17,8,1,3]],'#2c6a34')})
};
const dessinPiege=(n,x,y,k=3)=>{const i=DESSINS_PIEGES[n];X.drawImage(i,Math.round(x-i.width*k/2),Math.round(y-i.height*k),i.width*k,i.height*k)};
const carre=(x,y,w,l,c)=>{X.fillStyle=c;X.fillRect(Math.round(x/3)*3,Math.round(y/3)*3,Math.max(3,Math.round(w/3)*3),Math.max(3,Math.round(l/3)*3))};
const tremblote=(v=60,a=3)=>calme?0:Math.sin(temps*v)*a;
function dessineJet(p){const n=N.theme,tr=p.alerte?tremblote(70,2):0,sorti=p.on?Math.min(1,p.q/.05,(.32-p.q)/.05):0;
  if(n=='foret'){if(p.on)obj('epine5',p.x,p.y+4,.35+.7*sorti);else obj(p.alerte?'epine'+(1+Math.min(2,Math.floor(p.alerte*3))):'epine1',p.x+tr,p.y+4,.55+p.alerte*.25);return}
  if(n=='sables'){const l=p.on?sorti:p.alerte*.12;X.save();X.beginPath();X.rect(p.x-50,p.y-130,100,131);X.clip();if(l>0)obj('cactusGrand',p.x+tr,p.y+106*(1-l)+3,.62);X.restore();carre(p.x-27,p.y-6,54,9,'#c08850');carre(p.x-21,p.y-9,42,6,'#e8bc74');for(const o of[-15,0,15])carre(p.x+o+tr,p.y-(p.alerte?12+(o?0:3):9),6,6,'#4a7a3c');return}
  const c=TEINTE_JET[n];if(!c)return;
  if(p.on){const l=p.haut*sorti,w=n=='confiseries'?1:.8;if(n!='etincelles'){X.globalAlpha=.55;carre(p.x-12*w,p.y-l,24*w,l,c[1]);X.globalAlpha=.9;carre(p.x-4,p.y-l,9,l,c[0]);X.globalAlpha=1}
    for(let i=0;i<34;i++){const v=(i*37%17)/17,q=(temps*(1.8+v)+i*.61)%1,e=(6+q*(n=='etincelles'?30:21))*w,x=p.x+Math.sin(i*2.4)*e,t=6+(i%3)*3;carre(x-t/2,p.y-6-q*l,n=='etincelles'?6:t,n=='etincelles'?18-q*9:t,c[q>.75&&n=='etincelles'?2:i%3])}
    if(n=='melodies')for(let i=0;i<2;i++)obj('noteCristal',p.x+tremblote(8,6)*(i?1:-1),p.y-l*(.35+i*.45),.55)}
  dessinPiege({etincelles:'grille',confiseries:'bouche',melodies:'dalle'}[n],p.x,p.y+6);
  if(p.alerte){for(let i=0;i<9;i++){const q=(temps*2+i*.37)%1;if(q<p.alerte)carre(p.x-18+i*4.5+tr,p.y-12-q*30,3,6,c[i%3])}X.globalAlpha=.2+.3*p.alerte;X.globalCompositeOperation='lighter';X.drawImage(LUEUR,p.x-45,p.y-54,90,90);X.globalCompositeOperation='source-over';X.globalAlpha=1}}
function dessineSolPieges(){ // sous les héros
  for(const p of pieges){if(!aLEcran(p.x,p.l+500))continue;const n=N.theme;
    if(p.k=='jet')dessineJet(p);
    else if(p.k=='cycle'){const y=p.y;if(!p.la){X.globalAlpha=.5;for(let x=p.a+6;x<p.b;x+=18)carre(x,y+3,9,3,'#ffd84a');X.globalAlpha=1}for(const x of[p.a-6,p.b-9]){carre(x,y-3,15,24,'#2b101c');carre(x+3,y,9,18,p.alerte&&Math.floor(temps*10)%2?'#ec4e3e':p.la?'#e8b45c':'#a8743a');carre(x+3,y,9,3,'#fff0b0')}if(p.la&&p.alerte&&Math.floor(temps*10)%2){X.globalAlpha=.4;carre(p.a+9,y,p.b-p.a-18,15,'#ff6a3a');X.globalAlpha=1}}
    else if(p.k=='cede'){const s=p.chute!=null?tremblote():0,y=p.y+(p.chute!=null?3:0),d={confiseries:'biscuit',cavernes:'glacon',foret:'branche'}[n];
      if(!p.la){if(p.retour>=.7)continue;X.globalAlpha=.35}else if(!d)X.globalAlpha=p.chute!=null?Math.max(.25,p.chute):calme?.95:.86+Math.sin(p.t*3)*.12;
      if(d){const i=DESSINS_PIEGES[d],w=p.b-p.a+6;X.drawImage(i,Math.round(p.a-3+s),Math.round(y-3),w,i.height*3)}else X.drawImage(BLOCS_SONGES,144,144,144,48,Math.round(p.a-6+s),Math.round(y-9),p.b-p.a+12,51);X.globalAlpha=1;
      if(p.chute!=null)for(let x=p.a+12;x<p.b;x+=24)carre(x,y+27+(temps*90+x)%24,6,6,TEINTE_CEDE[n]?.[1]||'#fff')}
    else if(p.k=='colle'){const sable=n=='sables',c=sable?['#9a6834','#c89048','#e8c078','#fae0a8']:['#8a4418','#d08028','#f4b04c','#ffe4a0'],w=p.b-p.a;carre(p.a,p.y-3,w,12,c[0]);carre(p.a+3,p.y-6,w-6,12,c[1]);carre(p.a+9,p.y-6,w-18,3,c[2]);
      for(let x=p.a+12,i=0;x<p.b-15;x+=21,i++){const o=calme?0:Math.sin(temps*1.4+i*1.3)*6;carre(x+o,p.y-6,9,3,c[3]);carre(x-o+3,p.y,12,3,sable?c[0]:c[2]);if(!sable){const g=6+(i*5%4)*6;carre(x,p.y+6,9,g,c[1]);carre(x,p.y+6,3,g-3,c[2]);carre(x+3,p.y+6+g,3,3,c[0])}}
      if(!calme)for(let k=0;k<2;k++){const u=temps*.7+k*.5,i=Math.floor(u),q=u%1,x=p.a+18+((i*53+k*31)%(w-36)),t=3+q*12;carre(x-t/2,p.y-6-t,t,t,c[1]);carre(x-t/2,p.y-6-t,3,3,c[3])}}
    else if(p.k=='cristal'){if(p.etat=='eclate'){if(p.t<.3)obj('cristal4',p.x,p.y+4,1.05);else for(const[o,l]of[[-18,9],[-3,12],[12,6]]){carre(p.x+o,p.y-l,12,l,'#7a2c78');carre(p.x+o+3,p.y-l,6,3,'#f8a0f0')}if(p.t<.4){X.globalAlpha=1-p.t/.4;for(let i=0;i<14;i++){const a=i*.449,r=20+p.t*(170+i%3*40);carre(p.x+Math.cos(a)*r,p.y-34+Math.sin(a)*r,i%2?9:6,i%2?6:12,i&1?'#fff':'#ff9af0')}X.globalAlpha=1}continue}
      const f=p.etat&&Math.floor(temps*14)%2;obj(p.etat?'cristal3':'cristal2',p.x+(p.etat?tremblote(80):0),p.y+4,p.etat?.85+p.t*.2:.8);if(f||!p.etat&&!calme){X.globalAlpha=f?.7:.2+.12*Math.sin(p.t*3);X.globalCompositeOperation='lighter';X.drawImage(LUEUR,p.x-60,p.y-95,120,120);X.globalCompositeOperation='source-over';X.globalAlpha=1}}
    else if(p.k=='plante'){if(p.etat=='ferme')dessinPiege('planteFermee',p.x,p.y+4,p.t<.15?3.4:3);else dessinPiege('planteOuverte',p.x+(p.etat?tremblote(50,2):0),p.y+5,3)}
    else if(p.k=='liane'){const[x,y]=boutLiane(p);for(let i=0;i<=p.long;i+=6){const a=p.ang*(.7+.3*i/p.long),X0=p.x+Math.sin(a)*i,Y0=p.y+Math.cos(a)*i;carre(X0-3,Y0,9,9,'#1d2a1c')}for(let i=0;i<=p.long;i+=6){const a=p.ang*(.7+.3*i/p.long),X0=p.x+Math.sin(a)*i,Y0=p.y+Math.cos(a)*i;carre(X0,Y0,3,9,i%18?'#6ca044':'#a4d060');if(i%42==18){const s=i%84>42?1:-1;carre(X0+(s>0?6:-9),Y0,9,6,'#1d2a1c');carre(X0+(s>0?6:-9),Y0,6,3,'#8cc850')}}obj('buisson',p.x-22,p.y+22,.8);obj('buisson',p.x+22,p.y+20,.8);obj('graine',x,y+22,.55)}
    else if(p.k=='onde'){obj('enceintes',p.x-p.sens*20,p.y+3,.62*(p.alerte&&!calme?1+Math.sin(temps*30)*.03:1));if(p.alerte){X.globalAlpha=.6;X.globalCompositeOperation='lighter';X.drawImage(LUEUR,p.x-70,p.y-90,100,100);X.globalCompositeOperation='source-over';X.globalAlpha=1}}}}
function dessusPieges(){ // devant les héros
  for(const p of pieges){if(!aLEcran(p.x,p.l+500))continue;
    if(p.k=='roue'){const s=N.theme=='sables';if(p.repos>0){if(p.repos<.8)for(let i=0;i<4;i++)carre(p.rx-18+i*12,p.y-9-((temps*60+i*9)%24),6,6,'#d8a868');continue}X.save();X.translate(Math.round(p.rx),Math.round(p.y-24));X.rotate(p.rot);if(s)X.drawImage(DESSINS_PIEGES.rocher,-27,-27,54,54);else obj('engrenage',0,27,.52);X.restore()}
    else if(p.k=='nuage'){if(CAUCHEMARS.complete){const x=p.nx??p.x,y=p.ny??p.y-90,s=versHeros(x);X.save();X.translate(Math.round(x),Math.round(y));X.scale(s,1);X.drawImage(CAUCHEMARS,0,0,300,256,-42,-38,84,72);X.restore();for(let i=0;i<3;i++)carre(x-24+i*18,y+33+((temps*30+i*7)%15),6,6,'#4a3478')}}
    else if(p.k=='onde'&&p.ox!=null){const x=p.x+p.sens*(30+p.ox);X.globalAlpha=clamp((p.portee-p.ox)/60,0,1);X.save();X.translate(x,p.y);X.scale(p.sens,1);obj('onde2',-8,2,.72);X.restore();X.globalAlpha=1}
    else if(p.k=='colle'&&N.theme=='sables'&&h.enlise>0&&h.x>p.a&&h.x<p.b&&Math.abs(h.y-p.y)<6){const x=clamp(h.x,p.a+30,p.b-30);carre(x-30,p.y-6,60,12,'#c89048');carre(x-27,p.y-9,54,6,'#e8c078');carre(x-15,p.y-9,12,3,'#fae0a8');carre(x+9,p.y-6,9,3,'#fae0a8')}}}
