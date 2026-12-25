/* Boutons tactiles -> actions. */
const BOUTONS={bg:'gauche',bd:'droite',bs:'sauter',ba:'attaquer',bf:'pouvoir',bh:'changer'};
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
addEventListener('touchstart',()=>document.body.classList.add('touch'),{once:true,passive:true});
for(const[id,a]of Object.entries(BOUTONS)){const b=$(id),fin=()=>{b.classList.remove('appuye');Actions.relache('tactile',a)};
  b.onpointerdown=e=>{e.preventDefault();b.classList.add('appuye');Actions.appuie('tactile',a)};
  b.onpointerup=b.onpointercancel=b.onpointerleave=fin;b.oncontextmenu=e=>e.preventDefault()}
