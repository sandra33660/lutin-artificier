/* Les mécanismes, communs à tous les royaumes. Un niveau les utilise en remplissant ces listes (colonnes et lignes du sol) :
   torches     [colonne, ligne, groupe] : un coup, un tir ou une explosion les allume
   grilles     [colonne, ligne haute, ligne basse, groupe] : s'ouvre quand toutes les torches du groupe brûlent
   minutes     {groupe: secondes} : les torches de ce groupe s'éteignent si on est trop lent
   jets        [colonne, ligne où il s'arrête, période, décalage, groupe] : vapeur qui soulève ; période 0 : toujours ; groupe : seulement une fois ses torches allumées
   canons      [colonne, vitesse à droite, vitesse vers le haut] : un coup sur la mèche et le héros s'envole
   ascenseurs  [colonne, largeur, ligne basse, ligne haute, secondes, décalage]
   leviers     [colonne, ligne, numéro]     trappes [de, à, ligne, numéro, 0 ou 1] : plateformes là seulement quand le levier est dans cette position
   facades     [de, à, ligne haute, ligne basse] : fausse paroi, on passe au travers (à mettre aussi dans creux)
   horloge     colonne de la grande horloge, qui repart avec la dernière grille
   Dans secrets, 5e valeur 'echo' : un disque perdu, que seule la DJ réveille ; 6e valeur : le héros nécessaire, s'il y en a un */
let meca=null;
const besoin=s=>s[5]||{graine:'gardien',echo:'dj'}[s[4]];
if(!Array.isArray(sauve.disques))sauve.disques=[];
function prepareMecas(){meca=null;if(!['torches','jets','canons','ascenseurs','leviers','facades'].some(k=>N[k]?.length))return;const m=k=>N[k]||[],bas=(x,r)=>({x:x*T+24,y:r*T});
  meca={torches:m('torches').map(([x,r,g])=>({...bas(x,r),g,ok:false,t:0})),grilles:m('grilles').map(([x,a,b,g])=>({x,a,b,g,ok:false,t:0})),minutes:{},
   jets:m('jets').map(([x,haut,per,dec=0,g])=>({...bas(x,solEn(x)),haut:haut*T,per,dec,g,on:0})),canons:m('canons').map(([x,vx,vy])=>({...bas(x,solEn(x)),vx,vy,t:0})),
   leviers:m('leviers').map(([x,r,n])=>({...bas(x,r),n,t:0})),pos:{},facades:m('facades').map(([a,b,c,d])=>({a,b,c,d,o:1})),horloge:0};
  for(const g of meca.grilles)for(let y=g.a;y<=g.b;y++)map[y][g.x]=1;
  m('ascenseurs').forEach(([x,w,a,b,per,dec=0])=>mobiles.push({x:x*T,x0:x*T,y:a*T,w:w*T,c:0,dx:0,v:[a*T,b*T,per,dec]}));poseTrappes()}
function reprendMecas(){if(!meca)return;for(const g of meca.grilles)if(g.x<cp){for(const t of meca.torches)if(t.g==g.g)t.ok=true;ouvreGrille(g,true)}for(const j of meca.jets)if(j.g&&j.x<cp*T)for(const t of meca.torches)if(t.g==j.g)t.ok=true} // une partie reprise retrouve ouvert ce qui est derrière elle
function pasAscenseur(m){const[a,b,per,dec]=m.v,y=a+(b-a)*(.5-.5*Math.cos((temps/per+dec)*Math.PI*2)),dy=y-m.y;m.y=y;if(h?.mob==m)h.y+=dy}
function poseTrappes(){for(const[a,b,r,n,v]of N.trappes||[])for(let x=a;x<=b;x++)map[r][x]=(meca.pos[n]||0)==v?2:0}
const groupeOk=g=>meca.torches.every(t=>t.g!=g||t.ok);
function allumeTorche(t){if(t.ok)return;t.ok=true;t.t=0;colore(t.x,t.y-60,135);bip(420,1100,.22,'triangle',.09);for(let i=0;i<12;i++)parts.push({x:t.x,y:t.y-92,vx:rnd(-110,110),vy:rnd(-200,-20),t:.6,T:.6,c:i%2?'#ffd84a':'#ff8a2a',s:7,g:200,f:2});
  const s=N.minutes?.[t.g];if(s&&!meca.minutes[t.g]&&!groupeOk(t.g))meca.minutes[t.g]=s;if(!groupeOk(t.g))return;delete meca.minutes[t.g];
  [523,659,784,1046].forEach((f,i)=>bip(f,f,.25,'triangle',.08,i*.09));for(const g of meca.grilles)if(g.g==t.g&&!g.ok)ouvreGrille(g)}
