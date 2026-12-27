/* Trois grands face-à-face : la Grande Horloge, le Grand Gâteau et le Cœur de cristal. On n'en détruit aucun : on leur rend leur lumière, en trois temps.
   Dans un niveau :  grand:[sorte, colonne, début, fin de l'arène]
   etat : dort, eveil, combat, libere, ami     n : étapes réussies (gardées après une chute)     act : ce qu'il fait     suite : ce qu'il fera ensuite
   cibles : ce que l'on peut toucher (contrepoids, bougies, cristaux chargés)     chutes : ce qu'il envoie, toujours annoncé par une ombre ou un frémissement
   Les dessins sont faits par le code, en attendant de vraies planches. */
if(!sauve.grands||typeof sauve.grands!='object'||Array.isArray(sauve.grands))sauve.grands={};
Object.assign(VOIX,{horloge:140,gateau:300,coeurCristal:600});
const GRANDS={
 horloge:{nom:'La Grande Horloge',court:'Grande Horloge',alerte:'Elle est toute déréglée !',tours:[['rouages','aiguilles'],['aiguilles','rouages','carillon'],['carillon','rouages','aiguilles','carillon']],pause:'poids',etapes:['Un quart d’heure retrouvé !','La demie !'],fin:'La Grande Horloge repart !',
  merci:[['horloge','Tic… tac. Oh ! Quelle heure est-il ?'],['artificier','L’heure de rallumer le village.'],['horloge','La brume avait figé mes rouages. Je sonnais n’importe quoi…'],['horloge','Merci. Le matin peut enfin revenir.']]},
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
 bougies:{fin:g=>g.bougies.every(b=>b.ok)?g.t+.01:8+g.n,debut(g){g.cibles=g.bougies;if(!g.dit){g.dit=true;annonce('Ses bougies sont découvertes !')}},pas(g){if(g.bougies.every(b=>b.ok))etapeGrand()},apres(g){g.cibles=[]}},
 // ---- le Cœur
 pluie:{fin:g=>1.6+(4+g.n)*.62,pas(g){for(let i=0;i<4+g.n;i++)if(passeG(.2+i*.62)){const bon=i%2==0;chutes.push({k:'cristal',bon,x:etapeVers(g,bon?h.x+(h.x<g.x?1:-1)*rnd(70,230):h.x+h.vx*.3),y:g.sol-560,vy:0,attente:.8,sol:g.sol})}}},
 battement:{fin:g=>1.2+(2+g.n)*1.25,pas(g){for(let i=0;i<2+g.n;i++){if(passeG(.2+i*1.25)||passeG(.42+i*1.25)){bip(90,55,.16,'sine',.25);g.choc=.2}if(passeG(.8+i*1.25)){bruit(.25,.14,500);secoue=calme?0:5;anneaux.push({x:g.x,y:g.y-240,t:0,R:260});for(const s of[-1,1])vagueG(g.x+s*20,s,270+g.n*15,'#8fdcff')}}}},
 eclats:{fin:g=>1.6+(3+g.n)*.55,pas(g){for(let i=0;i<3+g.n;i++)if(passeG(.2+i*.55))chutes.push({k:'pic',x:etapeVers(g,h.x+h.vx*.3),y:g.sol,t:1.5,T:1.5})}},
 souffle:{fin:g=>2.6},
 sursaut:{fin:()=>2}
};
function poseBougies(){const g=grand;g.bougies=[[0],[-46,46],[-78,0,78]][Math.min(2,g.n)].map(dx=>({dx,ok:g.n>2,t:0}));placeBougies()}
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
/* ---------- dessins : une version en couleurs, une version ternie, et l'on passe de l'une à l'autre ---------- */
const HAUT_GATEAU=258;
function deuxVersions(w,hh,fn){const plein=dessin(w,hh,fn),c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');g.drawImage(plein,0,0);const d=g.getImageData(0,0,w,hh),p=d.data;for(let i=0;i<p.length;i+=4){const l=(p[i]*.35+p[i+1]*.45+p[i+2]*.2)*.62;p[i]=l*.92+18;p[i+1]=l*.84+10;p[i+2]=l*1.1+34}g.putImageData(d,0,0);return[c,plein]}
const degrade=(p,cs,x,y,w,hh)=>cs.forEach((c,i)=>p(c,x,Math.round(y+hh*i/cs.length),w,Math.ceil(hh/cs.length)));
const IM_GATEAU=deuxVersions(92,90,p=>{
  const etage=(x,y,w,hh,pate,creme,ombreC)=>{degrade(p,pate,x,y,w,hh);p(ombreC,x,y,3,hh);p(ombreC,x+w-5,y,5,hh);for(let i=0;i<w-6;i+=11){p('#fff0d8',x+4+i,y+hh-7,5,3);p('#ffd0dc',x+4+i,y+hh-5,5,1)}
    p(creme,x-2,y-3,w+4,7);p('#fff8ee',x,y-3,w,2);for(let i=0,k=0;i<w;i+=8,k++){const l=[7,4,9,5,6][k%5];p(creme,x+i,y+4,6,l);p(creme,x+i+1,y+4+l,4,1)}};
  etage(2,62,88,27,['#d87a4a','#c4633c','#b2522f'],'#ff9ac4','#8c3a22');etage(7,34,78,27,['#f2b070','#e59c5a','#d88848'],'#fff0e0','#a85c2c');etage(12,6,68,27,['#d87a4a','#c4633c','#b2522f'],'#ff7ab0','#8c3a22');
  for(const[x,c]of[[16,'#e0304a'],[30,'#ffd84a'],[60,'#8fe8ff'],[74,'#e0304a']]){rond(p,c,x,58,3,2);p('#fff',x-1,57)}for(const x of[8,24,40,54,70,84]){rond(p,'#fff0e0',x,87,4,2)}});
const IM_HORLOGE=deuxVersions(92,92,p=>{for(let i=0;i<12;i++){const a=i*Math.PI/6;rond(p,'#c87a28',Math.round(45+Math.cos(a)*40),Math.round(45+Math.sin(a)*40),5,5)}rond(p,'#8a4a18',45,45,40,40);rond(p,'#e8a43c',45,45,38,38);rond(p,'#ffd47a',44,43,35,35);rond(p,'#c87a28',45,45,34,34);rond(p,'#fff0c8',45,45,32,32);rond(p,'#fff8e4',44,43,28,28);rond(p,'#fff0c8',46,47,26,25);
  for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?1:2;p('#6a3420',Math.round(45+Math.cos(a)*28)-l+1,Math.round(45+Math.sin(a)*28)-l+1,l*2,l*2)}});
