/* Règles du jeu et déplacement, communs à tous les héros. */
let etat='titre',temps=0,cp,score=0,pris=[],sauves=[],finT=0,bilan=null,h;
function placeHeros(qui,vie=vieMax()){h={qui,def:HEROS[qui],x:cp*T,y:solEn(cp)*T,vx:0,vy:0,d:1,sol:true,coy:0,buf:0,att:0,tir:0,pose:0,mal:0,inv:0,bloc:0,change:0,fus:fuseesDepart(),vie,air:true,accroche:0,land:0,mort:0,phase:0}}
function commence(id,reprise){
  chargeNiveau(id);document.body.classList.toggle('paisible',!!N.paisible);document.body.classList.toggle('ecole',!!N.ecole);document.body.classList.remove('assis');$('ba').setAttribute('aria-label',N.paisible?'Câlin':'Bâton');feux=[];parts=[];tirs=[];petales=[];parle=null;finT=0;score=0;pris=[];sauves=[];chutesIci={n:0};cp=N.depart;let qui=!N.ecole&&equipeIci().includes(sauve.qui)?sauve.qui:equipeIci()[0];
  if(reprise){({cp,score}=reprise);pris=[...reprise.pris];sauves=[...new Set(reprise.sauves)].filter(n=>n<N.ennemis.length);deplieRestauration(reprise.monde);qui=reprise.qui;etinc=etinc.filter(e=>!pris.includes(e.n));ennemis=ennemis.filter(e=>!sauves.includes(e.n))}
  placeHeros(qui,vieDepart(reprise));if(reprise){reprendMecas();reprendEpreuve()}plusTard=new Set;preparePassages();prepareCoeurs(reprise?.coeurs);prepareVie();prepareEcole()}
/* Les cœurs passent d'un niveau à l'autre (sauve.vie, null : au complet). Tomber dans un trou en coûte un ; plus aucun cœur : on recommence le niveau, mais un gardien garde la lumière qu'on lui a déjà rendue.
   L'entraînement, le refuge et les épreuves ne comptent pas. */
const sansRisque=()=>!!(N.ecole||N.paisible||N.epreuve);
function vieDepart(reprise){const v=reprise?reprise.vie:sauve.vie;return sansRisque()||!Number.isInteger(v)?vieMax():clamp(v,1,vieMax()+2)}
function tombe(){if(h.mort)return;if(sansRisque()||h.vie<=1)meurt();else{h.vie--;bip(400,90,.3,'sawtooth',.07)}h.mort=.5}
function recommence(){const c=chutesIci,q=h.qui,g=[boss,grand,dino,golem];commence(N.id);chutesIci=c;[boss,grand,dino,golem]=g; // la lumière déjà rendue au gardien lui reste
 h.qui=q;h.def=HEROS[q];h.inv=1.5;annonce('Plus de cœurs…',['On reprend ce niveau au début,','avec tous tes cœurs']);encourage();ecranSansCoeur()}
function repriseValide(r){return!!r&&!!NIVEAUX[r.id]&&(NIVEAUX[r.id].drapeaux?.includes(r.cp)||r.cp===NIVEAUX[r.id].depart)&&EQUIPE.includes(r.qui)&&(NIVEAUX[r.id].equipe||EQUIPE).includes(r.qui)&&Array.isArray(r.pris)&&Array.isArray(r.sauves??=r.tues)&&Number.isFinite(r.score)}
function sauvePartie(){sauve.partie={id:N.id,cp,score,pris:[...pris],sauves:[...sauves],qui:h.qui,vie:h.vie,coeurs:[...coeursPris],monde:plieRestauration()};enregistre()}
let feux=[],rebond={t:0},annonceTxt='',annonceBut=[],annonceT=0;function annonce(t,but=[]){annonceTxt=t;annonceBut=but;annonceT=but.length?4.5:2.4}
/* ---------- actions ---------- */
function frappe(){if(scene||h.att>0||h.mal>0||h.mort||finT)return;if(N.paisible){salueProche();return}const a=ATTAQUES[h.def.attaque];h.att=a.duree;h.touches=new Set;a.son();a.couleur?.(h)}
function tire(){if(scene||N.paisible||h.tir>0||h.mal>0||h.mort||finT)return;const k=h.def.tir,t=TIRS[k];if(t.pose){h.tir=t.attente;h.pose=.35;t.pose(h);return}if(h.fus<t.cout){bip(140,90,.12);return}
  h.fus-=t.cout;h.tir=t.attente;h.pose=.2;tirs.push({k,d:h.d,x0:h.x,x:h.x+h.d*t.x,y:h.y-t.y,vx:h.d*t.vitesse,t:t.duree*(k=='shuriken'&&amelioree('acier')?1.8:1)});t.son()}
