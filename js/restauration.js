/* Le cœur du jeu : rendre ses couleurs au monde.
   Une "tache" perce le voile gris. Chaque héros a sa forme :
     rond     tache simple
     gerbe    étoile de feu d'artifice (artificier)
     flocon   étoile de givre à six branches (bonhomme de neige)
     entaille longue coupure (ninja), centrée en x,y, d'angle a
   Le pourcentage d'un niveau compte les couleurs, les étincelles, les créatures sauvées et les secrets. */
const POIDS={couleurs:50,etincelles:20,creatures:15,secrets:15};
let taches=[],zones=[],totaux={},secretsVus=[];
function prepareRestauration(){ // à appeler une fois le niveau chargé, avant de retirer ce qui est déjà pris
  taches=[];secretsVus=[];zones=[];
  for(let x=0;x<W;x++)for(let y=1;y<H;y++)if(at(x,y)&&at(x,y)<5&&!at(x,y-1)&&!N.creux.some(([a,b,c,d])=>x>=a&&x<=b&&y-1>=c&&y-1<=d))zones.push({x:x*T+24,y:y*T-20,ok:false});
  totaux={etincelles:etinc.length,creatures:ennemis.length,secrets:N.secrets.length}}
function couvre(t,x,y){const dx=x-t.x,dy=y-t.y;
  if(t.f!='entaille')return dx*dx+dy*dy<(t.R*.85)**2;
  const c=Math.cos(t.a),s=Math.sin(t.a);return Math.abs(dx*c+dy*s)<t.R*.9&&Math.abs(dy*c-dx*s)<t.R*.24+26}
function colore(x,y,R,f='rond',a=0){
  if(taches.some(t=>t.f==f&&t.R>=R&&Math.abs(t.a-a)<.2&&Math.hypot(t.x-x,t.y-y)<R*(f=='entaille'?.18:.3)))return; // déjà coloré ici
  const t={f,x:Math.round(x),y:Math.round(y),r:0,R:Math.round(R),a};taches.push(t);
  if(!finT)for(const z of zones)if(!z.ok&&couvre(t,z.x,z.y))z.ok=true}
function detail(){const part=(n,t)=>t?n/t:1;return{
  couleurs:part(zones.filter(z=>z.ok).length,zones.length),etincelles:part(pris.length,totaux.etincelles),
  creatures:part(sauves.length,totaux.creatures),secrets:part(secretsVus.length,totaux.secrets)}}
function pourcent(){if(N.paisible)return Math.floor(lumiere()*100+1e-6);const d=detail();if(N.ecole)return Math.floor(d.couleurs*100+1e-6);let s=0;for(const k in POIDS)s+=POIDS[k]*d[k];return Math.floor(s+1e-6)}
function trouveSecret(i,p){const[a,b,c,d]=N.secrets[i],x=(a+b+1)/2*T,y=(d+1)*T;secretsVus.push(i);score+=5;p.vie=Math.max(p.vie,Math.min(vieMax(),p.vie+1));annonce('Secret découvert ! +5');
  colore(x,(c+d+1)/2*T,(b-a+3)*T*.6);if(N.theme=='foret')petales.push({x,y:y-30,t:0});
  for(let k=0;k<18;k++)parts.push({x,y:y-24,vx:rnd(-150,150),vy:rnd(-360,-120),t:rnd(.6,1.1),T:1.1,c:k%2?'#facc32':'#fff4dc',s:6,g:520,f:1});[523,659,784,1046].forEach((f,k)=>bip(f,f,.16,'square',.05,k*.09))}
