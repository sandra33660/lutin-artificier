/* Le royaume des Mélodies, le septième, et le premier en plusieurs niveaux : tout ce qui lui est propre est ici (la DJ et la musique : dj.js).
   instruments [nom, colonne, ligne du sol] : endormis ; un peu de couleur et ils rejouent
   ressorts    grands tambours [colonne] : en couleurs, ils propulsent très haut
   cadences    plateformes [de, à, ligne, 0 ou 1] : les 0 et les 1 se relaient tous les quatre temps
   pianos      plateformes [de, à, ligne] : chaque touche sonne sous les pieds
   barrieres   murs de son [colonne, ligne haute, ligne basse] : seul l'écho de la DJ les traverse
   cristaux    [colonne, ligne du sol, 'b0' ou 'p0'] : réveillé, il ouvre la barrière 0 ou allume le pont 0
   pontsSon    ponts [de, à, ligne]     relais [xa, ya, xb, yb, sens] : l'écho entre dans l'enceinte a et ressort par la b
   phrases     {x:[colonnes], suite:[ordre], b:barrière} : ils jouent un petit air, à répéter dans l'ordre
   golem       [colonne, première et dernière colonne de la scène] */
const MEL={blocs:image('melodies_blocs'),ciel:image('melodies_ciel'),loin:image('melodies_loin'),pres:image('melodies_pres'),golem:image('melodies_golem'),platines:image('melodies_platines')},OBJ_MELODIES=image('melodies_objets');
for(const n in CASES_MELODIES){const[x,y,w,hh]=CASES_MELODIES[n];OBJETS[n]=[x,w,hh,OBJ_MELODIES,y]}
PLANCHES.melodies=[image('melodies_ennemis'),130,110,107,4];
const COMMUN={royaume:'melodies',musique:'melodies',theme:'melodies',h:18,depart:3,gelees:[],creux:[],fissures:[],mobiles:[],plat:[],ressorts:[],instruments:[],cadences:[],pianos:[],barrieres:[],cristaux:[],pontsSon:[],relais:[],phrases:[]};
NIVEAUX.melodies1={...COMMUN,nom:'La Vallée silencieuse',l:122,fin:113,
 sol:[[0,14,12],[15,22,11],[23,29,12],[33,66,12],[70,78,11],[79,83,12],[84,91,9],[95,121,12]],
 plat:[[18,20,9],[22,24,6],[25,27,8],[30,31,10],[41,43,9],[52,54,9],[74,77,5],[80,82,10],[101,104,5],[92,94,11]],
 creux:[[84,89,10,11]],fissures:[[84,10],[84,11]],
 instruments:[['gramophone',8.5,12],['cloche',37,12],['harpe',42,9],['grosTambour',53,9],['synthe',58,12]],
 ressorts:[71,99],
 ennemis:[['vinylou',12],['tambourine',26],['picoti',20],['picoti',40],['vinylou',75],['diapason',89],['tambourine',103],['diapason',107]],
 caisses:[[6,11],[34,11],[64,11],[73,10],[96,11]],drapeaux:[17,34,64,80,96],
 etincelles:[[4,11],[5,11],[12,11],[36,11],[45,11],[46,11],[50,11],[51,11],[67.5,9],[68.5,9],[71.5,6],[71.5,4],[86,11],[87,11],[93,9],[99.5,7],[108,11],[109,11],[110,11]],
 secrets:[[22,24,4,5],[85,88,10,11]],
 decor:[['archeMusique',1.6],['trompettes',5],['champisMusique',11],['cleSol',15.6],['colonneMusique',21.5],['trompettes',28.4],['champisMusique',35],['enceintes',47.8],['trompettes',55.5],['colonneMusique',62.5],['champisMusique',74],['cleSol',78],['trompettes',90.6],['champisMusique',97.5],['colonneMusique',106],['trompettes',110],['archeMusique',118]],
 mots:[[8.6,8.2,'Un gramophone muet… Un peu de couleur ?'],[71.8,7.6,'Ce tambour ne demande qu’à sauter.'],[82,7.4,'Ça sonne creux…']]};
NIVEAUX.melodies2={...COMMUN,nom:'Les Jardins du Rythme',marge:1.6,l:138,fin:129,
 sol:[[0,16,12],[17,22,10],[31,38,12],[52,58,11],[70,76,12],[77,80,10],[93,100,12],[113,137,12]],
 plat:[[5,8,6],[57,60,5],[98,101,6]],
 ressorts:[11,35,55,73,96,117],
 cadences:[[23,25,10,0],[27,29,9,1],[60,62,10,0],[64,66,9,1],[81,83,9,0],[89,91,9,1],[101,103,11,0],[105,107,10,1],[109,111,11,0]],
 pianos:[[40,42,11],[44,46,9],[48,50,10],[85,87,8]],
 instruments:[['carillon',20,10],['cloche',56.4,11],['harpe',79,10],['synthe',121,12]],
 ennemis:[['tambourine',14],['picoti',20],['diapason',36],['picoti',37],['vinylou',56],['tambourine',58],['diapason',75],['picoti',79],['vinylou',98],['tambourine',118],['diapason',123],['picoti',120]],
 caisses:[[9,11],[33,11],[53,10],[71,11],[94,11],[115,11]],drapeaux:[18,32,53,71,94,114],
 etincelles:[[4,11],[13,11],[24,9],[28,8],[35.5,7],[35.5,5],[41,9],[45,7],[49,8],[61,9],[65,8],[73.5,7],[73.5,5],[82,8],[86,6],[90,8],[102,10],[106,9],[110,10],[117.5,6],[125,11],[126,11]],
 secrets:[[5,7,4,5],[58,60,3,4],[99,101,4,5]],
 decor:[['colonneMusique',1.5],['trompettes',6.5],['champisMusique',15],['trompettes',21.7],['champisMusique',32],['trompettes',37.6],['colonneMusique',53],['trompettes',75.6],['champisMusique',78],['cleSol',94.5],['champisMusique',99.6],['trompettes',114.6],['colonneMusique',124],['archeMusique',134]],
 mots:[[11.8,8.2,'Boum !'],[25.5,6.6,'Écoute : elles changent tous les quatre temps.'],[43,6.4,'Joue avec tes pieds !']]};
