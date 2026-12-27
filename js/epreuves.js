/* Les épreuves d'équipe : un petit niveau de plus par royaume, à résoudre à plusieurs héros. Il s'ouvre quand le royaume est fini et que l'équipe demandée est réunie.
   Le principe : ce que fait un héros reste là quelques secondes, le temps d'en appeler un autre.
     signes   [genre, colonne, ligne du sol, groupe, secondes] : socle (le bonhomme de neige retombe dessus), pousse (racines du Gardien), cristal (écho de la DJ) ; 0 seconde : pour toujours
     herses   [colonne, ligne haute, ligne basse, groupes, reste] : ouverte tant que tous ses groupes sont éveillés ; reste : une fois ouverte, ou franchie, elle ne se referme plus
     ponts    [de, à, ligne, groupe] : présent tant que son groupe est éveillé       vitres [colonne, haut, bas] : seul l'écho les traverse
     fentes   trop étroites pour tout le monde : on tire au travers       aides [colonne, phrase] : pour « Un indice ? »
   N.equipe : les seuls héros admis ici. Rien de tout cela ne compte dans le pourcentage du royaume. */
if(!Array.isArray(sauve.epreuves))sauve.epreuves=[];
let epr=null;
const HEROS_SIGNE={socle:'neige',pousse:'gardien',cristal:'dj'},TEINTE_GROUPE={a:'#ffd84a',b:'#5fe8ff',c:'#ff8ac0'},SOL_E=11,PRIX_EPREUVE=40;
const equipeIci=()=>N.equipe||EQUIPE;
/* ---------- on construit une épreuve salle par salle, de gauche à droite ---------- */
function epreuve(royaume,nom,equipe,fn){
  const d={sol:[],plafond:[],creux:[],eau:[],cascades:[],fissures:[],illusions:[],signes:[],herses:[],ponts:[],vitres:[],torches:[],grilles:[],drapeaux:[],caisses:[],lignes:[],aides:[],salles:[],etincelles:[],coeurs:[]};let x=0;
  const pose=(n,toit,y=SOL_E)=>{const a=x;x+=n;const s=d.sol.at(-1);if(s&&s[2]==y&&s[1]==a-1)s[1]=x-1;else d.sol.push([a,x-1,y]);d.plafond.push([a,x-1,toit]);return a},salle=(k,o)=>d.salles.push({k,...o});
  const e={
   get x(){return x},
   vide(n){return pose(n,1)},
   etoiles(a,b,y=SOL_E-3){d.lignes.push([a,b,y])},
   aide(t){d.aides.push([x,t])},
   drapeau(){const a=pose(5,1);d.drapeaux.push(a+1);d.caisses.push(a+4)},
   signe(k,g,s,n=5){const a=pose(n,1),c=a+Math.floor(n/2);d.signes.push([k,c,SOL_E,g,s]);salle('signe',{g:k,x:c});return c},
   niche(g,s){pose(2,1);const a=pose(4,1,SOL_E-2);d.creux.push([a,a+2,SOL_E-1,SOL_E-1]);d.signes.push(['cristal',a+2,SOL_E,g,s]);d.vitres.push([a,SOL_E-1,SOL_E-1]);pose(2,1);salle('niche',{x:a})}, // un cristal dans un bloc, derrière une vitre : seul l'écho l'atteint ; on passe par-dessus
   herse(g,reste=false){const a=pose(1,SOL_E-3);d.herses.push([a,SOL_E-2,SOL_E-1,g,reste]);salle('herse',{x:a})},
   tunnel(n){const a=pose(n,SOL_E-2);salle('tunnel',{x:a,b:a+n-1})},
   canal(n){const a=pose(n+2,SOL_E-2);d.eau.push([a+1,a+n,SOL_E,SOL_E+1]);salle('canal',{x:a,b:a+n+1})},
   lac(n){const a=pose(n+2,SOL_E-3);d.eau.push([a+1,a+n,SOL_E,SOL_E+2]);salle('lac',{x:a,b:a+n+1})},
   pontCanal(n,g,glace=0){const a=pose(n+glace+2,SOL_E-2);d.eau.push([a+1,a+n+glace,SOL_E,SOL_E+1]);d.ponts.push([a+1+glace,a+n+glace,SOL_E,g]);salle('pontCanal',{x:a,b:a+n+glace+1,glace})}, // l'eau est trop large pour être gelée d'un seul souffle
   gouffre(n,g,m=0){const a=pose(1,SOL_E-2);d.plafond.push([x,x+n-1,SOL_E-2]);x+=n;if(m)d.ponts.push([a+1,a+m,SOL_E,g]);d.illusions.push(['chemin',a+1+m,a+n,SOL_E,SOL_E]);pose(1,SOL_E-2);salle('gouffre',{x:a,b:a+n+1,pont:m})},
   gouffreHaut(n){const a=pose(1,SOL_E-3);d.plafond.push([x,x+n-1,SOL_E-3]);x+=n;d.illusions.push(['chemin',a+1,a+n,SOL_E,SOL_E]);pose(1,SOL_E-3);salle('gouffreHaut',{x:a,b:a+n+1})},
   fissure(){const a=pose(1,SOL_E-3);d.fissures.push([a,SOL_E-2],[a,SOL_E-1]);salle('fissure',{x:a})},
   cascade(){const a=pose(1,1);d.cascades.push([a,2,SOL_E-1]);salle('cascade',{x:a})},
   mur(n=2){const a=pose(n,SOL_E-3);d.illusions.push(['mur',a,a+n-1,SOL_E-2,SOL_E-1]);salle('mur',{x:a,b:a+n-1})},
   vol(n){for(const y of[9,7])pose(2,1,y);const a=pose(4,1,5);d.plafond.push([x,x+n-1,1]);x+=n;salle('vol',{x:a+3,b:x});return a}, // on monte, puis un gouffre que seul le Gardien franchit en planant
   falaise(haut,n=5){const a=pose(n,1,SOL_E-haut);salle('falaise',{x:a,b:a+n-1,haut});return a},
   fente({herse,herse2,mur,vitre,cible,g}){ // une fente à hauteur de tir, et la sortie juste dessous, fermée tant que la cible n'est pas touchée
     const y=cible=='torche'?SOL_E-2:SOL_E-1,a=pose(3,1,14),b=a+3;pose(10,SOL_E,14);d.creux.push([b,b+6,y,y],[b+7,b+9,y-2,y]);
     if(herse)d.herses.push([b+1,y,y,herse,false]);if(herse2)d.herses.push([b+2,y,y,herse2,false]);if(vitre)d.vitres.push([b+3,y,y]);if(mur)d.illusions.push(['mur',b+4,b+4,y,y]);
     if(cible=='torche'){d.torches.push([b+8,y+1,g]);d.grilles.push([b+1,12,13,g])}else{d.signes.push(['cristal',b+8,y+1,g,0]);d.herses.push([b+1,12,13,[g],true])}
     salle('fente',{x:a-1,b:x,herse,herse2,mur,cible});pose(2,1,14);pose(2,1,12)},
   fin(){const a=pose(18,1);d.fin=a+9}};
  fn(e);const cle='epreuve_'+royaume,eti=royaume=='village';
  cree(royaume,cle,nom,x,18,d.fin,{...(eti?{theme:'etincelles'}:royaume=='sables'?DUNES:royaume=='melodies'?COMMUN:{}),...d,equipe,epreuve:royaume,l:x,h:18});
  const n=NIVEAUX[cle],libre=c=>![...d.signes.map(s=>s[1]),...d.herses.map(s=>s[0]),...d.vitres.map(s=>s[0]),...d.illusions.flatMap(i=>[i[1],i[2]]),...d.cascades.map(c=>c[0]),...d.fissures.map(c=>c[0])].some(q=>Math.abs(q-c)<2.6)&&d.plafond.every(([a,b,r])=>r<5||c<a-1||c>b+1);
  n.decor=n.decor.filter(([,c])=>libre(c));NIVEAUX[royaume].epreuve=cle}
