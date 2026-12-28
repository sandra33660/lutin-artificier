/* BLOOM comme une application : icône sur l'écran d'accueil, et jeu disponible sans Internet (sw.js).
   Seulement à sa propre adresse : jamais dans une page qui l'affiche, ni ouvert depuis un fichier, ni dans l'application Android (déjà installée). */
const chezLui=(()=>{try{return !/BloomAndroid/.test(navigator.userAgent)&&top===self&&/^https?:$/.test(location.protocol)}catch{return false}})();
const installee=()=>matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone===true;
const iPhone=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
let invite=null;
if(chezLui&&'serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e;if(page=='partie')majInstalle()});
addEventListener('appinstalled',()=>{invite=null;if(page=='partie')majInstalle()});
function majInstalle(){const s=$('installe');if(!s)return;s.hidden=!chezLui||installee()&&!document.fullscreenElement;if(s.hidden)return;
  s.innerHTML='<h3>BLOOM sur mon écran d’accueil</h3><p>Une icône comme une vraie application, et le jeu marche même sans Internet.</p>'+(invite?'<button id="installer">Installer BLOOM</button>':iPhone()?'<ol><li>Copie d’abord ton code, juste au-dessus : l’icône garde sa propre partie.</li><li>Ouvre cette page dans Safari.</li><li>Touche Partager (le carré avec une flèche), puis « Sur l’écran d’accueil ».</li><li>Ouvre BLOOM avec l’icône, puis colle ton code dans « Ma partie ».</li></ol>':'<p>Ouvre le menu du navigateur (⋮), puis choisis « Installer » ou « Ajouter à l’écran d’accueil ».</p>');
  if(invite)$('installer').onclick=async()=>{const i=invite;invite=null;try{await i.prompt()}catch{}majInstalle()}}
