/* Écrans, compteurs et boucle du jeu. */
const coeur=p=>`<svg viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="${p?'#ec4e3e':'#4a4560'}" d="M1 1h2v1h2V1h2v1h1v2H7v1H6v1H5v1H3V6H2V5H1V4H0V2h1z"/></svg>`;
let vu='';
function compteurs(){const pc=finT&&bilan?bilan.total:pourcent(),k=[h.vie,h.fus,score,h.qui,pc].join();if(k==vu)return;vu=k;
  $('vie').innerHTML=[1,2,3].map(i=>coeur(h.vie>=i)).join('');$('nf').textContent=h.fus;$('ne').textContent=score;$('qui').textContent=h.def.nom;$('pc').textContent=pc;$('jauge').style.width=pc+'%'}
function boutonSon(){$('ondes').style.display=son?'':'none';$('son').setAttribute('aria-pressed',son);$('zik').classList.toggle('coupe',!Musique.active);$('zik').setAttribute('aria-pressed',Musique.active)}
function lance(reprise,id='village'){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch{}
  commence(reprise?reprise.id:id,reprise);etat='jeu';if(!reprise)annonce(N.nom);Musique.depuisLeDebut();$('ecran').hidden=true;document.activeElement?.blur()}
function ecranTitre(){const r=repriseValide(sauve.partie);$('suite').hidden=!r;$('go').hidden=true;
  $('niveaux').innerHTML=ORDRE.map((id,i)=>{const p=sauve.niveaux[id]?.restauration;return`<button data-id="${id}">${i+1}. ${NIVEAUX[id].nom}${p?` <b>${p} %</b>`:''}</button>`}).join('')}
function ecranFin(){const b=bilan,rec=sauve.niveaux[N.id].restauration;
  $('titre').textContent=b.total>=100?'Monde restauré\u00a0!':'Bouquet final\u00a0!';
  $('txt').textContent=`${N.nom} : ${b.total} % restauré.`+(b.total>=100?' Il ne manque plus rien.':' Tu peux revenir chercher le reste.');
  $('bilan').innerHTML=[['Couleurs',b.couleurs],['Étincelles',b.etincelles],['Créatures',b.creatures],['Secrets',b.secrets]].map(([n,v])=>`<dt>${n}</dt><dd><i><b style="width:${v*100}%"></b></i></dd><dd>${Math.floor(v*100+1e-6)} %</dd>`).join('');
  $('bilan').hidden=false;$('record').hidden=false;$('record').textContent=`Ton record : ${rec} %`;
  document.querySelectorAll('#ecran ul').forEach(u=>u.hidden=true);$('niveaux').innerHTML='';suivant=ORDRE[ORDRE.indexOf(N.id)+1];$('suite').hidden=!suivant;$('suite').textContent='Niveau suivant';$('go').textContent='Rejouer';$('go').hidden=false;$('ecran').hidden=false}
let suivant=null;
$('go').onclick=()=>lance(null,N.id);
$('niveaux').onclick=e=>{const id=e.target.closest('button')?.dataset.id;if(id)lance(null,id)};
$('suite').onclick=()=>suivant?lance(null,suivant):lance(repriseValide(sauve.partie)?sauve.partie:null);
$('son').onclick=e=>{son=!son;sauve.son=son;enregistre();boutonSon();e.currentTarget.blur()};
$('zik').onclick=e=>{Musique.active=sauve.musique=!Musique.active;enregistre();boutonSon();e.currentTarget.blur()};
$('qui').onclick=e=>{if(etat=='jeu')changeHeros();e.currentTarget.blur()};
son=sauve.son;Musique.active=sauve.musique!==false;boutonSon();commence('village');ecranTitre();
let der=0,acc=0;
function boucle(t){requestAnimationFrame(boucle);acc+=Math.min(.1,(t-der)/1000||0);der=t;let n=0;while(acc>=1/60&&n++<6){pas(1/60);acc-=1/60}rendu();compteurs()}
requestAnimationFrame(boucle);