Object.assign(DECORS,{village:['lampe','engrenage','banniere','tonneau','fourneau'],melodies:['trompettes','champisMusique','harpe']});

epreuve('village','Le Relais des machines',['artificier','ninja','neige'],e=>{
  e.vide(6);e.aide('Cette dalle est bien trop lourde pour un lutin. Qui saurait retomber de tout son poids ?');e.signe('socle','a',7);e.tunnel(5);e.vide(4);e.herse(['a']);
  e.drapeau();e.aide('L’eau gelée tient quelques secondes. Un petit héros rapide a le temps de passer.');e.etoiles(e.x-4,e.x-2);e.canal(5);e.vide(6);e.fissure();e.vide(2);
  e.drapeau();e.aide('Ouvre d’abord la cascade. Ensuite : la dalle, la glace, et cours !');e.signe('socle','a',11,4);e.vide(2);e.cascade();e.vide(4);e.canal(5);e.vide(3);e.herse(['a']);e.fin()});
epreuve('confiseries','La Grande Recette',['ninja','neige','gardien'],e=>{
  e.vide(5);e.aide('Une pousse endormie… Le Gardien sait leur parler. Ensuite, il faudra quelqu’un de tout petit.');e.signe('pousse','a',8);e.pontCanal(10,'a');e.vide(2);
  e.drapeau();e.aide('Deux couleurs sur la herse : il faut éveiller les deux en même temps.');e.signe('socle','a',8);e.vide(3);e.signe('pousse','b',8);e.vide(3);e.herse(['a','b'],true);
  e.drapeau();e.aide('C’est très loin… Il faudrait planer.');const v=e.vol(17);e.etoiles(v+7,v+15,7);
  e.drapeau();e.aide('La dalle ouvre la herse, tout au bout. La pousse fait le pont. Et après, vite !');e.signe('socle','a',12,4);e.signe('pousse','b',9);e.pontCanal(10,'b');e.vide(2);e.herse(['a']);e.fin()});
