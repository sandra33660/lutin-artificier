/* Le royaume des Songes, le cinquième : tout ce qui lui est propre est ici.
   reves      plateformes de rêve [de, à, ligne] : n'importe quel héros les fait apparaître en rendant ses couleurs à l'endroit ; elles restent
   illusions  seule la lueur du renard les révèle, quelques secondes [genre, de, à, ligne haute, ligne basse]
     chemin   invisible ; porte les héros tant qu'il est révélé        mur   semble plein ; s'ouvre tant qu'il est révélé
     faux     semble être un sol, mais on passe toujours au travers
   etoiles    à rallumer autour du renard endormi pour le réveiller    cauchemar : [colonne, début, fin de la salle], veilleuses : lampes cachées qui l'apaisent */
const PORTEE_LUEUR=430,dureeLueur=()=>amelioree('lueur')?12:7;
NIVEAUX.songes={
 nom:'Le royaume des Songes',musique:'songes',theme:'songes',l:190,h:18,depart:3,fin:181,
 sol:[[0,16,12],[25,54,12],[61,64,12],[74,79,11],[89,93,10],[94,117,12],[130,189,12]],
 plafond:[[96,117,4],[118,129,3],[130,139,4]],
 plat:[[33,35,10],[36,38,8],[39,41,6],[49,51,10],[52,53,8]],
 gelees:[[82,83,12],[111,111,15],[111,111,16]],
 creux:[[102,114,14,16],[109,111,12,13]],fissures:[],mobiles:[],
 reves:[[18,19,11],[22,23,11],[66,67,11],[70,71,10],[75,76,9],[78,80,7],[86,87,9]],
 illusions:[['chemin',56,59,12,12],['mur',105,106,5,11],['faux',109,111,12,13],['chemin',119,120,11,11],['chemin',122,124,10,10],['chemin',126,127,11,11],['chemin',154,155,10,10],['chemin',157,159,8,8]],
 cauchemar:[158,145,174],veilleuses:[[150,9.5],[158,6],[167,9.5]],
 ennemis:[['mouton',11],['luciole',14],['mouton',29],['luciole',63],['fantome',77],['mouton',76],['fantome',91],['ombre',100],['fantome',115],['ombre',135],['fantome',137],['mouton',178]],
 caisses:[[14,11],[31,11],[47,11],[63,11],[77,10],[91,9],[100,11],[132,11],[147,11],[170,11]],
 drapeaux:[27,62,75,97,114,131,143],
 etincelles:[[6,11],[7,11],[8,11],[18,10],[19,10],[22,10],[23,10],[56,11],[57,11],[58,11],[59,11],[66,10],[70,9],[75,8],[78,6],[80,6],[82,9],[83,8],[86,8],[87,8],[105,16],[106,16],[107,16],[119,10],[123,9],[126,10],[154,9],[157,7],[159,7],[176,11],[177,11]],
 secrets:[[78,80,5,6],[102,104,14,16]],
 decor:[['archeBois',1.5],['lanterneBois',6],['champiBleu',9.5],['tronc',14],['buisson',26],['lanterneBois',31],['champiBleu',37],['buisson',53],['lanterneBois',64],['epine3',95],['epine5',101],['epine2',107],['epine4',113],['epine5',134],['epine1',138],['lanterneBois',142],['archePierre',148],['champiBleu',154],['buisson',162],['archePierre',169],['champiBleu',176],['lanterneBois',179],['archeBois',187]],
 mots:[[13.5,8.4,'Rends ses couleurs au vide…'],[69,7.6,'Ici aussi, ça rêve…'],[82.5,11,'Boing !'],[101.5,8.4,'Ce mur a l’air un peu… trop sage.'],[116,8.2,'Le chemin est là. Il se cache.']]
};
/* ---------- le renard ---------- */
HEROS.renard={nom:'Renard des Songes',l:18,h:54,vitesse:330,saut:770,air:'bond',attaque:'queue',tir:'lueur',
 image:RENARD,c:140,hc:96,pied:92,foulee:{marche:64,course:125},
 anims:{idle:[0,0,0,0,1,1,1,1,0,0,2],marche:[3,4,5,6],course:[7,8,9,10,11],monte:[12],haut:[12],apex:[13],chute:[14],bond:[16,17],pose:[15],att:[18,19,20,20],tir:[22,21],mal:[23,24],ko:[25,26],assis:[27]}};
