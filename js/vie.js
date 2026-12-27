/* La vie qui revient : là où le monde a retrouvé ses couleurs, des fleurs poussent et des papillons arrivent.
   Les fleurs suivent les zones de restauration.js, donc une partie reprise les retrouve toutes seules.
   Tous les 10 % de restauration, des oiseaux traversent le ciel (sauf sous terre). */
const VIE=image('vie'); // cases de 64 x 56 : voir outils/decoupe_cavernes.py
// une fleur = ses cases [colonne, ligne], de la pousse à la fleur ouverte
const ROSE=l=>[0,1,2,3,4,5].map(c=>[c,l]),CRISTAL=l=>[0,1,2,3].map(c=>[c,l]);
const FLEURS={village:[ROSE(5),ROSE(6),ROSE(7)],confiseries:[ROSE(5),ROSE(5),ROSE(6)],cavernes:[CRISTAL(8),CRISTAL(9),CRISTAL(8)]};
const LUCIOLES={melodies:.7,songes:.8,village:.45,confiseries:0,cavernes:.65,foret:.6}; // part de lucioles parmi les papillons
const caseVie=([c,l],x,y,d=1,k=1)=>{if(!VIE.complete)return;X.save();X.translate(Math.round(x),Math.round(y));X.scale(d*k,k);X.drawImage(VIE,c*64,l*56,64,56,-32,-54,64,56);X.restore()};
let oiseaux=[],palier=0;
const PAPILLONS_MAX=16;
let papillons=[];
const hasard=i=>{const v=Math.sin(i*127.1+11.7)*43758.5;return v-Math.floor(v)}; // toujours pareil pour une même zone
function prepareVie(){papillons=[];oiseaux=[];palier=Math.floor(pourcent()/10);zones.forEach((z,i)=>{z.vie=z.ok?1:0;z.pap=false;const r=hasard(i);
  z.fleur=at(Math.floor(z.x/T),Math.floor((z.y+30)/T))!=4&&r<.42?{k:Math.floor(hasard(i+500)*3),dx:Math.round((hasard(i+900)-.5)*26)}:null})}
function pasVie(dt){
  const q=Math.floor(pourcent()/10);if(q>palier){palier=q;if(!calme&&!N.plafond)for(let i=0;i<3;i++)oiseaux.push({x:cam.x-60-i*70-rnd(0,30),y:cam.y+VH*rnd(.15,.4),t:rnd(0,3),v:rnd(190,240)})}
  oiseaux=oiseaux.filter(o=>{o.t+=dt;o.x+=o.v*dt;o.y+=Math.sin(o.t*2.4)*26*dt-8*dt;return o.x<cam.x+VW+400});
  for(let i=0;i<zones.length;i++){const z=zones[i];if(!z.ok||!z.fleur)continue;
    if(z.vie<1)z.vie=Math.min(1,z.vie+dt*(.55+hasard(i+77)*.5));
    // un papillon pour une fleur sur trois, quand elle est ouverte et près du héros
    if(!calme&&z.vie>=1&&!z.pap&&papillons.length<PAPILLONS_MAX&&hasard(i+300)<.34&&Math.abs(z.x-h.x)<VW*.7){z.pap=true;papillons.push({z,x:z.x+rnd(-60,60),y:z.y-rnd(60,170),k:Math.floor(hasard(i+40)*4),luc:hasard(i+60)<(LUCIOLES[royaumeDe(N.id)]||0),t:rnd(0,9),a:0})}}
  papillons=papillons.filter(p=>{p.t+=dt;p.a=Math.min(1,p.a+dt*1.5);
    const bx=p.z.x+Math.sin(p.t*.7)*70+Math.sin(p.t*1.9)*22,by=p.z.y-62+Math.sin(p.t*1.3)*34+Math.sin(p.t*3.1)*8;
    let vx=(bx-p.x)*1.4,vy=(by-p.y)*1.4;const dx=p.x-h.x,dy=p.y-(h.y-40),d=Math.hypot(dx,dy)||1;
    if(d<95){vx+=dx/d*240;vy+=dy/d*200-60} // s'écarte du héros
    p.x+=vx*dt;p.y+=vy*dt;p.d=vx<0?-1:1;
    if(Math.abs(p.z.x-h.x)>VW){p.z.pap=false;return false}return true})}
