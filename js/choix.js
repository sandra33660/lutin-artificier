/* La grille des héros : un appui sur les doubles flèches l'ouvre, le jeu attend, on touche le héros voulu.
   Tout vient de EQUIPE : un nouveau héros y apparaît tout seul. */
const EN_BREF={artificier:'Explosions, saut-fusée',ninja:'Petits trous, escalade',neige:'Gel, saut lourd',gardien:'Racines, vol plané',renard:'Révèle les illusions',dj:'Réveille par l’écho'};
const peutChanger=()=>!(scene||N.ecole||h.change>0||h.mort||h.mal>0||finT||h.mortier);
function tientIci(q){const d=HEROS[q];if(q==h.qui)return true;for(const o of[-d.l+1,d.l-1])for(let y=4;y<d.h;y+=20)if(solide(h.x+o,h.y-y)||solide(h.x+o,h.y-d.h+1))return false;return true}
function prendHeros(q){if(q==h.qui||!equipeIci().includes(q)||!tientIci(q))return false;
  h.qui=q;h.def=HEROS[q];h.change=.25;if(!sansRisque())sauve.qui=q;h.att=h.accroche=h.pose=0;h.pilon=false;pouf(h.x,h.y-10,14,'#fff4dc');bip(400,800,.1);bip(600,1200,.1,'square',.05,.07);return true}
function changeHeros(){if(!peutChanger())return; // au clavier, Maj passe directement au suivant qui a la place de tenir ici
  const E=equipeIci(),i=E.indexOf(h.qui),q=E.map((_,k)=>E[(i+k+1)%E.length]).find(q=>q!=h.qui&&tientIci(q));if(!q||!prendHeros(q))bip(140,90,.12)}
let ouvertA=0;
function ouvreChoix(){if(etat!='jeu'||EQUIPE.length<2||!peutChanger())return;
  Actions.relacheTout();etat='choix';ouvertA=performance.now();$('equipe').innerHTML=equipeIci().map((q,i)=>`<button data-qui="${q}" class="${q==h.qui?'actif':''}" ${tientIci(q)?'':'disabled'}><canvas data-heros="${q}" width="150" height="120"></canvas><b>${HEROS[q].nom}</b><small>${tientIci(q)?q==h.qui?'En jeu':EN_BREF[q]||FICHES[q].pouvoirs[0]:'Trop grand pour ici'}</small></button>`).join('');
  $('choix').hidden=false;bip(500,700,.08,'triangle',.06);if(!document.body.classList.contains('touch'))$('equipe').querySelector('.actif').focus()}
function fermeChoix(q){if(etat!='choix')return;$('choix').hidden=true;etat='jeu';der=performance.now();document.activeElement?.blur();if(q)prendHeros(q)}
$('choix').onclick=e=>{if(e.detail&&performance.now()-ouvertA<200)return;const b=e.target.closest('[data-qui]');if(b)fermeChoix(b.dataset.qui);else if(e.target.id=='choix'||e.target.closest('#annule'))fermeChoix()};
addEventListener('keydown',e=>{if(etat!='choix'||performance.now()-ouvertA<60)return;const l=[...$('equipe').children],i=l.indexOf(document.activeElement),n=+(e.code.match(/^(?:Digit|Numpad)(\d)$/)||[])[1];
  if(e.code=='Escape'||e.code=='KeyE'){e.preventDefault();e.stopImmediatePropagation();fermeChoix()}
  else if(n&&l[n-1]&&!l[n-1].disabled){e.preventDefault();fermeChoix(l[n-1].dataset.qui)}
  else if(e.code.startsWith('Arrow')){e.preventDefault();const c=getComputedStyle($('equipe')).gridTemplateColumns.split(' ').length,s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-c,ArrowDown:c}[e.code];for(let k=i+s;l[k];k+=s)if(!l[k].disabled){l[k].focus();break}}});
function animeChoix(){for(const c of $('equipe').querySelectorAll('canvas')){const g=c.getContext('2d'),q=c.dataset.heros,d=HEROS[q],A=d.anims.idle;g.clearRect(0,0,150,120);g.imageSmoothingEnabled=false;g.save();g.translate(75,116);if(q=='ninja')g.scale(1.3,1.3);dessineHeros(g,d,A[Math.floor(performance.now()/200)%A.length]);g.restore()}}
