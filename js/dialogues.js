/* Les petites conversations entre héros. Elles n'arrêtent pas le jeu, et chacune n'est jouée qu'une fois.
   x : colonne où elle commence     dit : [héros, phrase], ... Tous ceux qui parlent doivent être dans l'équipe.
   sans : seulement tant que ce héros n'est pas encore là */
const DIALOGUES={
 'refuge-arrivee':{id:'refuge',x:66,dit:[['gardien','Voici le refuge. Toutes les créatures libérées peuvent s’y reposer.'],['artificier','Je peux tirer un feu d’artifice de bienvenue ?'],['neige','Chut ! Il y en a qui dorment.'],['ninja','Dis-leur que je ne suis pas un goûter.']]},
 'village-seul':{id:'village',x:6,sans:'ninja',dit:[['artificier','Toutes ces lanternes éteintes… Allez, Bloom. Une étincelle après l’autre !']]},
 'confiseries-seul':{id:'confiseries',x:26,sans:'ninja',dit:[['artificier','Chut… On dirait que quelqu’un renifle, un peu plus loin.']]},
 'village-lanternes':{id:'village',x:28,dit:[['artificier','Regardez ces lanternes éteintes ! Une petite explosion, et…'],['neige','Bloom, tu vas encore tout faire sauter.'],['artificier','…et tout se rallume. C’est pareil !']]},
 'village-graine':{id:'village',x:79,dit:[['gardien','Chut… Une graine dort, juste là.'],['artificier','Je la réveille à la fusée ?'],['gardien','Surtout pas. Mes racines sauront lui parler.']]},
 'confiseries-maison':{id:'confiseries',x:10,dit:[['ninja','Ah, ça sent la maison !'],['neige','Ça sent surtout le sucre brûlé.'],['artificier','Ce n’était pas moi. Pas cette fois.']]},
 'confiseries-graine':{id:'confiseries',x:151,dit:[['gardien','Cette graine-là rêve de caramel.'],['ninja','Comme je la comprends.']]},
 'cavernes-froid':{id:'cavernes',x:9,dit:[['neige','Enfin un endroit à la bonne température.'],['ninja','Je ne sens plus mes pépites.'],['artificier','J’ai une fusée chauffante, si tu veux !'],['ninja','Sans façon.']]},
 'cavernes-graine':{id:'cavernes',x:151,dit:[['gardien','Même sous la pierre, une graine attend.'],['neige','Elle a bien choisi. Ici, personne ne la dérange.']]},
 'foret-silence':{id:'foret',x:19,dit:[['artificier','Elle est immense, cette forêt !'],['ninja','Et très silencieuse.'],['neige','Trop silencieuse.']]},
 'foret-equipe':{id:'foret',x:5,dit:[['ninja','On peut avancer ? Je vais finir par ramollir ici !'],['neige','Arrête de te plaindre, moi je fonds depuis trois royaumes.'],['artificier','Quelqu’un veut voir ma nouvelle fusée ?'],['gardien','… Je sens que je vais le regretter.']]}
};
const VOIX={artificier:520,ninja:760,neige:240,gardien:170};
let parle=null; // conversation en cours : lignes, numéro, temps restant
const dureeLigne=t=>1.6+t.length*.045;
function pasDialogues(dt){
  if(etat!='jeu'||finT||h.mort)return;
  if(parle){if(enCombat()){parle=null;return}parle.t-=dt;if(parle.t<=0){parle.i++;if(parle.i>=parle.dit.length)parle=null;else voix()}return}
  if(annonceT>0||lecon||prison&&Math.abs(h.x-prison.x)<500||boss&&boss.etat!='dort'&&Math.abs(h.x-boss.x)<600)return;
  const x=h.x/T;for(const k in DIALOGUES){const d=DIALOGUES[k];if(d.id==N.id&&x>=d.x&&x<d.x+14&&!(k.endsWith('graine')&&sauve.graines.includes(royaumeDe(N.id)))&&!sauve.dialogues.includes(k)&&!EQUIPE.includes(d.sans)&&!(N.paisible&&manche)&&d.dit.every(([q])=>q=='berto'||EQUIPE.includes(q))){sauve.dialogues.push(k);enregistre();parle={dit:d.dit,i:0,t:0};voix();return}}}
