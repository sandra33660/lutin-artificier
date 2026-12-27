/* Les Sables fleuris, le sixième royaume : tout ce qui lui est propre est ici.
   ressorts   cactus-boules [colonne] : en couleurs, ils fleurissent et propulsent très haut
   portes     [colonne, ligne haute, ligne basse, {rune:colonne}] s'ouvre quand on rend ses couleurs à la rune ; {dalles:[..]} quand toutes les dalles brillent en même temps
   oasis      [colonne et ligne de la fontaine, premier et dernier creux du bassin, surface, nénuphars [de, à]] : la fontaine en couleurs remplit le bassin
   figues     figuiers de Barbarie qui s'ouvrent en quatre étapes
   dino       [colonne, première et dernière colonne du sanctuaire] */
const SABLES={blocs:image('sables_blocs'),ciel:image('sables_ciel'),loin:image('sables_loin'),pres:image('sables_pres'),dino:image('sables_dino')},OBJ_SABLES=image('sables_objets');
for(const n in CASES_SABLES){const[x,y,w,hh]=CASES_SABLES[n];OBJETS[n]=[x,w,hh,OBJ_SABLES,y]}
PLANCHES.sables=[image('sables_ennemis'),130,110,107,4];
const DUREE_DALLE=9;
NIVEAUX.sables={
 nom:'Les Sables fleuris',musique:'sables',theme:'sables',l:206,h:18,depart:3,fin:198,
 sol:[[0,18,12],[19,24,11],[25,31,10],[32,41,12],[46,56,12],[57,72,6],[73,88,12],[89,90,9],[91,96,12],[97,98,11],[99,104,9],[105,112,12],[113,122,16],[123,130,12],[131,142,16],[143,205,12]],
 plafond:[[78,96,3]],
 plat:[[18,21,6],[24,27,4],[35,38,9],[61,63,3],[69,72,1],[85,86,10],[92,93,10],[113,113,14],[127,129,7],[131,131,14],[145,147,5],[168,170,9],[182,184,9]],
 gelees:[],creux:[[100,104,10,11]],fissures:[[104,10],[104,11]],mobiles:[],
 ressorts:[14,54,66,126,149],
 portes:[[82,4,11,{rune:79}],[96,4,11,{dalles:[87,94]}]],
 oasis:[[110,12,113,122,12,[[114,115],[117,118],[120,121]]],[128,7,131,142,12,[[133,134],[136,137],[139,140]]]],
 figues:[7,29,49,61,107,144,156,193],
 dino:[177,164,188],
 ennemis:[['fennec',11],['solaire',28],['epineux',37],['fennec',49],['solaire',62],['epineux',70],['gecko',73],['epineux',80],['gecko',88],['epineux',93],['fennec',108],['solaire',125],['epineux',146],['fennec',153],['gecko',98]],
 caisses:[[9,11],[34,11],[59,5],[76,11],[106,11],[129,11],[151,11],[166,11]],
 drapeaux:[20,47,74,106,123,143,161],
 etincelles:[[5,11],[6,11],[7,11],[42.5,8],[43.5,8],[44.5,8],[54.5,7],[54.5,5],[66.5,2],[100,8],[102,8],[104,8],[101,11],[102,11],[103,11],[114.5,10],[117.5,10],[120.5,10],[126.5,8],[133.5,10],[136.5,10],[139.5,10],[191,11],[192,11],[194,11],[195,11]],
 secrets:[[24,27,2,3],[100,103,10,11],[145,147,3,4]],
 decor:[['cactusGrand',1.5],['rocherSable',21.5],['cactusFleur',26.5],['mare',33.8],['cactusGrand',39.5],['aiguille',51],['palmier',58.5],['cactusFleur',64.5],['colonneSable',69.5],['colonneSable',76],['lanterneSable',84],['lanterneSable',91.5],['amphore',95],['palmier',105.7],['palmier',148],['archeSable',152.8],['cactusGrand',159],['aiguille',163],['aiguille',189.5],['archeSable',195.2],['palmier',203]],
 mots:[[14.6,8.2,'Ce cactus boude. Un peu de couleur ?'],[79.5,8,'Une rune endormie…'],[90,6,'Deux dalles. Il faut être vif !'],[102.4,7.4,'Ça sonne creux, là-dessous.'],[118,9.4,'L’eau reviendra-t-elle ?'],[128,3.6,'Rien ne coule, là-haut…']]
};
/* ---------- les créatures (fiches dans fiches.js) ---------- */
Object.assign(ENNEMIS,{
 fennec:{pv:1,h:78,planche:'sables',ligne:0,special:t=>t<.3,cas:e=>e.y<e.sol-4?Math.floor(e.t*9)&1:6,bouge(e,dt){ // s'assoit, puis bondit vers le héros
   if(e.y>=e.sol){if(e.t>1.1){e.t=0;e.vy=-640;e.d=Math.sign(h.x-e.x)||1}}else marche(e,230,dt);
   e.vy+=1700*dt;e.y=Math.min(e.sol,e.y+e.vy*dt);if(e.y>=e.sol){if(e.vy>300)pouf(e.x,e.y,4,'#e8b46a');e.vy=0}}},
 gecko:{pv:1,h:56,planche:'sables',ligne:1,special:t=>t<.3,mur:true,cas:e=>e.bas?Math.floor(e.t*7)&3:0,bouge(e){ // grimpe et redescend le long du mur voisin
   if(e.s==null){const c=Math.floor(e.x/T),r=e.sol/T,mur=q=>{let y=r-1;while(at(c+q,y)==1)y--;return r-1-y};const d=mur(1),g=mur(-1);e.s=d>=g?1:-1;e.course=Math.max(0,Math.max(d,g)*T-58);e.x=(e.s>0?c+1:c)*T-e.s*22}
   const q=e.t*1.1%6.283;e.y=e.sol-e.course*(.5-.5*Math.cos(q));e.bas=q<3.1416?-1:1;e.d=e.bas<0?e.s:-e.s}},
 epineux:{pv:1,h:58,l:26,planche:'sables',ligne:2,special:t=>t<.3,roule:e=>e.pique>.9,cas:e=>e.pique>.4?7:Math.floor(e.x/16)&3,bouge(e,dt){ // se met en boule quand on approche : on attend qu'il se calme, ou on le touche
   e.peur=Math.max(0,(e.peur||0)-dt);if(!e.peur&&Math.abs(h.x-e.x)<150&&Math.abs(h.y-e.y)<100){e.peur=3.4;bip(520,240,.15,'square',.03)}
   e.pique=clamp((e.pique||0)+(e.peur>1.4?3:-4)*dt,0,1);if(e.pique<.1)marche(e,45,dt)}},
 solaire:{pv:1,h:62,l:28,planche:'sables',ligne:3,special:()=>true,cas:e=>e.vole?5:Math.floor(e.x/14)&3,bouge(e,dt){ // trottine, puis ouvre ses ailes et fait une grande boucle
   const q=e.t%6;if(q<2.4){e.vole=false;e.y=e.sol;marche(e,55,dt);e.xv=e.x;e.dv=e.d}else{if(!e.vole)bip(300,700,.25,'triangle',.03);e.vole=true;const u=(q-2.4)/3.6;e.xv??=e.x;e.dv??=e.d;e.x=clamp(e.xv+e.dv*Math.sin(u*Math.PI)*210,30,W*T-30);e.y=e.sol-Math.sin(u*Math.PI)*(135+Math.sin(e.t*5)*8);e.d=u<.5?e.dv:-e.dv}}}
});
Object.assign(DIALOGUES,{
 'sables-arrivee':{id:'sables',x:4,dit:[['neige','Du sable. Partout. Et pas un glaçon.'],['ninja','Moi, je me sens croustillant.'],['artificier','Ce désert n’est pas vide. Il a juste oublié de fleurir.']]},
 'sables-ruines':{id:'sables',x:74,dit:[['gardien','Ces pierres se souviennent du soleil.'],['renard','Rendez-leur un peu de lumière. Elles s’ouvriront.']]},
 'sables-oasis':{id:'sables',x:106,dit:[['neige','Une fontaine à sec…'],['gardien','L’eau n’est pas partie. Elle attend qu’on l’appelle.']]},
 'sables-epines':{id:'sables',x:154,dit:[['renard','Quelqu’un gronde, derrière les épines.'],['artificier','Il a l’air fâché.'],['gardien','Ou triste. De loin, ça se ressemble.']]},
 'sables-sortie':{id:'sables',x:190,dit:[['ninja','J’ai du sable dans mes pépites.'],['neige','Et moi, je veux bien rentrer. Vite.']]}
});
VOIX.dino=130;
const MERCI_DINO=[['dino','Mes fleurs… Elles se sont rouvertes ?'],['artificier','Tu n’étais pas méchant. Tu avais soif de couleurs.'],['dino','Personne ne s’approche jamais. À cause des épines.'],['artificier','Viens là, gros cactus… Aïe !'],['dino','C’était… un câlin ?'],['artificier','Un tout petit. Et ça valait le coup.'],['dino','Prends cette graine dorée. Elle ne pousse que près des amis.']];
MORCEAUX.sables={tempo:108,
 accords:['E3 G3 B3','F3 A3 C4','E3 G3 B3','D3 F3 A3','E3 G3 B3','F3 A3 C4','G3 B3 D4','E3 G3 B3','A3 C4 E4','G3 B3 D4','F3 A3 C4','E3 G3 B3','A3 C4 E4','F3 A3 C4','D3 F3 A3','E3 G3 B3'].map(a=>a.split(' ')),
 melodie:['E5 . F5 E5 . D5 B4 .','C5 . . A4 . C5 F5 .','E5 . B4 . G5 . F5 E5','D5 . . F5 . . A4 .','B4 . E5 F5 . G5 . .','A5 . G5 F5 . E5 C5 .','D5 . B4 . G5 . F5 .','E5 . . . . . . .',
  'A5 . . G5 . E5 C5 .','B4 . D5 . G5 . . .','F5 . E5 . C5 . A4 .','B4 . . E5 . . . .','C5 . E5 A5 . G5 E5 .','F5 . A5 . G5 . F5 .','D5 . F5 E5 . D5 A4 .','E5 . . . . . . .'].map(m=>m.split(' '))};