NIVEAUX.melodies3={...COMMUN,nom:'Le Temple des Échos',l:132,fin:123,
 sol:[[0,30,12],[36,62,12],[66,96,12],[97,104,9],[105,131,12]],plafond:[[12,104,2]],temple:[12,104],
 plat:[[48,50,7],[56,58,7],[64,65,14],[94,95,10],[108,110,9]],
 creux:[[58,62,14,15],[97,102,10,11]],fissures:[[97,10],[97,11]],
 barrieres:[[22,3,11],[53,3,11],[84,3,11],[104,3,8]],
 cristaux:[[27,12,'b0'],[41,12,'p0'],[57,7,'b1'],[109,9,'b3']],pontsSon:[[31,35,12]],
 relais:[[45.5,11.1,49.6,6.1,1]],
 phrases:[{x:[70,74,78],suite:[0,2,1],b:2}],
 instruments:[['carillon',90,12],['harpe',118,12]],
 ennemis:[['picoti',8],['diapason',17],['vinylou',42],['tambourine',60],['picoti',42],['vinylou',90],['diapason',95],['tambourine',101],['picoti',112],['diapason',116]],
 caisses:[[6,11],[18,11],[37,11],[67,11],[91,11],[107,11]],drapeaux:[13,37,54,67,86,106],
 etincelles:[[4,11],[5,11],[17,11],[24,11],[25,11],[32,10],[34,10],[43,11],[44,11],[59,15],[60,15],[72,11],[76,11],[80,11],[99,11],[100,11],[99.5,8],[103,8],[114,11],[115,11],[119.5,11]],
 secrets:[[58,61,14,15],[98,102,10,11]],
 decor:[['archeMusique',1.6],['trompettes',4.5],['champisMusique',9.4],['colonneMusique',14.5],['egaliseur',19],['colonneMusique',29],['colonneMusique',38],['egaliseur',60.4],['colonneMusique',68],['egaliseur',81],['colonneMusique',87],['champisMusique',92.6],['trompettes',107.5],['champisMusique',113],['cleSol',120],['archeMusique',128]],
 mots:[[18,8.2,'Rien ne passe… sauf peut-être un son.'],[45,7.7,'Et si l’écho passait par l’enceinte ?'],[74,7,'Écoute leur petit air, puis répète-le.']]};
NIVEAUX.melodies4={...COMMUN,nom:'Le Sanctuaire des Mélodies',l:126,fin:117,
 sol:[[0,12,12],[13,18,10],[29,36,12],[46,51,11],[52,125,12]],
 plat:[[35,37,6],[103,106,5]],
 ressorts:[9,31,101],cadences:[[19,21,10,0],[23,25,9,1],[27,28,10,0]],pianos:[[38,40,9],[42,44,9]],
 barrieres:[[55,0,11]],cristaux:[[61,12,'b0']],
 instruments:[['cloche',16,10],['grosTambour',110,12]],
 golem:[84,71,97],
 ennemis:[['picoti',7],['tambourine',18],['diapason',35],['vinylou',51],['picoti',51],['tambourine',59],['vinylou',106],['diapason',109]],
 caisses:[[5,11],[30,11],[47,10],[63,11],[67,11],[100,11]],drapeaux:[14,30,47,66],
 etincelles:[[4,11],[9.5,8],[9.5,6],[20,9],[24,8],[27.5,9],[31.5,7],[31.5,5],[39,7],[43,7],[58,11],[59,11],[107,11],[108,11],[113,11],[114,11]],
 secrets:[[35,37,4,5],[104,106,3,4]],
 decor:[['colonneMusique',1.5],['trompettes',5.5],['champisMusique',11.5],['colonneMusique',34.5],['champisMusique',46.6],['cleSol',52.5],['trompettes',63],['colonneMusique',67.5],['colonneMusique',99.6],['trompettes',104],['champisMusique',112],['archeMusique',122]],
 mots:[[53,6.8,'Derrière ce mur, quelqu’un joue faux…']]};
NIVEAUX.melodies={nom:'Le royaume des Mélodies',niveaux:['melodies1','melodies2','melodies3','melodies4'],secrets:[],get ennemis(){return this.niveaux.flatMap(k=>NIVEAUX[k].ennemis)}};
/* ---------- les créatures : elles vivent toutes sur le rythme (fiches dans fiches.js) ---------- */
Object.assign(ENNEMIS,{
 picoti:{pv:1,h:56,vol:130,planche:'melodies',ligne:0,special:t=>t%.6<.3,cas:e=>rythme%4<1?7:Math.floor(e.t*8)&1?1:7,bouge(e,dt){ // à chaque temps, il change de hauteur, comme une note sur une portée
   e.x=e.x0+Math.sin(e.t*.7)*150;e.d=Math.cos(e.t*.7)>0?1:-1;const b=e.y0+[0,-52,-104,-30,40,70,10,-70][((Math.floor(rythme)+e.n)%8+8)%8];e.y+=(b-e.y)*Math.min(1,dt*9)}},
 tambourine:{pv:1,h:62,planche:'melodies',ligne:1,special:t=>t%.5<.25,cas:e=>e.y<e.sol-4?1:rythme%2>1.3?7:0,bouge(e,dt){ // frappe son tambour, puis saute au début de la mesure
   if(e.y>=e.sol&&battement>=0){if((battement+e.n)%2==0){e.vy=-600;e.d=Math.abs(h.x-e.x)<420?Math.sign(h.x-e.x)||1:e.d}if(Math.abs(h.x-e.x)<600)bip(170,70,.12,'sine',.07)}
   if(e.y<e.sol||e.vy<0)marche(e,150,dt);e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol&&e.vy>0)e.vy=0}},
 vinylou:{pv:1,h:64,l:32,planche:'melodies',ligne:2,rebond:-880,special:t=>t%.6<.3,cas:e=>e.file?4:Math.floor(e.x/12)&1,bouge(e,dt){ // lent, puis file sur un scratch ; son disque fait rebondir
   const q=e.t%5;e.file=q>3.6;if(e.file&&q-dt<=3.6&&Math.abs(h.x-e.x)<600)bip(900,180,.3,'sawtooth',.03);marche(e,e.file?230:34,dt)}},
 diapason:{pv:2,h:70,l:28,planche:'melodies',ligne:3,special:t=>t%.5<.25,cas:e=>e.y<e.sol-4?1:e.vibre>0?4:0,bouge(e,dt){ // sautille, et tous les huit temps vibre si fort que ça repousse
   e.vibre=Math.max(0,(e.vibre||0)-dt);if(battement>=0&&e.y>=e.sol){const b=(battement+e.n*3)%8;if(b==0){e.vibre=.5;if(Math.abs(h.x-e.x)<600){anneaux.push({x:e.x,y:e.y-44,t:0,R:130});bip(880,880,.4,'sine',.05)}if(!h.mort&&Math.hypot(h.x-e.x,h.y-40-e.y+44)<135){h.vx=(Math.sign(h.x-e.x)||1)*520;h.vy=Math.min(h.vy,-240)}}else if(b%2==0&&b<7){e.vy=-430;if(b==4)e.d*=-1}}
   if(e.y<e.sol||e.vy<0)marche(e,120,dt);e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol&&e.vy>0)e.vy=0}}
});
Object.assign(DIALOGUES,{
 'melodies-arrivee':{id:'melodies1',x:4,dit:[['artificier','Écoutez.'],['ninja','Je n’entends rien.'],['artificier','Justement. Même mes pas ne font pas de bruit.']]},
 'melodies-jardins':{id:'melodies2',x:4,dit:[['dj','Ici, tout bouge en rythme. Comptez jusqu’à quatre !'],['neige','Un, deux… je suis déjà perdu.'],['renard','Alors ferme les yeux, et écoute.']]},
 'melodies-temple':{id:'melodies3',x:4,dit:[['dj','Dans ce temple, chaque son laisse un écho.'],['gardien','Et les murs s’en souviennent.']]},
 'melodies-pont':{id:'melodies3',x:24,dit:[['dj','Un pont endormi. Si je chante assez loin, il m’entendra.']]},
 'melodies-golem':{id:'melodies4',x:59,dit:[['ninja','Aïe, mes oreilles ! Qui joue aussi faux ?'],['dj','Il ne le fait pas exprès. Il est complètement désaccordé.'],['artificier','Alors on ne le combat pas. On le réaccorde.']]},
 'melodies-sortie':{id:'melodies4',x:100,dit:[['neige','Je crois que… mes pieds dansent tout seuls.'],['dj','C’est normal. Ça s’appelle la house.']]}
});
VOIX.golem=105;
const MERCI_GOLEM=[['golem','Do… mi… sol… Je sonne juste ?'],['dj','Parfaitement juste. Tu es la plus belle enceinte que j’aie vue.'],['golem','Je voulais jouer pour eux. Mais plus rien ne sortait comme il faut.'],['artificier','Tu n’étais pas cassé. Tu avais juste perdu le rythme.'],['golem','Alors… on remet le son ?'],['dj','Montez le volume. Tout le monde danse !']];
/* ---------- ce qui bouge ---------- */
let mel=null,golem=null;
const NOTES_PHRASE=[523,659,784,1047],TEINTES_PHRASE=['#5fe8ff','#f04de0','#ffd84a','#8dff9a'];
function prepareMelodies(){mel=golem=null;anneaux=[];if(N.theme!='melodies')return;
  const bas=(x,r)=>({x:x*T+24,y:r*T});
  mel={vues:0,inst:N.instruments.map(([n,x,r])=>({n,...bas(x,r),ok:false,s:0})),cad:N.cadences.map(([a,b,r,g])=>({a,b,r,g,la:null})),pianos:N.pianos.map(([a,b,r])=>({a,b,r,k:-1,s:0})),
   barr:N.barrieres.map(([x,a,b])=>({x,a,b,ok:false,t:0})),crist:N.cristaux.map(([x,r,c])=>({...bas(x,r),c,ok:false,t:0})),ponts:N.pontsSon.map(([a,b,r])=>({a,b,r,ok:false,t:0})),
   relais:N.relais.map(([ax,ay,bx,by,d])=>({ax:ax*T,ay:ay*T,bx:bx*T,by:by*T,d,s:0})),
   phrases:N.phrases.map(p=>({pts:p.x.map((x,i)=>({...bas(x,solEn(x)),s:0,i})),suite:p.suite,etat:'attend',t:0,rang:0,rate:0,b:p.b})),fausses:[],concert:0};
  ressorts=N.ressorts.map(x=>({x,y:solEn(x),ok:false,t:0,s:0}));
  for(const p of mel.pianos)for(let x=p.a;x<=p.b;x++)map[p.r][x]=2;
  for(const b of mel.barr)for(let y=b.a;y<=b.b;y++)map[y][b.x]=1;
  if(N.golem){const[x,a,b]=N.golem,x0=x*T+24,y=solEn(x)*T,amis=sauve.golem;golem={x:x0,x0,y,a:a*T,b:(b+1)*T,d:-1,etat:amis?'ami':'dort',n:amis?3:0,vu:amis?3:0,act:'marche',t:0,tt:0,saut:0,phrase:null,
   socles:[-3.6,0,3.6].map((q,i)=>({x:x0+q*T,y,s:0,i}))};if(amis)mel.concert=9}
  pasCadences()}
