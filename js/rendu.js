/* Affichage : décor, voile gris percé par les couleurs, puis héros et effets par-dessus. */
const cv=$('g'),X=cv.getContext('2d'),cam={x:0,y:0};
const gris=document.createElement('canvas'),GX=gris.getContext('2d');
let VW=1040,VH=585;
function taille(){const r=innerWidth/innerHeight;VH=r<1?Math.min(1040,585/r):680; // hauteur de monde visible : plus grand = vue plus large
  VW=Math.round(VH*r);VH=Math.round(VH);const s=Math.min(2,Math.max(1,innerHeight*Math.min(devicePixelRatio||1,2)/VH));cv.width=VW*s;cv.height=VH*s;cv.s=s;gris.width=Math.ceil(VW/8);gris.height=Math.ceil(VH/8)}
addEventListener('resize',taille);taille();
const spr=(im,x,y,d=1,k=3)=>{X.save();X.translate(Math.round(x),Math.round(y));X.scale(d,1);X.drawImage(im,-im.width*k/2,-im.height*k,im.width*k,im.height*k);X.restore()};
const obj=(n,x,y,k=1)=>{const[a,w,hh,im=OBJ,b=0]=OBJETS[n];if(im.complete)X.drawImage(im,a,b,w,hh,Math.round(x-w*k/2),Math.round(y-hh*k),w*k,hh*k)};
const THEMES={refuge:{trou:'#24123a',bord:'#2a1a12',blocs:REFUGE.blocs},etincelles:{trou:'#24123a',bord:'#2a0f14',blocs:ETI.blocs},foret:{trou:'#1c2a26',bord:'#16211c',blocs:FORET.blocs},confiseries:{trou:'#5e2a24',bord:'#3a1414',blocs:CONF.blocs},cavernes:{trou:'#1a1638',bord:'#0c0a20',blocs:CAV.blocs},songes:{trou:'#120c26',bord:'#1d1440',blocs:SOLS_SONGES[0]},sables:{trou:'#5a2430',bord:'#7a3a34',blocs:SABLES.blocs},melodies:{trou:'#1a1038',bord:'#24124e',blocs:MEL.blocs}};
function couche(im,vitesse,y,k){if(!im.complete||!im.width)return;const w=im.width*k;for(let x=-((cam.x*vitesse)%w);x<VW;x+=w)X.drawImage(im,Math.floor(x),Math.round(y),Math.ceil(w)+1,im.height*k)}
function dessineFond(){
  const cy=cam.y-(H*T-VH); // 0 tout en bas du niveau, négatif quand on grimpe
  if(N.theme=='confiseries'){
    const k=(VH-120)/281;X.fillStyle='#f7b48f';X.fillRect(0,0,VW,VH);couche(CONF.ciel,.1,0,k);
    const m=VH-90-cy*.12;couche(CONF.montagnes,.3,m-259*1.4,1.4);X.fillStyle='#f3d3c4';X.fillRect(0,m-2,VW,VH);
    couche(CONF.collines,.6,VH-30-cy*.3-341*1.1,1.1);return}
  if(N.theme=='cavernes'){X.fillStyle='#1c1a4a';X.fillRect(0,0,VW,VH);const k=VH*1.12/362;couche(CAV.lointain,.1,-VH*.05-cy*.04,k);couche(CAV.colonnes,.3,-VH*.04-cy*.08,k);const b=VH*.8-cy*.3;couche(CAV.rochers,.6,b-362*1.5,1.5);X.fillStyle='#2a2758';X.fillRect(0,b-3,VW,VH);return}
  if(N.theme=='refuge'){X.fillStyle='#1d5a50';X.fillRect(0,0,VW,VH);couche(REFUGE.ciel,.08,-VH*.03-cy*.03,VH*1.0/362);const b=11*T-cam.y+14;couche(REFUGE.collines,.35,b-200*1.5,1.5);X.fillStyle='#3d6a2c';X.fillRect(0,b-3,VW,VH);return}
  if(N.theme=='foret'){ // lointain brumeux, grands arbres, sous-bois
    X.fillStyle='#0a4c60';X.fillRect(0,0,VW,VH);couche(FORET.ciel,.08,-VH*.03-cy*.03,VH*1.06/362);
    const b=VH*.9-cy*.2,k=Math.max(1.75,b/355);couche(FORET.pres,.3,b-362*k,k);X.fillStyle='#0f3b40';X.fillRect(0,b-3,VW,VH);
    couche(FORET.sousbois,.6,VH-cy*.3-362*1.2+30,1.2);X.fillStyle='#0d2a2c';X.fillRect(0,VH-cy*.3+27,VW,VH);return}
  if(N.theme=='songes'){fondSonges();return}
  if(N.theme=='sables'){fondSables();return}
  if(N.theme=='melodies'){fondMelodies();return}
  // royaume des Étincelles : ciel, village au loin, ateliers tout près
  X.fillStyle='#5630a0';X.fillRect(0,0,VW,VH);couche(ETI.ciel,.1,-cy*.03,VH*.95/362);
  couche(ETI.village,.3,VH*.7-cy*.15-245*1.6,1.6);const f=VH*.82-cy*.3;X.fillStyle='#4a2c80';X.fillRect(0,VH*.7-cy*.15-22,VW,VH);
  couche(ETI.ateliers,.6,f-222*1.45,1.45);X.fillStyle='#2c1746';X.fillRect(0,f+138*1.45,VW,VH)}
