/* Trois grands face-à-face : la Grande Horloge, le Grand Gâteau et le Cœur de cristal. On n'en détruit aucun : on leur rend leur lumière, en trois temps.
   Dans un niveau :  grand:[sorte, colonne, début, fin de l'arène]
   etat : dort, eveil, combat, libere, ami     n : étapes réussies (gardées après une chute)     act : ce qu'il fait     suite : ce qu'il fera ensuite
   cibles : ce que l'on peut toucher (contrepoids, bougies, cristaux chargés)     chutes : ce qu'il envoie, toujours annoncé par une ombre ou un frémissement
   Dessins : images/grands.webp, découpé par outils/decoupe_grands.py ; quatre expressions par gardien (0 endormi, 1 fâché, 2 triste, 3 heureux), et des pièces animées ici. */
if(!sauve.grands||typeof sauve.grands!='object'||Array.isArray(sauve.grands))sauve.grands={};
Object.assign(VOIX,{horloge:140,gateau:300,coeurCristal:600});
const GRANDS={
 horloge:{nom:'La Grande Horloge',court:'Grande Horloge',alerte:'Elle est toute déréglée !',tours:[['rouages','aiguilles'],['aiguilles','rouages','carillon'],['carillon','rouages','aiguilles','carillon']],pause:'poids',etapes:['Un quart d’heure retrouvé !','La demie !'],fin:'La Grande Horloge repart !',
  merci:[['horloge','Tic… tac. Oh ! Quelle heure est-il ?'],['artificier','L’heure de rallumer le village. Moi, c’est Bloom !'],['horloge','La brume avait figé mes rouages. Je sonnais n’importe quoi…'],['horloge','Merci, Bloom. Le matin peut enfin revenir.']]},
 gateau:{nom:'Le Grand Gâteau',court:'Grand Gâteau',alerte:'Il a oublié sa fête…',tours:[['cerises','bond'],['bond','cerises','bond'],['cerises','bond','cerises','bond']],pause:'bougies',etapes:['Une bougie brille !','Il se souvient !'],fin:'C’est la fête !',
  merci:[['gateau','Des bougies… C’est ma fête ?'],['ninja','Bien sûr. Et personne ne va te manger.'],['gateau','Tout le monde était parti. J’attendais, j’attendais…'],['artificier','Fais un vœu ! Moi, j’apporte le feu d’artifice.']]},
 coeurCristal:{nom:'Le Cœur de cristal',court:'Cœur de cristal',alerte:'La glace l’a enfermé…',tours:[['pluie','battement'],['pluie','eclats','battement'],['pluie','battement','eclats']],pause:'souffle',etapes:['La glace se fendille !','Il bat plus fort !'],fin:'La montagne se réveille !',
  merci:[['coeurCristal','Boum… boum… Il fait bon, tout à coup.'],['neige','Pas trop, j’espère.'],['coeurCristal','La glace était si épaisse. Je n’entendais plus personne.'],['artificier','Maintenant, toute la montagne t’entend.']]}
};
let grand=null,chutes=[],coeursArene=0;
const enCombatGrand=()=>grand?.etat=='combat'||grand?.etat=='eveil';
const limiteGrands=L=>grand&&!['libere','ami'].includes(grand.etat)?grand.b-L:Infinity,departGrands=L=>enCombatGrand()?grand.a+L:0;
/* les cœurs d'une arène : deux au plus par visite du niveau ; ils tombent entre deux étapes et restent là si l'on n'en a pas besoin */
function coeurArene(x,y,sol){if(coeursArene>=2)return;coeursArene++;poseCoeur(x,y,sol);bip(660,990,.3,'triangle',.07,.2)}
const areneDe=()=>N.grand?[N.grand[2],N.grand[3]]:N.boss?[N.boss[1],N.boss[2]]:N.dino?[N.dino[1],N.dino[2]]:N.golem?[N.golem[1],N.golem[2]]:N.cauchemar?[N.cauchemar[1],N.cauchemar[2]]:null;
function prepareGrand(){grand=null;chutes=[];coeursArene=0;if(!N.grand)return;const[k,x,a,b]=N.grand,ami=!!sauve.grands[k],y=solEn(x)*T;
  grand={k,x:x*T+24,x0:x*T+24,sol:y,y,a:a*T,b:(b+1)*T,etat:ami?'ami':'dort',n:ami?3:0,vu:ami?3:0,act:'attente',t:9,tt:0,choc:0,suite:[],cibles:[],lumiere:0,flaques:[],ry:0};
  if(k=='gateau'){grand.dessus={x:grand.x-102,x0:grand.x-102,y:y-HAUT_GATEAU,w:204,c:0,dx:0,cache:true};mobiles.push(grand.dessus);poseBougies()}}
