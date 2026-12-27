/* Les passages secrets. Les pièces creusées dans la roche (creux) sont remplies de roche tant qu'on ne les a pas trouvées :
   ni coffre, ni étincelle, ni lumière ne les trahit. Une pièce se dévoile peu à peu, à partir de l'endroit où l'on entre.
   Reste visible : l'entrée d'un vrai trou (une case d'ombre), et les pièces dont on a besoin pour avancer (torche ou levier dedans).
   sauve.passages garde les pièces trouvées, niveau par niveau. */
let passages=[],caseCachee=new Map;
if(!sauve.passages||typeof sauve.passages!='object'||Array.isArray(sauve.passages))sauve.passages={};
function preparePassages(){
  passages=[];caseCachee=new Map;if(N.paisible||N.ecole||N.epreuve)return;
  const restent=N.creux.map(r=>[...r]),touche=([a,b,c,d],[e,f,g,k])=>e<=b+1&&f>=a-1&&g<=d+1&&k>=c-1&&!((e>b||f<a)&&(g>d||k<c));
  while(restent.length){const p=[restent.shift()];for(let i=0;i<p.length;i++)for(let j=restent.length-1;j>=0;j--)if(touche(p[i],restent[j]))p.push(...restent.splice(j,1));
    const dedans=(x,y)=>p.some(([a,b,c,d])=>x>=a&&x<=b&&y>=c&&y<=d),mur=(x,y)=>illusions.some(i=>i.k=='mur'&&x>=i.a&&x<=i.b&&y>=i.c&&y<=i.d),faux=(x,y)=>(N.facades||[]).some(([a,b,c,d])=>x>=a&&x<=b&&y>=c&&y<=d);
    if([...(N.torches||[]),...(N.leviers||[])].some(([x,y])=>dedans(Math.floor(x),y-1)))continue;
    const q={cle:p[0][0]+'_'+p[0][2],t:-1,x:0,y:0,entrees:[],bouchons:[]},cases=[];
    for(const[a,b,c,d]of p)for(let x=a;x<=b;x++)for(let y=c;y<=d;y++){
      if(mur(x,y)){q.bouchons.push([x,y]);continue}if(at(x,y)||caseCachee.has(x+W*y))continue;
      let trou=false;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j,v=at(X,Y);if(dedans(X,Y)&&!mur(X,Y))continue;if(v==3||v==CASCADE)q.bouchons.push([X,Y]);else if(v==0||v==2&&j){if(faux(x,y))q.entrees.push([x+(i>0?1:i<0?0:.5),y+.5,i,j]);else trou=true}}
      if(!trou){cases.push([x,y]);caseCachee.set(x+W*y,{p:q,x,y})}}
    if(!cases.length)continue;if((sauve.passages[N.id]||[]).includes(q.cle)||p.some(([a,b,c,d])=>N.secrets.some(([e,f,g,k],i)=>secretsVus.includes(i)&&e>=a&&f<=b&&g>=c&&k<=d)))q.t=99;passages.push(q)}}
const caseVoilee=(x,y)=>{const c=caseCachee.get(x+W*y);return!!c&&(c.p.t<0||Math.hypot(x+.5-c.p.x,y+.5-c.p.y)>c.p.t*15)};
const estCache=(x,y)=>caseCachee.size>0&&caseVoilee(Math.floor(x/T),Math.floor(y/T)); // un point du monde encore caché
function devoile(p,x,y){if(p.t>=0)return;p.t=0;p.x=x;p.y=y;(sauve.passages[N.id]??=[]).push(p.cle);enregistre();bip(330,494,.35,'sine',.07);bip(494,740,.4,'sine',.06,.12);
  for(let i=0;i<10;i++)parts.push({x:x*T,y:y*T,vx:rnd(-90,90),vy:rnd(-110,30),t:.7,T:.7,c:i%2?'#fff4dc':'#b9a7e8',s:6,g:60,f:1})}