function bloc(c,x,y,px,py){ // une case du décor, selon le thème
  const v=(x*7+y*3)%4;
  const th=THEMES[N.theme];
  if(!th.blocs.complete)return;const deLEau=N.epreuve&&c>=GELEE_EAU;if(!deLEau&&N.theme=='sables'){blocSables(c,x,y,px,py);return}if(!deLEau&&N.theme=='melodies'){blocMelodies(c,x,y,px,py);return}const B=deLEau?CAV.blocs:N.theme=='songes'?blocsSonges(x):th.blocs;
  if(c==2&&N.theme=='songes'&&estReve(x,y))return; // dessinée par songesDessus
  if(c==EAU){const q=Math.round(Math.sin(temps*2+x*.9)*3);X.fillStyle='#1a86dc';X.fillRect(px,py+24,T,24);X.drawImage(B,528,0,48,48,px,py+q,T,T-q);return}
  if(c==FOND_EAU){let p=1;while(at(x,y-p)==FOND_EAU)p++;X.fillStyle=['#0f63b8','#0d58a8','#0b4d98','#094388'][Math.min(3,p-1)];X.fillRect(px,py,T,T);
    if((x*7+y*5)%4==0){X.fillStyle='#4fb0f0';const o=(temps*22+x*31)%T;X.fillRect(px+18,py+T-o-6|0,6,6);X.fillRect(px+30,py+(T*1.5-o)%T|0,3,3)}return}
  if(c==CASCADE){X.fillStyle='#2f8fe0';X.fillRect(px+3,py,42,T);
    for(let i=0;i<7;i++){const l=[60,84,40][i%3],v=260+i%3*50,q=((temps*v+i*37-y*T)%l+l)%l;X.fillStyle=['#5fc0f8','#1f6fc8','#a8e6ff'][i%3]; // filets d'eau continus d'une case à l'autre
      for(let k=-2;k<3;k++){const yy=k*l+q|0,y0=Math.max(0,yy),y1=Math.min(T,yy+l*.55|0);if(y1>y0)X.fillRect(px+4+i*6,py+y0,i%3==1?6:4,y1-y0)}}
    if(at(x,y+1)==1){X.fillStyle='#e8f8ff';for(let i=0;i<6;i++){const t=9+Math.sin(temps*9+i*2)*4|0;X.fillRect(px-6+i*10,py+T-t,10,t)}}return}
  if(c==GELEE_EAU){const g=geles.find(g=>g.x==x&&g.y==y);if(g&&g.t<1.8&&Math.floor(temps*10)%2)X.globalAlpha=.45;X.drawImage(B,480,0,48,48,px,py,T,T);X.globalAlpha=1;return}
  const i=c==1?(y>0&&y<H&&at(x,y-1)!=1&&at(x,y-1)!=3&&at(x,y-1)<EAU&&!(N.plafond&&y<=1)?(N.place&&x>=N.place[0]&&x<=N.place[1]?9:N.theme=='cavernes'?((N.glissant||[]).some(([a,b])=>x>=a&&x<=b)?1:x%5==3?2:0):seg[x]%3):(N.theme=='cavernes'?[4,4,3,4,4,3,4,5][Math.floor(hasard(x*13+y*57)*8)]:3+(x*5+y*7+(x*y>>1))%3)):c==2?(at(x-1,y)!=2?6:at(x+1,y)!=2?8:7):c==3?9:10;
  if(c==4){if(N.theme=='songes'){trampoline(x,y,rebond.t>0&&Math.abs(rebond.x-x)<3&&rebond.y==y?Math.round(Math.sin(rebond.t*40)*rebond.t*28):0);return}const q=rebond.t>0&&Math.abs(rebond.x-x)<2&&rebond.y==y?Math.sin(rebond.t*40)*rebond.t*28:0;X.drawImage(B,480,0,48,48,px-q/2,py+q,T+q,T-q)}
  else X.drawImage(B,i*48,0,48,48,px,py,T,T)}
