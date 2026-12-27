/* Les écrans hors du jeu : carte du monde, héros et améliorations, galerie. Tout s'affiche dans #panneau. */
const AMELIORATIONS={ // prix en étincelles ; heros : à qui elle sert (absent = toute l'équipe)
 coeur:{nom:'Cœur vaillant',texte:'Un cœur de plus pour toute l’équipe.',prix:90},
 aimant:{nom:'Aimant à étincelles',texte:'Les étincelles proches viennent toutes seules.',prix:60},
 poudre:{nom:'Grande réserve',texte:'7 fusées au lieu de 5, et 5 dès le départ.',prix:50,heros:'artificier'},
 acier:{nom:'Shurikens d’acier',texte:'Ils volent presque deux fois plus loin.',prix:50,heros:'ninja'},
 givre:{nom:'Givre tenace',texte:'La glace dure beaucoup plus longtemps.',prix:50,heros:'neige'},
 racines:{nom:'Racines profondes',texte:'Un pont plus long, qui tient plus longtemps.',prix:60,heros:'gardien'},
 feuillage:{nom:'Grand feuillage',texte:'Il plane plus lentement, donc bien plus loin.',prix:60,heros:'gardien'},
 lueur:{nom:'Lueur du matin',texte:'Les illusions restent visibles bien plus longtemps.',prix:60,heros:'renard'},
 echo:{nom:'Écho lointain',texte:'L’écho porte beaucoup plus loin.',prix:60,heros:'dj'}
};
const amelioree=n=>sauve.ameliorations.includes(n),vieMax=()=>amelioree('coeur')?4:3,fuseesMax=()=>amelioree('poudre')?7:5,fuseesDepart=()=>amelioree('poudre')?5:3;
const FICHES={
 artificier:{dessin:'village',texte:'Le plus explosif de la bande.',pouvoirs:['Coup de bâton','Fusée qui fait éclater les murs fissurés','Saut-fusée : un très haut 2ᵉ saut']},
 ninja:{dessin:'confiseries',rumeur:'Quelqu’un renifle, au royaume des confiseries…',texte:'Petit, rapide, un peu croustillant.',pouvoirs:['Grimpe aux murs','Passe dans les petits trous','Shurikens et double saut']},
 neige:{dessin:'cavernes',rumeur:'Une silhouette, au cœur d’un cristal des cavernes…',texte:'Lent, costaud, et glacial.',pouvoirs:['Souffle qui gèle l’eau, les cascades et les créatures','Gros coup de poing','2ᵉ saut : retombe de tout son poids']},
 gardien:{rumeur:'Un grondement, au fond de la forêt enchantée…',texte:'L’ancien boss, devenu un ami.',pouvoirs:['Coup de feuilles qui porte loin','Pont de racines : une marche, ou un passage au-dessus du vide','2ᵉ saut : plane tant que tu gardes Sauter appuyé','Réveille les graines endormies des autres royaumes']},
 renard:FICHE_RENARD,
 dj:FICHE_DJ
};
const NOMS_CREATURES={flamme:'Flammèche',scarabee:'Scarabée à clé',fusee:'Fusée voyageuse',automate:'Automate à ressort',bombe:'Bombe bouquet',lave:'Golem de lave',bonbon:'Bonbon filou',macaron:'Macaron volant',guimauve:'Guimauve',chauve:'Chauve-souris de cristal',crabe:'Crabe de glace',golem:'Golem de neige',ronce:'Ronce grincheuse',papillon:'Papillon de lune',champignon:'Champignon marcheur',herisson:'Hérisson feuillu',mouton:'Mouton-nuage',luciole:'Luciole-lanterne',fantome:'Petit fantôme',ombre:'Petit cauchemar',fennec:'Fennec des sables',gecko:'Gecko turquoise',epineux:'Hérisson-cactus',solaire:'Scarabée solaire',picoti:'Picoti',tambourine:'Tambourine',vinylou:'Vinylou',diapason:'Diapason'};
// place de chaque royaume sur images/carte.webp, en % : le point doré, puis le centre et la taille de l'île à recolorer
const LIEUX={village:{court:'Étincelles',point:[24.5,52.8],ile:[19,34,24,42]},confiseries:{court:'Confiseries',point:[50.5,25.3],ile:[51.5,19,21,30]},cavernes:{court:'Cavernes',point:[85.9,35.7],ile:[86,36,19,42]},foret:{court:'Forêt',point:[59.4,76.2],ile:[58.5,70,27,36]},
 songes:{court:'Songes',point:[87.4,83.5],image:'songes_ile'},
 sables:{court:'Sables fleuris',point:[10.7,82],image:'sables_ile'},
 melodies:{court:'Mélodies',point:[40,56],image:'melodies_ile'}}; // image : île à part, posée sur la carte quand le royaume s'ouvre (place dans style.css)
