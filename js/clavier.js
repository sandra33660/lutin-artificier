/* Clavier -> actions. e.code désigne la position de la touche : ça marche en AZERTY comme en QWERTY. */
const TOUCHES={ArrowLeft:'gauche',KeyA:'gauche',ArrowRight:'droite',KeyD:'droite',Space:'sauter',ArrowUp:'sauter',KeyW:'sauter',KeyX:'attaquer',KeyJ:'attaquer',KeyC:'pouvoir',KeyK:'pouvoir',KeyE:'changer',ShiftLeft:'suivant',ShiftRight:'suivant'};
addEventListener('keydown',e=>{if(etat!='jeu'||!TOUCHES[e.code])return;e.preventDefault();if(!e.repeat)Actions.appuie('clavier:'+e.code,TOUCHES[e.code])});
addEventListener('keyup',e=>{if(TOUCHES[e.code])Actions.relache('clavier:'+e.code,TOUCHES[e.code])});
addEventListener('blur',()=>Actions.relacheTout());