VOIX.renard=430;
const FICHE_RENARD={dessin:'songes',rumeur:'Quelqu’un dort sous la lune, plus loin que la forêt…',texte:'Doux, rêveur, et jamais pressé.',pouvoirs:['Lueur : révèle les illusions pendant quelques secondes','Coup de queue qui rend les couleurs','2ᵉ saut : un grand bond en avant']};
AIR.bond=p=>{const d=Actions.tenue('droite')-Actions.tenue('gauche')||p.d;p.d=d;p.vx=d*650;p.vy=-430;bip(520,1040,.22,'sine',.09);colore(p.x,p.y-26,115);for(let i=0;i<10;i++)parts.push({x:p.x-d*i*4,y:p.y-rnd(6,46),vx:-d*rnd(30,130),vy:rnd(-30,30),t:.5,T:.5,c:i%2?'#ffe88a':'#ffc6e6',s:6,g:0,f:2});return true};
ATTAQUES.queue={duree:.3,portee:92,y:30,degats:1,son(){bip(420,240,.12,'triangle',.07);bruit(.1,.04,4000)},couleur(p){colore(p.x+p.d*55,p.y-34,125)}};
TIRS.lueur={cout:0,attente:.9,pose(p){revele(p.x,p.y-34)}};
/* ---------- les créatures (fiches dans fiches.js, vie au refuge dans refuge.js) ---------- */
Object.assign(ENNEMIS,{
 mouton:{pv:1,h:54,l:28,planche:'songes',ligne:0,rebond:-900,special:t=>t<.3,cas:e=>Math.floor(e.x/14)&3,bouge(e,dt){marche(e,42,dt)}}, // sauter dessus l'aplatit et propulse très haut
 luciole:{pv:1,h:50,vol:140,planche:'songes',ligne:1,special:t=>t%.8<.4,cas:e=>e.t%3>2.3?7:Math.floor(e.t*10)&3,bouge(e){e.x=e.x0+Math.sin(e.t*.8)*110;e.y=e.y0+Math.sin(e.t*1.9)*44;e.d=Math.cos(e.t*.8)>0?1:-1}},
 fantome:{pv:1,h:66,vol:70,planche:'songes',ligne:2,special:t=>t<.5,cas:e=>Math.abs(h.x-e.x)<130&&Math.abs(h.y-e.y)<130&&h.d==Math.sign(e.x-h.x)?7:Math.floor(e.t*4)&3,bouge(e,dt){const vu=Math.abs(h.x-e.x)<250&&Math.abs(h.y-e.y)<220,bx=vu?h.x:e.x0+Math.sin(e.t*.6)*90,q=bx-e.x;if(Math.abs(q)>6){e.d=Math.sign(q);e.x+=e.d*Math.min(58*dt,Math.abs(q))}e.y=e.y0+Math.sin(e.t*2)*30}}, // glisse doucement vers le héros ; timide, il se cache les yeux quand on le regarde de près
 ombre:{pv:2,h:60,l:28,planche:'songes',ligne:3,special:t=>t>1.5,cas:e=>Math.floor(e.t*7)&3,bouge(e,dt){const vu=Math.abs(h.y-e.y)<80&&Math.abs(h.x-e.x)<230;if(vu&&Math.abs(h.x-e.x)>24)e.d=Math.sign(h.x-e.x);marche(e,vu?105:50,dt)}}
});
/* ---------- le réveil du renard : on ne frappe rien, on rallume les étoiles autour de lui ---------- */
RENCONTRES.renard={id:'songes',x:44,l:150,h:330,doux:true,mur:54.6,vue:560,tache:'rond',teintes:['#fff8d8','#ffd84a','#ffb6d8'],loin:62,
 etoiles:[[34,8.4],[37.5,6.2],[41.5,3.8],[50.3,8.2],[53.2,6]],
 avant:[['gardien','Chut… Il dort. Et ses étoiles se sont éteintes.'],['artificier','Alors on ne tape pas. On les rallume, tout doucement.']],
 apres:[['renard','Mmh… Quel beau rêve. Il y avait des couleurs partout.'],['artificier','Regarde autour de toi : elles sont vraiment revenues !'],['renard','Alors je viens. Ici, les yeux se trompent souvent. Pas les miens.']],
 lecons:[['Appuie sur {pouvoir} : sa lueur révèle ce qui est caché',()=>halos.length>0],['Appuie sur {attaquer} : un coup de queue qui rend les couleurs',()=>h.att>0],['En l’air, appuie encore sur {sauter} : un grand bond en avant',()=>!h.sol&&!h.air]]};
