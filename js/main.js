/* Écrans, compteurs et boucle du jeu. */
const coeur=p=>`<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="${p?'#ec4e3e':'#4a4560'}" d="M1 1h2v1h2V1h2v1h1v2H7v1H6v1H5v1H3V6H2V5H1V4H0V2h1z"/></svg>`;
let vu='';
function compteurs(){const pc=finT&&bilan?bilan.total:pourcent(),k=[h.vie,h.fus,score,h.qui,pc].join();if(k==vu)return;vu=k;
  $('vie').innerHTML=Array.from({length:Math.max(vieMax(),h.vie)},(_,i)=>i+1).map(i=>coeur(h.vie>=i)).join('');$('nf').textContent=h.fus;$('ne').textContent=score;$('qui').textContent=h.def.nom;$('pc').textContent=pc;$('jauge').style.width=pc+'%'}
function boutonSon(){$('ondes').style.display=son?'':'none';$('son').setAttribute('aria-pressed',son);$('zik').classList.toggle('coupe',!Musique.active);$('zik').setAttribute('aria-pressed',Musique.active)}
function lance(reprise,id='village'){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch{}
  if(!reprise)id=entree(id);commence(reprise?reprise.id:id,reprise);etat='jeu';fermePanneau();$('pause').hidden=false;if(!reprise&&!N.ecole)annonce(N.nom,N.epreuve?['Une épreuve à résoudre à plusieurs']:ORDRE.includes(royaumeDe(N.id))&&royaumeDe(N.id)=='village'&&!sauve.niveaux[N.id]?.fini?['Rends les couleurs, libère les créatures','et rejoins le grand mortier, tout à droite']:[]);Musique.depuisLeDebut();$('ecran').hidden=true;document.activeElement?.blur()}
let logoVu=false;const LOGO=$('titre').innerHTML,texteTitre=$('txt').textContent;
function menu(titre,txt,aide){$('menu').querySelector('[data-ecole]').hidden=!sauve.appris;$('titre').textContent=titre;$('txt').textContent=txt;$('bilan').hidden=$('record').hidden=true;$('aide').hidden=true;document.querySelectorAll('#ecran ul').forEach(u=>u.hidden=!aide);$('ecran').hidden=false;$('pause').hidden=true}
// le logo se recolore à l'arrivée ; au retour, il est déjà en couleurs
function ecranTitre(){etat='titre';document.body.classList.add('titre');suivant=ensuite=null;menu('BLOOM',texteTitre,false);$('titre').innerHTML=LOGO;$('titre').firstElementChild.classList.toggle('deja',logoVu);logoVu=true;$('suite').hidden=false;$('suite').textContent=repriseValide(sauve.partie)?'Continuer l’aventure':'Jouer';$('go').hidden=true}
function ecranPause(){etat='pause';Actions.relacheTout();menu('Pause',N.paisible?N.nom+'. Rien ne presse, ici. Pour repartir, choisis « La carte ».':N.ecole?'Prends ton temps : ici, tu ne risques rien.':N.epreuve?N.nom+'. Ce que fait un héros reste là quelques secondes : appelles-en vite un autre. Rien ne presse, tout recommence autant de fois qu’il faut.':N.nom+' : '+pourcent()+' % restauré. Libère les créatures, ramasse les étincelles et va jusqu’au grand mortier, tout à droite. Si tu quittes, tu reprendras au dernier drapeau.',true);$('suite').hidden=false;$('suite').textContent='Reprendre';$('aide').hidden=!!N.paisible||!!N.ecole;$('go').textContent='Recommencer';$('go').hidden=!!N.paisible}
// plus aucun cœur : le jeu s'arrête et le dit, au lieu de reprendre sans un mot au début du niveau
function ecranSansCoeur(){const aide=renfort(),garde=[boss,grand,dino,golem].some(g=>g&&g.etat!='ami'&&(g.n>0||g.pv<PV_BOSS&&g==boss));Actions.relacheTout();etat='pause';annonceT=0;
  menu('Plus de cœurs…',`Tu recommences «\u00a0${N.nom}\u00a0» au début, avec tous tes cœurs${aide?aide>1?' et deux de plus':' et un de plus':''}.`+(garde?' La lumière déjà rendue au gardien lui reste.':'')+(aide?' Si tu bloques, un indice t’attend dans Pause.':''),false);
  $('go').hidden=true;$('suite').hidden=true;setTimeout(()=>{if(etat=='pause'&&$('titre').textContent=='Plus de cœurs…')$('suite').hidden=false},700);$('suite').textContent='Réessayer'} // le bouton attend un instant : on tapotait peut-être encore