/* ---------- ce qui bouge ---------- */
let ressorts=[],portes=[],bassins=[],semis=[],dino=null,piquants=[],sablesVus=0;
function prepareSables(){ressorts=[];portes=[];bassins=[];semis=[];piquants=[];dino=null;sablesVus=0;if(N.theme!='sables')return;
  ressorts=N.ressorts.map(x=>({x,y:solEn(x),ok:false,t:0,s:0}));
  portes=N.portes.map(([x,a,b,q])=>({x,a,b,ok:false,t:0,rune:q.rune&&{x:q.rune*T+24,y:solEn(q.rune)*T,ok:false},dalles:(q.dalles||[]).map(x=>({x:x*T+24,y:solEn(x)*T,t:0}))}));
  for(const p of portes)for(let y=p.a;y<=p.b;y++)map[y][p.x]=1;
  bassins=N.oasis.map(([x,y,a,b,r,feuilles])=>({x:x*T+24,y:y*T,a,b,r,feuilles,ok:false,t:0}));
  const zone=c=>zones.find(z=>z.x==c*T+24&&z.y==solEn(c)*T-20);
  for(const x of N.figues)semis.push({n:'figue',x:x*T+24,y:solEn(x)*T,z:zone(x),t:0});
  // le désert devient un jardin : des plantes sortent du sable là où les couleurs reviennent
  const sortes=['fleursRoses','fleursJaunes','fleursViolettes','agave','cactusBoule','fleursRoses','figuier','fleursJaunes'];
  for(let c=2;c<W-2;c+=2+Math.floor(hasard(c+5)*3)){if(!N.sol.some(([a,b])=>c>=a&&c<=b))continue;const r=solEn(c),z=zone(c);if(!z||r>12||c>=ruinesDe()[0]&&c<=ruinesDe()[1]||N.dino&&c>N.dino[1]&&c<N.dino[2]&&c%2||N.figues.some(x=>Math.abs(x-c)<2)||ressorts.some(q=>c>=q.x-1&&c<=q.x+2)||bassins.some(b=>Math.abs(b.x/T-c)<2.5))continue;semis.push({n:sortes[Math.floor(hasard(c+31)*8)],x:c*T+24,y:r*T,z,t:0})}
  if(!N.dino)return;const[x,a,b]=N.dino;dino={x:x*T+24,x0:x*T+24,y:solEn(x)*T,a:a*T,b:(b+1)*T,d:-1,etat:sauve.dino?'ami':'dort',n:sauve.dino?3:0,vu:sauve.dino?3:0,act:'attente',t:0,tt:0,inv:0,saut:0,suite:[]}}
