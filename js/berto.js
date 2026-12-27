/* Berto, l'explorateur du refuge : curieux, optimiste, maladroit, et persuadé d'être un grand savant.
   On lui parle pour jouer (cache-cache, pluie d'étincelles) ou pour lire son carnet.
   Ici aussi : le bouton qui dit toujours ce qu'on peut faire, et le bouton pour sortir. */
const BERTO=image('berto'); // cases de 112 x 96 : voir outils/decoupe_berto.py
if(!sauve.jeux||typeof sauve.jeux!='object')sauve.jeux={}; // records : cache (secondes), pluie (étincelles)
const CARNET=[ // royaume : la page s'écrit quand il est terminé ; pose : case du dessin
 {titre:'Le refuge',pose:12,texte:'Jour 1. Ou jour 12, j’ai perdu le compte. Ici, les créatures dorment, jouent et se font des câlins. Conclusion scientifique : il faut plus de câlins.'},
 {id:'village',titre:'Les Étincelles',pose:3,texte:'J’ai raconté une blague à une lanterne éteinte. Elle n’a pas ri. Le lutin est passé, et tout s’est rallumé. Il doit connaître de meilleures blagues.'},
 {id:'confiseries',titre:'Les Confiseries',pose:15,texte:'J’ai goûté le mur : délicieux. J’ai goûté le pont : délicieux. J’ai goûté la porte. C’était une vraie porte.'},
 {id:'cavernes',titre:'Les Cavernes',pose:10,texte:'Il fait très noir, là-dessous. J’ai allumé ma lampe, et il faisait toujours noir. Il fallait la tenir dans l’autre sens.'},
 {id:'foret',titre:'La Forêt',pose:4,texte:'Le Gardien ne dit presque rien. Moi, je parle beaucoup. On s’entend très bien.'},
 {id:'songes',titre:'Les Songes',pose:13,texte:'La brume avance, puis recule. Toujours au même rythme. J’ai compté toute la nuit… Je crois que je me suis endormi avant la réponse.'},
 {id:'sables',titre:'Les Sables',pose:9,texte:'J’ai découvert que les cactus avaient besoin d’affection. J’ai essayé de leur faire un câlin. Conclusion scientifique : l’affection à distance fonctionne très bien aussi.'},
 {id:'melodies',titre:'Les Mélodies',pose:3,texte:'J’ai essayé de danser au rythme de la musique. Apparemment, je possède deux pieds gauches. Pourtant, j’ai vérifié : j’en ai bien un de chaque côté.'}];
/* Les BD de Berto, dessinées à la main par Sandra Brun : images/bd_*.jpg (voir outils/recadre_bd.py).
   Dans cet ordre : une au départ, deux par royaume terminé, une par partie réussie avec Berto. */