function ouvreGrille(g,vite){g.ok=true;for(let y=g.a;y<=g.b;y++)map[y][g.x]=0;if(vite){g.t=9;return}bruit(.7,.14,500);secoue=calme?0:4;if(N.horloge&&g==meca.grilles.at(-1)){meca.horloge=.01;colore(N.horloge*T,g.b*T-200,1500,'gerbe');annonce('La Grande Horloge repart !');score+=5}}
/* un coup ou un tir : renvoie true s'il a servi */
function toucheMecas(x,y,l){if(!meca)return false;const pres=(o,h1=60)=>Math.abs(o.x-x)<l&&Math.abs(o.y-h1-y)<92;
  const t=meca.torches.find(t=>!t.ok&&pres(t));if(t){allumeTorche(t);return true}
  const v=meca.leviers.find(v=>v.t<=0&&pres(v,40));if(v){v.t=.6;meca.pos[v.n]=1-(meca.pos[v.n]||0);poseTrappes();bruit(.2,.16,900);bip(180,340,.2,'square',.06);colore(v.x,v.y-30,130);return true}
  const c=meca.canons.find(c=>c.t<=0&&pres(c,40)&&Math.abs(c.x-h.x)<130&&Math.abs(c.y-h.y)<60);if(c&&!h.mortier&&!h.mort){c.t=.75;h.mortier=c;h.vx=h.vy=0;bip(700,1300,.6,'square',.03);return true}
  return false}
function exploseMecas(x,y){if(meca)for(const t of meca.torches)if(!t.ok&&Math.hypot(t.x-x,t.y-60-y)<125)allumeTorche(t)}
function pasMecas(dt){
  for(const t of tirs)if(t.k=='echo')N.secrets.forEach(([a,,,d,s],i)=>{if(s=='echo'&&!secretsVus.includes(i)&&Math.abs((a+.5)*T-t.x)<70&&Math.abs((d+1)*T-46-t.y)<90)trouveDisque(i)});
  if(!meca)return;if(h.y<-150&&N.grilles)h.vy=Math.max(h.vy,0);
  for(const t of meca.torches)t.t+=dt;for(const g of meca.grilles)if(g.ok)g.t+=dt;for(const v of meca.leviers)v.t-=dt;if(meca.horloge)pasHorloge(dt);
  for(const g in meca.minutes){const a=meca.minutes[g];meca.minutes[g]-=dt;if(Math.floor(a*2)!=Math.floor((a-dt)*2)&&a<30)bip(a<5?1300:900,a<5?1300:900,.04,'square',a<5?.05:.025);
    if(a-dt<=0){delete meca.minutes[g];for(const t of meca.torches)if(t.g==g&&t.ok){t.ok=false;pouf(t.x,t.y-90,8,'#8a84a0')}bip(300,110,.5,'triangle',.1)}}
  for(const j of meca.jets){const q=((temps+j.dec)%(j.per||1)+(j.per||1))%(j.per||1),pret=!j.g||groupeOk(j.g);j.on=pret&&(!j.per||q<j.per*.62);j.bientot=pret&&!!j.per&&q>j.per*.85;
    if(j.on&&!h.mort&&!h.mortier&&Math.abs(h.x-j.x)<34&&h.y>j.haut&&h.y<=j.y+4){h.vy=Math.max(h.vy-5600*dt,-540);h.air=h.propulse=true;h.pilon=false;h.sol=false;h.ailes=0;colore(h.x,h.y-30,110)}}
  const c=h.mortier;if(c){c.t-=dt;h.x=c.x;h.y=c.y-30;h.vx=h.vy=0;h.att=0;h.bloc=.1;h.inv=Math.max(h.inv,.3);if(Math.random()<.5)parts.push({x:c.x-22,y:c.y-70,vx:rnd(-60,20),vy:rnd(-130,-30),t:.3,T:.3,c:'#ffd84a',s:6,g:200,f:2});
    if(c.t<=0){h.mortier=null;c.t=0;h.y=c.y-60;h.sol=false;h.coy=0;h.vx=c.vx;h.vy=c.vy;h.d=Math.sign(c.vx)||1;h.vole=true;h.bloc=3;h.air=h.propulse=true;h.buf=0;secoue=calme?0:7;bruit(.4,.24,700);boum(c.x,c.y-90,130,40)}}
  if(h.vole){if(h.sol||h.mort||h.mal>0||h.accroche){h.vole=false;h.bloc=0}else{if(Math.random()<.7)parts.push({x:h.x,y:h.y-20,vx:rnd(-30,30),vy:rnd(0,60),t:.5,T:.5,c:['#facc32','#f48020','#fff4dc'][Math.floor(Math.random()*3)],s:8,g:0,f:2});colore(h.x,h.y-30,120)}}
  for(const f of meca.facades){const dans=h.x>f.a*T-6&&h.x<(f.b+1)*T-14&&h.y>f.c*T&&h.y<(f.d+1)*T+4;if(dans&&f.o==1)bip(220,330,.4,'sine',.06);f.o=clamp(f.o+(dans?-3:2)*dt,.12,1)}}