const surBarriere=(x,y)=>!!mel&&mel.barr.some(b=>!b.ok&&b.x==Math.floor(x/T)&&y>=b.a*T&&y<(b.b+1)*T);
function pasCadences(){const q=((rythme%8)+8)%8,m=N.marge||1;for(const c of mel.cad){const la=c.g?q>=4||q<m:q<4+m;if(la==c.la)continue;c.la=la;for(let x=c.a;x<=c.b;x++)map[c.r][x]=la?2:0}} // marge : les temps où les deux sont là, pour passer de l'une à l'autre
function ouvreBarriere(b,reprise){b.ok=true;for(let y=b.a;y<=b.b;y++)map[y][b.x]=0;if(reprise){b.t=9;return}bruit(.5,.12,2600);[392,523,784,1046].forEach((f,i)=>bip(f,f*1.01,.3,'triangle',.08,i*.09));for(let y=b.a;y<=b.b;y+=2)anneaux.push({x:b.x*T+24,y:y*T+24,t:-y*.012,R:80})}
function allumeCristal(c,reprise){c.ok=true;const[q,i]=[c.c[0],+c.c[1]];if(!reprise){paillettes(c.x,c.y-60,20);bip(784,1568,.35,'sine',.1)}
  if(q=='b')ouvreBarriere(mel.barr[i],reprise);else{const p=mel.ponts[i];p.ok=true;for(let x=p.a;x<=p.b;x++)map[p.r][x]=2;if(!reprise)colore((p.a+p.b+1)/2*T,p.r*T,(p.b-p.a+3)*T*.6)}}
/* un petit air à répéter : etat attend, joue (il le montre), ecoute (à nous), fini */
function sonne(p,i,juste=true){const q=p.pts[i];q.s=.55;const f=NOTES_PHRASE[i]*(juste?1:.93);bip(f,f,.4,'triangle',.13);bip(f*2,f*2,.25,'sine',.05);anneaux.push({x:q.x,y:q.y-52,t:0,R:70});if(juste)colore(q.x,q.y-50,120)}
function pasPhrase(p,dt,tempo=.62){for(const q of p.pts)q.s=Math.max(0,q.s-dt);const avant=p.t;p.t+=dt;
  if(p.etat=='joue'){const a=Math.floor((avant-.5)/tempo),b=Math.floor((p.t-.5)/tempo);if(b>a&&b>=0&&b<p.suite.length)sonne(p,p.suite[b]);if(p.t>.5+p.suite.length*tempo+.15){p.etat='ecoute';p.t=0;p.rang=0}}
  else if(p.etat=='ecoute'&&p.t>(p.rang?6:9))rejoue(p,.2)}
function rejoue(p,attente){p.etat='joue';p.t=-attente;p.rang=0}
function frappeNote(p,x,y,l){if(p.etat!='ecoute')return false;const q=[...p.pts].sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(Math.abs(q.x-x)>l||Math.abs(q.y-52-y)>104)return false;if(q.s>.2)return true;
  const juste=q.i==p.suite[p.rang];sonne(p,q.i,juste);p.t=0;
  if(juste){p.rang++;if(p.rang==p.suite.length){p.etat='fini';p.t=0}}else{p.rate++;bip(150,90,.4,'sawtooth',.06);rejoue(p,.7)}return true}
// ce qui attend un peu de couleur ou un coup : même réponse pour tous les héros
const endormisMelodies=()=>[...ressorts.filter(r=>!r.ok).map(r=>[(r.x+1)*T,r.y*T-50]),...mel.inst.filter(i=>!i.ok).map(i=>[i.x,i.y-56]),...mel.crist.filter(c=>!c.ok).map(c=>[c.x,c.y-50])];
function toucheMelodies(x,y,l){if(golem?.phrase&&golem.act=='phrase'&&frappeNote(golem.phrase,x,y,l))return true;if(mel.phrases.some(p=>frappeNote(p,x,y,l)))return true;
  const c=endormisMelodies().find(([a,b])=>Math.abs(a-x)<l&&Math.abs(b-y)<104);if(c)colore(c[0],c[1],130);return!!c}
