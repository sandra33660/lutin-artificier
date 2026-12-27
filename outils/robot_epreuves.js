/* Le robot des épreuves d'équipe : il les résout avec les vrais pouvoirs, salle par salle (N.salles), et vérifie qu'un héros seul n'y arrive pas. Appelé par robot.js. */
const resout=(id,opt={})=>{const L=[],D=SOL_E*T,av=(n,f)=>{for(let i=0;i<n&&!finT;i++){if(f?.()===true)return true;pas(1/60)}return false};
 const stop=()=>{K.d=0;K.g=0;K.s=0;av(14)},sauteur=()=>{K.s=0;appui('s')};
 const va=(x,n=900)=>{const c=x*T,r=av(n,()=>{const e=c-h.x;if(Math.abs(e)<9&&h.sol){return true}K.d=e>0;K.g=e<0;const s=Math.sign(e);if(h.sol&&[6,60].some(y=>solide(h.x+s*(h.def.l+16),h.y-Math.min(y,h.def.h-4))))sauteur()});K.d=0;K.g=0;return r};
 const pr=q=>{if(h.qui==q)return true;av(40,()=>h.sol&&peutChanger());h.change=0;const r=prendHeros(q);if(!r)L.push('change '+q+' à '+(h.x/T).toFixed(1));return r};
 const tir=d=>{av(60,()=>h.tir<=0);K.d=0;K.g=0;h.vx=0;h.d=d;tire()};
 const pilon=()=>{pr('neige');sauteur();av(14);K.s=0;appui('s');av(40);K.s=0};
 const eveilTout=l=>{for(const s of l){const S=s.x/T;if(s.k=='socle'){pr('neige');va(S);pilon()}else if(s.k=='pousse'){pr('gardien');va(S-1.6);tir(1);av(6)}else{pr('dj');const v=epr.vitres.find(v=>v.x>S-3);va(v.x-1);tir(1);av(30)}if(s.t<=0)L.push('signe raté '+s.k+' '+S.toFixed(1))}};
 lance(null,id);h.change=0;if(opt.dbg)eval(opt.dbg);const S=N.salles,signesAvant=(x)=>epr.signes.filter(s=>s.x<x*T&&s.x>(N.drapeaux.filter(d=>d<x-3).at(-1)??0)*T&&s.s);
 const petit=N.equipe.includes('ninja')?'ninja':null,vif=['ninja','renard','dj','artificier','gardien','neige'].find(q=>N.equipe.includes(q));
 for(let i=0;i<S.length&&!finT;i++){const s=S[i],x0=h.x/T;let ok=true;const passe=x=>{x+=.65;let n=0;while(h.x<x*T-9&&n++<3)va(x,500);return h.x>=x*T-12};
  const gele=(a,b)=>{pr('neige');va(a-.9);tir(1);av(45)};
  if(s.k=='signe'||s.k=='niche')continue;
  // ce que la course suivante (jusqu'à un drapeau) demande
  if(s.k=='herse'||s.k=='pontCanal'||s.k=='gouffre'&&s.pont){const h0=epr.herses.find(q=>q.x==s.x),g=h0?h0.g:[epr.ponts.find(p=>p.a>s.x&&p.a<s.b+1).g];
    const besoin=signesAvant(s.x).filter(q=>g.includes(q.g)&&q.t<=0);if(besoin.length&&!opt.deja){eveilTout(besoin.sort((a,b)=>b.s-a.s||a.x-b.x))}}
  if(s.k=='tunnel'||s.k=='canal'||s.k=='pontCanal'){ // la dalle d'une course se frappe juste avant
    const fin=S.slice(i+1).find(q=>q.k=='herse'),hh=fin&&epr.herses.find(q=>q.x==fin.x),dr=N.drapeaux.find(d=>d>s.x);
    if(hh&&!hh.ok&&(!dr||dr>fin.x)){const l=signesAvant(s.x).filter(q=>hh.g.includes(q.g)&&q.t<=0);if(l.length){eveilTout(l)}if(s.k=='pontCanal'){const p=signesAvant(s.x).filter(q=>q.k=='pousse'&&q.t<=0);eveilTout(p)}}}
  if(s.k=='canal'){gele(s.x+.35);pr(petit||vif);ok=passe(s.b+1)}
  else if(s.k=='tunnel'){pr('ninja');ok=passe(s.b+1.2)}
  else if(s.k=='pontCanal'){if(s.glace){gele(s.x+.35)}pr(petit||vif);ok=passe(s.b+1)}
  else if(s.k=='lac'){pr('neige');va(s.x+.4);for(let k=0;k<5&&h.x<(s.b+.6)*T;k++){tir(1);av(42);let c=Math.floor(h.x/T);while(c<s.b&&at(c+1,SOL_E)!=EAU)c++;va(Math.min(s.b+.7,c-.1+.4),200)}ok=h.x>s.b*T}
  else if(s.k=='gouffre'||s.k=='gouffreHaut'){pr('renard');va(s.k=='gouffreHaut'?s.x+.4:s.x-.6);tir(1);av(10);pr(petit||'renard');ok=passe(s.b+1)}
  else if(s.k=='fissure'){pr('artificier');va(s.x-2.5);h.fus=Math.max(1,h.fus);tir(1);av(40);ok=passe(s.x+1.6)}
  else if(s.k=='cascade'){pr('neige');va(s.x-2);tir(1);av(40);pr('artificier');va(s.x-2.8);tir(1);av(45);ok=passe(s.x+1.6)}
  else if(s.k=='mur'){pr('renard');va(s.x-1);tir(1);av(10);ok=passe(s.b+1.6)}
  else if(s.k=='vol'){pr('gardien');va(s.x+.5);K.d=1;sauteur();av(400,()=>{K.d=1;K.s=1;if(!h.sol&&h.vy>0&&!h.plane){K.s=0;appui('s')}return h.sol&&h.x>s.b*T});K.s=0;K.d=0;ok=h.x>s.b*T&&!h.mort;stop()}
  else if(s.k=='falaise'){const q=['ninja','dj','artificier','renard','gardien'].filter(q=>N.equipe.includes(q));ok=false;for(const g of q){pr(g);va(s.x-1.2);av(400,()=>{K.d=1;if(h.sol&&h.x>s.x*T)return true;if(h.sol)sauteur();else if(h.accroche||h.vy>-60&&h.air)sauteur();if(g!='ninja'||!h.accroche)K.s=1});K.s=0;K.d=0;if(h.x>s.x*T&&h.y<D-20){ok=g;break}va(s.x-1.2)}if(ok){L.push('falaise '+s.haut+' par '+ok);passe(s.b+1.6)}}
  else if(s.k=='fente'){const c=s.x+.5;
    if(s.herse2)eveilTout(epr.signes.filter(q=>s.herse2.includes(q.g)&&q.x<c*T&&q.t<=0&&q.x>c*T-30*T));
    if(s.herse)eveilTout(epr.signes.filter(q=>s.herse.includes(q.g)&&q.x<c*T&&q.t<=0&&q.x>c*T-30*T));
    va(c);if(s.mur){pr('renard');va(c);tir(1);av(6)}pr(s.cible=='torche'?'artificier':'dj');va(c+.1);h.fus=Math.max(1,h.fus);tir(1);av(80);
    const o=s.cible=='torche'?meca.torches.filter(t=>Math.abs(t.x-c*T)<20*T).every(t=>t.ok):epr.signes.filter(q=>!q.s&&Math.abs(q.x-c*T)<20*T).every(q=>q.t>0);if(!o)L.push('cible manquée');ok=passe(s.b+2.5)}
  else if(s.k=='herse')ok=passe(s.x+1.7);
  if(!ok){L.push('BLOQUÉ '+s.k+' '+s.x+' x='+(h.x/T).toFixed(1)+' y='+(h.y/T).toFixed(1)+' '+h.qui+' '+epr.signes.map(q=>q.t>1e6?'∞':q.t.toFixed(1)));return{fini:false,L}}
  if(opt.trace)L.push(s.k+' '+(h.x/T).toFixed(0)+' '+epr.signes.map(q=>q.t>1e6?'∞':q.t.toFixed(1)))}
 va(N.fin+1,900);av(5);return{fini:!!finT,t:+temps.toFixed(0),vie:h.vie,L}};