function trouveDisque(i){const r=royaumeDe(N.id);trouveSecret(i,h);if(!sauve.disques.includes(r)){sauve.disques.push(r);enregistre()}annonce('Un disque perdu ! +5',['Au refuge, sur le gramophone','près du banc de l’entrée']);[392,523,659,784,1046].forEach((f,k)=>bip(f,f,.3,'triangle',.09,k*.12))}
function pasHorloge(dt){const m=meca,a=m.horloge;m.horloge+=dt;for(let i=1;i<9;i++)if(a<i*.45&&m.horloge>=i*.45){const x=N.horloge*T+rnd(-420,420),y=solEn(N.horloge)*T-rnd(200,430);boum(x,y,170,50);bip(i%2?523:392,i%2?523:392,.5,'sine',.12)}}
/* ---------- dessin : sous le voile gris, puis par-dessus ---------- */
function mecasNiveau(){N.secrets.forEach(([a,,,d,s],i)=>{if(s!='echo'||!aLEcran(a*T,200))return;const x=(a+.5)*T,y=(d+1)*T+3;obj('gramophone',x,y);if(secretsVus.includes(i))disqueQuiTourne(x+4,y-124+(calme?0:Math.sin(temps*2)*4),22)});
  if(!meca)return;if(N.horloge)dessineHorloge();
  for(const[a,b,r,n,v]of N.trappes||[])if((meca.pos[n]||0)!=v){X.strokeStyle='rgba(255,244,220,.35)';X.lineWidth=3;X.setLineDash([9,9]);X.strokeRect(a*T+3,r*T+3,(b-a+1)*T-6,18);X.setLineDash([])}
  for(const g of meca.grilles){const n=(g.b-g.a+1)*T,q=clamp(g.t*1.6,0,1);if(q>=1||!aLEcran(g.x*T,120))continue;const x=g.x*T,y=g.a*T,l=n*(1-q);X.fillStyle='#2b101c';X.fillRect(x+2,y,44,l);for(const[o,c]of[[7,'#a8743a'],[20,'#d89a48'],[33,'#a8743a']]){X.fillStyle=c;X.fillRect(x+o,y,8,l)}for(let k=l-30;k>0;k-=96){X.fillStyle='#2b101c';X.fillRect(x-3,y+k-3,54,20);X.fillStyle='#e8b45c';X.fillRect(x,y+k,48,14)}
    const reste=meca.torches.filter(t=>t.g==g.g);reste.forEach((t,i)=>{const yy=y+l-150-i*34;X.fillStyle='#2b101c';X.fillRect(x+10,yy-3,28,28);X.fillStyle=t.ok?'#ffd84a':'#5a5470';X.fillRect(x+13,yy,22,22)})}
  for(const j of meca.jets)if(aLEcran(j.x,120))obj('chaudiere',j.x+14,j.y+3,.74);
  for(const v of meca.leviers){if(!aLEcran(v.x,120))continue;const p=meca.pos[v.n]||0;X.save();X.translate(v.x,v.y-18);X.rotate(p?.62:-.62);X.fillStyle='#2b101c';X.fillRect(-6,-58,12,58);X.fillStyle='#d89a48';X.fillRect(-3,-56,6,54);X.fillStyle='#2b101c';X.fillRect(-13,-76,26,26);X.fillStyle=p?'#4fe0c0':'#ec4e3e';X.fillRect(-10,-73,20,20);X.restore();obj('engrenage2',v.x,v.y+4,1.05)}
  for(const t of meca.torches)if(aLEcran(t.x,120))obj(t.ok?'torche':'torcheOff',t.x,t.y+3);
  for(const c of meca.canons)if(aLEcran(c.x,200)){const k=c.t>0?1+Math.sin(temps*60)*.03:1;X.save();X.translate(Math.round(c.x),c.y+4);X.rotate(.1*Math.sign(c.vx));X.scale(k,1);obj('mortier',0,0,.62);X.restore()}
  for(const f of meca.facades){X.globalAlpha=f.o;for(let x=f.a;x<=f.b;x++)for(let y=f.c;y<=f.d;y++){X.fillStyle='#2a0f14';const v=map[y][x];map[y][x]=1;bloc(1,x,y,x*T,y*T);map[y][x]=v}X.globalAlpha=1}}