const BD=[['carte','Perdu, moi ?'],['loupe','Cherche encore'],['crepe','Crêpe : presque'],['fete','Aujourd’hui, on fête… quelque chose'],['canape','Journée très active'],['tabouret','Essai de vol n° 1'],['pomme','Déjà habitée'],['lampe','Mission de nuit'],['canard','J’arrive, canard !'],['machine','Encore deux bras et c’est bon'],['moustique','Raté'],['squelette','La photo de famille'],['cactus','Câlin (aïe)'],['echasses','Vu d’en haut'],['chaise','À quoi sert cette vis ?'],['ombre','Comment je me vois'],['boite','Oubliée au fond du frigo'],['miroir','Prêt pour la soirée'],['magie','La formule était bonne, pourtant'],['etoiles','Trop d’étoiles'],['ogre','Euh… bonjour ?'],['meteore','Oh. Oh non.']];
// Certaines s'ouvrent aussi, tout de suite, quand il se passe la bonne chose. Aucune n'est jamais reprise.
const BD_MOMENTS={loupe:()=>sauve.jeux.cache,crepe:()=>sauve.jeux.crepe,fete:()=>sauve.jeux.fete||sauve.feteRefuge.length,lampe:()=>sauve.niveaux.cavernes?.fini,cactus:()=>sauve.dino};
function bdOuvertes(){const n=1+2*CARNET.filter(c=>c.id&&sauve.niveaux[c.id]?.fini).length+(sauve.jeux.bd||0);return BD.filter(([k],i)=>i<n||BD_MOMENTS[k]?.())}
function gagneBD(){const n=bdOuvertes().length;if(n<BD.length)do sauve.jeux.bd=(sauve.jeux.bd||0)+1;while(bdOuvertes().length==n)}
const MOTS_BERTO=['Mon carnet, à l’envers ? Pas du tout. C’est le monde qui l’est.','J’ai fait une grande découverte ! Mais je l’ai posée quelque part…','Je ne suis pas perdu. J’explore très lentement.','Chut. J’observe une créature. Ah non, c’est un buisson.','Un bon explorateur a toujours une lampe. Et un goûter.'];
Object.assign(DIALOGUES,{'refuge-berto':{id:'refuge',x:70,dit:[['berto','Un visiteur ! Bloom, c’est bien ça ? Moi, c’est Berto, grand explorateur du refuge.'],['berto','Approche d’un banc ou d’une créature : un bouton te dira quoi faire.'],['berto','Pour repartir, c’est « Sortir », en haut. Et pour t’amuser, viens me parler !']]}});
VOIX.berto=300;
const CACHETTES=[['auvent',31],['painEpices',42],['kiosque',52.5],['guimauves',58],['grotte',106],['couchette',124],['arbreMaison',135.5],['rocherSable',210]];
const DUREE_PLUIE=30;
let berto=null,manche=null,motBerto=0,vuAgir='';
function prepareBerto(){berto={x:79*T,d:-1,t:0,fait:'attend',reste:4,bouge:false};manche=null}
const bertoPres=()=>berto&&!manche&&!h.assis&&h.sol&&Math.abs(berto.x-h.x)<84;
/* ---------- que peut-on faire ici ? (d'abord Berto et les jeux, puis les créatures, puis les bancs) ---------- */
function lieuBerto(){
  if(manche?.nom=='crepe')return manche.crepe.etat=='tete'?null:{nom:'Hop !',muet:true,x:berto.x,y:116,fait:sauteCrepe};
  if(manche){const r=manche.nom=='cache'&&manche.caches.find(r=>Math.abs(r.x-h.x)<88);return r?{nom:'Trouvé !',x:r.x,y:150,fait:()=>trouveCache(r)}:null}
  return bertoPres()?{nom:'Parler à Berto',x:berto.x,y:116,fait:()=>{motBerto=(motBerto+1)%MOTS_BERTO.length;berto.d=Math.sign(h.x-berto.x)||1;suspend('berto')}}:null}
function quoiFaire(){if(h.assis)return{nom:h.mixe?'Quitter les platines':'Se lever',fait:leve};const b=lieuBerto();if(b||manche)return b;const d=h.sol&&(lieuPlatines()||lieuDisques());if(d)return d;const r=proche();return r?{nom:'Faire un câlin',fait:()=>salueProche()}:lieuProche()}
function animeBerto(){const ici=N.paisible&&etat=='jeu'&&!page,a=ici&&!parle?quoiFaire():null,k=[ici,a?.nom,!!manche,document.body.classList.contains('touch')].join();if(k==vuAgir)return;vuAgir=k;
  $('sortir').hidden=!ici;$('sortir').textContent=manche?'Arrêter le jeu':'Sortir';$('agir').hidden=!a;if(a)$('agir').innerHTML=a.nom+(document.body.classList.contains('touch')||h.assis?'':' <kbd>X</kbd>')}