const surRessort=(x,y)=>ressorts.find(r=>r.ok&&x>=r.x&&x<=r.x+1&&y==r.y-2);
function remplitBassin(b){ // l'eau remonte et porte des nénuphars
  b.ok=true;for(let x=b.a;x<=b.b;x++)for(let y=b.r;y<=b.r+3;y++)map[y][x]=y==b.r?EAU:FOND_EAU;for(const[u,v]of b.feuilles)for(let x=u;x<=v;x++)map[b.r][x]=2;
  for(const e of etinc)if(e.x>b.a*T&&e.x<(b.b+1)*T&&e.y>b.r*T)e.y=(b.r-1)*T+24;for(const z of zones)if(z.x>b.a*T&&z.x<(b.b+1)*T&&z.y>b.r*T){z.ok=true;z.fleur=null}
  if(h.x>b.a*T-30&&h.x<(b.b+1)*T+30&&h.y>b.r*T+4&&!h.mort){pouf(h.x,h.y-20,14,'#9ff0e0');h.x=h.x<(b.a+b.b+1)/2*T?(b.a-1)*T:(b.b+2)*T;h.y=b.r*T;h.vx=h.vy=0}} // l'eau repose sur la berge ceux qui étaient au fond
// ce qui attend un peu de couleur : un coup ou un tir le réveille à coup sûr, quel que soit le héros
const endormis=()=>N.theme!='sables'?[]:[...ressorts.filter(r=>!r.ok).map(r=>[(r.x+1)*T,r.y*T-50]),...portes.filter(p=>p.rune&&!p.ok).map(p=>[p.rune.x,p.rune.y-60]),...bassins.filter(b=>!b.ok).map(b=>[b.x,b.y-60])];
function reveilleSables(x,y,l){if(toucheGrand(x,y,l)||toucheMecas(x,y,l))return true;if(N.theme=='melodies')return toucheMelodies(x,y,l);const c=endormis().find(([a,b])=>Math.abs(a-x)<l&&Math.abs(b-y)<104);if(c)colore(c[0],c[1],130);return!!c}
function ouvrePorte(p){p.ok=true;for(let y=p.a;y<=p.b;y++)map[y][p.x]=0;bruit(.7,.16,500);secoue=calme?0:4;[392,523,659,784].forEach((f,i)=>bip(f,f,.25,'triangle',.08,i*.1));for(let y=p.a;y<=p.b;y++)pouf(p.x*T+24,y*T+30,4,'#e8b46a')}
function pasSables(dt){if(N.theme!='sables')return;
  if(!sablesVus)for(const z of zones)if(ressorts.some(r=>z.y<r.y*T-60&&z.y>r.y*T-150&&z.x>r.x*T&&z.x<(r.x+2)*T))z.fleur=null; // pas de petite fleur sur la grande
  const neuves=taches.slice(sablesVus),reprise=sablesVus==0&&taches.length>3;sablesVus=taches.length;
  for(const r of ressorts){if(r.ok){r.t=Math.min(1,r.t+dt*2);r.s=Math.max(0,r.s-dt);continue}if(neuves.some(t=>touchee(t,(r.x+1)*T,r.y*T-50,46))){r.ok=true;if(!reprise){paillettes((r.x+1)*T,r.y*T-90,16);[523,784,1046].forEach((f,i)=>bip(f,f,.2,'triangle',.07,i*.08))}}}
  for(const p of portes){if(p.ok){p.t+=dt;continue}
    if(p.rune){if(neuves.some(t=>touchee(t,p.rune.x,p.rune.y-60,46))){p.rune.ok=true;ouvrePorte(p);paillettes(p.rune.x,p.rune.y-60,24)}continue}
    for(const d of p.dalles){d.t=Math.max(0,d.t-dt);if(etat=='jeu'&&!h.mort&&h.sol&&Math.abs(h.x-d.x)<40&&Math.abs(h.y-d.y)<6){if(d.t<=0){bip(440,880,.25,'triangle',.09);paillettes(d.x,d.y-20,10);colore(d.x,d.y-30,140)}d.t=DUREE_DALLE}}
    const allume=p.dalles.filter(d=>d.t>0);if(allume.length==p.dalles.length){for(const d of p.dalles)d.t=1e9;ouvrePorte(p)}
    else if(allume.length&&Math.floor(allume[0].t*2)!=Math.floor((allume[0].t+dt)*2))bip(allume[0].t<3?990:660,allume[0].t<3?990:660,.04,'square',.025)}
  for(const b of bassins){if(b.ok){b.t+=dt;continue}if(neuves.some(t=>touchee(t,b.x,b.y-60,40))){remplitBassin(b);b.t=reprise?9:0;if(!reprise){bruit(1.6,.12,900);[330,392,494,587,784].forEach((f,i)=>bip(f,f,.35,'sine',.09,i*.16));colore((b.a+b.b+1)/2*T,b.r*T,(b.b-b.a+3)*T*.6);annonce('L’eau revient !')}}}
  for(const s of semis)if(s.z?.ok)s.t=reprise?1:Math.min(1,s.t+dt*.7);
  pasDino(dt)}
