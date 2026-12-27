/* Les rencontres : un futur héros, sans couleurs, attend dans une prison de cristal. Trois coups la brisent, il retrouve ses couleurs et rejoint l'équipe.
   x : colonne     avant / apres : ce qui se dit     lecons : [phrase, réussie ?], dans l'ordre conseillé     loin : colonne où l'apprentissage s'arrête
   Dans les phrases, {sauter} {attaquer} {pouvoir} {changer} deviennent la touche ou le bouton. */
const RENCONTRES={
 ninja:{id:'confiseries',x:49,ligne:0,l:102,h:102,matiere:'le sucre',teintes:['#ffe3f1','#ff9ccb','#e0609e','#7d2458'],tache:'entaille',loin:72,
  avant:[['artificier','Un biscuit tout gris, coincé dans du sucre ! Tiens bon, j’arrive !']],
  apres:[['ninja','Mes couleurs ! Enfin retrouvées ! Allez, on a un monde à sauver !'],['artificier','Moi, c’est Bloom ! Mais je suis trop grand pour ce petit trou…'],['ninja','Les petits trous, c’est ma spécialité.']],
  lecons:[['En l’air, appuie encore sur {sauter} : double saut',()=>!h.sol&&!h.air],['Appuie sur {pouvoir} : un shuriken',()=>tirs.some(t=>t.k=='shuriken')],['Avance contre le mur et saute : il grimpe',()=>!!h.accroche],['Passe dans le petit trou',()=>h.x>54*T&&h.y>12*T]]},
 neige:{id:'cavernes',x:20,ligne:1,l:138,h:150,matiere:'le cristal',teintes:['#e6faff','#93dcff','#4a9be0','#1d3f86'],tache:'flocon',loin:48,
  avant:[['ninja','Bloom ! Il y a quelqu’un dans ce cristal !'],['artificier','Recule un peu. Je vais taper tout doucement.']],
  apres:[['neige','Merci, Bloom ! J’étais complètement gelé… Et pourtant, j’ai l’habitude !'],['ninja','Et ce lac, tu saurais le traverser ?'],['neige','Un souffle, et on marche dessus.']],
  lecons:[['Face au lac, appuie sur {pouvoir} : l’eau gèle',()=>geles.length>0],['Appuie sur {attaquer} : gros coup de poing',()=>h.att>0],['En l’air, appuie encore sur {sauter} : il retombe de tout son poids',()=>!!h.pilon]]}
};
const POSES=new Image();POSES.src='images/rencontres.png';
let prison=null,scene=null,lecon=null;
function prepareRencontre(){scene=lecon=prison=null;for(const q in RENCONTRES){const r=RENCONTRES[q];if(r.id==N.id&&!EQUIPE.includes(q))prison={q,r,x:r.x*T+24,y:solEn(r.x)*T,coups:0,choc:0,vu:false}}}
const limite=L=>prison?.r.doux?prison.r.mur*T-L:prison?prison.x-prison.r.l/2-L+6:Infinity; // on ne passe pas son chemin : il faut d'abord le libérer
function pasRencontre(dt){
  if(prison){prison.choc=Math.max(0,prison.choc-dt);if(!prison.vu&&Math.abs(h.x-prison.x)<(prison.r.vue||330)&&h.sol&&!h.mort&&annonceT<=0){prison.vu=true;parle={dit:prison.r.avant,i:0,t:0};voix()}}
  if(lecon){const r=lecon.r;if(h.x>r.loin*T){lecon=null;return}
    if(lecon.fini){lecon.fini-=dt;if(lecon.fini<=0)lecon=null;return}
    if(h.qui==lecon.q&&!h.mort)r.lecons.forEach(([,ok],i)=>{if(!lecon.faits.includes(i)&&ok()){lecon.faits.push(i);bip(660,990,.14,'triangle',.08)}});
    if(lecon.faits.length==r.lecons.length){lecon.fini=2.2;[523,659,784].forEach((f,i)=>bip(f,f,.15,'triangle',.07,i*.09))}}}
/* un coup ou un tir touche la prison ? */
function touchePrison(x,y){const p=prison;if(!p||p.r.doux||p.coups>=3||Math.abs(x-p.x)>p.r.l/2+18||y>p.y+10||y<p.y-p.r.h-20)return false;
  p.coups++;p.choc=.3;p.vu=true;secoue=calme?0:4;bruit(.15,.14,3000);bip(700+p.coups*220,1500,.16,'triangle',.08);
  for(let i=0;i<12;i++)parts.push({x:p.x+rnd(-40,40),y:p.y-rnd(20,p.r.h*.8),vx:rnd(-160,160),vy:rnd(-220,-20),t:rnd(.3,.7),T:.7,c:p.r.teintes[i%3],s:6,g:700,f:1});
  if(p.coups==3)libereHeros();return true}