function mecasDessus(){if(!meca)return;X.save();
  for(const j of meca.jets){if(!aLEcran(j.x,120))continue;const y0=j.y-70;if(j.bientot&&Math.random()<.5)parts.push({x:j.x+rnd(-8,8),y:y0,vx:rnd(-20,20),vy:-90,t:.4,T:.4,c:'#e8f4ff',s:9,g:0,f:1});if(!j.on)continue;
    const l=y0-j.haut+30;for(let i=0;i<13;i++){const q=(temps*1.5+i/13)%1,w=22+q*30;X.globalAlpha=.42*(1-q*.75);X.fillStyle=i%3?'#e8f4ff':'#bcd8f4';X.fillRect(Math.round((j.x+Math.sin(i*2.4+temps*5)*9-w/2)/3)*3,Math.round((y0-q*l)/3)*3,Math.round(w/3)*3,Math.round((26+q*22)/3)*3)}X.globalAlpha=1}
  for(const t of meca.torches){if(!aLEcran(t.x,120))continue;if(t.ok){X.globalCompositeOperation='lighter';X.drawImage(LUEUR,t.x-70,t.y-160,140,140);X.globalCompositeOperation='source-over';const r=meca.minutes[t.g];if(r){const q=r/N.minutes[t.g];X.fillStyle='#1d1a3d';X.fillRect(t.x-24,t.y-128,48,10);X.fillStyle=q<.3?'#ec4e3e':'#ffd84a';X.fillRect(t.x-21,t.y-125,42*q,4)}}
    else if(!calme&&Math.floor(temps*2+t.x)%3==0)obj('etincelle',t.x,t.y-84,.42)}
  for(const c of meca.canons)if(aLEcran(c.x,200)&&!h.mortier&&Math.abs(h.x-c.x)<150&&Math.abs(h.y-c.y)<30){X.font='26px VT323,monospace';X.textAlign='center';X.lineWidth=5;X.lineJoin='round';X.strokeStyle='#1d1a3d';const m='Allume la mèche !',y=c.y-122+(calme?0:Math.sin(temps*4)*3);X.strokeText(m,c.x,y);X.fillStyle='#facc32';X.fillText(m,c.x,y)}
  X.restore()}
