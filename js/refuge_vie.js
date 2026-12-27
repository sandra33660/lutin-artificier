/* La vie du refuge : s'asseoir sur un banc, les créatures qui jouent à deux, la fête autour de la fontaine.
   JEUX : [créature, créature, jeu]
     course  elles se poursuivent, puis échangent les rôles     rebond  concours de sauts, chacune son tour
     ronde   la première vole autour de la seconde               calin   blotties l'une contre l'autre */
const JEUX=[['flamme','lave','calin'],['scarabee','automate','course'],['fusee','bombe','ronde'],['bonbon','guimauve','rebond'],['chauve','golem','ronde'],['crabe','golem','calin'],['papillon','ronce','ronde'],['champignon','herisson','course'],['papillon','champignon','ronde'],['luciole','mouton','ronde'],['fantome','ombre','ronde'],['mouton','ombre','calin'],['fennec','gecko','course'],['fennec','epineux','rebond'],['solaire','epineux','course']];
// quand on s'assoit, deux amies viennent jouer devant le banc, même de loin
const VISITES=[['guimauve','herisson','rebond'],['golem','flamme','calin'],['champignon','bonbon','course'],['macaron','bombe','ronde'],['scarabee','crabe','course'],['golem','herisson','calin'],['mouton','guimauve','rebond'],['ombre','flamme','calin'],['luciole','herisson','ronde'],['fennec','bonbon','course'],['epineux','golem','calin']];
const BANCS=[75,88.5],PANNEAU=64,DUREE_FETE=24;
let duos=[],prochainDuo=3,fetons=0,fanions=0,prochainTir=0,arrive=false;
const libreDeJouer=r=>r&&['balade','pause','jeu'].includes(r.fait);
const trouve=k=>residents.find(r=>r.k==k);
const horsVue=x=>x<cam.x-90||x>cam.x+VW+90;
const aFeter=()=>ORDRE.filter(id=>restaure(id)>=100);
function prepareRefugeVivant(){arrive=true;duos=[];prochainDuo=3;fetons=fanions=0;const n=aFeter().filter(id=>!sauve.feteRefuge.includes(id));
  if(n.length){sauve.feteRefuge.push(...n);enregistre();fetons=DUREE_FETE+1;centreFete=CENTRE_FETE;nouvelles.unshift(n.length>1?'Le refuge fait la fête !':'Fête : '+LIEUX[n[0]].court+' à 100 % !')}}