const ombre=(x,sol,l,q=.5)=>{X.globalAlpha=q;X.fillStyle='#1a0c24';X.beginPath();X.ellipse(x,sol+1,l,7,0,0,7);X.fill();X.globalAlpha=1};
const passeG=k=>grand.t-grand.dt<k&&grand.t>=k;
function acteGrand(a){const g=grand;g.act=a;g.t=0;if(ACTES_GRANDS[a].debut)ACTES_GRANDS[a].debut(g)}
const etapeVers=(g,q)=>clamp(q,g.a+50,g.b-50);
const vagueG=(x,s,v,c)=>chutes.push({k:'vague',x,y:grand.sol,vx:s*v,c,t:4});
const ACTES_GRANDS={
 attente:{fin:()=>.9},
 // ---- l'Horloge
 rouages:{fin:g=>1.5+(2+g.n)*1.05,pas(g){for(let i=0;i<2+g.n;i++){const q=.35+i*1.05,s=g.n&&i%2?-Math.sign(h.x-g.x)||1:Math.sign(h.x-g.x)||1;if(passeG(q))bip(300,180,.3,'sawtooth',.05);if(passeG(q+.6)){chutes.push({k:'rouage',x:g.x+s*40,y:g.sol-150,vx:s*(235+g.n*25),vy:0,t:6,r:0,saute:g.n>1&&i%2});bruit(.15,.12,1800)}}}},
 aiguilles:{fin:g=>1.7+(3+g.n)*.5,pas(g){for(let i=0;i<3+g.n;i++)if(passeG(.3+i*.5)){chutes.push({k:'aiguille',x:etapeVers(g,h.x+(i%3?rnd(-150,150):h.vx*.4)),y:g.sol-620,vy:0,attente:.75,sol:g.sol});bip(1250,1250,.05,'square',.04)}}},
 carillon:{fin:g=>1.5+(2+g.n)*1.15,pas(g){for(let i=0;i<2+g.n;i++){if(passeG(.3+i*1.15))bip(262,262,.4,'triangle',.08);if(passeG(.85+i*1.15)){bip(130,128,1,'sine',.2);bip(392,390,.8,'sine',.08);g.choc=.35;secoue=calme?0:6;for(const s of[-1,1])vagueG(g.x+s*30,s,290,'#ffd84a')}}}},
 poids:{fin:g=>g.cibles.every(c=>c.ok)?g.t+.01:9,debut(g){const reste=g.cibles.filter(c=>!c.ok).length;if(!g.cibles.length){const m=N.plat.filter(([a])=>a*T>g.a&&a*T<g.b).map(([a,b,r])=>[(a+b+1)/2*T,r*T-62]);
   g.cibles=[[g.a+110,g.sol-70],[g.b-110,g.sol-70],...m.slice(0,g.n)].map(([x,y])=>({x,y,ok:false,t:0}))}bruit(.5,.12,700);if(!g.dit){g.dit=true;annonce('Ses contrepoids descendent !')}},
  pas(g){if(g.cibles.every(c=>c.ok))etapeGrand();else if(passeG(7.6))bip(500,250,.5,'triangle',.08)}},
 // ---- le Gâteau
 cerises:{fin:g=>1.8+(4+g.n*2)*.36,pas(g){for(let i=0;i<4+g.n*2;i++)if(passeG(.2+i*.36))chutes.push({k:'cerise',x:etapeVers(g,h.x+(i%2?rnd(-190,190):h.vx*.35)),y:g.sol-600,vy:0,attente:.7,sol:g.sol})}},
 bond:{fin:g=>1.95,pas(g){if(passeG(.05)){bip(180,320,.6,'triangle',.08);const but=g.n>1?clamp(h.x,g.x0-2.2*T,g.x0+2.2*T):g.x0+(g.n?rnd(-60,60):0);g.vxB=(but-g.x)/.62}
   if(passeG(.75)&&h.mob==g.dessus){h.vy=-720;h.mob=null;h.sol=false;h.air=true}
   const q=clamp((g.t-.75)/.62,0,1);if(q>0&&q<1){g.x+=g.vxB*g.dt;g.y=g.sol-Math.sin(q*Math.PI)*105}
   if(passeG(1.37)){g.y=g.sol;bruit(.4,.24,450);bip(110,45,.35,'sine',.2);secoue=calme?0:9;for(const s of[-1,1])vagueG(g.x+s*125,s,265+g.n*15,'#fff0e0');if(g.n)for(const s of[-1,1])g.flaques.push({x:g.x+s*rnd(190,270),l:52,t:7})}}},
 bougies:{fin:g=>g.bougies.every(b=>b.ok)?g.t+.01:8+g.n,debut(g){g.cibles=g.bougies;if(!g.dit){g.dit=true;annonce('Ses bougies attendent une flamme !')}},pas(g){if(g.bougies.every(b=>b.ok))etapeGrand()},apres(g){g.cibles=[]}},
 // ---- le Cœur
 pluie:{fin:g=>1.6+(4+g.n)*.62,pas(g){for(let i=0;i<4+g.n;i++)if(passeG(.2+i*.62)){const bon=i%2==0;chutes.push({k:'cristal',bon,x:etapeVers(g,bon?h.x+(h.x<g.x?1:-1)*rnd(70,230):h.x+h.vx*.3),y:g.sol-560,vy:0,attente:.8,sol:g.sol})}}},
 battement:{fin:g=>1.2+(2+g.n)*1.25,pas(g){for(let i=0;i<2+g.n;i++){if(passeG(.2+i*1.25)||passeG(.42+i*1.25)){bip(90,55,.16,'sine',.25);g.choc=.2}if(passeG(.8+i*1.25)){bruit(.25,.14,500);secoue=calme?0:5;anneaux.push({x:g.x,y:g.y-240,t:0,R:260});for(const s of[-1,1])vagueG(g.x+s*20,s,270+g.n*15,'#8fdcff')}}}},
 eclats:{fin:g=>1.6+(3+g.n)*.55,pas(g){for(let i=0;i<3+g.n;i++)if(passeG(.2+i*.55))chutes.push({k:'pic',x:etapeVers(g,h.x+h.vx*.3),y:g.sol,t:1.5,T:1.5})}},
 souffle:{fin:g=>2.6},
 sursaut:{fin:()=>2}
};
function poseBougies(){const g=grand;g.bougies=[[0],[-54,54],[-54,0,54]][Math.min(2,g.n)].map(dx=>({dx,ok:g.n>2,t:0}));placeBougies()}
function placeBougies(){const g=grand;for(const b of g.bougies){b.x=g.x+b.dx;b.y=g.y-HAUT_GATEAU-34}}
function toucheGrand(x,y,l){if(toucheBourgeons(x,y,l)||toucheAmplis(x,y,l))return true;const g=grand;if(!g||g.etat!='combat')return false;if(g.k=='horloge'&&(g.act!='poids'||g.t<.5))return false;const c=g.cibles.find(c=>!c.ok&&Math.abs(c.x-x)<l&&Math.abs(c.y-y)<88);if(!c)return false;
  c.ok=true;c.t=0;colore(c.x,c.y,170);paillettes(c.x,c.y,14);bip(523+g.lumiere*60,1046,.25,'triangle',.1);
  if(g.k=='coeurCristal'){chutes=chutes.filter(q=>q!=c.source);g.rayons=[...(g.rayons||[]),{x:c.x,y:c.y,t:0}];g.cibles=g.cibles.filter(q=>q!=c);if(++g.lumiere>=2+g.n)etapeGrand()}return true}