epreuve('cavernes','Le Tir impossible',['artificier','neige','renard'],e=>{
  e.vide(9);e.aide('Ce mur est trop sage pour être vrai. Le renard, lui, ne s’y trompe pas.');e.mur();e.vide(4);e.fissure();e.vide(2);
  e.drapeau();e.aide('Un seul souffle ne suffit pas : avance sur la glace, puis souffle encore.');e.lac(13);e.vide(4);e.cascade();e.vide(2);
  e.drapeau();e.aide('Le vide n’est peut-être pas si vide.');const g=e.x;e.gouffreHaut(10);e.etoiles(g+3,g+8,9);e.vide(2);
  e.drapeau();e.aide('La fente est trop étroite pour toi, mais pas pour une fusée. Ouvre tout ce qui gêne, puis tire !');e.signe('socle','a',11);e.vide(3);e.fente({herse:['a'],mur:true,cible:'torche',g:'z'});e.fin()});
epreuve('foret','Les Sentiers invisibles',['ninja','gardien','renard'],e=>{
  e.vide(9);e.aide('Le renard voit un chemin. Mais qui est assez petit pour le suivre ?');e.gouffre(11);e.vide(2);
  e.drapeau();e.aide('Le Gardien plane loin. Et pour grimper, demande au biscuit.');const v=e.vol(17);e.etoiles(v+7,v+15,7);e.vide(6);const f=e.falaise(6);e.etoiles(f+1,f+3,3);e.vide(2);
  e.drapeau();e.aide('La moitié du chemin est en racines, l’autre moitié est un rêve. Prépare les deux.');e.signe('pousse','a',10);e.gouffre(14,'a',6);e.fin()});
epreuve('songes','La Chambre des échos',['gardien','renard','dj'],e=>{
  e.vide(8);e.aide('Le cristal attend un son. Mais un faux mur étouffe tout.');e.fente({vitre:true,mur:true,cible:'cristal',g:'z'});
  e.vide(2);e.drapeau();e.aide('Trop haut pour un saut, trop loin pour un bond…');const f=e.falaise(5,4);e.etoiles(f,f+3,4);e.vide(5);const v=e.vol(17);e.etoiles(v+7,v+15,7);
  e.drapeau();e.aide('La pousse ouvre la petite herse, la lueur dissipe le mur. Il ne manque plus que l’écho.');e.signe('pousse','a',11);e.vide(4);e.fente({herse:['a'],vitre:true,mur:true,cible:'cristal',g:'y'});e.fin()});