Object.assign(DIALOGUES,{
 'songes-arrivee':{id:'songes',x:4,dit:[['artificier','Où sommes-nous ? On dirait que tout le monde dort.'],['neige','Même les nuages ronflent.'],['ninja','Ne me réveillez pas, je crois que je vole.']]},
 'songes-nuages':{id:'songes',x:62,dit:[['renard','Les nuages gardent les rêves oubliés. Un peu de couleur, et ils reviennent.']]},
 'songes-labyrinthe':{id:'songes',x:95,dit:[['ninja','Je n’aime pas cet endroit. Les ombres me regardent.'],['renard','Ce sont des cauchemars. Ils mentent, mais ils ont surtout très peur.']]},
 'songes-sol':{id:'songes',x:107,dit:[['renard','Attention : ici, même le sol peut mentir.']]},
 'songes-sortie':{id:'songes',x:175,dit:[['neige','Je me sens tout léger. C’est grave ?'],['renard','Non. C’est ce qu’on appelle une bonne nuit.'],['gardien','Rentrons. Au refuge, il y a de la place pour ceux qui ont eu peur.']]}
});
MORCEAUX.songes={tempo:76,doux:true,
 accords:['F3 A3 C4','C3 E3 G3','D3 F3 A3','A3 C4 E4','F3 A3 C4','G3 B3 D4','C3 E3 G3','C3 E3 G3','D3 F3 A3','A3 C4 E4','F3 A3 C4','C3 E3 G3','D3 F3 A3','G3 B3 D4','F3 A3 C4','F3 A3 C4'].map(a=>a.split(' ')),
 melodie:['A4 . . C5 . . F5 .','E5 . . . G4 . . .','F4 . A4 . D5 . . .','C5 . . E5 . . . .','A5 . . G5 . . F5 .','D5 . . . B4 . . .','C5 . E5 . G5 . . .','E5 . . . . . . .',
  'D5 . . F5 . . A5 .','G5 . . E5 . . . .','F5 . . C5 . . A4 .','G4 . . . E5 . . .','F5 . D5 . A4 . . .','B4 . . D5 . . G5 .','A5 . . F5 . . C5 .','F5 . . . . . . .'].map(m=>m.split(' '))};
/* ---------- ce qui bouge ---------- */
let reves=[],illusions=[],etoiles=[],veilleuses=[],cauchemar=null,gouttes=[],halos=[],tachesVues=0;
function prepareSonges(){tachesVues=0;halos=[];gouttes=[];cauchemar=null;
  reves=(N.reves||[]).map(([a,b,r])=>({a,b,r,ok:false,t:0}));
  illusions=(N.illusions||[]).map(([k,a,b,c,d])=>{const i={k,a,b,c,d,t:0};if(k=='mur')remplit(i,1);return i});
  etoiles=prison?.r.etoiles?prison.r.etoiles.map(([x,y])=>({x:x*T+24,y:y*T,ok:false,t:0})):[];
  veilleuses=(N.veilleuses||[]).map(([x,y])=>({x:x*T+24,y:y*T,vue:0,ok:false}));
  if(N.cauchemar){const[x,a,b]=N.cauchemar;cauchemar={x:x*T+24,x0:x*T+24,y:6.5*T,a:a*T,b:b*T,t:0,prochaine:2,vu:false,paix:0,choc:0,calin:0,faux:[],brumes:[]}}}
function remplit(i,v){for(let x=i.a;x<=i.b;x++)for(let y=i.c;y<=i.d;y++)map[y][x]=v}
const dedans=(i,x,y,l,hh)=>x+l>i.a*T&&x-l<(i.b+1)*T&&y>i.c*T&&y-hh<(i.d+1)*T;
const touchee=(t,x,y,m=30)=>couvre(t,x,y)||[[0,m],[0,-m],[m,0],[-m,0]].some(([a,b])=>couvre(t,x+a,y+b));
const allumees=()=>veilleuses.filter(v=>v.ok).length;
const limiteSonges=L=>cauchemar&&!cauchemar.paix?cauchemar.b-L:Infinity; // la brume barre la sortie tant qu'il n'est pas apaisé
function paillettes(x,y,n,l=30){for(let i=0;i<n;i++)parts.push({x:x+rnd(-l,l),y:y+rnd(-16,16),vx:rnd(-50,50),vy:rnd(-110,-10),t:rnd(.5,1.1),T:1.1,c:['#fff8d8','#ffd84a','#ffc6e6','#c79cff'][i%4],s:6,g:40,f:1})}
function revele(x,y){halos.push({x,y,t:0});[660,880,1320].forEach((f,i)=>bip(f,f*1.02,.4,'sine',.06,i*.07));
  let n=0;for(const i of illusions){const dx=x-clamp(x,i.a*T,(i.b+1)*T),dy=y-clamp(y,i.c*T,(i.d+1)*T);if(Math.hypot(dx,dy)<PORTEE_LUEUR){if(i.t<=0)n++;i.t=dureeLueur();if(i.k!='faux')remplit(i,i.k=='mur'?0:2)}}
  if(cauchemar)for(const f of cauchemar.faux)if(Math.hypot(f.x-x,f.y-y)<PORTEE_LUEUR&&f.parti<=0){f.parti=8;paillettes(f.x,f.y,20,70);n++}
  for(const v of veilleuses)if(!v.ok&&Math.hypot(v.x-x,v.y-y)<PORTEE_LUEUR)v.vue=dureeLueur();
  if(n)bip(990,1980,.3,'triangle',.05,.2)}