const forceMelodies=()=>N.paisible||finT||mel?.concert>0?100:golem?.etat=='combat'?38+golem.n*22:pourcent(),reveilsMelodies=()=>mel?mel.inst.filter(i=>i.ok).map(i=>i.n):[];
function pasMelodies(dt){if(!mel)return;if(h.y<-150)h.vy=Math.max(h.vy,0); // on ne grimpe pas par-dessus un mur de son
 
  const neuves=taches.slice(mel.vues),reprise=mel.vues==0&&taches.length>3;mel.vues=taches.length;const vu=(x,y)=>neuves.some(t=>touchee(t,x,y,46));
  if(battement>=0||mel.cad.some(c=>c.la==null))pasCadences();else pasCadences();
  for(const r of ressorts){if(r.ok){r.t=Math.min(1,r.t+dt*2);r.s=Math.max(0,r.s-dt);continue}if(vu((r.x+1)*T,r.y*T-50)){r.ok=true;if(!reprise){paillettes((r.x+1)*T,r.y*T-90,16);[0,.12,.24].forEach((q,i)=>bip(160+i*50,60,.18,'sine',.16,q))}}}
  for(const i of mel.inst){i.s=Math.max(0,i.s-dt);if(i.ok){if(battement>=0&&battement%4==0)i.s=.3;continue}if(vu(i.x,i.y-56)){i.ok=true;i.s=.6;if(!reprise)reveilleInstrument(i)}}
  for(const c of mel.crist){if(c.ok){c.t+=dt;continue}if(vu(c.x,c.y-50))allumeCristal(c,reprise)}
  for(const b of mel.barr)if(b.ok)b.t+=dt;for(const p of mel.ponts)if(p.ok)p.t+=dt;for(const r of mel.relais)r.s=Math.max(0,r.s-dt);
  for(const p of mel.pianos){p.s=Math.max(0,p.s-dt);const dessus=h.sol&&Math.abs(h.y-p.r*T)<3&&h.x>p.a*T-10&&h.x<(p.b+1)*T+10;if(!dessus){p.k=-1;continue}
    const k=clamp(Math.floor((h.x-p.a*T)/((p.b-p.a+1)*T/7)),0,6);if(k!=p.k&&!h.mort){p.k=k;p.s=.35;const f=[523,587,659,784,880,1047,1175][k];bip(f,f,.35,'triangle',.11);bip(f*2,f*2,.2,'sine',.04);colore(h.x,h.y-16,110);parts.push({x:h.x,y:h.y-8,vx:rnd(-30,30),vy:-120,t:.7,T:.7,c:TEINTES_PHRASE[k%4],s:9,g:60,f:0})}}
  if(etat!='jeu'||finT)return;
  for(const p of mel.phrases){const m=(p.pts[0].x+p.pts.at(-1).x)/2;
    if(mel.barr[p.b].ok){for(const q of p.pts)q.s=Math.max(0,q.s-dt);continue}
    if(Math.abs(h.x-m)>620||h.mort){if(p.etat!='fini')p.etat='attend';continue}if(p.etat=='attend')rejoue(p,.4);
    pasPhrase(p,dt);if(p.etat=='fini'&&p.t>.5){ouvreBarriere(mel.barr[p.b]);annonce('Quel bel air !');for(const q of p.pts)colore(q.x,q.y-50,260)}}
  if(prison?.q=='dj'&&!scene&&mel.inst.filter(i=>prison.r.instruments.includes(i.n)).every(i=>i.ok)&&h.sol&&!h.mort)libereHeros();
  pasGolem(dt)}
function reveilleInstrument(i){paillettes(i.x,i.y-70,24);colore(i.x,i.y-50,260);const a={cloche:[1046,1568],harpe:[523,659,784,1046,1318],grosTambour:[130,130,170],synthe:[440,554,659,880],gramophone:[392,494,587],carillon:[1318,1568,2093,1760]}[i.n]||[523,784];a.forEach((f,k)=>bip(f,i.n=='grosTambour'?50:f,.4,i.n=='synthe'?'square':i.n=='grosTambour'?'sine':'triangle',i.n=='synthe'?.05:.12,k*.09));if(prison?.q=='dj'&&prison.r.instruments.includes(i.n))prison.vu=true}
/* ---------- le Golem des Résonances : on ne le bat pas, on le réaccorde. ----------
   Il s'agite (marche, frappe, cri), puis revient au centre et joue un air sur ses trois socles. Le répéter le réaccorde : trois fois, de plus en plus long.
   etat : dort, eveil, combat, libere, ami     n : airs réussis */