/* ---------- à deux ---------- */
function joue(a,b,jeu,x){const loin=(r,c)=>{if(horsVue(r.x)&&!horsVue(c))r.x=c<cam.x+VW/2?cam.x-80:cam.x+VW+80;r.fait='duo';r.saut=0};loin(a,x);loin(b,x);const d={a,b,jeu,x,t:0,dure:rnd(8,12),pret:false};duos.push(d);return d}
function vaVers(r,x,dt,v=130){const e=x-r.x;if(Math.abs(e)<5)return true;r.d=Math.sign(e);r.x+=r.d*Math.min(Math.abs(e),v*dt);r.bouge=true;return false}
const vole=r=>!!ENNEMIS[r.k].vol;
function pasDuos(dt){
  if(arrive){arrive=false;cam.x=clamp(h.x+h.d*70-VW/2,0,W*T-VW)} // la caméra est là dès l'arrivée : « hors de vue » veut dire quelque chose
  prochainDuo-=dt;if(prochainDuo<=0&&fetons<=0&&manche?.nom!='cache'){prochainDuo=rnd(3,6);
    if(duos.length<2){const l=JEUX.map(([a,b,j])=>[trouve(a),trouve(b),j]).filter(([a,b])=>libreDeJouer(a)&&libreDeJouer(b)&&Math.abs(b.x-h.x)<VW*1.2);if(l.length){const[a,b,j]=l[Math.floor(Math.random()*l.length)],m=j=='course'?160:70;joue(a,b,j,clamp((a.x+b.x)/2,Math.max(a.f.de,b.f.de)*T+m,Math.min(a.f.a,b.f.a)*T-m))}}}
  for(const d of duos){const{a,b,jeu,x}=d;if(a.fait!='duo'||b.fait!='duo'){d.fini=true;for(const r of[a,b])if(r.fait=='duo')choisit(r);continue}
    a.saut=b.saut=0;a.bouge=b.bouge=false;const sol=11*T,ecart=jeu=='calin'?(ENNEMIS[a.k].l||24)+(ENNEMIS[b.k].l||24)-4:jeu=='rebond'?76:70;
    if(!d.pret){const pa=vaVers(a,jeu=='ronde'?x:x-ecart/2,dt),pb=vaVers(b,jeu=='ronde'?x:x+ecart/2,dt);d.pret=pa&&pb}
    else{d.t+=dt;const t=d.t;
      if(jeu=='course'){const mene=t<d.dure/2?[a,b]:[b,a],s=mene[0]==a?1:-1,p=q=>x+Math.sin(q)*150*s;mene.forEach((r,i)=>{const c=p(t*1.5-i*.55);vaVers(r,c,dt,260);r.saut=Math.abs(Math.sin(t*7+i))*7;r.bouge=true})}
      else if(jeu=='rebond'){a.d=1;b.d=-1;const q=t*1.5%2;a.saut=q<1?Math.sin(q*Math.PI)*46:0;b.saut=q>=1?Math.sin((q-1)*Math.PI)*62:0;if(Math.floor(t*1.5)!=Math.floor((t-dt)*1.5)&&!horsVue(x))bip(q<1?300:360,q<1?520:640,.1,'sine',.04)}
      else if(jeu=='ronde'){a.x=x+Math.sin(t*2)*74;a.d=Math.cos(t*2)>0?1:-1;a.bouge=true;b.d=a.x>b.x?1:-1;b.saut=Math.abs(Math.sin(t*3))*16}
      else{a.d=1;b.d=-1}
      if(jeu=='calin'&&Math.floor(t/2.4)!=Math.floor((t-dt)/2.4))a.tendre=temps;
      if(t>d.dure){d.fini=true;a.tendre=temps;for(const r of[a,b]){r.fait='pause';r.reste=rnd(1,2.5)}}}
    for(const r of[a,b])r.y=sol-(vole(r)?jeu=='ronde'&&r==a&&d.pret?95+Math.cos(d.t*4)*22:110:0)-r.saut}
  duos=duos.filter(d=>!d.fini)}
/* ---------- le banc ---------- */
function assois(x){h.assis=x;h.x=x*T+24;h.y=11*T-27;h.vx=h.vy=0;h.d=Math.sign(82*T-h.x);h.att=h.tir=h.buf=0;h.visite=2.2;document.body.classList.add('assis');bip(330,440,.2,'triangle',.06)}
function leve(){if(!h.assis)return;h.assis=0;h.y=11*T;h.sol=true;h.mixe=false;document.body.classList.remove('assis')}
function pasBanc(dt){ // appelé à la place du déplacement
  if(Actions.tenue('gauche')||Actions.tenue('droite')||h.buf>0){leve();return}
  h.change=Math.max(0,h.change-dt);if(fetons>0||h.mixe)return;h.visite-=dt;if(h.visite>0)return;h.visite=rnd(7,11);
  if(duos.some(d=>d.visite))return;const l=VISITES.map(([a,b,j])=>[trouve(a),trouve(b),j]).filter(([a,b])=>libreDeJouer(a)&&libreDeJouer(b));
  if(l.length){const[a,b,j]=l[Math.floor(Math.random()*l.length)];joue(a,b,j,h.x+(h.assis<82?-1:1)*(j=='course'?190:140)).visite=true}}