function discute(dit){const l=dit.filter(([q])=>EQUIPE.includes(q));if(l.length){parle={dit:l,i:0,t:0};voix()}}
function pasSonges(dt){if(N.theme!='songes'&&!illusions.length)return;
  for(const o of halos)o.t+=dt;halos=halos.filter(o=>o.t<.8);
  const neuves=taches.slice(tachesVues);tachesVues=taches.length;
  for(const r of reves){if(r.ok){r.t=Math.min(1,r.t+dt*2.5);continue}
    if(neuves.some(t=>{for(let x=r.a;x<=r.b;x++)if(touchee(t,x*T+24,r.r*T+10,40))return true;return false})){r.ok=true;for(let x=r.a;x<=r.b;x++)map[r.r][x]=2;const x=(r.a+r.b+1)/2*T;paillettes(x,r.r*T,16,(r.b-r.a+1)*24);[784,988,1318].forEach((f,i)=>bip(f,f,.25,'triangle',.06,i*.08))}}
  for(const i of illusions){if(i.t<=0)continue;i.t-=dt;
    if(i.k=='mur'&&i.t<=0&&(dedans(i,h.x,h.y,h.def.l+4,h.def.h)||ennemis.some(e=>dedans(i,e.x,e.y,20,40))))i.t=.2; // ne se referme jamais sur quelqu'un
    if(i.t<=0){i.t=0;if(i.k!='faux')remplit(i,i.k=='mur'?1:0)}}
  if(etat!='jeu'||finT)return;
  // les étoiles du renard
  if(prison?.r.doux&&!scene){for(const e of etoiles){if(e.ok){e.t+=dt;continue}
      if(neuves.some(t=>touchee(t,e.x,e.y,44))){e.ok=true;prison.vu=true;const n=etoiles.filter(e=>e.ok).length;paillettes(e.x,e.y,18);bip(520+n*110,1040+n*220,.4,'sine',.1);colore(e.x,e.y,200+n*40)}}
    if(etoiles.length&&etoiles.every(e=>e.ok)&&h.sol&&!h.mort)libereHeros()}
  pasCauchemar(dt)}
function pasCauchemar(dt){const c=cauchemar;if(!c)return;c.t+=dt;c.choc=Math.max(0,c.choc-dt);
  if(c.paix){c.paix+=dt;c.y+=(8.4*T-c.y)*Math.min(1,dt*.8);if(c.paix>1.6&&!c.dit){c.dit=true;discute([['renard','Voilà… Il est enfin rassuré. Il peut dormir paisiblement.'],['artificier','Mais ces cauchemars… ce ne sont pas les tiens ?'],['renard','Non… La brume est faite de cauchemars. Je crois qu’ils viennent de quelqu’un de très grand… et de très fatigué.'],['artificier','Alors peut-être que lui aussi a besoin de nous…']])}return}
  for(const v of veilleuses){if(v.ok)continue;v.vue=Math.max(0,v.vue-dt);
    if(v.vue>0&&taches.some(t=>touchee(t,v.x,v.y,36))){v.ok=true;const n=allumees();c.choc=.6;gouttes=[];c.prochaine=3;paillettes(v.x,v.y,26);[523,659,784,1046].slice(0,n+1).forEach((f,i)=>bip(f,f,.35,'triangle',.09,i*.1));colore(v.x,v.y,300+n*60);
      if(n<3)coeurArene(clamp(h.x+(h.x<c.x?-110:110),c.a+60,c.b-60),solEn(Math.floor(h.x/T))*T-260,12*T);
      if(n==1)c.faux=[-1,1].map(s=>({s,x:c.x,y:c.y,parti:0,prochaine:2+s}));if(n==2)c.brumes=[c.a+150,c.b-150].map((x,i)=>({x,d:i?-1:1,partie:0}));
      if(n==veilleuses.length){c.tendre=true;c.faux=[];c.brumes=[];annonce('Il n’a presque plus peur…')}
      else annonce(n==1?'Une veilleuse rallumée !':'Encore une !')}}
  if(c.tendre&&!c.paix){pasCalin(c,dt);if(c.calin>=1){c.paix=.01;colore(c.x,c.y+100,1300);paillettes(c.x,c.y+60,60,130);[523,659,784,1046,1318,1568].forEach((f,i)=>bip(f,f,.5,'sine',.08,i*.13));annonce('Le cauchemar s’apaise…')}return}
  if(c.paix)return;
  if(!(h.x>c.a&&h.x<c.b+20)||h.mort){gouttes=[];return}
  if(!c.vu){c.vu=true;bip(180,70,1,'triangle',.12);discute([['renard','Il ne nous veut pas de mal. Il a peur du noir.'],['renard','Des veilleuses sont cachées ici. Ma lueur les montre, vos couleurs les rallument.']])}
  c.x+=clamp(h.x-c.x,-1,1)*(46-allumees()*9)*dt;c.x=clamp(c.x,c.a+130,c.b-130);c.y=6.5*T+Math.sin(c.t*1.3)*14;
  if(!c.conseil&&(tirs.some(t=>Math.hypot(t.x-c.x,t.y-c.y)<130)||h.att>0&&Math.hypot(h.x-c.x,h.y-40-c.y)<170)){c.conseil=true;c.choc=.4;if(!parle)discute([['renard','Le frapper ne sert à rien. Il lui faut de la lumière.']])}
  pasMensonges(c,dt);
  c.prochaine-=dt;if(c.prochaine<=0&&!parle){c.prochaine=[2.1,2.8,3.6][allumees()];const x=clamp(h.x+h.vx*.35,c.a+20,c.b-20);gouttes.push({x,y:c.y+60,t:1,sol:solEn(Math.floor(x/T))*T});bip(260,130,.4,'triangle',.05)}
  gouttes=gouttes.filter(g=>{if(g.t>0){g.t-=dt;return true}g.y+=430*dt; // l'ombre au sol prévient d'abord
    if(Math.abs(h.x-g.x)<h.def.l+16&&g.y>h.y-h.def.h&&g.y<h.y+16){blesse(Math.sign(h.x-g.x)||1);pouf(g.x,g.y,8,'#5a4596');return false}
    if(g.y>g.sol){pouf(g.x,g.sol,8,'#5a4596');bruit(.1,.05,700);return false}return true})}