const AIRS=[[[0,1],[2,1],[1,2]],[[0,2,1],[2,1,0],[1,0,2]],[[0,1,2,1],[2,0,1,2],[1,2,0,1]]];
const TOURS_GOLEM=[['marche','frappe'],['marche','cri','frappe'],['cri','marche','frappe','cri']];
const limiteGolem=L=>golem&&!['libere','ami'].includes(golem.etat)?golem.b-L:Infinity,departGolem=L=>golem&&['eveil','combat'].includes(golem.etat)?golem.a+L:0;
const viseGolem=x=>golem.act=='panne'?clamp(x*.8+golem.x*.2,h.x-VW/2+70,h.x+VW/2-70):golem.act=='phrase'?clamp(golem.x0,h.x-VW/2+70,h.x+VW/2-70):clamp(x*.6+golem.x*.4,h.x-VW/2+110,h.x+VW/2-110);
function toucheAmplis(x,y,l){const g=golem;if(g?.act!='panne'||g.etat!='combat')return false;const a=g.amplis.find(a=>!a.ok&&Math.abs(a.x-x)<l+16&&Math.abs(a.y-46-y)<100);if(!a)return false;a.ok=true;colore(a.x,a.y-46,220);paillettes(a.x,a.y-60,18);anneaux.push({x:a.x,y:a.y-50,t:0,R:150});[392,523,784].forEach((f,i)=>bip(f,f,.25,'square',.05,i*.08));if(g.amplis.every(a=>a.ok)){mel.fausses=[];annonce('Le son revient !');acteGolem('centre')}return true}
function acteGolem(a){const g=golem;if(a=='centre'&&g.n>0&&g.panneDe!=g.n){g.panneDe=g.n;a='panne';g.amplis=[g.a+2.2*T,g.b-2.2*T].map(x=>({x,y:g.y,ok:false}));mel.fausses=[];bruit(.5,.15,2600);bip(600,80,.7,'sawtooth',.06);annonce('Ses enceintes sont coupées…')}g.act=a;g.t=0;if(a=='centre')mel.fausses=[];if(a=='phrase'){const l=AIRS[Math.min(2,g.n)];g.phrase={pts:g.socles,suite:l[Math.floor(Math.random()*l.length)],etat:'joue',t:-.5,rang:0,rate:0}}}
function pasGolem(dt){const g=golem;if(!g)return;const avant=g.t,c=k=>avant<k&&g.t>=k;g.t+=dt;g.tt+=dt;g.vu+=clamp(g.n-g.vu,-dt*.8,dt*.8);if(!g.phrase)for(const s of g.socles)s.s=Math.max(0,s.s-dt);if(mel.concert)mel.concert+=dt;
  for(const f of feux)if(g.etat!='combat')f.t+=dt;if(g.etat!='combat')feux=feux.filter(f=>f.t<.7);pasFausses(dt);
  if(g.etat=='dort'){if(h.x>g.a+110&&h.sol&&!h.mort){g.etat='eveil';g.t=0;annonce('Le Golem des Résonances');bruit(1,.18,420);[110,116.5,155].forEach(f=>bip(f,f*.97,1.4,'sawtooth',.05));secoue=calme?0:7}return}
  if(g.etat=='eveil'){if(g.t>1.7){g.etat='combat';g.suite=[...TOURS_GOLEM[Math.min(2,g.n)]];acteGolem(g.suite.shift())}return}
  if(g.etat=='libere'){h.inv=.3;for(let i=1;i<8;i++)if(c(i*.42)){const x=g.x+rnd(-280,280),y=g.y-rnd(170,360);boum(x,y,160,44);feux.push({x,y,t:0});anneaux.push({x:g.x,y:g.y-120,t:0,R:220+i*30});bip(262*1.19**i,524*1.19**i,.3,'triangle',.08)}
    if(g.t>3.4&&h.sol){g.etat='ami';g.t=0;parle={dit:MERCI_GOLEM.filter(([q])=>q=='golem'||EQUIPE.includes(q)),i:0,t:0};voix()}return}
  if(g.etat=='ami')return;
  if(h.mort){g.etat='dort';g.x=g.x0;g.d=-1;g.phrase=null;g.panneDe=0;mel.fausses=[];return} // les airs déjà retrouvés le restent
  g.saut=0;const suite=()=>acteGolem(g.suite.length?g.suite.shift():'centre');
  if(g.act=='marche'){g.d=Math.sign(h.x-g.x)||1;if(Math.abs(h.x-g.x)>120)g.x+=g.d*(82+g.n*16)*dt;if(battement>=0&&battement%2==0){bruit(.1,.07,400);if(!calme)secoue=Math.max(secoue,2)}if(g.t>2.6)suite()}
  else if(g.act=='frappe'){const n=2+g.n;for(let i=0;i<n;i++){const q=.75+i*.97;if(avant<q-.35&&g.t>=q-.35)bip(90,190,.3,'triangle',.08);if(c(q)){bruit(.35,.22,500);bip(110,40,.35,'sine',.22);secoue=calme?0:8;for(const s of[-1,1])mel.fausses.push({k:'vague',x:g.x+s*95,y:g.y,vx:s*(290+g.n*20)})}}if(g.t>.75+n*.97)suite()}
  else if(g.act=='cri'){const n=2+g.n;g.d=Math.sign(h.x-g.x)||1;for(let i=0;i<n;i++)if(c(.6+i*.6)){bip(196,185,.4,'sawtooth',.06);const haut=(i+g.n)%2;mel.fausses.push({k:'note',x:g.x+g.d*80,y:g.y-(haut?128:34),y0:g.y-(haut?128:34),vx:g.d*(235+g.n*20),t:0})}if(g.t>1+n*.6)suite()}
  else if(g.act=='panne'){const q=g.x0-g.x;if(Math.abs(q)>6)g.x+=Math.sign(q)*Math.min(Math.abs(q),200*dt);else if(battement>=0&&battement%(g.n>1?4:6)==0&&g.t>1){if(!g.pulse){g.pulse=true;bip(98,92,.35,'sine',.2);g.choc=.25;for(const s of[-1,1])mel.fausses.push({k:'vague',x:g.x+s*95,y:g.y,vx:s*250})}}else g.pulse=false} // il pulse en mesure : on passe entre deux battements
  else if(g.act=='centre'){const q=g.x0-g.x;if(Math.abs(q)<6){g.x=g.x0;g.d=-1;acteGolem('phrase');if(!g.explique){g.explique=true;annonce('Écoute-le bien…')}}else{g.d=Math.sign(q);g.x+=g.d*Math.min(Math.abs(q),260*dt)}}
  else if(g.act=='phrase'){const p=g.phrase;pasPhrase(p,dt,.66);if(p.etat=='fini'&&p.t>.45){g.phrase=null;accordeGolem()}}
  else if(g.act=='accord'){if(g.t>1.7){g.suite=[...TOURS_GOLEM[Math.min(2,g.n)]];suite()}}
  g.x=clamp(g.x,g.a+130,g.b-130);
  if(['marche','frappe','cri','panne'].includes(g.act)&&Math.abs(h.x-g.x)<62+h.def.l&&h.y>g.y-150)blesse(Math.sign(h.x-g.x)||1)}
function accordeGolem(){const g=golem;g.n++;colore(g.x,g.y-100,320+g.n*140);boum(g.x,g.y-180,170,60);if(g.n<3)coeurArene(clamp(h.x+(h.x<g.x?-120:120),g.a+60,g.b-60),g.y-240,g.y);[523,659,784,1046].forEach((f,i)=>bip(f,f,.35,'triangle',.09,i*.09));
  if(g.n<3){acteGolem('accord');annonce(g.n==1?'Il retrouve une note !':'Presque accordé !');return}
  g.etat='libere';g.t=0;mel.fausses=[];tirs=[];score+=20;secoue=calme?0:8;mel.concert=.01;colore(g.x,g.y-120,1900,'gerbe');for(const z of zones)if(z.x>g.a-600&&z.x<g.b+600)z.ok=true;sauve.golem=true;enregistre();annonce('Le royaume retrouve sa musique !');[262,330,392,523,659,784,1046].forEach((f,i)=>bip(f,f,.6,'triangle',.08,i*.1))}
function toucheGolem(x,y){const g=golem;if(!g||Math.abs(x-g.x)>96||y<g.y-225||y>g.y+10||g.act=='phrase'&&g.etat=='combat')return false;
  if(g.etat=='ami'){if(parle||g.t<4||h.x<g.a+20||h.x>g.b-20)return false;Object.assign(g,{etat:'eveil',t:.4,n:0,phrase:null});mel.concert=0;annonce('Encore une chanson !');return true} // touché, il rejoue volontiers
  if(g.etat!='combat'||g.act=='accord')return false;if(g.tt-(g.para||-9)<.4)return true;g.para=g.tt;bip(1200,800,.07,'square',.05);for(let i=0;i<5;i++)parts.push({x,y:y-10,vx:rnd(-160,160),vy:rnd(-200,-20),t:.4,T:.4,c:'#d8d4e8',s:6,g:500,f:1});
  if(!g.conseil&&!parle){g.conseil=true;discute([['dj','Le frapper ne sert à rien : évite ses fausses notes, et attends qu’il joue.']])}return true}