/* ---------- le Dino Cactus : on ne le bat pas. Il fonce, s'étourdit contre un rocher, et on rouvre une de ses fleurs. Trois fois. ----------
   etat : dort, eveil, combat, libere, ami     n : fleurs rouvertes     suite : ce qu'il va faire ensuite */
const enCombatDino=()=>dino?.etat=='combat'||dino?.etat=='eveil';
const limiteSables=L=>dino&&!['libere','ami'].includes(dino.etat)?dino.b-L:Infinity,departSables=L=>enCombatDino()?dino.a+L:0;
const TOURS=[['vise','charge','etourdi'],['jet','vise','charge','etourdi'],['tempete','bond','vise','feinte','vise','charge','etourdi']]; // n : aussi les rochers qui tombent quand il heurte la paroi
const DUREES={attente:()=>1.2-dino.n*.15,vise:()=>.85-dino.n*.08,charge:()=>9,etourdi:()=>3.6,jet:()=>1.5,bond:()=>1.35,feinte:()=>1,tempete:()=>4.2,surprise:()=>1.4};
function acteDino(a){const d=dino;d.act=a;d.t=0;d.fin=DUREES[a]();if(a=='vise'){d.d=Math.sign(h.x-d.x)||1;bip(110,190,.6,'sawtooth',.05)}if(a=='etourdi')d.suite=[]}
function pasDino(dt){const d=dino;if(!d)return;d.tt+=dt;d.t+=dt;d.inv=Math.max(0,d.inv-dt);d.vu+=clamp(d.n-d.vu,-dt*.8,dt*.8);
  if(etat!='jeu'||finT)return;pasPiquants(dt);
  if(d.etat=='dort'){if(h.x>d.a+110&&h.sol&&!h.mort){d.etat='eveil';d.t=0;annonce('Le Dino Cactus');bruit(1,.2,420);bip(80,50,1.2,'sawtooth',.09);secoue=calme?0:7}return}
  if(d.etat=='eveil'){if(d.t>1.6){d.etat='combat';d.suite=[];acteDino('attente')}return}
  if(d.etat=='libere'){h.inv=.3;for(let i=1;i<7;i++)if(d.t-dt<i*.45&&d.t>=i*.45){const x=d.x+rnd(-260,260),y=d.y-rnd(150,330);boum(x,y,150,40);feux.push({x,y,t:0});petales.push({x:d.x+rnd(-90,90),y:d.y-rnd(60,190),t:0});bip(330*1.19**i,660*1.19**i,.3,'triangle',.08)}
    for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);if(d.t>3.4&&h.sol){d.etat='ami';d.t=0;d.d=Math.sign(h.x-d.x)||1;parle={dit:MERCI_DINO,i:0,t:0};voix()}return}
  if(d.etat=='ami'){for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);if(Math.abs(h.x-d.x)>30)d.d=Math.sign(h.x-d.x);return}
  if(h.mort){d.etat='dort';d.x=d.x0;d.d=-1;d.saut=0;piquants=[];return} // les fleurs déjà rouvertes le restent
  const passe=k=>d.t-dt<k&&d.t>=k;d.saut=0;
  if(d.act=='attente'){d.d=Math.sign(h.x-d.x)||1;if(Math.abs(h.x-d.x)>190)d.x+=d.d*58*dt}
  else if(d.act=='charge'){d.x+=d.d*(460+d.n*45)*dt;if(Math.random()<dt*30)pouf(d.x-d.d*60,d.y,1,'#e8b46a');const bord=d.d>0?d.b-100:d.a+100;
    if((bord-d.x)*d.d<=0){d.x=bord;bruit(.5,.26,500);bip(120,50,.4,'sine',.2);secoue=calme?0:11;for(let i=0;i<5;i++)pouf(d.x+d.d*70,d.y-i*36,5,'#d98a52');d.t=d.fin;for(let i=0;i<(d.n?2+d.n:0);i++)piquants.push({k:'roche',x:clamp(h.x+(i-1)*150+rnd(-30,30),d.a+30,d.b-30),y:d.y-560-i*190,vx:0,vy:0});for(const q of piquants)if(q.k=='roche')q.but=q.x}}
  else if(d.act=='feinte'){d.x+=d.d*(d.t<.5?480:Math.max(0,480-(d.t-.5)*1500))*dt;if(passe(.5)){bruit(.35,.14,1800);bip(300,150,.3,'sawtooth',.04)}if(d.t>.5&&Math.random()<dt*40)pouf(d.x+d.d*60,d.y,1,'#e8b46a')} // il freine d'un coup, et recommence
  else if(d.act=='tempete'){if(passe(.05)){bruit(4,.12,700);d.vent=h.x<(d.a+d.b)/2?-1:1}if(d.t>.9){if(!h.mort)h.x+=d.vent*(h.sol?120:170)*dt;for(let i=0;i<2;i++)parts.push({x:h.x-d.vent*rnd(200,700),y:d.y-rnd(0,330),vx:d.vent*rnd(700,1000),vy:rnd(-20,20),t:.9,T:.9,c:i?'#f0c070':'#fff0c8',s:5,g:0,f:0})}
    for(const k of[1.3,2.3,3.3])if(passe(k))piquants.push({k:'boule',x:d.vent>0?d.a+20:d.b-20,y:d.y,vx:d.vent*330,r:0})}
  else if(d.act=='jet'){if(passe(.05))bip(300,620,.35,'square',.03);if(passe(.6)){bruit(.2,.12,2600);const n=3+d.n;for(let i=0;i<n;i++){const but=clamp(h.x+(i-(n-1)/2)*105,d.a+20,d.b-20),v=1.15;piquants.push({k:'epine',x:d.x-d.d*40,y:d.y-150,vx:(but-d.x+d.d*40)/v,vy:(150-1100*v*v/2)/v,but})}}}
  else if(d.act=='bond'){const q=clamp((d.t-.35)/.6,0,1);d.saut=Math.sin(q*Math.PI)*120;if(passe(.95)){bruit(.4,.24,500);secoue=calme?0:9;for(const s of[-1,1])piquants.push({k:'vague',x:d.x+s*70,y:d.y,vx:s*330})}}
  d.x=clamp(d.x,d.a+100,d.b-100);
  if(d.t>=d.fin){const etourdi=d.act=='etourdi';if(d.act=='attente')d.suite=[...TOURS[Math.min(2,d.n)]];acteDino(etourdi||d.act=='surprise'||!d.suite.length?'attente':d.suite.shift())}
  if(Math.abs(h.x-d.x)<62+h.def.l&&h.y>d.y-d.saut-118&&h.y-h.def.h<d.y-d.saut&&d.act!='surprise'){
    if(d.act=='etourdi'){if(h.vy>60&&h.y<d.y-70){h.vy=-620;h.air=true;h.pilon=false;fleurDino()}}else blesse(Math.sign(h.x-d.x)||1)}}