/* il ment, parce qu'il a peur : d'abord des reflets de lui-même (la lueur du renard les dissipe), puis des nappes de brume (un peu de couleur les efface) */
function pasMensonges(c,dt){
  for(const f of c.faux){f.parti=Math.max(0,f.parti-dt);const bx=clamp(c.x+f.s*4.6*T,c.a+60,c.b-60);f.x+=clamp(bx-f.x,-120*dt,120*dt);f.y=c.y+20+Math.sin(c.t*1.3+f.s*2)*16;if(f.parti>0||parle)continue;f.prochaine-=dt;
    if(f.prochaine<=0){f.prochaine=allumees()>1?4.6:3.6;const x=clamp(f.x+rnd(-90,90),c.a+20,c.b-20);gouttes.push({x,y:f.y+50,t:1,sol:solEn(Math.floor(x/T))*T});bip(220,120,.3,'triangle',.03)}}
  for(const b of c.brumes){if(b.partie>0){b.partie-=dt;if(b.partie<=0)b.x=b.d>0?c.a+80:c.b-80;continue}b.x+=b.d*62*dt;if(b.x<c.a+70)b.d=1;if(b.x>c.b-70)b.d=-1;const y=solEn(Math.floor(b.x/T))*T;b.y=y;b.ne=Math.min(1,(b.ne||0)+dt);
    if(h.att>0&&(b.x-h.x)*h.d>-30&&(b.x-h.x)*h.d<ATTAQUES[h.def.attaque].portee+30&&Math.abs(y-h.y)<70||tirs.some(t=>Math.abs(t.x-b.x)<46&&Math.abs(t.y-y+30)<50)||halos.some(o=>o.t<.1&&Math.hypot(o.x-b.x,o.y-y)<240)){b.partie=6;b.ne=0;colore(b.x,y-24,150);paillettes(b.x,y-24,16);bip(500,1000,.25,'sine',.08);continue}
    if(b.ne>=1&&!h.mort&&Math.abs(h.x-b.x)<30+h.def.l&&h.y>y-30)blesse(Math.sign(h.x-b.x)||1)}}
/* les trois veilleuses brillent : il ne reste qu'à s'approcher, sans gestes brusques, et à rester un instant près de lui */
function pasCalin(c,dt){gouttes=[];const y=9.6*T;c.y+=clamp(y-c.y,-60*dt,60*dt);if(h.mort)return;const loin=Math.abs(h.x-c.x),brusque=h.att>0||tirs.length>0;
  if(brusque&&loin<330){if(c.calin>0||c.choc<=0)bip(300,180,.3,'triangle',.06);c.calin=0;c.choc=.4;c.x=clamp(c.x+Math.sign(c.x-h.x||1)*170*dt,c.a+130,c.b-130);return}
  if(loin<130&&h.sol){c.calin=Math.min(1,c.calin+dt/2.4);if(Math.random()<dt*9)paillettes(c.x,c.y+40,1,70);if(Math.floor(c.calin*6)!=Math.floor((c.calin-dt/2.4)*6))bip(392+c.calin*400,392+c.calin*400,.4,'sine',.07)}else c.calin=Math.max(0,c.calin-dt*.3)}