const frappePrison=(p,a)=>{if(prison?.r.doux)return false;const dx=prison?(prison.x-p.x)*p.d:-1;return dx>0&&dx<a.portee+prison.r.l/2-20&&touchePrison(prison.x,p.y-20)};
function libereHeros(){const p=prison;scene={t:0,p,dit:false};parle=null;tirs=[];h.att=h.tir=h.pose=h.vx=0;h.pilon=h.plane=false;h.accroche=0;h.d=Math.sign(p.x-h.x)||1;
  rejoint(p.q);if(!sauve.heros.includes(p.q))sauve.heros.push(p.q);enregistre();
  if(p.r.doux){paillettes(p.x,p.y-250,40,110);[523,659,784,988].forEach((f,i)=>bip(f,f,.6,'sine',.08,i*.16));return}
  bruit(.5,.2,2500);[784,988,1175,1568].forEach((f,i)=>bip(f,f*1.01,.35,'triangle',.07,.1+i*.12));
  for(let i=0;i<46;i++)parts.push({x:p.x+rnd(-p.r.l/2,p.r.l/2),y:p.y-rnd(0,p.r.h),vx:rnd(-330,330),vy:rnd(-480,-40),t:rnd(.6,1.3),T:1.3,c:p.r.teintes[i%3],s:9,g:900,f:.6})}
/* la libération : tout s'arrête autour, sauf eux deux */
function pasScene(dt){const s=scene,p=s.p,a=s.t;s.t+=dt;h.vx=h.vy=0;h.inv=0;h.y=Math.min(h.y+600*dt,solEn(clamp(Math.floor(h.x/T),0,W-1))*T);h.sol=true;h.pose=h.att=h.mal=0;
  const passe=q=>a<q&&s.t>=q;
  if(passe(.8)){colore(p.x,p.y-50,260,p.r.tache);bip(400,800,.3,'triangle',.07)}
  if(passe(1.6)){colore(p.x,p.y-50,900,p.r.tache);[523,659,784,1046,1318].forEach((f,i)=>bip(f,f,.22,'triangle',.08,i*.08))}
  if(passe(2.4)&&p.r.doux)paillettes(p.x,p.y-200,50,200);else if(passe(2.4)){boum(p.x,p.y-190,150,40);feux.push({x:p.x,y:p.y-190,t:0})}
  for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);
  if(s.t>(p.r.doux?4.4:3.4)&&!s.dit){s.dit=true;parle={dit:p.r.apres,i:0,t:0};voix()}
  if(parle){parle.t-=dt;if(h.buf>0)parle.t=0;h.buf=0;if(parle.t<=0){parle.i++;if(parle.i>=parle.dit.length)parle=null;else voix()}}
  h.buf=0;if(s.dit&&!parle){Actions.relacheTout();etat='pause';nouveau=p.q;ouvre('nouveau',finRencontre)}}
let nouveau=null;
const PAGE_NOUVEAU={get titre(){return HEROS[nouveau]?.la?'Une nouvelle héroïne !':'Un nouveau héros !'},html(){const q=nouveau,f=FICHES[q];return`<div class="arrivee"><canvas data-heros="${q}" width="150" height="120"></canvas><div><h3>${HEROS[q].la?'La':'Le'} ${HEROS[q].nom} rejoint l’équipe !</h3><p>${f.texte}</p><ul>${f.pouvoirs.map(p=>`<li>${p}</li>`).join('')}</ul><p class="astuce">${touche('Pour changer de héros : {changer}.')}</p><button data-suite>C’est parti !</button></div></div>`}};
function finRencontre(){const p=scene.p;scene=prison=null;h.x=p.x;h.y=p.y;h.vx=h.vy=0;h.sol=true;h.d=1;h.inv=1.5;h.qui=p.q;h.def=HEROS[p.q];h.vie=vieMax();h.change=.25;pouf(h.x,h.y-30,14,'#fff4dc');lecon={q:p.q,r:p.r,faits:[],fini:0};etat='jeu';document.activeElement?.blur()}
/* noms des touches ou des boutons */
function touche(t){const doigt=document.body.classList.contains('touch'),n=doigt?{sauter:'le triangle',attaquer:'le bouton bâton',pouvoir:'le bouton fusée',changer:'les doubles flèches'}:{sauter:'Espace',attaquer:'X',pouvoir:'C',changer:'E'};
  t=t.replace(/\{(\w+)\}/g,(_,a)=>n[a]);return t[0].toUpperCase()+t.slice(1)}