const frappeGolem=(p,a)=>{if(!golem)return false;const q=(golem.x-p.x)*p.d;return q>-30&&q<a.portee+58&&toucheGolem(golem.x,p.y-a.y)};
function pasFausses(dt){const g=golem;mel.fausses=mel.fausses.filter(q=>{q.x+=q.vx*dt;if(q.x<g.a||q.x>g.b)return false;
  if(q.k=='vague'){if(Math.random()<.4)pouf(q.x,q.y,1,'#8a5cc8');if(!h.mort&&Math.abs(h.x-q.x)<14+h.def.l&&h.y>q.y-32)blesse(Math.sign(q.vx));return true}
  q.t+=dt;q.y=q.y0+Math.sin(q.t*6)*8;
  if(h.att>0&&(q.x-h.x)*h.d>-20&&(q.x-h.x)*h.d<ATTAQUES[h.def.attaque].portee&&Math.abs(q.y-(h.y-40))<72||tirs.some(t=>Math.hypot(t.x-q.x,t.y-q.y)<46)){colore(q.x,q.y,150);anneaux.push({x:q.x,y:q.y,t:0,R:70});bip(784,1568,.18,'triangle',.08);return false}
  if(!h.mort&&Math.abs(h.x-q.x)<h.def.l+13&&q.y+12>h.y-h.def.h&&q.y-14<h.y){blesse(Math.sign(q.vx)||1);return false}return true})}
/* ---------- dessin ---------- */
function fondMelodies(){const cy=cam.y-(H*T-VH);X.fillStyle='#1c1260';X.fillRect(0,0,VW,VH);
  if(MEL.ciel.complete){const k=Math.max(VH*.95/444,VW*1.12/887),w=887*k,q=clamp(cam.x/Math.max(1,W*T-VW),0,1);X.drawImage(MEL.ciel,Math.round(-(w-VW)*q),Math.round(-cy*.03-VH*.04),Math.round(w),Math.round(444*k))}
  const bas=(im,v,y,k,c)=>{couche(im,v,y,k);X.fillStyle=c;X.fillRect(0,Math.round(y+im.height*k)-2,VW,VH)};bas(MEL.loin,.14,VH*.3-cy*.12,1.35,'#06182c');bas(MEL.pres,.38,VH*.34-cy*.3,1.1,'#140b2c');X.globalAlpha=.2;X.fillStyle='#2a1a5c';X.fillRect(0,0,VW,VH);X.globalAlpha=1;
  if(mel?.concert)projecteurs(mel.concert)}
function projecteurs(t){if(calme)return;X.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const a=Math.sin(rythme*.39+i*1.3)*.42,x=VW*(i+.5)/6;X.globalAlpha=(.1+elan()*.12)*clamp(t,0,1);X.fillStyle=['#f04de0','#5fe8ff','#ffd84a'][(i+Math.floor(rythme/4))%3];X.beginPath();X.moveTo(x-8,VH);X.lineTo(x+8,VH);X.lineTo(x+Math.sin(a)*VH*1.1+90,-20);X.lineTo(x+Math.sin(a)*VH*1.1-90,-20);X.fill()}X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function blocMelodies(c,x,y,px,py){const B=MEL.blocs;if(c==2)return; // plateformes, pianos, tambours : dessinés d'un bloc par melodiesNiveau
  if(c==3){X.drawImage(B,480,0,48,48,px,py,T,T);return}if(c==GELEE_EAU){X.drawImage(CAV.blocs,480,0,48,48,px,py,T,T);return}
  if(mel?.barr.some(b=>!b.ok&&b.x==x&&y>=b.a&&y<=b.b))return;
  y=Math.min(y,H-1);let d=0;while(d<3&&y-d>=0&&at(x,y-d-1)==1)d++;const plafond=N.temple&&y<=2&&x>=N.temple[0]&&x<=N.temple[1];
  if(d<3&&!plafond&&y>0)X.drawImage(B,(x%6)*48,d*48,48,48,px,py,T,T);else X.drawImage(B,288+(x%4)*48,((y+200)%2)*48,48,48,px,py,T,T)}
function murTemple(){if(!N.temple)return;const[a,b]=N.temple;const x0=Math.max(a,Math.floor(cam.x/T)-1),x1=Math.min(b,x0+Math.ceil(VW/T)+2);for(let x=x0;x<=x1;x++)for(let y=3;y<18;y++)X.drawImage(MEL.blocs,288+(x%4)*48,(y%2)*48,48,48,x*T,y*T,T,T);
  X.fillStyle='rgba(16,8,44,.66)';X.fillRect(x0*T,3*T,(x1-x0+1)*T,15*T);for(let x=a+5;x<b;x+=9){if(!aLEcran(x*T,200))continue;X.fillStyle='#24156a';X.fillRect(x*T,4*T,96,150);X.fillRect(x*T+12,4*T-12,72,12);X.fillStyle=`rgba(95,232,255,${.1+elan()*.12})`;X.fillRect(x*T+9,4*T+3,78,138);X.fillStyle='#24156a';X.fillRect(x*T+45,4*T,6,150);X.fillRect(x*T,4*T+66,96,6)}}
const plateMel=(n,x,y)=>{let s=0;for(let i=2;i<n;i++)s+=i*48+16;X.drawImage(MEL.blocs,s,148,n*48+12,84,x-6,y-6,n*48+12,84)};
function melodiesNiveau(){const B=MEL.blocs;if(!B.complete)return;const e=elan(); // sous le voile gris
  for(const[a,b,r]of N.plat)if(aLEcran((a+b)/2*T,300))plateMel(b-a+1,a*T,r*T);
  for(const p of mel.pianos){if(!aLEcran((p.a+p.b)/2*T,300))continue;const w=(p.b-p.a+1)*T,y=p.r*T-10;X.drawImage(B,0,240,156,74,p.a*T-6,y,w+12,74);if(p.k>=0||p.s>0){const k=p.k<0?0:p.k;if(p.k>=0){X.globalAlpha=.75;X.fillStyle=TEINTES_PHRASE[k%4];X.fillRect(Math.round(p.a*T+k*w/7),y+12,Math.round(w/7)-3,20);X.globalAlpha=1}}}
  for(const c of mel.cad){if(!aLEcran((c.a+c.b)/2*T,300))continue;const n=c.b-c.a+1,x=(c.a+c.b+1)/2*T,q=((rythme%8)+8)%8,fin=c.la&&(c.g?q<4:q>=4);pont(c.a,c.b,c.r*T,c.la&&!(fin&&Math.floor(rythme*4)%2)?1:c.la?.55:.16,1)}
  for(const p of mel.ponts)if(aLEcran((p.a+p.b)/2*T,400))pont(p.a,p.b,p.r*T,p.ok?1:.4,p.ok?1:0);
  for(const r of ressorts){const x=(r.x+1)*T,q=r.s>0?Math.sin(r.s*40)*r.s*36:r.ok?e*4:0;if(!aLEcran(x,120))continue;X.drawImage(B,160,240,142,92,Math.round(x-62-q/2),Math.round(r.y*T-94+q),124+q,97-q)}
  for(const i of mel.inst){if(!aLEcran(i.x,200))continue;const[a,w,hh,im,b]=OBJETS[i.n],q=i.ok&&!calme?i.s*.12:0;X.drawImage(im,a,b,w,hh,Math.round(i.x-w*(1+q)/2),Math.round(i.y+3-hh*(1-q)),w*(1+q),hh*(1-q))}
  for(const r of mel.relais){for(const[x,y]of[[r.ax,r.ay],[r.bx,r.by]])if(aLEcran(x,200))obj('enceintes',x,y+46,.52*(1+r.s*.12+e*.02))}
  for(const c of mel.crist)if(aLEcran(c.x,200))obj('cristal'+(c.ok?1:0),c.x,c.y+3);
  for(const p of mel.phrases)for(const q of p.pts)if(aLEcran(q.x,200))obj('cristal'+(q.s>0||mel.barr[p.b].ok?1:0),q.x,q.y+3,1+q.s*.12);
  if(golem?.amplis&&golem.etat=='combat')for(const a of golem.amplis){const on=a.ok;if(on){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,a.x-100,a.y-150,200,200);X.globalCompositeOperation='source-over'}X.globalAlpha=on||golem.act!='panne'?1:.6;obj('enceintes',a.x,a.y+4,.62*(1+(on?e*.05:0)));X.globalAlpha=1;if(!on&&golem.act=='panne')obj('etincelle',a.x,a.y-118+(calme?0:Math.sin(temps*6)*4),.75)}
  if(golem)for(const s of golem.socles)if(aLEcran(s.x,200))obj('socle'+(s.s>0||golem.etat=='ami'?1:0),s.x,s.y+4,1+s.s*.1)}
