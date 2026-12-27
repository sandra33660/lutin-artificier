/* Le boss de la forêt : un gardien corrompu. On ne le détruit pas, on lui rend sa lumière, et il devient un ami.
   etat : dort, eveil, combat, libere, ami     act : ce qu'il fait pendant le combat (voir ACTES)
   pv descend de PV_BOSS à 0 en trois phases. Entre deux phases il s'agenouille, à bout de forces (act 'repos') :
   des bourgeons sortent de terre autour de lui, et les faire fleurir lui rend son énergie. Il reprend alors des couleurs et apprend une attaque. */
const PV_BOSS=36;
let boss=null,dangers=[]; // dangers : ce qu'il envoie (onde, orbe, cristal, epine)
const enCombat=()=>!!boss&&boss.etat=='combat';
const phase=()=>boss.pv>PV_BOSS*2/3?0:boss.pv>PV_BOSS/3?1:2;
const auSol=()=>boss.act=='racines'&&boss.t>.75&&boss.t<boss.fin-.6; // caché sous terre
function prepareBoss(){boss=null;dangers=[];if(!N.boss)return;const[x,a,b]=N.boss;
  boss={x:x*T+24,x0:x*T+24,y:solEn(x)*T,a:a*T,b:(b+1)*T,d:-1,etat:sauve.gardien?'ami':'dort',pv:PV_BOSS,t:0,tt:0,f:0,inv:0,act:'attente',fin:1,dernier:'',mots:sauve.gardien?RETOUR:[],mot:0,motT:0}}
const RETOUR=[[2,'Te revoilà ! Écoute, la forêt respire.'],[1,'Au-delà de la brume, d’autres royaumes dorment encore…'],[3,'Envie de t’entraîner ? Donne-moi un petit coup !']];
const MERCI=[[5,'Cette lumière… Je l’avais oubliée.'],[2,'Merci. La brume m’avait tout pris, même mes couleurs.'],[1,'D’autres royaumes dorment encore, là-bas. Je les ai vus.'],[4,'Emmène-moi, Bloom ! Mes racines te feront des ponts.']];
const bornes=L=>enCombat()?[boss.a+L,boss.b-L]:[L+2,W*T-L-2]; // la clairière se ferme pendant le combat
const viseBoss=x=>enCombatGrand()?clamp(x*.65+grand.x*.35,h.x-VW/2+110,h.x+VW/2-110):golem?.etat=='combat'?viseGolem(x):enCombatDino()?clamp(x*.6+dino.x*.4,h.x-VW/2+110,h.x+VW/2-110):enCombat()?clamp(x*.6+boss.x*.4,h.x-VW/2+110,h.x+VW/2-110):x;
const ACTES={ // debut(b), puis pas(b,t,avant) à chaque instant ; duree en secondes ; coup(k) vrai au moment k
 attente:{duree:()=>[1.15,.95,.8][phase()],pas(b,t,c,dt){const q=h.x-b.x;b.d=Math.sign(q)||1;if(Math.abs(q)>150)b.x+=b.d*52*dt}},
 etourdi:{duree:()=>1.7,pas(){}}, // le bon moment pour frapper : les coups comptent plus
 repos:{duree:()=>1e9,pas(b,t){if(t>1.6&&Math.floor((t-dtBoss)/2)!=Math.floor(t/2))dangers.push({k:'cristal',x:clamp(h.x+h.vx*.3,b.a+30,b.b-30),y:b.y,t:1.45,T:1.45})}}, // ses racines s'agitent toutes seules
 griffe:{duree:()=>1.15,pas(b,t,c){if(c(.02))bip(200,320,.3,'sawtooth',.04);if(c(.55)){bruit(.2,.14,3000);bip(500,140,.2,'sawtooth',.06)}
   if(t>.55&&t<.85){const q=(h.x-b.x)*b.d;if(q>-10&&q<190&&h.y>b.y-118)blesse(b.d)}}},
 choc:{duree:()=>.95,pas(b,t,c){if(c(.02))bip(120,260,.5,'triangle',.08);if(c(.62)){bruit(.4,.24,600);secoue=calme?0:9;for(const s of[-1,1])dangers.push({k:'onde',x:b.x+s*60,y:b.y,vx:s*340,t:2.2});pouf(b.x,b.y,16,'#a98a5c')}},suite:'etourdi'},
 boule:{duree:()=>[1,1.5,1.9][phase()],pas(b,t,c){b.d=Math.sign(h.x-b.x)||1;for(let i=0;i<=phase();i++){if(c(.1+i*.5))bip(300,900,.35,'sine',.06);
   if(c(.55+i*.5)){const x=b.x+b.d*84,y=b.y-88,q=Math.hypot(h.x-x,h.y-40-y)||1,v=300;dangers.push({k:'orbe',x,y,vx:(h.x-x)/q*v,vy:clamp((h.y-40-y)/q,-.5,.35)*v,t:3.4});bip(900,300,.2,'square',.05)}}}},
 racines:{duree:()=>3.1+phase()*.55,pas(b,t,c){if(c(.02)||c(b.fin-.6)){bruit(.5,.15,500);pouf(b.x,b.y,14,'#a98a5c')}
   for(let i=0;i<3+phase();i++)if(c(.85+i*.55))dangers.push({k:'cristal',x:clamp(h.x+h.vx*.25,b.a+30,b.b-30),y:b.y,t:1.35,T:1.35});
   if(c(b.fin-.62)){b.x=clamp(h.x+(h.x>(b.a+b.b)/2?-1:1)*250,b.a+110,b.b-110);b.d=Math.sign(h.x-b.x)||1}}},
 epines:{duree:()=>1,pas(b,t,c){if(c(.4)){bip(200,600,.25,'square',.05);for(const q of[-130,0,130])dangers.push({k:'epine',x:clamp(h.x+q,b.a+40,b.b-40),y:b.y,t:2.6,T:2.6})}}}
};
function choisitActe(b){const p=phase(),pres=Math.abs(h.x-b.x)<200,l=pres?['griffe','griffe','choc']:['boule','choc','boule'];if(p>0)l.push('racines');if(p>1)l.push('epines');
  const m=l.filter(a=>a!=b.dernier);return b.dernier=m[Math.floor(Math.random()*m.length)]}