function etapeGrand(){const g=grand,G=GRANDS[g.k];g.n++;g.lumiere=0;g.cibles=[];chutes=[];g.flaques=[];g.choc=.6;colore(g.x,g.y-200,340+g.n*150);boum(g.x,g.y-240,170,60);for(let i=0;i<4;i++)feux.push({x:g.x+rnd(-170,170),y:g.y-rnd(240,380),t:-i*.12});
  [523,659,784,1046].forEach((f,i)=>bip(f,f,.35,'triangle',.09,i*.1));
  if(g.k=='gateau'&&g.n<3)poseBougies();
  if(g.n<3){annonce(G.etapes[g.n-1]);acteGrand('sursaut');g.suite=[];coeurArene(clamp(h.x+(h.x<g.x?150:-150),g.a+60,g.b-60),g.sol-260,g.sol);return}
  g.etat='libere';g.t=0;g.y=g.sol;tirs=[];score+=20;secoue=calme?0:8;if(g.k=='gateau')placeBougies();colore(g.x,g.y-160,2000,'gerbe');for(const z of zones)if(z.x>g.a-700&&z.x<g.b+700)z.ok=true;
  sauve.grands[g.k]=true;enregistre();annonce(G.fin);[262,330,392,523,659,784,1046,1318].forEach((f,i)=>bip(f,f,.6,'triangle',.08,i*.11))}
