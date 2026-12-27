/* Garder sa partie.
   - elle s'enregistre aussi en cours de route et quand on quitte la page (on repart du dernier drapeau, sans perdre ce qu'on a ramassé) ;
   - la page « Ma partie » donne un code à copier, pour la reprendre sur un autre appareil ou à une autre adresse.
   Le code est la sauvegarde elle-même, compressée : rien ne part sur Internet. « BLOOM1. » compressé, « BLOOM0. » pour les vieux navigateurs. */
function gardePartie(){
  if(!['jeu','pause','choix'].includes(etat)||!N||N.ecole||N.paisible||finT||!h||h.mort||changeeAilleurs())return;
  if(cp==N.depart&&(!(pris.length||sauves.length)||sauve.partie&&sauve.partie.id!=N.id))return; // à peine commencé : on n'écrase pas une autre partie en cours
  sauvePartie()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)gardePartie()});
addEventListener('pagehide',gardePartie);
setInterval(()=>{if(etat=='jeu'&&!document.hidden)gardePartie()},8000);

const enTexte=o=>{let s='';for(const x of o)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const enOctets=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const passe=async(o,flux)=>new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(flux)).arrayBuffer());
async function codePartie(){const o=new TextEncoder().encode(JSON.stringify(sauve));try{return'BLOOM1.'+enTexte(await passe(o,new CompressionStream('deflate-raw')))}catch{return'BLOOM0.'+enTexte(o)}}
// un code vient de l'extérieur : on n'accepte que des nombres et des mots simples, jamais de quoi écrire dans la page
const sain=(v,n=0)=>v===null||typeof v=='boolean'||Number.isFinite(v)||typeof v=='string'&&!/[<>"'&`]/.test(v)||n<8&&typeof v=='object'&&Object.entries(v).every(([k,x])=>k!='__proto__'&&!/[<>"'&`]/.test(k)&&sain(x,n+1));
async function litCode(texte){const m=/BLOOM([01])\.([\w-]+)/.exec(texte.replace(/\s+/g,''));if(!m||m[2].length>60000)return null;
  try{let o=enOctets(m[2]);if(m[1]=='1')o=await passe(o,new DecompressionStream('deflate-raw'));const d=JSON.parse(new TextDecoder().decode(o));
    return d&&d.v===1&&d.niveaux&&typeof d.niveaux=='object'&&!Array.isArray(d.niveaux)&&sain(d)?d:null}catch{return null}}
const resumePartie=d=>{const n=ORDRE.filter(id=>d.niveaux[id]?.fini).length;return`${n} royaume${n>1?'s':''} terminé${n>1?'s':''} sur ${ORDRE.length}, ${+d.bourse||0} étincelles`};
let codeLu=null;
PAGES.partie={titre:'Ma partie',html:()=>`<div class="partie"><p>Ta partie s’enregistre toute seule sur cet appareil. Avec un code, tu peux aussi la reprendre ailleurs, ou la retrouver si elle s’efface.</p>
  <section><h3>Emporter ma partie</h3><p>${resumePartie(sauve)}</p><textarea id="moncode" readonly rows="3" aria-label="Mon code"></textarea><button id="copie">Copier mon code</button><p id="copiedit" role="status">Garde-le dans tes notes, ou envoie-le-toi en message.</p></section>
  <section><h3>Reprendre une partie</h3><textarea id="soncode" rows="3" aria-label="Code à coller" placeholder="Colle ton code ici" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><button id="reprend">Reprendre cette partie</button><p id="reprenddit" role="status"></p></section><section id="installe" hidden></section></div>`,
 async apres(){codeLu=null;majInstalle();const c=$('moncode');$('soncode').oninput=()=>{codeLu=null;$('reprend').textContent='Reprendre cette partie';$('reprenddit').textContent=''};c.onfocus=()=>c.select();
  $('copie').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(c.value);ok=true}catch{c.focus();c.select();c.setSelectionRange(0,c.value.length);try{ok=document.execCommand('copy')}catch{}}$('copiedit').textContent=ok?'Copié ! Garde-le dans tes notes, ou envoie-le-toi en message.':'Appuie longuement sur le code, puis choisis « Copier ».'};
  $('reprend').onclick=async()=>{const dit=t=>$('reprenddit').textContent=t;
   if(!codeLu){const d=await litCode($('soncode').value);if(!d){dit('Ce code n’est pas complet. Copie-le en entier, puis recolle-le ici.');return}codeLu=d;dit(`Partie trouvée : ${resumePartie(d)}. Elle remplacera celle de cet appareil.`);$('reprend').textContent='Oui, remplacer';return}
   const neuf=JSON.stringify(codeLu);try{localStorage.setItem(CLE,neuf)}catch{}
   let garde=false;try{garde=localStorage.getItem(CLE)==neuf}catch{}
   if(garde){etat='titre';location.reload()}else dit('Cet appareil refuse d’enregistrer. Ouvre le jeu dans un autre navigateur, hors navigation privée.')};
  c.value=await codePartie()}};
