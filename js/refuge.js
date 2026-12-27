/* Le refuge des lumières : les créatures libérées y vivent. Pas de combat, pas de danger, rien à entretenir.
   L'arbre, la fontaine et les jardinières s'éveillent avec le nombre d'habitants ;
   les lanternes et les jeunes pousses suivent la restauration de chaque royaume ; une coupe par royaume à 100 %.
   Pour installer une nouvelle créature : une ligne ici, avec la même clé que dans ENNEMIS.
     de, a : colonnes où elle se promène     lit : colonne où elle dort     v : vitesse     dort : case de sommeil (sinon 5) */
const FOYERS={
 flamme:{de:9,a:33,lit:31,v:60},scarabee:{de:10,a:33,lit:19.2,v:55},fusee:{de:8,a:34,v:105},automate:{de:9,a:30,lit:13,v:50},bombe:{de:21,a:34,lit:25,v:50},lave:{de:15,a:34,lit:28.5,v:32},
 bonbon:{de:36,a:61,lit:42,v:85},macaron:{de:63,a:98,v:80},guimauve:{de:48,a:61,lit:58,v:45},
 chauve:{de:101,a:126,v:95},crabe:{de:102,a:126,lit:112.5,v:95},golem:{de:102,a:122,lit:106,v:34},
 ronce:{de:148.5,a:150.5,lit:149.5,v:14},papillon:{de:129,a:155,v:70},champignon:{de:129,a:155,lit:147,v:45,marche:true,dort:7},herisson:{de:130,a:155,lit:142,v:75,marche:true,dort:7},
 mouton:{de:161,a:188,lit:178.5,v:42,marche:true},luciole:{de:161,a:188,v:75},fantome:{de:160,a:188,v:50},ombre:{de:161,a:188,lit:183.5,v:50,marche:true,dort:7},
 fennec:{de:197,a:222,v:95,marche:true},gecko:{de:198,a:222,v:50,marche:true},epineux:{de:197,a:221,lit:208,v:38,marche:true},solaire:{de:199,a:222,v:55,marche:true},
 picoti:{de:227,a:252,v:80},tambourine:{de:227,a:252,v:60,marche:true},vinylou:{de:228,a:252,lit:233.6,v:26,marche:true},diapason:{de:227,a:252,lit:247.4,v:70,marche:true}
}; // marche : ses poses de marche sont souriantes
const FONTAINE=8,JARDINIERES=12; // habitants nécessaires
const habitants=()=>Object.keys(FOYERS).filter(k=>sauve.creatures.includes(k));
const lumiere=()=>habitants().length/Object.keys(FOYERS).length;
const eveil=id=>{const p=restaure(id);return p>=100?3:p>=75?2:p>=40?1:0};
let residents=[],nouvelles=[],ami=null,amiT=0;
function prepareRefuge(){
  zones.forEach((z,i)=>z.ok=(z.x<N.place[0]*T||z.x>(N.place[1]+1)*T)&&hasard(i+11)<.6); // de l'herbe fleurie partout, sauf sur la place
  const l=habitants(),avant=sauve.refuge.length,n=l.filter(k=>!sauve.refuge.includes(k)).length;
  nouvelles=[];if(n)nouvelles.push(n>1?n+' nouveaux habitants !':'Un nouvel habitant !');
  if(avant<FONTAINE&&l.length>=FONTAINE)nouvelles.push('La fontaine coule !');if(avant<JARDINIERES&&l.length>=JARDINIERES)nouvelles.push('La place a fleuri !');if(n&&l.length==Object.keys(FOYERS).length)nouvelles.push('L’arbre a toute sa lumière !');
  if(ouvert('songes')&&!sauve.niveaux.songes||ouvert('sables')&&!sauve.niveaux.sables||ouvert('melodies')&&!sauve.niveaux.melodies)nouvelles.push('Un nouveau royaume, sur la carte !');
  annonceDisques();if(n){sauve.refuge=l;enregistre()}
  residents=l.map((k,i)=>{const f=FOYERS[k],r={k,f,x:rnd(f.de,f.a)*T,y:11*T,d:i%2?1:-1,t:rnd(0,9),fait:'pause',reste:rnd(0,2),saut:0,bouge:false};if(k=='herisson'){r.x=f.lit*T;r.fait='dodo';r.reste=14}return r});
  ami=null;amiT=0;$('connaitre').hidden=true;prepareRefugeVivant();prepareBerto()}