function acte(b,a){b.act=a;b.t=0;b.fin=ACTES[a].duree()}
let dtBoss=0;
function bourgeonne(b){const n=2+phase();b.bourgeons=[-.82,.82,-.42,.42].slice(0,n).map(q=>({x:(b.a+b.b)/2+q*(b.b-b.a)/2,y:b.y,ok:false,t:0}));acte(b,'repos');annonce('Il est à bout de forces…',['Réveille les bourgeons gris','pour lui rendre ses couleurs'])}
// on peut aussi les réveiller depuis la plateforme juste au-dessus
function toucheBourgeons(x,y,l){const b=boss;if(b?.act!='repos'||b.etat!='combat')return false;const f=b.bourgeons.find(f=>!f.ok&&Math.abs(f.x-x)<l&&f.y-40-y>-96&&f.y-40-y<175);if(!f)return false;f.ok=true;f.t=0;colore(f.x,f.y-40,200);paillettes(f.x,f.y-40,16);petales.push({x:f.x,y:f.y-40,t:0});bip(523,1046,.3,'triangle',.1);
  if(b.bourgeons.every(f=>f.ok)){dangers=[];b.inv=1.4;acte(b,'attente');boum(b.x,b.y-120,170,60);colore(b.x,b.y-100,420);[523,659,784,1046].forEach((f,i)=>bip(f,f,.35,'triangle',.09,i*.1));annonce('Ses couleurs reviennent !');coeurArene(clamp(h.x+(h.x<b.x?130:-130),b.a+60,b.b-60),b.y-240,b.y)}return true}