function pasGrand(dt){const g=grand;if(!g)return;g.dt=dt;g.t+=dt;g.tt+=dt;g.choc=Math.max(0,g.choc-dt);g.vu+=clamp(g.n-g.vu,-dt*.7,dt*.7);g.ry+=dt*(g.etat=='ami'||g.etat=='libere'?1:g.etat=='combat'&&g.act!='poids'?-2.6:.12);
  for(const c of g.cibles)c.t+=dt;if(g.rayons){for(const r of g.rayons)r.t+=dt;g.rayons=g.rayons.filter(r=>r.t<.7)}
  if(etat!='jeu'||finT)return;
  const avant=g.y,enHaut=g.dessus&&h.mob==g.dessus;
  if(g.etat=='dort'){if(h.x>g.a+80&&h.sol&&!h.mort){g.etat='eveil';g.t=0;annonce(GRANDS[g.k].nom,g.n?[]:[GRANDS[g.k].alerte]);bruit(1,.18,420);bip(g.k=='gateau'?160:90,50,1.2,'sawtooth',.08);secoue=calme?0:7;Musique.depuisLeDebut()}}
  else if(g.etat=='eveil'){if(g.t>1.9){g.etat='combat';g.suite=[...GRANDS[g.k].tours[Math.min(2,g.n)]];if(g.k=='gateau')poseBougies();acteGrand('attente')}}
  else if(g.etat=='libere')pasLiberation(g);
  else if(g.etat=='ami'){for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);if(g.k=='gateau'){g.y=g.sol;placeBougies()}
    if(!parle&&g.t>5&&h.att>0&&Math.abs(h.x-g.x)<150&&h.x>g.a+20&&h.x<g.b-20){Object.assign(g,{etat:'eveil',t:.3,n:0,cibles:[],lumiere:0});annonce('Encore une fois !')}}
  else{
    if(h.mort){g.etat='dort';g.x=g.x0;g.y=g.sol;g.cibles=[];g.lumiere=0;g.flaques=[];chutes=[]}
    else{for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);
      const A=ACTES_GRANDS[g.act];A.pas?.(g);
      if(g.etat=='combat'&&A==ACTES_GRANDS[g.act]&&g.t>=A.fin(g)){A.apres?.(g);if(g.k=='horloge'&&g.act=='poids')bruit(.3,.1,600);
        const P=GRANDS[g.k].pause;if(g.act=='attente'||g.act=='sursaut'&&(g.suite=[...GRANDS[g.k].tours[g.n]],1)||g.act!=P)acteGrand(g.suite.length?g.suite.shift():P);else{g.suite=[...GRANDS[g.k].tours[g.n]];if(g.k=='gateau')g.cibles=[];acteGrand('attente')}}
      if(g.k=='coeurCristal'&&g.n>1)g.x+=clamp(g.x0+Math.sin(g.tt*.5)*3.4*T-g.x,-70*dt,70*dt)}
  }
  for(const f of g.flaques){f.t-=dt;if(h.sol&&!h.mob&&!h.mort&&Math.abs(h.x-f.x)<f.l&&Math.abs(h.y-g.sol)<5)h.vx=clamp(h.vx,-115,115)}g.flaques=g.flaques.filter(f=>f.t>0);
  if(g.dessus){const d=g.dessus,nx=g.x-102;d.dx=nx-d.x0;d.x=d.x0=nx;d.y=g.y-HAUT_GATEAU;if(enHaut&&h.mob==d){h.x+=d.dx;h.y+=g.y-avant}d.dx=0;placeBougies()}
  pasChutes(dt)}