/* ---------- dessin ---------- */
const secteurSonges=x=>N.secteur??(x<58?0:x<94?1:x<140?2:1),blocsSonges=x=>SOLS_SONGES[secteurSonges(x)],bordSonges=x=>['#33202e','#a99ad8','#17122a'][secteurSonges(x)];
const estReve=(x,y)=>reves.some(r=>r.r==y&&x>=r.a&&x<=r.b)||illusions.some(i=>i.k=='chemin'&&i.c==y&&x>=i.a&&x<=i.b);
const poseReve=(a,b,y)=>{for(let x=a;x<=b;x++)X.drawImage(BLOCS_SONGES,(x==a?0:x==b?2:1)*48,144,48,30,x*T,y,T,30)};
function trampoline(x,y,q){if(at(x-1,y)==4)return;let n=1;while(at(x+n,y)==4)n++;X.drawImage(BLOCS_SONGES,144,144,144,48,x*T-9-q,y*T-3+q,n*T+18+q*2,T+3-q)} // un seul nuage, quelle que soit la largeur
const voisinSonges=(a,b,m)=>{const x=(cam.x+VW/2)/T;return clamp(Math.min((x-a)/m,(b-x)/m),0,1)}; // 1 au milieu du secteur, 0 en dehors
function fondSonges(){const cy=cam.y-(H*T-VH),voisin=N.secteur==null?voisinSonges:a=>+(N.secteur==(a<0?0:2));X.fillStyle='#bb7088';X.fillRect(0,0,VW,VH);couche(CIEL_SONGES,.05,0,VH*.8/362);
  const lx=VW/2+(41*T-cam.x-VW/2)*.3;if(lx>-200&&lx<VW+200)X.drawImage(ARBRE_LUNE,620,0,368,368,Math.round(lx-184),Math.round(5.4*T-cam.y*.9-204),368,368);
  const c=cauchemar;if(c?.paix){X.globalAlpha=clamp((c.paix-1)/3,0,1);X.drawImage(CROISSANT,Math.round(VW/2+(c.x-cam.x-VW/2)*.3-300),Math.round(VH*.07-cam.y*.1),230,230);X.globalAlpha=1}
  const b=VH*.86-cy*.2;const sous=(im,v,y,k,c)=>{if(!X.globalAlpha)return;couche(im,v,y,k);X.fillStyle=c;X.fillRect(0,Math.round(y+im.height*k)-2,VW,VH)};X.globalAlpha=voisin(-60,64,8);sous(BOIS_SONGES,.3,b-150-192*1.5,1.5,'#6b4540');X.globalAlpha=1-voisin(-60,60,8);sous(NUAGES_SONGES,.35,b-156*1.9-14,1.9,'#80618c');X.globalAlpha=1;
  const n=voisin(92,143,5);if(n){X.globalAlpha=n*.78;X.fillStyle='#150c2e';X.fillRect(0,0,VW,VH);X.globalAlpha=1}}