$('sortir').onclick=e=>{e.currentTarget.blur();if(etat!='jeu')return;if(manche){finManche(false);return}leve();sortDuRefuge()};
$('agir').onclick=e=>{e.currentTarget.blur();if(etat=='jeu')quoiFaire()?.fait()};
/* ---------- les jeux ---------- */
function commenceManche(nom){leve();if(fetons>0){fetons=0;for(const r of residents)if(r.fait=='fete')choisit(r)}ami=null;amiT=0;duos.forEach(d=>[d.a,d.b].forEach(choisit));duos=[];
  manche={nom,t:0,n:0,caches:[],chute:[],prochaine:.8,sans:0};[523,659,784].forEach((f,i)=>bip(f,f,.13,'triangle',.08,i*.12));
  if(nom=='cache'){const melange=l=>l.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),lieux=melange(CACHETTES);
    manche.caches=melange(residents).slice(0,3).map((r,i)=>{const[n,x]=lieux[i];r.cote=Math.random()<.5?-1:1;r.fait='cache';r.saut=0;r.bouge=false;r.d=r.cote;r.x=x*T+24+r.cote*(OBJETS[n][1]/2-4);r.y=11*T;return r});manche.total=manche.caches.length;annonce('Cache-cache !')}
  else if(nom=='crepe'){Object.assign(manche,{reste:3,coup:0,crepe:{etat:'poele',t:0},auSol:false});Object.assign(berto,{x:78.4*T,d:1,fait:'attend',bouge:false});h.x=berto.x-88;h.d=1;annonce('Fais sauter la crêpe !')}
  else{annonce('Attrape les étincelles !');h.x=clamp(h.x,66*T,97*T)}}
function trouveCache(r){manche.caches=manche.caches.filter(c=>c!=r);manche.n++;manche.sans=0;r.fait='salut';r.reste=1.7;r.t=0;r.tendre=temps;h.d=Math.sign(r.x-h.x)||h.d;pouf(r.x,r.y-30,12,'#facc32');[660,880,1100].forEach((f,i)=>bip(f,f*1.15,.12,'triangle',.08,i*.08));if(!manche.caches.length)finManche(true)}
const FINS={ // ce que dit Berto à la fin : le résultat, puis son avis
 cache:v=>[`Tous trouvés en ${v} secondes !`,'Je savais où ils étaient. Depuis le début. Presque.'],
 pluie:v=>[v?`${v} étincelles attrapées !`:'Aucune étincelle ? On recommence quand tu veux !',v>=25?'Moi, j’en ai attrapé une. Avec le nez.':'Moi, elles me tombent toujours à côté.'],
 crepe:v=>[v?`${v} saut${v>1?'s':''} de crêpe !`:'Zéro saut ? Elle était timide. On recommence ?',v>=15?'Du grand art ! Il m’en reste un peu dans l’œil.':'Une crêpe sur la tête, ça tient chaud. C’est scientifique.']};
function finManche(gagne){const m=manche;manche=null;for(const r of m.caches)choisit(r);if(!gagne)return;
  const q=m.nom,cache=q=='cache',v=cache?Math.ceil(m.t):m.n,av=sauve.jeux[q],gain=cache?5:q=='crepe'?Math.min(8,Math.ceil(v/3)):Math.ceil(v/5),record=v>0&&(!av||(cache?v<av:v>av)),avant=bdOuvertes().length;
  if(record)sauve.jeux[q]=v;sauve.bourse+=gain;if((cache||v>=(q=='crepe'?6:10))&&bdOuvertes().length==avant)gagneBD();const nouvelle=bdOuvertes().length>avant,[dit,avis]=FINS[q](v);enregistre();
  [523,659,784,1046].forEach((f,i)=>bip(f,f,.18,'triangle',.08,i*.1));annonceT=0;
  parle={dit:[['berto',dit+(record&&av?' Nouveau record !':'')+(gain?` Je te mets ${gain} étincelle${gain>1?'s':''} de côté pour tes héros.`:'')],['berto',avis],...(nouvelle?[['berto','Tiens, j’ai retrouvé un dessin de moi ! Viens me parler pour le voir.']]:[])],i:0,t:0};voix()}
