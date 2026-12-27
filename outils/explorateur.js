/* Explore un niveau avec les vraies règles de déplacement, sans créatures, et dit :
   - si on peut le finir avec les héros donnés, les endroits d'où on ne peut plus repartir, et ce qui reste hors d'atteinte
   Usage : node outils/explorateur.js niveau héros[,héros] ...  niveau@drapeau part d'un drapeau       (exemple : village2 artificier confiseries2 artificier,ninja) */
const {chromium}=require('playwright'),path=require('path');
const explore=([id0,qui,max,LIMITE])=>{const[id,dep]=id0.split('@'); // exécuté dans la page
  const rien=()=>{};for(const f of['bip','bruit','boum','pouf','givre','paillettes','annonce','enregistre','sauvePartie','colore'])window[f]=rien;
  EQUIPE.length=0;EQUIPE.push(...qui);commence(id);if(dep){cp=+dep;placeHeros(qui[0]);reprendMecas()}etat='jeu';ennemis=[];stalactites=[];prison=null;scene=null;boss=null;grand=null;mobiles=mobiles.filter(m=>!m.cache);if(cauchemar)cauchemar=null;dino=null;golem=null;parle=null;
  // ce qu'un peu de couleur réveille est réveillé d'avance
  for(const r of reves){r.ok=true;for(let x=r.a;x<=r.b;x++)map[r.r][x]=2}for(const r of ressorts)r.ok=true;for(const p of portes){p.ok=true;for(let y=p.a;y<=p.b;y++)map[y][p.x]=0}
  for(const b of bassins)remplitBassin(b);for(const i of illusions)if(qui.includes('renard')&&i.k!='faux')remplit(i,i.k=='mur'?0:2);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=map[y][x];if(c==3&&qui.includes('artificier'))map[y][x]=0;if(qui.includes('neige')){if(c==EAU)map[y][x]=1;if(c==CASCADE&&qui.includes('artificier'))map[y][x]=0}}
  const cmd={};Actions.tenue=k=>!!cmd[k];const liees=mobiles,M=meca;
  const cartes={},sig=()=>M?M.grilles.map(g=>+g.ok).join('')+'/'+JSON.stringify(M.pos):'';let sigVue='';const garde=()=>{const k=sig();cartes[k]??=map.map(l=>l.slice());return k}; // la carte ne change qu'avec les grilles et les leviers
  const prend=()=>({h:{...h},t:temps,carte:garde(),mob:liees.map(m=>[m.x,m.y,m.dx]),to:M&&M.torches.map(t=>t.ok),gr:M&&M.grilles.map(g=>g.ok),mi:M&&{...M.minutes},le:M&&M.leviers.map(v=>v.t),pos:M&&{...M.pos},ca:M&&M.canons.map(c=>c.t)});
  const rend=s=>{h={...s.h};temps=s.t;liees.forEach((m,i)=>[m.x,m.y,m.dx]=s.mob[i]);mobiles=liees;taches=[];parts=[];feux=[];tirs=[];finT=0;secretsVus=[];pris=[];if(M){M.torches.forEach((t,i)=>t.ok=s.to[i]);M.grilles.forEach((g,i)=>{g.ok=s.gr[i]});M.minutes={...s.mi};M.leviers.forEach((v,i)=>v.t=s.le[i]);M.pos={...s.pos};M.canons.forEach((c,i)=>c.t=s.ca[i])}map=cartes[s.carte].map(l=>l.slice())};
  const cle=()=>{const x=h.x/T,pres=(o,c)=>o.some(o=>Math.abs((o.x||0)/T-x)<c),bouge=liees.some(m=>x>(m.x0/T)-4&&x<(m.x0+m.c+m.w)/T+4)||M&&pres(M.jets.filter(j=>j.per),4);
    return[Math.floor(h.x/24),Math.floor(h.y/24),+h.sol,h.accroche,+h.air,h.qui[0]+h.qui[1],Math.sign(Math.round(h.vx/160)),h.vole||h.mortier?1:0,h.vy<-300?1:0,bouge?Math.floor(temps%8/1):'',M?[M.torches.map(t=>+t.ok).join(''),Object.values(M.pos).join(''),Object.values(M.minutes).map(v=>Math.ceil(v/3)).join()].join('/'):''].join()};
  const vus=new Set,lieux=new Map,toucheEt=new Set,secr=new Set,cais=new Set,coeurT=new Set;
  const note=()=>{const x=h.x/T,y=(h.y-10)/T;for(const e of etincT)if(!toucheEt.has(e.n)&&Math.abs(e.x-h.x)<h.def.l+17&&e.y>h.y-h.def.h-16&&e.y<h.y+12)toucheEt.add(e.n);N.secrets.forEach(([a,b,c,d,g],i)=>{if(x>a-(g?2:0)&&x<b+1+(g?2:0)&&y>c-(g?2:0)&&y<d+1+(g?.5:0))secr.add(i)});for(const c of coeurs)if(Math.abs(c.x-h.x)<h.def.l+24&&c.y>h.y-h.def.h-22&&c.y<h.y+14)coeurT.add(c.n);for(const c of caisses)if(Math.abs(c.x-h.x)<42&&Math.abs(c.y-(h.y-24))<56)cais.add(c);
    if(M)for(const t of M.torches)if(!t.ok&&Math.abs(t.x-h.x)<100&&Math.abs(t.y-60-(h.y-40))<92&&h.sol)allumeTorche(t)};
  const etincT=etinc.slice();etinc=[];caisses.forEach(c=>c);const cs=caisses;caisses=[];
  const joue=(a)=>{ // une petite décision tenue 0,2 s
    cmd.droite=a.d>0;cmd.gauche=a.d<0;cmd.sauter=a.s>0;if(a.s==2)h.buf=.13;if(a.x){h.d=a.d||h.d;h.att=0;toucheMecas(h.x+h.d*40,h.y-46,90)}if(a.q){h.qui=a.q;h.def=HEROS[a.q];h.pilon=false}
    let n=a.x&&h.mortier?44:12;for(let i=0;i<n;i++){h.vie=3;h.inv=1;h.fus=3;caisses=[];temps+=1/60;for(const m of mobiles){if(m.v){pasAscenseur(m);continue}const x=m.x0+(Math.sin(temps*.8)*.5+.5)*m.c;m.dx=x-m.x;m.x=x}
      const avantY=h.y;h.tombe=0;pasHeros(1/60);pasMecas(1/60);if(h.mort||finT||h.y>H*T+60)break;caisses=cs;note();caisses=[]}};
  caisses=cs;const A=[];for(const d of[1,-1,0])for(const s of[0,1,2])A.push({d,s});
  const place=q=>{const d=HEROS[q];for(const o of[-d.l+1,d.l-1])for(let y=4;y<d.h;y+=20)if(solide(h.x+o,h.y-y)||solide(h.x+o,h.y-d.h+1))return false;return true};
  const N0=[],parents=[],fins=[];const ajoute=(p)=>{const k=cle();if(vus.has(k))return idx.get(k);vus.add(k);const i=N0.length;idx.set(k,i);N0.push(prend());parents.push([]);if(h.sol)lieux.set(i,[Math.floor(h.x/T),Math.round(h.y/T)]);return -1-i};const idx=new Map;
  ajoute();const par=[],fait=new Set;const seaux=[];const met=(i,x)=>{const b=Math.floor(x/T);(seaux[b]??=[]).push(i);if(M){const k=M.torches.filter(t=>t.ok).length;(par[k]??=[]).push(i)}};met(0,h.x);let n=0,loin=0,fini=-1,t0=Date.now(),tour=0;
  const pioche=()=>{tour++;if(M&&tour%4>1)for(let k=par.length-1;k>0;k--){const l=par[k];while(l?.length){let j=0,m=-1;for(let q=0;q<8;q++){const c=Math.floor(Math.random()*l.length),z=Object.values(N0[l[c]].mi||{}).reduce((a,b)=>a+b,0)||99;if(z>m){m=z;j=c}}const v=l[j];l[j]=l.at(-1);l.pop();if(!fait.has(v))return v}}if(tour%2)for(let b=seaux.length-1;b>=0;b--)if(seaux[b]?.length)return seaux[b].pop();const pl=[];for(let b=0;b<seaux.length;b++)if(seaux[b]?.length)pl.push(b);return pl.length?seaux[pl[tour%pl.length]].shift():-1};
  for(;;){const i=pioche();if(i>=0&&fait.has(i))continue;if(i>=0)fait.add(i);if(i<0||n>max||Date.now()-t0>(+LIMITE)*1000)break;n++;const s=N0[i];const acts=[...A];if(s.h.sol){if(M?.leviers.some(v=>Math.abs(v.x-s.h.x)<95&&Math.abs(v.y-s.h.y)<70)||M?.canons.some(v=>Math.abs(v.x-s.h.x)<80&&Math.abs(v.y-s.h.y)<50))acts.push({d:0,s:0,x:1});rend(s);if(qui.length>1)for(const q of qui)if(q!=s.h.qui&&place(q))acts.push({d:0,s:0,q})}
    for(const a of acts){rend(s);if(a.d&&!s.h.sol&&s.h.vole)continue;try{joue(a)}catch(e){return{erreur:e.message+' '+e.stack.split('\n')[1]}}
      if(h.mort||h.y>H*T+60){continue}loin=Math.max(loin,h.x/T);if(finT){fini=fini<0?n:fini;fins.push(i);continue}
      const j=ajoute();const k=j<0?-1-j:j;if(k!=i)parents[k].push(i);if(j<0)met(k,h.x)}
    N0[i]={h:{x:s.h.x,y:s.h.y}}}
  const complet=!seaux.some(b=>b?.length);const bon=new Set(fins),pile=[...bon];while(pile.length)for(const p of parents[pile.pop()])if(!bon.has(p)){bon.add(p);pile.push(p)}
  const pieges={},sur=new Set;if(fini>=0){for(const[i,[x,y]]of lieux)if(bon.has(i))sur.add(x+','+y);for(const[i,[x,y]]of lieux)if(fait.has(i)&&!sur.has(x+','+y))pieges[x+','+y]=1} // endroits d'où aucun essai n'a rejoint la fin
  const nonGris=zonesT().filter(z=>![...lieux.values()].some(([x,y])=>Math.abs(x-z[0])<5&&Math.abs(y-z[1])<6));function zonesT(){return zones.map(z=>[Math.floor(z.x/T),Math.floor((z.y+20)/T)])}
  return{fini:fini>=0,retour:Math.min(...[...lieux.values()].map(l=>l[0])),complet,n,etats:N0.length,loin:+loin.toFixed(1),s:Math.round((Date.now()-t0)/1000),secrets:N.secrets.map((_,i)=>+secr.has(i)).join(''),etincellesLoin:etincT.filter(e=>!toucheEt.has(e.n)).map(e=>[(e.x/T).toFixed(1),Math.floor(e.y/T)].join()).join(' '),coeursLoin:coeurs.filter(c=>!coeurT.has(c.n)).map(c=>[Math.floor(c.x/T),Math.floor(c.y/T)].join()).join(' '),caissesLoin:cs.filter(c=>!cais.has(c)).map(c=>Math.floor(c.x/T)).join(),gris:nonGris.join(' ').slice(0,90),pieges:Object.keys(pieges).join(' ').slice(0,400)}};