const aLEcran=(x,m)=>x>cam.x-m&&x<cam.x+VW+m;
function arbreSonges(){if(N.secteur==null&&aLEcran(45*T,420)){X.drawImage(ARBRE_LUNE,0,0,616,496,44*T-276,12*T-492,616,496);X.drawImage(ARBRE_LUNE,620,380,92,48,44*T-56,12*T-190-42,92,48)}} // derrière les plateformes
function songesNiveau(){ // sous le voile gris
  for(const i of illusions){if(!aLEcran(i.a*T,500))continue;const fin=i.t>0&&i.t<1.8&&Math.floor(temps*8)%2;
    if(i.k=='mur'){if(i.t>0){X.globalAlpha=fin?.6:.22;for(let x=i.a;x<=i.b;x++)for(let y=i.c;y<=i.d;y++)bloc(1,x,y,x*T,y*T);X.globalAlpha=1}}
    else if(i.k=='faux'){X.globalAlpha=i.t>0?fin?.6:.2:1;const o=calme?0:Math.round(Math.max(0,Math.sin(temps*1.1)-.9)*30);for(let x=i.a;x<=i.b;x++)for(let y=i.c;y<=i.d;y++)X.drawImage(blocsSonges(x),(y==i.c?x%3:3+(x+y)%3)*48,0,48,48,x*T,y*T+(y==i.c?o:0),T,T);X.globalAlpha=1}}
}
function contour(a,b,c,d,col){X.strokeStyle=col;X.lineWidth=3;X.setLineDash([12,9]);X.lineDashOffset=calme?0:-temps*24;X.strokeRect(a*T+2,c*T+2,(b-a+1)*T-4,(d-c+1)*T-4);X.setLineDash([])}
const scintille=(x,y,g)=>{const q=(temps*.45+alea(g))%1;if(q<.16){const s=q<.05||q>.11?3:6;X.fillStyle='#fff8d8';X.fillRect(Math.round(x-s/2),Math.round(y-s*1.5),s,s*3);X.fillRect(Math.round(x-s*1.5),Math.round(y-s/2),s*3,s)}};
function songesDessus(){ // par-dessus le voile
  for(const r of reves){if(!aLEcran(r.a*T,300))continue;
    if(r.ok){X.globalAlpha=r.t;poseReve(r.a,r.b,r.r*T-Math.round((1-r.t)*14));X.globalAlpha=1}
    else{X.globalAlpha=.3+.12*Math.sin(temps*2+r.a);X.fillStyle='#b9b6cc';X.fillRect(r.a*T+3,r.r*T+3,(r.b-r.a+1)*T-6,15);X.globalAlpha=.75;contour(r.a,r.b,r.r,r.r-.62,'#e6e3f4');X.globalAlpha=1;for(let x=r.a;x<=r.b;x++)scintille(x*T+24,r.r*T-8,x)}}
  for(const i of illusions){if(!aLEcran(i.a*T,500))continue;
    if(i.t>0){if(i.k=='chemin'){X.globalAlpha=i.t<1.8&&Math.floor(temps*8)%2?.35:.9;poseReve(i.a,i.b,i.c*T);X.fillStyle='#8fe8ff';X.fillRect(i.a*T,i.c*T-3,(i.b-i.a+1)*T,6);X.globalAlpha=1}else contour(i.a,i.b,i.c,i.d,'#8fe8ff')}
    else if(i.k!='faux')scintille((i.a+i.b+1)/2*T+(alea(i.a)-.5)*40,(i.c+i.d)/2*T+20,i.a)}
  if(cauchemar&&!cauchemar.paix){const c=cauchemar;for(const f of c.faux){if(f.parti>0&&f.parti<7.4||!CAUCHEMARS.complete)continue;X.globalAlpha=(f.parti>0?(f.parti-7.4)*1.6:1)*(.5+(calme?0:Math.sin(c.t*5+f.s)*.12));X.save();X.translate(Math.round(f.x),Math.round(f.y));X.scale(-1,1);X.drawImage(CAUCHEMARS,0,0,300,256,-105,-95,210,179);X.restore();X.globalAlpha=1}
    for(const b of c.brumes)if(b.partie<=0&&b.y)for(let i=0;i<4;i++){X.globalAlpha=.72*(b.ne||0);X.fillStyle=i%2?'#2c1f4a':'#5a4596';X.beginPath();X.ellipse(b.x-33+i*22,b.y-15-(i%2)*9+(calme?0:Math.sin(temps*2.4+i)*4),24,19,0,0,7);X.fill();X.globalAlpha=1}}
  const c=cauchemar;if(c&&aLEcran(c.x,200)){const n=allumees(),k=c.paix?Math.max(.6,.85-c.paix*.1):.85+Math.sin(c.t*2)*.02,tr=c.choc>0&&!calme?Math.sin(temps*60)*5:0;X.drawImage(CAUCHEMARS,n*300,0,300,256,Math.round(c.x-150*k+tr),Math.round(c.y-136*k+(c.paix?Math.sin(temps*1.5)*6:0)),300*k,256*k);
    if(c.paix>1){X.font='24px VT323,monospace';X.textAlign='center';X.fillStyle='#fff4dc';X.fillText('Zzz…',c.x+70,c.y-70*k+Math.sin(temps*2)*4)}}
  for(const v of veilleuses){if(!aLEcran(v.x,60))continue;const y=v.y+(calme?0:Math.sin(temps*2+v.x)*4);
    if(v.ok){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,v.x-95,y-95,190,190);X.globalCompositeOperation='source-over';spr(S.veilleuse,v.x,y+33)}
    else if(v.vue>0){X.globalAlpha=v.vue<1.8&&Math.floor(temps*8)%2?.35:1;spr(S.veilleuseOff,v.x,y+33);X.globalAlpha=1;X.strokeStyle='#8fe8ff';X.lineWidth=3;X.setLineDash([9,9]);X.beginPath();X.arc(v.x,y,46,temps,temps+6.28);X.stroke();X.setLineDash([])}
    else scintille(v.x,y,v.x)}
  for(const g of gouttes){X.fillStyle='#150c2e';X.globalAlpha=.55;const l=g.t>0?(1-g.t)*28+6:30;X.beginPath();X.ellipse(g.x,g.sol,l,7,0,0,7);X.fill();X.globalAlpha=1;if(g.t<=0){X.fillStyle='#5a4596';X.fillRect(Math.round(g.x)-9,Math.round(g.y)-24,18,24);X.fillRect(Math.round(g.x)-15,Math.round(g.y)-15,30,15);X.fillStyle='#9a88dc';X.fillRect(Math.round(g.x)-9,Math.round(g.y)-12,6,6)}}
  if(c&&!c.paix&&aLEcran(c.b,120))for(let i=0;i<7;i++){X.globalAlpha=.5;X.fillStyle=i%2?'#2c1f4a':'#4a3678';const y=12*T-i*78+Math.sin(temps*1.5+i)*8;X.beginPath();X.ellipse(c.b+34+Math.sin(temps+i*2)*10,y,44,52,0,0,7);X.fill();X.globalAlpha=1}
  for(const o of halos){X.globalAlpha=(1-o.t/.8)*.8;X.strokeStyle='#fff8d8';X.lineWidth=9;X.beginPath();X.arc(o.x,o.y,PORTEE_LUEUR*Math.min(1,o.t*1.9),0,7);X.stroke();X.strokeStyle='#8fe8ff';X.lineWidth=3;X.beginPath();X.arc(o.x,o.y,PORTEE_LUEUR*Math.min(1,o.t*1.6),0,7);X.stroke();X.globalAlpha=1}}
