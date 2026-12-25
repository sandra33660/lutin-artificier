/* Les écrans hors du jeu : carte du monde, héros et améliorations, galerie. Tout s'affiche dans #panneau. */
const AMELIORATIONS={ // prix en étincelles ; heros : à qui elle sert (absent = toute l'équipe)
 coeur:{nom:'Cœur vaillant',texte:'Un cœur de plus pour toute l’équipe.',prix:90},
 aimant:{nom:'Aimant à étincelles',texte:'Les étincelles proches viennent toutes seules.',prix:60},
 poudre:{nom:'Grande réserve',texte:'7 fusées au lieu de 5, et 5 dès le départ.',prix:50,heros:'artificier'},
 acier:{nom:'Shurikens d’acier',texte:'Ils volent presque deux fois plus loin.',prix:50,heros:'ninja'},
 givre:{nom:'Givre tenace',texte:'La glace dure beaucoup plus longtemps.',prix:50,heros:'neige'}
};
const amelioree=n=>sauve.ameliorations.includes(n),vieMax=()=>amelioree('coeur')?4:3,fuseesMax=()=>amelioree('poudre')?7:5,fuseesDepart=()=>amelioree('poudre')?5:3;
const FICHES={
 artificier:{dessin:'village',texte:'Le plus explosif de la bande.',pouvoirs:['Coup de bâton','Fusée qui fait éclater les murs fissurés','Saut-fusée : un très haut 2ᵉ saut']},
 ninja:{dessin:'confiseries',texte:'Petit, rapide, un peu croustillant.',pouvoirs:['Grimpe aux murs','Passe dans les petits trous','Shurikens et double saut']},
 neige:{dessin:'cavernes',texte:'Lent, costaud, et glacial.',pouvoirs:['Souffle qui gèle l’eau, les cascades et les créatures','Gros coup de poing','2ᵉ saut : retombe de tout son poids']}
};
const NOMS_CREATURES={flamme:'Flammèche',scarabee:'Scarabée à clé',fusee:'Fusée voyageuse',automate:'Automate à ressort',bombe:'Bombe bouquet',lave:'Golem de lave',bonbon:'Bonbon filou',macaron:'Macaron volant',guimauve:'Guimauve',chauve:'Chauve-souris de cristal',crabe:'Crabe de glace',golem:'Golem de neige'};
const VUES={village:['etincelles_village','etincelles_ciel'],confiseries:['confiseries_collines','confiseries_ciel'],cavernes:['cavernes_rochers','cavernes_lointain']};
const ouvert=(id,i=ORDRE.indexOf(id))=>i==0||!!sauve.niveaux[id]||!!sauve.niveaux[ORDRE[i-1]]?.fini;
const creaturesDe=id=>[...new Set(NIVEAUX[id].ennemis.map(e=>e[0]))];
// anciennes sauvegardes : on retrouve la bourse et les créatures des niveaux déjà finis
if(!Array.isArray(sauve.ameliorations))sauve.ameliorations=[];
if(!Number.isFinite(sauve.bourse))sauve.bourse=ORDRE.reduce((s,id)=>s+(sauve.niveaux[id]?.meilleur||0),0);
if(!Array.isArray(sauve.creatures))sauve.creatures=ORDRE.filter(id=>sauve.niveaux[id]?.fini).flatMap(creaturesDe);
function rencontre(k){if(!sauve.creatures.includes(k)){sauve.creatures.push(k);enregistre()}}
function manque(id){const d=sauve.niveaux[id]?.reste;if(!d)return'';const l=[[d.secrets,'secret'],[d.etincelles,'étincelle'],[d.creatures,'créature']].filter(x=>x[0]>0).map(([n,m])=>`${n} ${m}${n>1?'s':''}`);if(d.couleurs)l.push('des couleurs');return l.length?'Il manque : '+l.join(', '):''}
const PAGES={
 carte:{titre:'Le monde',html:()=>'<div id="carte">'+ORDRE.map((id,i)=>{const p=sauve.niveaux[id]?.restauration||0,o=ouvert(id);
   return`<button class="royaume" data-niveau="${id}" ${o?'':'disabled'}><span class="ile" style="background-image:${VUES[id].map(n=>`url(images/${n}.png)`).join()};filter:grayscale(${1-p/100}) brightness(${o?.75+p/400:.35})"></span><b>${i+1}. ${NIVEAUX[id].nom}</b><small>${!o?'Termine le royaume précédent':p?p+' % restauré':'À explorer'}</small><small class="manque">${o?manque(id):''}</small></button>`}).join('')
   +'<div class="royaume brume"><span class="ile"></span><b>La forêt enchantée</b><small>Perdue dans la brume…</small></div></div>'},
 heros:{titre:'Les héros',html:()=>`<div class="cartes">${EQUIPE.map(q=>{const f=FICHES[q];return`<section><canvas data-heros="${q}" width="150" height="120"></canvas><h3>${HEROS[q].nom}</h3><p>${f.texte}</p><ul>${f.pouvoirs.map(p=>`<li>${p}</li>`).join('')}</ul>${boutique(q)}</section>`}).join('')}</div><h3>Pour toute l’équipe</h3><div class="cartes deux">${['coeur','aimant'].map(n=>`<section>${achat(n)}</section>`).join('')}</div>`},
 galerie:{titre:'La galerie',html:()=>`<p>Tout est parti de ces dessins faits à la main. Termine un royaume pour découvrir le suivant.</p><div class="cartes">${EQUIPE.map(q=>{const f=FICHES[q],o=sauve.niveaux[f.dessin]?.fini;return o?`<section class="oeuvre"><img src="images/dessin_${q}.jpg" alt="Dessin original : ${HEROS[q].nom}, par Sandra Brun"><canvas data-heros="${q}" width="150" height="120"></canvas><h3>${HEROS[q].nom}</h3></section>`:`<section class="oeuvre secret"><span>?</span><h3>Termine « ${NIVEAUX[f.dessin].nom} »</h3></section>`}).join('')}</div>
   <h3>Créatures libérées : ${Object.keys(NOMS_CREATURES).filter(k=>sauve.creatures.includes(k)).length} / ${Object.keys(NOMS_CREATURES).length}</h3><div class="betes">${Object.entries(NOMS_CREATURES).map(([k,n])=>{const v=sauve.creatures.includes(k);return`<figure class="${v?'':'inconnue'}"><canvas data-bete="${k}" width="130" height="110"></canvas><figcaption>${v?n:'???'}</figcaption></figure>`}).join('')}</div><p class="droits">Dessins originaux et personnages © Sandra Brun, tous droits réservés.</p>`}
};
const boutique=q=>Object.keys(AMELIORATIONS).filter(n=>AMELIORATIONS[n].heros==q).map(achat).join('');
function achat(n){const a=AMELIORATIONS[n],ok=amelioree(n);return`<div class="achat"><b>${a.nom}</b><p>${a.texte}</p>${ok?'<em>Débloqué</em>':`<button data-achat="${n}" ${sauve.bourse<a.prix?'disabled':''}>${a.prix} étincelles</button>`}</div>`}
let page=null,retour=()=>{};
function ouvre(p,versOu){if(versOu)retour=versOu;page=p;const P=PAGES[p];$('panneau').hidden=false;$('ecran').hidden=true;$('ptitre').textContent=P.titre;$('bourse').textContent=sauve.bourse;$('contenu').innerHTML=P.html();$('contenu').scrollTop=0}
function fermePanneau(){page=null;$('panneau').hidden=true}
$('contenu').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.niveau){fermePanneau();lance(null,b.dataset.niveau)}
  const n=b.dataset.achat;if(n&&!amelioree(n)&&sauve.bourse>=AMELIORATIONS[n].prix){sauve.bourse-=AMELIORATIONS[n].prix;sauve.ameliorations.push(n);enregistre();[523,659,784,1046].forEach((f,i)=>bip(f,f,.14,'square',.05,i*.08));const y=$('contenu').scrollTop;ouvre(page);$('contenu').scrollTop=y}};
$('retour').onclick=()=>{fermePanneau();retour()};
function animePanneau(){if(!page||page=='carte')return; // héros et créatures bougent dans leurs cadres
  for(const c of document.querySelectorAll('#contenu canvas')){const g=c.getContext('2d'),q=c.dataset.heros,k=c.dataset.bete;g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;const t=performance.now()/1000;
    if(q){const d=HEROS[q],A=d.anims.idle;g.save();g.translate(75,116);if(q=='ninja')g.scale(1.3,1.3);dessineHeros(g,d,A[Math.floor(t*5)%A.length]);g.restore()}
    else{const e=ENNEMIS[k],[im,w,hh]=PLANCHES[e.planche],v=sauve.creatures.includes(k);if(im.complete)g.drawImage(im,(v?5+(Math.floor(t*3)&1):0)*w,e.ligne*hh,w,hh,(130-w)/2,110-hh,w,hh)}}}