/* ---------- la fête ---------- */
function lanceFete(){if(fetons>0)return;sauve.jeux.fete=1;enregistre();fetons=DUREE_FETE;annonce('Le refuge fait la fête !');[523,659,784,1046].forEach((f,i)=>bip(f,f,.2,'triangle',.08,i*.1))}
function rassemble(){if(!h.mixe)leve();duos=[];residents.forEach((r,i)=>{r.fait='fete';r.saut=0;const n=residents.length,q=n>1?i/(n-1):.5,x=((q<.5?74.5+q*2*5.2:84.4+(q-.5)*2*5.4)+centreFete-CENTRE_FETE)*T;r.cible=x;if(horsVue(r.x)&&Math.abs(r.x-x)>VW)r.x=x<centreFete*T?Math.min(x,cam.x-80):Math.max(x,cam.x+VW+80)})}
function pasFete(dt){
  fanions=clamp(fanions+(fetons>0?dt:-dt),0,1);if(fetons<=0)return;if(!residents.some(r=>r.fait=='fete'))rassemble();fetons-=dt;
  residents.forEach((r,i)=>{if(r.fait!='fete')return;r.saut=0;r.bouge=false;if(vaVers(r,r.cible,dt,Math.max(190,Math.abs(r.cible-r.x)/2))){r.d=r.x<centreFete*T?1:-1;r.saut=Math.abs(feteDJ()?Math.sin((rythme+(i%2?.5:0))*Math.PI/(i%3?1:2)):Math.sin(temps*(4.2+i%3*.5)+i))*(vole(r)?16:30);if(feteDJ()&&Math.floor(rythme/4+i/3)%2)r.d*=-1}r.y=11*T-(vole(r)?120+i%3*28:0)-r.saut});
  prochainTir-=dt;if(prochainTir<=0&&fetons>2&&Math.abs(h.x-centreFete*T)<VW){prochainTir=rnd(.7,1.3);const x=centreFete*T+rnd(-420,420),y=11*T-rnd(330,480),cs=PALETTES[Math.floor(Math.random()*5)],n=calme?14:34;
    for(let i=0;i<n;i++){const a=i/n*6.283,v=150+i%3*60;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.6,1.1),T:1.1,c:cs[i%2],s:6,g:120,f:2.4})}feux.push({x,y:y-40,t:0});bip(rnd(300,420),rnd(900,1300),.22,'triangle',.04);bruit(.25,.07,1400)}
  if(!calme&&Math.random()<dt*22)parts.push({x:cam.x+rnd(0,VW),y:cam.y-6,vx:rnd(-30,30),vy:rnd(60,120),t:3.4,T:3.4,c:['#facc32','#ff5a8a','#4fe0c0','#fff4dc','#7ab4ff'][Math.floor(Math.random()*5)],s:6,g:0,f:0});
  for(const f of feux)f.t+=dt;feux=feux.filter(f=>f.t<.7);
  if(fetons<=0&&h.mixe)leve();if(fetons<=0)for(const r of residents)if(r.fait=='fete')choisit(r)}
function dessineFanions(){ // guirlande de fanions, tendue devant l'arbre pendant la fête
  if(fanions<=0)return;const x0=(centreFete-8.4)*T,x1=(centreFete+9.4)*T,y0=11*T-300,n=22,cs=['#facc32','#ff5a8a','#4fe0c0','#f48020','#7ab4ff'];X.globalAlpha=fanions;
  const p=i=>{const q=i/n,s=q*2%1;return[x0+(x1-x0)*q,y0+Math.sin(s*Math.PI)*52+(calme?0:Math.sin(temps*2+i*.7)*3)]};
  X.strokeStyle='#4a2412';X.lineWidth=4;X.beginPath();for(let i=0;i<=n;i++)X.lineTo(...p(i));X.stroke();
  for(let i=0;i<n;i++){const[a,b]=p(i),[c,d]=p(i+1),x=Math.round((a+c)/2/3)*3,y=Math.round((b+d)/2/3)*3;for(let l=0;l<9;l++){const w=13-l*1.4;X.fillStyle='#2b101c';X.fillRect(x-w-3,y+l*3,w*2+6,3);X.fillStyle=cs[i%5];X.fillRect(x-w,y+l*3,w*2,3)}}X.globalAlpha=1}
/* ---------- le bouton cœur : ce qu'on peut faire ici, s'il n'y a pas de créature tout près ---------- */
function lieuProche(){if(h.assis||!h.sol)return null;const q=lieuBerto();if(q||manche)return q;const b=BANCS.find(x=>Math.abs(x*T+24-h.x)<62);if(b)return{nom:'S’asseoir',x:b*T+24,y:128,fait:()=>assois(b)};
  if(fetons<=0&&aFeter().length&&Math.abs(PANNEAU*T+24-h.x)<70)return{nom:'Faire la fête',x:PANNEAU*T+24,y:178,fait:()=>{centreFete=CENTRE_FETE;lanceFete()}};return null}
function dessineLieu(){const l=etat=='jeu'&&!parle&&(lieuBerto()||h.sol&&!h.assis&&!manche&&lieuDisques()||!proche()&&lieuProche());if(!l||l.muet)return;X.textAlign='center';X.font='28px VT323,monospace';const y=11*T-l.y+(calme?0:Math.sin(temps*4)*3),w=X.measureText(l.nom).width+20;X.fillStyle='#1d1a3d';X.fillRect(Math.round(l.x-w/2),Math.round(y-24),Math.round(w),33);X.fillStyle='#facc32';X.fillText(l.nom,l.x,y)}
