/* Affichage : décor, voile gris percé par les couleurs, puis héros et effets par-dessus. */
const cv=$('g'),X=cv.getContext('2d'),cam={x:0,y:0};
const gris=document.createElement('canvas'),GX=gris.getContext('2d');
const ETOILES=Array.from({length:50},()=>[Math.random(),Math.random()]);let VW=1040,VH=585;
function taille(){const r=innerWidth/innerHeight;VH=r<1?Math.min(1040,585/r):680; // hauteur de monde visible : plus grand = vue plus large
  VW=Math.round(VH*r);VH=Math.round(VH);const s=Math.min(2,Math.max(1,innerHeight*Math.min(devicePixelRatio||1,2)/VH));cv.width=VW*s;cv.height=VH*s;cv.s=s;gris.width=Math.ceil(VW/8);gris.height=Math.ceil(VH/8)}
addEventListener('resize',taille);taille();
function repete(img,k,y){const w=img.width*3;for(let x=-((cam.x*k)%w);x<VW;x+=w)X.drawImage(img,Math.round(x),Math.round(y),w,img.height*3)}
const spr=(im,x,y,d=1,k=3)=>{X.save();X.translate(Math.round(x),Math.round(y));X.scale(d,1);X.drawImage(im,-im.width*k/2,-im.height*k,im.width*k,im.height*k);X.restore()};
const obj=(n,x,y,k=1)=>{const[a,w,hh]=OBJETS[n];if(OBJ.complete)X.drawImage(OBJ,a,0,w,hh,Math.round(x-w*k/2),Math.round(y-hh*k),w*k,hh*k)};
const DECOR={trou:'#2e1830',bord:'#2b101c'},DECOR_CONF={trou:'#5e2a24',bord:'#3a1414'};
function couche(im,vitesse,y,k){if(!im.complete||!im.width)return;const w=im.width*k;for(let x=-((cam.x*vitesse)%w);x<VW;x+=w)X.drawImage(im,Math.floor(x),Math.round(y),Math.ceil(w)+1,im.height*k)}
function dessineFond(){
  const cy=cam.y-(H*T-VH); // 0 tout en bas du niveau, négatif quand on grimpe
  if(N.theme=='confiseries'){
    const k=(VH-120)/281;X.fillStyle='#f7b48f';X.fillRect(0,0,VW,VH);couche(CONF.ciel,.1,0,k);
    const m=VH-90-cy*.12;couche(CONF.montagnes,.3,m-259*1.4,1.4);X.fillStyle='#f3d3c4';X.fillRect(0,m-2,VW,VH);
    couche(CONF.collines,.6,VH-30-cy*.3-341*1.1,1.1);return}
  const[c1,c2]=N.ciel,n=12;for(let i=0;i<n;i++){const k=i/(n-1);X.fillStyle=`rgb(${c1.map((v,j)=>Math.round(v+(c2[j]-v)*k))})`;X.fillRect(0,Math.floor(i*VH/n),VW,Math.ceil(VH/n)+1)}
  X.fillStyle='#fff4dc';for(const[a,b]of ETOILES)X.fillRect(((a*VW-cam.x*.05)%VW+VW)%VW|0,b*VH*.55|0,3,3);
  const oy=VH-613-cy*.15;repete(F1,.15,oy+30);repete(F2,.3,oy+60);repete(VIL,.45,VH-536-cy*.3)}
function bloc(c,x,y,px,py){ // une case du décor, selon le thème
  const v=(x*7+y*3)%4;
  if(N.theme!='confiseries'){X.drawImage(c==1?(y&&!solide(x*T+9,y*T-9)&&y<H?TS.herbe[v]:TS.terre[v]):c==2?TS.plat:TS.fiss,px,py,T,T);return}
  if(!CONF.blocs.complete)return;
  const i=c==1?(y&&y<H&&at(x,y-1)!=1&&at(x,y-1)!=3?seg[x]%3:3+(x*5+y*7+(x*y>>1))%3):c==2?(at(x-1,y)!=2?6:at(x+1,y)!=2?8:7):c==3?9:10;
  if(c==4){const q=rebond.t>0&&Math.abs(rebond.x-x)<2&&rebond.y==y?Math.sin(rebond.t*40)*rebond.t*28:0;X.drawImage(CONF.blocs,480,0,48,48,px-q/2,py+q,T+q,T-q)}
  else X.drawImage(CONF.blocs,i*48,0,48,48,px,py,T,T)}
function dessineNiveau(){
  const x0=Math.max(0,Math.floor(cam.x/T)-1),x1=Math.min(W-1,x0+Math.ceil(VW/T)+2);
  const D=N.theme=='confiseries'?DECOR_CONF:DECOR;for(const[n,x]of N.decor||[])if(Math.abs(x*T-cam.x-VW/2)<VW/2+200)obj(n,x*T+24,solEn(Math.floor(x))*T+3);
  X.fillStyle=D.trou;for(const[a,b,c,d]of N.creux)X.fillRect(a*T,c*T,(b-a+1)*T,(d-c+1)*T);
  for(let x=x0;x<=x1;x++)for(let y=0;y<H+5;y++){const c=y<H?map[y][x]:(map[H-1][x]==1?1:0);if(!c)continue;
    bloc(c,x,y,x*T,y*T);
    if(c==1&&y<H){X.fillStyle=D.bord;if(x>0&&at(x-1,y)!=1)X.fillRect(x*T,y*T,3,T);if(x<W-1&&at(x+1,y)!=1)X.fillRect(x*T+T-3,y*T,3,T);if(y<H-1&&at(x,y+1)!=1)X.fillRect(x*T,y*T+T-3,T,3)}}
  for(const m of mobiles)for(let x=0;x<m.w;x+=T){const w=Math.min(T,m.w-x);X.drawImage(TS.plat,0,0,w/3,16,m.x+x,m.y,w,T)}
  for(const d of N.drapeaux)obj(cp>=d?'drapeau':'drapeauEteint',d*T+50,solEn(d)*T+3);
  spr(S.mortier,N.fin*T+80,solEn(N.fin)*T+3);}
