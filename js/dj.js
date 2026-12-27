/* La DJ des Échos, sixième et dernière héroïne, et la musique du royaume des Mélodies.
   rythme : le temps musical, en battements. Tout ce qui danse dans ce royaume le suit, même quand le son est coupé. */
HEROS.dj={nom:'DJ des Échos',la:true,l:18,h:62,vitesse:320,saut:760,air:'ailes',attaque:'pulsation',tir:'echo',
 image:planche('images/melodies_dj.png'),c:150,hc:126,pied:122,foulee:{marche:62,course:118},
 anims:{idle:[0,0,1,1,2,2,3,3],marche:[4,5,6,7],course:[8,9,10,11],monte:[13],haut:[13],apex:[14],chute:[14],bond:[21,22],pose:[15],att:[16,17,18,18],tir:[18],mal:[24,25],ko:[25,26],assis:[28]}};
VOIX.dj=640;
const FICHE_DJ={rumeur:'Quelque part, un royaume entier attend qu’on rallume le son…',texte:'Elle entend la musique partout, même dans le silence.',pouvoirs:['Écho : une onde qui traverse les barrières sonores et réveille ce qui dort derrière','Pulsation : un coup de basse qui rend les couleurs tout autour','En l’air, deux battements d’ailes de suite']};
AIR.ailes=p=>{p.ailes=(p.ailes||0)+1;p.vy=-600;p.propulse=true;bip(460+p.ailes*140,920+p.ailes*200,.14,'triangle',.07);colore(p.x,p.y-24,100);for(let i=0;i<8;i++)parts.push({x:p.x+(i%2?26:-26),y:p.y-46,vx:(i%2?1:-1)*rnd(20,110),vy:rnd(40,150),t:.45,T:.45,c:i%3?'#c44df0':'#5fe8ff',s:6,g:0,f:2});return p.ailes>1}; // vrai au dernier battement
ATTAQUES.pulsation={duree:.3,portee:96,y:40,degats:1,son(){bip(130,48,.2,'sine',.2);bip(520,1040,.1,'square',.03)},couleur(p){colore(p.x+p.d*50,p.y-38,125);anneaux.push({x:p.x+p.d*50,y:p.y-38,t:0,R:78})}};
const VITESSE_ECHO=600;
TIRS.echo={cout:0,attente:.45,vitesse:VITESSE_ECHO,get duree(){return amelioree('echo')?1.6:1},y:42,x:34,objet:t=>'onde'+Math.min(2,Math.floor((t.T??=t.t,t.T-t.t)*7)),son(){bip(880,440,.25,'sine',.09);bip(1320,660,.25,'square',.02,.05)},
 trainee(t){t.y+=Math.sin(temps*18)*.6;for(const r of mel?.relais||[])if(t.relais!=r&&Math.abs(t.x-r.ax)<30&&Math.abs(t.y-r.ay)<56){t.relais=r;r.s=.6;t.x=t.x0=r.bx+r.d*30;t.y=r.by;t.d=r.d;t.vx=r.d*VITESSE_ECHO;t.t=TIRS.echo.duree;colore(r.ax,r.ay,120);colore(r.bx,r.by,140);anneaux.push({x:r.bx,y:r.by,t:0,R:90});bip(660,1320,.2,'triangle',.08);bip(990,1980,.2,'triangle',.06,.08)}
  if(Math.random()<.35)parts.push({x:t.x-t.d*20,y:t.y+rnd(-14,14),vx:0,vy:rnd(-20,20),t:.35,T:.35,c:Math.random()>.5?'#5fe8ff':'#f04de0',s:6,g:0,f:0})},
 fin(t,e){colore((t.x+t.x0)/2,t.y,Math.abs(t.x-t.x0)/2+70);anneaux.push({x:t.x,y:t.y,t:0,R:70});if(e)toucheEnnemi(e,1)}};