function ecranFin(){if(N.ecole){finEcole();return}if(N.epreuve){finEpreuve();return}ensuite=null;const b=bilan,rec=sauve.niveaux[N.id].restauration;
  $('titre').textContent=b.total>=100?'Monde restauré\u00a0!':'Bouquet final\u00a0!';
  $('txt').textContent=`${N.nom} : ${b.total} % restauré.`+(b.total>=100?sauve.fetes.includes(royaumeDe(N.id))||restaure(royaumeDe(N.id))<100?' Il ne manque plus rien.':' Une surprise t\u2019attend sur la carte !':' Tu peux revenir chercher le reste.');{const r=royaumeDe(N.id);if(NIVEAUX[r].epreuve&&niveauxDe(r).at(-1)==N.id&&epreuvePrete(r)&&!epreuveFaite(r))$('txt').textContent+=' Une épreuve d’équipe s’est ouverte dans ce royaume : tu la trouveras depuis la carte.'}
  $('bilan').innerHTML=[['Couleurs',b.couleurs],['Étincelles',b.etincelles],['Créatures',b.creatures],['Secrets',b.secrets]].map(([n,v])=>`<dt>${n}</dt><dd><i><b style="width:${v*100}%"></b></i></dd><dd>${Math.floor(v*100+1e-6)} %</dd>`).join('');
  $('bilan').hidden=false;$('record').hidden=false;$('record').textContent=`Ton record : ${rec} %`;
  document.querySelectorAll('#ecran ul').forEach(u=>u.hidden=true);$('pause').hidden=true;const roy=royaumeDe(N.id),freres=niveauxDe(roy);suivant=freres[freres.indexOf(N.id)+1]||roy!='foret'&&ORDRE.includes(roy)&&ORDRE[ORDRE.indexOf(roy)+1]||(sauve.gardien?'refuge':null);$('suite').hidden=!suivant;$('suite').textContent=suivant=='refuge'?'Aller au refuge':'Niveau suivant';$('go').textContent='Rejouer';$('go').hidden=false;$('ecran').hidden=false}
let suivant=null;
$('aide').onclick=()=>{$('txt').textContent='Indice : '+indice();$('aide').hidden=true};
$('go').onclick=()=>lance(null,N.id);
$('menu').onclick=e=>{if(e.target.closest('[data-ecole]')){ensuite=null;lance(null,'ecole');return}const p=e.target.closest('button')?.dataset.page;if(p)ouvre(p,etat=='pause'?ecranPause:etat=='fin'?()=>{$('ecran').hidden=false}:ecranTitre)};
$('pause').onclick=e=>{e.currentTarget.blur();if(etat=='jeu'&&!finT)ecranPause()};
addEventListener('keydown',e=>{if(e.code=='Escape'&&!e.repeat){if(page)$('retour').click();else if(etat=='pause'){if(!$('suite').hidden)$('suite').click()}else $('pause').click()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&etat=='jeu'&&!finT)ecranPause()});
$('suite').onclick=()=>etat=='fin'&&N.epreuve?quitteEpreuve():etat=='pause'?(etat='jeu',$('ecran').hidden=true,$('pause').hidden=false,document.activeElement?.blur()):ensuite?vaEnsuite():suivant?lance(null,suivant):commenceAventure();
$('son').onclick=e=>{son=!son;sauve.son=son;enregistre();boutonSon();e.currentTarget.blur()};
$('zik').onclick=e=>{Musique.active=sauve.musique=!Musique.active;enregistre();boutonSon();e.currentTarget.blur()};
$('qui').onclick=e=>{ouvreChoix();e.currentTarget.blur()};
son=sauve.son;Musique.active=sauve.musique!==false;boutonSon();commence('village');ecranTitre();
let der=0,acc=0;
function boucle(t){requestAnimationFrame(boucle);acc+=Math.min(.1,(t-der)/1000||0);der=t;let n=0;while(acc>=1/60&&n++<6){if(etat!='pause'&&etat!='choix')pas(1/60);acc-=1/60}document.body.classList.toggle('titre',etat=='titre');if(page)animePanneau();else if(etat=='titre'&&!$('intro'))dessineTitre();else rendu();compteurs();animeEcole();animeBerto();if(etat=='choix')animeChoix()}
requestAnimationFrame(boucle);