function toucheDino(x,y){const d=dino;if(!d||d.etat!='combat'||Math.abs(x-d.x)>92||y<d.y-d.saut-215||y>d.y+10)return false;if(d.inv>0||d.act=='surprise')return true;
  if(d.act=='etourdi'){fleurDino();return true}
  d.inv=.4;bip(1500,900,.06,'square',.05);for(let i=0;i<5;i++)parts.push({x,y:y-10,vx:rnd(-160,160),vy:rnd(-200,-20),t:.4,T:.4,c:'#ffe9b0',s:6,g:500,f:1});
  if(!d.conseil&&!parle){d.conseil=true;parle={dit:[['artificier','Aïe ! Ses épines le protègent… Et s’il fonçait dans un rocher ?']],i:0,t:0};voix()}return true}
const frappeDino=(p,a)=>{if(!dino)return false;const q=(dino.x-p.x)*p.d;return q>-30&&q<a.portee+58&&toucheDino(dino.x,p.y-a.y)};
function fleurDino(){const d=dino;d.n++;d.inv=1;piquants=[];colore(d.x,d.y-100,300+d.n*120);boum(d.x,d.y-170,170,60);petales.push({x:d.x+d.d*20,y:d.y-190,t:0});if(d.n<3)coeurArene(clamp(h.x+(h.x<d.x?-120:120),d.a+60,d.b-60),d.y-240,d.y);
  if(d.n<3){acteDino('surprise');annonce(d.n==1?'Une fleur se rouvre !':'Encore une !');[523,659,784].forEach((f,i)=>bip(f,f,.3,'triangle',.09,i*.1));return}
  d.etat='libere';d.t=0;tirs=[];secoue=calme?0:8;score+=20;colore(d.x,d.y-120,1700,'gerbe');for(const z of zones)if(z.x>d.a-600&&z.x<d.b+600)z.ok=true;sauve.dino=true;enregistre();annonce('Le désert refleurit !');[523,659,784,1046,1318,1568].forEach((f,i)=>bip(f,f,.4,'triangle',.08,i*.12))}