const IM_ROUAGE=deuxVersions(19,19,p=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;p('#c87a28',Math.round(9+Math.cos(a)*7)-1,Math.round(9+Math.sin(a)*7)-1,4,4)}rond(p,'#e8a43c',9,9,6,6);rond(p,'#8a4a18',9,9,2,2);p('#ffd47a',6,4,4,1)});
const IM_COEUR=deuxVersions(64,62,p=>{const f=(x,y)=>{const X=(x-31.5)/24,Y=(31-y)/24;return(X*X+Y*Y-1)**3-X*X*Y*Y*Y<0};for(let y=0;y<62;y++)for(let x=0;x<64;x++){if(!f(x,y))continue;const a=Math.floor((x+y*.55)/9),b=Math.floor((x-y*.7+60)/11);p(['#ff5a9a','#e03a8a','#ff86b8','#b82a88','#ff6aa8','#d04ab8'][(a*2+b*3)%6],x,y)}
  for(const[x,y,w]of[[14,13,9],[12,15,5],[39,12,7],[17,11,5]])p('#ffe0f0',x,y,w,2)});
const IM_GLACE=deuxVersions(22,30,p=>{for(let y=0;y<30;y++){const w=y<9?y:y<22?9:29-y;p('#8fdcff',11-w,y,w*2,1);p('#d8f6ff',11-w,y,Math.ceil(w*.7),1);p('#5aa8e8',11+Math.floor(w*.4),y,Math.ceil(w*.6),1)}});
const IM_CERISE=deuxVersions(13,16,p=>{rond(p,'#e0304a',6,10,4,4);p('#ff8a9a',4,7,2,2);p('#4a8a3a',6,2,1,4);p('#6ab04a',7,2,4,2)});
const IM_CHARGE=deuxVersions(20,28,p=>{for(let y=0;y<28;y++){const w=y<8?y:7+(y>20?2:0);p('#ffd84a',10-w,y,w*2,1);p('#fff8d8',10-w,y,Math.ceil(w*.6),1);p('#ff9a3a',10+Math.floor(w*.5),y,Math.ceil(w*.5),1)}});
const poseG=(im,q,x,y,k=3,a=0)=>{const w=im[0].width*k,hh=im[0].height*k;X.save();X.translate(Math.round(x),Math.round(y));if(a)X.rotate(a);const g0=X.globalAlpha;if(q<1)X.drawImage(im[0],-w/2,-hh/2,w,hh);if(q>0){X.globalAlpha=g0*Math.min(1,q);X.drawImage(im[1],-w/2,-hh/2,w,hh)}X.restore()};
/* un visage : des yeux et une bouche en gros pixels. mine : dort, fache, triste, content */
function visageG(x,y,mine,e=30,k=1){const c='#2b101c',b=X.fillStyle,cli=temps%3.4<.12;const r=(q,a,d,w,l)=>{X.fillStyle=q;X.fillRect(Math.round(x+a*k),Math.round(y+d*k),w*k,l*k)};
  for(const s of[-1,1]){const u=s*e-9;if(mine=='dort'||cli)r(c,u,6,18,5);else if(mine=='content'){r(c,u,3,18,5);r(c,u-3,6,5,6);r(c,u+16,6,5,6)}
    else{r(c,u,-9,18,24);r('#fff',u+(h.x>x?9:3),-6,6,8);if(mine=='fache'){r(c,u-3,-18,12,6);r(c,u+9*(s<0?1:-.3),-14,12,6)}if(mine=='triste')r('#8fe8ff',u+4,16,6,7)}}
  if(mine=='content'){r(c,-15,21,30,5);r(c,-12,26,24,5);r('#ff6a8a',-6,28,12,4);for(const s of[-1,1])r('#ff9ab0',s*(e+15)-6,15,12,6)}else if(mine=='fache'){r(c,-12,24,24,5);r(c,-17,29,6,5);r(c,11,29,6,5)}else r(c,-7,24,14,6);X.fillStyle=b}