function pasBoss(dt){const b=boss;if(!b)return;dtBoss=dt;for(const f of b.bourgeons||[])f.t+=dt;b.tt+=dt;b.f=Math.max(0,b.f-dt);b.inv=Math.max(0,b.inv-dt);
  if(b.etat=='libere'||b.etat=='ami')dangers=[];else pasDangers(dt);
  if(etat!='jeu'||finT)return;
  if(b.etat=='dort'){if(h.x>b.a+90&&h.sol&&!h.mort){b.etat='eveil';b.t=0;annonce('Le gardien corrompu');bruit(1,.2,500);bip(90,50,1.2,'sawtooth',.09);secoue=calme?0:7}return}
  if(b.etat=='eveil'){b.t+=dt;if(b.t>1.5){b.etat='combat';Musique.depuisLeDebut();acte(b,'attente')}return}
  if(b.etat=='combat'){
    if(h.mort){b.etat=b.entraine?'ami':'dort';b.pv=PV_BOSS*(3-phase())/3;b.x=b.x0;b.d=-1;b.bourgeons=[];dangers=[];return} // on reprend au début de la phase
    if(b.act=='repos')for(const t of tirs)if(toucheBourgeons(t.x,t.y,40)){t.t=0;break} // de loin aussi
    const avant=b.t;b.t+=dt;ACTES[b.act].pas(b,b.t,k=>avant<k&&b.t>=k,dt);b.x=clamp(b.x,b.a+70,b.b-70);
    if(b.t>=b.fin)acte(b,b.act=='attente'?choisitActe(b):ACTES[b.act].suite||'attente');
    // le toucher fait mal, sauf étourdi ; on peut rebondir sur sa cime
    if(!auSol()&&Math.abs(h.x-b.x)<52+h.def.l&&h.y>b.y-172){
      if(h.vy>60&&h.y<b.y-120){if(!h.pilon){h.vy=-620;h.air=true;toucheBoss(b.x,b.y-60,1)}else{h.pilon=false;h.vy=-500;toucheBoss(b.x,b.y-60,2)}}
      else if(b.act!='etourdi'&&b.act!='repos'&&h.y>b.y-120)blesse(Math.sign(h.x-b.x)||1)}
    return}
  if(b.etat=='libere'){h.inv=.3;const avant=b.t;b.t+=dt;for(let i=1;i<6;i++)if(avant<i*.5&&b.t>=i*.5){boum(b.x+rnd(-130,130),b.y-rnd(120,300),130,40);feux.push({x:b.x+rnd(-160,160),y:b.y-rnd(200,330),t:0});bip(330*1.19**i,660*1.19**i,.3,'triangle',.08)}
    for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);
    if(b.t>3.5){b.etat='ami';b.mots=b.entraine?[[3,'Bien joué ! Quelle énergie !']]:MERCI;b.mot=0;b.motT=0;b.d=Math.sign(h.x-b.x)||1;pouf(b.x,b.y-60,30,'#8fd048');bip(500,1500,.4,'triangle',.08);if(!b.entraine)annonce('Le gardien rejoint l’équipe !');b.entraine=false}
    return}
  // ami : il parle quand on est près
  for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);
  if(Math.abs(h.x-b.x)<420&&b.mot<b.mots.length){b.d=Math.sign(h.x-b.x)||1;b.motT+=dt;if(b.motT>4){b.motT=0;b.mot++}}}
function toucheBoss(x,y,degats){if(toucheDino(x,y)||toucheGolem(x,y))return true;const b=boss;if(!b||Math.abs(x-b.x)>74||y<b.y-190||y>b.y+10)return false;
  if(b.etat=='ami'){if(h.qui=='gardien'||b.mot<b.mots.length&&b.mots==MERCI)return false;b.entraine=true;b.pv=PV_BOSS;b.etat='eveil';b.t=.5;b.x=b.x0;b.inv=1;annonce('Entraînement !');return true}
  if(b.etat!='combat'||auSol()||b.act=='repos')return false;if(b.inv>0)return true;
  const p=phase();b.pv-=degats*(b.act=='etourdi'?1.5:1);b.f=.12;b.inv=.3;bip(260,120,.12,'square',.06);colore(b.x+rnd(-60,60),b.y-rnd(40,150),130);
  for(let i=0;i<8;i++)parts.push({x:b.x+rnd(-60,60),y:b.y-rnd(60,170),vx:rnd(-120,120),vy:rnd(-160,20),t:.7,T:.7,c:['#8fd048','#ff9ac4','#facc32'][i%3],s:6,g:240,f:1});
  if(b.pv<=0)libereBoss();else if(phase()!=p){dangers=[];bourgeonne(b)}
  return true}
function frappeBoss(p,a){if(frappeDino(p,a)||frappeGolem(p,a))return true;const b=boss;if(!b)return false;const dx=(b.x-p.x)*p.d;return dx>-20&&dx<a.portee+34&&toucheBoss(b.x,clamp(p.y-a.y,b.y-400,b.y),a.degats>1?1.5:1)}
function libereBoss(){const b=boss;b.pv=0;b.etat='libere';b.t=0;b.act='attente';dangers=[];tirs=[];secoue=calme?0:8;
  if(!b.entraine){score+=20;colore(b.x,b.y-120,1500,'gerbe');sauve.gardien=true;rejoint();enregistre()}
  [523,659,784,1046,1318].forEach((f,i)=>bip(f,f,.3,'triangle',.08,i*.12))}