function pont(a,b,y,alpha,on){const[sx,w,hh,im,sy]=OBJETS['pontSon'+on],l=(b-a+1)*T,n=Math.max(1,Math.round(l/144));X.globalAlpha=alpha;for(let i=0;i<n;i++)X.drawImage(im,sx,sy,w,hh,Math.round(a*T+i*l/n)-1,y,Math.ceil(l/n)+2,hh);X.globalAlpha=1}
function barriereSon(b){const n=(b.b-b.a+1)*T,q=b.ok?clamp(1-b.t*1.8,0,1):1;if(!q||!aLEcran(b.x*T,200))return;const[sx,w,hh,im,sy]=OBJETS['barriere'+(b.ok?1:0)],o=calme?0:Math.floor(rythme*2)%2*3,x=b.x*T-6;
  X.globalCompositeOperation='lighter';X.globalAlpha=(.4+elan()*.3)*q;X.drawImage(LUEUR,x-60,b.a*T-40,180,n+80);X.globalCompositeOperation='source-over';X.globalAlpha=q*.94;for(let y=0;y<n;y+=96){const m=Math.min(96,n-y);X.drawImage(im,sx,sy,w,hh*m/96,x+(y/96%2?o:-o),b.a*T+y,60,m)}X.globalAlpha=1}
function poseGolem(g){const t=g.t,b=Math.floor(rythme);if(g.etat=='dort')return 10;if(g.etat=='eveil')return t<.7?9:8;if(g.etat=='libere')return 12+(t<1?11:0);if(g.etat=='ami')return parle?24+(b&1):[24,26,25,27][((b>>1)%4+4)%4];
  const pas=[2,0,3,1][Math.floor(g.tt*4)%4];if(g.act=='marche'||g.act=='centre')return pas;if(g.act=='panne')return g.pulse?5:9+(Math.floor(g.tt*2)&1);if(g.act=='cri')return t<.35?8:6;if(g.act=='accord')return 11;if(g.act=='frappe'){const q=(t-.4)%.97;return q>.35&&q<.75?5:8}
  const p=g.phrase;return p?.etat=='joue'?g.socles.some(s=>s.s>.25)?5:0:g.socles.some(s=>s.s>.25)?1:Math.floor(g.tt*1.5)&1?9:10}
function dessinePoseGolem(g,i,x,y,d,part,k=1){const im=MEL.golem;if(!im.complete)return;g.save();g.translate(Math.round(x),Math.round(y));g.scale(d*k,k);const f=(i,v)=>g.drawImage(im,i%8*256,Math.floor(i/8)*240+236-v,256,v+4,-128,-v,256,v+4); // les couleurs remontent des pieds jusqu'aux antennes
  if(i>=12)f(i,236);else{if(part<1)f(i,236);if(part>0)f(i+12,Math.round(232*part))}g.restore()}
function dessineGolem(){if(!mel)return;for(const b of mel.barr)barriereSon(b);
  for(const p of mel.phrases)signesPhrase(p);const g=golem;if(!g)return;if(mel.concert)dessineConcert(mel.concert);if(!aLEcran(g.x,300))return;
  const i=poseGolem(g),danse=g.etat=='ami'?elan()*7:0,dort=g.etat=='dort',s=dort&&!calme?1+Math.sin(g.tt*1.6)*.012:1,tr=g.act=='cri'&&g.etat=='combat'&&!calme?Math.sin(temps*50)*2:0;
  X.save();X.translate(g.x+tr,g.y+5+danse*.4);X.scale(1+danse*.002,s-danse*.004);dessinePoseGolem(X,i,0,0,i>=24?1:g.d<0?-1:1,g.vu/3);X.restore();
  if(g.phrase)for(const s of g.socles)obj('socle'+(s.s>0?1:0),s.x,s.y+4,1+s.s*.1); // devant lui pendant l'air
  if(dort&&!calme){const q=temps*.5%1;X.globalAlpha=1-q;X.font='30px VT323,monospace';X.textAlign='center';X.fillStyle='#fff4dc';X.fillText('Couac…',g.x-120-q*12,g.y-150-q*26);X.globalAlpha=1}
  if(g.phrase)signesPhrase(g.phrase);
  for(const q of mel.fausses)if(q.k=='vague'){for(const[c,w,y,hh]of[['#4a2a8c',42,18,20],['#8a5cc8',30,28,14],['#e08cff',18,36,12]]){X.fillStyle=c;X.fillRect(Math.round(q.x-w/2),q.y-y,w,hh)}}
    else{X.save();X.translate(Math.round(q.x),Math.round(q.y));X.rotate(Math.sin(q.t*9)*.35);X.filter=calme?'none':'hue-rotate(110deg) saturate(1.6)';obj('noteCristal',0,26);X.restore()}}