const mineG=g=>g.etat=='dort'?'dort':g.etat=='ami'||g.etat=='libere'?'content':g.etat=='eveil'?'triste':g.act==GRANDS[g.k].pause||g.act=='attente'||g.act=='sursaut'?'triste':'fache';
function dessineGrand(){const g=grand;if(!g||!aLEcran(g.x,900))return;const q=g.vu/3,m=mineG(g),tr=(g.choc>0&&!calme?Math.sin(temps*70)*5:0);
  for(const f of g.flaques){X.globalAlpha=Math.min(1,f.t);X.fillStyle='#b8622a';X.fillRect(f.x-f.l,g.sol-5,f.l*2,8);X.fillStyle='#f0a850';X.fillRect(f.x-f.l+8,g.sol-7,f.l*2-22,5);X.globalAlpha=1}
  if(g.k=='horloge'){const y=g.sol-292;X.fillStyle='#2b101c';for(const s of[-1,1])for(let k=y-520;k<y-90;k+=24)X.fillRect(g.x+s*70-5+(k/24%2?3:-3),k,10,16);
    for(const[dx,dy,k,s]of[[-168,-54,7,1.6],[172,46,6,-1.9],[-140,92,5,-2.3]])poseG(IM_ROUAGE,q,g.x+dx,y+dy,k,calme?0:g.ry*s*.6);
    poseG(IM_HORLOGE,q,g.x+tr,y,3);const a=g.etat=='ami'?temps*.12:g.ry;for(const[l,w,v]of[[46,11,.25],[72,7,2]]){X.save();X.translate(g.x+tr,y+4);X.rotate(g.etat=='dort'?(l==46?-1.9:1.9):calme?1:a*v+(l==46?-1:1));X.fillStyle='#4a1c20';X.fillRect(-w/2,-l,w,l+10);X.restore()}X.fillStyle='#d02630';X.fillRect(g.x+tr-9,y-5,18,18);visageG(g.x+tr,y-26,m,30)}
  if(g.k=='gateau'){const s=g.act=='bond'&&g.t<.75&&g.etat=='combat'?1-Math.min(.13,g.t*.2):g.act=='bond'&&g.t>1.37&&g.t<1.6?.9:1+(calme?0:Math.sin(g.tt*2.4)*.008);ombre(g.x,g.sol,120,.35);
    X.save();X.translate(g.x+tr,g.y+3);X.scale(2-s,s);poseG(IM_GATEAU,q,0,-135,3);visageG(0,-126,m,38);X.restore();
    const ouvert=g.act=='bougies'&&g.etat=='combat'||g.etat!='combat';for(const b of g.bougies){const y=g.y-HAUT_GATEAU*s;X.fillStyle='#2b101c';X.fillRect(b.x-9,y-45,18,48);X.fillStyle='#fff4dc';X.fillRect(b.x-6,y-42,12,45);X.fillStyle=b.ok||g.n>2?'#ff5a8a':'#8a84a0';for(let k=0;k<3;k++)X.fillRect(b.x-6,y-36+k*14,12,6);
      if(b.ok||g.n>2){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,b.x-60,y-120,120,120);X.globalCompositeOperation='source-over';const f=calme?0:Math.sin(temps*18+b.dx)*2;X.fillStyle='#ff8a2a';X.fillRect(b.x-6+f,y-63,12,18);X.fillStyle='#ffe88a';X.fillRect(b.x-3+f,y-57,6,12)}
      else if(!ouvert){for(const[u,v,w]of[[-21,-24,42],[-15,-42,30],[-8,-55,16]]){X.fillStyle='#e8dcd8';X.fillRect(b.x+u,y+v,w,21);X.fillStyle='#fff8f0';X.fillRect(b.x+u+3,y+v,w-9,9)}}else if(g.etat=='combat')obj('etincelle',b.x,y-58+(calme?0:Math.sin(temps*6)*4),.75)}}
  if(g.k=='coeurCristal'){const y=g.y-250+(calme?0:Math.sin(g.tt*1.4)*8),bat=calme?0:Math.max(0,Math.sin(g.tt*(3+g.n)))**6*.07,k=3*(1+bat+(g.choc>0?.06:0));X.globalCompositeOperation='lighter';X.globalAlpha=.25+q*.5;X.drawImage(LUEUR,g.x-190,y-190,380,380);X.globalAlpha=1;X.globalCompositeOperation='source-over';
    poseG(IM_COEUR,q,g.x+tr,y,k);visageG(g.x+tr,y-18,m,28);const reste=[9,6,3,0][g.n];for(let i=0;i<9;i++){const loin=i>=reste?Math.min(1,g.etat=='ami'?1:g.act=='sursaut'||g.etat=='libere'?g.t*1.5:1):0;if(loin>=1)continue;const a=i*Math.PI*2/9+.35;X.globalAlpha=(1-loin)*.86;poseG(IM_GLACE,.75,g.x+tr+Math.cos(a)*(86+loin*170),y+Math.sin(a)*(82+loin*170),3,a+Math.PI/2);X.globalAlpha=1}
    for(const r of g.rayons||[]){X.globalAlpha=1-r.t/.7;X.strokeStyle='#ffd84a';X.lineWidth=15;X.beginPath();X.moveTo(r.x,r.y);X.lineTo(g.x,y);X.stroke();X.strokeStyle='#fff8d8';X.lineWidth=6;X.stroke();X.globalAlpha=1}}
  if(g.k=='horloge')for(const c of g.cibles){const d=g.act=='poids'?clamp(g.t*1.8,0,1):Math.max(0,1-g.t*2),y=c.y-(1-(c.ok?Math.max(0,1-c.t):d))*520;X.fillStyle='#2b101c';for(let k=y-34;k>y-640;k-=20)X.fillRect(c.x-3+(k/20%2>1?2:-2),k,6,13);X.fillRect(c.x-23,y-31,46,64);X.fillStyle=c.ok?'#ffe88a':'#e8a43c';X.fillRect(c.x-20,y-28,40,58);X.fillStyle='#ffd47a';X.fillRect(c.x-14,y-28,9,58);X.fillStyle='#8a4a18';X.fillRect(c.x-20,y+12,40,6);if(!c.ok&&d>=1){obj('etincelle',c.x,y-34+(calme?0:Math.sin(temps*6)*4),.7);if(g.t>7&&Math.floor(temps*8)%2){X.fillStyle='rgba(255,255,255,.5)';X.fillRect(c.x-20,y-28,40,58)}}}
  dessineChutes(g)}