let anneaux=[]; // ondes rondes qui s'ouvrent, purement décoratives
function pasAnneaux(dt){for(const a of anneaux)a.t+=dt;anneaux=anneaux.filter(a=>a.t<.45)}
function dessineAnneaux(){for(const a of anneaux){const q=a.t/.45;X.globalAlpha=1-q;for(const[c,l,k]of[['#f04de0',8,1],['#5fe8ff',5,.72]]){X.strokeStyle=c;X.lineWidth=l;X.beginPath();X.arc(a.x,a.y,Math.max(1,a.R*k*(.25+q*.75)),0,7);X.stroke()}}X.globalAlpha=1}
RENCONTRES.dj={id:'melodies1',x:48,l:130,h:120,doux:true,mur:62,vue:620,tache:'rond',teintes:['#5fe8ff','#f04de0','#fff4dc'],loin:70,
 instruments:['cloche','harpe','grosTambour','synthe'],
 avant:[['neige','Elle a son casque… mais elle n’entend rien.'],['artificier','Il n’y a plus rien à entendre. Réveillons les instruments autour d’elle !']],
 apres:[['dj','Attends… Tu entends ? Ça repart !'],['artificier','C’est toi qui fais cette musique ?'],['dj','Non, c’est tout le royaume. Moi, je monte juste le son. Je viens avec vous !']],
 lecons:[['Appuie sur {pouvoir} : son écho traverse les barrières sonores',()=>tirs.some(t=>t.k=='echo')],['Appuie sur {attaquer} : un coup de basse',()=>h.att>0],['En l’air, appuie sur {sauter} deux fois de suite : elle bat des ailes',()=>!h.sol&&h.ailes>1]]};
/* ---------- la musique : une house qui se rallume. Étouffée d'abord, comme derrière un mur, elle s'ouvre avec les couleurs ---------- */
MORCEAUX.melodies={tempo:124,maison:true,
 accords:['A3 C4 E4 G4','F3 A3 C4 E4','C3 E3 G3 B3','G3 B3 D4 E4','A3 C4 E4 G4','F3 A3 C4 E4','D3 F3 A3 C4','E3 G3 B3 D4','F3 A3 C4 E4','G3 B3 D4 E4','A3 C4 E4 G4','C3 E3 G3 B3','F3 A3 C4 E4','G3 B3 D4 E4','A3 C4 E4 G4','E3 G3 B3 D4'].map(a=>a.split(' ')),
 melodie:['A5 . E5 . . G5 . E5','. A5 . C6 . A5 . .','G5 . E5 . . G5 . B5','. G5 . D5 . E5 . .','A5 . E5 . . G5 . E5','. A5 . C6 . E6 . .','D6 . C6 . . A5 . F5','. G5 . B5 . . . .',
  'C6 . . A5 . . C6 .','B5 . . G5 . . D6 .','C6 . . A5 . . E6 .','B5 . . G5 . E5 . .','C6 . . A5 . . C6 .','B5 . D6 . . B5 . G5','A5 . C6 . . E6 . C6','B5 . G5 . E5 . . .'].map(m=>m.split(' '))};
const PALIERS={percussions:15,basse:32,accords:45,arpege:58,melodie:72,concert:92}; // instrument -> restauration nécessaire
const REVEILS={percussions:'grosTambour',basse:'synthe',arpege:'harpe',melodie:'cloche'}; // un instrument réveillé dans la vallée joue aussitôt
Musique.gonfle=function(c,s,f,t,d,v,coupe){ // nappe qui respire entre deux coups de grosse caisse
  const o=c.createOscillator(),q=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=f;q.type='lowpass';q.frequency.value=coupe;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*.25,t+d*.3);g.gain.linearRampToValueAtTime(v,t+d*.8);g.gain.linearRampToValueAtTime(0,t+d);o.connect(q).connect(g).connect(s);o.start(t);o.stop(t+d+.02)};