function signesPhrase(p){ // au-dessus de chaque cristal, ou sous chaque socle du Golem, sa note ; après deux erreurs, la prochaine scintille
  if(p.b!=null&&mel.barr[p.b].ok||p.etat=='attend'||!aLEcran(p.pts[1].x,500))return;for(const q of p.pts){const y=q.y+(p==golem?.phrase?34:-118)+(calme?0:Math.sin(temps*3+q.i)*3),on=q.s>0,aide=p.etat=='ecoute'&&(p.rate>1||p.t>5)&&p.suite[p.rang]==q.i;
    if(on||aide){X.globalCompositeOperation='lighter';X.globalAlpha=on?1:.5+Math.sin(temps*6)*.3;X.drawImage(LUEUR,q.x-70,y-70,140,140);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
    X.fillStyle='#1d1a3d';X.fillRect(q.x-20,y-20,40,40);X.fillStyle=on||aide?TEINTES_PHRASE[q.i]:'#6a6288';X.fillRect(q.x-17,y-17,34,34);X.fillStyle='#1d1a3d';X.fillRect(q.x-3,y-11,4,18);X.fillRect(q.x-9,y+3,10,7);X.fillRect(q.x+1,y-11,8,5)}}
const DANSEURS=[['picoti',-6.4],['tambourine',-4.9],['vinylou',5],['diapason',6.6]];
function danseur(k,x,y,i){const e=ENNEMIS[k],[im,w,hh,pied]=PLANCHES[e.planche],b=Math.floor(rythme)+i;if(!im.complete)return;const q=(rythme%1+1)%1,saut=calme?0:Math.sin(q*Math.PI)*(b%2?26:12);X.save();X.translate(Math.round(x),Math.round(y-saut)+3);X.scale(b%4<2?1:-1,1);X.drawImage(im,(b%2?5:7)*w,e.ligne*hh,w,hh,-w/2,-pied,w,hh);X.restore()}
function dessinePlatines(x,y,actif,avec=true){if(!avec){obj('tablePlatines',x,y,1.1);return}if(!MEL.platines.complete)return;const b=Math.floor(rythme),i=actif?[0,1,0,2,3,1,3,2][(b%8+8)%8]:temps%6>5?1:temps%9>8?3:0,q=actif?elan()*4:0;X.drawImage(MEL.platines,i*190,0,190,236,Math.round(x-95),Math.round(y-234*.86+q),190,236*.86-q)}
function dessineConcert(t){const g=golem,y=g.y+3,q=clamp(t-3,0,1);if(!q)return;X.globalAlpha=q;for(const s of[-1,1])obj('enceintes',g.x0+s*9.3*T,y,1.05+elan()*.05);
  dessinePlatines(g.x0-8*T+(VW<VH?3.5*T:0),y,true,h.qui!='dj'&&EQUIPE.includes('dj'));DANSEURS.forEach(([k,dx],i)=>danseur(k,g.x0+dx*T*(VW<VH?.62:1),y,i));X.globalAlpha=1;
  if(!calme&&etat=='jeu'&&battement>=0){const x=cam.x+rnd(0,VW);parts.push(...[0,1,2].map(i=>({x:x+i*20,y:cam.y-6,vx:rnd(-30,30),vy:rnd(90,150),t:3,T:3,c:TEINTES_PHRASE[(battement+i)%4],s:6,g:0,f:0})))}}
function dessineDJ(){const p=prison,s=scene,t=s?s.t:0,n=mel.inst.filter(i=>i.ok&&p.r.instruments.includes(i.n)).length,A=HEROS.dj.anims; // 32 endormie, 35 assise et triste, 33 lève la tête, 34 à moitié en couleurs
  const i=!s?[32,32,35,33,34][n]:t<.9?34:t<1.8?28:t<2.7?24:t<4.2?29+Math.floor(t*4)%3:A.idle[Math.floor(rythme*2)%8],saut=s&&t>1.8&&t<2.6?Math.sin((t-1.8)/.8*Math.PI)*50:0;
  X.save();X.translate(Math.round(p.x),Math.round(p.y-saut)+2);X.scale(-1,!s&&!calme?1+Math.sin(temps*1.7)*.02:1);dessineHeros(X,HEROS.dj,i);X.restore();
  if(!s&&n<3){X.font='26px VT323,monospace';X.textAlign='center';X.fillStyle='#fff4dc';const q=temps*.4%1;X.globalAlpha=1-q;X.fillText('…',p.x-40-q*10,p.y-90-q*30);X.globalAlpha=1}}
function melodiesConsigne(){if(!mel||etat!='jeu'||parle||scene||annonceT>0)return;const g=golem;
  if(prison?.q=='dj'){if(prison.vu&&Math.abs(h.x-prison.x)<760)bandeau('Réveille les instruments',mel.inst.filter(i=>i.ok&&prison.r.instruments.includes(i.n)).length,4);return}
  if(g?.etat=='combat'){const p=g.phrase;if(p)bandeau(p.etat=='joue'?'Écoute son petit air…':'À toi : frappe dans le même ordre',p.rang,p.suite.length);else if(g.act=='panne')bandeau(' ',g.amplis.filter(a=>a.ok).length,2);else bandeau('Airs retrouvés',g.n,3);return}
  const p=mel.phrases.find(p=>!mel.barr[p.b].ok&&(p.etat=='joue'||p.etat=='ecoute'));if(p)bandeau(p.etat=='joue'?'Écoute leur petit air…':'À toi : frappe dans le même ordre',p.rang,p.suite.length)}
/* ---------- au refuge : le coin des Mélodies. La DJ y mixe, et peut faire danser tout le monde autour d'elle ---------- */
const PLATINES=240.5,CENTRE_FETE=82;let centreFete=CENTRE_FETE;
const feteDJ=()=>!!N?.paisible&&fetons>0&&centreFete==PLATINES;
function lieuPlatines(){if(!EQUIPE.includes('dj')||fetons>0||Math.abs(PLATINES*T-h.x)>66)return null;return{nom:h.qui=='dj'?'Mixer':'Faire danser tout le monde',x:PLATINES*T,y:212,fait:lanceFeteDJ}}
function lanceFeteDJ(){centreFete=PLATINES;lanceFete();Musique.depuisLeDebut();rythme=0;mel=null;annonce('Montez le son !');if(h.qui=='dj'){h.assis=PLATINES;h.mixe=true;h.x=PLATINES*T;h.y=11*T;h.vx=h.vy=0;document.body.classList.add('assis')}}
function dessineCoinMelodies(){if(!aLEcran(240*T,1400)||!MEL.blocs.complete)return;const y=11*T+3,f=feteDJ();for(let x=225;x<=254;x++)if(aLEcran(x*T,60))X.drawImage(MEL.blocs,x%6*48,0,48,16,x*T,11*T-2,48,16);
  if(f)projecteursRefuge();for(const x of[235.9,245.2])obj('enceintes',x*T,y,.8+(f?elan()*.05:0));if(!f)obj('egaliseur',249.6*T,y,.9);else{const q=.9+elan()*.06;obj('egaliseur',249.6*T,y,q)}
  if(sauve.golem){const i=f?[24,26,25,27][((Math.floor(rythme/2))%4+4)%4]:temps%8>6.5?25:24;dessinePoseGolem(X,i,230.6*T,y+2+(f?elan()*4:0),1,1,.8)}
  if(EQUIPE.includes('dj')&&(h.qui!='dj'||h.mixe&&h.assis))dessinePlatines(PLATINES*T,y,f);else obj('tablePlatines',PLATINES*T,y,1.05)}
function projecteursRefuge(){if(calme)return;X.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=(233+i*3.8)*T,a=Math.sin(rythme*.39+i*1.3)*190;X.globalAlpha=.1+elan()*.12;X.fillStyle=['#f04de0','#5fe8ff','#ffd84a'][(i+Math.floor(rythme/4))%3];X.beginPath();X.moveTo(x-8,11*T);X.lineTo(x+8,11*T);X.lineTo(x+a+80,11*T-760);X.lineTo(x+a-80,11*T-760);X.fill()}X.globalAlpha=1;X.globalCompositeOperation='source-over'}