function pasPiquants(dt){piquants=piquants.filter(q=>{q.x+=q.vx*dt;if(q.k=='vague'){if(Math.random()<.5)pouf(q.x,q.y,1,'#e8b46a');if(!h.mort&&Math.abs(h.x-q.x)<16+h.def.l&&h.y>q.y-34)blesse(Math.sign(q.vx));return q.x>dino.a&&q.x<dino.b}
  if(q.k=='boule'){q.r+=q.vx*dt/20;if(!h.mort&&Math.abs(h.x-q.x)<17+h.def.l&&h.y>q.y-34){blesse(Math.sign(q.vx));return false}if(h.att>0&&(q.x-h.x)*h.d>-20&&(q.x-h.x)*h.d<ATTAQUES[h.def.attaque].portee&&Math.abs(q.y-h.y)<60){colore(q.x,q.y-20,110);pouf(q.x,q.y-20,8,'#c98a4a');return false}return q.x>dino.a+8&&q.x<dino.b-8}
  q.vy+=1100*dt;q.y+=q.vy*dt;
  if(q.k!='roche'&&h.att>0&&(q.x-h.x)*h.d>-20&&(q.x-h.x)*h.d<ATTAQUES[h.def.attaque].portee&&Math.abs(q.y-(h.y-40))<70){colore(q.x,q.y,110);petales.push({x:q.x,y:q.y,t:0});bip(800,1500,.12,'triangle',.07);return false}
  if(!h.mort&&Math.abs(h.x-q.x)<h.def.l+(q.k=='roche'?20:9)&&q.y>h.y-h.def.h&&q.y<h.y+6){blesse(Math.sign(q.vx)||1);return false}
  if(q.y>dino.y-4){pouf(q.x,dino.y,4,'#e8b46a');return false}return true})}
/* ---------- dessin ---------- */
function fondSables(){const cy=cam.y-(H*T-VH);X.fillStyle='#3e93d8';X.fillRect(0,0,VW,VH);
  if(SABLES.ciel.complete){const k=Math.max(VH*.95/444,VW*1.12/887),w=887*k,q=clamp(cam.x/Math.max(1,W*T-VW),0,1);X.drawImage(SABLES.ciel,Math.round(-(w-VW)*q),Math.round(-cy*.03-VH*.06),Math.round(w),Math.round(444*k))} // une seule image, sans répétition : il n'y a qu'un soleil
  const bas=(im,v,y,k,c)=>{couche(im,v,y,k);X.fillStyle=c;X.fillRect(0,Math.round(y+im.height*k)-2,VW,VH)};bas(SABLES.loin,.14,VH*.36-cy*.12,1.4,'#f3ae86');bas(SABLES.pres,.38,VH*.42-cy*.3,1.15,'#ef9a3c');X.globalAlpha=.2;X.fillStyle='#f6c9a0';X.fillRect(0,0,VW,VH);X.globalAlpha=1}
const lisse=(px,py,i=0)=>X.drawImage(SABLES.blocs,192+(i&1)*48,0,48,48,px,py,T,T);
function blocSables(c,x,y,px,py){const B=SABLES.blocs;
  if(c==2&&bassins.some(b=>b.ok&&y==b.r&&x>=b.a&&x<=b.b))c=EAU;
  if(c==EAU||c==FOND_EAU){const p=portes.length&&bassins.find(b=>x>=b.a&&x<=b.b),o=calme?0:Math.floor(temps*14)%144,sx=(x*48+o)%144,m=p?clamp((1.6-p.t)/1.6,0,1)*4*T:0,hy=py+m; // l'eau monte d'abord du fond
    const w=Math.min(48,144-sx),dy=(y%2)*48;X.globalAlpha=c==EAU?.92:.96;X.drawImage(B,288+sx,dy,w,48,px,hy,w,T);if(w<48)X.drawImage(B,288,dy,48-w,48,px+w,hy,48-w,T);X.globalAlpha=1;
    if(c==FOND_EAU){X.globalAlpha=.18+.14*(y-12);X.fillStyle='#04405e';X.fillRect(px,hy,T,T);X.globalAlpha=1}else{X.fillStyle='#d8fff6';X.fillRect(px,hy+(calme?0:Math.round(Math.sin(temps*2+x)*2)),T,3)}return}
  if(c==GELEE_EAU){X.drawImage(CAV.blocs,480,0,48,48,px,py,T,T);return}
  if(c==2)return; // plateformes, cactus et nénuphars : dessinés d'un bloc par sablesNiveau
  if(c==3){X.drawImage(B,144,0,48,48,px,py,T,T);return}
  if(portes.some(p=>!p.ok&&p.x==x&&y>=p.a&&y<=p.b))return;
  const haut=y>0&&y<H&&at(x,y-1)!=1&&at(x,y-1)!=3&&at(x,y-1)<EAU&&!(y<=3&&x>77&&x<97);X.drawImage(B,(x%3)*48,haut?0:48+((y+200)%2)*48,48,48,px,py,T,T)}