// un héros seul, qui avance, saute, frappe et tire tout le temps
const solo=(id,q,secondes=70)=>{lance(null,id);N.equipe.includes(q)||(N.solo=N.equipe,N.equipe=[...N.equipe,q]);h.change=0;prendHeros(q);let m=0,g=7;const al=()=>(g=(g*16807)%2147483647)/2147483647;let recul=0;
 for(let i=0;i<60*secondes&&!finT;i++){h.fus=3;h.vie=3;if(recul>0)recul--;else if(i%240>200&&al()<.02)recul=50;K.d=!recul;K.g=recul>0;const dx=h.def.l+18,mur=[10,60].some(y=>solide(h.x+dx,h.y-Math.min(y,h.def.h-3))),vide=h.sol&&![1,2].some(k=>[0,1,2].some(j=>at(Math.floor((h.x+20)/T),Math.floor(h.y/T)+j)));
  if(h.sol&&(mur||vide||al()<.01)||!h.sol&&(h.accroche||h.vy>60&&h.air&&(q!='neige'||al()<.04))){K.s=0;appui('s')}
  if(i%35==0)tire();if(i%50==20)frappe();pas(1/60);m=Math.max(m,h.x/T)}
 K.d=0;K.g=0;K.s=0;if(N.solo){N.equipe=N.solo;delete N.solo}return{fini:!!finT,loin:+(m/N.fin).toFixed(2)}};
module.exports={resout,solo};