function choisit(r){ // que faire maintenant ?
  const q=Math.random(),f=r.f;r.puis=null;
  if(f.lit&&q<.22){r.fait='balade';r.cible=f.lit*T;r.puis='dodo'}
  else if(q<.4){r.fait='jeu';r.reste=rnd(1.6,3)}
  else if(q<.6){r.fait='pause';r.reste=rnd(1.5,4)}
  else{r.fait='balade';r.cible=rnd(f.de,f.a)*T}}
function pasRefuge(dt){
  pasPlante(dt);h.fus=fuseesMax();if(annonceT<=0&&nouvelles.length&&etat=='jeu'){annonce(nouvelles.shift());bip(523,784,.3,'triangle',.08)}
  pasBerto(dt);pasDuos(dt);pasFete(dt);
  for(const r of residents){const vol=ENNEMIS[r.k].vol;r.t+=dt;if(['duo','fete','cache'].includes(r.fait))continue;r.reste-=dt;
    const chezElle=clamp(r.x,r.f.de*T,r.f.a*T),loin=Math.abs(chezElle-r.x)>12;if(loin&&horsVue(r.x)&&horsVue(chezElle))r.x=chezElle; // elle rentre à pied, ou d'un coup si personne ne regarde
    r.bouge=false;r.saut=0;
    if(r.fait=='balade'){const e=r.cible-r.x;if(Math.abs(e)<6){r.fait=r.puis||'pause';r.reste=r.puis?rnd(8,15):rnd(1,3)}else{r.d=Math.sign(e);r.x+=r.d*Math.min(Math.abs(e),(loin?Math.max(r.f.v,130):r.f.v)*dt);r.bouge=true}}
    else{if(r.fait=='jeu'||r.fait=='salut')r.saut=Math.abs(Math.sin(r.t*6))*(vol?14:26);if(r.fait=='pause'&&Math.abs(h.x-r.x)<150)r.d=Math.sign(h.x-r.x)||1;if(r.reste<=0)choisit(r)}
    r.y=11*T-(vol?125+Math.sin(r.t*1.1)*34+Math.sin(r.t*2.3)*10:0)-r.saut}
  if(amiT>0){amiT-=dt;if(amiT<=0||Math.abs(ami.x-h.x)>VW)amiT=0;if(!amiT)ami=null}
  $('connaitre').hidden=!ami||etat!='jeu';$('ba').classList.toggle('pres',!!proche()||!!lieuProche());
  const bord=h.x<2.6*T?5.8:h.x>(W-2.6)*T?W-5.8:0;if(bord&&etat=='jeu'){leve();h.x=bord*T;h.vx=0;sortDuRefuge()}} // passer une porte : la carte