function blesse(dx){if(h.inv>0||h.mort)return;if(N.ecole){h.vx=dx*260;h.vy=-250;h.mal=.25;h.inv=1.2;bip(300,160,.15);return}h.vie--;h.mal=.4;h.inv=1.5;h.accroche=0;h.vx=dx*260;h.vy=-330;bip(400,90,.3,'sawtooth',.07);if(h.vie<=0)meurt()}
function meurt(){if(h.mort)return;compteChute();h.mort=1.5;h.vie=0;if(!sansRisque()){sauve.vie=null;if(sauve.partie?.id==N.id)sauve.partie=null;enregistre()}bip(440,60,.8,'triangle',.1)}
/* ---------- un pas de temps ---------- */
function pas(dt){
  temps+=dt;pasRythme(dt);pasAnneaux(dt);annonceT=Math.max(0,annonceT-dt);rebond.t=Math.max(0,rebond.t-dt);
  for(const m of mobiles){if(m.v){pasAscenseur(m);continue}const x=m.x0+(Math.sin(temps*.8)*.5+.5)*m.c;m.dx=x-m.x;m.x=x;if(m.pont)m.age+=dt;if(m.pont&&(m.pont-=dt)<=0){pouf(m.x+m.w/2,m.y+20,12,'#a98a5c');mobiles=mobiles.filter(q=>q!=m)}}
  if(scene){if(etat=='jeu')pasScene(dt);pasEffets(dt);return}
  if(etat=='jeu'&&!finT){pasHeros(dt);if(scene)return;pasRencontre(dt);pasDialogues(dt);if(N.ecole)pasEcole(dt)}else if(finT)pasFin(dt);
  pasEnnemis(dt);pasBoss(dt);pasLibres(dt);pasTirs(dt);pasGlace(dt);pasVie(dt);pasMachines(dt);pasSonges(dt);pasSables(dt);pasMelodies(dt);pasMecas(dt);pasGrand(dt);pasPieges(dt);pasEpreuve(dt);pasPassages(dt);pasCoeurs(dt);pasEffets(dt);if(N.paisible)pasRefuge(dt)}