function dessineNiveau(){
  const x0=Math.max(0,Math.floor(cam.x/T)-1),x1=Math.min(W-1,x0+Math.ceil(VW/T)+2);
  const D=THEMES[N.theme];if(N.paisible){dessineArbre();dessineCaches()}if(N.theme=='songes')arbreSonges();if(N.theme=='sables')murRuines();if(N.theme=='melodies')murTemple();for(const[n,x]of N.decor||[])if(!MACHINES[n]&&Math.abs(x*T-cam.x-VW/2)<VW/2+200)obj(n,x*T+24,solEn(Math.floor(x))*T+3);
  for(const m of machines)if(Math.abs(m.x-cam.x-VW/2)<VW/2+200)dessineMachine(m);
  X.fillStyle=D.trou;for(const[a,b,c,d]of N.creux)X.fillRect(a*T,c*T,(b-a+1)*T,(d-c+1)*T);
  const bouches=boucheCaches();for(let x=x0;x<=x1;x++)for(let y=N.plafond?-7:0;y<H+5;y++){const c=y<0?(at(x,0)==1?1:0):y<H?map[y][x]:(map[H-1][x]==1?1:0);if(!c)continue;
    bloc(c,x,y,x*T,y*T);
    if(c==1&&y>=0&&y<H){X.fillStyle=N.theme=='songes'?bordSonges(x):D.bord;if(x>0&&at(x-1,y)!=1)X.fillRect(x*T,y*T,3,T);if(x<W-1&&at(x+1,y)!=1)X.fillRect(x*T+T-3,y*T,3,T);if(y<H-1&&at(x,y+1)!=1)X.fillRect(x*T,y*T+T-3,T,3)}}
  deboucheCaches(bouches);if(N.theme=='songes')songesNiveau();if(N.theme=='sables')sablesNiveau();if(N.theme=='melodies')melodiesNiveau();epreuveNiveau();
  N.secrets.forEach(([a,b,c,d,graine],i)=>{const vu=secretsVus.includes(i),x=(a+b+1)/2*T,y=(d+1)*T+2;if(graine||estCache(x,y-20))return;if(N.theme=='foret'){obj('coffreForet',x,y);if(vu)obj('petales1',x,y-46,.8)}else if(N.theme=='sables'){obj('amphore',x,y);if(vu)obj('graineDoree',x,y-84+(calme?0:Math.sin(temps*2)*4))}else obj(vu?'coffreOuvert':'coffre',x,y)}); // un coffre par secret
  mecasNiveau();
  for(const m of mobiles)if(m.pont){if(m.pont>1||Math.floor(temps*10)%2){const n=1+Math.min(3,Math.floor(m.age*14)),[a,w,hh]=OBJETS['racine'+n];if(OBJ5.complete){X.save();X.translate(Math.round(m.x+m.w/2),m.y);X.scale((m.d||1)*m.w/176,1);X.drawImage(OBJ5,a,0,w,hh,-103,-10,w,hh);X.restore()}}}else if(!m.cache)X.drawImage(ETI.blocs,528,0,168,70,m.x,m.y-2,m.w,70*m.w/168);
  for(const d of N.drapeaux)obj(N.theme=='foret'?cp>=d?'drapeauForet':'drapeauForetEteint':cp>=d?'drapeau':'drapeauEteint',d*T+50,solEn(d)*T+3);
  for(const s of stalactites)if(s.etat!='absente'&&CAV.blocs.complete)X.drawImage(CAV.blocs,624,0,64,64,Math.round(s.x-32+(s.etat=='tremble'?Math.sin(temps*70)*3:0)),Math.round(s.y)-4,64,64);
  dessineFleurEcole();if(!N.paisible)obj('mortier',N.fin*T+90,solEn(N.fin)*T+4);}