const controle=id=>{commence(id);const m=[],dans=(x,m1=0)=>N.sol.find(s=>x>=s[0]+m1&&x<=s[1]-m1);
  for(const d of N.drapeaux){if(!dans(d))m.push('drapeau dans le vide '+d);else if(at(d,solEn(d))!=1||at(d,solEn(d)-1)||at(d,solEn(d)-2))m.push('drapeau bouché '+d);for(const e of N.ennemis)if(Math.abs(e[1]-d)<3&&e[0]!='gecko')m.push('créature près du drapeau '+e+'/'+d)}
  for(const e of N.ennemis)if(!dans(e[1]))m.push('créature dans le vide '+e);for(const[x,y]of N.caisses)if(!at(Math.floor(x),y+1)||solide(x*T+24,y*T+24))m.push('caisse '+x+','+y);
  for(const[x,y]of N.etincelles)if(solide(x*T+24,y*T+24))m.push('étincelle dans un mur '+[x,y]);if(!dans(N.fin,-0)||!dans(N.depart))m.push('départ ou fin');
  N.secrets.forEach(([a,b,c,d,g])=>{const x=Math.floor((a+b+1)/2);if(!at(x,d+1)||solide(x*T+24,d*T+24))m.push('coffre sans sol '+[a,b,c,d])});for(const[n,x]of N.decor||[]){const s=dans(Math.floor(x));if(!s)m.push('décor dans le vide '+[n,x]);if(!OBJETS[n])m.push('objet inconnu '+n)}
  for(const[k,l]of[['torches',N.torches],['leviers',N.leviers]])for(const[x,r]of l||[])if(!at(Math.floor(x),r))m.push(k+' sans sol '+[x,r]);for(const[,,t]of N.mots)if(t.length>70)m.push('mot trop long '+t);
  N.sol.forEach((s,i)=>{if(i&&s[0]<=N.sol[i-1][1])m.push('sols qui se chevauchent '+s)});return m.join(' | ')};
(async()=>{const b=await chromium.launch(),a=process.argv.slice(2),l=[];for(let i=0;i<a.length;i+=2)l.push([a[i],a[i+1].split(',')]);
  const un=async([id,q])=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERREUR',e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(300);const c=await p.evaluate(controle,id.split('@')[0]).catch(e=>e.message.slice(0,300));if(c)console.log(id,'À CORRIGER',c);
    if(process.env.VITE){await p.close();return}const r=await p.evaluate(explore,[id,q,+process.env.MAX||60000,+process.env.LIMITE||50]).catch(e=>({erreur:e.message.slice(0,400)}));console.log(id,q.join(),JSON.stringify(r));await p.close()};
  let i=0;await Promise.all([0,1,2].map(async()=>{while(i<l.length)await un(l[i++])}));await b.close()})();