Musique.maison=function(c,s,m,n,t,pc,reveilles=[]){
  const D=30/m.tempo,S=D/2,mes=Math.floor(n/8)%16,k=n%8,acc=m.accords[mes],a=i=>pc>=PALIERS[i]||reveilles.includes(REVEILS[i]),ouvre=320*2**(Math.min(100,pc)/100*4.4),bas=hz(acc[0])/(hz(acc[0])>150?4:2),pause=mes==15&&k>3&&pc<PALIERS.concert;
  if(k%2==0){for(const x of acc)this.gonfle(c,s,hz(x),t,D*2,.028,Math.min(ouvre,2600));
    if(!pause){const net=a('percussions'),o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(net?165:75,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);g.gain.setValueAtTime(net?.36:.2,t);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(s);o.start(t);o.stop(t+.25);if(net)this.frappe(c,s,t,.012,.05,3000)}}
  if(a('percussions')){if(k%2)this.frappe(c,s,t,.09,.075,7800);this.frappe(c,s,t+S,.03,.026,9000);if(k%2==0)this.frappe(c,s,t,.03,.02,9000);
    if(k==2||k==6){this.frappe(c,s,t,.16,.12,1300);this.frappe(c,s,t+.012,.1,.06,2200)}if(mes%8==7&&k>5)for(let i=0;i<2;i++)this.frappe(c,s,t+i*S,.08,.08,1700)}
  if(a('basse')&&!pause){const b=(q,o,l)=>{this.note(c,s,bas*o,q,l,.15,'sawtooth',Math.min(ouvre,620));this.note(c,s,bas*o,q,l,.12,'sine')};if(k%2)b(t,1,S*1.5);if(k==3||k==7)b(t+S,2,S*.8);if(k==4&&mes%2)b(t+S,1.5,S*.8)}
  if(a('accords')){const j=[[],[0],[1],[],[],[0],[1],[]][k];for(const i of j)for(const x of acc)this.note(c,s,hz(x)*2,t+i*S,S*1.1,.026,'sawtooth',ouvre*.6)}
  if(a('arpege'))for(let i=0;i<2;i++){const x=acc[[0,2,1,3,2,1,3,0,2,3,1,2,0,3,2,1][k*2+i]];this.note(c,s,hz(x)*4,t+i*S,S*.8,.017,'square',Math.min(6000,ouvre*1.2))}
  const x=m.melodie[mes][k];if(a('melodie')&&x!='.'){const f=hz(x),co=Math.min(5200,ouvre);this.note(c,s,f,t,D*1.3,.05,'sawtooth',co);this.note(c,s,f*1.006,t,D*1.3,.035,'square',co*.8);this.note(c,s,f,t+D*1.5,D*.8,.017,'square',co*.5);this.note(c,s,f,t+D*3,D*.8,.008,'square',co*.35)
    if(a('concert'))this.note(c,s,f/2,t,D*1.6,.04,'sawtooth',2400)}
  if(a('concert')){if(k==0&&mes%4==0)this.frappe(c,s,t,.29,.12,4200);if(k%2==0)for(const x of acc)this.note(c,s,hz(x)*2,t+S,D*1.2,.014,'square',3600)}};
let rythme=0,battement=-1; // battement : numéro du temps qui vient de sonner, sinon -1
function pasRythme(dt){const avant=Math.floor(rythme);rythme+=dt*MORCEAUX.melodies.tempo/60;
  if(Musique.enMaison&&AC?.state=='running'&&Musique.suivant){const e=(Musique.pas-(Musique.suivant-AC.currentTime)*2*MORCEAUX.melodies.tempo/60)/2-rythme,q=e-Math.round(e/8)*8;rythme+=Math.abs(q)>.5&&Math.abs(q)<7.5?q*Math.min(1,dt*1.5):q*Math.min(1,dt*3)} // se cale doucement sur la musique entendue
  battement=Math.floor(rythme)>avant?Math.floor(rythme):-1}
const elan=()=>calme?0:Math.max(0,1-(rythme%1+1)%1*2.6); // 1 pile sur le temps, puis retombe
