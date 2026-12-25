/* Particules, et taches de couleur qui réveillent le monde gris. */
let parts=[],taches=[],secoue=0;
const PALETTES=[['#facc32','#fff4dc'],['#ff5a8a','#ffd0dc'],['#4fe0c0','#e0fff4'],['#ff8a2a','#ffe0a0'],['#7ab4ff','#fff']];
function colore(x,y,R){const p=taches.at(-1);if(p&&p.R>=R&&Math.hypot(p.x-x,p.y-y)<R*.35)return;taches.push({x,y,r:0,R})}
function boum(x,y,r=120,n=46){
  colore(x,y,r*2.1);const cs=PALETTES[Math.random()*5|0];
  for(let i=0;i<n;i++){const a=i/n*6.283,v=(i%3+1.4)*r*.95;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.5,1),T:1,c:cs[i%2],s:6,g:160,f:3})}
  bruit(.45,.22,1800);secoue=calme?0:Math.min(8,r/16)}
function pouf(x,y,n,c='#e8cfc4'){for(let i=0;i<n;i++)parts.push({x:x+rnd(-14,14),y:y-rnd(0,8),vx:rnd(-90,90),vy:rnd(-80,-10),t:rnd(.2,.45),T:.45,c,s:9,g:0,f:4})}
function pasEffets(dt){
  for(const q of parts){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;const f=Math.exp(-q.f*dt);q.vx*=f;q.vy*=f}parts=parts.filter(q=>q.t>0);
  for(const t of taches)t.r+=(t.R-t.r)*Math.min(1,dt*4);
  secoue=Math.max(0,secoue-dt*30)}