/* la crêpe : elle attend dans la poêle, vole, puis retombe ; trois ratées et c'est fini. Ratée, elle finit sur la tête de Berto. */
const POELE=[72,42]; // place du fond de la poêle, par rapport aux pieds de Berto
function lanceCrepe(m){const c=m.crepe;c.etat='vol';c.t=0;c.trop=false;c.duree=Math.max(.8,1.5-m.n*.03)*rnd(.9,1.12);c.marge=Math.max(.15,.27-m.n*.005);c.haut=70+c.duree*c.duree*62;m.coup=.18;bip(300,760,.16,'triangle',.08)}
function sauteCrepe(){const m=manche,c=m.crepe;if(annonceT>0&&!m.debut||c.etat=='tete')return;m.debut=true;annonceT=0;
  if(c.etat=='poele'){lanceCrepe(m);return}
  if(c.trop||c.t<c.duree*.4)return; // double appui juste après le lancer : on ne punit pas
  if(c.t<c.duree-c.marge){c.trop=true;m.coup=.18;bip(220,150,.12,'square',.04);return}
  m.n++;pouf(berto.x+POELE[0],11*T-POELE[1],6,'#ffe9b0');lanceCrepe(m)}
function pasCrepe(dt){const m=manche,c=m.crepe,s=h.sol;h.x=clamp(h.x,berto.x-150,berto.x-62);m.coup=Math.max(0,m.coup-dt);if(m.auSol&&!s&&h.vy<0)sauteCrepe();m.auSol=s;c.t+=dt;
  if(c.etat=='vol'&&c.t>c.duree+(c.trop?0:c.marge)){c.etat='tete';c.t=0;m.reste--;bip(420,110,.35,'sawtooth',.05)}
  else if(c.etat=='tete'&&c.t>1.7){if(m.reste<=0){finManche(true);return}c.etat='poele';c.t=0}}
function placeCrepe(c){const x=POELE[0],y=POELE[1];if(c.etat=='tete'){const k=Math.min(1,c.t/.3);return[x+(2-x)*k,y+(68-y)*k+Math.sin(k*Math.PI)*46]}
  if(c.etat=='vol'){const k=Math.min(1,c.t/c.duree);return[x,y+4*c.haut*k*(1-k)]}return[x,y]}
function pixels(l,p,g){for(const[y,r]of l.entries())for(let x=0;x<r.length;x++)if(p[r[x]]){g.fillStyle=p[r[x]];g.fillRect((x-r.length/2)*3,(y-l.length)*3,3,3)}}
const TEINTES={n:'#24161c',g:'#4b4a5c',c:'#7d7c92',b:'#8a4f2a',j:'#f0b755',J:'#ffdc8c',o:'#c97f35'},HALO={n:'#fffbe8'},
 DESSIN_POELE=['.......nggggggggggggggggggggggn','bbbbbbbbngccccccccccccccccccgn.','nnnnnnnnnggggggggggggggggggnn..','..........nnnnnnnnnnnnnnnnnn...'],
 DESSIN_CREPE=['....nnnnnnnnnnnn....','..nnJJJJoJJJJJJjnn..','.nJJoJJJJJJoJJJJjjn.','njJJJJJoJJJJJJoJjjjn','.nnjjjjjjjjojjjjjnn.','...nnnnnnnnnnnnnn...'],
 DESSIN_COIFFE=['......nnnnnnnnnnnn......','...nnnJJJJoJJJJJJjnnn...','..nJJoJJJJJJJoJJJJJjjn..','.nJJJJJJoJJJJJJJoJJJjjn.','njJJoJJJJJJoJJJJJJJojjjn','njjjjnnnjjjjjjjnnnnjjjjn','njjjn...nnnnnnn....njjjn','.njn................njn.','..n..................n..'];