function pasLiberation(g){h.inv=.3;for(const f of feux)f.t+=g.dt;feux=feux.filter(f=>f.t<.7);
  for(let i=1;i<9;i++)if(passeG(i*.42)){const x=g.x+rnd(-300,300),y=g.y-rnd(190,400);boum(x,y,160,44);feux.push({x,y,t:0});if(g.k=='horloge'){bip(523,520,.7,'sine',.12);g.choc=.2}else if(g.k=='gateau'){bip([523,587,659,784,659,784,880,1046][i-1],[523,587,659,784,659,784,880,1046][i-1],.28,'triangle',.1);for(let k=0;k<14;k++)parts.push({x:g.x+rnd(-420,420),y:g.y-rnd(330,480),vx:rnd(-40,40),vy:rnd(40,120),t:2,T:2,c:['#ff8ab8','#ffd84a','#8fe8ff','#8dff9a'][k%4],s:7,g:30,f:0})}else{bip(80,50,.2,'sine',.25);bip(660*1.12**i,660*1.12**i,.4,'sine',.07);anneaux.push({x:g.x,y:g.y-240,t:0,R:230+i*45});g.choc=.2}}
  if(g.t>3.9&&h.sol){g.etat='ami';g.t=0;const dit=GRANDS[g.k].merci.filter(([q])=>GRANDS[q]||EQUIPE.includes(q));parle={dit,i:0,t:0};voix()}}
function pasChutes(dt){const g=grand;if(!chutes.length)return;const touche=(x,y,l,hh)=>!h.mort&&g.etat=='combat'&&Math.abs(h.x-x)<l+h.def.l&&h.y>y-hh&&h.y-h.def.h<y;
  chutes=chutes.filter(c=>{
    if(c.k=='vague'){c.x+=c.vx*dt;c.t-=dt;if(touche(c.x,c.y,13,30))blesse(Math.sign(c.vx));return c.t>0&&c.x>g.a+10&&c.x<g.b-10}
    if(c.k=='rouage'){c.vy+=1500*dt;c.y+=c.vy*dt;c.x+=c.vx*dt;c.r+=c.vx*dt/26;c.t-=dt;if(c.y>g.sol-27){c.y=g.sol-27;if(c.vy>200)bruit(.12,.1,900);c.vy=c.saute?-430:0}if(touche(c.x,c.y+24,19,44))blesse(Math.sign(c.vx));if(c.x<g.a+24||c.x>g.b-24){pouf(c.x,c.y,8,'#d89a48');return false}return c.t>0}
    if(c.k=='pic'){c.t-=dt;const m=c.T-c.t;if(m>.75&&!c.sorti){c.sorti=true;bip(1500,600,.2,'square',.05);givre(c.x,c.y-20,8)}if(m>.75&&touche(c.x,c.y,20,70))blesse(Math.sign(h.x-c.x)||1);return c.t>0}
    // ce qui tombe : une ombre d'abord, puis la chute
    if(c.plante!=null){c.plante-=dt;if(c.plante<=0){givre(c.x,c.y-30,16);bruit(.15,.1,3000);g.cibles=g.cibles.filter(q=>q.source!=c);if(touche(c.x,c.y,38,74))blesse(Math.sign(h.x-c.x)||1);return false}return true}
    if(c.attente>0){c.attente-=dt;return true}c.vy=Math.min(900,c.vy+1500*dt);c.y+=c.vy*dt;
    if(touche(c.x,c.y,13,44)){blesse(Math.sign(h.x-c.x)||1);pouf(c.x,c.y,8,'#fff4dc');return false}
    if(c.y>=c.sol){c.y=c.sol;bruit(.12,.1,c.k=='cerise'?700:2600);if(c.k=='cristal'&&c.bon){c.plante=6.5;g.cibles.push({x:c.x,y:c.y-42,ok:false,t:0,source:c});bip(880,1320,.3,'sine',.06);return true}
      if(c.k=='cristal')givre(c.x,c.y-20,12);else pouf(c.x,c.y,8,c.k=='cerise'?'#e0304a':'#d89a48');return false}return true})}