epreuve('sables','La Porte des trois soleils',['artificier','neige','dj'],e=>{
  e.vide(6);e.aide('Le cristal est derrière une vitre, et la dalle est lourde. Il faut les deux en même temps.');e.niche('b',12);e.vide(1);e.signe('socle','a',10);e.vide(3);e.herse(['a','b'],true);
  e.drapeau();e.aide('Seule une fusée monte aussi haut. Et ce mur-là est fendu…');const f=e.falaise(7);e.etoiles(f+1,f+3,3);e.vide(5);e.fissure();e.vide(2);
  e.drapeau();e.vide(2);e.aide('Deux petites herses, deux couleurs… et une seule fusée. Dans quel ordre ?');e.niche('b',14);e.signe('socle','a',12);e.vide(3);e.fente({herse:['a'],herse2:['b'],cible:'torche',g:'z'});e.fin()});
epreuve('melodies','Le Grand Ensemble',['artificier','ninja','neige','gardien','renard','dj'],e=>{
  e.vide(9);e.aide('Un chemin qui se cache, un passage minuscule. Tu connais la chanson.');e.gouffre(11);e.vide(2);
  e.drapeau();e.vide(2);e.aide('Trois couleurs, trois amis, un seul accord.');e.niche('c',16);e.signe('pousse','b',13);e.vide(2);e.signe('socle','a',10);e.vide(3);e.herse(['a','b','c'],true);
  e.drapeau();e.aide('La fente, la dalle, le faux mur… et une fusée.');e.signe('socle','a',11);e.vide(3);e.fente({herse:['a'],mur:true,cible:'torche',g:'z'});
  e.vide(2);e.drapeau();e.aide('La glace d’abord, les racines ensuite : tout le monde aide le plus petit.');e.signe('pousse','a',11);e.pontCanal(9,'a',5);e.fin()});

/* ---------- ce qui bouge ---------- */
const epreuveFaite=r=>sauve.epreuves.includes(r),manquants=r=>NIVEAUX[NIVEAUX[r].epreuve].equipe.filter(q=>!EQUIPE.includes(q));
const epreuvePrete=r=>!!sauve.niveaux[r]?.fini&&!manquants(r).length;
function prepareEpreuve(){epr=null;if(!N.epreuve)return;
  epr={signes:N.signes.map(([k,x,r,g,s])=>({k,x:x*T+24,y:r*T,g,s,t:0,choc:0})),herses:N.herses.map(([x,a,b,g,reste])=>({x,a,b,g,reste,ok:false,o:0})),ponts:N.ponts.map(([a,b,r,g])=>({a,b,r,g,ok:false,o:0,dessous:[]})),vitres:N.vitres.map(([x,a,b])=>({x,a,b,s:0}))};
  for(const p of epr.herses)for(let y=p.a;y<=p.b;y++)map[y][p.x]=1;for(const v of epr.vitres)for(let y=v.a;y<=v.b;y++)map[y][v.x]=1;
  for(const p of epr.ponts)for(let x=p.a;x<=p.b;x++)p.dessous.push(map[p.r][x])}