function dessineFleurs(){const l=FLEURS[royaumeDe(N.id)]||FLEURS.village;
  for(const z of zones){if(!z.fleur||!z.vie||z.x<cam.x-60||z.x>cam.x+VW+60)continue;
    const f=l[z.fleur.k],etape=Math.min(f.length-1,Math.floor(z.vie*f.length)),reste=z.vie<1?z.vie*f.length%1:1,pousse=.8+.2*Math.min(1,reste*4),x=z.x+z.fleur.dx,pres=Math.abs(h.x-x)<30&&Math.abs(h.y-z.y-20)<30?clamp(h.vx/900,-.3,.3):0;
    X.save();X.translate(Math.round(x),Math.round(z.y+22));X.transform(1,0,-(calme?0:Math.sin(temps*1.7+z.x*.02)*.07)-pres,1,0,0);caseVie(f[etape],0,0,1,pousse);X.restore()}}
function dessinePapillons(){
  for(const o of oiseaux)caseVie([2+(Math.floor(o.t*9)&3),4],o.x,o.y);
  for(const p of papillons){X.globalAlpha=p.a;if(p.luc){const g=.5+.5*Math.sin(p.t*3);X.globalAlpha=p.a*.45*g;X.globalCompositeOperation='lighter';X.fillStyle='#b07820';X.beginPath();X.arc(p.x-p.d*4,p.y+6,20,0,7);X.fill();X.globalCompositeOperation='source-over';X.globalAlpha=p.a;caseVie([g>.5?1:0,4],p.x,p.y+18,p.d,.8)}else caseVie([Math.floor(p.t*11)&3,p.k],p.x,p.y+18,p.d,.8)}X.globalAlpha=1}

/* Les machines qui se réveillent : lanternes, torches et engrenages du décor s'allument quand la couleur revient à leurs pieds. */
const MACHINES={lampe:{off:'lampeOff',x:14,y:46},torche:{off:'torcheOff',x:0,y:88},engrenage:{tourne:true},fourneau:{x:8,y:32},lanterne:{x:-16,y:52},lanterneBois:{x:26,y:98},champiBleu:{x:0,y:70}};
let machines=[];
function prepareMachines(){machines=(N.decor||[]).filter(([n])=>MACHINES[n]).map(([n,x])=>{const c=Math.floor(x),y=solEn(c);return{n,x:x*T+24,y:y*T,m:MACHINES[n],z:zones.find(z=>z.x==c*T+24&&z.y==y*T-20),a:0,r:0}})}
function pasMachines(dt){for(const m of machines){if(!m.z?.ok)continue;
  if(!m.a&&m.vu===false){bip(m.m.tourne?180:700,m.m.tourne?320:1050,.18,'triangle',.05);for(let i=0;i<8;i++)parts.push({x:m.x+(m.m.x||0),y:m.y-(m.m.y||50),vx:rnd(-90,90),vy:rnd(-120,20),t:.6,T:.6,c:i%2?'#ffd84a':'#fff4dc',s:6,g:120,f:2})}
  m.a=Math.min(1,m.a+dt*2);if(!calme)m.r+=dt*m.a*1.3}
  for(const m of machines)m.vu=!!m.z?.ok}
function dessineMachine(m){const[a,w,hh,im]=OBJETS[m.n];
  if(m.m.tourne){if(im.complete){X.save();X.translate(Math.round(m.x),Math.round(m.y-hh/2+4));X.rotate(m.r);X.drawImage(im,a,0,w,hh,-w/2,-hh/2,w,hh);X.restore()}}
  else obj(m.a?m.n:m.m.off||m.n,m.x,m.y+3)}
const LUEUR=document.createElement('canvas');LUEUR.width=LUEUR.height=70;{const g=LUEUR.getContext('2d'),d=g.createRadialGradient(35,35,2,35,35,35);d.addColorStop(0,'rgba(255,170,60,.42)');d.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=d;g.fillRect(0,0,70,70)}
function dessineLueurs(){X.globalCompositeOperation='lighter';for(const m of machines)if(m.a&&m.m.y&&Math.abs(m.x-cam.x-VW/2)<VW/2+90){const x=m.x+m.m.x,y=m.y-m.m.y,R=70+Math.sin(temps*5+m.x)*4;X.globalAlpha=m.a;X.drawImage(LUEUR,x-R,y-R,R*2,R*2)}X.globalAlpha=1;X.globalCompositeOperation='source-over'}