function dessineCrepe(){const m=manche,c=m.crepe,b=berto,[x,y]=placeCrepe(c),leve=m.coup>0?Math.sin(m.coup/.18*Math.PI)*10:0;
  X.save();X.translate(Math.round(b.x+63),Math.round(11*T-POELE[1]+10-leve));pixels(DESSIN_POELE,TEINTES,X);X.restore();
  X.save();X.translate(Math.round(b.x+x),Math.round(11*T-y-(c.etat=='poele'?leve:0)));const tete=c.etat=='tete'&&c.t>=.3;
  if(!tete&&c.etat!='poele'){const a=Math.cos(c.etat=='tete'?c.t*10:c.t/c.duree*Math.PI*2);X.translate(0,-6);X.scale(1,Math.abs(a)<.45?.45*(Math.sign(a)||1):a);X.translate(0,6)}
  const d=tete?DESSIN_COIFFE:DESSIN_CREPE;for(const[i,j]of[[3,0],[-3,0],[0,3],[0,-3]]){X.save();X.translate(i,j);pixels(d,HALO,X);X.restore()}pixels(d,TEINTES,X); // contour clair : on la voit devant le tronc
X.restore();
  if(c.etat=='vol'&&!c.trop&&c.t>c.duree-c.marge){X.strokeStyle='#facc32';X.lineWidth=4;X.beginPath();X.ellipse(b.x+POELE[0],11*T-POELE[1]+2,46,14,0,0,7);X.stroke()}}
function pasManche(dt){const m=manche;m.t+=annonceT>0&&m.t==0?0:dt;m.sans+=dt;
  if(m.nom=='cache')return;if(m.nom=='crepe'){pasCrepe(dt);return}
  m.prochaine-=dt;if(m.prochaine<=0&&m.t<DUREE_PLUIE-2){m.prochaine=rnd(.32,.6);m.chute.push({x:clamp(h.x+rnd(-.42,.42)*Math.min(VW,900),64*T,98*T),y:cam.y-20,v:rnd(170,270),gros:Math.random()<.14})}
  m.chute=m.chute.filter(e=>{e.y+=e.v*dt;if(Math.abs(e.x-h.x)<(e.gros?44:36)&&e.y>h.y-h.def.h-18&&e.y<h.y+8){m.n+=e.gros?3:1;bip(e.gros?1046:880,e.gros?1568:1320,.09,'square',.04);for(let i=0;i<5;i++)parts.push({x:e.x,y:e.y,vx:rnd(-110,110),vy:rnd(-190,-50),t:.4,T:.4,c:'#facc32',s:5,g:500,f:1});return false}return e.y<11*T-6});
  if(m.t>=DUREE_PLUIE)finManche(true)}
/* ---------- Berto lui-même ---------- */
function pasBerto(dt){if(manche)pasManche(dt);const b=berto;b.t+=dt;b.reste-=dt;b.bouge=false;
  if(feteDJ()){const x=(PLATINES+3.1)*T;if(horsVue(b.x)&&Math.abs(b.x-x)>VW)b.x=x<cam.x?Math.min(x,cam.x-60):x>cam.x+VW?x:cam.x-60;b.fait='danse';if(vaVers(b,x,dt,170)){b.d=Math.floor(rythme*.73)%2?1:-1;b.saut=calme?0:Math.max(0,Math.sin(rythme*2.27+.9))*15}else b.saut=0;return} // il danse… à sa façon : jamais sur le temps
  if(b.fait=='danse'){b.fait='attend';b.saut=0;b.reste=6}
  if(b.x>160*T&&horsVue(b.x)&&!bertoPres())b.x=81*T;
  if(manche?.nom=='pluie'){const e=manche.chute[0];if(e)vaVers(b,clamp(e.x,70*T,96*T),dt,150);return} // il court après les étincelles, sans jamais les avoir
  if(manche){b.fait=manche.nom=='crepe'?'attend':'lampe';if(manche.nom=='crepe')b.d=1;return}
  if(bertoPres()||parle?.dit[parle.i]?.[0]=='berto'){b.d=Math.sign(h.x-b.x)||1;if(b.fait=='marche'||b.fait=='lampe')b.fait='attend';b.reste=Math.max(b.reste,1);return}
  if(b.fait=='marche'){if(vaVers(b,b.cible,dt,62)){b.fait='attend';b.reste=rnd(1,3)}return}
  if(b.reste<=0||b.x>81*T){const q=Math.random();if(q<.35||b.x>81*T){b.fait='marche';b.cible=rnd(77.6,80.4)*T}else{b.fait=q<.7?'carnet':q<.9?'lampe':'attend';b.reste=rnd(4,8);b.t=0}}}
