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
 neige:{dessin:'cavernes',texte:'Lent, costaud, et glacial.',pouvoirs:['Souffle qui gèle l’eau, les cascades et les créatures','Gros coup de poing','2ᵉ saut : retombe de tout son poids']},
 gardien:{texte:'L’ancien boss, devenu un ami.',pouvoirs:['Coup de feuilles qui porte loin','Pont de racines : une marche, ou un passage au-dessus du vide','2ᵉ saut : plane tant que tu gardes Sauter appuyé']}
};
const NOMS_CREATURES={flamme:'Flammèche',scarabee:'Scarabée à clé',fusee:'Fusée voyageuse',automate:'Automate à ressort',bombe:'Bombe bouquet',lave:'Golem de lave',bonbon:'Bonbon filou',macaron:'Macaron volant',guimauve:'Guimauve',chauve:'Chauve-souris de cristal',crabe:'Crabe de glace',golem:'Golem de neige',ronce:'Ronce grincheuse',papillon:'Papillon de lune',champignon:'Champignon marcheur',herisson:'Hérisson feuillu'};
// place de chaque royaume sur images/carte.webp, en % : le point doré, puis le centre et la taille de l'île à recolorer
const LIEUX={village:{court:'Étincelles',point:[24.5,52.8],ile:[19,34,24,42]},confiseries:{court:'Confiseries',point:[50.5,25.3],ile:[51.5,19,21,30]},cavernes:{court:'Cavernes',point:[85.9,35.7],ile:[86,36,19,42]},foret:{court:'Forêt',point:[59.4,76.2],ile:[58.5,70,27,36]}};
const restaure=id=>sauve.niveaux[id]?.restauration||0;
const ouvert=(id,i=ORDRE.indexOf(id))=>i==0||!!sauve.niveaux[id]||!!sauve.niveaux[ORDRE[i-1]]?.fini;
const creaturesDe=id=>[...new Set(NIVEAUX[id].ennemis.map(e=>e[0]))];
// anciennes sauvegardes : on retrouve la bourse et les créatures des niveaux déjà finis
if(!Array.isArray(sauve.ameliorations))sauve.ameliorations=[];
if(!Number.isFinite(sauve.bourse))sauve.bourse=ORDRE.reduce((s,id)=>s+(sauve.niveaux[id]?.meilleur||0),0);
if(!Array.isArray(sauve.creatures))sauve.creatures=ORDRE.filter(id=>sauve.niveaux[id]?.fini).flatMap(creaturesDe);
function rencontre(k){if(!sauve.creatures.includes(k)){sauve.creatures.push(k);enregistre()}}
function manque(id){const d=sauve.niveaux[id]?.reste;if(!d)return'';const l=[[d.secrets,'secret'],[d.etincelles,'étincelle'],[d.creatures,'créature']].filter(x=>x[0]>0).map(([n,m])=>`${n} ${m}${n>1?'s':''}`);if(d.couleurs)l.push('des couleurs');return l.length?'Il manque : '+l.join(', '):''}
const PAGES={
 carte:{titre:'Le monde',html:()=>`<div class="defile"><div id="carte"><i class="grise"></i><i style="opacity:${ORDRE.reduce((t,id)=>t+restaure(id),0)/ORDRE.length/100*.35}"></i>${ORDRE.map(id=>{const[x,y,a,b]=LIEUX[id].ile,m=`radial-gradient(ellipse ${a}% ${b}% at ${x}% ${y}%,#000 62%,transparent)`;return`<i style="opacity:${restaure(id)/100};-webkit-mask-image:${m};mask-image:${m}"></i>`}).join('')}
   ${ORDRE.map((id,i)=>{const[x,y]=LIEUX[id].point,o=ouvert(id),p=restaure(id);return`<button class="lieu${o&&!p?' nouveau':''}" data-niveau="${id}" ${o?'':'disabled'} style="left:${x}%;top:${y}%" aria-label="${NIVEAUX[id].nom}"><b>${i+1}</b><span>${LIEUX[id].court}<small>${!o?'Fermé':p?p+' %':'À explorer'}</small></span></button>`}).join('')}</div></div>
   <ul id="infos">${ORDRE.filter(id=>ouvert(id)).map(id=>`<li><b>${NIVEAUX[id].nom}</b> ${!restaure(id)?'Touche son point pour y aller.':restaure(id)>=100?'Entièrement restauré !':manque(id)||restaure(id)+' % restauré. Refais-le pour voir ce qu’il manque.'}</li>`).join('')}${ORDRE.every(id=>ouvert(id))?'':'<li>Termine un royaume pour ouvrir le suivant.</li>'}${sauve.gardien?'<li><b>Dans la brume</b> Le gardien a vu d’autres royaumes…</li>':''}</ul>`,
  apres(){const d=document.querySelector('.defile'),id=ORDRE.filter(id=>ouvert(id)).at(-1);d.scrollLeft=LIEUX[id].point[0]/100*d.scrollWidth-d.clientWidth/2}},
 heros:{titre:'Les héros',html:()=>`<div class="cartes">${EQUIPE.map(q=>{const f=FICHES[q];return`<section><canvas data-heros="${q}" width="150" height="120"></canvas><h3>${HEROS[q].nom}</h3><p>${f.texte}</p><ul>${f.pouvoirs.map(p=>`<li>${p}</li>`).join('')}</ul>${boutique(q)}</section>`}).join('')}</div><h3>Pour toute l’équipe</h3><div class="cartes deux">${['coeur','aimant'].map(n=>`<section>${achat(n)}</section>`).join('')}</div>`},
 galerie:{titre:'La galerie',html:()=>`<p>Tout est parti de ces dessins faits à la main. Termine un royaume pour découvrir le suivant.</p><div class="cartes">${EQUIPE.filter(q=>FICHES[q].dessin).map(q=>{const f=FICHES[q],o=sauve.niveaux[f.dessin]?.fini;return o?`<section class="oeuvre"><img src="images/dessin_${q}.jpg" alt="Dessin original : ${HEROS[q].nom}, par Sandra Brun"><canvas data-heros="${q}" width="150" height="120"></canvas><h3>${HEROS[q].nom}</h3></section>`:`<section class="oeuvre secret"><span>?</span><h3>Termine « ${NIVEAUX[f.dessin].nom} »</h3></section>`}).join('')}</div>
   <h3>Créatures libérées : ${Object.keys(NOMS_CREATURES).filter(k=>sauve.creatures.includes(k)).length} / ${Object.keys(NOMS_CREATURES).length}</h3><div class="betes">${Object.entries(NOMS_CREATURES).map(([k,n])=>{const v=sauve.creatures.includes(k);return`<figure class="${v?'':'inconnue'}"><canvas data-bete="${k}" width="130" height="110"></canvas><figcaption>${v?n:'???'}</figcaption></figure>`}).join('')}</div><p class="droits">Dessins originaux et personnages © Sandra Brun, tous droits réservés.</p>`}
};
const boutique=q=>Object.keys(AMELIORATIONS).filter(n=>AMELIORATIONS[n].heros==q).map(achat).join('');
function achat(n){const a=AMELIORATIONS[n],ok=amelioree(n);return`<div class="achat"><b>${a.nom}</b><p>${a.texte}</p>${ok?'<em>Débloqué</em>':`<button data-achat="${n}" ${sauve.bourse<a.prix?'disabled':''}>${a.prix} étincelles</button>`}</div>`}
let page=null,retour=()=>{};
function ouvre(p,versOu){if(versOu)retour=versOu;page=p;const P=PAGES[p];$('panneau').hidden=false;$('ecran').hidden=true;$('ptitre').textContent=P.titre;$('bourse').textContent=sauve.bourse;$('contenu').innerHTML=P.html();$('contenu').scrollTop=0;P.apres?.()}
function fermePanneau(){page=null;$('panneau').hidden=true}
$('contenu').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.niveau){fermePanneau();lance(null,b.dataset.niveau)}
  const n=b.dataset.achat;if(n&&!amelioree(n)&&sauve.bourse>=AMELIORATIONS[n].prix){sauve.bourse-=AMELIORATIONS[n].prix;sauve.ameliorations.push(n);enregistre();[523,659,784,1046].forEach((f,i)=>bip(f,f,.14,'square',.05,i*.08));const y=$('contenu').scrollTop;ouvre(page);$('contenu').scrollTop=y}};
$('retour').onclick=()=>{fermePanneau();retour()};
function animePanneau(){if(!page||page=='carte')return; // héros et créatures bougent dans leurs cadres
  for(const c of document.querySelectorAll('#contenu canvas')){const g=c.getContext('2d'),q=c.dataset.heros,k=c.dataset.bete;g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;const t=performance.now()/1000;
    if(q){const d=HEROS[q],A=d.anims.idle;g.save();g.translate(75,116);if(q=='ninja')g.scale(1.3,1.3);dessineHeros(g,d,A[Math.floor(t*5)%A.length]);g.restore()}
    else{const e=ENNEMIS[k],[im,w,hh]=PLANCHES[e.planche],v=sauve.creatures.includes(k);if(im.complete)g.drawImage(im,(v?5+(Math.floor(t*3)&1):0)*w,e.ligne*hh,w,hh,(130-w)/2,110-hh,w,hh)}}}