function dessineDormeur(){const p=prison,s=scene,t=s?s.t:0,n=etoiles.filter(e=>e.ok).length/etoiles.length,branche=p.y-190;
  for(const[i,e]of etoiles.entries()){const y=e.y+(calme?0:Math.sin(temps*1.6+i*2)*5);if(e.ok){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,e.x-80,y-80,160,160);X.globalCompositeOperation='source-over'}spr(e.ok?S.etoileOn:S.etoileOff,e.x,y+28,1,e.ok?3+Math.max(0,.4-e.t)*3:3)}
  // 32 endormi, 33 une oreille bouge, 34 à moitié recoloré, 35 en couleurs, 36 ouvre un œil, 37 s'étire, 38 étonné, 39 saute de joie
  const x=Math.round(p.x),i=!s?n>=.5?34:temps%4>3.6?33:32:t<.9?35:t<1.7?36:t<2.9?37:t<3.5?38:t<4.1?39:HEROS.renard.anims.idle[Math.floor(temps*5)%11],q=clamp((t-3.5)/.6,0,1),y=branche+(p.y-branche)*q*q-Math.sin(q*Math.PI)*40,souffle=!s&&!calme?1+Math.sin(temps*1.7)*.025:1;
  X.save();X.translate(x,Math.round(y)+2);X.scale(-1,souffle);dessineHeros(X,HEROS.renard,i);X.restore();
  if(!s){X.font='26px VT323,monospace';X.textAlign='center';X.fillStyle='#fff4dc';const q=temps*.5%1;X.globalAlpha=1-q;X.fillText('z',x-46-q*14,branche-50-q*34);X.fillText('Z',x-58-q*18,branche-70-q*40);X.globalAlpha=1}}
function songesConsigne(){if(N.theme!='songes'||etat!='jeu'||parle||scene||annonceT>0)return;let m='',n=0,l=0;
  if(prison?.r.doux&&prison.vu&&Math.abs(h.x-prison.x)<760){m='Rends leurs couleurs aux étoiles';n=etoiles.filter(e=>e.ok).length;l=etoiles.length}
  else if(cauchemar?.tendre&&!cauchemar.paix&&h.x>cauchemar.a){m='Approche, tout doucement';n=Math.floor(cauchemar.calin*5);l=5}
  else if(cauchemar?.vu&&!cauchemar.paix&&h.x>cauchemar.a&&h.x<cauchemar.b+20){m=(cauchemar.vuT=(cauchemar.vuT||0)+1)<420?'Trouve et rallume les veilleuses':' ';n=allumees();l=veilleuses.length}
  if(m)bandeau(m,n,l)}
function bandeau(m,n,l){ // une consigne et des cases qui se remplissent ; ' ' : les cases seules
  X.font='28px VT323,monospace';X.textAlign='center';const w=Math.round(X.measureText(m).width/2)+16,y=hautUtile()-(m==' '?34:0);if(m==' '){for(let i=0;i<l;i++){X.fillStyle=i<n?'#ffd84a':'#8f88ad';X.fillRect(Math.round(VW/2-l*17+i*34+4),y+20,26,10)}return}X.fillStyle='#ffd84a';X.fillRect(VW/2-w-3,y-3,w*2+6,68);X.fillStyle='#2b2650';X.fillRect(VW/2-w,y,w*2,62);X.fillStyle='#fff4dc';X.fillText(m,VW/2,y+26);
  for(let i=0;i<l;i++){X.fillStyle=i<n?'#ffd84a':'#4a4560';X.fillRect(Math.round(VW/2-l*17+i*34+4),y+40,26,10)}}