function dessineChutes(g){for(const c of chutes){
  if(c.k=='vague'){X.fillStyle='#2b101c';X.fillRect(c.x-21,c.y-21,42,22);X.fillStyle=c.c;X.fillRect(c.x-18,c.y-18,36,20);X.fillRect(c.x-9,c.y-30,18,14);X.fillStyle='#fff';X.fillRect(c.x-6,c.y-27,6,9)}
  else if(c.k=='rouage')poseG(IM_ROUAGE,.55,c.x,c.y,3,c.r);
  else if(c.k=='pic'){const m=c.T-c.t;if(m<.75){X.globalAlpha=.5+.4*Math.sin(m*30);X.fillStyle='#8fe8ff';X.fillRect(c.x-30,c.y-5,60,6);X.globalAlpha=1}else{const k=Math.min(1,(m-.75)*9+.3)*Math.min(1,c.t*6);for(const[dx,s]of[[-16,.7],[15,.75],[0,1]]){const l=90*s*k;X.drawImage(IM_GLACE[1],0,0,22,20,c.x+dx-22*s,c.y-l,44*s,l+2)}}}
  else{const f=c.sol-c.y,t=c.attente>0;if(c.plante==null)ombre(c.x,c.sol,t?10+(1-c.attente)*22:30,t?.35+.25*Math.sin(temps*18):.6);const y=c.y-(t?0:0);if(t&&c.k!='aiguille'){poseG(c.k=='cerise'?IM_CERISE:c.bon?IM_CHARGE:IM_GLACE,c.bon||c.k=='cerise'?.6:.2,c.x+(calme?0:Math.sin(temps*50)*2),y-24);continue}
    if(c.k=='cerise')poseG(IM_CERISE,.7,c.x,y-22);else if(c.k=='aiguille'){X.fillStyle='#2b101c';X.fillRect(c.x-8,y-96,16,82);X.fillRect(c.x-14,y-34,28,18);X.fillRect(c.x-5,y-16,10,16);X.fillStyle='#d89a48';X.fillRect(c.x-5,y-93,10,64);X.fillStyle='#ffd47a';X.fillRect(c.x-10,y-31,20,12);X.fillRect(c.x-2,y-19,4,16)}
    else if(c.bon){const v=c.plante!=null&&c.plante<1.4&&Math.floor(temps*12)%2;if(c.plante!=null){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,c.x-75,y-120,150,150);X.globalCompositeOperation='source-over'}poseG(IM_CHARGE,v?.2:1,c.x+(v&&!calme?Math.sin(temps*60)*3:0),y-40);if(c.plante>1.4)obj('etincelle',c.x,y-88+(calme?0:Math.sin(temps*6)*4),.7)}else poseG(IM_GLACE,.25,c.x,y-42)}}}