/* ---------- dessins ---------- */
const HAUT_GATEAU=258,GRANDS_IMG=image('grands.webp');
// une pièce de la planche, posée par son point (px, py) : 0 à 1 dans la case ; s : retournée
function piece(n,x,y,{a=0,k=1,px=.5,py=.5,sx=1,sy=1}={}){if(!GRANDS_IMG.complete)return;const[cx,cy,w,hh]=CASES_GRANDS[n];X.save();X.translate(Math.round(x),Math.round(y));if(a)X.rotate(a);X.scale(k*sx,k*sy);X.drawImage(GRANDS_IMG,cx,cy,w,hh,-w*px,-hh*py,w,hh);X.restore()}
const humeurG=g=>g.etat=='dort'||g.etat=='eveil'&&g.t<.9?0:g.etat=='ami'||g.etat=='libere'&&g.t>.8?3:g.etat=='libere'||g.act==GRANDS[g.k].pause||g.act=='sursaut'||g.act=='attente'&&g.n?2:1;
function corps(g,nom,x,y,o={}){const m=humeurG(g);if(g.humeur!==m){g.humeurAvant=g.humeur??m;g.humeur=m;g.humeurT=g.tt}const q=clamp((g.tt-g.humeurT)/.35,0,1);if(q<1)piece(nom+g.humeurAvant,x,y,o);const v=X.globalAlpha;X.globalAlpha=v*q;piece(nom+m,x,y,o);X.globalAlpha=v}
const halo=(x,y,r,q=1)=>{const v=X.globalAlpha;X.globalAlpha=v*q;X.globalCompositeOperation='lighter';X.drawImage(LUEUR,x-r,y-r,r*2,r*2);X.globalCompositeOperation='source-over';X.globalAlpha=v};
const chaineG=(x,bas,l)=>{for(let y=bas;y>bas-l;y-=92)piece('chaine',x,y,{py:1})};
function dessineGrand(){const g=grand;if(!g)return;if(g.k=='gateau')dessineGeleesG(g);if(!aLEcran(g.x,900))return;const tr=g.choc>0&&!calme?Math.sin(temps*70)*5:0,respire=calme?0:Math.sin(g.tt*2.2),reveil=g.vu/3;
  for(const f of g.flaques){X.globalAlpha=Math.min(1,f.t);X.fillStyle='#8a4418';X.fillRect(f.x-f.l,g.sol-5,f.l*2,9);X.fillStyle='#d08028';X.fillRect(f.x-f.l+6,g.sol-8,f.l*2-12,9);X.fillStyle='#ffe4a0';X.fillRect(f.x-f.l+15,g.sol-8,24,3);X.fillRect(f.x+12,g.sol-5,15,3);X.globalAlpha=1}
  if(g.k=='horloge'){const x=g.x+tr,y=g.sol-292+(g.etat=='dort'?0:respire*3),r=calme?0:g.ry;for(const s of[-1,1]){chaineG(x+s*94,y-128,560);piece('rouageTerni',x+s*142,y-84,{a:r*.7*s});if(reveil>0){X.globalAlpha=reveil;piece('rouageFond',x+s*142,y-84,{a:r*.7*s});X.globalAlpha=1}}
    if(reveil>0)halo(x,y,250,.15+reveil*.35);corps(g,'horloge',x,y,{px:.5,py:193/336});
    // les aiguilles : tombées quand elle dort, affolées quand elle se bat, paisibles ensuite (elles restent sous son visage)
    const m=g.humeur,al=g.etat=='combat'&&m==1&&!calme?r*.5:m==0?2.5:Math.PI+.75*Math.sin(calme?1:g.tt*(m==3?.5:.9)),ac=g.etat=='combat'&&m==1&&!calme?r*.18+1:m==0?-2.7:Math.PI+.5*Math.sin(calme?4:g.tt*.21+2);
    piece('petiteAiguille',x,y,{a:ac+Math.PI/2+.12,px:.79,py:.5});piece('grandeAiguille',x,y,{a:al+Math.PI/2+.18,px:.87,py:.38});
    for(const c of g.cibles){const d=g.act=='poids'?clamp(g.t*1.8,0,1):Math.max(0,1-g.t*2),yc=c.y-(1-(c.ok?Math.max(0,1-c.t):d))*520,b=calme||c.ok?0:Math.sin(g.t*2.4+c.x)*.05;X.save();X.translate(c.x,yc-640);X.rotate(b*.3);chaineG(0,610,560);piece('contrepoids',0,642,{k:1.12});X.restore();if(c.ok)halo(c.x,yc,80);else if(d>=1){halo(c.x,yc,64,.35+.2*Math.sin(temps*6));obj('etincelle',c.x,yc-44+(calme?0:Math.sin(temps*6)*4),.7);if(g.t>7&&Math.floor(temps*8)%2)halo(c.x,yc,70)}}}
  if(g.k=='gateau'){const combat=g.etat=='combat',s=combat&&g.act=='bond'?g.t<.75?1-Math.min(.13,g.t*.2):g.t<1.37?1.06:g.t<1.6?.88:1:1+respire*.008,ouvert=combat&&g.act=='bougies';ombre(g.x,g.sol,150*(1-(g.sol-g.y)/400),.35);if(reveil>0)halo(g.x,g.y-150,240,.12+reveil*.3);
    corps(g,'gateau',g.x+tr,g.y+5,{py:1,sx:2-s,sy:s});
    for(const b of g.bougies){const y=g.y+5-314*s,x=g.x+tr+b.dx*(2-s);if(b.ok||g.n>2){halo(x,y-16,58,.9);const i=calme?0:Math.floor(temps*8+b.dx)%3;piece('flamme'+Math.abs(i),x,y+5,{py:1,k:.95})}else if(ouvert){halo(x,y,40,.4+.3*Math.sin(temps*7));obj('etincelle',x,y-2+(calme?0:Math.sin(temps*6)*4),.75)}}}
  if(g.k=='coeurCristal'){const x=g.x+tr,y=g.y-250+(calme?0:Math.sin(g.tt*1.4)*8),bat=calme?0:Math.max(0,Math.sin(g.tt*(3+g.n)))**6*.05,k=1+bat+(g.choc>0?.05:0);halo(x,y,220,.25+reveil*.6);corps(g,'coeur',x,y,{k});
    const paix=g.etat=='ami'||g.etat=='libere',glace=[.5,.34,.18,0][g.n],avant=[0,.5,.34,.18][g.n],q=g.act=='sursaut'||g.etat=='libere'?clamp(g.t*1.4,0,1):1,v=paix&&q>=1?0:glace+(avant-glace)*(1-q);if(v>0){X.globalAlpha=v*(g.etat=='dort'?1.3:1);piece('prison',x,y,{k:k*1.04});X.globalAlpha=1}
    if(g.n&&q<1){X.globalAlpha=1-q;for(const[a,z]of[[0,1],[1.6,1.25],[3.4,.9]])piece('eclatsG',x,y,{a:a+q*.4,k:(.8+q*1.9)*z});X.globalAlpha=1}
    for(const r of g.rayons||[]){X.globalAlpha=1-r.t/.7;X.strokeStyle='#ffd84a';X.lineWidth=15;X.beginPath();X.moveTo(r.x,r.y);X.lineTo(g.x,y);X.stroke();X.strokeStyle='#fff8d8';X.lineWidth=6;X.stroke();X.globalAlpha=1}}
  dessineChutes(g)}