function poseBerto(){const b=berto,t=b.t;if(b.fait=='danse'&&!b.bouge)return[3,0,6,3,2,4][Math.floor(rythme*1.31)%6];if(manche?.nom=='crepe')return manche.crepe.etat=='tete'?2:manche.n?3:0;if(b.bouge)return 4+(Math.floor(b.x/20)&3);
  if(b.fait=='lampe')return 8+[0,1,2,2,1,3][Math.floor(t*1.6)%6];if(b.fait=='carnet')return 12+[0,0,1,2,0,3][Math.floor(t*.9)%6];
  if(bertoPres())return 3;return t%3.4>3.2?2:Math.floor(t*1.5)&1}
function dessinePoseBerto(g,i,x,y,d=1,k=1){if(!BERTO.complete)return;g.save();g.translate(Math.round(x),Math.round(y));g.scale(d*k,k);g.drawImage(BERTO,i%4*112,Math.floor(i/4)*96,112,96,-56,-92,112,96);g.restore()}
function dessineCaches(){ // derrière le décor : on ne voit qu'un petit bout
  if(!N.paisible||!manche)return;for(const r of manche.caches){if(!aLEcran(r.x,200))continue;const e=ENNEMIS[r.k],[im,w,hh,pied]=PLANCHES[e.planche];if(!im.complete)continue;const x=r.x+(calme?0:Math.sin(temps*2.2+r.x)*7*r.cote);
    X.save();X.translate(Math.round(x),r.y+3);X.scale(r.d,1);X.drawImage(im,(5+(Math.floor(temps*3)&1))*w,e.ligne*hh,w,hh,-w/2,-pied,w,hh);X.restore()}}
function dessineBerto(){if(!berto)return;dessinePoseBerto(X,poseBerto(),berto.x,11*T+3-(berto.saut||0),berto.d);
  if(manche?.nom=='crepe')dessineCrepe();if(!manche)return;X.textAlign='center';X.font='26px VT323,monospace';
  for(const r of manche.caches)if(aLEcran(r.x,100)&&Math.sin(temps*1.7+r.x)>.2){const y=r.y-ENNEMIS[r.k].h-34;X.fillStyle='#1d1a3d';X.fillText('Hi hi !',r.x+2,y+2);X.fillStyle='#fff4dc';X.fillText('Hi hi !',r.x,y)}
  for(const e of manche.chute)obj('etincelle',e.x,e.y+(e.gros?30:19),e.gros?1.7:1)}
function dessineManche(){ // le bandeau du jeu, en haut
  if(!N.paisible||!manche||parle||annonceT>0||etat!='jeu')return;const m=manche,cache=m.nom=='cache',l=[m.nom=='crepe'?`Sauts : ${m.n}    Crêpes : ${m.reste}`:cache?`Trouvés : ${m.n} / ${m.total}`:`Étincelles : ${m.n}    Temps : ${Math.ceil(DUREE_PLUIE-m.t)}`];
  if(cache&&m.sans>7&&m.caches.length){const r=[...m.caches].sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];if(Math.abs(r.x-h.x)>VW*.4)l.push(r.x<h.x?'← On entend rire à gauche':'On entend rire à droite →');else l.push('Il y en a un tout près…')}
  if(m.nom=='crepe'&&m.n<2&&m.crepe.etat!='tete')l.push(m.crepe.etat=='poele'?'Touche « Hop ! » pour la lancer':'Encore, quand elle retombe !');
  X.font='30px VT323,monospace';X.textAlign='center';const w=Math.max(...l.map(t=>X.measureText(t).width))+32,y=Math.round(VH*(VW<VH?.27:.15));X.fillStyle='#facc32';X.fillRect(VW/2-w/2-3,y-3,w+6,l.length*32+16);X.fillStyle='#2b2650';X.fillRect(VW/2-w/2,y,w,l.length*32+10);l.forEach((t,i)=>{X.fillStyle=i?'#fff4dc':'#facc32';X.fillText(t,VW/2,y+30+i*32)})}