function mecasConsigne(){if(!meca||etat!='jeu'||parle||scene||lecon||annonceT>0)return;const g=Object.keys(meca.minutes)[0];if(!g){const p=meca.grilles.find(p=>!p.ok&&Math.abs(p.x*T+T/2-h.x)<3*T&&h.y>p.a*T&&h.y<(p.b+2)*T),l=p?meca.torches.filter(t=>t.g==p.g):[],loin=l.filter(t=>!t.ok&&Math.abs(t.x-h.x)>VW/2).length; // devant une grille fermée : dire s'il reste des torches hors de l'écran
    if(loin)bandeau(loin>1?loin+' torches sont plus loin en arrière':'Une torche est plus loin en arrière',l.filter(t=>t.ok).length,l.length);return}const l=meca.torches.filter(t=>t.g==g);bandeau('Vite ! Encore '+Math.ceil(meca.minutes[g])+' s',l.filter(t=>t.ok).length,l.length)}
function disqueQuiTourne(x,y,r){X.save();X.translate(x,y);X.fillStyle='#1d1a3d';X.beginPath();X.arc(0,0,r+3,0,7);X.fill();X.fillStyle='#3a3470';X.beginPath();X.arc(0,0,r,0,7);X.fill();X.rotate(calme?0:temps*3);X.fillStyle='#8f86d8';X.fillRect(-r*.8,-2,r*.5,4);X.fillRect(r*.3,-2,r*.5,4);X.fillStyle='#ff5a8a';X.beginPath();X.arc(0,0,r*.34,0,7);X.fill();X.fillStyle='#fff4dc';X.fillRect(-2,-2,4,4);X.restore()}
function dessineHorloge(){const x=N.horloge*T+24,y=solEn(N.horloge)*T-250;if(!aLEcran(x,300))return;const[a,w,hh,im]=OBJETS.engrenage,t=meca.horloge,r=t?t*.5:0;
  for(const[dx,dy,k,s]of[[0,0,3.3,1],[190,120,1.7,-1.9],[-185,130,1.5,-2.1]]){X.save();X.translate(x+dx,y+dy);X.rotate(calme?0:r*s);X.scale(k,k);if(im.complete)X.drawImage(im,a,0,w,hh,-w/2,-hh/2,w,hh);X.restore()}
  X.fillStyle='#2b101c';X.beginPath();X.arc(x,y,112,0,7);X.fill();X.fillStyle='#fff0c8';X.beginPath();X.arc(x,y,102,0,7);X.fill();X.fillStyle='#6a3420';for(let i=0;i<12;i++){X.save();X.translate(x,y);X.rotate(i*Math.PI/6);X.fillRect(-4,-94,8,i%3?12:22);X.restore()}
  for(const[l,w2,v]of[[52,12,.35],[78,8,4.2]]){X.save();X.translate(x,y);X.rotate(t?t*v:l==52?-.9:.5);X.fillStyle='#2b101c';X.fillRect(-w2/2,-l,w2,l+12);X.restore()}X.fillStyle='#d02630';X.beginPath();X.arc(x,y,12,0,7);X.fill()}
/* ---------- au refuge : les disques perdus changent la musique ---------- */
const GRAMO=72.7;let disqueRefuge=null; // sur la place, juste à gauche du banc où l'on arrive
function annonceDisques(){const n=sauve.disques.length;if(n>(sauve.disquesVus||0)){nouvelles.push('Un disque à écouter !');sauve.disquesVus=n;enregistre()}}
function lieuDisques(){if(!sauve.disques.length||fetons>0||Math.abs(GRAMO*T-h.x)>66)return null;return{nom:disqueRefuge?'Changer de disque':'Écouter un disque',x:GRAMO*T,y:122,fait(){const l=[null,...sauve.disques];disqueRefuge=l[(l.indexOf(disqueRefuge)+1)%l.length];Musique.depuisLeDebut();annonce(disqueRefuge?'♪ '+LIEUX[disqueRefuge].court:'♪ Le refuge',sauve.musique?[]:['La musique est coupée :','touche la note en haut'])}}}
function dessineGramophone(){if(!sauve.disques.length||!aLEcran(GRAMO*T,200))return;obj('gramophone',GRAMO*T,11*T+3,.9);if(disqueRefuge)disqueQuiTourne(GRAMO*T,11*T-104+(calme?0:Math.sin(temps*2)*3),15)}