// les gelées de l'arène s'écrasent sous le poids
function dessineGeleesG(g){for(const[a,b,r]of N.gelees){if(a*T<g.a||b*T>g.b||!aLEcran(a*T,200))continue;const q=rebond.t>0&&rebond.x>=a&&rebond.x<=b;piece(q?'geleeEcrasee':'gelee',(a+b+1)/2*T,(r+1)*T+3,{py:1,sy:q?1:1+(calme?0:Math.sin(temps*3+a)*.02),k:.98})}}
function dessineChutes(g){for(const c of chutes){
  if(c.k=='vague'){const b=g.k=='gateau'?['#c85a8a','#ffb8d4','#fff4ea']:g.k=='horloge'?['#8a4a18','#ffb83a','#fff0b0']:['#2c6cac','#8fdcff','#ffffff'],s=Math.sign(c.vx),o=calme?0:Math.floor(temps*12)%2*3;for(const[u,w,l,q]of[[-24,12,12,0],[-15,12,21,0],[-6,15,33,0],[6,12,24,0],[-15,9,12,1],[-6,12,24,1],[6,6,15,1],[-3,6,15,2]]){X.fillStyle=b[q];X.fillRect(Math.round(c.x+(s>0?u:-u-w)),c.y-l-(q?0:o),w,l+(q?0:o))}}
  else if(c.k=='rouage')piece('rouageG',c.x,c.y,{a:c.r});
  else if(c.k=='pic'){const m=c.T-c.t;if(m<.75){X.globalAlpha=.5+.4*Math.sin(m*30);X.fillStyle='#8fe8ff';X.fillRect(c.x-30,c.y-5,60,6);X.globalAlpha=1;halo(c.x,c.y,45,m)}else{const k=Math.min(1,(m-.75)*9+.3)*Math.min(1,c.t*6);X.save();X.beginPath();X.rect(c.x-60,c.y-120,120,121);X.clip();for(const[dx,s]of[[-19,.72],[18,.78],[0,1.05]])piece('stalactiteG',c.x+dx,c.y+12,{sy:-s*k,sx:s,py:0});X.restore()}}
  else{const t=c.attente>0;if(c.plante==null)ombre(c.x,c.sol,t?10+(1-c.attente)*22:30,t?.35+.25*Math.sin(temps*18):.6);const v=t&&!calme?Math.sin(temps*50)*2:0,y=c.y;
    if(c.k=='cerise')piece('bonbonG',c.x+v,y-22,{a:t?0:temps*7+c.x});else if(c.k=='aiguille'){if(!t)piece('grandeAiguille',c.x,y-90,{a:-Math.PI/2+.18,px:.87,py:.38,k:.98})}
    else if(c.bon){const f=c.plante!=null&&c.plante<1.4,cli=f&&Math.floor(temps*12)%2;if(c.plante!=null)halo(c.x,y-44,75);if(cli)X.globalAlpha=.5;piece('cristalDore',c.x+v+(f&&!calme?Math.sin(temps*60)*3:0),y-44);X.globalAlpha=1;if(c.plante>1.4)obj('etincelle',c.x,y-92+(calme?0:Math.sin(temps*6)*4),.7)}else piece('stalactiteG',c.x+v,y-44)}}}