const ruinesDe=()=>N.ruines||(N.dino?[78,96]:[-9,-9]);
function murRuines(){const[a,b]=ruinesDe();if(a<0)return; // le fond des ruines, dans l'ombre
  if(cam.x>(b+4)*T||cam.x+VW<(a-1)*T)return;for(let x=Math.max(a,Math.floor(cam.x/T)-1);x<=Math.min(b,(cam.x+VW)/T+1);x++)for(let y=4;y<12;y++)X.drawImage(SABLES.blocs,(x%3)*48,48+(y%2)*48,48,48,x*T,y*T,T,T);X.fillStyle='rgba(52,20,44,.62)';X.fillRect(a*T,4*T,(b-a+1)*T,8*T);X.fillStyle='rgba(255,210,120,.13)';for(let x=a+2;x<b-3;x+=6){X.beginPath();X.moveTo(x*T,4*T);X.lineTo(x*T+70,4*T);X.lineTo(x*T+190,12*T);X.lineTo(x*T+60,12*T);X.fill()}}
function sablesNiveau(){ // sous le voile gris
  let sx=0;const place={};for(let n=2;n<6;n++){place[n]=sx;sx+=n*48+16}
  for(const[a,b,r]of N.plat){const n=b-a+1;if(!aLEcran((a+b)/2*T,300)||map[r][a]!=2)continue;if(n<2)X.drawImage(SABLES.blocs,place[2]+30,148,48,60,a*T,r*T-10,48,60);else X.drawImage(SABLES.blocs,place[n],148,n*48+12,106,a*T-6,r*T-10,n*48+12,106)}
  for(const p of portes){if(!aLEcran(p.x*T,700))continue;const bas=p.b+1;if(p.t<1.2){const q=p.ok?p.t/1.2:0,n=p.b-p.a+1;X.save();X.beginPath();X.rect(p.x*T-4,p.a*T,T+8,n*T);X.clip();const o=Math.round(-q*n*T);for(let y=p.a;y<=p.b;y++)lisse(p.x*T,y*T+o,y);X.fillStyle=p.ok?'#ffd84a':'#8a4632';X.fillRect(p.x*T,p.a*T+o,4,n*T);X.fillRect(p.x*T+T-4,p.a*T+o,4,n*T);X.restore()}
    if(p.rune)obj('rune'+(p.rune.ok?1:0),p.rune.x,p.rune.y+4);
    for(const d of p.dalles)obj('dalle'+(d.t>0&&!(d.t<3&&Math.floor(temps*8)%2)?1:0),d.x,d.y+14,.82)}
  for(const s of semis){if(!aLEcran(s.x,90))continue;if(s.n=='figue'){obj('figue'+Math.min(3,Math.floor(s.t*3.99)),s.x,s.y+3);continue}if(s.t<=0)continue;const k=s.t<1?1-(1-s.t)**3:1,[a,w,hh,im,b]=OBJETS[s.n];X.save();X.translate(Math.round(s.x),s.y+4);if(!calme)X.transform(1,0,Math.sin(temps*1.4+s.x)*.03,1,0,0);X.drawImage(im,a,b,w,hh,-w*k*.45,-hh*k*.9,w*k*.9,hh*k*.9);X.restore()}
  for(const r of ressorts){const x=(r.x+1)*T,q=r.s>0?Math.sin(r.s*40)*r.s*30:0;if(!aLEcran(x,120))continue;const n=r.ok?'ressort1':'ressort0',[a,w,hh,im,b]=OBJETS[n];X.drawImage(im,a,b,w,hh,Math.round(x-w/2-q/2),Math.round(r.y*T+4-hh+q),w+q,hh-q)}
  for(const b of bassins){if(aLEcran(b.x,160))obj('fontaineS'+(b.ok?Math.min(3,1+Math.floor(b.t/1.1)):0),b.x,b.y+4,b.y<12*T?.8:1);if(b.ok)for(const[u,v]of b.feuilles)nenuphar(u,v,b)}}
function nenuphar(u,v,b){const q=clamp((b.t-1.2)*1.5,0,1);if(!q)return;const x=(u+v+1)/2*T,w=(v-u+1)*T*q,y=b.r*T+(calme?0:Math.round(Math.sin(temps*1.6+u)*1.5));for(const[c,l,t,dy]of[['#0c4a3a',w+8,14,1],['#3f9a3a',w+2,10,0],['#7fcf4a',w-14,4,0]]){X.fillStyle=c;X.fillRect(Math.round(x-l/2),y+dy,l,t)}
  if(u%2){X.fillStyle='#c93a72';X.fillRect(x+w*.22,y-12,24,12);X.fillStyle='#ff8ab8';X.fillRect(x+w*.22+3,y-15,6,12);X.fillRect(x+w*.22+15,y-15,6,12);X.fillRect(x+w*.22+9,y-18,6,15);X.fillStyle='#ffe07a';X.fillRect(x+w*.22+9,y-9,6,6)}}