function pasDangers(dt){
  const touche=(d,l,hh)=>Math.abs(h.x-d.x)<l+h.def.l&&h.y>d.y-hh&&h.y-h.def.h<d.y&&!h.mort&&etat=='jeu',
   coup=d=>h.att>0&&(d.x-h.x)*h.d>-20&&(d.x-h.x)*h.d<ATTAQUES[h.def.attaque].portee&&Math.abs(d.y-(h.y-40))<70||tirs.some(t=>Math.abs(t.x-d.x)<40&&Math.abs(t.y-d.y)<54&&(t.t=0,true));
  dangers=dangers.filter(d=>{d.t-=dt;
    if(d.k=='onde'){d.x+=d.vx*dt;if(Math.random()<.5)pouf(d.x,d.y,1,'#a98a5c');if(touche(d,16,34))blesse(Math.sign(d.vx));return d.t>0&&d.x>boss.a&&d.x<boss.b}
    if(d.k=='orbe'){d.x+=d.vx*dt;d.y+=d.vy*dt;if(coup(d)){colore(d.x,d.y,150);pouf(d.x,d.y,10,'#e07aff');bip(800,1500,.12,'triangle',.07);return false}
      if(touche({x:d.x,y:d.y+16},14,32)){blesse(Math.sign(d.vx)||1);return false}return d.t>0&&d.y<boss.y-6}
    if(d.k=='cristal'){const m=d.T-d.t;if(m>.7&&!d.sorti){d.sorti=true;bip(1400,500,.2,'square',.05);pouf(d.x,d.y,8,'#e07aff')}if(m>.7&&touche(d,26,76))blesse(Math.sign(h.x-d.x)||1);return d.t>0}
    // épine : grossit puis éclate ; un coup la calme et elle fleurit
    if(coup({x:d.x,y:d.y-26})){colore(d.x,d.y-20,150);pouf(d.x,d.y-20,10,'#ff9ac4');bip(660,1100,.15,'triangle',.08);return false}
    if(d.t<=0){bruit(.25,.16,900);pouf(d.x,d.y-20,16,'#b04ac0');if(touche(d,62,96))blesse(Math.sign(h.x-d.x)||1);return false}return true})}
/* ---------- dessin ---------- */
function imageBoss(b){const v=phase(),t=b.t;
  if(b.etat=='dort')return['grand',0];if(b.etat=='eveil')return b.entraine?['grand',4]:['grand',Math.floor(t*6)&1];if(b.etat=='libere')return['grand',Math.min(5,Math.floor(t/.5))];
  if(b.act=='griffe')return['griffe'+v,t<.55?0:t<.68?1:t<.9?2:3];if(b.act=='choc')return['choc'+v,t<.3?0:t<.62?1:2];if(b.act=='etourdi'||b.act=='repos')return['choc'+(b.act=='repos'?Math.max(0,v-1):v),1];
  if(b.act=='boule')return['boule'+v,Math.min(3,Math.floor((t%.5)*8))];if(b.act=='epines')return['marche'+v,1];
  if(b.act=='racines'){const m=Math.min(t,b.fin-t);return['racines'+v,Math.min(3,Math.floor(m/.19))]}
  return b.act=='attente'&&Math.abs(h.x-b.x)>150?['marche'+v,Math.floor(b.tt*3)&1]:['grand',v]}
function dessineBoss(){const b=boss;if(!b||!FORET.boss.complete)return;
  if(b.etat=='ami'){if(h.qui=='gardien')return;X.save();X.translate(Math.round(b.x),b.y+2);X.scale(b.d*1.15,1.15);dessineHeros(X,HEROS.gardien,[0,0,1,1,2,2,3][Math.floor(b.tt*4)%7]);X.restore();return}
  if(b.etat=='combat')for(const f of b.bourgeons||[]){if(f.ok&&f.t>14)continue;const q=clamp(f.t*2,0,1);if(!f.ok&&b.act=='repos'){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,f.x-75,f.y-115,150,150);X.globalCompositeOperation='source-over';obj('graineDort',f.x,f.y+4,q);obj('etincelle',f.x,f.y-72+(calme?0:Math.sin(temps*6)*4),.75)}else if(f.ok){obj('buisson',f.x,f.y+4,q);obj('graine',f.x,f.y-18,q)}}
  const[n,i]=imageBoss(b),[x,y,w,hh,c]=CASES[n][i],s=1+(calme?0:Math.sin(b.tt*2.6)*.012);
  if(auSol()){X.globalAlpha=.9;if(Math.floor(b.tt*8)%2)pouf(b.x,b.y,1,'#a98a5c');X.globalAlpha=1;return}
  X.save();X.translate(Math.round(b.x+(b.act=='etourdi'?Math.sin(b.tt*14)*3:0)),b.y+4);X.scale(b.d,s);X.drawImage(FORET.boss,x,y,w,hh,-c,-hh,w,hh);
  if(b.f>0){X.globalCompositeOperation='lighter';X.globalAlpha=.6;X.drawImage(FORET.boss,x,y,w,hh,-c,-hh,w,hh)}X.restore();
  if(b.act=='etourdi'&&b.etat=='combat')for(let k=0;k<3;k++){const q=b.tt*4+k*2.1;obj('etincelle',b.x+Math.cos(q)*56,b.y-168+Math.sin(q)*12,.7)}}