function portraitGrand(q,x,y,hh){const n={horloge:'horloge3',gateau:'gateau3',coeurCristal:'coeur3'}[q],k=Math.min(108/CASES_GRANDS[n][2],(hh-6)/CASES_GRANDS[n][3]);X.save();X.imageSmoothingEnabled=true;piece(n,x+57,y+hh/2,{k});X.restore()}
function grandConsigne(){const g=grand;if(!g||g.etat!='combat'||etat!='jeu'||parle||annonceT>0)return;const c=g.k=='coeurCristal';if(c&&!g.compris&&g.cibles.length&&!g.lumiere&&!g.n){bandeau('Les cristaux dorés brillent pour lui',0,2);return}if(c)bandeau(' ',g.lumiere,2+g.n);else if(g.cibles.length)bandeau(' ',g.cibles.filter(b=>b.ok).length,g.cibles.length);else bandeau(' ',g.n,3)}
/* ---------- les arènes, au bout des trois niveaux ---------- */
Object.assign(NIVEAUX.village3,{l:202,fin:194,grand:['horloge',175,164,186]});NIVEAUX.village3.sol.at(-1)[1]=201;NIVEAUX.village3.plat.push([167,169,13],[181,183,13]);NIVEAUX.village3.drapeaux.push(161);
NIVEAUX.village3.decor=NIVEAUX.village3.decor.filter(d=>d[1]<158).concat([['engrenage',147],['banniere',164.6],['lampe',171],['lampe',179],['banniere',185.6],['fourneau',189],['lampe',191.4],['engrenage',199]]);NIVEAUX.village3.caisses.push([163,15],[185,15]);
NIVEAUX.village3.mots=NIVEAUX.village3.mots.map(m=>m[0]==147?[147,3.6,'Quatre torches pour ouvrir la dernière grille.']:m);