const surGlace=p=>{const x=Math.floor(p.x/T),y=Math.floor((p.y+4)/T),c=at(x,y);return c==GELEE_EAU||p.fige||c==1&&(N.glissant||[]).some(([a,b])=>x>=a&&x<=b)};
function pasHeros(dt){
  const p=h,D=p.def,L=D.l,HH=D.h;
  if(p.assis){pasBanc(dt);if(p.assis)return}
  if(p.mort){p.mort-=dt;p.vx*=.9;if(p.mort<=0){score=Math.max(0,score-5);if(p.vie<=0&&!sansRisque()){recommence();return}placeHeros(p.qui,p.vie||vieMax());h.inv=1.5;return}}
  if(p.liane){pasLiane(p,dt);if(p.liane||p.mort)return}
  const colle=freinPiege(p),libre=!p.mort&&p.mal<=0,dir=libre&&p.bloc<=0?Actions.tenue('droite')-Actions.tenue('gauche'):0;
  if(libre&&p.bloc<=0){const glisse=p.sol&&!D.crampons&&surGlace(p),acc=glisse?(dir?620:260):p.sol?2400:1700;p.vx+=clamp(dir*D.vitesse*colle[0]-p.vx,-acc*dt,acc*dt);if(dir&&p.att<=0)p.d=dir}
  for(const k of['att','tir','pose','mal','inv','buf','coy','land','bloc','change'])p[k]=Math.max(0,p[k]-dt);
  if(p.sol){p.coy=.1;p.air=true;p.ailes=0;p.phase+=Math.abs(p.vx)*dt}
  if(p.fus>0||!libre)p.vide=0;else if((p.vide=(p.vide||0)+dt)>6){p.fus=1;p.vide=0;bip(330,520,.14)} // à sec, l'artificier bricole une fusée : on ne reste jamais coincé
  // accroché à un mur (héros grimpeurs)
  p.accroche=0;if(D.mur&&libre&&!p.sol&&dir&&solide(p.x+dir*(L+3),p.y-HH/2)&&solide(p.x+dir*(L+3),p.y-6)){p.accroche=dir;p.air=true}
  // sauts
  if(p.buf>0&&libre){
    if(p.coy>0){p.vy=-D.saut*colle[1];p.coy=p.buf=0;p.sol=false;p.propulse=false;bip(260,560,.16);pouf(p.x,p.y,4)}
    else if(p.accroche){p.buf=0;p.vy=-D.saut*.95;p.vx=-p.accroche*210;p.bloc=.1;p.propulse=true;p.accroche=0;bip(340,700,.12);pouf(p.x,p.y-10,5);colore(p.x+dir*24,p.y-20,120,'entaille',1.5)}
    else if(p.air){p.buf=0;if(AIR[D.air](p)){p.air=false;p.propulse=true}}}
  if(!Actions.tenue('sauter')&&p.vy<-320&&!p.propulse)p.vy=-320;
  if(p.sol||!Actions.tenue('sauter')||p.qui!='gardien')p.plane=false;
  p.vy=Math.min(p.vy+(p.plane&&p.vy>0?700:2150)*dt,p.accroche?110:p.plane?amelioree('feuillage')?80:125:p.pilon?1250:900);
  // horizontal
  if(p.sol&&p.mob)p.x+=p.mob.dx;
  p.x=clamp(p.x+p.vx*dt,...bornes(L));p.x=Math.min(p.x,limite(L),limiteSonges(L),limiteSables(L),limiteGolem(L),limiteGrands(L),limiteEcole(L));
  p.x=Math.max(p.x,departSables(L),departGolem(L),departGrands(L));
  const s=Math.sign(p.vx);if(s)for(const o of[2,HH/2,HH-2])if(solide(p.x+s*L,p.y-o)){const c=Math.floor((p.x+s*L)/T);p.x=s>0?c*T-L-.01:(c+1)*T+L+.01;p.vx=0;break}
  // vertical
  const avant=p.y,vol=!p.sol,choc=p.vy;p.y+=p.vy*dt;if(N.plafond&&p.y<-3*T){p.y=-3*T;p.vy=Math.max(0,p.vy)}p.sol=false;p.mob=null;p.fige=false;
  if(p.vy>=0){
    for(const o of[-L+3,L-3]){const cx=Math.floor((p.x+o)/T),cy=Math.floor(p.y/T),c=at(cx,cy);const ressort=c==2&&choc>0&&avant<=cy*T+.5&&surRessort(cx,cy);if(ressort)ressort.s=.35;if(c==4&&choc>0||ressort){rebond={x:cx,y:cy,t:.35};p.y=cy*T;p.vy=Actions.tenue('sauter')?-1180:-1000;p.air=p.propulse=true;p.coy=p.buf=0;p.sol=p.pilon=false;bip(180,620,.25,'sine',.14);pouf(p.x,p.y,5,'#ff8ac0');colore(p.x,p.y-10,130,p.qui=='ninja'?'entaille':p.qui=='neige'?'flocon':'gerbe');break}
      if(c==1||c==3||c==5||c==6||c==2&&avant<=cy*T+.5){p.y=cy*T;p.sol=true}}
    if(!p.sol)for(const m of mobiles)if(p.x>m.x-14&&p.x<m.x+m.w+14&&avant<=m.y+1&&p.y>=m.y){p.y=m.y;p.sol=true;p.mob=m}
    if(!p.sol)for(const e of ennemis)if(e.gel>0&&Math.abs(e.x-p.x)<(ENNEMIS[e.k].l||26)+L&&avant<=hautFige(e)+2&&p.y>=hautFige(e)){p.y=hautFige(e);p.sol=p.fige=true}
    if(p.sol&&p.pilon){p.pilon=false;p.vy=0;p.land=.16;onde(p.x,p.y)}
    if(p.sol){p.vy=0;if(vol&&choc>420){p.land=.1;pouf(p.x,p.y,6)}}}
  else for(const o of[-L+3,L-3])if(solide(p.x+o,p.y-HH)){p.y=(Math.floor((p.y-HH)/T)+1)*T+HH+.01;p.vy=0}
  // l'eau glacée : un cœur en moins, et retour sur la dernière berge
  const cx=Math.floor(p.x/T),cy=Math.floor(p.y/T);
  if(p.sol&&at(cx,cy)==1&&at(cx-1,cy)==1&&at(cx+1,cy)==1)p.berge=[p.x,p.y];
  if(at(cx,Math.floor((p.y-26)/T))>=EAU&&!p.mort){givre(p.x,p.y-30,20);bruit(.3,.15,900);p.pilon=false;if(N.theme!='sables'&&(p.inv<=0||p.vie>1)){p.inv=0;blesse(0)}if(!p.mort&&p.berge){[p.x,p.y]=p.berge;p.vx=p.vy=0;p.sol=true}}
  if(p.y>H*T+160&&!p.mort)tombe()
  if(!p.mort){interactions(p);chercheSecrets(p);pasPlusTard(p)}}