function reprendEpreuve(){if(epr)for(const p of epr.herses)if(p.x<cp)ouvreHerse(p,true)}
const salleDe=x=>N.drapeaux.filter(d=>d<=x).length,eveille=(g,x)=>epr.signes.some(s=>s.g==g&&s.t>0&&salleDe(s.x/T)==salleDe(x)); // un signe n'agit que dans sa pièce, d'un drapeau au suivant
function eveilleSigne(s){const neuf=s.t<=0;s.t=s.s||1e9;s.choc=.4;if(!neuf)return;colore(s.x,s.y-50,190);paillettes(s.x,s.y-60,14);[392,523,784].forEach((f,i)=>bip(f,f*1.01,.3,'triangle',.08,i*.08))}
function toucheSocle(x,y){const s=epr?.signes.find(s=>s.k=='socle'&&Math.abs(s.x-x)<66&&Math.abs(s.y-y)<20);if(s)eveilleSigne(s)}
function toucheePousse(p){const s=epr?.signes.find(s=>s.k=='pousse'&&Math.abs(s.y-p.y)<100&&(s.x-p.x)*p.d>-40&&(s.x-p.x)*p.d<230);if(!s)return false;bruit(.3,.12,700);bip(150,900,.6,'triangle',.09);eveilleSigne(s);petales.push({x:s.x,y:s.y-40,t:0});return true}
const surVitre=(x,y)=>!!epr&&epr.vitres.some(v=>v.x==Math.floor(x/T)&&y>=v.a*T&&y<(v.b+1)*T);
function ouvreHerse(p,vite){p.ok=true;if(vite){p.o=1;p.fixe=true}for(let y=p.a;y<=p.b;y++)map[y][p.x]=0;if(!vite){bruit(.35,.12,500);bip(220,440,.25,'triangle',.07)}}
function pasEpreuve(dt){if(!epr)return;
  for(const s of epr.signes){s.choc=Math.max(0,s.choc-dt);if(s.t>0&&s.s){const a=s.t;s.t=Math.max(0,s.t-dt);if(s.t<3&&Math.ceil(a*2)!=Math.ceil(s.t*2))bip(900,900,.04,'square',.03);if(!s.t){pouf(s.x,s.y-20,8,'#8a84a0');bip(300,110,.4,'triangle',.07)}}}
  for(const t of tirs)if(t.k=='echo'){for(const s of epr.signes)if(s.k=='cristal'&&Math.abs(s.x-t.x)<34&&Math.abs(s.y-42-t.y)<60&&s.choc<=0)eveilleSigne(s);for(const v of epr.vitres)if(surVitre(t.x,t.y)&&Math.abs((v.x+.5)*T-t.x)<30)v.s=.5}
  for(const v of epr.vitres)v.s=Math.max(0,v.s-dt);
  for(const p of epr.herses){p.o=clamp(p.o+(p.ok?1:-1)*dt*4,0,1);if(p.fixe)continue;const on=p.g.every(g=>eveille(g,p.x)),dessous=h.x+h.def.l+4>p.x*T&&h.x-h.def.l-4<(p.x+1)*T&&h.y>p.a*T&&h.y-h.def.h<(p.b+1)*T;
    if(on&&!p.ok){ouvreHerse(p);colore((p.x+.5)*T,(p.b)*T,170)}if(p.ok&&(p.reste||p.b-p.a>0&&h.x>(p.x+1)*T+h.def.l&&h.x<(p.x+4)*T&&!h.mort)){p.fixe=true;continue}
    if(!on&&p.ok&&!dessous){p.ok=false;for(let y=p.a;y<=p.b;y++)map[y][p.x]=1;bruit(.2,.12,380)}}
  for(const p of epr.ponts){const on=eveille(p.g,p.a);p.o=clamp(p.o+(on?1:-1)*dt*3,0,1);if(on==p.ok)continue;p.ok=on;for(let x=p.a;x<=p.b;x++)map[p.r][x]=on?2:p.dessous[x-p.a];if(on)colore((p.a+p.b+1)/2*T,p.r*T,(p.b-p.a+4)*T*.5)}}
function gagneEpreuve(){epr.neuf=!epreuveFaite(N.epreuve);if(epr.neuf){sauve.epreuves.push(N.epreuve);sauve.bourse+=PRIX_EPREUVE}sauve.bourse+=score;sauve.partie=null;enregistre()}
/* ---------- autour du jeu : la fin, la fiche dans la page du royaume, la guirlande du refuge ---------- */
const ORDRE_LAMPIONS=['#ffd84a','#ff8ac0','#5fe8ff','#8ddf6a','#c79cff','#ffb060','#f04de0'];
function finEpreuve(){const n=sauve.epreuves.length;$('titre').textContent='Épreuve réussie\u00a0!';$('txt').textContent=N.nom+' : personne n’aurait pu y arriver seul.'+(epr.neuf?` +${PRIX_EPREUVE} étincelles, et un lampion de plus au refuge (${n} sur ${ORDRE.length}).`:'');
  $('bilan').hidden=$('record').hidden=true;document.querySelectorAll('#ecran ul').forEach(u=>u.hidden=true);$('pause').hidden=true;$('suite').hidden=false;$('suite').textContent='Retour au royaume';$('go').textContent='Rejouer';$('go').hidden=false;$('ecran').hidden=false}