function poseDino(d){const t=d.t,k=Math.floor(d.tt*3)&3;if(d.etat=='dort')return 15;if(d.etat=='eveil')return t<.6?15:10;if(d.etat=='libere')return t<1.4?12:14;if(d.etat=='ami')return d.tt%5>3.6?14:k;
  return{vise:8,charge:Math.floor(t*9)&1?8:9,feinte:t<.5?Math.floor(t*9)&1?8:9:10,tempete:Math.floor(t*4)&1?10:8,etourdi:13,surprise:t<.7?12:0,jet:t<.6?8:10,bond:t<.35?8:t<.95?10:8}[d.act]??(Math.abs(h.x-d.x)>190?4+(Math.floor(d.tt*4)&3):k)}
function dessinePoseDino(g,i,x,y,d,part,k=1){const im=SABLES.dino;if(!im.complete)return;const sx=i%8*210,sy=Math.floor(i/8)*216;g.save();g.translate(Math.round(x),Math.round(y));g.scale(d*k,k);if(part<1)g.drawImage(im,sx,sy,210,216,-105,-212,210,216); // les couleurs remontent des pattes jusqu'aux fleurs
  if(part>0){const v=Math.round(212*part);g.drawImage(im,sx,sy+432+212-v,210,v+4,-105,-v,210,v+4)}g.restore()}
function dessineDino(){const d=dino;if(!d||!aLEcran(d.x,260))return;const dors=d.etat=='dort',i=poseDino(d),tr=d.act=='vise'&&d.etat=='combat'&&!calme?Math.sin(temps*50)*3:0,s=calme?1:1+Math.sin(d.tt*(dors?1.6:2.6))*.012;
  if(d.saut>0){X.globalAlpha=.3;X.fillStyle='#3a1414';X.beginPath();X.ellipse(d.x,d.y+2,70,8,0,0,7);X.fill();X.globalAlpha=1}
  X.save();X.translate(d.x+tr,d.y+5-d.saut);X.scale(1,s);dessinePoseDino(X,i,0,0,d.d,d.vu/3);if(d.inv>.8&&d.etat=='combat'){X.globalCompositeOperation='lighter';X.globalAlpha=.5;dessinePoseDino(X,i,0,0,d.d,d.vu/3)}X.restore();
  if(d.act=='etourdi'&&d.etat=='combat'){for(let k=0;k<3;k++){const q=d.tt*4+k*2.1;obj('etincelle',d.x+d.d*10+Math.cos(q)*62,d.y-168+Math.sin(q)*12,.7)}X.globalCompositeOperation='lighter';X.drawImage(LUEUR,d.x-120,d.y-250,240,200);X.globalCompositeOperation='source-over'}
  if(dors&&!calme){const q=temps*.5%1;X.globalAlpha=1-q;X.font='30px VT323,monospace';X.textAlign='center';X.fillStyle='#fff4dc';X.fillText('Grr…',d.x-110-q*12,d.y-170-q*26);X.globalAlpha=1}
  if(d.etat=='ami'&&parle?.dit==MERCI_DINO&&parle.i==6)obj('graineDoree',d.x+d.d*92,d.y-88+(calme?0:Math.sin(temps*3)*5),1.1);
  for(const q of piquants)if(q.k=='vague'){X.fillStyle='#c97a34';X.fillRect(Math.round(q.x)-21,q.y-18,42,20);X.fillStyle='#f2b45c';X.fillRect(Math.round(q.x)-15,q.y-30,30,15);X.fillRect(Math.round(q.x)-9,q.y-39,18,12)}
    else if(q.k=='boule'){X.save();X.translate(Math.round(q.x),q.y-20);X.rotate(q.r);for(let i=0;i<5;i++){X.rotate(Math.PI/5);X.fillStyle='#6a3a1a';X.fillRect(-21,-3,42,6);X.fillStyle='#d8a05a';X.fillRect(-15,-6,30,3)}X.restore()}
    else if(q.k=='roche'){ombre(q.x,d.y,16+clamp((q.y-d.y+900)/900,0,1)*18);X.save();X.translate(Math.round(q.x),Math.round(q.y)-24);X.fillStyle='#3a1a14';X.fillRect(-24,-24,48,48);X.fillStyle='#b8623a';X.fillRect(-21,-21,42,42);X.fillStyle='#e08a52';X.fillRect(-21,-21,33,12);X.fillStyle='#8a4632';X.fillRect(-6,3,27,18);X.restore()}
    else{X.globalAlpha=.45;X.fillStyle='#3a1414';X.fillRect(Math.round(q.but)-15,d.y-3,30,6);X.globalAlpha=1;X.save();X.translate(Math.round(q.x),Math.round(q.y));X.rotate(Math.atan2(q.vy,q.vx));X.fillStyle='#4a2412';X.fillRect(-18,-6,30,12);X.fillStyle='#ffe0a0';X.fillRect(-15,-3,30,6);X.fillStyle='#fff8d8';X.fillRect(9,-3,9,3);X.restore()}}
function sablesConsigne(){if(!dino||dino.etat!='combat'||etat!='jeu'||parle||annonceT>0)return;const e=dino.act=='etourdi';bandeau(e?'Vite, touche sa fleur !':dino.n?' ':'Fais-le foncer dans un rocher',dino.n,3)}
