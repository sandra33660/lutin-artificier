/* Sauvegarde locale, sur l'appareil. Si le navigateur la refuse, le jeu marche quand même. */
const CLE='lutin-artificier';
const VIDE={v:1,son:true,musique:true,partie:null,niveaux:{},gardien:false}; // partie : reprise au drapeau ; niveaux : meilleurs résultats
let sauve={...VIDE};
try{const d=JSON.parse(localStorage.getItem(CLE));if(d&&d.v===1)sauve={...VIDE,...d}}catch{}
for(const k of['dialogues','graines','fetes','refuge','feteRefuge','heros'])if(!Array.isArray(sauve[k]))sauve[k]=[]; // conversations déjà jouées ; royaumes dont la graine est réveillée ; royaumes fêtés à 100 % ; créatures déjà installées au refuge ; royaumes déjà fêtés là-bas ; héros rencontrés
function enregistre(){try{localStorage.setItem(CLE,JSON.stringify(sauve))}catch{}}
