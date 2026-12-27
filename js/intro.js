/* L'introduction : cinq illustrations, peu de mots. Elle passe une seule fois, au tout premier départ, et se revoit depuis la galerie.
   Une scène : image, durée, texte, cam [x, y, zoom] au début et à la fin (x et y de 0 à 1 dans l'image).
   Le temps n'avance que si la page est visible et l'image prête : rien ne se perd si le réseau est lent. */
const SCENES=[
 {n:1,d:10.5,texte:'Il était une fois un monde plein de lumière.',cam:[[.3,.55,1.12],[.56,.46,1.02]],portrait:[.16,.62]},
 {n:2,d:10,texte:'Une nuit, la brume est venue.',cam:[[.62,.5,1.02],[.5,.5,1.12]],portrait:[.84,.34]},
 {n:3,d:9.5,texte:'',cam:[[.52,.5,1.02],[.42,.56,1.2]],portrait:[.5,.4]},
 {n:4,d:10.5,texte:'Mais il restait une étincelle.',cam:[[.5,.62,1.22],[.5,.52,1.02]],portrait:[.5,.4]},
 {n:5,d:11.5,texte:'Alors Bloom, un petit lutin artificier, se mit en route.',cam:[[.5,.5,1.02],[.38,.54,1.1]],portrait:[.5,.02]}];
const FONDU=1.6,IL=1672,IH=941,GRIS_INTRO='#8d8d96';
// trois mesures par scène environ ; la musique se tait presque quand la luciole s'éteint
const AIR_INTRO={tempo:70,doux:true,
 accords:['C3 E3 G3','F3 A3 C4','G3 B3 D4','A3 C4 E4','F3 A3 C4','D3 F3 A3','A3 C4 E4','E3 G3 B3','A3 C4 E4','F3 A3 C4','G3 B3 D4','C3 E3 G3','A3 C4 E4','F3 A3 C4','G3 B3 D4','C3 E3 G3','C3 E3 G3'].map(a=>a.split(' ')),
 melodie:['E5 . . G5 . . E5 .','C5 . . A4 . . C5 .','D5 . . G5 . . . .','E5 . . C5 . . A4 .','C5 . . . A4 . . .','F4 . . . A4 . . .','E5 . . . . . . .','. . . . B4 . . .','C5 . . . . . . .','A4 . C5 . F5 . . .','G5 . . D5 . . G5 .','E5 . G5 . C6 . . .','A5 . . E5 . . C5 .','F5 . A5 . C6 . A5 .','G5 . . B5 . . D6 .','C6 . . G5 . . E5 .','C5 . . . . . . .'].map(m=>m.split(' '))};