// en sortant, on a quitté le refuge pour de bon : depuis la carte, « Retour » mène au menu du début (le refuge se rouvre depuis la carte)
function sortDuRefuge(){suspend('carte');retour=()=>{commence('village');ecranTitre()}}
function suspend(p){etat='pause';Actions.relacheTout();$('connaitre').hidden=true;const revient=()=>{etat='jeu';$('ecran').hidden=true;$('pause').hidden=false};quitteFiche=revient;ouvre(p,p=='fiche'?retour:revient)}
function salue(r){if(r.fait=='fete'){r.tendre=temps;ami=r;amiT=6;$('connaitre').textContent=NOMS_CREATURES[r.k]+' : voir sa fiche';return}r.fait='salut';r.reste=1.7;r.t=0;r.d=Math.sign(h.x-r.x)||1;r.tendre=temps;ami=r;amiT=6;$('connaitre').textContent=NOMS_CREATURES[r.k]+' : voir sa fiche';[660,880,1100].forEach((f,i)=>bip(f,f*1.15,.12,'triangle',.08,i*.08))}
const proche=()=>residents.filter(r=>r.fait!='salut'&&r.fait!='cache'&&r!=ami&&Math.abs(r.x-h.x)<95).sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];
function salueProche(){const q=lieuBerto();if(q){q.fait();return false}if(manche)return false;const r=proche();if(!r){const l=lieuProche();if(l)l.fait();else if(h.assis)leve();return false}h.d=Math.sign(r.x-h.x)||h.d;salue(r);return true} // le bouton d'attaque devient un bouton câlin
$('g').addEventListener('pointerdown',e=>{if(!N.paisible||etat!='jeu')return;if(manche?.nom=='crepe'){sauteCrepe();return}const x=e.clientX/innerWidth*VW+cam.x,y=e.clientY/innerHeight*VH+cam.y;
  const d=r=>Math.hypot(r.x-x,r.y-ENNEMIS[r.k].h/2-y),r=[...residents].sort((a,b)=>d(a)-d(b))[0];if(berto&&!manche&&Math.hypot(berto.x-x,11*T-42-y)<56&&Math.abs(berto.x-h.x)<VW){suspend('berto');return}if(r?.fait=='cache'){if(d(r)<70&&Math.abs(r.x-h.x)<VW)trouveCache(r);return}if(r&&d(r)<70)salue(r)});
$('connaitre').onclick=()=>{if(ami){bete=ami.k;suspend('fiche')}};
/* ---------- dessin ---------- */
let arbreTerne=null;
function dessineArbre(){ // derrière tout le reste : l'arbre retrouve ses couleurs petit à petit
  const x=82*T,y=11*T+8,k=1.2,[a,w,hh,im,b]=OBJETS.grandArbre,l=lumiere();if(!im.complete||Math.abs(x-cam.x-VW/2)>VW/2+400)return;
  if(!arbreTerne){arbreTerne=document.createElement('canvas');arbreTerne.width=w;arbreTerne.height=hh;const g=arbreTerne.getContext('2d');g.drawImage(im,a,b,w,hh,0,0,w,hh);g.globalCompositeOperation='source-atop';g.globalAlpha=.55;g.fillStyle='#5c5a6e';g.fillRect(0,0,w,hh);g.globalAlpha=1;g.globalCompositeOperation='saturation';g.fillStyle='#777';g.fillRect(0,0,w,hh);g.globalCompositeOperation='destination-in';g.drawImage(im,a,b,w,hh,0,0,w,hh)}
  if(l<1)X.drawImage(arbreTerne,x-w*k/2,y-hh*k,w*k,hh*k);X.globalAlpha=l;obj('grandArbre',x,y,k);
  const R=(110+l*150)*(calme?1:1+Math.sin(temps*1.8)*.06);X.globalCompositeOperation='lighter';X.globalAlpha=.25+l*.75;X.drawImage(LUEUR,x+25-R,y-241-R,R*2,R*2);X.globalCompositeOperation='source-over';X.globalAlpha=1}
// le coin des Songes : l'arbre, un nuage pour lit, deux veilleuses pour le petit cauchemar ; le renard dort sur sa feuille quand on ne le joue pas
function dessineCoinSonges(){const y=11*T+3;
  if(aLEcran(169*T,400)){X.drawImage(ARBRE_LUNE,0,0,616,496,169*T-250,y-440,554,446);X.drawImage(ARBRE_LUNE,620,380,92,48,169*T-52,y-168-42,92,48);
    if(EQUIPE.includes('renard')&&h.qui!='renard'){X.save();X.translate(169*T-6,y-168);X.scale(-1,calme?1:1+Math.sin(temps*1.7)*.025);dessineHeros(X,HEROS.renard,35);X.restore();const q=calme?.5:temps*.5%1;X.globalAlpha=1-q;X.font='28px VT323,monospace';X.fillStyle='#1d1a3d';X.fillText('Zz',169*T-50-q*14,y-226-q*30);X.fillStyle='#fff4dc';X.fillText('Zz',169*T-52-q*14,y-228-q*30);X.globalAlpha=1}}
  if(aLEcran(181*T,400)){X.drawImage(BLOCS_SONGES,144,144,144,48,178.5*T-84,y-30,168,48);
    for(const x of[181.6,185.4]){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,x*T-60,y-86,120,120);X.globalCompositeOperation='source-over';spr(S.veilleuse,x*T,y)}}}