const restaure=id=>sauve.niveaux[id]?.restauration||0;
const ouvert=(id,i=ORDRE.indexOf(id))=>i==0||!!sauve.niveaux[id]||!!sauve.niveaux[ORDRE[i-1]]?.fini;
const creaturesDe=id=>[...new Set(NIVEAUX[id].ennemis.map(e=>e[0]))];
// anciennes sauvegardes : on retrouve la bourse et les créatures des niveaux déjà finis
if(!Array.isArray(sauve.ameliorations))sauve.ameliorations=[];
if(!Number.isFinite(sauve.bourse))sauve.bourse=ORDRE.reduce((s,id)=>s+(sauve.niveaux[id]?.meilleur||0),0);
if(!Array.isArray(sauve.creatures))sauve.creatures=ORDRE.filter(id=>sauve.niveaux[id]?.fini).flatMap(creaturesDe);
function rencontre(k){if(!sauve.creatures.includes(k)){sauve.creatures.push(k);enregistre()}}
function manque(id){const d=sauve.niveaux[id]?.reste;if(!d)return'';const loin=(d.pour||[]).filter(q=>!EQUIPE.includes(q)).length,l=[[d.secrets-loin,'secret'],[d.etincelles,'étincelle'],[d.creatures,'créature']].filter(x=>x[0]>0).map(([n,m])=>`${n} ${m}${n>1?'s':''}`);if(d.couleurs)l.push('des couleurs');const plus=loin?(loin>1?loin+' secrets attendent':'Un secret attend')+' un futur héros.':'';return l.length?'Il manque : '+l.join(', ')+(plus?'. '+plus:''):plus?'Bravo ! '+plus:''}
const graineDort=id=>sauve.gardien&&NIVEAUX[id].secrets.some(s=>s[4]=='graine')&&!sauve.graines.includes(id);
const RECOMPENSE=100,ETOILE='<svg class="etoile" viewBox="0 0 11 11" shape-rendering="crispEdges"><path fill="#2b101c" d="M4 0h3v2h1v1h3v3h-1v1h-1v1h1v3H7v-1H4v1H1V8h1V7H1V6H0V3h3V2h1z"/><path fill="#ffe14a" d="M5 1h1v2h1v1h3v1H9v1H8v2h1v2H8V9H7V8H4v1H3v1H2V8h1V6H2V5H1V4h3V3h1z"/></svg>';
// la montagne derrière les Confiseries : chaque royaume lui rend une couleur (images/montagne.png, 7 cases l'une sous l'autre ; le masque de style.css : ce qui passe devant elle)
const montagne=()=>{const t=ORDRE.reduce((t,id)=>t+restaure(id),0)/ORDRE.length/100,c=(n,o,g='')=>`<b class="${g}" style="background-position:0 ${n*100/6}%;opacity:${o}"></b>`;return`<div class="montagne"><div style="--souffle:${t}">${c(0,1,'terne')}${c(0,Math.max(restaure('village')/100,t*.35))}${c(1,t)}${ORDRE.slice(0,5).map((id,i)=>c(i+2,restaure(id)/100*.92)).join('')}</div></div>`};
let carteEntiere=false; // sur téléphone, la carte dépasse de l'écran : on peut la réduire pour tout voir
const PAGES={
 carte:{titre:'Le monde',html:()=>`<div class="defile${carteEntiere?' entiere':''}"><div id="carte"><i class="grise"></i><i style="opacity:${ORDRE.reduce((t,id)=>t+restaure(id),0)/ORDRE.length/100*.35}"></i>${ORDRE.filter(id=>LIEUX[id].ile).map(id=>{const[x,y,a,b]=LIEUX[id].ile,m=`radial-gradient(ellipse ${a}% ${b}% at ${x}% ${y}%,#000 62%,transparent)`;return`<i style="opacity:${restaure(id)/100};-webkit-mask-image:${m};mask-image:${m}"></i>`}).join('')}${montagne()}${ORDRE.filter(id=>LIEUX[id].image&&ouvert(id)).map(id=>{const s=`<img src="images/${LIEUX[id].image}.png" alt=""`;return`<div class="ile ${id}${restaure(id)?'':' neuve'}">${s}>${s} style="opacity:${restaure(id)/100}"></div>`}).join('')}
   ${ORDRE.map((id,i)=>{const[x,y]=LIEUX[id].point,o=ouvert(id),p=restaure(id);return`<button class="lieu${o&&!p?' nouveau':p>=100?' parfait':''}${id==aFaire()?' ici':''}" data-bulle="${id=='village'?'Touche ici pour commencer ton aventure\u00a0!':'Touche ici !'}" data-niveau="${id}" ${o?'':'disabled'} style="left:${x}%;top:${y}%" aria-label="${NIVEAUX[id].nom}"><b>${i+1}</b>${p>=100?ETOILE:''}<span>${LIEUX[id].court}<small>${!o?'Fermé':p?p+' %':'À explorer'}</small></span></button>`}).join('')}${sauve.gardien?`<button class="lieu" id="ile" data-niveau="refuge" style="left:30.5%;top:81%"><img src="images/refuge_ile.png" alt=""><span>Le refuge<small>${habitants().length} habitant${habitants().length>1?'s':''}</small></span></button>`:''}</div></div>
   ${aFaire()?`<button id="explorer" data-va="${aFaire()}">Explorer ${NIVEAUX[aFaire()].nom.replace(/^L/,'l')}</button>`:''}<button id="zoom" hidden></button><ul id="infos">${sauve.gardien?'<li><b>Le refuge des lumières</b> Les créatures libérées y vivent. <button data-niveau="refuge">Y aller</button></li>':''}${ORDRE.filter(id=>ouvert(id)).map(id=>`<li><b>${NIVEAUX[id].nom}</b> ${NIVEAUX[id].niveaux?`${niveauxDe(id).filter(k=>sauve.niveaux[k]?.fini).length} / ${niveauxDe(id).length} niveaux. <button data-royaume="${id}">Voir les niveaux</button> `:''}${!restaure(id)?'':restaure(id)>=100?'Entièrement restauré ! Étoile dorée gagnée.':manque(id)||restaure(id)+' % restauré. Refais-le pour voir ce qu’il manque.'}${graineDort(id)?' Une graine y dort encore : le Gardien peut la réveiller.':''}${id==aFaire()?'':` <button data-va="${id}">Rejouer</button>`}</li>`).join('')}${ORDRE.every(id=>ouvert(id))?'':'<li>Termine un royaume pour ouvrir le suivant.</li>'}${sauve.gardien?'<li><b>Dans la brume</b> Le gardien a vu d’autres royaumes…</li>':''}</ul>`,
  apres(){const d=document.querySelector('.defile'),id=ORDRE.filter(id=>ouvert(id)).at(-1);const vise=()=>d.scrollLeft=LIEUX[id].point[0]/100*d.scrollWidth-d.clientWidth/2;vise();
   const z=$('zoom'),nom=()=>z.textContent=carteEntiere?'Agrandir la carte':'Voir toutes les îles';nom();z.hidden=!carteEntiere&&d.scrollWidth<=d.clientWidth+4;z.onclick=()=>{carteEntiere=!carteEntiere;d.classList.toggle('entiere',carteEntiere);nom();vise()};fete(d)}},
 royaume:{get titre(){return NIVEAUX[royaumeVu].nom},html:()=>{const l=niveauxDe(royaumeVu),p=restaure(royaumeVu),r=ORDRE.indexOf(royaumeVu)+1,prochain=l.find(k=>niveauOuvert(k)&&!sauve.niveaux[k]?.fini);return`<div class="royaume"><div class="tout">${LIEUX[royaumeVu].image?`<img src="images/${LIEUX[royaumeVu].image}.png" alt="">`:(([x,y,a])=>`<div class="coin" style="background-size:${100/(a*2/100)}%;background-position:${clamp((x-a)/(100-a*2),0,1)*100}% ${clamp((y-a)/(100-a*2),0,1)*100}%"></div>`)(LIEUX[royaumeVu].ile)}<div><p>Royaume restauré à <b>${p} %</b></p><i><b style="width:${p}%"></b></i></div></div><ol>${l.map((k,i)=>{const o=niveauOuvert(k),q=restaure(k),f=sauve.niveaux[k]?.fini;return`<li class="${o?'':'ferme'}${k==prochain?' prochain':''}"><b>${r}-${i+1}</b><div><h3>${o?NIVEAUX[k].nom:'???'}</h3><p>${!o?'Termine le niveau précédent.':!f?'À explorer':q>=100?'Entièrement restauré !':manque(k)||q+' % restauré'}</p></div>${o?`<em>${f?q+' %':''}${q>=100?ETOILE:''}</em><button data-niveau="${k}">${f?'Rejouer':'Jouer'}</button>`:''}</li>`}).join('')}</ol></div>`}},
 heros:{titre:'Les héros',html:()=>`<div class="cartes">${TOUS.map(q=>{const f=FICHES[q];if(!EQUIPE.includes(q))return`<section class="mystere"><canvas data-heros="${q}" width="150" height="120"></canvas><h3>???</h3><p>${f.rumeur}</p></section>`;return`<section><canvas data-heros="${q}" width="150" height="120"></canvas><h3>${HEROS[q].nom}</h3><p>${f.texte}</p><ul>${f.pouvoirs.map(p=>`<li>${p}</li>`).join('')}</ul>${boutique(q)}</section>`}).join('')}</div><h3>Pour toute l’équipe</h3><div class="cartes deux">${['coeur','aimant'].map(n=>`<section>${achat(n)}</section>`).join('')}</div>`},
 galerie:{titre:'La galerie',html:()=>`<p>Tout est parti de ces dessins faits à la main. Termine un royaume pour découvrir le suivant.</p><p><button data-intro>Revoir l’introduction</button></p><div class="cartes">${TOUS.filter(q=>FICHES[q].dessin).map(q=>{const f=FICHES[q],o=sauve.niveaux[f.dessin]?.fini;return o?`<section class="oeuvre"><img src="images/dessin_${q}.jpg" alt="Dessin original : ${HEROS[q].nom}, par Sandra Brun"><canvas data-heros="${q}" width="150" height="120"></canvas><h3>${HEROS[q].nom}</h3></section>`:`<section class="oeuvre secret"><span>?</span><h3>Termine « ${NIVEAUX[f.dessin].nom} »</h3></section>`}).join('')}</div>
   <h3>Créatures libérées : ${Object.keys(NOMS_CREATURES).filter(k=>sauve.creatures.includes(k)).length} / ${Object.keys(NOMS_CREATURES).length}</h3><p>Touche une créature pour faire connaissance.</p><div class="betes">${Object.entries(NOMS_CREATURES).map(([k,n])=>{const v=sauve.creatures.includes(k);return`<button class="bete${v?'':' inconnue'}" ${v?`data-fiche="${k}"`:'disabled'}><canvas data-bete="${k}" width="130" height="110"></canvas><span>${v?n:'???'}</span></button>`}).join('')}</div><p class="droits">Dessins originaux et personnages © Sandra Brun, tous droits réservés.</p>`}
};
PAGES.nouveau=PAGE_NOUVEAU;
const boutique=q=>Object.keys(AMELIORATIONS).filter(n=>AMELIORATIONS[n].heros==q).map(achat).join('');
function achat(n){const a=AMELIORATIONS[n],ok=amelioree(n);return`<div class="achat"><b>${a.nom}</b><p>${a.texte}</p>${ok?'<em>Débloqué</em>':`<button data-achat="${n}" ${sauve.bourse<a.prix?'disabled':''}>${a.prix} étincelles</button>`}</div>`}
// un royaume à 100 % est fêté une seule fois, à la prochaine visite de la carte
function fete(d){const l=ORDRE.filter(id=>restaure(id)>=100&&!sauve.fetes.includes(id));if(!l.length)return;
  sauve.fetes.push(...l);sauve.bourse+=RECOMPENSE*l.length;enregistre();$('bourse').textContent=sauve.bourse;d.scrollLeft=LIEUX[l[0]].point[0]/100*d.scrollWidth-d.clientWidth/2;
  for(const id of l){const[x,y]=LIEUX[id].point;document.querySelector(`[data-niveau=${id}]`).classList.add('fete');$('carte').insertAdjacentHTML('beforeend',`<div class="bouquet" style="left:${x}%;top:${y}%">${Array.from({length:16},(_,i)=>`<i style="--a:${i*22.5}deg;--c:${['#facc32','#ff5a8a','#4fe0c0','#fff4dc'][i%4]};--r:${i%2?70:105}px"></i>`).join('')}</div>`)}
  $('infos').insertAdjacentHTML('beforebegin',`<p class="bravo" role="status">${l.map(id=>NIVEAUX[id].nom).join(', ')} : 100 % restauré ! +${RECOMPENSE*l.length} étincelles</p>`);
  [523,659,784,1046,1318,1568].forEach((f,i)=>bip(f,f,.3,'triangle',.09,i*.11))}
let bete=null,royaumeVu='melodies',page=null,retour=()=>{};
function ouvre(p,versOu){if(versOu)retour=versOu;page=p;const P=PAGES[p];$('panneau').hidden=false;$('ecran').hidden=true;$('bourse').textContent=sauve.bourse;$('contenu').innerHTML=P.html();$('ptitre').textContent=P.titre;$('contenu').scrollTop=0;P.apres?.()}
function fermePanneau(){page=null;$('panneau').hidden=true}
$('contenu').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(clicBerto(b))return;
  if('suite'in b.dataset){$('retour').click();return}
  const roy=b.dataset.royaume||NIVEAUX[b.dataset.niveau]?.niveaux&&sauve.niveaux[b.dataset.niveau]&&b.dataset.niveau;if(roy){royaumeVu=roy;ouvre('royaume');return}
  if(b.dataset.niveau){const id=b.dataset.niveau;fermePanneau();demarre(id);return}
  if(b.dataset.va){fermePanneau();demarre(b.dataset.va);return}
  if('intro'in b.dataset){introduction();return}
  if(b.dataset.fiche){bete=b.dataset.fiche;quitteFiche=null;hautGalerie=$('contenu').scrollTop;ouvre('fiche');return}
  const n=b.dataset.achat;if(n&&!amelioree(n)&&sauve.bourse>=AMELIORATIONS[n].prix){sauve.bourse-=AMELIORATIONS[n].prix;sauve.ameliorations.push(n);enregistre();[523,659,784,1046].forEach((f,i)=>bip(f,f,.14,'square',.05,i*.08));const y=$('contenu').scrollTop;ouvre(page);$('contenu').scrollTop=y}};
let hautGalerie=0,quitteFiche=null; // quitteFiche : où revenir si la fiche n'a pas été ouverte depuis la galerie
$('retour').onclick=()=>{if(page=='fiche'&&quitteFiche){fermePanneau();quitteFiche();return}if(page=='royaume'){ouvre('carte');return}if(page=='fiche'){ouvre('galerie');$('contenu').scrollTop=hautGalerie;return}fermePanneau();retour()};
function animePanneau(){if(!page||page=='carte'||page=='royaume')return; // héros et créatures bougent dans leurs cadres
  for(const c of document.querySelectorAll('#contenu canvas')){const g=c.getContext('2d'),q=c.dataset.heros,k=c.dataset.bete;g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;const t=performance.now()/1000;
    if(c.dataset.berto)animePortrait(c,g,t);else if(q){const d=HEROS[q],A=d.anims.idle;g.save();g.translate(75,116);if(q=='ninja')g.scale(1.3,1.3);dessineHeros(g,d,A[Math.floor(t*5)%A.length]);g.restore()}
    else{const e=ENNEMIS[k],[im,w,hh,,bas]=PLANCHES[e.planche],v=sauve.creatures.includes(k),mal=c.dataset.forme;if(im.complete)g.drawImage(im,(mal?Math.floor(t*5)&3:v?5+(Math.floor(t*3)&1):0)*w,(e.ligne+(mal?bas:0))*hh,w,hh,(130-w)/2,110-hh,w,hh)}}}