function dessineCreatures(){ // par-dessus le voile : corrompues, sombres aux yeux rouges ; libérées, en couleurs
  const pose=(im,e,ec,dy=0)=>{X.save();X.translate(Math.round(e.x),Math.round(e.y+dy)+3);if(e.bas){X.translate(e.s*20,-46);X.scale(e.d,1);X.rotate(e.bas*Math.PI/2)}else X.scale(e.d*(2-ec),ec);if(e.f)X.filter='brightness(2)';if(e.roule){X.translate(0,-28);X.rotate(e.roule);X.translate(0,28)}{const[P,c,hc,pied]=PLANCHES[ENNEMIS[e.k].planche];X.drawImage(P,im[0]*c,im[1]*hc,c,hc,-c/2,-pied,c,hc)}X.restore()};
  for(const e of ennemis){const d=ENNEMIS[e.k];if(e.absent>0||estCache(e.x,e.y-20))continue;e.roule=d.roule?.(e)?e.t*14:0;
    pose([e.f&&!e.meche?4:d.cas(e),d.ligne+PLANCHES[d.planche][4]],e,e.k=='guimauve'&&e.t>.95&&e.y>=e.sol||e.k=='automate'&&e.t>1.25&&e.y>=e.sol?.86:1);
    if(e.gel>0&&CAV.blocs.complete){const l=(d.l||26)+10,t=d.h+6;X.globalAlpha=e.gel<1.5&&Math.floor(temps*10)%2?.2:.42;X.drawImage(CAV.blocs,480,0,48,48,Math.round(e.x-l),Math.round(e.y-t+4),l*2,t);X.globalAlpha=1}}
  for(const e of libres){X.globalAlpha=clamp((3.2-e.t)*2,0,1);const l=ENNEMIS[e.k].ligne;const s=ENNEMIS[e.k].special?.(e.t);e.roule=0;pose([s?7:5+(Math.floor(e.t*4)&1),l],e,s?1:1+Math.sin(e.t*12)*.08,s?0:-Math.abs(Math.sin(e.t*6))*(ENNEMIS[e.k].vol?10:30))}X.globalAlpha=1}
function dessineGraines(){N.secrets.forEach(([a,,,d,graine],i)=>{if(graine!='graine')return;const x=(a+.5)*T,y=(d+1)*T+3; // endormie elle respire doucement ; réveillée elle fleurit
  if(secretsVus.includes(i)){obj('buisson',x-30,y,.9);obj('buisson',x+34,y,.8);obj('graine',x,y-22+(calme?0:Math.sin(temps*2)*4),1.15)}else obj('graineDort',x,y,1+(calme?0:Math.sin(temps*1.6)*.05))})}
function dessineVoile(){
  GX.globalCompositeOperation='source-over';GX.clearRect(0,0,gris.width,gris.height);GX.fillStyle='#777';GX.fillRect(0,0,gris.width,gris.height);GX.globalCompositeOperation='destination-out';
  for(const t of taches){const x=(t.x-cam.x)/8,y=(t.y-cam.y)/8,r=t.r/8,m=r*1.15;if(r<.5||x+m<0||x-m>gris.width||y+m<0||y-m>gris.height)continue;perce(GX,t,x,y,r)}GX.globalAlpha=1
  X.globalCompositeOperation='saturation';X.globalAlpha=.88;X.imageSmoothingEnabled=true;X.drawImage(gris,0,0,gris.width*8,gris.height*8);X.imageSmoothingEnabled=false;X.globalAlpha=1;X.globalCompositeOperation='source-over'}
const hautUtile=(k=.11)=>Math.round(VW<VH?VH*.27:Math.max(VH*k,70*VH/innerHeight)); // sous la barre du haut, quelle que soit la taille de l'écran
function dessineMots(){if(annonceT>0)return;X.font='24px VT323,monospace';X.textAlign='center';X.lineJoin='round';const haut=(VW<VH?170:70)*VH/innerHeight;for(const[mx,y,t]of N.mots){if(!motVisible(t)||t=='Zzz...'&&N.secrets.some((s,i)=>s[4]=='graine'&&secretsVus.includes(i))||prison&&Math.abs(mx*T-prison.x)<200)continue;
  const ax=mx*T;if(ax<cam.x-60||ax>cam.x+VW+60)continue;const l=lignes(t,Math.min(430,VW-60)),w=Math.max(...l.map(m=>X.measureText(m).width))/2+10,x=clamp(ax,cam.x+w,cam.x+VW-w); // l'indication reste entière tant que son objet est visible
  l.forEach((m,i)=>{const y0=y*T-l.length*24,yy=y*T+(i-l.length+1)*24+(y0>cam.y-90&&y0<cam.y+haut?cam.y+haut-y0:0);if(['songes','sables','melodies'].includes(N.theme)||meca){X.strokeStyle='#1d1a3d';X.lineWidth=5;X.strokeText(m,x,yy)}X.fillStyle='#1d1a3d';X.fillText(m,x+2,yy+2);X.fillStyle='#fff4dc';X.fillText(m,x,yy)})}}