function portraitGrand(q,x,y,hh){const im={horloge:IM_HORLOGE,gateau:IM_GATEAU,coeurCristal:IM_COEUR}[q];X.save();X.beginPath();X.rect(x,y,112,hh);X.clip();const k=q=='coeurCristal'?1.6:1.15;poseG(im,1,x+57,y+hh/2,k);visageG(x+57,y+hh/2-(q=='gateau'?-2:8),'content',q=='gateau'?14:12,.55);X.restore()}
function grandConsigne(){const g=grand;if(!g||g.etat!='combat'||etat!='jeu'||parle||annonceT>0)return;const c=g.k=='coeurCristal';if(c&&!g.compris&&g.cibles.length&&!g.lumiere&&!g.n){bandeau('Les cristaux dorés brillent pour lui',0,2);return}if(c)bandeau(' ',g.lumiere,2+g.n);else if(g.cibles.length)bandeau(' ',g.cibles.filter(b=>b.ok).length,g.cibles.length);else bandeau(' ',g.n,3)}
/* ---------- les arènes, au bout des trois niveaux ---------- */
Object.assign(NIVEAUX.village3,{l:202,fin:194,grand:['horloge',175,164,186]});NIVEAUX.village3.sol.at(-1)[1]=201;NIVEAUX.village3.plat.push([167,169,13],[181,183,13]);NIVEAUX.village3.drapeaux.push(161);
NIVEAUX.village3.decor=NIVEAUX.village3.decor.filter(d=>d[1]<158).concat([['engrenage',147],['banniere',164.6],['lampe',171],['lampe',179],['banniere',185.6],['fourneau',189],['lampe',191.4],['engrenage',199]]);NIVEAUX.village3.caisses.push([163,15],[185,15]);
NIVEAUX.village3.mots=NIVEAUX.village3.mots.map(m=>m[0]==147?[147,3.6,'Quatre torches pour ouvrir la dernière grille.']:m);

