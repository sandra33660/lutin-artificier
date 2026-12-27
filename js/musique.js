/* Musique de fond originale, jouée par le navigateur (aucun fichier, aucun droit à payer).
   Elle s'enrichit avec le pourcentage de restauration : voir COUCHES (instrument -> pourcentage requis).
   Chaque niveau peut choisir son morceau avec "musique" dans niveaux.js. */
const COUCHES={nappe:0,basse:0,melodie:0,percussions:8,arpege:18,echo:35,cloches:60};
const NOTES={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const hz=n=>440*2**((NOTES[n[0]]+12*(+n.at(-1)+1)-69)/12);
const MORCEAUX={
 refuge:{tempo:84,doux:true, // berceuse : pas de percussions, sauf pendant une fête
  accords:['C3 E3 G3','G3 B3 D4','A3 C4 E4','F3 A3 C4','C3 E3 G3','G3 B3 D4','F3 A3 C4','G3 B3 D4','A3 C4 E4','E3 G3 B3','F3 A3 C4','C3 E3 G3','D3 F3 A3','G3 B3 D4','C3 E3 G3','C3 E3 G3'].map(a=>a.split(' ')),
  melodie:['E5 . . G5 . . E5 .','D5 . . B4 . . . .','C5 . . E5 . . C5 .','A4 . . . . . . .','G4 . C5 . E5 . G5 .','G5 . . D5 . . . .','F5 . E5 . C5 . A4 .','B4 . . . D5 . . .',
   'E5 . . A5 . . G5 .','G5 . . E5 . . B4 .','A4 . C5 . F5 . E5 .','E5 . . C5 . . . .','D5 . . F5 . . A5 .','G5 . . F5 . . D5 .','C5 . E5 . G5 . E5 .','C5 . . . . . . .'].map(m=>m.split(' '))},
 foret:{tempo:100,
  accords:['E3 G3 B3','C3 E3 G3','G3 B3 D4','D3 F3 A3','E3 G3 B3','C3 E3 G3','A3 C4 E4','B3 D4 F4','C3 E3 G3','G3 B3 D4','A3 C4 E4','E3 G3 B3','C3 E3 G3','D3 F3 A3','E3 G3 B3','E3 G3 B3'].map(a=>a.split(' ')),
  melodie:['B4 . E5 . . G5 . .','E5 . . C5 . . G4 .','B4 . D5 . . G5 . .','F5 . . D5 . . A4 .','B4 . E5 . G5 . B5 .','G5 . E5 . C5 . . .','A4 . C5 . E5 . C5 .','D5 . . B4 . . . .',
   'G5 . . E5 . . C5 .','D5 . . G5 . . B4 .','C5 . E5 . A5 . G5 .','B4 . . . E5 . . .','C5 . E5 . G5 . E5 .','F5 . D5 . A4 . D5 .','E5 . . B4 . . G4 .','E4 . . . . . . .'].map(m=>m.split(' '))},
 gardien:{tempo:150,
  accords:['E3 G3 B3','E3 G3 B3','C3 E3 G3','D3 F3 A3','E3 G3 B3','E3 G3 B3','F3 A3 C4','B3 D4 F4','A3 C4 E4','E3 G3 B3','F3 A3 C4','C3 E3 G3','A3 C4 E4','D3 F3 A3','E3 G3 B3','E3 G3 B3'].map(a=>a.split(' ')),
  melodie:['E5 . E5 G5 . E5 B4 .','E5 . E5 G5 . B5 G5 .','G5 . E5 C5 . E5 G5 .','F5 . D5 A4 . D5 F5 .','E5 . E5 G5 . E5 B4 .','E5 . G5 B5 . G5 E5 .','A5 . F5 C5 . F5 A5 .','B5 . . F5 . D5 B4 .',
   'C5 . E5 A5 . E5 C5 .','B4 . E5 G5 . E5 B4 .','A4 . C5 F5 . C5 A4 .','G4 . C5 E5 . G5 E5 .','A5 . . E5 . C5 A4 .','D5 . F5 A5 . F5 D5 .','E5 . B4 E5 . G5 B5 .','E5 . . . . . . .'].map(m=>m.split(' '))},
 village:{tempo:112,
  accords:['A3 C4 E4','F3 A3 C4','C3 E3 G3','G3 B3 D4','A3 C4 E4','F3 A3 C4','C3 E3 G3','G3 B3 D4','F3 A3 C4','G3 B3 D4','E3 G3 B3','A3 C4 E4','F3 A3 C4','G3 B3 D4','C3 E3 G3','C3 E3 G3'].map(a=>a.split(' ')),
  // une mesure par ligne, huit croches ; "." = la note continue ou se tait
  melodie:['A4 . C5 E5 . D5 C5 .','A4 . C5 F5 . E5 C5 .','G4 . C5 E5 . G5 E5 .','D5 . B4 G4 . A4 B4 .','A4 . C5 E5 . A5 G5 .','F5 . E5 C5 . D5 C5 .','E5 . G5 E5 . D5 C5 .','D5 . . B4 . D5 G4 .',
   'C5 . A4 C5 . F5 . E5','D5 . B4 D5 . G5 . F5','E5 . B4 E5 . G5 . E5','C5 . . A4 . B4 C5 .','A4 . C5 F5 . A5 . G5','G5 . D5 B4 . D5 . E5','E5 . . . G4 . C5 .','C5 . . . . . . .'].map(m=>m.split(' '))},
 cavernes:{tempo:94,
  accords:['D3 F3 A3','B2 D3 F3','G3 A3 D4','A3 C4 E4','D3 F3 A3','F3 A3 C4','C3 E3 G3','D3 F3 A3','B2 D3 F3','F3 A3 C4','C3 E3 G3','D3 F3 A3','G3 A3 D4','A3 C4 E4','D3 F3 A3','D3 F3 A3'].map(a=>a.split(' ')),
  melodie:['D5 . . A4 . . F5 .','E5 . D5 . B4 . . .','D5 . . A4 . . G5 .','E5 . . . C5 . . .','A5 . . F5 . . D5 .','C5 . F5 . A5 . . .','G5 . E5 . C5 . E5 .','D5 . . . . . . .',
   'F5 . . D5 . . B4 .','C5 . A4 . F5 . . .','E5 . G5 . C6 . G5 .','A5 . . F5 . . . .','G5 . . D5 . . A4 .','C5 . E5 . A5 . E5 .','F5 . E5 . D5 . . .','D5 . . . . . . .'].map(m=>m.split(' '))},
 confiseries:{tempo:138,
  accords:['C3 E3 G3','A3 C4 E4','F3 A3 C4','G3 B3 D4','C3 E3 G3','A3 C4 E4','F3 A3 C4','G3 B3 D4','F3 A3 C4','C3 E3 G3','D3 F3 A3','G3 B3 D4','F3 A3 C4','G3 B3 D4','C3 E3 G3','C3 E3 G3'].map(a=>a.split(' ')),
  melodie:['G4 . E5 . C5 . G4 .','A4 . C5 . E5 . D5 C5','A4 . F4 A4 C5 . A4 .','B4 . D5 . G5 . . .','E5 . G5 . E5 . C5 .','A4 C5 E5 . D5 . C5 .','F5 . E5 . D5 . C5 .','D5 . B4 . G4 . . .',
   'A4 . C5 F5 . . E5 .','G5 . E5 . C5 . . .','F5 . D5 . A4 . D5 .','G5 . F5 . D5 . B4 .','C5 . F5 . A5 . G5 F5','G5 . D5 . B4 . D5 .','E5 . C5 . G4 . E4 .','C5 . . . . . . .'].map(m=>m.split(' '))}
};
const Musique={
 active:true,pas:0,suivant:0,bus:null,
 note(c,s,f,t,d,v,type,coupe){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d/4));g.gain.setValueAtTime(v,t+d*.55);g.gain.linearRampToValueAtTime(0,t+d);
  if(coupe){const q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=coupe;o.connect(q).connect(g)}else o.connect(g);g.connect(s);o.start(t);o.stop(t+d+.02)},
 frappe(c,s,t,d,v,haut){if(!this.grain||this.grain.sampleRate!=c.sampleRate){this.grain=c.createBuffer(1,c.sampleRate*.3,c.sampleRate);const a=this.grain.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const b=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();b.buffer=this.grain;q.type='highpass';q.frequency.value=haut;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);b.connect(q).connect(g).connect(s);b.start(t);b.stop(t+d)},
 // joue une croche du morceau m, à l'instant t, pour un monde restauré à pc %
 croche(c,s,m,n,t,pc){
  if(m.maison){this.maison(c,s,m,n,t,pc,reveilsMelodies());return}
  const D=30/m.tempo,mes=Math.floor(n/8)%m.accords.length,k=n%8,acc=m.accords[mes],a=i=>pc>=COUCHES[i]&&!(m.doux&&i=='percussions'&&fetons<=0);
  if(!k)for(const x of acc)this.note(c,s,hz(x),t,D*7.8,.05,'triangle');
  const f=hz(acc[0]);if(k%2==0||k==7)this.note(c,s,(k==4||k==7?1.5:1)*f/(f>150?2:1),t,D*.95,.13,'triangle',900);
  const ligne=m.melodie[mes],x=ligne[k];
  if(x!='.'){let l=1;while(k+l<8&&ligne[k+l]=='.'&&l<4)l++;const d=D*l*.95;
   if(a('percussions'))this.note(c,s,hz(x),t,d,.055,'square',2600);else this.note(c,s,hz(x),t,d,.1,'sine');
   if(a('echo'))this.note(c,s,hz(x)/2,t+D*.5,d,.03,'square',1500);
   if(a('cloches'))this.note(c,s,hz(x)*2,t,D*.9,.035,'sine')}
  if(a('percussions')){this.frappe(c,s,t,.05,k%2?.035:.06,7000);if(k==2||k==6)this.frappe(c,s,t,.13,.14,1500);if(k==0||k==4||k==5&&mes%2){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(.24,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(s);o.start(t);o.stop(t+.17)}}
  if(a('arpege'))for(let i=0;i<2;i++)this.note(c,s,hz(acc[(k*2+i)%3])*2,t+i*D/2,D*.45,.024,'square',3000)},
 avance(){ // appelé régulièrement : prévoit les notes un peu d'avance
  if(!AC||AC.state!='running')return;
  if(!this.bus){this.bus=AC.createGain();this.bus.gain.value=0;this.bus.connect(AC.destination)}
  const joue=son&&this.active&&etat!='titre';this.bus.gain.setTargetAtTime(joue?(h.mort?.2:.6):0,AC.currentTime,.15);
  const nom=enCombat()?'gardien':feteDJ()?'melodies':N.paisible&&disqueRefuge||N.musique,m=MORCEAUX[nom];this.enMaison=!!m?.maison&&joue;if(!m||!joue){this.suivant=0;return}
  if(this.suivant<AC.currentTime)this.suivant=AC.currentTime+.05;
  while(this.suivant<AC.currentTime+.25){this.croche(AC,this.bus,m,this.pas++,this.suivant,finT?100:m.maison?forceMelodies():enCombat()?40+30*(1-boss.pv/PV_BOSS):pourcent());this.suivant+=30/m.tempo}},
 depuisLeDebut(){this.pas=0}
};
setInterval(()=>Musique.avance(),60);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