// le coin des Sables : le sol devient du sable, et le Dino Cactus y vit une fois ses fleurs rouvertes
// la plante dorée, née de la graine du Dino Cactus : elle ne pousse que près des amis, une fleur par ami venu des Sables.
// sauve.doree : ce qui a déjà poussé (0 : pas encore germé, 1 : une pousse, puis une fleur de plus à chaque ami). Elle grandit sous les yeux du héros.
const PLANTE=216.6,amisSables=()=>Object.keys(FOYERS).filter(k=>ENNEMIS[k].planche=='sables'&&sauve.creatures.includes(k)).length;let planteT=0;
function pasPlante(dt){const n=sauve.doree||0;planteT+=dt;if(!sauve.dino||n>=1+amisSables()||planteT<1.3||Math.abs(h.x-PLANTE*T)>330)return;
  planteT=0;sauve.doree=n+1;enregistre();paillettes(PLANTE*T,11*T-40-n*24,18);[523,659,784,1046].slice(0,n+2).forEach((f,i)=>bip(f,f,.25,'triangle',.07,i*.09));
  if(!n)nouvelles.push('La graine dorée a germé !');else if(n==4)nouvelles.push('Une fleur dorée pour chaque ami !')}
function dessinePlante(y){const n=sauve.doree||0,q=calme?1:clamp(planteT*2.5,0,1),x=PLANTE*T,vent=calme?0:Math.sin(temps*1.3);if(!sauve.dino)return;
  const c=(k,a,b,w,hh)=>{X.fillStyle=k;X.fillRect(Math.round(x+a),Math.round(y-b),w,hh)};c('#8a4632',-30,9,60,9);c('#c97a34',-24,15,48,9);c('#f2b45c',-15,18,30,3);
  if(!n){obj('graineDoree',x,y-9,.6);return}
  const hh=n>1?46+(n-1)*22-(1-q)*22:0; // une hampe s'élève de l'agave, et porte une fleur d'or par ami
  for(let i=0;i<hh;i+=3){const d=Math.round((Math.sin(i/26)*4+vent*i/50)/3)*3;c('#24451f',d-6,21+i,12,3);c('#5f9e36',d-3,21+i,6,3);c('#a6d85a',d-3,21+i,3,3)}
  for(let i=1;i<n;i++){const neuve=i==n-1?q:1,cime=i==n-1,s=i%2?1:-1,fx=x+(cime?vent*hh/50:s*27+vent*i),fy=y-(cime?hh+16:34+i*24);
    if(!cime)for(let j=0;j<8;j++){X.fillStyle=j%2?'#5f9e36':'#24451f';X.fillRect(Math.round(x+s*j*3-3),Math.round(fy+30-j*j/4),6,6)}
    X.globalCompositeOperation='lighter';X.globalAlpha=(.45+(calme?0:Math.sin(temps*2+i)*.12))*neuve;X.drawImage(LUEUR,fx-46,fy-40,92,92);X.globalAlpha=1;X.globalCompositeOperation='source-over';
    if(neuve>.05)obj('graineDoree',fx,fy+26,(cime?.85:.68)*neuve)}
  obj('agave',x,y-9,n>1?.85:.5)}
function dessineCoinSables(){const y=11*T+3;if(!aLEcran(210*T,1300)||!SABLES.blocs.complete)return;for(let x=197;x<=222;x++)if(aLEcran(x*T,60))X.drawImage(SABLES.blocs,x%3*48,0,48,18,x*T,11*T-2,48,18);
  if(sauve.dino)dessinePoseDino(X,temps%7>5.4?14:Math.floor(temps*2)&3,219.6*T,y,Math.sign(h.x-219.6*T)||-1,1,.9);dessinePlante(y)}