function voix(){const[q,t]=parle.dit[parle.i];parle.t=dureeLigne(t);for(let i=0;i<4;i++)bip(VOIX[q]*(1+(i%2)*.18),VOIX[q]*(1.1-(i%3)*.1),.07,'triangle',.05,i*.09)}
// un appui sur l'écran, un clic ou Entrée : la réplique suivante tout de suite
const gardienParle=()=>boss?.etat=='ami'&&boss.mots&&boss.mot<boss.mots.length&&Math.abs(h.x-boss.x)<420;
function passeReplique(){if(etat!='jeu'||finT)return false;if(parle){parle.t=0;return true}if(gardienParle()){boss.motT=9;return true}return false}
$('g').addEventListener('pointerdown',e=>{if(passeReplique())e.stopImmediatePropagation()});
addEventListener('keydown',e=>{if(e.code=='Enter'&&!e.repeat&&!page&&passeReplique())e.preventDefault()});
// en bas à droite de la bulle : la petite flèche qui dit qu'on peut passer
function dessineSuite(x,y){const t=document.body.classList.contains('touch')?'Touche pour passer':'Entrée pour passer',d=calme?0:Math.floor(temps*2.5)%2*4;X.font='21px VT323,monospace';X.textAlign='right';X.fillStyle='#b9b2e6';X.fillText(t,x-34,y);X.fillStyle='#facc32';for(let i=0;i<4;i++)X.fillRect(x-24+i*3+d,y-14+i*3,3,14-i*6>0?14-i*6:2)}
function dessineDialogue(){if(!parle||etat!='jeu')return;const[q,t]=parle.dit[parle.i],l=Math.min(grand&&VW>900&&parle.dit.some(([q])=>GRANDS[q])?470:620,VW-24),cote=grand&&VW>900&&grand.k&&parle.dit.some(([q])=>GRANDS[q])?grand.x>cam.x+VW/2?0:1:.5,x=Math.round(cote==.5?(VW-l)/2:cote?VW-l-12:12),y=hautUtile();
  X.font='28px VT323,monospace';const m=lignes(t,l-140),hh=Math.max(112,m.length*30+56)+20;
  X.fillStyle='#fff4dc';X.fillRect(x-3,y-3,l+6,hh+6);X.fillStyle='#2b2650';X.fillRect(x,y,l,hh);
  if(q=='berto')dessinePoseBerto(X,Math.floor(temps*3)&1?3:0,x+58,y+104,1,1.05);else if(q=='dino'){X.save();X.beginPath();X.rect(x,y,112,hh);X.clip();dessinePoseDino(X,Math.floor(temps*3)&3,x+44,y+186,1,1,.95);X.restore()}else if(q=='golem'){X.save();X.beginPath();X.rect(x,y,112,hh);X.clip();dessinePoseGolem(X,24+(Math.floor(rythme/2)&1),x+22,y+188,1,1,1.1);X.restore()}else if(GRANDS[q])portraitGrand(q,x,y,hh);else if(q=='gardien')obj('visage2',x+58,y+104);else{const d=HEROS[q],k=q=='ninja'?1.6:1.05;X.save();X.beginPath();X.rect(x,y,112,hh);X.clip();X.translate(x+58,y+104);X.scale(k,k);dessineHeros(X,d,d.anims.idle[Math.floor(temps*5)%d.anims.idle.length]);X.restore()}
  X.textAlign='left';X.fillStyle='#facc32';X.fillText({berto:'Berto',dino:'Dino Cactus',golem:'Golem des Résonances'}[q]||GRANDS[q]?.court||HEROS[q].nom,x+118,y+30);X.fillStyle='#fff4dc';m.forEach((s,i)=>X.fillText(s,x+118,y+62+i*30));dessineSuite(x+l,y+hh-10)}
