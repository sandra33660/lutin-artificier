/* La glace : tout ce que le souffle du bonhomme de neige transforme.
   eau        se gèle en surface et porte les héros, puis fond au bout de dureeGlace() secondes
   cascade    barre le passage ; gelée, elle devient un mur fissuré que la fusée fait éclater
   créature   figée, elle sert de marche ; un coup la libère
   Et les stalactites, qui tremblent puis tombent quand on passe dessous. */
const EAU=7,FOND_EAU=8,CASCADE=6,GELEE_EAU=5;
const dureeGlace=()=>amelioree('givre')?16:9,DUREE_FIGE=7;
let geles=[],stalactites=[];
function prepareGlace(){geles=[];
  for(const[a,b,r,f]of N.eau||[])for(let x=a;x<=b;x++)for(let y=r;y<=f;y++)map[y][x]=y==r?EAU:FOND_EAU;
  for(const[x,a,b]of N.cascades||[])for(let y=a;y<=b;y++)map[y][x]=CASCADE;
  stalactites=(N.stalactites||[]).map(([x,r])=>({x:x*T+24,y0:r*T,y:r*T,vy:0,t:0,etat:'attend'}))}
function givre(x,y,n=8){for(let i=0;i<n;i++)parts.push({x:x+rnd(-20,20),y:y+rnd(-10,8),vx:rnd(-70,70),vy:rnd(-130,-20),t:rnd(.3,.7),T:.7,c:['#fff','#bdeeff','#6fc8ff'][i%3],s:6,g:180,f:2})}
function geleEau(x,y){const g=geles.find(g=>g.x==x&&g.y==y);if(g){g.t=dureeGlace();return}
  if(at(x,y)!=EAU)return;map[y][x]=GELEE_EAU;geles.push({x,y,t:dureeGlace()});givre(x*T+24,y*T,5);bip(1500,900,.08,'triangle',.04)}
function geleCascade(x,y){for(let j=y;at(x,j)==CASCADE;j--)map[j][x]=3;for(let j=y+1;at(x,j)==CASCADE;j++)map[j][x]=3;
  for(let j=0;j<H;j++)if(at(x,j)==3)givre(x*T+24,j*T+24,5);[1400,1100,1600].forEach((f,i)=>bip(f,f*.7,.18,'triangle',.06,i*.06))}
function fige(e){e.gel=DUREE_FIGE*(amelioree('givre')?1.7:1);e.vy=0;givre(e.x,e.y-20,14);bip(1600,700,.2,'triangle',.07)}
const hautFige=e=>e.y-ENNEMIS[e.k].h+4;
function onde(x,y,R=105){ // choc du bonhomme de neige qui retombe
  if(boss&&Math.abs(boss.x-x)<R+30&&Math.abs(boss.y-y)<220)toucheBoss(boss.x,boss.y-60,2);
  if(dino&&Math.abs(dino.x-x)<R+50&&Math.abs(dino.y-y)<230)toucheDino(dino.x,dino.y-60);
  toucheSocle(x,y);toucheGrand(x,y-40,R);colore(x,y-30,R*2,'flocon');secoue=calme?0:7;bruit(.25,.2,500);bip(130,45,.3,'sine',.2);givre(x-40,y,8);givre(x+40,y,8);
  for(const e of ennemis)if(!e.mort&&Math.abs(e.x-x)<R&&Math.abs(e.y-y)<80)toucheEnnemi(e,2)}
function pasGlace(dt){
  geles=geles.filter(g=>{g.t-=dt;if(g.t>0)return true;if(at(g.x,g.y)==GELEE_EAU)map[g.y][g.x]=EAU;givre(g.x*T+24,g.y*T,3);return false});
  for(const s of stalactites){s.t-=dt;
    if(s.etat=='attend'){if(etat=='jeu'&&!finT&&!h.mort&&Math.abs(h.x-s.x)<80&&h.y>s.y0&&h.y<s.y0+13*T){s.etat='tremble';s.t=.55;bip(900,500,.12,'square',.03)}}
    else if(s.etat=='tremble'){if(s.t<=0){s.etat='tombe';s.vy=60}}
    else if(s.etat=='tombe'){s.vy=Math.min(820,s.vy+1500*dt);s.y+=s.vy*dt;const bout=s.y+58;
      if(!h.mort&&Math.abs(h.x-s.x)<h.def.l+14&&bout>h.y-h.def.h&&s.y<h.y){blesse(Math.sign(h.x-s.x)||1);brise(s)}
      else if(solide(s.x,bout)||at(Math.floor(s.x/T),Math.floor(bout/T))==EAU||s.y>H*T)brise(s)}
    else if(s.t<=0){s.etat='attend';s.y=s.y0}}}
function brise(s){givre(s.x,s.y+50,16);bruit(.15,.12,3500);s.etat='absente';s.t=4.5}