const imagesIntro={};
function chargeIntro(){for(const{n}of SCENES)if(!imagesIntro[n]){const i=imagesIntro[n]=new Image();i.src=`images/intro_${n}.webp`}}
const jamaisJoue=()=>!sauve.intro&&!sauve.partie&&!Object.keys(sauve.niveaux).length;
let quitteIntro=null;
function introduction(fin){quitteIntro?.();chargeIntro();try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch{}
 document.body.insertAdjacentHTML('beforeend','<div id="intro" role="dialog" aria-label="Introduction"><canvas></canvas><p aria-live="polite"></p><button>Passer</button></div>');
 const boite=$('intro'),c=boite.querySelector('canvas'),g=c.getContext('2d'),mots=boite.querySelector('p'),b=boite.querySelector('button');
 const total=SCENES.reduce((s,x)=>s+x.d,0);let t=0,avant=performance.now(),vif=true,ici=-1,grains=[],note=0,dits=0;
 let sortie=null;if(AC){sortie=AC.createGain();sortie.gain.value=son&&Musique.active?.62:0;sortie.connect(AC.destination)}
 const touche=e=>{e.stopPropagation();if(['Escape','Enter','Space'].includes(e.code)){e.preventDefault();if(!e.repeat)quitteIntro()}};
 quitteIntro=()=>{vif=false;quitteIntro=null;removeEventListener('keydown',touche,true);sauve.intro=true;enregistre();if(sortie){const s=sortie;s.gain.setTargetAtTime(0,AC.currentTime,.25);setTimeout(()=>s.disconnect(),2000)}boite.remove();fin?.()};
 addEventListener('keydown',touche,true);b.onclick=()=>quitteIntro();
 const prete=n=>{const i=imagesIntro[n];return!i||i.complete};
 const doux=q=>q*q*(3-2*q),FL=calme?[]:Array.from({length:9},(_,i)=>({x:i/9,y:.35+(i*37%60)/100,r:.2+(i*53%10)/50,v:.014+(i*29%10)/900}));
 // dessine la scène i, vue depuis u secondes ; opacité a
 function scene(i,u,a){const S=SCENES[i],im=imagesIntro[S.n],l=c.clientWidth,hh=c.clientHeight,debout=hh>l,q=calme?.5:doux(clamp(u/(S.d+FONDU),0,1));
  if(!im?.naturalWidth)return;const e=(a,b)=>a+(b-a)*q;let k,x,y,bas=hh;
  if(debout){bas=Math.min(hh*.7,l*1.5);k=bas/IH;x=l/2-e(...S.portrait)*IL*k;x=clamp(x,l-IL*k,0);y=0}
  else{const z=e(S.cam[0][2],S.cam[1][2]);k=Math.max(l/IL,hh/IH)*z;x=clamp(l/2-e(S.cam[0][0],S.cam[1][0])*IL*k,l-IL*k,0);y=clamp(hh/2-e(S.cam[0][1],S.cam[1][1])*IH*k,hh-IH*k,0)}
  const px=v=>x+v*k,py=v=>y+v*k,ici=()=>{g.beginPath();g.rect(0,0,l,bas);g.clip()};
  g.save();ici();g.globalAlpha=a;g.drawImage(im,x,y,IL*k,IH*k);
  const lueur=(X,Y,r,c0,f)=>{const o=g.createRadialGradient(px(X),py(Y),0,px(X),py(Y),r*k);o.addColorStop(0,`rgba(${c0},${f})`);o.addColorStop(1,`rgba(${c0},0)`);g.fillStyle=o;g.fillRect(px(X)-r*k,py(Y)-r*k,2*r*k,2*r*k)};
  const nappe=f=>{for(const F of FL){const X=((F.x-t*F.v)%1.4+1.4)%1.4-.2,r=F.r*IL,o=g.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(196,190,220,${f})`);o.addColorStop(1,'rgba(196,190,220,0)');g.save();g.translate(px(X*IL),py(F.y*IH));g.scale(r*k,r*k*.34);g.fillStyle=o;g.fillRect(-1,-1,2,2);g.restore()}};
  if(S.n==2)nappe(.12+.3*clamp(u/S.d,0,1));
  if(S.n==3){ // sa petite lumière vacille, puis s'éteint, et les dernières couleurs avec elle
   const v=clamp(1-(u-1.5)/5,0,1),f=v*(calme?1:.72+.28*Math.sin(u*7)*Math.sin(u*3.1));lueur(480,640,250,'255,190,80',.62*f);lueur(788,282,70,'255,214,120',.5*f);lueur(890,342,70,'255,214,120',.5*f);
   g.globalCompositeOperation='saturation';g.globalAlpha=a*clamp((u-3)/4.5,0,1);g.fillStyle=GRIS_INTRO;g.fillRect(0,0,l,bas);g.globalCompositeOperation='source-over';g.globalAlpha=a;g.fillStyle=`rgba(14,12,30,${.32*clamp((u-3.5)/4,0,1)})`;g.fillRect(0,0,l,bas);nappe(.1)}
  if(S.n==4){ // tout est gris et sombre ; l'étincelle rend les couleurs en cercle autour d'elle
   const f=doux(clamp((u-2.6)/4.6,0,1)),r=Math.max(1,f*1500*k);if(f<1){const anneau=(co,c0,c1)=>{const o=g.createRadialGradient(px(868),py(652),r*.72,px(868),py(652),r);o.addColorStop(0,c0);o.addColorStop(1,c1);g.globalCompositeOperation=co;g.fillStyle=o;g.fillRect(0,0,l,bas)};
     anneau('saturation','rgba(141,141,150,0)','rgba(141,141,150,1)');anneau('source-over','rgba(12,10,28,0)','rgba(12,10,28,.55)');g.globalCompositeOperation='source-over'}
   const p=clamp((u-2.3)/.5,0,1)*(calme?1:.86+.14*Math.sin(u*9));lueur(868,652,190,'255,206,96',.6*p);lueur(868,652,46,'255,250,220',.9*p)}
  if(S.n==5){nappe(.13);const p=calme?1:.8+.2*Math.sin(u*8);lueur(351,653,100,'255,206,96',.5*p);lueur(351,653,26,'255,250,220',.8*p)}
  if(S.n==1)lueur(20,400,420,'255,226,150',.2+(calme?0:.05*Math.sin(u)));
  g.restore();
  if(debout&&bas<hh){const o=g.createLinearGradient(0,bas-70,0,bas);o.addColorStop(0,'rgba(18,13,43,0)');o.addColorStop(1,'#120d2b');g.save();g.globalAlpha=a;g.fillStyle=o;g.fillRect(0,bas-70,l,71);g.restore()}
  return{px,py,k,bas}}
 function trame(n){if(!vif)return;requestAnimationFrame(trame);const dt=Math.min(.1,Math.max(0,(n-avant)/1000));avant=n;
  const l=c.clientWidth,hh=c.clientHeight,d=Math.min(2,devicePixelRatio||1),L=Math.round(l*d),H2=Math.round(hh*d);if(c.width!=L||c.height!=H2){c.width=L;c.height=H2}
  let i=0,debut=0;while(i<SCENES.length-1&&t>=debut+SCENES[i].d)debut+=SCENES[i++].d;
  if(prete(SCENES[i].n)&&(i==SCENES.length-1||t<debut+SCENES[i].d-.2||prete(SCENES[i+1].n)))t+=dt;
  if(t>=total){quitteIntro();return}
  const u=t-debut;g.setTransform(d,0,0,d,0,0);g.globalAlpha=1;g.fillStyle='#120d2b';g.fillRect(0,0,l,hh);g.imageSmoothingEnabled=true;
  let v;
  if(i==SCENES.length-1&&u<4.4){ // le souvenir du monde d'avant se superpose à ce qu'il est devenu
   v=scene(i,u,1);const s=clamp(1-(u-1.4)/3,0,1)*clamp(u/FONDU,0,1);if(s>0){const p=SCENES[0],q=SCENES[i],cam=p.cam,po=p.portrait;p.cam=q.cam;p.portrait=q.portrait;const du=p.d;p.d=q.d;scene(0,u,s);p.cam=cam;p.portrait=po;p.d=du}
   if(u<FONDU)scene(i-1,SCENES[i-1].d+u,1-u/FONDU)}
  else{if(i&&u<FONDU)scene(i-1,SCENES[i-1].d+u,1);v=scene(i,u,i&&u<FONDU?u/FONDU:1)}
  // étincelles : dorées et lentes au début, vives avec le lutin
  const S=SCENES[i];if(!calme&&v){const[X,Y,cad,vy]=S.n==1?[rnd(0,IL),rnd(IH*.45,IH),9,-16]:S.n==4&&u>2.4?[868,652,16,-60]:S.n==5?[351,653,8,-40]:[0,0,0,0];if(cad&&Math.random()<dt*cad)grains.push({x:X,y:Y,vx:rnd(-26,26),vy:vy*rnd(.5,1.4),t:rnd(1.2,2.6),s:S.n,c:Math.random()<.5?'#ffe39a':'#fff4dc'});
   grains=grains.filter(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.s!=S.n)return false;const X=v.px(p.x),Y=v.py(p.y);if(Y<v.bas){g.globalAlpha=clamp(p.t,0,1)*.9;g.fillStyle=p.c;const z=Math.max(2,Math.round(5*v.k));g.fillRect(Math.round(X),Math.round(Y),z,z)}return p.t>0})}
  g.globalAlpha=1;const noir=Math.max(clamp(1-t/1.4,0,1),clamp((t-total+1.5)/1.4,0,1));if(noir){g.fillStyle=`rgba(18,13,43,${noir})`;g.fillRect(0,0,l,hh)}
  if(ici!=i){ici=i;mots.textContent=S.texte}
  mots.style.opacity=S.texte?Math.min(clamp((u-(S.n==5?3.6:1.6))/1.2,0,1),clamp((S.d-.2-u)/.9,0,1)):0;
  if(AC&&AC.state=='running'&&!document.hidden){sortie.gain.setTargetAtTime(son&&Musique.active?.62:0,AC.currentTime,.2);const D=30/AIR_INTRO.tempo,m=AIR_INTRO.accords.length*8;while(note<m&&note*D<t+.2){const w=note*D-t,k2=[35,0,0,10,60][i];if(w>-.1)Musique.croche(AC,sortie,AIR_INTRO,note,AC.currentTime+Math.max(0,w)+.02,k2);note++}
   const A=[[29.8,()=>bip(520,180,1.6,'sine',.05)],[32.4,()=>{bruit(.5,.05,2600);[784,1046,1568].forEach((f,i)=>bip(f,f,.9,'sine',.06,i*.09))}]];if(dits<A.length&&t>=A[dits][0])A[dits++][1]()}
 }
 requestAnimationFrame(trame)}
if(jamaisJoue())chargeIntro();