function dessineRefuge(){
  const y=11*T+3,n=residents.length,vu=(x,m=200)=>Math.abs(x*T-cam.x-VW/2)<VW/2+m,ecrit=(t,x,yy,s,c='#4a2412')=>{X.font=s+'px VT323,monospace';X.fillStyle=c;X.fillText(t,x,yy)};X.textAlign='center';
  dessineLampions();if(vu(82)){[['village',77],['confiseries',79],['cavernes',85],['foret',87]].forEach(([id,x])=>{const e=eveil(id);obj('lanterneFleur'+e,x*T,y);if(e){X.globalCompositeOperation='lighter';X.globalAlpha=e/3;X.drawImage(LUEUR,x*T-66,y-102,140,140);X.globalAlpha=1;X.globalCompositeOperation='source-over'}});
    obj('fontaine'+(n<FONTAINE?0:calme?1:[1,2,3,2][Math.floor(temps*5)&3]),82*T,y)}
  if(vu(82)){const e=eveil('songes');[[76.6,6],[82.4,2.2],[88.2,6]].forEach(([x,yy],i)=>{const X0=x*T,Y=yy*T+(calme?0:Math.sin(temps*1.4+i*2)*5);if(i<e){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,X0-55,Y-60,110,110);X.globalCompositeOperation='source-over'}if(ouvert('songes'))spr(i<e?S.etoileOn:S.etoileOff,X0,Y+20,1,2)})} // les étoiles des Songes, autour de l'arbre
  dessineCoinSonges();dessineCoinSables();dessineCoinMelodies();dessineFanions();if(ouvert('sables'))obj('figue'+eveil('sables'),90.4*T,y,.62); // il fleurit avec le désert
  dessineGramophone();
  if(n>=JARDINIERES)for(const x of[66.9,98.4])obj('jardiniere',x*T,y);
  ['village','confiseries','cavernes'].forEach((id,i)=>{if(sauve.graines.includes(id))obj('pousse'+eveil(id),(91.6+i*2.3)*T,y,1.1)}); // les graines réveillées par le Gardien
  ORDRE.forEach((id,i)=>{if(restaure(id)>=100){const[dx,dy]=[[-71,108],[0,129],[71,108],[-34,62],[34,62],[-36,20],[36,20]][i];obj({sables:'coupeSables',melodies:'coupeMelodies'}[id]||'coupe',70*T+24+dx,y-dy+4)}});
  ecrit('Habitants',64*T+26,y-84,19);ecrit(n+' / '+Object.keys(FOYERS).length,64*T+26,y-58,28);
  for(const[x,t]of[[8,'Étincelles'],[37,'Confiseries'],[101,'Cristal'],[130,'Forêt'],[159,'Songes'],[195,'Sables'],[224.6,'Mélodies']])if(vu(x))ecrit(t,x*T+24+33,y-73,19,'#3a1c0e');
  for(const r of residents){if(r.fait=='cache'||!vu(r.x/T,90))continue;const e=ENNEMIS[r.k],[im,w,hh,pied]=PLANCHES[e.planche],dort=r.fait=='dodo',vol=e.vol;if(!im.complete)continue;
    const c=dort?r.f.dort||5:r.bouge&&r.f.marche?Math.floor(r.x/16)&3:5+(Math.floor(r.t*(vol?7:r.bouge?5:r.saut?6:1.4))&1),ec=dort&&!calme?.94+Math.sin(r.t*2)*.035:1,pas=r.bouge&&!vol&&!r.f.marche?Math.abs(Math.sin(r.t*8))*5:0;
    X.save();X.translate(Math.round(r.x),Math.round(r.y-pas)+3);X.scale(r.d*(2-ec),ec);X.drawImage(im,c*w,e.ligne*hh,w,hh,-w/2,-pied,w,hh);X.restore();
    if(dort){const q=calme?.5:r.t*.5%1;X.globalAlpha=1-q;ecrit('Zz',r.x+24+q*14,r.y-e.h-2-q*26,30,'#1d1a3d');ecrit('Zz',r.x+22+q*14,r.y-e.h-4-q*26,30,'#fff4dc');X.globalAlpha=1}
    const q=temps-(r.tendre??-9);if(q<1.5)obj('tendresse'+[0,1,1,2,2,3][Math.min(5,Math.floor(q*4))],r.x,r.y-e.h+18-q*22,1.1);}
  dessineBerto();dessineLieu()}