function quitteEpreuve(){royaumeVu=N.epreuve;commence('village');ouvre('royaume',ecranTitre)}
function ficheEpreuve(r){const k=NIVEAUX[r].epreuve,e=NIVEAUX[k],m=manquants(r),fini=!!sauve.niveaux[r]?.fini,ok=epreuvePrete(r),f=epreuveFaite(r);
  return`<section class="epreuve${ok?'':' ferme'}${f?' faite':''}"><div class="amis">${e.equipe.map(q=>`<canvas data-heros="${q}" class="${EQUIPE.includes(q)?'':'inconnu'}" width="150" height="120"></canvas>`).join('')}</div><div><h3>Épreuve d’équipe${ok?' : '+e.nom:''}</h3><p>${f?'Réussie ! Un lampion brille pour vous au refuge.':ok?'Personne n’y arrive seul. À plusieurs, si.':m.length?`Il manque encore ${m.length>1?m.length+' héros':'un héros'}. Reviens avec toute l’équipe.`:'Termine d’abord le royaume.'}</p></div>${ok?`<button data-niveau="${k}">${f?'Rejouer':'Tenter'}</button>`:''}</section>`}
function dessineLampions(){const n=ORDRE.filter(epreuveFaite).length;if(!n||!aLEcran(69*T,520))return;const a=62.4*T,b=75.6*T,y0=3.2*T,cr=t=>y0+Math.sin(t*Math.PI)*46;
  for(const x of[a,b]){X.fillStyle='#2b101c';X.fillRect(x-6,y0-12,12,11*T-y0+12);X.fillStyle='#8a5a34';X.fillRect(x-3,y0-9,6,11*T-y0+9)}
  X.fillStyle='#2b101c';for(let x=a;x<b;x+=6)X.fillRect(x,Math.round(cr((x-a)/(b-a))/3)*3,6,4);
  ORDRE.forEach((r,i)=>{const t=(i+1)/(ORDRE.length+1),x=Math.round(a+(b-a)*t+(calme?0:Math.sin(temps*1.2+i)*3)),y=Math.round(cr(t))+8,on=epreuveFaite(r),c=on?ORDRE_LAMPIONS[i]:'#6a6488';
    if(on){X.globalCompositeOperation='lighter';X.globalAlpha=calme?.8:.75+Math.sin(temps*2+i*1.7)*.2;X.drawImage(LUEUR,x-66,y-44,132,132);X.globalAlpha=1;X.globalCompositeOperation='source-over'}
    X.fillStyle='#2b101c';X.fillRect(x-9,y-6,18,50);X.fillRect(x-18,y,36,36);X.fillStyle=c;X.fillRect(x-15,y+3,30,30);X.fillRect(x-6,y-3,12,42);X.fillStyle=on?'#fff8d8':'#8a84a0';X.fillRect(x-9,y+6,6,18);X.fillStyle='rgba(43,16,28,.35)';X.fillRect(x-15,y+12,30,3);X.fillRect(x-15,y+24,30,3)})}
const indiceEpreuve=()=>{const x=h.x/T;return N.aides.filter(a=>a[0]<=x+6).at(-1)?.[1]||N.aides[0][1]};
/* ---------- dessins ---------- */
const DESSIN_SOCLE=dessin(34,8,p=>{p('#6a6484',1,2,32,5);p('#9a94b4',1,2,32,2);p('#4c4664',4,5,26,2);p('#c8c4dc',3,2,8,1)}),
 DESSIN_FLOCON=dessin(9,9,p=>{for(let i=1;i<8;i++){p('#e8fbff',i,4);p('#e8fbff',4,i)}for(const[x,y]of[[2,2],[6,2],[2,6],[6,6]])p('#8fdcff',x,y)}),
 DESSIN_CRISTAL_E=eteint=>dessin(14,24,p=>{const c=eteint?['#7a7494','#5c5674','#9c96b4']:['#5fe8ff','#c44df0','#f0fdff'];for(let y=1;y<23;y++){const w=y<8?Math.ceil(y*.7):y>17?23-y:6;p(c[0],7-w,y,w,1);p(c[1],7,y,w,1)}p(c[2],4,7,1,8);p(c[2],5,5,1,4)}),
 DESSIN_POUSSE=dessin(20,16,p=>{p('#5a4030',4,12,12,3);p('#7a5a40',6,11,8,1);p('#6a9a4a',9,5,2,7);p('#8ac85a',4,3,6,4);p('#8ac85a',11,5,5,3);p('#b8e87a',5,4,3,1)});