function interactions(p){
  const a=ATTAQUES[p.def.attaque],HH=p.def.h;
  if(p.att>a.duree*.2&&p.att<a.duree*.8)for(const e of ennemis){const dx=(e.x-p.x)*p.d;if(!e.mort&&!p.touches.has(e)&&dx>-20&&dx<a.portee&&Math.abs(e.y-26-(p.y-a.y))<66){p.touches.add(e);toucheEnnemi(e,a.degats)}}
  if(p.att>a.duree*.2&&p.att<a.duree*.8&&!p.touches.has(boss)&&frappeBoss(p,a))p.touches.add(boss);
  if(p.att>a.duree*.2&&p.att<a.duree*.8)reveilleSables(p.x+p.d*a.portee/2,p.y-50,a.portee/2+44);
  if(prison&&p.att>a.duree*.2&&p.att<a.duree*.8&&!p.touches.has(prison)){const c=prison;if(frappePrison(p,a))p.touches.add(c)}
  if(amelioree('aimant'))for(const e of etinc){if(estCache(e.x,e.y))continue;const dx=p.x-e.x,dy=p.y-HH/2-e.y,q=Math.hypot(dx,dy);if(q<150&&q>1){e.x+=dx/q*7;e.y+=dy/q*7}}
  etinc=etinc.filter(e=>{if(Math.abs(e.x-p.x)<p.def.l+17&&e.y>p.y-HH-16&&e.y<p.y+12){score++;pris.push(e.n);bip(880,1320,.09,'square',.04);parts.push({x:e.x,y:e.y,vx:0,vy:-60,t:.3,T:.3,c:'#fff4dc',s:12,g:0,f:0});return false}return true});
  for(const c of caisses)if(c.t>0)c.t-=1/60;else if(p.fus<fuseesMax()&&Math.abs(c.x-p.x)<42&&Math.abs(c.y-(p.y-24))<56){p.fus=Math.min(fuseesMax(),p.fus+3);c.t=7;bip(330,660,.18);pouf(c.x,c.y+20,6)}
  for(const d of N.drapeaux)if(p.x>d*T&&cp<d){cp=d;p.vie=Math.max(p.vie,Math.min(vieMax(),p.vie+1));boum(d*T+24,p.y-150,90,30);bip(523,1046,.25);sauvePartie()}
  if(p.x>N.fin*T-30){bilan={...detail(),total:pourcent()};finT=.01;p.vx=0;p.d=1;p.x=N.fin*T-30;p.att=0;Actions.relacheTout();if(N.ecole)return;if(N.epreuve){gagneEpreuve();return}
    const m=sauve.niveaux[N.id]||{};sauve.niveaux[N.id]={fini:true,meilleur:Math.max(m.meilleur||0,score),restauration:Math.max(m.restauration||0,bilan.total),reste:m.reste&&m.restauration>bilan.total?m.reste:{secrets:totaux.secrets-secretsVus.length,etincelles:totaux.etincelles-pris.length,creatures:totaux.creatures-sauves.length,couleurs:bilan.couleurs<1,pour:N.secrets.filter((s,i)=>besoin(s)&&!secretsVus.includes(i)).map(besoin)}};majRoyaume(N.id);sauve.bourse+=score;sauve.partie=null;sauve.vie=h.vie>=vieMax()?null:h.vie;sauve.qui=h.qui;enregistre()}}
function pasFin(dt){
  const a=finT;finT+=dt;for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);h.sol=true;h.y=solEn(N.fin)*T;
  if(Math.floor(a/.32)!=Math.floor(finT/.32)&&finT<6){{const x=N.fin*T+rnd(-420,300),y=h.y-rnd(200,440);boum(x,y,rnd(120,210),60);feux.push({x,y,t:0})}taches.push({f:'gerbe',a:0,x:N.fin*T+rnd(-300,200),y:h.y-rnd(100,350),r:0,R:1100});bip(200,1200,.2,'triangle',.05)}
  if(finT>4.6&&etat=='jeu'){etat='fin';ecranFin()}}