function dessineCreatures(){ // par-dessus le voile : corrompues, sombres aux yeux rouges ; libérées, en couleurs
  const pose=(im,e,ec,dy=0)=>{X.save();X.translate(Math.round(e.x),Math.round(e.y+dy)+3);X.scale(e.d*(2-ec),ec);if(e.f)X.filter='brightness(2)';if(im.length)X.drawImage(CONF.ennemis,im[0]*100,im[1]*90,100,90,-50,-87,100,90);else X.drawImage(im,-im.width*1.5,-im.height*3,im.width*3,im.height*3);X.restore()};
  for(const e of ennemis){const d=ENNEMIS[e.k];if(d.cas)pose([e.f?4:d.cas(e),d.ligne+3],e,e.k=='guimauve'&&e.t>.95&&e.y>=e.sol?.86:1);else pose(corrompt(d.image(e)),e,e.k=='goutte'?1+Math.sin(e.t*9)*.07:1)}
  for(const e of libres){X.globalAlpha=clamp((3.2-e.t)*2,0,1);const l=ENNEMIS[e.k].ligne;pose(l>=0?[5+(Math.floor(e.t*4)&1),l]:S[e.k+'Libre'],e,1+Math.sin(e.t*12)*.08,-Math.abs(Math.sin(e.t*6))*(ENNEMIS[e.k].vol?10:30))}X.globalAlpha=1}
function dessineVoile(){
  GX.globalCompositeOperation='source-over';GX.clearRect(0,0,gris.width,gris.height);GX.fillStyle='#777';GX.fillRect(0,0,gris.width,gris.height);GX.globalCompositeOperation='destination-out';
  for(const t of taches){const x=(t.x-cam.x)/8,y=(t.y-cam.y)/8,r=t.r/8,m=r*1.15;if(r<.5||x+m<0||x-m>gris.width||y+m<0||y-m>gris.height)continue;perce(GX,t,x,y,r)}GX.globalAlpha=1
  X.globalCompositeOperation='saturation';X.globalAlpha=.88;X.imageSmoothingEnabled=true;X.drawImage(gris,0,0,gris.width*8,gris.height*8);X.imageSmoothingEnabled=false;X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function rendu(){
  const bas=innerWidth<innerHeight?VH*.16:0,cx=clamp(h.x+h.d*70-VW/2,0,W*T-VW),cy=clamp(h.y-VH*.62,-300,H*T-VH+bas);cam.x+=(cx-cam.x)*.12;cam.y+=(cy-cam.y)*.1;
  X.setTransform(cv.s,0,0,cv.s,0,0);X.imageSmoothingEnabled=false;
  const ox=-Math.round(cam.x)+(secoue?rnd(-secoue,secoue):0),oy=-Math.round(cam.y)+(secoue?rnd(-secoue,secoue):0);
  dessineFond();X.save();X.translate(ox,oy);dessineNiveau();X.restore();dessineVoile();
  X.save();X.translate(ox,oy);
  X.font="24px VT323,monospace";X.textAlign='center';for(const[x,y,t]of N.mots){X.fillStyle='#1d1a3d';X.fillText(t,x*T+2,y*T+2);X.fillStyle='#fff4dc';X.fillText(t,x*T,y*T)}
  dessineFleurs();
  for(const c of caisses){X.globalAlpha=c.t>0?.25:1;obj('caisse',c.x,c.y+27)}X.globalAlpha=1;dessinePapillons();dessineCreatures();
  for(const e of etinc)if(e.x>cam.x-40&&e.x<cam.x+VW+40)obj('etincelle',e.x,e.y+19+Math.sin(temps*4+e.x)*4);
  const p=h;if(!(p.inv>0&&!p.mort&&Math.floor(temps*18)%2)){
    const ec=p.land>0?1-p.land*.9:!p.sol&&p.vy<-500?1.04:1; // écrasement et étirement
    X.save();X.translate(Math.round(p.x),Math.round(p.y)+2);const bas=solide(p.x,p.y-T-8)&&!p.mort;p.tasse=(p.tasse||0)+((bas&&p.def.h<T?1:0)-(p.tasse||0))*.3; // se baisse sous un plafond
    X.scale(p.d*(2-ec),ec*(1-p.tasse*.24));dessineHeros(X,p.def,choisitImage(p));X.restore()}
  for(const t of tirs)spr(TIRS[t.k].image(t),t.x,t.y+14,t.d);
  for(const q of parts){X.globalAlpha=Math.min(1,q.t/q.T*1.6);X.fillStyle=q.c;const s=Math.ceil(q.s*Math.min(1,q.t/q.T+.3)/3)*3;X.fillRect(Math.round(q.x/3)*3,Math.round(q.y/3)*3,s,s)}
  X.restore();X.globalAlpha=1;
  if(annonceT>0){X.globalAlpha=Math.min(1,annonceT*2);X.font='44px VT323,monospace';X.textAlign='center';X.fillStyle='#1d1a3d';X.fillText(annonceTxt,VW/2+3,VH*.26+3);X.fillStyle='#facc32';X.fillText(annonceTxt,VW/2,VH*.26);X.globalAlpha=1}}