function chercheSecrets(p){N.secrets.forEach(([a,b,c,d,graine],i)=>{const x=p.x/T,y=(p.y-10)/T;if(!graine&&!secretsVus.includes(i)&&x>a&&x<b+1&&y>c&&y<d+1)trouveSecret(i,p)})}
function eveilleGraine(p){ // les racines du Gardien, lancées vers une graine endormie toute proche ; renvoie true si elles ont servi
  const i=N.secrets.findIndex(([a,,,d,graine],i)=>graine=='graine'&&!secretsVus.includes(i)&&Math.abs((d+1)*T-p.y)<100&&((a+.5)*T-p.x)*p.d>-30&&((a+.5)*T-p.x)*p.d<230);if(i<0)return false;
  const[a,,,d]=N.secrets[i],x=(a+.5)*T,y=(d+1)*T;trouveSecret(i,p);annonce('La graine s\u2019éveille ! +5');colore(x,y-60,330);petales.push({x,y:y-50,t:0},{x:x-70,y:y-20,t:-.12},{x:x+70,y:y-20,t:-.12});
  bruit(.3,.12,700);bip(150,900,.6,'triangle',.09);if(!sauve.graines.includes(royaumeDe(N.id))){sauve.graines.push(royaumeDe(N.id));enregistre()}return true}
/* sauvegarde compacte */
const plieRestauration=()=>({taches:taches.slice(-500).map(t=>[t.f,t.x,t.y,t.R,+t.a.toFixed(2)]),zones:zones.map(z=>z.ok?1:0).join(''),secrets:[...secretsVus]});
function deplieRestauration(r){if(!r||!Array.isArray(r.taches)||typeof r.zones!='string'||!Array.isArray(r.secrets))return;
  taches=r.taches.filter(t=>Array.isArray(t)&&t.slice(1).every(Number.isFinite)).map(([f,x,y,R,a])=>({f,x,y,R,a,r:R}));
  if(r.zones.length==zones.length)zones.forEach((z,i)=>z.ok=r.zones[i]=='1');secretsVus=r.secrets.filter(i=>N.secrets[i])}
/* dessin d'une tache dans le masque (x, y, r en pixels du masque) */
const TAMPONS={}; // les étoiles et flocons sont dessinés une seule fois, puis copiés : bien plus léger sur téléphone
function perce(g,t,x,y,r){
  if(t.f!='gerbe'&&t.f!='flocon'){trace(g,t,x,y,r);return}
  const v=t.f=='gerbe'?Math.abs(t.x)%4:0,k=t.f+v;
  if(!TAMPONS[k]){const c=TAMPONS[k]=document.createElement('canvas');c.width=c.height=160;trace(c.getContext('2d'),{f:t.f,x:v*1.7},80,80,68)}
  g.globalAlpha=1;const l=r*80/68;g.drawImage(TAMPONS[k],x-l,y-l,l*2,l*2)}
function trace(g,t,x,y,r){
  if(t.f=='entaille'){g.save();g.translate(x,y);g.rotate(t.a);
    for(const[k,o]of[[.34,.45],[.25,1]]){g.globalAlpha=o;g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*k*2,r,0);g.quadraticCurveTo(0,r*k*2,-r,0);g.fill()}g.restore();return}
  if(t.f=='gerbe'){g.save();g.translate(x,y);
    for(const[k,o]of[[1,.45],[.86,1]]){g.globalAlpha=o;g.beginPath();for(let i=0;i<28;i++){const q=i*Math.PI/14+t.x%7,R=r*k*(i%2?.66:i%4?1.12:.98);g.lineTo(Math.cos(q)*R,Math.sin(q)*R)}g.fill()}g.restore();return}
  if(t.f=='flocon'){g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r*.55,0,7);g.fill();
    for(const[k,o]of[[1.1,.45],[.95,1]]){g.globalAlpha=o;for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3+Math.PI/6);g.beginPath();g.moveTo(r*.3,-r*.16);g.lineTo(r*.62,-r*.1);g.lineTo(r*.78,-r*.27);g.lineTo(r*.84,-r*.1);g.lineTo(r*k,0);g.lineTo(r*.84,r*.1);g.lineTo(r*.78,r*.27);g.lineTo(r*.62,r*.1);g.lineTo(r*.3,r*.16);g.fill();g.restore()}}g.restore();return}
  const d=g.createRadialGradient(x,y,r*.6,x,y,r);d.addColorStop(0,'#000');d.addColorStop(1,'transparent');g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);g.fillStyle='#000'}