/* ---------- ses pages ---------- */
const portraitBerto=(pose,k='')=>`<canvas data-berto="${pose}" width="150" height="110" ${k}></canvas>`;
PAGES.berto={titre:'Berto',html:()=>`<div class="berto">${portraitBerto('attend')}<p>« ${MOTS_BERTO[motBerto]} »</p></div><div class="cartes">
 <section><h3>Cache-cache</h3><p>Trois créatures se cachent derrière les maisons du refuge. Retrouve-les !</p>${sauve.jeux.cache?`<p class="rec">Ton record : ${sauve.jeux.cache} s</p>`:''}<button data-manche="cache" ${residents.length?'':'disabled'}>${residents.length?'Jouer':'Libère d’abord une créature'}</button></section>
 <section><h3>Pluie d’étincelles</h3><p>Attrape tout ce qui tombe du ciel pendant ${DUREE_PLUIE} secondes. Les grosses comptent triple.</p>${sauve.jeux.pluie?`<p class="rec">Ton record : ${sauve.jeux.pluie}</p>`:''}<button data-manche="pluie">Jouer</button></section>
 <section><h3>La crêpe</h3><p>Aide Berto à la faire sauter. Ratée, elle finit sur sa tête. Au bout de trois, on arrête.</p>${sauve.jeux.crepe?`<p class="rec">Ton record : ${sauve.jeux.crepe} saut${sauve.jeux.crepe>1?'s':''}</p>`:''}<button data-manche="crepe">Jouer</button></section>
 <section><h3>Son carnet</h3><p>Ses découvertes, royaume par royaume. Très scientifiques.</p><button data-carnet>Lire</button></section>
 <section><h3>Ses BD</h3><p>Les grands moments de sa vie, dessinés à la main.</p><p class="rec">${bdOuvertes().length} / ${BD.length}</p><button data-bd>Regarder</button></section></div>`};
PAGES.carnet={titre:'Le carnet de Berto',html:()=>`<div class="carnet">${CARNET.map((c,i)=>!c.id||sauve.niveaux[c.id]?.fini?`<section>${portraitBerto(c.pose)}<div><h3>${c.titre}</h3><p>${c.texte}</p></div></section>`:`<section class="vide"><h3>Page ${i+1}</h3><p>Pas encore écrite. Termine « ${NIVEAUX[c.id].nom} ».</p></section>`).join('')}</div><p><button data-berto>Revenir à Berto</button></p>`};
PAGES.bd={titre:'Les BD de Berto',html:()=>{const l=bdOuvertes(),n=l.length;return`<p>Dessinées à la main par Sandra Brun. ${n<BD.length?`Encore ${BD.length-n} à retrouver : réussis un jeu avec Berto, ou termine un royaume.`:'Tu les as toutes retrouvées !'}</p><div class="bd">${l.map(([k,t])=>`<figure><img src="images/bd_${k}.jpg" alt="BD de Berto : ${t}"><figcaption>${t}</figcaption></figure>`).reverse().join('')}</div><p><button data-berto>Revenir à Berto</button></p>`}};
function clicBerto(b){if('bd'in b.dataset){ouvre('bd');return true}if(b.dataset.manche){fermePanneau();quitteFiche();commenceManche(b.dataset.manche);return true}if('carnet'in b.dataset){ouvre('carnet');return true}if('berto'in b.dataset){ouvre('berto');return true}return false}
function animePortrait(c,g,t){const p=c.dataset.berto;dessinePoseBerto(g,p=='attend'?(t%3.4>3.2?2:t%7>4.5?3:Math.floor(t*1.5)&1):+p,70,106,1,1.1)}
