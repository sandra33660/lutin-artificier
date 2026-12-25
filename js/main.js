/* Écrans, compteurs et boucle du jeu. */
const coeur=p=>`<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="${p?'#ec4e3e':'#4a4560'}" d="M1 1h2v1h2V1h2v1h1v2H7v1H6v1H5v1H3V6H2V5H1V4H0V2h1z"/></svg>`;
let vu='';
function compteurs(){const k=[h.vie,h.fus,score,h.qui].join();if(k==vu)return;vu=k;
  $('vie').innerHTML=[1,2,3].map(i=>coeur(h.vie>=i)).join('');$('nf').textContent=h.fus;$('ne').textContent=score;$('qui').textContent=h.def.nom}
function boutonSon(){$('son').textContent='Son : '+(son?'oui':'non');$('son').setAttribute('aria-pressed',son)}
function lance(reprise){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch{}
  commence(reprise?reprise.id:'village',reprise);etat='jeu';$('ecran').hidden=true;document.activeElement?.blur()}
function ecranTitre(){const r=repriseValide(sauve.partie);$('suite').hidden=!r;$('go').textContent=r?'Recommencer':'Jouer'}
function ecranFin(){$('titre').textContent='Bouquet final\u00a0!';
  $('txt').textContent=`${N.nom} a retrouvé ses couleurs. Étincelles : ${score}. Ton record : ${sauve.niveaux[N.id].meilleur}.`;
  document.querySelectorAll('#ecran ul').forEach(u=>u.hidden=true);$('suite').hidden=true;$('go').textContent='Rejouer';$('ecran').hidden=false}
$('go').onclick=()=>lance(null);
$('suite').onclick=()=>lance(repriseValide(sauve.partie)?sauve.partie:null);
$('son').onclick=e=>{son=!son;sauve.son=son;enregistre();boutonSon();e.currentTarget.blur()};
$('qui').onclick=e=>{if(etat=='jeu')changeHeros();e.currentTarget.blur()};
son=sauve.son;boutonSon();commence('village');ecranTitre();
let der=0,acc=0;
function boucle(t){requestAnimationFrame(boucle);acc+=Math.min(.1,(t-der)/1000||0);der=t;let n=0;while(acc>=1/60&&n++<6){pas(1/60);acc-=1/60}rendu();compteurs()}
requestAnimationFrame(boucle);