const CRISTAUX_E=[DESSIN_CRISTAL_E(true),DESSIN_CRISTAL_E(false)],VITRE_E='rgba(95,232,255,';
const poseE=(im,x,bas,k=3,sy=1)=>X.drawImage(im,Math.round(x-im.width*k/2),Math.round(bas-im.height*k*sy),im.width*k,Math.round(im.height*k*sy));
function gemme(x,y,c,on){X.fillStyle='#2b101c';X.fillRect(x-9,y-12,18,24);X.fillRect(x-12,y-9,24,18);X.fillStyle=on?c:'#4a4560';X.fillRect(x-9,y-9,18,18);X.fillStyle=on?'#fff':c;if(on)X.fillRect(x-6,y-6,6,6);else X.fillRect(x-6,y-6,12,12)}
function epreuveNiveau(){if(!epr)return; // sous le voile gris
  for(const p of epr.herses){const q=p.o,x=p.x*T,y=p.a*T,n=(p.b-p.a+1)*T,l=n*(1-q);if(!aLEcran(x,120)||l<3)continue;X.fillStyle='#2b101c';X.fillRect(x+2,y,44,l);for(const[o,c]of[[7,'#8a86a4'],[20,'#c0bcd4'],[33,'#8a86a4']]){X.fillStyle=c;X.fillRect(x+o,y,8,l)}if(l>30){X.fillStyle='#2b101c';X.fillRect(x,y+l-24,T,12);X.fillStyle='#a8a4c0';X.fillRect(x+3,y+l-21,T-6,6)}}
  for(const p of epr.ponts){if(p.o<=0){continue}const n=(p.b-p.a+1)*T,s=epr.signes.find(s=>s.g==p.g&&salleDe(s.x/T)==salleDe(p.a)),fin=s&&s.t<2&&Math.floor(temps*8)%2;if(p.dessous[0]==EAU){X.fillStyle='#1a86dc';X.fillRect(p.a*T,p.r*T+12,n,36)}X.globalAlpha=fin?.5:1;X.save();X.beginPath();X.rect(p.a*T-6,p.r*T-20,(n+12)*p.o,90);X.clip();for(let x=0;x<n;x+=24){const v=Math.sin(x*.09)*4;X.fillStyle='#3a2418';X.fillRect(p.a*T+x,p.r*T-3,24,18+v);X.fillStyle='#8a6440';X.fillRect(p.a*T+x,p.r*T,24,9+v);X.fillStyle=x/24%3?'#6aa848':'#9ad868';X.fillRect(p.a*T+x+3,p.r*T-6,15,6)}X.restore();X.globalAlpha=1}
  if(N.theme!='songes')for(const i of illusions)if(i.k=='mur'&&i.t>0&&aLEcran(i.a*T,300)){X.globalAlpha=i.t<1.8&&Math.floor(temps*8)%2?.6:.22;for(let x=i.a;x<=i.b;x++)for(let y=i.c;y<=i.d;y++)bloc(1,x,y,x*T,y*T);X.globalAlpha=1}}