function rendu(){
  const bas=innerWidth<innerHeight?VH*.16:0,cx=clamp(viseBoss(h.x+h.d*70)-VW/2,0,W*T-VW),cy=clamp(h.y-VH*(VW>VH&&grand&&h.x>grand.a-100&&h.x<grand.b+100?.71:.62),-300,H*T-VH+bas);cam.x+=(cx-cam.x)*.12;cam.y+=(cy-cam.y)*.1;
  X.setTransform(cv.s,0,0,cv.s,0,0);X.imageSmoothingEnabled=false;
  const ox=-Math.round(cam.x)+(secoue?rnd(-secoue,secoue):0),oy=-Math.round(cam.y)+(secoue?rnd(-secoue,secoue):0);
  dessineFond();X.save();X.translate(ox,oy);dessineNiveau();X.restore();if(!N.paisible)dessineVoile();
  X.save();X.translate(ox,oy);
  dessineMots();
  dessineLueurs();mecasDessus();dessineSolPieges();if(N.theme=='songes')songesDessus();dessineFleurs();epreuveDessus();dessineGraines();
  for(const c of caisses){if(estCache(c.x,c.y))continue;X.globalAlpha=c.t>0?.25:1;obj('caisse',c.x,c.y+27)}X.globalAlpha=1;dessinePapillons();if(N.paisible)dessineRefuge();dessineCreatures();dessineBoss();dessineDino();dessineGolem();dessineGrand();dessinePrison();dessineAnneaux();
  dessineCoeurs();for(const e of etinc)if(e.x>cam.x-40&&e.x<cam.x+VW+40&&!estCache(e.x,e.y))obj('etincelle',e.x,e.y+19+Math.sin(temps*4+e.x)*4);
  const p=h;if(!(p.mixe&&p.assis)&&!p.mortier&&!(p.inv>0&&!p.mort&&Math.floor(temps*18)%2)){
    const ec=p.land>0?1-p.land*.9:!p.sol&&p.vy<-500?1.04:1; // écrasement et étirement
    X.save();X.translate(Math.round(p.x),Math.round(p.y+(p.enlise||0)*30)+2);if(p.enlise>0){X.beginPath();X.rect(-90,-220,180,216-p.enlise*30);X.clip()}const bas=solide(p.x,p.y-T-8)&&!p.mort;p.tasse=(p.tasse||0)+((bas&&p.def.h<T?1:0)-(p.tasse||0))*.3; // se baisse sous un plafond
    X.scale(p.d*(2-ec),ec*(1-p.tasse*.24));dessineHeros(X,p.def,choisitImage(p));X.restore()}
  for(const f of feux){X.globalAlpha=Math.min(1,(.7-f.t)*4);obj(f.t<.12?'feu1':f.t<.25?'feu2':'feu3',f.x,f.y+115,1+f.t*.4)}X.globalAlpha=1;
  for(const q of petales)if(q.t>=0){X.globalAlpha=Math.min(1,(.6-q.t)*5);obj('petales'+(1+Math.min(2,Math.floor(q.t*9))),q.x,q.y+36)}X.globalAlpha=1;
  for(const t of tirs)if(TIRS[t.k].objet){const n=TIRS[t.k].objet(t);X.save();X.translate(Math.round(t.x),0);X.scale(t.d,1);obj(n,-20,t.y+OBJETS[n][2]/2);X.restore()}else spr(TIRS[t.k].image(t),t.x,t.y+14,t.d);
  for(const q of parts){X.globalAlpha=Math.min(1,q.t/q.T*1.6);X.fillStyle=q.c;const s=Math.ceil(q.s*Math.min(1,q.t/q.T+.3)/3)*3;X.fillRect(Math.round(q.x/3)*3,Math.round(q.y/3)*3,s,s)}
  dessusPieges();dessineDangers();X.restore();X.globalAlpha=1;dessineLumiere();if(N.paisible)couche(REFUGE.premier,1.25,VH-98*1.3+4,1.3);dessineConsigne();songesConsigne();sablesConsigne();melodiesConsigne();mecasConsigne();epreuveConsigne();grandConsigne();bourgeonsConsigne();dessineLecon();dessineManche();dessineDialogue();
  if(annonceT>0){X.globalAlpha=Math.min(1,annonceT*2);X.font='44px VT323,monospace';X.textAlign='center';X.fillStyle='#1d1a3d';X.fillText(annonceTxt,VW/2+3,VH*.26+3);X.fillStyle='#facc32';X.fillText(annonceTxt,VW/2,VH*.26);X.font='28px VT323,monospace';annonceBut.forEach((t,i)=>{const y=VH*.26+36+i*28;X.lineWidth=5;X.lineJoin='round';X.strokeStyle='#1d1a3d';X.strokeText(t,VW/2,y);X.fillStyle='#fff4dc';X.fillText(t,VW/2,y)});X.globalAlpha=1}}