function pasPassages(dt){
  for(const p of passages){if(p.t>=0){p.t+=dt;continue}
    const b=p.bouchons.find(([x,y])=>!at(x,y));if(b&&Math.abs(b[0]*T-h.x)<900){devoile(p,b[0]+.5,b[1]+.5);continue}
    // un faux mur respire : de temps en temps, une poussière de lumière s'en échappe
    const e=p.entrees[Math.floor(Math.random()*p.entrees.length)];if(e&&aLEcran(e[0]*T,40)&&Math.random()<dt*(calme?.5:1.3))parts.push({x:e[0]*T+e[2]*4,y:e[1]*T+rnd(-20,20),vx:e[2]*rnd(14,34),vy:e[3]*20-rnd(4,16),t:1.6,T:1.6,c:'#ffe9a8',s:5,g:0,f:0})}
  if(!h.mort)for(const y of[h.y-10,h.y-h.def.h*.6]){const c=caseCachee.get(Math.floor(h.x/T)+W*Math.floor(y/T));if(c)devoile(c.p,h.x/T,y/T)}}
/* le temps de dessiner le décor, les cases cachées redeviennent de la roche */
function boucheCaches(){const l=[];for(const[,c]of caseCachee)if(aLEcran(c.x*T,120)&&caseVoilee(c.x,c.y)&&!map[c.y][c.x]){map[c.y][c.x]=1;l.push(c)}return l}
const deboucheCaches=l=>{for(const c of l)map[c.y][c.x]=0};

/* ---------- les indications écrites se font rares, puis disparaissent : on observe, on essaie ---------- */
const TROP_DIRE=['Tiens ? Ce mur sonne creux.','Il y a un courant d’air dans ce mur.','Encore un mur fissuré.','Un tunnel à la taille d’un biscuit.','Ce mur en chocolat brille un peu trop.','Le glaçage sonne creux.','Et derrière cette cascade ?'];
const mechesDites=()=>['village','confiseries'].includes(royaumeDe(N.id)); // les royaumes où le jeu explique encore ses machines
const motVisible=t=>N.paisible||N.ecole||t=='Zzz...'||!TROP_DIRE.includes(t)&&(mechesDites()||N.id=='cavernes1');
/* dans le menu Pause, une aide que l'on demande */
/* un secret qui attend un héros pas encore rencontré : on le dit une fois, pour que personne ne s'acharne sur le mur */
let plusTard=new Set;
function pasPlusTard(p){if(annonceT>0||parle||lecon||scene||N.ecole||N.epreuve||enCombat()||enCombatGrand())return;const x=p.x/T,y=p.y/T,i=N.secrets.findIndex((s,i)=>s[5]&&!EQUIPE.includes(s[5])&&!secretsVus.includes(i)&&!plusTard.has(i)&&x>s[0]-3.5&&x<s[1]+4.5&&y>s[2]-4&&y<s[3]+3);if(i<0)return;plusTard.add(i);annonce('Un secret pour plus tard',['Il attend un héros que tu n’as pas','encore rencontré : tu reviendras !'])}
function indice(){if(N.epreuve)return indiceEpreuve();const x=h.x/T,manqueIci=N.secrets.map((s,i)=>[s,i]).filter(([s,i])=>!secretsVus.includes(i)&&besoin(s)&&Math.abs((s[0]+s[1])/2-x)<12)[0];
  const m=N.mots.filter(m=>m[2]!='Zzz...'&&m[0]>x-9&&m[0]<x+16).sort((a,b)=>Math.abs(a[0]-x-2)-Math.abs(b[0]-x-2))[0];
  if(m)return m[2];const piege=conseilPiege();if(piege&&!manqueIci)return piege;if(manqueIci)return EQUIPE.includes(besoin(manqueIci[0]))?h.qui==besoin(manqueIci[0])?'Tu as le bon héros pour un secret, tout près d’ici.':'Quelque chose, tout près, attend un autre héros de ton équipe.':'Il y a un secret par ici, mais il attend un héros que tu n’as pas encore rencontré.';
  if(prison)return'Quelqu’un est enfermé tout près. Un bon coup devrait aider.';
  return'Rien de compliqué par ici : continue vers la droite. Et garde l’œil ouvert : une fissure ou une poussière de lumière cachent souvent quelque chose.'}