function epreuveDessus(){if(!epr)return; // par-dessus : ce qui sert à jouer reste toujours lisible
  for(const v of epr.vitres){const x=v.x*T,y=v.a*T,n=(v.b-v.a+1)*T;if(!aLEcran(x,80))continue;X.fillStyle=VITRE_E+(.28+v.s*.8)+')';X.fillRect(x+12,y,24,n);X.fillStyle='rgba(240,253,255,.75)';X.fillRect(x+12,y,3,n);X.fillRect(x+33,y,3,n);for(let k=12+((temps*20)%48|0);k<n;k+=48)X.fillRect(x+18,y+k,12,3)}
  for(const i of illusions)if(i.t<=0&&!calme&&aLEcran(i.a*T,500)&&Math.random()<(i.b-i.a+1)*.012){const x=rnd(i.a,i.b+1)*T;parts.push({x,y:(i.k=='mur'?rnd(i.c,i.d+1):i.c+.2)*T,vx:0,vy:-26,t:.9,T:.9,c:Math.random()<.5?'#ffe88a':'#ffc6e6',s:5,g:0,f:0})}
  for(const s of epr.signes){if(!aLEcran(s.x,140))continue;const on=s.t>0,c=TEINTE_GROUPE[s.g]||'#ffd84a',y=s.y;if(on){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,s.x-80,y-130,160,160);X.globalCompositeOperation='source-over'}
    if(s.k=='socle'){poseE(DESSIN_SOCLE,s.x,y+3+(on?9:-3),3);if(!on)poseE(DESSIN_FLOCON,s.x,y-42+(calme?0:Math.sin(temps*3)*4),3)}
    else if(s.k=='pousse'){if(on){obj('buisson',s.x,y+3,1);obj('graine',s.x,y-18+(calme?0:Math.sin(temps*3)*3),1)}else poseE(DESSIN_POUSSE,s.x,y+3,4,calme?1:1+Math.sin(temps*2)*.05)}
    else poseE(CRISTAUX_E[+on],s.x+(s.choc>0&&!calme?Math.sin(temps*60)*3:0),y+3,3);
    if(s.s){gemme(s.x-42,y-(s.k=='cristal'?60:s.k=='pousse'?54:78),c,on);if(on){const q=s.t/s.s;X.fillStyle='#1d1a3d';X.fillRect(s.x-27,y-(s.k=='cristal'?92:104),54,12);X.fillStyle=q<.3?'#ec4e3e':c;X.fillRect(s.x-24,y-(s.k=='cristal'?89:101),Math.round(48*q),6)}}}
  for(const p of epr.herses)if(!p.fixe&&aLEcran(p.x*T,120)&&p.g.every(g=>TEINTE_GROUPE[g]))p.g.forEach((g,i)=>gemme((p.x+.5)*T+(p.g.length>1&&p.b>p.a?(i-(p.g.length-1)/2)*(p.g.length>2?25:24):0),p.a*T-17,TEINTE_GROUPE[g],eveille(g,p.x)))}
/* le minuteur reste visible même quand ce qui l'a lancé est hors de l'écran */
function epreuveConsigne(){if(!epr||etat!='jeu'||parle||annonceT>0||finT)return;const l=epr.signes.filter(s=>s.s&&s.t>0&&!epr.herses.some(p=>p.fixe&&p.g.includes(s.g)&&Math.abs(p.x*T-s.x)<16*T));const g=geles.length?Math.max(...geles.map(g=>g.t))/dureeGlace():0,i=illusions.reduce((m,i)=>Math.max(m,i.t),0)/dureeLueur();
  const b=[...l.map(s=>[TEINTE_GROUPE[s.g],s.t/s.s,HEROS_SIGNE[s.k]]),...(g?[['#bdeeff',g,'neige']]:[]),...(i?[['#ffe88a',i,'renard']]:[])];if(!b.length)return;const y=hautUtile(),x0=Math.round(VW/2-b.length*45);
  b.forEach(([c,q,qui],k)=>{const x=x0+k*90;X.fillStyle='#fff4dc';X.fillRect(x-1,y-3,86,40);X.fillStyle='#2b2650';X.fillRect(x+2,y,80,34);X.fillStyle='#1d1a3d';X.fillRect(x+8,y+20,68,8);X.fillStyle=q<.3&&Math.floor(temps*6)%2?'#ec4e3e':c;X.fillRect(x+8,y+20,Math.round(68*q),8);X.font='20px VT323,monospace';X.textAlign='center';X.fillStyle='#fff4dc';X.fillText({neige:'Neige',gardien:'Gardien',dj:'DJ',renard:'Renard'}[qui],x+42,y+16)})}