function dessineDangers(){for(const d of dangers){
  if(d.k=='orbe'){const k=1+Math.sin(temps*20)*.1;obj('orbe',d.x,d.y+26*k,k)}
  else if(d.k=='onde'){const k=.55+Math.sin(temps*30)*.05;obj('cristal2',d.x,d.y+3,k)}
  else if(d.k=='cristal'){const m=d.T-d.t;if(m<.7){X.globalAlpha=.5+.4*Math.sin(m*30);X.fillStyle='#e07aff';X.fillRect(Math.round(d.x-34),d.y-6,68,6);X.globalAlpha=1}else obj('cristal4',d.x,d.y+4,Math.min(1,(m-.7)*9+.3)*Math.min(1,d.t*6))}
  else{const m=1-d.t/d.T;obj('epine'+Math.min(5,1+Math.floor(m*5)),d.x+(m>.8?Math.sin(temps*60)*3:0),d.y+4)}}}
function lignes(t,l){const o=[''];for(const m of t.split(' ')){const e=(o.at(-1)+' '+m).trim();if(X.measureText(e).width>l&&o.at(-1))o.push(m);else o[o.length-1]=e}return o}
// à bout de forces, il attend ses bourgeons : on dit quoi faire, et une flèche les montre, même hors de l'écran
function bourgeonsConsigne(){const b=boss;if(b?.etat!='combat'||b.act!='repos'||etat!='jeu'||annonceT>0)return;const n=b.bourgeons.filter(f=>f.ok).length;bandeau('Frappe les bourgeons gris',n,b.bourgeons.length);
  for(const f of b.bourgeons){if(f.ok)continue;const x=f.x-cam.x,y=f.y-cam.y,q=calme?0:Math.sin(temps*6)*5,dehors=x<24?-1:x>VW-24?1:0;X.save();X.translate(dehors?dehors<0?34+q:VW-34-q:x,dehors?y-70:y-128+q);if(dehors)X.rotate(dehors<0?Math.PI/2:-Math.PI/2);for(const[c,k]of[['#1d1a3d',1.35],['#facc32',1]]){X.fillStyle=c;for(let i=0;i<4;i++)X.fillRect(-(18-i*5)*k,(i*6-10)*k,(36-i*10)*k,6.5*k)}X.restore()}}
function dessineLumiere(){const b=boss;if(!b||etat!='jeu')return; // la jauge se remplit : c'est la lumière qu'on lui rend
  if(b.etat=='combat'){const debout=VW<VH,l=Math.min(420,VW-(debout?130:60)),x=debout?24:Math.round((VW-l)/2),y=Math.round(VH*.1)+20,mi=x+l/2;X.font='26px VT323,monospace';X.textAlign='center';X.fillStyle='#1d1a3d';X.fillText('Lumière du gardien',mi+2,y-8);X.fillStyle='#fff4dc';X.fillText('Lumière du gardien',mi,y-10);
    X.fillStyle='#2b101c';X.fillRect(x-3,y-3,l+6,20);X.fillStyle='#4a4560';X.fillRect(x,y,l,14);X.fillStyle=['#b05ae0','#8fd048','#facc32'][phase()];X.fillRect(x,y,Math.round(l*(1-b.pv/PV_BOSS)),14);X.fillStyle='#2b101c';for(const k of[1,2])X.fillRect(Math.round(x+l*k/3)-1,y,3,14)}
  const m=b.etat=='ami'&&b.mots[b.mot];if(m&&Math.abs(h.x-b.x)<420&&!finT){const l=Math.min(620,VW-24),x=Math.round((VW-l)/2),y=hautUtile(.13);X.font='28px VT323,monospace';const t=lignes(m[1],l-140),hh=Math.max(116,t.length*30+34);
    X.fillStyle='#fff4dc';X.fillRect(x-3,y-3,l+6,hh+6);X.fillStyle='#2b2650';X.fillRect(x,y,l,hh);obj('visage'+m[0],x+58,y+106);X.textAlign='left';X.fillStyle='#fff4dc';t.forEach((q,i)=>X.fillText(q,x+118,y+hh/2+8+(i-(t.length-1)/2)*30))}}
