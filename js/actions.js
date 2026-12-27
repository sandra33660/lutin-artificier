/* Actions du joueur, sans savoir d'où elles viennent.
   Chaque appareil (clavier.js, tactile.js, plus tard manette.js) appelle seulement :
     Actions.appuie(source, action)   Actions.relache(source, action)   Actions.relacheTout(source)
   Le moteur ne lit que Actions.tenue(action) et ne connaît ni touches ni boutons. */
const Actions={
 NOMS:['gauche','droite','sauter','attaquer','pouvoir','changer','suivant'],
 sources:{}, // source -> actions tenues
 tenue(a){return Object.values(this.sources).some(s=>s.has(a))},
 appuie(source,a){if(etat!='jeu'||!this.NOMS.includes(a))return;
  const s=this.sources[source]??=new Set;if(s.has(a))return;const deja=this.tenue(a);s.add(a);
  if(!deja)this.debut[a]?.()},
 relache(source,a){this.sources[source]?.delete(a)},
 relacheTout(source){if(source)this.sources[source]?.clear();else this.sources={}},
 debut:{sauter(){h.buf=.13},attaquer(){frappe()},pouvoir(){tire()},changer(){ouvreChoix()},suivant(){changeHeros()}} // au moment de l'appui
};
