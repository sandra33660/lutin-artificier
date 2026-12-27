/* L'équilibre de la difficulté, réglé à un seul endroit.
   TEMPO        vitesse des créatures selon le royaume : douces au début, vives à la fin ; les pièges et les grands gardiens ne changent pas
   EQUILIBRE    par niveau : creatures en moins [rang dans la liste], en plus [genre, colonne], drapeaux ajoutés sur les longs trajets (jamais au milieu d'une course contre la montre)
   coup de pouce : après trois chutesIci de suite depuis le même drapeau, l'équipe encourage : un cœur de plus, puis deux. Cela n'enlève rien au 100 %. */
const TEMPO={village:.82,confiseries:.9,cavernes:.95,foret:1,songes:1.05,sables:1.1,melodies:1.15},tempoIci=()=>TEMPO[royaumeDe(N.id)]||1;
const EQUILIBRE={
 village1:{moins:[1,4,6,8,11,15],drapeaux:[28,76]},village2:{moins:[5,11,13]},village3:{moins:[3,9]},
 confiseries1:{moins:[1,3,6,8,16,18],drapeaux:[17,64,154]},confiseries2:{moins:[6,9]},confiseries3:{drapeaux:[116]},
 cavernes1:{drapeaux:[57,125]},foret1:{moins:[5,8]},foret5:{drapeaux:[19]},
 songes2:{plus:[['mouton',41]]},songes4:{plus:[['mouton',113],['luciole',53],['fantome',143]]},
 sables2:{plus:[['fennec',38],['epineux',31],['fennec',45]]},sables3:{plus:[['fennec',72],['epineux',89],['solaire',150],['fennec',58]]},sables4:{plus:[['fennec',25],['solaire',72]]},
 melodies1:{plus:[['vinylou',85]]},melodies3:{plus:[['picoti',75],['diapason',29],['vinylou',51],['tambourine',82]]},melodies4:{plus:[['picoti',64]]}
};
for(const id in EQUILIBRE){const n=NIVEAUX[id],{moins=[],plus=[],drapeaux=[]}=EQUILIBRE[id];
  n.ennemis=[...n.ennemis.filter((_,i)=>!moins.includes(i)),...plus];n.drapeaux=[...n.drapeaux,...drapeaux].sort((a,b)=>a-b);if(n.decor)n.decor=n.decor.filter(([,x])=>!drapeaux.some(d=>Math.abs(d+.5-x)<2.2))}
let chutesIci={cp:-1,n:0};
const renfort=()=>chutesIci.n>5?2:chutesIci.n>2?1:0;
function compteChute(){if(N.paisible||N.ecole||N.epreuve)return;if(chutesIci.cp!=cp)chutesIci={cp,n:0};chutesIci.n++}
function encourage(){const r=chutesIci.cp==cp&&!N.epreuve?renfort():0;if(!r)return;h.vie+=r;h.inv=2.5;annonce(EQUIPE.length<2?'Courage, tu vas y arriver !':r>1?'Toute l’équipe est avec toi !':'L’équipe t’encourage !',[`${r>1?'Deux cœurs':'Un cœur'} de plus pour ce passage`,'Un indice t’attend dans Pause'])}