/* ---------- dessin ---------- */
// un bouquet de trois cristaux, en gros pixels
const cristaux={};
function cristal(q){if(cristaux[q])return cristaux[q];const r=RENCONTRES[q],l=Math.round(r.l/3),hh=Math.round(r.h/3),c=l/2,pics=[[l*.17,l*.17,hh*.42],[l*.84,l*.16,hh*.34],[c,l*.34,0]];
  const pic=(x,y)=>{for(let i=2;i>=0;i--){const[a,b,t]=pics[i],d=x+.5-a;if(Math.abs(d)<=b&&y>=t+Math.abs(d)*(i==2?.85:1.3))return[i,d/b]}return null};
  return cristaux[q]=dessin(l,hh,pt=>{for(let y=0;y<hh;y++)for(let x=0;x<l;x++){const p=pic(x,y);if(!p)continue;const bord=[[1,0],[-1,0],[0,-1]].some(([a,b])=>!pic(x+a,y+b)||pic(x+a,y+b)[0]!=p[0]),[a,b,d,n]=r.teintes,u=p[1];
    pt(bord?n:Math.abs(u+.3)<.05||(x+y*2)%23==0&&u<-.3?'#fff':u<-.3?a:u<.38?b:d,x,y)}})}
const FISSURES=[[[.5,.18],[.42,.32],[.56,.44],[.46,.58]],[[.46,.58],[.6,.7],[.5,.84],[.62,.98]],[[.42,.32],[.26,.46],[.32,.62],[.2,.78]]];
function dessinePrison(){if(prison?.r.doux){prison.q=='dj'?dessineDJ():dessineDormeur();return}const p=prison;if(!p||!POSES.complete)return;const s=scene,t=s?s.t:0,r=p.r;
  let i=s?t<.8?4:t<1.6?5:t<2.4?6:t<3.3?7:6:p.coups?3:p.vu?2:p.q=='neige'?Math.floor(temps/1.3)&1:0,saut=s&&t>2.4&&t<3.3?Math.sin((t-2.4)/.9*Math.PI)*64:0;
  const tremble=p.choc>0&&!calme?Math.round(Math.sin(temps*80)*4):0;
  X.save();X.translate(Math.round(p.x)+tremble,Math.round(p.y-saut)+3);X.scale(-1,1);X.drawImage(POSES,i*170,r.ligne*150,170,150,-85,-146,170,150);X.restore(); // il regarde vers nous
  if(s)return;const c=cristal(p.q),x=Math.round(p.x-c.width*1.5)+tremble,y=p.y-c.height*3+3;
  X.globalAlpha=.48;X.drawImage(c,x,y,c.width*3,c.height*3);X.globalAlpha=1;
  X.fillStyle='#fff';for(let f=0;f<p.coups;f++)for(let k=0;k<3;k++){const[a,b]=FISSURES[f][k],[d,e]=FISSURES[f][k+1];for(let j=0;j<=12;j++)X.fillRect(Math.round((x+(a+(d-a)*j/12)*c.width*3)/3)*3,Math.round((y+(b+(e-b)*j/12)*c.height*3)/3)*3,6,3)}}
function dessineConsigne(){const p=prison;if(!p||p.r.doux||scene||!p.vu||parle||etat!='jeu')return;const m=touche('{attaquer} : brise ')+p.r.matiere+' !';X.font='28px VT323,monospace';X.textAlign='center';const w=Math.round(X.measureText(m).width/2)+12,x=clamp(Math.round(p.x-cam.x),w+6,VW-w-6),y=Math.round(p.y-cam.y-p.r.h-23+(calme?0:Math.sin(temps*4)*3));X.fillStyle='#1d1a3d';X.fillRect(x-w,y-24,w*2,33);X.fillStyle='#facc32';X.fillText(m,x,y)}
function dessineLecon(){if(!lecon||parle||etat!='jeu'||annonceT>0)return;const L=lecon,r=L.r,n=r.lecons.length,i=r.lecons.findIndex((_,i)=>!L.faits.includes(i));
  const m=L.fini?'Bravo, tu sais tout faire !':touche(h.qui==L.q?r.lecons[i][0]:'{changer} : reprends '+(HEROS[L.q].la?'la ':'le ')+HEROS[L.q].nom),l=Math.min(620,VW-24),x=Math.round((VW-l)/2),y=hautUtile();
  X.font='28px VT323,monospace';X.textAlign='left';const lg=lignes(m,l-32),hh=lg.length*30+42;X.fillStyle='#facc32';X.fillRect(x-3,y-3,l+6,hh+6);X.fillStyle='#2b2650';X.fillRect(x,y,l,hh);
  X.fillStyle='#fff4dc';lg.forEach((s,k)=>X.fillText(s,x+16,y+30+k*30));
  for(let k=0;k<n;k++){X.fillStyle=L.faits.includes(k)?'#4fe0c0':'#4a4560';X.fillRect(x+16+k*30,y+hh-18,24,9)}}
